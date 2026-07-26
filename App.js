let balance = 9693.31;
let profit = 847.26;

const balanceElement = document.getElementById("balance");
const profitElement = document.getElementById("profit");
const history = document.getElementById("history");

function updateBalance(){
    balanceElement.innerHTML = balance.toLocaleString("fr-FR",{
        minimumFractionDigits:2
    })+" €";

    profitElement.innerHTML =
    (profit>=0?"+":"")+
    profit.toLocaleString("fr-FR",{
        minimumFractionDigits:2
    })+" €";
}

updateBalance();

balanceElement.onclick=()=>{

let value = prompt("Nouveau solde :");

if(value==null) return;

value=value.replace(",", ".");

if(!isNaN(value)){
balance=parseFloat(value);
updateBalance();
}

}

document.getElementById("buy").onclick=()=>{

let amount=(Math.random()*120+20).toFixed(2);

history.innerHTML=
`
<div class="trade">
🟢 Achat BTC
<br>
+${amount} €
</div>
`+history.innerHTML;

profit+=parseFloat(amount);

updateBalance();

}

document.getElementById("sell").onclick=()=>{

let amount=(Math.random()*100+10).toFixed(2);

history.innerHTML=
`
<div class="trade">
🔴 Vente BTC
<br>
-${amount} €
</div>
`+history.innerHTML;

profit-=parseFloat(amount);

updateBalance();

}
