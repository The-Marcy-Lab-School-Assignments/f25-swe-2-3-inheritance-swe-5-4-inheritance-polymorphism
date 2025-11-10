class Quadrilateral {
  constructor(one, two, three, four) {
    this.side1 = one;
    this.side2 = two;
    this.side3 = three;
    this.side4 = four

    this.perimeter = one + two + three + four
  }
  getPerimeter() {
    return (this.perimeter);
  }
}

class Rectangle extends Quadrilateral {

  constructor(one, two) {
    super(one, two, one, two)

    this.side3 = one
    this.side4 = two

    //this.perimeter = (one * 2) + (two * 2)
    this.area = one * two
  }
  getArea() {
    return this.area;
  }
}

class Square extends Rectangle {
  constructor(one) {
    super(one, one, one, one)

    this.side2 = one
    this.side3 = one
    this.side4 = one

    // this.perimeter = one * 4
    // this.area = one ** one
    this.diagonal = (one * (Math.sqrt(2)))
  }
  getDiagonal() {
    return this.diagonal;
  }
}

/* Be creative with this one! */
class Person {
  static #names = []
  constructor(name, age, hasJob) {
    this.name = name
    this.age = age
    this.hasJob = hasJob
  }

  statePerson() {
    if (this.hasJob === true) {
      Person.#names.push(this.name)
      return `Hi, my name is ${this.name}, I am ${this.age} years olds, and I do have a job.`
    } else {
      return `Hi, my name is ${this.name}, I am ${this.age} years olds, and I don't have a job.`
    }
  }

  static findPerson(name) {
    const index = Person.#names.findIndex(n => n === name)
    if (index !== -1) {
      return `${name} is in the employed list.`
    } else {
      return `${name} was not found in the employed list.`
    }
  }
}


module.exports = {
  Quadrilateral,
  Rectangle,
  Square,
  Person,
};
