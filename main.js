
const nombre= document.querySelector('#inputNombre');
const contrasena= document.querySelector('#inputContraseña');
const botonEnviar= document.querySelector('#botonEnviar');


botonEnviar.addEventListener("click", (e)=>{
    e.preventDefault()
    let datosLogin= {
        username: nombre.value,
        password: contrasena.value
    };
    
    login(datosLogin)
    recibirDatos()
})


async function login(datosLogin) {
    try{
        const peticion= await fetch ('', {
            method: 'POST', 
            headers: {'content-type':'application/json'},
        })
    }
}