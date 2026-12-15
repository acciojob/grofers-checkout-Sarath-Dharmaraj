const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  const priceElements = document.querySelectorAll(".price, .prices");
  let total = 0;

  priceElements.forEach((el) => {
    const value = parseFloat(el.textContent);
    if (!isNaN(value)) {
      total += value;
    }
  });

  const table = document.querySelector("table");
  let totalRow = document.getElementById("total-row");

  if (!totalRow) {
    totalRow = document.createElement("tr");
    totalRow.id = "total-row";

    const totalCell = document.createElement("td");
    totalCell.id = "ans";
    totalCell.colSpan = 2;

    totalRow.appendChild(totalCell);
    table.appendChild(totalRow);
  }

  document.getElementById("ans").textContent = total;
};

getSumBtn.addEventListener("click", getSum);