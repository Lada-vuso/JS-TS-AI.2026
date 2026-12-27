"use strict";
function calculate(operation) {
    let firstInput = document.getElementById("firstNumber");
    let first = Number(firstInput.value);
    let secondInput = document.getElementById("secondNumber");
    let second = Number(secondInput.value);
    let result;
    if (firstInput.value === "" || secondInput.value === "") {
        alert("Введіть обидва числа");
        return;
    }
    if (second === 0 && operation === "divide") {
        alert("На нуль ділити не можна");
        return;
    }
    if (operation === "add") {
        result = first + second;
    }
    else if (operation === "subtract") {
        result = first - second;
    }
    else if (operation === "multiply") {
        result = first * second;
    }
    else if (operation === "divide") {
        result = first / second;
    }
    else {
        alert("Невідома операція");
        return;
    }
    let resultInput = document.getElementById("result");
    resultInput.value = String(result);
}
