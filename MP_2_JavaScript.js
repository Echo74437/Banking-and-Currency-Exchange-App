/*
********************
Last name: Conducto, Ocampo, Marquez
Language: JavaScript
Paradigm(s): Procedural Programming, Imperative Programming, OOP
********************
*/

const prompt = require("prompt-sync")({ sigint: true });

// Constants
const ANNUAL_INTEREST_RATE = 0.05; // 5% per annum
const DAYS_IN_YEAR = 365;

// Supported currencies
const CURRENCIES = {
  1: { code: "PHP", name: "Philippine Peso" },
  2: { code: "USD", name: "United States Dollar" },
  3: { code: "JPY", name: "Japanese Yen" },
  4: { code: "GBP", name: "British Pound Sterling" },
  5: { code: "EUR", name: "Euro" },
  6: { code: "CNY", name: "Chinese Yuan Renminbi" },
};

// Exchange rates (as of Oct 23, 2025)
let exchangeRates = {
  PHP: 1.0,
  USD: 58.62,
  JPY: 0.38,
  GBP: 78.29,
  EUR: 68.00,
  CNY: 8.23,
};

// In-memory accounts
let accounts = {}; 

// ===== HELPERS =====

// Formats a number into a string with exactly two decimal places
function fmt(n) {
  return Number(n).toFixed(2);
}

// Returns true or false
function pause() {
  while (true) {
    const ans = prompt("Back to the Main Menu (Y/N): ").trim().toUpperCase();
    if (ans === "Y") 
      return true;
    else if (ans === "N") 
      return false;
    else console.log("Please enter Y or N.");
  }
}

// Lists available currencies in CURRENCIES object.
function listCurrencyOptions() {
  for (let key in CURRENCIES) {
    console.log(`[${key}] ${CURRENCIES[key].name} (${CURRENCIES[key].code})`);
  }
}

// Lists all registered accounts.
function selectAccount() {
  const names = Object.keys(accounts);
  if (names.length === 0) {
    console.log("No accounts registered yet.");
    pause();
    return null;
  }

  while (true) {
    console.log("Available accounts:");
    names.forEach((n, i) => console.log(`${i + 1}. ${n}`));
    const idx = Number(prompt("Select account number: ").trim());
    if (!isNaN(idx) && idx >= 1 && idx <= names.length) {
      return accounts[names[idx - 1]];
    }
    console.log("Invalid selection. Please try again.");
  }
}

// Performs the mathematical calculation for converting from one currency to another. Uses PHP as the base currency.
function convertCurrency(amount, from, to) {
  if (!exchangeRates[from] || !exchangeRates[to]) {
    console.log("Invalid currency.");
    return null;
  }
  const phpValue = amount * exchangeRates[from];
  return phpValue / exchangeRates[to];
}

// ===== PROGRAM FUNCTIONALITIES =====

// 1. Register Account Name
function registerAccount() {
  while (true) {
    console.clear();
    console.log("=== Register Account Name ===");

    while (true) {
      let name = prompt("Account Name (Lastname, Firstname): ").trim();
      if (!name) {
        console.log("Account name cannot be empty. Try again.");
        continue;
      }
      if (accounts[name]) {
        console.log("Account already exists. Try a different name.");
        continue;
      }
      accounts[name] = { name, balance: 0.0, currency: "PHP" };
      console.log(`Account created for ${name} with balance 0.00 PHP.\n`);
      break;
    }

    const goBack = pause();
    if (goBack) 
      break;
  }
}

// 2. Deposit Amount
function depositAmount() {
  while (true) {
    console.clear();
    console.log("=== Deposit Amount ===");
    const acct = selectAccount();
    if (!acct) 
      return;

    console.log(`\nAccount Name: ${acct.name}`);
    console.log(`Current Balance: ${fmt(acct.balance)}`);
    console.log(`Currency: ${acct.currency}\n`);

    let amount;
    while (true) {
      amount = Number(prompt("Deposit Amount (PHP): ").trim());
      if (!isNaN(amount) && amount > 0) 
        break;
      console.log("Invalid amount. Please enter a valid number.");
    }

    acct.balance += amount;
    console.log(`Updated Balance: ${fmt(acct.balance)} ${acct.currency}\n`);

    const goBack = pause();
    if (goBack) 
      break;
  }
}

// 3. Withdraw Amount
function withdrawAmount() {
  while (true) {
    console.clear();
    console.log("=== Withdraw Amount ===");
    const acct = selectAccount();
    if (!acct) 
      return;

    console.log(`\nAccount Name: ${acct.name}`);
    console.log(`Current Balance: ${fmt(acct.balance)}`);
    console.log(`Currency: ${acct.currency}\n`);

    while (true) {
      const amount = Number(prompt("Withdraw Amount (PHP): ").trim());
      if (isNaN(amount) || amount < 0) {
        console.log("Invalid amount. Try again.");
        continue;
      }
      if (amount > acct.balance) {
        console.log("Insufficient balance. Try again.");
        continue;
      }
      acct.balance -= amount;
      console.log(`Updated Balance: ${fmt(acct.balance)} ${acct.currency}\n`);
      break;
    }

    const goBack = pause();
    if (goBack) 
      break;
  }
}

