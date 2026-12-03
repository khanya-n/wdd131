const key = "completedReviews";
const savedCount = Number(localStorage.getItem(key) || "0");
const count = savedCount + 1;

localStorage.setItem(key, String(count));
document.querySelector("#review-count").textContent = localStorage.getItem(key);