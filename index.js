function logSale() {
  const prompts = [
    "Enter the date (month/day)",
    "Enter your name",
    "Enter item SKU",
    "Enter item price",
    "Enter quantity sold",
    "Enter Shopify order number",
  ];

  const salesLog = document.getElementById("salesLog");
  const newRow = salesLog.insertRow();

  for (p of prompts) {
    const userInput = prompt(p);
    newRow.insertCell(prompts.indexOf(p)).innerHTML = userInput;
  }
}
