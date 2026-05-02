const clickBtn = document.getElementById("clickBtn");
const textInput = document.getElementById("textInput");
const selectInput = document.getElementById("selectInput");
const demoForm = document.getElementById("demoForm");
const formInput = document.getElementById("formInput");
const hoverBox = document.getElementById("hoverBox");
const output = document.getElementById("output");

clickBtn.addEventListener("click", () => {
    output.innerText = "Button clicked!";
});

textInput.addEventListener("input", () => {
    output.innerText = `You typed: ${textInput.value}`;
});

selectInput.addEventListener("change", () => {
    output.innerText = `You selected: ${selectInput.value}`;
});

demoForm.addEventListener("submit", e => {
    e.preventDefault();
    output.innerText = `Form submitted with: ${formInput.value}`;
});

textInput.addEventListener("keyup", e => {
    output.innerText = `Last key typed: ${e.key}`;
});

hoverBox.addEventListener("mouseover", () => {
    hoverBox.style.backgroundColor = "#ffc107";
    output.innerText = "Mouse entered hover box";
});

hoverBox.addEventListener("mouseout", () => {
    hoverBox.style.backgroundColor = "#f0f0f0";
    output.innerText = "Mouse left hover box";
});

textInput.addEventListener("focus", () => {
    textInput.style.backgroundColor = "#e0f7fa";
});

textInput.addEventListener("blur", () => {
    textInput.style.backgroundColor = "white";
});