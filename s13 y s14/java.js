// DOM: Document Object Model
// A través del documento HTML podemos acceder a los elementos por su id
var n1 = document.getElementById('n1');
var n2 = document.getElementById('n2');
var btnAddition = document.getElementById('btnAddition');
var btnMultiply = document.getElementById('btnMultiply');
var btnSplit = document.getElementById('btnSplit');
var btnSubtract = document.getElementById('btnSubtract');
var resultado = document.getElementById('resultado');

// Función para sumar
function sumar() {
  var num1 = parseInt(n1.value);
  var num2 = parseInt(n2.value);
  var suma = num1 + num2;
  resultado.textContent = 'Resultado: ' + suma;
}

// Función para multiplicar
function multiplicar() {
  var num1 = parseInt(n1.value);
  var num2 = parseInt(n2.value);
  var multiplicacion = num1 * num2;
  resultado.textContent = 'Resultado: ' + multiplicacion;
}

// Función para dividir
function dividir() {
  var num1 = parseInt(n1.value);
  var num2 = parseInt(n2.value);
  var division = num1 / num2;
  if (num2 === 0) {
    resultado.textContent = 'No se puede dividir entre 0';
  } else {
    var division = num1 / num2;
    resultado.textContent = 'Resultado: ' + division;
  }
}

// Función para restar
function restar() {
  var num1 = parseInt(n1.value);
  var num2 = parseInt(n2.value);
  var resta = num1 - num2;
  resultado.textContent = 'Resultado: ' + resta;
}

// Operaciones
btnSubtract.addEventListener('click', restar);
btnSplit.addEventListener('click', dividir);
btnMultiply.addEventListener('click', multiplicar);
btnAddition.addEventListener('click', sumar);
