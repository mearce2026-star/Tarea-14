//El laboratorio programa sus mantenimientos por mes. Dado el numero de un mes (1 a 12), 
//imprime cuantos dias tiene ese mes en un año NO bisiesto (febrero tiene 28). Si el 
//numero no corresponde a ningun mes, imprime "MES INVALIDO".
let mes = Number(prompt());

switch (mes) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        console.log(31);
        break;
    case 4: case 6: case 9: case 11:
        console.log(30);
        break;
    case 2:
        console.log(28);
        break;
    default:
        console.log("MES INVALIDO");
}