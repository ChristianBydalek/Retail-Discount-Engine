// Product Inventory
const products = [
    { name: "Laptop", category: "electronics", price: 1000, inventory: 5},
    { name: "T-Shirt", category: "apparel", price: 25, inventory: 20},
    { name: "Milk", category: "groceries", price: 4, inventory: 30},
    { name: "Detergent", category: "household", price: 15, inventory: 10}
];

// Category Based Discounts
for (const product of products) {
    let discount = 0;
    switch (product.category) {
        case "electronics":
            discount = 0.20;
            break;
        case "apparel":
            discount = 0.15;
            break;
        case "groceries":
        case "household":
            discount = 0.10;
            break;
        default:
            discount = 0;
    }

    product.discountedPrice = product.price * (1 - discount);
    console.log(`${product.name} discounted price: $${product.discountedPrice.toFixed(2)}`);
}

// Customer Type Discount
function getCustomerDiscount(customerType) {
    if (customerType === "student") {
        return 0.05;
    }  else if (customerType === "senior") {
        return 0.07;
    } else {
        return 0;
    }
}

// Simulate Checkout
const customerss = ["regular", "student", "senior"];

for (let i = 0; i < customers.length; i++) {
    let customerType = customers[i];
    let extraDiscount = getCustomerDiscount(customerType);
    let total = 0;

    console.log(`\nCustomer ${i + 1} (${customerType}) checkout:`);

    for (const product of products) {
        if (product.inventory > 0) {
            total += product.discountedPrice;
            product.inventory--;
            console.log(`Bought: ${product.name}`);
        }
    }
    total = total * (1 - extraDiscount);
    console.log(`Total after discounts: $${total.toFixed(2)}`);
}

// Log a Single Product
console.log("\nSingle product details (for...in):");
const sampleProduct = products[0];

for (const key in sampleProduct) {
    console.log(`${key}: ${sampleProduct[key]}`);
}

// Destructuring
console.log("\nAll product info after updates:");

for (const product of products) {
    console.log("\nProduct:");
    for (const [key, value] of Object.entries(product)) {
        console.log(`${key}: ${value}`);
    }
}