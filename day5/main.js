// NTI Mini Store

var products = [
    {
        id: 1,
        name: "Laptop",
        price: 18500,
        category: "Electronics",
        quantity: 4
    },
    {
        id: 2,
        name: "Mouse",
        price: 180,
        category: "Electronics",
        quantity: 25
    },
    {
        id: 3,
        name: "Notebook",
        price: 35,
        category: "Stationery",
        quantity: 100
    },
    {
        id: 4,
        name: "Desk Lamp",
        price: 420,
        category: "Home",
        quantity: 0
    }
];

function createProduct(name, price, category, quantity) {

    name = name || "";
    price = price || 0;
    category = category || "";
    quantity = quantity || 0;

    name = name.trim();

    if (name === "") {
        return "Error: name is required";
    }


    price = Number(price);

    if (isNaN(price) || price <= 0) {
        return "Error: price must be greater than 0";
    }

    quantity = Number(quantity);

    if (!Number.isInteger(quantity) || quantity < 0) {
        return "Error: quantity must be an integer >= 0";
    }

    var newProduct = {
        id: products.length + 1,
        name: name,
        price: price,
        category: category,
        quantity: quantity
    };

    products.push(newProduct);

    return newProduct;
}


function printProducts(list) {

    console.table(list);
}

function getAllProducts() {

    var list = products;

    printProducts(list);

    return list;
}

function getProductById(id) {

    id = Number(id);

    var product = products.find(function(product) {
        return product.id === id;
    });

    if (!product) {
        return null;
    }

    return product;
}

function updateProduct(id, name, price, category, quantity) {

    id = Number(id);

    var index = products.findIndex(function(product) {
        return product.id === id;
    });

    if (index === -1) {
        return "Error: product not found";
    }

    var product = products[index];
//old value
    if (name !== null && name.trim() !== "") {

        name = name.trim();


        var duplicate = products.some(function(item, itemIndex) {
            return itemIndex !== index &&
                item.name.trim().toLowerCase() === name.toLowerCase();
        });

        if (duplicate) {
            return "Error: product name already exists";
        }

        product.name = name;
    }

    if (price !== null && price.trim() !== "") {

        price = Number(price);

        if (isNaN(price) || price <= 0) {
            return "Error: price must be greater than 0";
        }

        product.price = price;
    }

    if (category !== null && category.trim() !== "") {

        product.category = category.trim();
    }

    if (quantity !== null && quantity.trim() !== "") {

        quantity = Number(quantity);

        if (!Number.isInteger(quantity) || quantity < 0) {
            return "Error: quantity must be an integer >= 0";
        }

        product.quantity = quantity;
    }

    return product;
}

function deleteProduct(id) {

    id = Number(id);

    var index = products.findIndex(function(product) {
        return product.id === id;
    });

    if (index === -1) {
        return "Error: product not found";
    }

    var confirmDelete = confirm("Are you sure you want to delete this product?");

    if (!confirmDelete) {
        return "Delete cancelled";
    }

    var deletedProduct = products.splice(index, 1);

    return deletedProduct[0];
}

function filterProducts(keyword) {

    keyword = keyword.trim().toLowerCase();

    return products.filter(function(product) {

        return product.name
            .trim()
            .toLowerCase()
            .includes(keyword)
            ||
            product.category
            .trim()
            .toLowerCase()
            .includes(keyword);
    });
}


function startApp() {

    while (true) {
        var choice = prompt(
            "NTI Mini Store\n" +
            "1) Add product\n" +
            "2) Show all products\n" +
            "3) Show product by ID\n" +
            "4) Update product\n" +
            "5) Delete product\n" +
            "6) Search / Filter\n" +
            "0) Exit"
        );

        if (choice === null || choice === "0") {
            break;
        }


        switch (choice) {

            case "1":

                var name = prompt("Product name:");

                if (name === null) {
                    console.log("Operation cancelled");
                    break;
                }

                var price = prompt("Product price:");

                if (price === null) {
                    console.log("Operation cancelled");
                    break;
                }

                var category = prompt("Product category:");

                if (category === null) {
                    console.log("Operation cancelled");
                    break;
                }

                var quantity = prompt("Product quantity:");

                if (quantity === null) {
                    console.log("Operation cancelled");
                    break;
                }

                console.log(createProduct( name,price,category,quantity));
                break;

            case "2":

                getAllProducts();
                break;

            case "3":

                var id = prompt("Product ID:");

                if (id === null) {
                    console.log("Operation cancelled");
                    break;
                }

                console.log(getProductById(id));

                break;

            case "4":

                var updateId = prompt("Product ID:");

                if (updateId === null) {
                    console.log("Operation cancelled");
                    break;
                }

                var newName = prompt("New name:");
                var newPrice = prompt("New price:");
                var newCategory = prompt("New category:");
                var newQuantity = prompt("New quantity:");

                console.log( updateProduct(updateId,newName,newPrice,newCategory,newQuantity ));
                break;

            case "5":

                var deleteId = prompt("Product ID:");

                if (deleteId === null) {
                    console.log("Operation cancelled");
                    break;
                }

                console.log(deleteProduct(deleteId));
                break;

            case "6":

                var keyword = prompt("Search / Filter:");

                if (keyword === null) {
                    console.log("Operation cancelled");
                    break;
                }

                console.table(filterProducts(keyword));

                break;
            default:
        }
    }
}

function hasDuplicateName(name) {

    return products.some(function(product) {return product.name.trim().toLowerCase() ===name.trim().toLowerCase();});
}

function sortByPrice(order) {

    order = order || "asc";
    return products.toSorted(function(a, b) {

        if (order === "desc") {
            return b.price - a.price;
        }

        return a.price - b.price;
    });
}

function getStoreStats() {

    var totalInventoryValue = products.reduce(function(sum, product) {

        return sum + (product.price * product.quantity); }, 0);

    var averagePrice = products.reduce(function(sum, product) {return sum + product.price;}, 0) / products.length;

    var outOfStock = products.reduce(function(count, product) {

        if (product.quantity === 0) {
            return count + 1;
        }

        return count;

    }, 0);

    return {
        totalProducts: products.length,
        totalInventoryValue: totalInventoryValue,
        averagePrice: averagePrice.toFixed(2),
        outOfStock: outOfStock
    };
}

function groupByCategory() {

    return products.reduce(function(groups, product) {

        var category = product.category;
        if (!groups[category]) {
            groups[category] = [];
        }

        groups[category].push(product);

        return groups;

    }, {});
}

function filterByPriceRange(min, max) {

    min = min || 0;
    max = max || Infinity;

    return products.filter(function(product) {

        return product.price >= min && product.price <= max;});
}

var inStock = (list) => {

    return list.filter(function(product) {

        return product.quantity > 0;
    });
};

function withAfterAction(fn, callback) {

    var result = fn();

    callback("Done");

    return result;
}

var store = (function() {

    return {
        createProduct: createProduct, printProducts: printProducts, getAllProducts: getAllProducts,

        getProductById: getProductById, updateProduct: updateProduct, deleteProduct: deleteProduct,

        filterProducts: filterProducts, startApp: startApp, sortByPrice: sortByPrice,

        getStoreStats: getStoreStats, groupByCategory: groupByCategory, filterByPriceRange: filterByPriceRange,

        inStock: inStock, withAfterAction: withAfterAction
    };

})();

function addMany(...items) {

    var results = [];

    for (var i = 0; i < items.length; i++) {

        var item = items[i];

        results.push(
            createProduct( item.name,item.price,item.category,item.quantity));
    }
    return results;
}