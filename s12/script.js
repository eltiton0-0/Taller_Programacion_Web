let edad = 20;//Numerico
let tieneCarnet = true;//Booleano

// Operador AND (&&)
console.log("¿Puede Conducir?" , edad >= 18 && tieneCarnet);

// Operador OR (||)
let tienePermiso = false;
console.log("¿Tiene autorizacion?" , tieneCarnet || tienePermiso);


// Operador NOT (!)
console.log("¿No tiene permiso?" , ! tienePermiso);


// Combinacion compleja
let tieneLicencia = true;
let vehiculoAsegurado = true;
console.log("¿Puede salir a carretera?" ,
    edad >= 18 && tieneLicencia && vehiculoAsegurado);

// Desafio N°01
/*
Una persona puede entrar a una pelicula si: tiene mas de 12 años y tiene entrada, O si un adulto la acompaña.
Verifica con operadores logicos si una persona de 10 años sin entrada con un adulto puede entrar.
*/
let edadNiño = 10; // AND y OR
let tieneEntrada = false;
let acompAdulto = true;
console.log("¿Puede entrar?" , edadNiño > 12 && tieneEntrada || acompAdulto);


// 2. Estructuras Condicionales IF/ELSE
let nota = 12;
let sms = "";
if (nota >= 17){
    sms = "Escelente, Aprobaste con distincion";
} else if (nota >= 14) {
    sms = "Bueno: Aprobado";
} else if (nota >= 12){
    sms = "Regular: Aprobaste por pena";
} else if (nota >= 0) {
    sms = "Desaprobado: Ya largate de la carrera hijito, mejor psicologia.";
} else {
    sms = "Nota invalida";
}
console.log("¿Aprobaste?" , sms);