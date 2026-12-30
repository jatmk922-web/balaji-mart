exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  try {
    const apiKey = process.env.ORS_API_KEY;

    if (!apiKey) {
      throw new Error("ORS API key is not configured");
    }

    const { latitude, longitude } = JSON.parse(event.body || "{}");

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 || latitude > 90 ||
      longitude < -180 || longitude > 180
    ) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Invalid location" })
      };
    }

    const shop = [75.1409020, 27.4799708];
    const customer = [longitude, latitude];

    const response = await fetch(
      "https://api.heigit.org/openrouteservice/v2/directions/driving-car",
      {
        method: "POST",
        headers: {
          "Authorization": apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          coordinates: [shop, customer]
        })
      }
    );

    if (!response.ok) {
      return {
        statusCode: 502,
        body: JSON.stringify({ error: "Distance service unavailable" })
      };
    }

    const data = await response.json();
    const meters = data.routes?.[0]?.summary?.distance;

    if (!Number.isFinite(meters)) {
      throw new Error("Invalid route response");
    }

    const distanceKm = meters / 1000;
    const deliveryCharge = Math.ceil(distanceKm * 5);

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        distanceKm: Number(distanceKm.toFixed(2)),
        deliveryCharge
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Unable to calculate delivery distance"
      })
    };
  }
};