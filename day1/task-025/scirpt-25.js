var productName = prompt("Enter product name:");
var brand = prompt("Enter brand:");
var price = Number(prompt("Enter price:"));
var category = prompt("Enter category:");

var confirmStock = confirm("Is this product in stock?");

var productInfo = {
    productName: productName,
    brand: brand,
    price: price,
    category: category,
    inStock: confirmStock
};



var message = `Product: ${productName} Brand: ${brand} Price: ${price} Category: ${category} In Stock: ${confirmStock}`;

alert(message);

document.getElementById("mainTitle").innerText = productName;


document.getElementById("result").innerText = message;

console.log(productInfo);  

console.log(productName[0]);
