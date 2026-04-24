const pulsante = document.getElementById('pulsante');
const contenitore = document.getElementById('.container');

function cambia_sfondo() {
    contenitore.style.backgroundColor = 'red';
    contenitore.style.color = 'white';
}
pulsante.addEventListener('click', cambia_sfondo);