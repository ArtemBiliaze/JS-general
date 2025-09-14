//*Class declaration
// class Car{
//
// }

//*Class expression
// const Bike = class{
//
// }

// function Train(type){
// this.type= type;
// }
//
// Train.prototype = Array
// const train = Train();

//console.dir(Car)
//const car = Car()

//*---------------------Classes-----------------------------
class Transport {
  constructor(type) {
    this.type = type;
  }
}

class Plain extends Transport {
  constructor(type, speed) {
    super(type);
    this.speed = speed;
  }
}
class Ship extends Transport {}
class Train extends Transport {}
class Vachile extends Transport {
  constructor(type) {
    super(type);
    //this.speed = speed;
  }

  drive() {
    console.log("I just drive to anywhere");
  }
}

class Car extends Vachile {
  static discount = 0.1;
  #price;
  #priceUnit = "$";
  static isCar(obj) {
    return obj instanceof this;
  }
  static getFullCarTitle(car) {
    return `${car.brand} ${car.model}`;
  }
  constructor(type, brand, model, price, engineVolume) {
    super(type);
    this.brand = brand;
    this.model = model;
    this.#price = price;
    this.engineVolume = engineVolume;
    this._tankVolume = 50;
  }

  get price() {
    return this.#addUnitPrice();
  }

  set price(price) {
    if (price > 0) {
      this.#price = price * (1 - Car.discount);
    }
  }

  #addUnitPrice() {
    return `${this.#price} ${this.#priceUnit}`;
  }

  fillFuel() {
    this._tankVolume += volume;
    return this._tankVolume <= 50
      ? `My ${this.brand} has ${this._tankVolume} liter of gas`
      : `Tank is full`;
  }
}

const honda = new Car("sedan", "Honda", "HRV", 30000, 2.5);

console.log(honda.price);
honda.price = 50000;
console.log(honda.price);
console.log(Car.isCar(honda));
console.log(Car.getFullCarTitle(honda));

// const an = new Plain('plain', 500)
// console.log(an)
