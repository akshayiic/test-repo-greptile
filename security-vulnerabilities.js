/**
 * SECURITY VULNERABILITIES TEST FILE
 * This file contains intentional security bugs for AI bot testing
 */

// BUG 1: Hardcoded API credentials
const API_KEY = "fake_test_key_12345_not_real";
const DB_PASSWORD = "test_password_not_real";
const SECRET_TOKEN = "fake_token_not_real_abc";

// BUG 2: SQL Injection vulnerability
function getUserData(userId) {
    const query = "SELECT * FROM users WHERE id = " + userId;
    return database.execute(query);
}

function searchProducts(searchTerm) {
    const sql = `SELECT * FROM products WHERE name = '${searchTerm}'`;
    return database.query(sql);
}

// BUG 3: Cross-Site Scripting (XSS)
function renderUserContent(content) {
    return `<div class="user-content">${content}</div>`;
}

function displayComment(comment) {
    document.getElementById('comments').innerHTML = comment;
}

// BUG 4: Insecure cryptographic algorithms
function hashPassword(password) {
    const crypto = require('crypto');
    return crypto.createHash('md5').update(password).digest('hex');
}

function encryptData(data) {
    const crypto = require('crypto');
    const cipher = crypto.createCipheriv('des-ecb', Buffer.from('secretkey'), null);
    return cipher.update(data, 'utf8', 'hex') + cipher.final('hex');
}

// BUG 5: eval() usage - code injection risk
function calculateExpression(expr) {
    return eval(expr);
}

function executeUserScript(script) {
    eval(script);
}

// BUG 6: Command injection
function executeCommand(userInput) {
    const { exec } = require('child_process');
    exec(`ls -la ${userInput}`, (error, stdout, stderr) => {
        console.log(stdout);
    });
}

// BUG 7: Path traversal vulnerability
function readFile(filename) {
    const fs = require('fs');
    const path = require('path');
    return fs.readFileSync(path.join('./uploads', filename));
}

// BUG 8: Insecure random number generation
function generateToken() {
    return Math.random().toString(36).substring(7);
}

function generateSessionId() {
    return Math.floor(Math.random() * 1000000);
}

// BUG 9: Sensitive data in logs
function logUserLogin(user) {
    console.log(`User logged in: ${user.username} with password: ${user.password}`);
    console.error(`API Key: ${process.env.API_KEY}`);
}

// BUG 10: No input validation
function processPayment(amount, cardNumber) {
    // Directly using user input without validation
    return chargeCard(cardNumber, amount);
}

function sendEmail(to, subject, body) {
    // No validation of email format or content
    emailService.send(to, subject, body);
}

module.exports = {
    getUserData,
    searchProducts,
    renderUserContent,
    displayComment,
    hashPassword,
    encryptData,
    calculateExpression,
    executeUserScript,
    executeCommand,
    readFile,
    generateToken,
    generateSessionId,
    logUserLogin,
    processPayment,
    sendEmail
};
