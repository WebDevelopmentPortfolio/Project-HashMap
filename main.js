import { HashMap } from "./hashMap.js";

const test = new HashMap();

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log(test.keyValuePairs);
console.log(test.remove('elephant'));
console.log(test.keyValuePairs);
console.log(test.length());
console.log(test.keys());
console.log(test.values());
console.log(test.entries());

test.set('moon', 'silver');

console.log(test.keyValuePairs);
console.log(test.length());
console.log(test.loadFactor);
console.log(test.capacity);

test.set('house and lot', 'modern');
test.set('airplane', 'modern');
test.set('butterfly', 'monarch');
test.set('bird', 'owl');
test.set('fish', 'clownfish');

console.log(test.keyValuePairs);
console.log(test.length());
console.log(test.loadFactor);
console.log(test.capacity);

test.set('ice cream', 'pink');
test.set('airplane', 'giant');
test.set('bird', 'parrot');
test.set('fish', 'shark');
test.set('kite', 'white');
test.set('jacket', 'denim');
test.set('moon', 'round');
test.set('banana', 'green');
test.set('dog', 'black');
test.set('frog', 'gray');
test.set('hat', 'red');

console.log(test.keyValuePairs);
console.log(test.length());
console.log(test.loadFactor);
console.log(test.capacity);
console.log(test.keys());
console.log(test.values());
console.log(test.entries());