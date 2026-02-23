let totalIncome = 0;
let totalExpense = 0;

function addIncome() {
    let income = parseInt(document.getElementById("incomeInput").value);
    if (!isNaN(income)) {
        totalIncome += income;
        document.getElementById("totalIncome").innerText = totalIncome;
        calculateProfit();
    }
}

function addExpense() {
    let expense = parseInt(document.getElementById("expenseInput").value);
    if (!isNaN(expense)) {
        totalExpense += expense;
        document.getElementById("totalExpense").innerText = totalExpense;
        calculateProfit();
    }
}

function calculateProfit() {
    document.getElementById("profit").innerText = totalIncome - totalExpense;
}