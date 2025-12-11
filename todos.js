import { displayTodos } from "./displayTodos.js";

// Protect route
if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please login first!");
    window.location.href = "login.html";
}

async function loadTodos() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/todos");
        const data = await res.json();
        displayTodos(data);
    } catch (err) {
        console.error(err);
    }
}

loadTodos();
