//N2
const products = [
    {name: "Laptop", price: 1200},
    {name: "phone", price: 2000},
    {name: "mause", price: 140},
    {name: "keyboard", price: 450},
    {name: "Monitor", price: 1000}
];

const totalPrice = products.reduce((sum, product) => sum + product.price, 0)
console.log(totalPrice); //4790
 
//N3
const names = ["nika keshelava", "luka tomoshevski", "luka sixarulidze", "luka suara", "grdzelo"];

const nameCounts = names.reduce((acc, name) => {
    acc[name] = (acc[name] || 0) + 1;
    return acc;
}, {})

console.log(nameCounts); 

//N4
const numbers = [2, 3, 4, 5, 6];

const result = numbers.reduce((acc, num) => {
    if (num % 2 === 0) {
        return acc * num;
    } else {
        return acc + num;
    }
}, 1);

console.log(result);

//N5
const account = {
    _balance: 100,

    get balance() {
        return this._balance * 0.8;
    },

    set balance(value) {
        if (Number.isInteger(value) && value > 50) {
            this._balance = value;
        } else {
            console.log("Balance must be integer greater than 50.");
        }
    }
};

console.log(account.balance); //80
account.balance = 200;
console.log(account.balance); //160
account.balance = 30; //invalid -> rejected
account.balance = 75.5 //not an integer -> rejected

//N6
const runner = {
    _speed: 10,

    get speed() {
        if (this._speed > 100) {
            return `Super Speed: ${this._speed}`;
        }
        return this._speed;
    },

    set speed(newSpeed) {
        if (newSpeed > this._speed) {
            this._speed = newSpeed;
        } else {
            console.log("New speed must be greater than current speed.");
        }
    }
};

console.log(runner.speed); //10
runner.speed = 120;
console.log(runner.speed); // "Super Speed:120" 
runner.speed = 50; //Not greater than 120 -> rejected