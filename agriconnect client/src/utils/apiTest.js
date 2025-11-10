// src/utils/apiTest.js
export async function testBackendConnection() {
  try {
    const response = await fetch("http://localhost:8080/api/test");
    const text = await response.text();
    console.log("✅ Backend connected:", text);
  } catch (error) {
    console.error("❌ Backend connection failed:", error);
  }
}