// 4. Currency Exchange
function currencyExchange() {
  while (true) {
    console.clear();
    console.log("=== Currency Exchange ===");

    console.log("Source Currency Options:");
    listCurrencyOptions();
    console.log();

    let source; 
    while (true) {
      const s = prompt("Source Currency (number): ").trim();
      if (CURRENCIES[s]) {
        source = CURRENCIES[s]; 
        break;
      }
      console.log("Invalid selection. Try again.");
    }

    let amt;
    while (true) {
      amt = Number(prompt(`Source Amount (${source.code}): `).trim());
      if (!isNaN(amt) && amt > 0) break;
      console.log("Invalid amount. Try again.");
    }

    console.log("\nExchange Currency Options:");
    listCurrencyOptions();
    console.log();

    let target; 
    while (true) {
      const t = prompt("Exchange To (number): ").trim();
      if (CURRENCIES[t]) {
        target = CURRENCIES[t]; 
        break;
      }
      console.log("Invalid selection. Try again.");
    }

    const result = convertCurrency(amt, source.code, target.code);
    
    console.log(`${fmt(amt)} ${source.name} = ${fmt(result)} ${target.name}\n`);

    while (true) {
        const ans = prompt("Convert another currency (Y/N)? ").trim().toUpperCase();
        if (ans === 'Y') {
            break; 
        } else if (ans === 'N') {
            return; 
        } else {
            console.log("Please enter Y or N.");
        }
    }
  }
}

// 5. Record / Update Exchange Rates
function recordExchangeRates() {
  while (true) {
    console.clear();
    console.log("=== Record / Update Exchange Rates ===");
    listCurrencyOptions();
    console.log();

    let cur; 
    while (true) {
      const choice = prompt("Select Foreign Currency to update: ").trim();
      if (CURRENCIES[choice]) {
        cur = CURRENCIES[choice];
        break;
      }
      console.log("Invalid selection. Try again.");
    }

    if (cur.code === "PHP") {
      console.log("PHP is base currency and fixed at 1.00.");
      const goBack = pause();
      if (goBack) break;
      else continue;
    }

    let rate;
    while (true) {
      rate = Number(prompt(`Enter new rate (1 ${cur.code} = X PHP): `).trim());
      if (!isNaN(rate) && rate > 0) break;
      console.log("Invalid rate. Try again.");
    }

    exchangeRates[cur.code] = rate;
    console.log(`Updated rate: 1 ${cur.code} = ${fmt(rate)} PHP\n`);

    const goBack = pause();
    if (goBack) break;
  }
}

// 6. Show Interest Computation
function showInterestComputation() {
  while (true) {
    console.clear();
    console.log("=== Show Interest Amount ===");
    const acct = selectAccount();
    if (!acct) 
      return;

    console.log(`\nAccount Name: ${acct.name}`);
    console.log(`Current Balance: ${fmt(acct.balance)}`);
    console.log(`Currency: ${acct.currency}`);
    console.log(`Interest Rate: ${(ANNUAL_INTEREST_RATE * 100).toFixed(2)}%\n`);

    let days;
    while (true) {
      days = Number(prompt("Total Number of Days: ").trim());
      if (!isNaN(days) && days > 0) 
        break;
      console.log("Invalid number of days. Try again.");
    }

    console.log("\nDay | Interest | Balance");
    let balance = acct.balance;
    for (let d = 1; d <= days; d++) {
      let interest = balance * (ANNUAL_INTEREST_RATE / DAYS_IN_YEAR);
      interest = Number(interest.toFixed(2));
      balance += interest;
      console.log(`${d.toString().padEnd(3)} | ${fmt(interest).padStart(8)} | ${fmt(balance).padStart(10)}`);
    }
    
    console.log(`\n`);
    const goBack = pause();
    if (goBack) 
      break;
  }
}

// ===== MAIN MENU =====
function mainMenu() {
  while (true) {
    console.clear();
    console.log("====== Banking & Currency Exchange Application ======");
    console.log("[1] Register Account Name");
    console.log("[2] Deposit Amount");
    console.log("[3] Withdraw Amount");
    console.log("[4] Currency Exchange");
    console.log("[5] Record Exchange Rates");
    console.log("[6] Show Interest Computation");
    console.log("[0] Exit");

    const choice = prompt("Choose option: ").trim();
    switch (choice) {
      case "1":
        registerAccount();
        break;
      case "2":
        depositAmount();
        break;
      case "3":
        withdrawAmount();
        break;
      case "4":
        currencyExchange();
        break;
      case "5":
        recordExchangeRates();
        break;
      case "6":
        showInterestComputation();
        break;
      case "0":
        console.log("Goodbye and Thank you!");
        return;
      default:
        console.log("Invalid choice. Please try again.");
        pause();
    }
  }
}

mainMenu();