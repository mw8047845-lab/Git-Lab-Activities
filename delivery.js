const rates = { lahore: 150, karachi: 250 };
const deliveryCharge = (city) => rates[city.toLowerCase()];
module.exports = deliveryCharge;
