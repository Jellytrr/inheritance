class Employee {
  constructor(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;
  }
}

class Manager extends Employee {
  constructor(name, position, salary, department) {
    super(name, position, salary);
    this.department = department;
  }

  lead() {
    console.log(`${this.name} memimpin departemen ${this.department}`);
  }
}

const manager = new Manager("Budi", "Manager", 10000000, "Keuangan");
manager.lead(); // Output: Budi memimpin departemen Keuangan