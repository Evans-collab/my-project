 // DARK MODE TOGGLE
const toggle = document.getElementById("darkModeToggle");
if (toggle) {
  toggle.addEventListener("change", function () {
    document.body.classList.toggle("bg-dark");
    document.body.classList.toggle("text-white");
  });
}

// CHART JS SETUP
const chartCanvas = document.getElementById('myChart');
if (chartCanvas) {
  const ctx = chartCanvas.getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      datasets: [{
        label: 'Revenue',
        data: [1200, 1900, 3000, 5000, 2400],
        backgroundColor: '#007bff'
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      }
    }
  });
}

// LOGIN FUNCTION (For login.html page)
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email && password) {
    localStorage.setItem("userEmail", email);
    window.location.href = "index.html";
  } else {
    alert("Please fill in both fields");
  }
}

// Show User Email on Dashboard
const storedEmail = localStorage.getItem("userEmail");
if (storedEmail && document.querySelector(".user-email")) {
  document.querySelector(".user-email").innerText = storedEmail;
}
