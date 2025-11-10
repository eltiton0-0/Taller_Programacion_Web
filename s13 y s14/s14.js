var monto = document.getElementById("monto");
var btncalcular = document.getElementById("btn-calcular");
var resultado = document.getElementById("resultado");
var porcentaje = document.getElementById("porcentaje");
var resultado2 = document.getElementById("resultado2");


function calcular(){
    let porcentaje1 = parseFloat(porcentaje.value)
    porcentaje1 = porcentaje1/100
    let monto1 = parseFloat(monto.value)
    if (monto1 <= 0 || porcentaje1>1){
        resultado.textContent = "Ingresa un monto valido";
        resultado2.textContent = "Ingresa un monto valido";
    } else {
        let total = (monto1*porcentaje1) + monto1
        resultado.textContent = "Propina: a recibir S/." + monto1 * porcentaje1;
        resultado2.textContent ="Total a Pagar S/." + total;
    } 
}

//Prueba
btncalcular.addEventListener("click", calcular);
