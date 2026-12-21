"use strict";
function runTask2() {
    let numbers = [2, -3, 5, 0, -1, 2];
    alert(`Додатних: ${ArrayAnalyzer.countPositive(numbers)}
            Від'ємних: ${ArrayAnalyzer.countNegative(numbers)}
            Число 2 зустрічається: ${ArrayAnalyzer.countOccurrences(numbers, 2)} разів`);
}
class ArrayAnalyzer {
    static countPositive(numbers) {
        return numbers.filter(number => number > 0).length;
    }
    static countNegative(numbers) {
        return numbers.filter(number => number < 0).length;
    }
    static countOccurrences(numbers, target) {
        return numbers.filter(number => number === target).length;
    }
}
