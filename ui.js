import { formatDate } from "./utils.js";

/**
 * Отрисовка строки таблицы
 * @param {object} transaction
 * @returns {HTMLElement}
 */
export function renderTransactionRow(transaction) {

    const row = document.createElement("tr");

    if (transaction.amount > 0) {
        row.classList.add("plus");
    }
    else {
        row.classList.add("minus");
    }

    const shortDescription =
        transaction.description
        .split(" ")
        .slice(0, 4)
        .join(" ");

    row.dataset.id = transaction.id;

    row.innerHTML = `
        <td>${formatDate(transaction.date)}</td>
        <td>${transaction.category}</td>
        <td>${shortDescription}</td>
        <td>
            <button class="delete-btn">
                Удалить
            </button>
        </td>
    `;

    return row;
}

/**
 * Обновление общей суммы
 * @param {number} total
 */
export function updateTotal(total) {

    const totalElement =
        document.getElementById("total");

    totalElement.textContent =
        `Общая сумма: ${total}`;
}

/**
 * Полная информация о транзакции
 * @param {object} transaction
 */
export function showDetails(transaction) {

    const details =
        document.getElementById("details");

    details.innerHTML = `
        <h3>Информация</h3>

        <p>
            <b>Сумма:</b>
            ${transaction.amount}
        </p>

        <p>
            <b>Категория:</b>
            ${transaction.category}
        </p>

        <p>
            <b>Описание:</b>
            ${transaction.description}
        </p>
    `;
}