const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  const priceElements = document.querySelectorAll(".price");
  let total = 0;

  priceElements.forEach((el) => {
    const value = parseFloat(el.textContent);
    if (!isNaN(value)) {
      total += value;
    }
  });

  const table = document.querySelector("table");
  let ans = document.getElementById("ans");

  if (!ans) {
    const row = document.createElement("tr");
    ans = document.createElement("td");
    ans.id = "ans";
    ans.colSpan = 2;

    row.appendChild(ans);
    table.appendChild(row);
  }

  ans.textContent = total;
};

getSumBtn.addEventListener("click", getSum);