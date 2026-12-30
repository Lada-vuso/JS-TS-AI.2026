export class Library {
    constructor(name, address) {
        this.name = name;
        this.address = address;
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    removeBook(id) {
        let index = this.books.findIndex(book => book.id === id);
        if (index === -1) {
            alert(`Книги з id ${id} у бібліотеці немає`);
        }
        else {
            this.books.splice(index, 1);
            alert(`Книга з id ${id} видалена`);
        }
    }
    findBook(title) {
        let resultFindBook = this.books.find(book => book.title.toLowerCase().trim() === title.toLowerCase().trim());
        return resultFindBook;
    }
}
