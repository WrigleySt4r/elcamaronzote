function reservar(){
    let nombre = document.getElementById('nombre').value;
    let correo = document.getElementById('correo').value;
    let fecha = document.getElementById('fecha').value;
    let hora = document.getElementById('hora').value;
    let personas = document.getElementById('personas').value;

    if(!nombre || !correo || !fecha || !hora || !personas){ 
        alert('Completa toda la información antes de continuar.');
    }
    else{
        alert('Su reserva esta hecha! Le enviaremos un recordatorio de su reservación a su correo un día antes.');
    }
}