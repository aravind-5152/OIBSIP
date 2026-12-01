
// Create Back to Top button
const topButton = document.createElement("button");

topButton.textContent = "↑ Back to Top";
topButton.id = "backToTop";

document.body.appendChild(topButton);

// Button styling
topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "12px 18px";
topButton.style.background = "#fca311";
topButton.style.color = "#14213d";
topButton.style.border = "none";
topButton.style.borderRadius = "8px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";

// Show button when scrolling
window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

// Scroll to top when clicked
topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
