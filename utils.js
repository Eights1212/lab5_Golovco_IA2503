/**
 * Генерация ID
 * @returns {number}
 */
export function generateId() {
    return Date.now();
}

/**
 * Форматирование даты
 * @param {string} date
 * @returns {string}
 */
export function formatDate(date) {

    const newDate = new Date(date);

    return newDate.toLocaleString();
}