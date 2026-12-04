// Expense Tracker — your app for the whole course.
//
// Part 1 (session 6): data + functions, console only.
// Part 2 (session 9): a screen, and add / mark paid / delete.
// Part 3 (session 11): survives a refresh, and fetches live data.
//
// Start here, after session 4:
//
// Design check — answer these in a comment before writing any code.
//   1. What shape is an expense? Write one example.
//      An expense is an object that has multiple variables describing different properties such as price (amount), type or label, and whatever other information is required
//      Example expense: {label: Banana, amount: 1, category: food, isPaid: true}
//   2. What do you want to find out about your expenses?
//          I would want to know the price, the name of it, the type/category it falls under, and whether I have paid it off yet or not

// Example of the shape, from the brief:
//   { label: "Internet", amount: 45, category: "home", isPaid: false }

// ---------- data ----------
const expenses = [
    { label: "Doordash", amount: 40, category: "food", isPaid: false, id: 1},
    { label: "Gas", amount: 40, category: "utilities", isPaid: true, id: 2},
    { label: "Cat treats", amount: 20, category: "food", isPaid: true, id: 3},
    { label: "Nintendo switch 2", amount: 450, category: "entertainment", isPaid: false, id: 4},
    { label: "Phone bill", amount: 55, category: "utilities", isPaid: false, id: 5}
]
const expenseContainer = document.getElementById("expenseList");
const summary = document.getElementById("summary");

// ---------- functions ----------
function describeExpense(expense){
    if(expense.isPaid){
    return `${expense.label} - ${expense.amount} (${expense.category}) [paid]`;
    }
    else{
        return `${expense.label} - ${expense.amount} (${expense.category}) [unpaid]`;
    }
}

    // Checks are in this order because it doesn't matter whether an amount is > 100 if its paid, so paid takes top prio, 
    // then for the rest of the expenses that are unpaid the ones with an amnt > 100 take next prio, then the rest would be unpaid
function getStatus(expense){
    if(expense.isPaid === true){
        return "Paid";
    }
    else if(expense.amount > 100){
        return "Pay First";
    }
    return "Unpaid";
}

function getTotal(expenses){
    let total = 0;
    for(const expense of expenses){
        const {amount} = expense;
        total += amount;
    }
    return total;
}

function getUnpaidTotal(expenses){
    let unpaidTotal = 0;
    for(const expense of expenses){
        const {amount, isPaid} = expense;
        if(!isPaid){
            unpaidTotal += amount;
        }
    }
    return unpaidTotal;
}

// Checkpoint 3
// Return an array of the unpaid expenses
function getUnpaid(expenses){
    //formattedExpense = expenses.filter((expense) => !expense.isPaid);
    //return formattedExpense.map(describeExpense);

    return expenses.filter((expense) => !expense.isPaid);
}

function getLabels(expenses){
    const labels = expenses.map((expense) => expense.label);
    return labels;
}

function findExpense(expenses, label){
    const foundExpense = expenses.find((expense) => expense.label === label);
    return foundExpense;
}

// M2 Stage 1
// returns a <li> element
function createExpenseElement(expense){
  // TODO: destructure what you need from expense
  // TODO: create an <li>, set its text
    const expenseElement = document.createElement("li");
  // TODO: add a class if it's paid

    expenseElement.textContent = describeExpense(expense);
    if(expense.isPaid){
        expenseElement.className = "paid";
    }
    // TODO: create the two buttons, each with a click listener
    const button1 = document.createElement("button");
    const button2 = document.createElement("button");
    button1.addEventListener("click", () => { 
        // do smthn later
    });
    button2.addEventListener("click", () => { 
        // do smthn later
    });
    // TODO: append the buttons to the <li>
    expenseElement.append(button1);
    expenseElement.append(button2);
    // TODO: return the <li>
    return expenseElement; 
}

function render() {
  // TODO: clear the list
    expenseContainer.textContent = "";
  // TODO: if there are no expenses, show an empty-state message and stop
  if(expenses.length === 0){
    summary.textContent = "No expenses to show!"
    return;
  }
  // TODO: loop the data, append one element per expense
  for(expense of expenses){

    expenseContainer.append(createExpenseElement(expense));
  }
  // TODO: update the summary line
  summary.textContent = `$${getUnpaidTotal(expenses)} left to pay. ${expenses.length} expenses total!`;
}

// ---------- output ----------
/* Stage 1
console.log(describeExpense(expenses[0]));
console.log(describeExpense(expenses[1]));
console.log(describeExpense(expenses[2]));

console.log(getStatus(expenses[0])); // should be unpaid
console.log(getStatus(expenses[1])); // should be paid
console.log(getStatus(expenses[2])); // should be paid
console.log(getStatus(expenses[3])); // should be pay first
*/

// Stage 2
for(const expense of expenses){
    console.log(describeExpense(expense));
}

console.log("Total:", getTotal(expenses));

console.log("Unpaid total:", getUnpaidTotal(expenses));

console.log("Array of unpaid: ", getUnpaid(expenses));

console.log("Labels:", getLabels(expenses));

let label = "Cat treats";

const foundExpense = findExpense(expenses, label);

const describeFound = (expense, label) => {
    if(expense){
        return (`Found: ${describeExpense(foundExpense)}`);
    }
    else{
        return (`Could not find ${label}`);
    }
}
console.log(describeFound(findExpense(expenses, label), label)  );

label = "Banana";
console.log(describeFound(findExpense(expenses, label), label)  );


//console.log(expenses);

//console.log(findExpense(expenses, "Cat treats"));
//console.log(findExpense(expenses, "Banana"));
//console.log(expenses);
render();