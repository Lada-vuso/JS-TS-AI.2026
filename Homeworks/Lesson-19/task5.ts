function selectProduct(productNumber: number) {
    let product = document.getElementById("product" + productNumber) as HTMLDivElement

    let products = document.querySelectorAll(".product")

    products.forEach(item => {
        if (item !== product) {
            item.classList.remove("selected")
        }
    })
    
    product.classList.toggle("selected")
}