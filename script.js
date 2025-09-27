// ✅ Fixed Launch Time: 2:00 PM EST (which is 7:00 PM UTC)
const launchDateUTC = new Date("2025-09-20T19:00:00Z"); // <-- set your exact date here!

function startCountdown() {
  function updateTimer() {
    const now = new Date().getTime();
    const distance = launchDateUTC.getTime() - now;

    if (distance <= 0) {
      // ✅ After launch
      document.querySelector("#countdown h3").style.display = "none";
      document.getElementById("timer").innerText = "🚀 Launched!";
      clearInterval(interval);
      return;
    }

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("hours").innerText = hours.toString().padStart(2, "0");
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, "0");
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, "0");
  }

  updateTimer();
  const interval = setInterval(updateTimer, 1000);
}

startCountdown();


// ✅ Mobile Menu Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ✅ Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  })
);

const arrow = document.querySelector(".scroll-down");

// ✅ Smooth scroll to About section
arrow.addEventListener("click", () => {
  document.querySelector("#about").scrollIntoView({ behavior: "smooth" });
});

// ✅ Show/hide arrow based on scroll position
window.addEventListener("scroll", () => {
  const heroHeight = document.querySelector(".hero").offsetHeight;

  if (window.scrollY >= heroHeight - 50) {
    // Hide arrow when below Hero
    arrow.style.display = "none";
  } else {
    // Show arrow when back in Hero
    arrow.style.display = "block";
  }
});


