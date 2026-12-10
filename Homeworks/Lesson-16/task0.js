"use strict";
/* Наплічник<br>
                Клас із полями #weight і #items. Дозвольте додавати предмети, якщо вага не перевищує 10 кг. */
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _Backpack_weight, _Backpack_items;
class Backpack {
    constructor() {
        _Backpack_weight.set(this, 0);
        _Backpack_items.set(this, []);
    }
    addItem(name, weight) {
        if (weight <= 0) {
            alert(`Щось пішло не так і речі поніс хтось інший`);
            return;
        }
        if (__classPrivateFieldGet(this, _Backpack_weight, "f") + weight <= 10) {
            __classPrivateFieldGet(this, _Backpack_items, "f").push({ name, weight });
            __classPrivateFieldSet(this, _Backpack_weight, __classPrivateFieldGet(this, _Backpack_weight, "f") + weight, "f");
        }
        else {
            alert(`Предмет ${name} не поміститься`);
        }
    }
    toString() {
        let itemsText = __classPrivateFieldGet(this, _Backpack_items, "f").map(item => `${item.name} - ${item.weight} кг.`).join('\n');
        return `${itemsText} 
                Загальна вага: ${__classPrivateFieldGet(this, _Backpack_weight, "f")}`;
    }
}
_Backpack_weight = new WeakMap(), _Backpack_items = new WeakMap();
let myBackpack = new Backpack();
