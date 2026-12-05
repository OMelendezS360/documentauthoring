export default function decorate(block) {
  const filas = [...block.children];
  const textoBoton = filas[0]?.textContent.trim() || 'Ver más';
  const contenidoHTML = filas[1]?.innerHTML || '';

  const boton = document.createElement('button');
  boton.className = 'desplegable-boton';
  boton.innerHTML = `<span>${textoBoton}</span><span>▼</span>`;

  const contenedor = document.createElement('div');
  contenedor.className = 'desplegable-contenido';
  contenedor.innerHTML = contenidoHTML;

  boton.addEventListener('click', () => {
    block.classList.toggle('abierto');
    const flecha = boton.lastElementChild;
    flecha.textContent = block.classList.contains('abierto') ? '▲' : '▼';
  });

  block.textContent = '';
  block.append(boton, contenedor);
}
