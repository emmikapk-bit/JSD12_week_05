// Exercise 6
// ----------
// GOAL: Set buttonLabel to "Out of Stock" when stock is 0,
//       and "Add to Cart" when stock is greater than 0.
// The ternary is syntactically correct but the logic is wrong.
// Find and fix the bug.

const stock = 0;

const buttonLabel = stock === 0 ? "Out of Stock" : "Add to Cart";
console.log(buttonLabel);

// Fix:
//Use "===" to specify the display condition: if the variable is 0, "Out of Stock" will be displayed; if any value other than 0, "Add to Cart" will be displayed.