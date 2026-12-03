//un robot clasifica numeros. Dados N, debe contar cuantos divisores tiene (los numeros de 1 
//a N que lo dividen exactamente). Primero imprime la cantidad de divisores. luego imprime PRIMO
//si tiene dos divisores, o NO PRIMO en otro caso.
let n = Number(prompt());
let contador = 0;

for (let i = 1; i <= n; i++) {
  if (n % i == 0) {
    contador++;
  }
}

console.log(contador);
if (contador == 2) {
  console.log("PRIMO");
} else {
  console.log("NO PRIMO");
}