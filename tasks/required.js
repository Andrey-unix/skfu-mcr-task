/*
 * JS-01: обязательные задания.
 * Реализации по формулировкам TASK.md.
 */

// task-00 — вывести и вернуть приветствие.
export const helloWorld = () => {
    const message = 'Hello, World!';
    console.log(message);
    return message;
};

// task-01 — вернуть строку без преобразования других типов.
export const getString = (str) => {
    return typeof str === 'string' ? str : undefined;
};

// task-02 — базовые операции с массивами.
export const getLength = (arr) => arr.length;

export const getFirst = (arr) => arr[0];

export const getLast = (arr) => arr[arr.length - 1];

export const pushElement = (arr, elem) => {
    arr.push(elem);
    return arr;
};

export const popElement = (arr) => arr.pop();

// task-03 — сформировать описание, используя деструктуризацию и интерполяцию.
export const getAnimalDescription = ({ animal, legs, color }) => {
    return `The ${color} ${animal} has ${legs} legs`;
};

// task-04 — получить ключи и значения объекта.
export const getObjKeys = (obj) => Object.keys(obj);

export const getObjValues = (obj) => Object.values(obj);

// task-05 — создать новый объект, объединив исходные свойства и обновления.
export const patchObj = (obj, updates) => ({ ...obj, ...updates });

// task-06 — вернуть новый массив без указанного элемента.
// Исходный массив остаётся неизменным; удаляются все совпадающие элементы.
export const deleteItem = (arr, item) => arr.filter((element) => element !== item);

// task-07 — вернуть новый массив с удвоенными числами.
export const multiplyByTwo = (arr) => arr.map((number) => number * 2);

// task-08 — сгруппировать количество выполненных заданий по оценкам.
export const getAssessments = (arr) => {
    return arr.reduce((assessments, completedTasks) => {
        let grade;

        if (completedTasks === 10) {
            grade = 5;
        } else if (completedTasks >= 8) {
            grade = 4;
        } else if (completedTasks >= 5) {
            grade = 3;
        } else {
            grade = 2;
        }

        assessments[grade] = (assessments[grade] ?? 0) + 1;
        return assessments;
    }, {});
};

// task-09 — проверить наличие boolean и непустой массив строк.
export const hasBoolean = (arr) => arr.some((item) => typeof item === 'boolean');

export const isStringArray = (arr) => {
    return arr.length > 0 && arr.every((item) => typeof item === 'string');
};

// task-10 — эмо-стиль: заменить В/в на Ф/ф, чётные позиции сделать заглавными.
export const return2007 = (str) => {
    const transformed = str
        .split('')
        .reduce((characters, character, index) => {
            const replaced = character === 'В' ? 'Ф' : character === 'в' ? 'ф' : character;
            characters.push(index % 2 === 0 ? replaced.toUpperCase() : replaced.toLowerCase());
            return characters;
        }, [])
        .join('');

    return `${transformed}:*`;
};
