const rates = { lahore: 150, karachi: 350 };
const deliveryCharge = (city) => rates[city.toLowerCase()];
module.exports = deliveryCharge;
