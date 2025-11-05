"use strict"

document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("btn");

    button.addEventListener("click", function() {
        const name = document.getElementById("name").value;
        document.getElementById("result").textContent = "Hello, " + name + "!";

        const age = document.getElementById("age").value;
        document.getElementById("result1").textContent = "Your age: " + age;

        const course = document.getElementById("course").value;
        document.getElementById("result2").textContent = "Your Course: " + course;

    });
});

//try