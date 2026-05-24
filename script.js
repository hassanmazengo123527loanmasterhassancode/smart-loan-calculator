function calculateLoan(){

let amount =
Number(document.getElementById("amount").value);

let interest =
Number(document.getElementById("interest").value);

let months =
Number(document.getElementById("months").value);

let totalInterest =
(amount * interest / 100);

let totalPayment =
amount + totalInterest;

let monthly =
totalPayment / months;

document.getElementById("result").innerHTML =
`
<h3>Total Payment: ${totalPayment}</h3>
<h3>Monthly: ${monthly.toFixed(2)}</h3>
`;
}
function calculateLoan() {

    let amount = document.getElementById("amount").value;
    let interest = document.getElementById("interest").value;
    let months = document.getElementById("months").value;

    let monthlyInterest = (amount * (interest / 100)) / months;

    let monthlyPayment = (Number(amount) / Number(months)) + monthlyInterest;

    let totalPayment = monthlyPayment * months;

document.getElementById("result").innerHTML =
"Monthly Payment: Tsh " + monthlyPayment.toLocaleString(undefined,
{minimumFractionDigits: 2}) +

"<br>Total Payment: Tsh " + totalPayment.toLocaleString(undefined,
{minimumFractionDigits: 2});
}
function resetFields(){
    document.getElementById("amount").value = "";
    document.getElementById("interest").value = "";
    document.getElementById("months").value = "";

    document.getElementById("monthlyPayment").innerText = "";
    document.getElementById("totalPayment").innerText = "";
}

function toggleDarkMode(){
    document.body.classList.toggle("dark");
}

function updateInterest(value){
    document.getElementById("interest").value = value;
    document.getElementById("interestValue").innerText = value;
}
function updateInterest(value){
    document.getElementById("interest").value = value;
    document.getElementById("interestValue").innerText = value;
}