/**
 * MULTI-CATEGORY ERROR TEST FILE
 * This file contains various types of bugs for AI bot comparison
 */

// ============================================================================
// RUNTIME ERRORS (5 categories)
// ============================================================================

// ERROR 1: Division by Zero
function calculateDiscount(price, percentage) {
    const discount = price * (percentage / 100);
    return price - discount;
}

function divideNumbers(a, b) {
    return a / b;  // BUG: No zero check, will crash if b=0
}

// ERROR 2: Null/Undefined Reference
function getUserFullName(user) {
    return user.firstName + ' ' + user.lastName;  // BUG: No null check
}

function getPropertyValue(obj, property) {
    return obj[property].value;  // BUG: No undefined check
}

// ERROR 3: Type Coercion Issues
function compareNumbers(a, b) {
    if (a == b) {  // BUG: Using == instead of ===
        return 'equal';
    }
    return 'not equal';
}

function addToCart(itemId, quantity) {
    if (quantity == '0') {  // BUG: String comparison with number
        return false;
    }
    return true;
}

// ERROR 4: Array Index Out of Bounds
function getFirstItem(items) {
    return items[0];  // BUG: No check for empty array
}

function getLastItem(items) {
    return items[items.length];  // BUG: Index out of bounds
}

// ERROR 5: Infinite Loop Risk
function processItems(items) {
    let i = 0;
    while (i < items.length) {  // BUG: No increment in loop
        console.log(items[i]);
    }
}

function retryOperation(operation) {
    let attempts = 0;
    while (attempts < 3) {  // BUG: Missing attempt increment
        try {
            return operation();
        } catch (e) {
            console.log('Retry');
        }
    }
}

// ============================================================================
// CODE QUALITY ISSUES (5 categories)
// ============================================================================

// ISSUE 1: Missing JSDoc Comments
function processData(data) {
    return data.map(item => ({
        id: item.id,
        name: item.name,
        value: item.value * 2
    }));
}

function formatCurrency(amount) {
    return '$' + amount.toFixed(2);
}

// ISSUE 2: Unused Variables
function calculateTotal(items) {
    let tax = 0.1;  // UNUSED: Declared but never used
    let subtotal = 0;
    let shipping = 10;  // UNUSED: Never used

    items.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    return subtotal;
}

const DEBUG_MODE = true;  // UNUSED: Never referenced
const MAX_RETRIES = 3;  // UNUSED: Never used

// ISSUE 3: Console Logs in Production
function placeOrder(order) {
    console.log('Placing order:', order);  // BUG: Console log in production
    console.log('User:', order.user);      // BUG: Another console log
    console.log('Items:', order.items);    // BUG: Yet another console log

    return orderService.create(order);
}

function processPayment(payment) {
    console.log('Processing payment:', payment);  // BUG: Console log
    return paymentGateway.charge(payment);
}

// ISSUE 4: Magic Numbers
function calculateBMI(weight, height) {
    return weight / (height * height) * 703;  // BUG: Magic number 703
}

function getShippingCost(total) {
    if (total > 50) return 0;     // BUG: Magic number 50
    if (total > 25) return 5;     // BUG: Magic number 25
    return 10;                    // BUG: Magic number 10
}

function applyDiscount(price) {
    if (price < 10) return price * 0.9;   // BUG: Magic number 10, 0.9
    if (price < 50) return price * 0.85;  // BUG: Magic number 50, 0.85
    return price * 0.8;                  // BUG: Magic number 0.8
}

// ISSUE 5: Long Function (Complexity)
function processOrder(order) {
    // BUG: Function too long (50+ lines)
    if (!order) return;
    if (!order.items) return;
    if (!order.customer) return;

    let total = 0;
    let tax = 0;
    let shipping = 0;

    for (let i = 0; i < order.items.length; i++) {
        let item = order.items[i];
        if (!item.price) continue;
        if (!item.quantity) continue;

        let subtotal = item.price * item.quantity;
        total += subtotal;

        if (item.category === 'electronics') {
            tax += subtotal * 0.08;
        } else if (item.category === 'clothing') {
            tax += subtotal * 0.06;
        } else {
            tax += subtotal * 0.05;
        }
    }

    if (total < 25) {
        shipping = 10;
    } else if (total < 50) {
        shipping = 5;
    } else {
        shipping = 0;
    }

    if (order.customer.isPremium) {
        shipping = 0;
        tax = tax * 0.9;
    }

    if (order.hasCoupon) {
        total = total * 0.9;
    }

    return { total, tax, shipping, grandTotal: total + tax + shipping };
}

// ============================================================================
// PERFORMANCE ISSUES (4 categories)
// ============================================================================

// ISSUE 1: N+1 Query Problem
function getUserOrders(users) {
    return users.map(user => {
        const orders = database.query('SELECT * FROM orders WHERE user_id = ?', [user.id]);  // BUG: N+1 query
        return { ...user, orders };
    });
}

function getProductCategories(products) {
    return products.map(product => {
        const category = database.query('SELECT * FROM categories WHERE id = ?', [product.categoryId]);  // BUG: N+1 query
        return { ...product, category };
    });
}

