console.log("Machine Added");

// ------------------------
// Utility Functions
// ------------------------
function getValueForm(id) {
    const input = document.getElementById(id);
    return input.value.trim();
}

function getBalance() {
    const balanceElement = document.getElementById("user-current-balance");
    const balanceText = balanceElement.innerText.replace(/,/g, '');
    return Number(balanceText);
}

function setBalance(value) {
    const balanceElement = document.getElementById("user-current-balance");
    balanceElement.innerText = Number(value).toLocaleString();
}

function showOnly(id) {
    const sections = ["add-money", "cashout-main-section", "history", "transfer-money"];
    sections.forEach(sec => {
        const el = document.getElementById(sec);
        if (sec === id) el.classList.remove("hidden");
        else el.classList.add("hidden");
    });
}

// ------------------------
// Add Money Logic
// ------------------------
document.getElementById("add-money-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const bankAccount = getValueForm("add-money-bank");
    const account = getValueForm("add-money-number");
    const amount = Number(getValueForm("add-money-amount"));
    const pin = getValueForm("add-money-pin");

    if (!bankAccount || bankAccount === "Select a Bank") { alert("Select a bank"); return; }
    if (account.length !== 11 || isNaN(account)) { alert("Invalid account"); return; }
    if (amount <= 0 || isNaN(amount)) { alert("Invalid amount"); return; }
    if (pin.length !== 4 || isNaN(pin)) { alert("PIN must be 4 digits"); return; }

    const newBalance = getBalance() + amount;
    setBalance(newBalance);

    const history = document.getElementById("history-container");
    const newHistory = document.createElement("div");
    newHistory.classList.add("transaction-card", "p-5", "bg-base-100", "mb-2");
    newHistory.innerHTML = `
        <h2> Add Money</h2>
        <p><strong>Type:</strong> Add Money</p>
        <p><strong>Bank:</strong> ${bankAccount}</p>
        <p><strong>Amount:</strong> $${amount.toLocaleString()}</p>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
        <p><strong>Account:</strong> ${account}</p>
    `;
    history.appendChild(newHistory);

    alert(`Add Money Successful! New Balance: $${newBalance.toLocaleString()}`);
    this.reset();
});

// ------------------------
// Cashout Logic
// ------------------------
document.getElementById("cashout-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const agentNumber = getValueForm("cashout-agent-number-input");
    const amount = Number(getValueForm("cashout-amount-input-field"));
    const pin = getValueForm("cashout-pin-input-field");
    const savedNumber = localStorage.getItem("savedNumber") || "01883650010";
    const savedPin = localStorage.getItem("savedPin") || "0000";

    if (agentNumber !== savedNumber) { alert("Invalid Agent Number"); return; }
    if (amount <= 0 || isNaN(amount)) { alert("Invalid amount"); return; }
    if (pin !== savedPin) { alert("Invalid PIN"); return; }
    if (getBalance() - amount < 0) { alert("Insufficient balance!"); return; }

    const newBalance = getBalance() - amount;
    setBalance(newBalance);

    const history = document.getElementById("history-container");
    const newHistory = document.createElement("div");
    newHistory.classList.add("transaction-card", "p-5", "bg-base-100", "mb-2");
    newHistory.innerHTML = `
        <h2> Cash out </h2>
        <p><strong>Type:</strong> Cash Out</p>
        <p><strong>Amount:</strong> $${amount.toLocaleString()}</p>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
        <p><strong>Agent Number:</strong> ${agentNumber}</p>
    `;
    history.appendChild(newHistory);

    alert(`Cashout Successful! New Balance: $${newBalance.toLocaleString()}`);
    this.reset();
});

// ------------------------
// Transfer Money Logic
// ------------------------
document.getElementById("transfer-money-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const accountNumber = getValueForm("user-account-number");
    const amount = Number(getValueForm("transfer-amount"));
    const pin = getValueForm("transfer-pin");
    const savedPin = "0000";

    if (accountNumber.length !== 11 || isNaN(accountNumber)) { alert("Invalid account number"); return; }
    if (amount <= 0 || isNaN(amount)) { alert("Invalid amount"); return; }
    if (pin.length !== 4 || pin !== savedPin) { alert("Invalid PIN"); return; }
    if (getBalance() - amount < 0) { alert("Insufficient balance!"); return; }

    const newBalance = getBalance() - amount;
    setBalance(newBalance);

    const history = document.getElementById("history-container");
    const newHistory = document.createElement("div");
    newHistory.classList.add("transaction-card", "p-5", "bg-base-100", "mb-2");
    newHistory.innerHTML = `
        <h2> Transfer Money </h2>
        <p><strong>Type:</strong> Transfer</p>
        <p><strong>Amount:</strong> $${amount.toLocaleString()}</p>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
        <p><strong>Account Number:</strong> ${accountNumber}</p>
    `;
    history.appendChild(newHistory);

    alert(`Transfer Successful! New Balance: $${newBalance.toLocaleString()}`);
    this.reset();
});


// ------------------------
// Get Bonus Logic
// ------------------------
document.getElementById("get-bonus-form").addEventListener("submit", function(e){
    e.preventDefault();

    const coupon = getValueForm("bonus-coupon");

    if(!coupon){
        alert("Please enter a valid coupon");
        return;
    }

    // Example: success message
    alert(`Coupon "${coupon}" applied successfully!`);
    this.reset();
});

