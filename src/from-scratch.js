class Quadrilateral {
  constructor(side1, side2, side3, side4) {
    this.side1 = side1;
    this.side2 = side2;
    this.side3 = side3;
    this.side4 = side4;
  }
  getPerimeter() {
    return this.side1 + this.side2 + this.side3 + this.side4;
  }
};

class Rectangle extends Quadrilateral {
  constructor(width, height) {
    super(width, height, width, height);

  }
  getArea() {
    return this.side1 * this.side2;
  }



}

class Square extends Rectangle {
  constructor(side) {
    super(side, side)
  }
  getDiagnonal() {
    return Math.sqrt(2) * this.side1;
  }
}

/* Be creative with this one! */
class Person {
  static #allPeople = [];

  constructor(name, age, mood) {
    this.name = name;
    this.age = age;
    this.mood = mood;

    this.hobbies = [];
    this.energy = 100;
    this.friends = [];

    Person.#allPeople.push(this);
  }
  //---------------instance method---------------
  pickUpHobby(hobby) {
    this.hobbies.push(hobby);
    this.energy -= 5;
    return `${this.name} learned ${hobby} and lost 5 energy.`;
  }

  celebrateBirthday() {
    this.age++;
    this.energy -= 5;
    return `${this.name} turned ${this.age}! Energy up.`;
  }
  checkMood() {
    if (this.energy > 80) this.mood = "hype";
    else if (this.energy > 40) this.mood = "chill";
    else this.mood = "tired";
    return `${this.name} is feeling ${this.mood}.`;
  }

  addFriend(otherPerson) {
    if (!(otherPerson instanceof Person))
      this.friends.push(otherPerson.name);
    this.energy -= 2;
    return `${this.name}, age ${this.age}, mood: ${this.mood}, ${this.hobbies.join}(", ") || "none").`;
  }

  //------------------the class method------
  static list() {
    return Person.#allPeople;
  }
  static find(name) {
    return Person.#allPeople.find(p => p.name === name);
  }

}

module.exports = {
  Quadrilateral,
  Rectangle,
  Square,
  Person,
};
