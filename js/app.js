document.addEventListener('DOMContentLoaded', function () {
    const formulario = document.getElementById('formularioContacto');
    const mensaje = document.getElementById('mensajeFormulario');
    if (formulario) {
        formulario.addEventListener('submit', function (evento) {
            evento.preventDefault();
            if (!formulario.checkValidity()) {
                formulario.reportValidity();
                return;
            }
            if (mensaje) {
                mensaje.textContent = '¡Gracias por escribirnos! Tu formulario fue validado correctamente.';
                mensaje.classList.add('visible');
            }
            formulario.reset();
        });
    }
});
document.addEventListener('DOMContentLoaded', function () {
    const formulario = document.getElementById('formLogin');

    if (formulario) {
        formulario.addEventListener('submit', function (evento) {
            evento.preventDefault();
            alert('Formulario enviado correctamente.');
            formulario.reset();
        });
    }
});
