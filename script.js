let nombre=document.getElementById("nombre")
let correo=document.getElementById("correo")
let button=document.getElementById("button")
button.addEventListener("click",mostrar)
function mostrar(){
    nombre=nombre.value,
    correo=correo.value
if(nombre==""||correo==""){
alert("Tienes un campo vacío")
}
else{
alert("Datos enviados")
}


}
