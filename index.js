import {
    createTransaction,
    addTransaction,
    removeTransaction,
    transactions,
    calculateTotal
}
from "./transactions.js";

import {
    renderTransactionRow,
    updateTotal,
    showDetails
}
from "./ui.js";

const form =
    document.getElementById("transaction-form");

const table =
    document
    .querySelector("#transaction-table tbody");

/**
 * Проверка формы
 * @param {string} amount
 * @param {string} category
 * @param {string} description
 * @returns {boolean}
 */
function validateForm(
    amount,
    category,
    description
) {

    if ( amount === "" || category === "" || description === "") {
        alert("Заполните все поля");
        return false;
    }

    return true;
}

/**
 * Добавление транзакции
 */
form.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const amount =
            document.getElementById("amount").value;

        const category =
            document.getElementById("category").value;

        const description =
            document.getElementById("description").value;

        const isValid = validateForm(
            amount,
            category,
            description
        );

        if (!isValid) {
            return;
        }

        const transaction =
            createTransaction(
                Number(amount),
                category,
                description
            );

        addTransaction(transaction);

        const row =
            renderTransactionRow(transaction);

        table.appendChild(row);

        updateTotal(calculateTotal());

        form.reset();
    }
);

/**
 * Делегирование событий
 */
table.addEventListener(
    "click",
    function(event) {

        const row =
            event.target.closest("tr");

        const id = row.dataset.id;

        if (
            event.target.classList.contains(
                "delete-btn"
            )
        ) {

            removeTransaction(id);

            row.remove();

            updateTotal(calculateTotal());

            return;
        }

        const transaction =
            transactions.find(
                item => item.id == id
            );

        showDetails(transaction);
    }
);