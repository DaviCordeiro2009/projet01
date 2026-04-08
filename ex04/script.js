let compra = Number(prompt("digite o valor da compra"));
let desconto = compra * 0.10;
let total = compra - desconto;

    if(compra >= 100) {
    alert("você ganhou 10% de desconto")
    alert("valor do desconto: R$ " + compra * 0.10);
    alert("valor total em R$ " + total);
    
    } else {
if(compra < 100)        
    alert("você não teve desconto");     
}
