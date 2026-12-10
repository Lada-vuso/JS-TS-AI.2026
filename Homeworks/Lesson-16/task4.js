"use strict";
/* Банкомат<br>
                Створити клас Bankomat, який моделює роботу банкомата. <br>
                Клас повинен містити поля для зберігання кількості купюр <br>
                кожного із номіналів від 5 до 200 гривень. <br>
                Реалізувати методи знаходження максимальної та мінімальної сум, <br>
                які може видати банкомат, та метод зняття деякої суми.  */
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _Bankomat_banknotes;
class Bankomat {
    constructor() {
        _Bankomat_banknotes.set(this, {
            5: 10,
            10: 8,
            20: 6,
            50: 4,
            100: 3,
            200: 5
        });
    }
    getMaxAmount() {
        let sum = 0;
        for (let nominal in __classPrivateFieldGet(this, _Bankomat_banknotes, "f")) {
            sum += Number(nominal) * __classPrivateFieldGet(this, _Bankomat_banknotes, "f")[nominal];
        }
        return sum;
    }
    getMinAmount() {
        let min = 0;
        for (let nominal in __classPrivateFieldGet(this, _Bankomat_banknotes, "f")) {
            if (__classPrivateFieldGet(this, _Bankomat_banknotes, "f")[nominal] > 0 &&
                (min === 0 || Number(nominal) < min)) {
                min = Number(nominal);
            }
        }
        return min;
    }
    withdraw(amount) {
        if (amount <= 0) {
            alert("Неправильна сума для зняття грошей");
            return;
        }
        if (amount > this.getMaxAmount()) {
            alert("В банкоматі недостатньо грошей");
            return;
        }
        let remaining = amount;
        let nominals = [200, 100, 50, 20, 10, 5];
        let selectedNotes = []; //зберігаємо підібрані банкноти
        for (let nominal of nominals) {
            let neededCount = Math.floor(remaining / nominal);
            let availableCount = __classPrivateFieldGet(this, _Bankomat_banknotes, "f")[nominal];
            let count;
            if (neededCount >= availableCount) {
                count = availableCount;
            }
            else {
                count = neededCount;
            }
            if (count > 0) {
                selectedNotes.push({ nominal, count });
            }
            remaining -= count * nominal;
        }
        if (remaining > 0) {
            alert(`Підібрати ${amount} грн. не вдалося`);
            return;
        }
        else { //remaining === 0
            alert(`Видаємо ${amount} грн.`);
        }
        for (let note of selectedNotes) { //віднімаємо підібрані від вмісту банкомату
            __classPrivateFieldGet(this, _Bankomat_banknotes, "f")[note.nominal] -= note.count;
        }
        let withdrawText = selectedNotes
            .map(note => `${note.nominal} грн — ${note.count} купюр(а)`)
            .join('\n');
        alert(`Видано ${amount} грн:\n${withdrawText}`);
    }
    toString() {
        let banknotesText = "";
        for (let nominal in __classPrivateFieldGet(this, _Bankomat_banknotes, "f")) {
            banknotesText += `${nominal} грн — ${__classPrivateFieldGet(this, _Bankomat_banknotes, "f")[nominal]} купюр(а) \n`;
        }
        return banknotesText + `Усього: ${this.getMaxAmount()} грн`;
    }
}
_Bankomat_banknotes = new WeakMap();
function withdrawMoney() {
    let amount = Number(prompt("Яку суму хочете зняти?"));
    bankomat.withdraw(amount);
}
let bankomat = new Bankomat();
