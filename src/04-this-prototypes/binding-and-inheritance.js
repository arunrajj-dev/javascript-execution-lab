export function regularThis() {
  return this;
}
export const arrowThis = () => this;
export function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `Hello ${this.name}`;
};
export function Engineer(name, language) {
  Person.call(this, name);
  this.language = language;
}
Engineer.prototype = Object.create(Person.prototype, {
  constructor: { value: Engineer, writable: true, configurable: true },
});
export class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return this.name;
  }
}
export class Dog extends Animal {
  speak() {
    return `${super.speak()}: woof`;
  }
}
export function bindingDemo() {
  const object = {
    name: 'Ada',
    greet: Person.prototype.greet,
    makeArrow() {
      return () => this.name;
    },
  };
  const extracted = object.greet;
  let lost;
  try {
    extracted();
  } catch (error) {
    lost = error.name;
  }
  return [
    object.greet(),
    extracted.call({ name: 'Lin' }),
    extracted.apply({ name: 'Grace' }, []),
    extracted.bind(object)(),
    object.makeArrow().call({ name: 'ignored' }),
    lost,
  ];
}
if (import.meta.main) {
  console.log(
    'plain and arrow undefined:',
    regularThis() === undefined,
    arrowThis() === undefined,
  );
  console.log(JSON.stringify(bindingDemo()));
  console.log(new Engineer('Ada', 'JS').greet());
  console.log(new Dog('Rex').speak());
}
