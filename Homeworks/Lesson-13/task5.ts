/* Задача 5.  З використанням замикань розробити ітератор, 
тобто функцію, що буде поступово за окремими викликами видавати 
по одне значення від заданого мінімального до заданого максимального. 
Якщо значення досягне максимального, то наступним буде мінімальне значення. 
З використанням цієї функції реалізувати перебір номерів місяців.  */


function createIterator(min: number, max: number) {
    let current = min

    function next(): number {
        let result = current
        current = current < max ? current + 1 : min
        return result
    } 
    return next
}

let month = createIterator(1, 12)
