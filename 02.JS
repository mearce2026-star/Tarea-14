//El departamento de astronomia necesita identificar años bisiestos. Las reglaas en este orden
//son las siguientes. Si el año  es divisible por 400, es bisiesto. Si no, y es divisible por 4
//es bisiesto. En cualquier otro caso, NO es bisiesto.
let anio =Number(prompt());
if(anio % 400 == 0){
    console.log("BISIESTO");
}else{
    if(anio % 100 ==0){
        console.log("NO BISIESTO");
    }else{
        if(anio % 4 == 0){
        console.log("BISIESTO");
        }else{
            console.log("NO BISIESTO")
        }
    }
}