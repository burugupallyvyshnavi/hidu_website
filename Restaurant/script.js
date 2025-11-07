const scriptURL = "https://script.google.com/macros/s/AKfycbzqV37DDZ_EwxsUcb6EKvzhzAv7e7GcMfXSqiLBEXyIJqhwqCObfyQTxMsQgY6QOL8/exec";

document.querySelector(".contact-form").addEventListener("submit", async (e) => {
  e.preventDefault(); // Stop form from reloading the page

  const form = e.target;

  // Create FormData object (Apps Script supports this format)
  const formData = new FormData(form);

  try {
    // Send data to Google Script Web App
    const response = await fetch(scriptURL, { method: "POST", body: formData });

    if (response.ok) {
      alert("✅ Thank you for contacting Hidu Bistro! Your details have been saved.");
      form.reset(); // Clear fields
    } else {
      alert("⚠️ Submission failed. Please try again.");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("❌ Network error! Please check your internet connection.");
  }
});
