import { Book } from "./Book.js"

export class Library {
    name: string
    address: string
    books: Book[]

    constructor(name: string, address: string) {
        this.name = name
        this.address = address
        this.books = []
    }

    addBook(book: Book): void {
        this.books.push(book)
    }

    removeBook(id: number): void {
        let index = this.books.findIndex(book => book.id === id)
        if (index === -1) {
            alert (`Книги з id ${id} у бібліотеці немає`)
        } else {
            this.books.splice(index, 1)
            alert (`Книга з id ${id} видалена`)
        }        
    }
    
    findBook(title: string): Book | undefined {
        let resultFindBook = this.books.find(book => book.title.toLowerCase().trim() === title.toLowerCase().trim())
        return resultFindBook
    }
}








