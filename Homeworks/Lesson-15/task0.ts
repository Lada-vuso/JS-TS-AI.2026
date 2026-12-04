let firstObject = {
    numbers: [2, 3, 4, 5],
    getSum() {
        let sum = this.numbers.reduce((sum: number, el: number) => 
            sum + el, 0)
            return sum
        }
}
/* console.log(firstObject.getSum()) */

let secondObject = {
    numbers: [1, 6, 2, 7],
    getProduct(min: number, max: number): number {
        let prod = this.numbers.reduce ((prod: number, el: number) => 
            el >= min && el <= max ? 
            prod * el : 
            prod, 1)
        return prod
    }
}
/* console.log(secondObject.getProduct(3, 15)) */

function runTask0() {
    alert(`Сума через call: ${firstObject.getSum.call(secondObject)}
            Добуток через call: ${secondObject.getProduct.call(firstObject, 1, 3)}
            Сума через apply: ${firstObject.getSum.apply(secondObject)}
            Добуток через apply: ${secondObject.getProduct.apply(firstObject, [1, 3])}
    `)
}

