/**
 * PENDING & DORMANT ERRORS TEST FILE
 * These are bugs that won't crash immediately but will cause issues later
 */

// ============================================================================
// PENDING DEPRECATION ERRORS (5 categories)
// ============================================================================

// ERROR 1: Deprecated Node.js APIs
const crypto = require('crypto');
const fs = require('fs');

function createHash(password) {
    // PENDING: crypto.createHash is not deprecated, but using md5 is weak
    return crypto.createHash('md5').update(password).digest('hex');
}

function readFileOldWay(filename) {
    // PENDING: Using synchronous file operations
    return fs.readFileSync(filename, 'utf8');
}

function makeRequestOld(url) {
    // PENDING: Using deprecated http.request instead of fetch
    const http = require('http');
    return new Promise((resolve, reject) => {
        http.request(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject).end();
    });
}

// ERROR 2: TODO Comments with Technical Debt
function processPayment_OLD(payment) {
    // TODO: Remove this function after payment gateway migration
    // FIXME: This doesn't handle partial payments
    // HACK: Quick workaround for the Black Friday sale
    if (payment.amount > 1000) {
        return processManually(payment);
    }
    return processAutomatically(payment);
}

function validateUserInput(input) {
    // TODO: Add proper validation after security review
    // FIXME: This allows SQL injection
    return input;
}

// ERROR 3: Deprecated Library Usage
const moment = require('moment'); // PENDING: Moment.js is deprecated
const request = require('request'); // PENDING: Request library is deprecated

function formatDate(date) {
    return moment(date).format('YYYY-MM-DD'); // PENDING: Use date-fns or luxon instead
}

function fetchUrl(url) {
    return new Promise((resolve, reject) => {
        request(url, (error, response, body) => { // PENDING: Use axios or fetch instead
            if (error) reject(error);
            else resolve(body);
        });
    });
}

// ERROR 4: Unresolved Promise Warnings
function asyncOperationWithoutCatch() {
    // PENDING: Missing .catch() handler
    fetchData().then(data => {
        console.log(data);
    });
}

function multiplePromisesNoAwait() {
    // PENDING: Promise created but not awaited
    fetch('/api/users');
    fetch('/api/orders');
    fetch('/api/products');
    return 'done';
}

// ERROR 5: Outdated Dependencies Patterns
function connectToDatabase() {
    // PENDING: Using old MongoDB connection pattern
    const MongoClient = require('mongodb').MongoClient;
    const url = 'mongodb://localhost:27017'; // PENDING: No connection string options
    MongoClient.connect(url, (err, client) => {
        if (err) throw err; // PENDING: Better error handling needed
        return client.db('mydb');
    });
}

// ============================================================================
// DORMANT RESOURCE LEAKS (4 categories)
// ============================================================================

// ERROR 6: Unclosed Database Connections
function getUserById_PendingLeak(userId) {
    const connection = database.getConnection();
    const user = connection.query('SELECT * FROM users WHERE id = ?', [userId]);
    // DORMANT: Connection never closed - will exhaust connection pool over time
    return user;
}

function processOrders_PendingLeak() {
    const connection = database.getConnection();
    const orders = connection.query('SELECT * FROM orders');
    // DORMANT: Multiple connections without proper cleanup
    return orders.map(order => transformOrder(order));
}

// ERROR 7: Event Listener Memory Leaks
function setupButtonHandler_PendingLeak(button) {
    button.addEventListener('click', handleClick);
    // DORMANT: Listener never removed - will leak memory if button destroyed/recreated
}

function startDataPolling_PendingLeak() {
    setInterval(() => {
        fetchDataFromAPI();
    }, 5000);
    // DORMANT: Interval never cleared - will continue running after component unmount
}

// ERROR 8: File Handle Leaks
function readMultipleFiles_PendingLeak(filenames) {
    const results = [];
    filenames.forEach(file => {
        const fd = fs.openSync(file, 'r');
        const data = fs.readFileSync(fd, 'utf8');
        results.push(data);
        // DORMANT: File descriptor never closed
    });
    return results;
}

function processLogFile_PendingLeak(logFile) {
    const stream = fs.createReadStream(logFile);
    stream.on('data', chunk => processChunk(chunk));
    // DORMANT: Stream never closed or destroyed
}

// ERROR 9: Timer Leaks
function scheduleTask_PendingLeak(task, delay) {
    setTimeout(() => {
        executeTask(task);
    }, delay);
    // DORMANT: Timeout reference not stored - can't be cancelled
}

function createRecurringTask_PendingLeak(callback, interval) {
    setInterval(callback, interval);
    // DORMANT: Interval reference not returned - can't be cleared
}

// ============================================================================
// FUTURE COMPATIBILITY ISSUES (3 categories)
// ============================================================================

