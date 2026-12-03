//Un cajero automatico pide el PIN  al menos una vez. El PIN 
//correcto es 2580 y el usuario tiene como maximo 3 intentos. 
//El cajero vuelve a pedir el PIN mientras sea incorrecto y 
//quedan intentos. Al terminar imprime ACCESO o BLOQUEADO y 
//luego la cantidad de intentos usados.
let intentos = 0;
let pin;

do {
  pin = Number(prompt());
  intentos++;
} while (pin != 2580 && intentos < 3);

if (pin == 2580) {
  console.log("ACCESO");
} else {
  console.log("BLOQUEADO");
}
console.log(intentos);