function contactar(){
    // CAPTURAMOS LOS DATOS ENVIADOS
    let nombre = document.getElementById('nombre').value;
    let correo = document.getElementById('correo').value;
    let mensaje = document.getElementById('mensaje').value;
    
    if(!nombre || !correo || !mensaje){
        alert("Upps... parece que faltan datos");
    }
    else{
        alert('Su mensaje ha sido enviado. pronto nos ponemos en contacto');
    }
}
