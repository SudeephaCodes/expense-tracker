let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Navigation
function goToAddPage() {
    window.location.href = "add-expense.html";
}

function goHome() {
    window.location.href = "index.html";
}

// Add expense
function addExpense() {
    const title = document.getElementById("title").value.trim();
    const amount = document.getElementById("amount").value;

    if (title === "" || amount === "") {
        alert("Enter valid details");
        return;
    }

    expenses.push({ title, amount: Number(amount) });
    localStorage.setItem("expenses", JSON.stringify(expenses));
    goHome();
}

// Delete expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderExpenses();
}

// Render expenses
function renderExpenses() {
    const list = document.getElementById("expense-list");
    const totalEl = document.getElementById("total");

    if (!list) return;

    list.innerHTML = "";
    let total = 0;

    expenses.forEach((e, index) => {
        total += e.amount;

        const li = document.createElement("li");
        li.innerHTML = `
            <span>${e.title} - ₹${e.amount}</span>
            <button class="delete-btn" onclick="deleteExpense(${index})">❌</button>
        `;
        list.appendChild(li);
    });

    totalEl.textContent = total;
}

renderExpenses();
