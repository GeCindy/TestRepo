// script.js
function sayHello() {
    console.log("Hello from the external JS file!");
    alert("Hello from the external JS file!");
}
sayHello();  // ← auto-run when loaded
document.body.innerHTML += '<p style="background:yellow;">✅ JS loaded and auto-executed!</p>';
