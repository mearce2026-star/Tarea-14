//Un museo llena dos formas de autorizacion, una credencial especial y un permiso terporal. El
//guardian solo deja entrar a quien posee exactamente una de ella. Si alguien tiene las dos, 
//lo consider SOSPECHOSO. Si no tiene ninguna, NO ENTRA.
let c = Number(prompt());
let p = Number(prompt());
if(c===1 && p===1){
    console.log("SOSPECHOSO")
}else if(c!==p){
    console.log("ENTRA");
}else{
    console.log("NO ENTRA")
}