const API_URL = "http://localhost:3000/api";

async function testProductUpdate() {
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

    // 2. Get a product to update
    console.log("Fetching products...");
    const productsResponse = await fetch(`${API_URL}/products?limit=1`);
    const productsData = await productsResponse.json();
    const product = productsData.data[0];

    if (!product) {
      throw new Error("No products found to update.");
    }
    console.log(`Updating product ID: ${product.id}`);

    // 3. Update the product
    const updateData = {
      name: product.name + " (Updated)",
      price: product.price,
      description: product.description,
      image: product.image,
      category: product.category,
      colors: product.colors,
      sizes: product.sizes,
    };

    const updateResponse = await fetch(`${API_URL}/products/${product.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(updateData),
    });

    if (!updateResponse.ok) {
      const errorText = await updateResponse.text();
      throw new Error(`Update failed: ${updateResponse.status} ${errorText}`);
    }

    const updatedProduct = await updateResponse.json();
    console.log("Product updated successfully:", updatedProduct);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

testProductUpdate();
