const questionContainer = document.getElementById("questionContainer");
const resultContainer = document.getElementById("resultContainer");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const gifResult = document.getElementById("gifResult");

// 1. Runaway "No" Button Logic
noBtn.addEventListener("mouseover", () => {
    // Calculate safe boundaries based on the container size
    const containerWidth = questionContainer.offsetWidth;
    const containerHeight = questionContainer.offsetHeight;
    
    // Pick a random X and Y position within those bounds
    const newX = Math.floor(Math.random() * (containerWidth - noBtn.offsetWidth));
    const newY = Math.floor(Math.random() * (containerHeight - noBtn.offsetHeight));

    // Teleport the button
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
});

// 2. "Yes" Button Success Logic
yesBtn.addEventListener("click", () => {
    // Hide the question container and reveal the happy success message
    questionContainer.style.display = "none";
    resultContainer.style.display = "flex";
    
    // Play or reset the GIF animation if needed
    if (gifResult && typeof gifResult.play === "function") {
        gifResult.play();
    }
});