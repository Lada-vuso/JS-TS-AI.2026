"use strict";
function selectProduct(productNumber) {
    let product = document.getElementById("product" + productNumber);
    let products = document.querySelectorAll(".product");
    products.forEach(item => {
        if (item !== product) {
            item.classList.remove("selected");
        }
    });
    product.classList.toggle("selected");
}
