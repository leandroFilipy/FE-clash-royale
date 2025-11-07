const canhao = document.querySelector('.canon')
const centro = document.querySelector('.dropzoneCentro')

canhao.addEventListener('dragstart', (event) => {
  event.dataTransfer.setData('text/plain', event.target.id);
  canhao.classList.add('dragging'); // Adiciona uma classe de estilo enquanto arrasta
  console.log('Drag iniciado');
});


// Evento dragend - finaliza o arrasto
canhao.addEventListener('dragend', () => {
  canhao.classList.remove('dragging');
  console.log('Drag finalizado');
});

// Evento dragenter - elemento entra na área de drop
centro.addEventListener('dragenter', (event) => {
  event.preventDefault();
  centro.classList.add('over');
  console.log('Entrou na área de drop');
});