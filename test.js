const assert = require("assert");
const isValidEmail = require("./email");
assert(isValidEmail("john.doe+news@mail.co.uk"));
assert(isValidEmail("  ali@example.com "));
assert(!isValidEmail("ali khan@example.com"));
assert(!isValidEmail("ali.example.com"));
assert(!isValidEmail(null));
console.log("All tests passed");
