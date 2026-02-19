console.log("Machine Added");

function getValueForm(id) {
    const input = document.getElementById(id);
    const value = input.value.trim();  // Trim extra spaces
    console.log(id, value);
    return value;
}

function getBalance() {
    const balanceElement = document.getElementById("user-current-balance");
    const balanceText = balanceElement.innerText.replace(/,/g, ''); // Remove commas if any
    console.log("Current balance:", Number(balanceText));
    return Number(balanceText);
}

function setBalance(value) {
    const balanceElement = document.getElementById("user-current-balance");
    balanceElement.innerText = Number(value).toLocaleString();  // Add comma for formatting
}

function showOnly(id) {
    const addMoney = document.getElementById("add-money");
    const cashout = document.getElementById("cashout-main-section");

    addMoney.classList.add("hidden");
    cashout.classList.add("hidden");

    const selected = document.getElementById(id);
    selected.classList.remove("hidden");
}
