const API_URL = "http://localhost:3000/api";

async function testProductCreate() {
  try {
    // 1. Login as admin
    console.log("Logging in as admin...");
    const loginResponse = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "john@example.com",
        password: "password123",
      }),
    });

    if (!loginResponse.ok) {
      throw new Error(`Login failed: ${loginResponse.status}`);
    }

    const { accessToken } = await loginResponse.json();
    console.log("Login successful.");

    // 2. Create a product
    console.log("Creating product...");
    const newProduct = {
      name: "Test Product",
      price: 100,
      description: "This is a test product.",
      image: "https://via.placeholder.com/150",
      category: "test",
      colors: "",
      sizes: "",
    };

    const createResponse = await fetch(`${API_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(newProduct),
    });

    if (!createResponse.ok) {
      const errorText = await createResponse.text();
      throw new Error(`Create failed: ${createResponse.status} ${errorText}`);
    }

    const createdProduct = await createResponse.json();
    console.log("Product created successfully:", createdProduct);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

testProductCreate();
