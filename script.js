// Launch moment: 1 January 2027, 12:00 AM Indian time (+05:30)
const launchDate = new Date("2027-01-01T00:00:00+05:30").getTime();
 
// Put a number on the page, always with 2 digits (5 becomes 05)
function show(id, value) {
  document.getElementById(id).textContent = String(value).padStart(2, "0");
}
 
function updateCountdown() {
  const timeLeft = launchDate - Date.now(); // in milliseconds
 
  // Launch time has arrived
  if (timeLeft <= 0) {
    document.getElementById("countdown").classList.add("hidden");
    document.getElementById("badge-text").textContent = "Live Now";
    document.getElementById("heading").textContent = "We are live!";
    clearInterval(timer);
    return;
  }
 
  const totalSeconds = Math.floor(timeLeft / 1000);
 
  show("days", Math.floor(totalSeconds / 86400));          // 86400 seconds = 1 day
  show("hours", Math.floor((totalSeconds % 86400) / 3600)); // 3600 seconds = 1 hour
  show("minutes", Math.floor((totalSeconds % 3600) / 60));
  show("seconds", totalSeconds % 60);
}
 
document.getElementById("year").textContent = new Date().getFullYear();
 
const timer = setInterval(updateCountdown, 1000); // repeat every second
updateCountdown(); // run once now, so we don't wait 1 second
 
