document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("testButton");
    const output = document.getElementById("output");

    button.addEventListener("click", () => {
        output.textContent = "PrepWise is connected!";
    });
});
