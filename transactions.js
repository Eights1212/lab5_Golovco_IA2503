import { generateId } from "./utils.js";

export const transactions = [];

/**
 * Создание транзакции
 * @param {number} amount
 * @param {string} category
 * @param {string} description
 * @returns {object}
 */
export function createTransaction(
    amount,
    category,
    description
) {

    return {
        id: generateId(),
        date: new Date(),
        amount,
        category,
        description
    };
}

/**
 * Добавление транзакции
 * @param {object} transaction
 */
export function addTransaction(transaction) {
    transactions.push(transaction);
}

/**
 * Удаление транзакции
 * @param {number} id
 */
export function removeTransaction(id) {

    const index = transactions.findIndex(
        item => item.id == id
    );

    if (index !== -1) {
        transactions.splice(index, 1);
    }
}

/**
 * Подсчёт общей суммы
 * @returns {number}
 */
export function calculateTotal() {

    return transactions.reduce(
        (sum, item) => sum + Number(item.amount),
        0
    );
}