function calcular(){

let n1=parseFloat(document.getElementById("n1").value);
let n2=parseFloat(document.getElementById("n2").value);
let n3=parseFloat(document.getElementById("n3").value);

if(isNaN(n1)||isNaN(n2)||isNaN(n3)){
document.getElementById("resultado").innerHTML="Ingrese las tres notas";
return;
}

let promedio=(n1+n2+n3)/3;

if(promedio>=7){

document.getElementById("resultado").innerHTML="Promedio: "+promedio.toFixed(2)+" - Aprobado";

}else{

document.getElementById("resultado").innerHTML="Promedio: "+promedio.toFixed(2)+" - Reprobado";

}

}