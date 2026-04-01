// Exercise 1
// ----------
// GOAL: Log "In stock" if stockStatus is "available", otherwise log "Out of stock".
// There is one bug on the if condition line. Find and fix it.

const stockStatus = "available";

if (stockStatus === "available") {
  console.log("In stock");
} else {
  console.log("Out of stock");
}

// Fix:
////Change from = to === to check if the variable is true or false. 
// If it's true, it will display "In stock", but if it's false, it will display "Out of stock".