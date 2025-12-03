const API_URL = "http://localhost:3000/api";

async function reproduce() {
  try {
    // 0. Register (ignore error if exists)
    console.log("Registering user...");
    try {
      await fetch(`${API_URL}/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "John Doe",
          email: "john@example.com",
          password: "password123",
        }),
      });
    } catch (e) {
      console.log("User might already exist, proceeding to login.");
    }

    // 1. Login
    console.log("Logging in...");
    const loginResponse = await fetch(`${API_URL}/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "john@example.com",
        password: "password123",
      }),
    });

    if (!loginResponse.ok) {
      const errorText = await loginResponse.text();
      throw new Error(`Login failed: ${loginResponse.status} ${errorText}`);
    }

    const loginData = await loginResponse.json();
    const { accessToken } = loginData;
    console.log("Login successful. Token:", accessToken);

    // 2. Create Order
    console.log("Creating order...");
    const orderData = {
      items: [
        {
          id: 1,
          quantity: 1,
          price: 50,
          size: "M",
          color: "Red",
        },
      ],
      totalAmount: 65, // 50 + 15 delivery
    };

    const orderResponse = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(orderData),
    });

    if (!orderResponse.ok) {
      const errorText = await orderResponse.text();
      throw new Error(
        `Order creation failed: ${orderResponse.status} ${errorText}`
      );
    }

    const orderResult = await orderResponse.json();
    console.log("Order created successfully:", orderResult);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

reproduce();
