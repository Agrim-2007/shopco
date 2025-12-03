const API_URL = "http://localhost:3000/api";

async function testAdminLogin() {
  try {
    console.log("Attempting login as admin...");
    const loginResponse = await fetch(`${API_URL}/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "shubhaang.kataruka2024@nst.rishihood.edu.in",
        password: "password123",
      }),
    });

    if (!loginResponse.ok) {
      const errorText = await loginResponse.text();
      throw new Error(`Login failed: ${loginResponse.status} ${errorText}`);
    }

    const data = await loginResponse.json();
    console.log("Login successful!");
    console.log("User Role:", data.user.role);

    if (data.user.role === "admin") {
      console.log("SUCCESS: User has admin role.");
    } else {
      console.error("FAILURE: User does NOT have admin role.");
    }
  } catch (error) {
    console.error("Error:", error.message);
  }
}

testAdminLogin();
