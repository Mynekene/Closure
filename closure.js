'use strict';

// Вправа 1. Функція seq з замиканнями та чейнінгом

// Функції зберігаємо в масиві всередині замикання.
// Якщо в результаті прикладів з завдання (17, 24, 3) подивитись уважно,
// то видно, що функції виконуються з кінця до початку,
// тому цикл іде від останньої функції до першої
function seq(...args) {
  const functions = [...args];

  const inner = (value) => {
    // якщо передали функцію, то просто додаємо її в список
    // і повертаємо inner, щоб можна було викликати далі по ланцюжку
    if (typeof value === 'function') {
      functions.push(value);
      return inner;
    }
    // якщо передали число, то виконуємо всі функції
    let result = value;
    for (let i = functions.length - 1; i >= 0; i--) {
      result = functions[i](result);
    }
    return result;
  };

  return inner;
}

// Перевірка
const r1 = seq(x => x + 7)(x => x * 2)(5);
console.log(r1); // 17

const r2 = seq(x => x * 2)(x => x + 7)(5);
console.log(r2); // 24

const r3 = seq(x => x + 1)(x => x * 2)(x => x / 3)(x => x - 4)(7);
console.log(r3); // 3

// Вправа 2. Функція array зі своїм масивом у замиканні

function array() {
  const items = [];

  // отримання елемента за індексом: a(i)
  const arr = (index) => items[index];

  // додавання елемента в кінець: a.push(value)
  arr.push = (value) => {
    items.push(value);
  };

  // видалення останнього елемента: a.pop()
  arr.pop = () => items.pop();

  return arr;
}

// Перевірка
const arr = array();

arr.push('first');
arr.push('second');
arr.push('third');

console.log(arr(0)); // first
console.log(arr(1)); // second
console.log(arr(2)); // third

console.log(arr.pop()); // third
console.log(arr.pop()); // second
console.log(arr.pop()); // first

console.log(arr.pop()); // undefined
