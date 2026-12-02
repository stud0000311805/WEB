// ЗАДАНИЕ 1

function pickPropArray(objects, prop) {
    const values = [];

    for (const obj of objects) {
        if (Object.hasOwn(obj, prop)) {
            values.push(obj[prop]);
        }
    }

    return values;
}

const students = [
    { name: 'Павел', age: 20 },
    { name: 'Иван', age: 20 },
    { name: 'Эдем', age: 20 },
    { name: 'Денис', age: 20 },
    { name: 'Виктория', age: 20 },
    { age: 40 },
];

console.log(pickPropArray(students, 'name'));

// ЗАДАНИЕ 2

function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counter1 = createCounter();

counter1();
counter1();
counter1();

// ЗАДАНИЕ 3

function spinWords(string) {
    const result = [];
    const words = string.split(' ');

    for (const word of words) {
        if (word.length >= 5) {
            result.push(word.split('').reverse().join(''));
        } else {
            result.push(word);
        }
    }

    return result.join(' ');
}

const result1 = spinWords('Привет от Legacy');
console.log(result1); // тевирП от ycageL

const result2 = spinWords('This is a test');
console.log(result2); // This is a test

// ЗАДАНИЕ 4

function task4(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {

                return [i, j];
            }
        }
    }
}

console.log(task4([2, 7, 11, 15], 9)); // [0, 1]


// ЗАДАНИЕ 5

function task5(words) {
    if (words.length == 0) {

        return '';
    }

    const first = words[0];
    let result = '';

    for (let start = 0; start < first.length; start++) {
        for (let end = start + 2; end <= first.length; end++) {
            const part = first.slice(start, end);
            let count = 0;

            for (const word of words) {
                if (word.includes(part)) {
                    count++;
                }
            }

            if (count == words.length && part.length > result.length) {
                result = part;
            }
        }
    }

    return result;
}

console.log(task5(['цветок', 'поток', 'хлопок'])); // 'ок'
console.log(task5(['собака', 'гоночная машина', 'машина'])); // ''