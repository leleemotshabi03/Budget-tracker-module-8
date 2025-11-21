// State
let transactions = [];

// Elements
const form = document.getElementById("transactionForm");
const typeInput = document.getElementById("type");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const noteInput = document.getElementById("note");
const tableBody = document.getElementById("transactionTable");

const balanceEl = document.getElementById("balance");
const incomeTotalEl = document.getElementById("incomeTotal");
const expenseTotalEl = document.getElementById("expenseTotal");

// Format currency
function formatCurrency(num) {
  return "R " + num.toFixed(2);
}

// Update totals
function updateTotals() {
  let income = transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  let expense = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  let balance = income - expense;

  incomeTotalEl.textContent = formatCurrency(income);
  expenseTotalEl.textContent = formatCurrency(expense);
  balanceEl.textContent = formatCurrency(balance);
}

// Render table
function renderTable() {
  tableBody.innerHTML = "";
  transactions.forEach((t, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${t.date}</td>
      <td>${t.type}</td>
      <td>${t.category}</td>
      <td>${t.note}</td>
      <td>${formatCurrency(t.amount)}</td>
      <td><button class="delete" onclick="deleteTransaction(${index})">Delete</button></td>
    `;

    tableBody.appendChild(row);
  });
}

// Delete transaction
function deleteTransaction(index) {
  transactions.splice(index, 1);
  renderTable();
  updateTotals();
}

// Form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const transaction = {
    type: typeInput.value,
    amount: parseFloat(amountInput.value),
    category: categoryInput.value,
    note: noteInput.value,
    date: new Date().toLocaleDateString()
  };

  transactions.push(transaction);
  renderTable();
  updateTotals();

  form.reset();
});