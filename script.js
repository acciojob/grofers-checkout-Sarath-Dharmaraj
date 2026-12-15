const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);
const table = document.querySelector("table");
const ans = document.getElementById("ans")
  if(!ans){
	  const rowHTML = `<tr><td colspan="2" id="ans">0</td></tr>`;
	  table.innerHTML += rowHTML;
  }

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
  const ans = document.getElementById("ans")
  if(!ans){
	  const rowHTML = `<tr><td colspan="2" id="ans">${total}</td></tr>`;
	  table.innerHTML += rowHTML;
  }
  else{
	  ans.textContent = total
  }
  
};

getSumBtn.addEventListener("click", getSum);