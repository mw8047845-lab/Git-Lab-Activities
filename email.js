const isValidEmail = (email) => /^[a-z0-9]+@[a-z]+\.com$/.test(email);
module.exports = isValidEmail;