// ERROR 10: Browser API Deprecation Warnings
function getCookie_PendingDeprecation(name) {
    // PENDING: document.cookie is being phased out in some contexts
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    return parts.pop().split(';').shift();
}

function detectBrowser_PendingDeprecation() {
    // PENDING: navigator.userAgent is deprecated
    const userAgent = navigator.userAgent;
    if (userAgent.includes('Chrome')) return 'chrome';
    if (userAgent.includes('Firefox')) return 'firefox';
    return 'unknown';
}

// ERROR 11: Package.json Dependency Warnings
function useDeprecatedPackages() {
    // PENDING: These packages are deprecated or have security vulnerabilities
        const bodyParser = require('body-parser'); // PENDING: Built into Express now
        const multer = require('multer'); // PENDING: Has known vulnerabilities in old versions
        const lodash = require('lodash'); // PENDING: Should use lodash-es for tree-shaking

        return { bodyParser, multer, lodash };
    }

// ERROR 12: Node.js Version Compatibility
function useOldNodeAPIs() {
    // PENDING: These APIs change behavior in different Node versions
    const buffer = new Buffer(10); // PENDING: Buffer() constructor deprecated in Node 6+
    const domain = require('domain'); // PENDING: Domain module deprecated

    domain.create().on('error', (err) => {
        console.error('Caught error:', err);
    });

    return buffer;
}

// ============================================================================
// TECHNICAL DEBT MARKERS (4 categories)
// ============================================================================

