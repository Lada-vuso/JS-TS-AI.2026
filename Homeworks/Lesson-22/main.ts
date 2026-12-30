import { Library } from "./Library.js"
import { Book } from "./Book.js"

let library = new Library("Міська дитяча бібліотека", "вул.Шевченка, 5")

let book1 = new Book(101, "Кобзар", "Т.Г.Шевченко", 2005)
let book2 = new Book(102, "Мумі Тролі", "Туве Янссон", 2016)

library.addBook(book1)
library.addBook(book2)
console.log("Книги до видалення:", [...library.books])

console.log(library.findBook("Кобзар"))                       //Перевіряємо findBook()
//console.log(library.findBook("Русалонька"))

library.removeBook(101)                                      //Перевіряємо removeBook()
console.log("Книги після видалення:", library.books)
//library.removeBook(999)


