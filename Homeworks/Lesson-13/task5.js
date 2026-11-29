"use strict";
/* Задача 5.  З використанням замикань розробити ітератор,
тобто функцію, що буде поступово за окремими викликами видавати
по одне значення від заданого мінімального до заданого максимального.
Якщо значення досягне максимального, то наступним буде мінімальне значення.
З використанням цієї функції реалізувати перебір номерів місяців.  */
function createIterator(min, max) {
    let current = min;
    function next() {
        let result = current;
        current = current < max ? current + 1 : min;
        return result;
    }
    return next;
}
let month = createIterator(1, 12);
