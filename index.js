const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const questionContainer = document.getElementById("questionContainer");
const heartLoader = document.getElementById("heartLoader");
const resultContainer = document.getElementById("resultContainer");

noBtn.addEventListener("mouseover", (e) => {

    const containerRect = questionContainer.getBoundingClientRect();

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    let newX, newY;

    do {
        newX = Math.random() * (containerRect.width - btnWidth);
        newY = Math.random() * (containerRect.height - btnHeight);

    } while (
        Math.abs(newX - noBtn.offsetLeft) < 100 &&
        Math.abs(newY - noBtn.offsetTop) < 100
    );

    noBtn.style.left = newX + "px";
    noBtn.style.top = newY + "px";
});
// زر Yes
yesBtn.addEventListener("click", () => {

    heartLoader.style.display = "block";

    setTimeout(() => {
        
        heartLoader.style.display = "none";
       
        window.location.href = "index1.html";
    }, 5000);

});
