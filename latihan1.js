class Animal {
  constructor(name) {
    this.name = name;
  }


  bark() {
    console.log(`${this.name} sedang menggonggong.`);
  }
} // <-- Close Animal class

class Dog extends Animal {
  constructor(name, color) {
    super(name);
    this.color = color;
  }
  bark() {
    console.log(`${this.name} warna ${this.color} sedang menggonggong.`);
  }
}

class Bird extends Animal {
  fly() {
    console.log(`${this.name} sedang terbang.`);
  }
  bersuara() {
    console.log(`${this.name} sedang berkicau.`);
  }
}

const dog = new Dog("Kumar", "hitam");
dog.bark();

const bird = new Bird("Ilham");
bird.name = "Ilham";
bird.fly();
bird.bersuara();