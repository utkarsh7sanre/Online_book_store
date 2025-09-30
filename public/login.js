document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // console.log("Username:", username);
  // console.log("Password:", password);

  try {
    const res = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
               
    const result = await res.json();
    console.log(result);
    


    if (!res.ok) {
      // Show error from server response (e.g., invalid credentials)
      alert(result.message || "Login failed");
      return;
    }

    // console.log("Login result:", result);
    alert(result.message);

    if (result.success) {
      window.location.href = "/Home.html";
    }
  } catch (err) {
    console.error("Network or unexpected error:", err);
    alert("Something went wrong. Please try again.");
  }
});
