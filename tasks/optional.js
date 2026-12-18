/*
 * JS-01: дополнительные задания.
 * Реализации по формулировкам TASK.md.
 */

// task-optional-00 — факториал с помощью рекурсии.
export const factorial = (n) => {
    if (!Number.isInteger(n) || n < 0) {
        return NaN;
    }

    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
};

// task-optional-01 — число Фибоначчи по индексу с помощью рекурсии.
export const fibonacci = (index) => {
    if (!Number.isInteger(index)) {
        return -1;
    }

    if (index < 0) {
        return -1;
    }

    if (index === 0) {
        return 0;
    }

    if (index === 1) {
        return 1;
    }

    return fibonacci(index - 1) + fibonacci(index - 2);
};

// task-optional-02 — проверить, является ли значение falsy.
// Официальные тесты требуют true для falsy-значений и false для truthy.
export const isFalsy = (value) => !Boolean(value);

// task-optional-03 — проверить, читается ли строка одинаково в обе стороны.
export const palindrome = (str) => str === str.split('').reverse().join('');

// task-optional-04 — оставить все символы, чьё нормализованное значение повторяется.
export const keepRepeated = (str) => {
    const counts = new Map();

    for (const character of str) {
        const normalized = character.toLowerCase();
        counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
    }

    return str
        .split('')
        .filter((character) => counts.get(character.toLowerCase()) > 1)
        .join('');
};

// task-optional-05 — оставить по одному символу, сохранив регистр первого появления.
export const uniqueChars = (str) => {
    const seen = new Set();
    const result = [];

    for (const character of str) {
        const normalized = character.toLowerCase();

        if (!seen.has(normalized)) {
            seen.add(normalized);
            result.push(character);
        }
    }

    return result.join('');
};
