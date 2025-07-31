// Paso 1: Declaración de variables (se usará más adelante en la parte interactiva)
let num1, num2, operacion, continuar;

// Paso 2: Función principal que realiza las operaciones
function realizarOperacion(num1, num2, operacion) {
  if (operacion === "suma") {
    return num1 + num2;
  } else if (operacion === "resta") {
    return num1 - num2;
  } else if (operacion === "multiplicacion") {
    return num1 * num2;
  } else if (operacion === "division") {
    if (num2 === 0) {
      return "Error: No se puede dividir por cero.";
    }
    return num1 / num2;
  } else {
    return "Operación no válida.";
  }
}

// Paso 3: Validación y llamada desde el formulario
document.getElementById("formulario").addEventListener("submit", function(event) {
  event.preventDefault();

  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  const operacion = document.getElementById("operacion").value;

  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("resultado").innerText = "Por favor ingresa números válidos.";
    return;
  }

  const resultado = realizarOperacion(n1, n2, operacion);
  document.getElementById("resultado").innerText = "Resultado: " + resultado;
});

// Paso 4: Calculadora interactiva con bucle (usando prompt)
function iniciarCalculadora() {
  while (true) {
    let num1 = parseFloat(prompt("Ingrese el primer número:"));
    let num2 = parseFloat(prompt("Ingrese el segundo número:"));
    let operacion = prompt("Ingrese la operación (suma, resta, multiplicacion, division o salir):").toLowerCase();

    if (operacion === "salir") {
      alert("¡Gracias por usar la calculadora!");
      break;
    }

    if (isNaN(num1) || isNaN(num2)) {
      alert("Por favor ingrese números válidos.");
      continue;
    }

    let resultado = realizarOperacion(num1, num2, operacion);
    alert("El resultado es: " + resultado);

    let seguir = prompt("¿Deseas realizar otra operación? (si/no):").toLowerCase();
    if (seguir !== "si") {
      alert("¡Hasta pronto!");
      break;
    }
  }
}
