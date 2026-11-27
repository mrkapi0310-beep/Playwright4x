function placeOrder(orderId, callback) {
    console.log(`Order placed with ID: ${orderId}`);
    callback(orderId);
}
function processPayment(orderId) {
    console.log(`Payment processed for order ID: ${orderId}`);
}
placeOrder(12345, processPayment);