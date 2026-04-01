// Exercise 8 — Refactor
// ---------------------
// GOAL: The if...else below works correctly. Rewrite it as a single ternary
//       expression that assigns the value to shippingLabel.
// Hint: you only need one line to replace the entire if...else block.

const cartTotal = 1200;
let shippingLabel;

shippingLabel = cartTotal >= 1000 ? "FREE" : "$9.99";

//if (cartTotal >= 1000) {
//  shippingLabel = "FREE";
//} else {
////  shippingLabel = "$9.99";
//}

console.log("Shipping: " + shippingLabel);

// Refactor:
//em, look at the example from exercise-06 and try to run the correct conditions first.
//Then, use `shippingLabel` to replace the condition value, and use the `cartTotal` variable to create a condition
//  that if the quantity is greater than or equal to 1,000, display "FREE"; if it's less than 1,000, display "$9.99".