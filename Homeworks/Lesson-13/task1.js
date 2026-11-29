"use strict";
function generateSubsets(numbers) {
    let result = [];
    let current = [];
    function explore(index) {
        if (index === numbers.length) {
            result.push([...current]);
            return;
        }
        current.push(numbers[index]);
        explore(index + 1);
        current.pop();
        explore(index + 1);
    }
    explore(0);
    return result;
}
console.log(generateSubsets([1, 2, 3]));