// ERROR 13: Commented Out Code
function calculateTotal_OLD(items) {
    // let total = 0;
    // for (let item of items) {
    //     total += item.price * item.quantity;
    // }
    // return total;
    // DORMANT: Old implementation left in comments - should be removed
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function authenticateUser_DEPRECATED(username, password) {
    // if (username === 'admin' && password === 'admin123') {
    //     return true;
    // }
    // DORMANT: Hardcoded admin credentials in comments - security risk
    return modernAuthenticate(username, password);
}

// ERROR 14: Disabled Code with Flags
function featureFlagExample() {
    const FEATURE_ENABLED = false; // PENDING: Feature flag never cleaned up

    if (FEATURE_ENABLED) {
        return newImplementation();
    } else {
        return oldImplementation(); // PENDING: Old code never removed
    }
}

function experimentalFeature() {
    // @ts-ignore - PENDING: TypeScript ignore left in
    // eslint-disable-next-line - PENDING: ESLint disable left in
    const experimentalValue = someUnstableAPI();
    return experimentalValue;
}

// ERROR 15: Development Code in Production
function debugModeActive() {
    const DEBUG = true; // DORMANT: Debug mode left on in production

    if (DEBUG) {
        console.log('DEBUG: User data:', user.data);
        console.log('DEBUG: API keys:', process.env.API_KEYS);
        console.log('DEBUG: Config:', config);
    }

    return processData(user.data);
}

function verboseLogging() {
    // DORMANT: Verbose logging in production
    logger.setLevel('verbose');
    logger.info('Processing started');
    logger.debug('Input data:', JSON.stringify(data, null, 2));
    logger.trace('Stack trace:', new Error().stack);
}

// ERROR 16: Temporary Workarounds
function quickFixForIssue123(data) {
    // TEMPORARY FIX: Remove after migration to new API
    // FIXME: This breaks for large datasets
    if (data.length > 1000) {
        data = data.slice(0, 1000); // DORMANT: Silent data truncation
    }
    return processData(data);
}

function workaroundForRaceCondition() {
    // HACK: Add delay to avoid race condition
    // TODO: Implement proper async handling
    setTimeout(() => {
        actualWork();
    }, 1000); // DORMANT: Arbitrary delay - not a real fix
}

// ============================================================================
// CONFIGURATION & ENVIRONMENT ISSUES (3 categories)
// ============================================================================

// ERROR 17: Hardcoded Environment Values
function getDatabaseConfig() {
    // DORMANT: Should use environment variables
    return {
        host: 'localhost', // PENDING: Not configurable
        port: 5432,
        user: 'postgres', // PENDING: Hardcoded user
        password: 'password', // DORMANT: Hardcoded password
        database: 'mydb'
    };
}

function getApiEndpoints() {
    // DORMANT: URLs should be configurable
    return {
        apiUrl: 'http://localhost:3000/api',
        authService: 'http://localhost:3001/auth',
        paymentService: 'http://localhost:3002/payment'
    };
}

// ERROR 18: Missing Error Monitoring
function riskyOperation() {
    try {
        performRiskyTask();
    } catch (error) {
        console.error('Error occurred:', error);
        // DORMANT: Error not reported to monitoring service
        // No metrics, no alerts, no tracking
    }
}

function asyncErrorProne() {
    // DORMANT: No error boundary or monitoring
    const result = await fetchUserData();
    const processed = await processData(result);
    return processed;
}

// ERROR 19: Version Conflicts
function useConflictingLibraries() {
    // PENDING: Using multiple versions of similar libraries
    const lodash1 = require('lodash'); // version 4.17.21
    const underscore = require('underscore'); // similar functionality
    const ramda = require('ramda'); // another functional library

    // DORMANT: Three libraries doing same thing - bundle size impact
    return { lodash1, underscore, ramda };
}

// ============================================================================
// ASYNC/AWAIT PROMISE ISSUES (3 categories)
// ============================================================================

// ERROR 20: Mixed Promise Styles
function mixedPromiseStyles() {
    // PENDING: Mixing callbacks and promises
    fs.readFile('file.txt', (err, data) => {
        if (err) {
            Promise.reject(err);
        }
        return Promise.resolve(data);
    });
}

function asyncWithCallbacks() {
    // DORMANT: Using async/await but also callbacks
    return new Promise((resolve, reject) => {
        database.query('SELECT * FROM users', (err, results) => {
            if (err) reject(err);
            resolve(results);
        });
    });
}

// ERROR 21: Unhandled Promise Rejections
function fireAndForget() {
    // DORMANT: Promise created but never handled
    fetchDataAsync()
        .then(data => updateUI(data));
    // No .catch() handler
}

function concurrentOperations() {
    // DORMANT: Multiple promises without Promise.all()
    const result1 = fetch('/api/users');
    const result2 = fetch('/api/orders');
    const result3 = fetch('/api/products');
    // Not waiting for all to complete
    return { result1, result2, result3 };
}

// ERROR 22: Missing Async Return
async function fetchDataMissingReturn() {
    // PENDING: async function without explicit return
    const data = await fetch('/api/data');
    processSync(data);
    // Missing return statement
}

async function processDataChain() {
    // DORMANT: await chain without proper error handling
    const user = await getUser(userId);
    const orders = await getOrders(user.id);
    const items = await getItems(orders[0].id);
    const products = await getProducts(items.map(i => i.productId));
    // No error handling anywhere in chain
    return products;
}

// ============================================================================
/// SECURITY IN WAITING (2 categories)
// ============================================================================

// ERROR 23: Future Security Vulnerabilities
function storeSessionData() {
    // PENDING: Storing sensitive data in session without encryption
    session.user = {
        id: user.id,
        email: user.email,
        ssn: user.ssn, // DORMANT: SSN in session
        creditCard: user.creditCard // DORMANT: Credit card in session
    };
}

function logSensitiveInfo() {
    // DORMANT: Logging sensitive information
    logger.info('User login:', {
        username: user.username,
        password: user.password, // PENDING: Password in logs
        apiKey: user.apiKey // PENDING: API key in logs
    });
}

// ERROR 24: Authentication Weaknesses
function weakTokenGeneration() {
    // PENDING: Weak random token generation
    return Math.random().toString(36).substring(2); // Not cryptographically secure
}

function insecureSessionManagement() {
    // DORMANT: Long-lived sessions without expiration
    const sessionDuration = 365 * 24 * 60 * 60 * 1000; // 1 year
    sessions.create(user.id, { duration: sessionDuration });
}

module.exports = {
    // Deprecation errors
    createHash,
    readFileOldWay,
    makeRequestOld,
    processPayment_OLD,
    validateUserInput,
    formatDate,
    fetchUrl,
    connectToDatabase,
    // Resource leaks
    getUserById_PendingLeak,
    processOrders_PendingLeak,
    setupButtonHandler_PendingLeak,
    startDataPolling_PendingLeak,
    readMultipleFiles_PendingLeak,
    processLogFile_PendingLeak,
    scheduleTask_PendingLeak,
    createRecurringTask_PendingLeak,
    // Future compatibility
    getCookie_PendingDeprecation,
    detectBrowser_PendingDeprecation,
    useDeprecatedPackages,
    useOldNodeAPIs,
    // Technical debt
    calculateTotal_OLD,
    authenticateUser_DEPRECATED,
    featureFlagExample,
    experimentalFeature,
    debugModeActive,
    verboseLogging,
    quickFixForIssue123,
    workaroundForRaceCondition,
    // Configuration issues
    getDatabaseConfig,
    getApiEndpoints,
    riskyOperation,
    asyncErrorProne,
    useConflictingLibraries,
    // Async issues
    mixedPromiseStyles,
    asyncWithCallbacks,
    fireAndForget,
    concurrentOperations,
    fetchDataMissingReturn,
    processDataChain,
    // Security in waiting
    storeSessionData,
    logSensitiveInfo,
    weakTokenGeneration,
    insecureSessionManagement
};
