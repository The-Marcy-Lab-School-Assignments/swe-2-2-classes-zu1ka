class Rectangle {
  constructor(length, width) {
    this.length = length;
    this.width = width;
  }

  getArea() {
    return this.length * this.width;
  }

  getPerimeter() {
    return 2 * (this.length + this.width);
  }

  isSquare() {
    return this.length === this.width;
  }
}


// Create a class Rectangle.

// The Rectangle() constructor accepts two parameters:

// length (number)
// width (string)
// Instance methods:

// getArea — returns the area of the rectangle (length * width)
// getPerimeter — returns the perimeter of the rectangle (sum of all four sides)
// isSquare — returns true if the rectangle is a square, false if not

class Vehicle {
  constructor(type, capacity, color = "black") {
    this.type = type;
    this.capacity = capacity;
    this.color = color;
    this.passengers = [];
    color ? this.color = color : this.color = `black`
  }

  paint(newColor) {
    this.color = newColor;
    return this.color;
  }

  addPassenger(passenger) {
    if (this.passengers.length < this.capacity) {
      this.passengers.push(passenger);
      return this.passengers.length;
    } else {
      return -1; 
    }
  }
}

class PasswordManager {
  #password; 

  constructor(password) {
    this.#password = password;
  }

  checkPassword(attempt) {
    return attempt === this.#password;
  }

  setPassword(oldPassword, newPassword) {
    if (oldPassword === this.#password) {
      this.#password = newPassword;
      return true;
    }
    return false;
  }
}
class TodoList {
  #items; 

  constructor(title) {
    this.title = title;
    this.#items = [];
  }

  addItem(description) {
    this.#items.push(description);
    return this.#items.length;
  }

  removeItem(description) {
    const index = this.#items.indexOf(description);
    if (index === -1) {
      return null;
    }
    const removed = this.#items.splice(index, 1);
    return removed[0];
  }

  getItems() {
    return [...this.#items]; 
  }
}

class BankAccount {
  #balance;
  static #totalHoldings = 0;

  constructor(firstName, lastName, balance = 0) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.#balance = Number(balance) || 0;
    BankAccount.#totalHoldings += this.#balance;
  }

  showBalance() {
    return `Your balance is $${this.#balance.toFixed(2)}`;
  }

  deposit(amount) {
    this.#balance += amount;
    BankAccount.#totalHoldings += amount;
    return `Your balance is $${this.#balance.toFixed(2)}`;
  }

  withdraw(amount) {
    if (amount > this.#balance) {
      return "You do not have enough funds.";
    }

    this.#balance = Number((this.#balance - amount).toFixed(2));
    BankAccount.#totalHoldings = Number(
      (BankAccount.#totalHoldings - amount).toFixed(2)
    );

    return `Your balance is $${this.#balance.toFixed(2)}`;
  }

  static getTotalHoldings() {
    return BankAccount.#totalHoldings;
  }
}
module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
