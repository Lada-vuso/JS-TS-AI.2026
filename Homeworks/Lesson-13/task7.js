"use strict";
function startTask7() {
    setInterval(() => {
        let number1 = Math.floor(Math.random() * 10);
        let number2 = Math.floor(Math.random() * 10);
        let userAnswer = Number(prompt(`Порахуй, скільки буде ${number1} плюс ${number2}`));
        if (userAnswer === number1 + number2) {
            alert("Вірно!");
        }
        else {
            alert("Помилився((");
        }
    }, 10000);
}
