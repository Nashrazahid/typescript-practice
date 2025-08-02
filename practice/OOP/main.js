"use strict";
//encapsulation : aik chez mein bohat kuch samaya hua hai
//blue print: class
//inheritance : warasat ki tarha hai
const mycar = {
    brand: "toyota",
    model: "corola",
    year: "2024",
    displaydetails: function () {
        return `brand ${mycar.brand}
           model ${mycar.model}
           year ${mycar.model}`;
    }
};
console.log(mycar.displaydetails());
class Car {
    constructor() {
        this.brand = "toyota";
        this.model = "corola";
        this.year = 2024;
    }
}
const cars = new Car();
console.log(cars);
