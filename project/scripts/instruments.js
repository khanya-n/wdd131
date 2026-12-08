const navButton = document.getElementById("navButton");
const year = document.getElementById("currentyear");
const today = new Date();
const nav = document.querySelector("nav");

document.getElementById("lastModified").textContent = "Last Modfied: " + document.lastModified;
year.textContent = today.getFullYear();

navButton.addEventListener("click", function() {
    nav.classList.toggle("open");
    isOpen = nav.classList.contains("open");

    if (isOpen) {
        navButton.textContent = "✕"
    } 
    else {
        navButton.textContent = "☰"
    }
});