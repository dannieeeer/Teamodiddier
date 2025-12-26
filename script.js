// ---------- NAVEGACIÓN ----------
const paginas = document.querySelectorAll('.pagina');
let actual = 0;

function mostrarPagina(){
  paginas.forEach(p => p.classList.remove('activa'));
  paginas[actual].classList.add('activa');
}

document.querySelectorAll('.nav').forEach(b=>{
  b.onclick = ()=>{
    if(b.classList.contains('derecha') && actual < paginas.length-1) actual++;
    if(b.classList.contains('izquierda') && actual > 0) actual--;
    mostrarPagina();
  }
});


// ---------- BESO ----------
let beso = document.getElementById('beso');
let toggle = false;
if(beso){
  beso.onclick = ()=>{
    beso.src = toggle ? 'img/beso1.png' : 'img/beso2.png';
    toggle = !toggle;
  };
}

function mostrarModal(mensaje) {
  document.getElementById("textoModal").textContent = mensaje;
  document.getElementById("modalMensaje").style.display = "flex";
}

function cerrarModal() {
  document.getElementById("modalMensaje").style.display = "none";
}