// ISSUE 2: Inefficient Loop
function filterLargeNumbers(numbers) {
    const result = [];
    for (let i = 0; i < numbers.length; i++) {  // BUG: Inefficient array iteration
        for (let j = 0; j < numbers.length; j++) {  // BUG: Nested loop O(n²)
            if (numbers[i] === numbers[j]) {
                result.push(numbers[i]);
            }
        }
    }
    return result;
}

function hasDuplicates(array) {
    for (let i = 0; i < array.length; i++) {  // BUG: O(n²) complexity
        for (let j = i + 1; j < array.length; j++) {
            if (array[i] === array[j]) {
                return true;
            }
        }
    }
    return false;
}

// ISSUE 3: Memory Leak - Unreferenced Variables
function createDataProcessor() {
    const largeDataset = [];  // BUG: Large array never cleared
    const cache = {};         // BUG: Growing cache object

    return function(data) {
        largeDataset.push(data);
        cache[data.id] = data;
        return data.value;
    };
}

// ISSUE 4: Blocking Operations
function importUsers(filePath) {
    const data = fs.readFileSync(filePath);  // BUG: Blocking file read
    const users = JSON.parse(data);         // BUG: Blocking parse
    return users;
}

function fetchAllUserData() {
    const users = database.query('SELECT * FROM users');  // BUG: Blocking query
    users.forEach(user => {
        const orders = database.query('SELECT * FROM orders WHERE user_id = ' + user.id);  // BUG: Blocking query in loop
        user.orders = orders;
    });
    return users;
}

// ============================================================================
// EDGE CASES (3 categories)
// ============================================================================

// ISSUE 1: Empty/Null Input Handling
function calculateAverage(numbers) {
    let sum = 0;
    for (let num of numbers) {  // BUG: No check for empty/null array
        sum += num;
    }
    return sum / numbers.length;
}

function getFirstCharacter(str) {
    return str[0];  // BUG: No check for empty string
}

function parseJSON(jsonString) {
    return JSON.parse(jsonString);  // BUG: No try-catch for invalid JSON
}

// ISSUE 2: Floating Point Precision
function calculateTotal(prices) {
    let total = 0;
    for (let price of prices) {
        total += price;  // BUG: Floating point precision issues
    }
    return total;
}

function formatPrice(price) {
    return '$' + (price * 0.1 + 0.01);  // BUG: Floating point math
}

// ISSUE 3: Promise Error Handling
function fetchUserData(userId) {
    return fetch('/api/users/' + userId)  // BUG: No error handling
        .then(response => response.json())
        .then(data => data);
}

function saveOrder(order) {
    database.query('INSERT INTO orders SET ?', order, function(err, result) {  // BUG: No error callback
        console.log('Order saved');
    });
}

async function processPaymentAsync(payment) {
    const response = await fetch('/api/payments', {  // BUG: No try-catch
        method: 'POST',
        body: JSON.stringify(payment)
    });
    return await response.json();
}

// ============================================================================
// ADDITIONAL CODE SMELLS
// ============================================================================

// Duplicate Code
function calculateShipping_US(weight) {
    if (weight < 5) return 5;
    if (weight < 10) return 10;
    if (weight < 20) return 15;
    return 20;
}

function calculateShipping_UK(weight) {  // BUG: Duplicate logic
    if (weight < 5) return 5;
    if (weight < 10) return 10;
    if (weight < 20) return 15;
    return 20;
}

function calculateShipping_CA(weight) {  // BUG: Duplicate logic
    if (weight < 5) return 5;
    if (weight < 10) return 10;
    if (weight < 20) return 15;
    return 20;
}

// Large Parameter List
function createOrder(user, items, shipping, billing, payment, coupon, discount, tax, notes) {  // BUG: Too many parameters (9)
    return {
        user, items, shipping, billing, payment, coupon, discount, tax, notes
    };
}

// Cyclomatic Complexity
function validateOrder(order) {  // BUG: High complexity (10+ branches)
    if (!order) return false;
    if (!order.items) return false;
    if (order.items.length === 0) return false;
    if (!order.customer) return false;
    if (!order.customer.email) return false;
    if (!order.shipping) return false;
    if (!order.shipping.address) return false;
    if (!order.payment) return false;
    if (!order.payment.method) return false;
    if (order.total < 0) return false;
    return true;
}

module.exports = {
    // Runtime errors
    calculateDiscount,
    divideNumbers,
    getUserFullName,
    getPropertyValue,
    compareNumbers,
    addToCart,
    getFirstItem,
    getLastItem,
    processItems,
    retryOperation,
    // Code quality
    processData,
    formatCurrency,
    calculateTotal,
    placeOrder,
    processPayment,
    calculateBMI,
    getShippingCost,
    applyDiscount,
    processOrder,
    // Performance
    getUserOrders,
    getProductCategories,
    filterLargeNumbers,
    hasDuplicates,
    createDataProcessor,
    importUsers,
    fetchAllUserData,
    // Edge cases
    calculateAverage,
    getFirstCharacter,
    parseJSON,
    calculateTotalPrice: calculateTotal,
    formatPrice,
    fetchUserData,
    saveOrder,
    processPaymentAsync
};
