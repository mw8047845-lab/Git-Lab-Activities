const isValidEmail = (email) => /^[^@]+@[^@]+\.[^@]+$/.test(email);
module.exports = isValidEmail;
