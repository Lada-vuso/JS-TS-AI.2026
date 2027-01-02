import { increase } from "./counter.ts"

const title = document.querySelector<HTMLHeadingElement>("#title")

if (title) {
    title.textContent = `Counter = ${increase(10)}`
}