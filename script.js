// CORRIGIDO: Usando seletores de CLASSE (ponto .) para corresponder ao HTML
const canhao = document.querySelector('.canon');
const centro = document.querySelector('.dropzoneCentro');
const knight = document.querySelector('.knight');
const mao = document.querySelector('.mao');
const ice = document.querySelector('.ice');



// arrasto do canhão
if (canhao) {
    canhao.addEventListener('dragstart', (event) => {
  
        event.dataTransfer.setData('text/plain', event.target.className); 
        canhao.classList.add('dragging');
    });

    canhao.addEventListener('dragend', () => {
        canhao.classList.remove('dragging');
    });
}


// arrasto do knight
if (knight) {
    knight.addEventListener('dragstart', (event) => {
        event.dataTransfer.setData('text/plain', event.target.className); 
        knight.classList.add('dragging');
    });

    knight.addEventListener('dragend', () => {
        knight.classList.remove('dragging');
    });
}

// arrasto do iceSpirit
if (ice) {
    knight.addEventListener('dragstart', (event) => {
        event.dataTransfer.setData('text/plain', event.target.className); 
        knight.classList.add('dragging');
    });

    knight.addEventListener('dragend', () => {
        knight.classList.remove('dragging');
    });
}


//ZONA DE DROP CENTRO
if (centro) {
    centro.addEventListener('dragenter', (event) => {
        event.preventDefault();
        centro.classList.add('over');
    });

    centro.addEventListener('dragover', (event) => {
        event.preventDefault();
    });

    centro.addEventListener('dragleave', () => {
        centro.classList.remove('over');
    });


    centro.addEventListener('drop', (event) => {
        event.preventDefault();
        centro.classList.remove('over');

        const classeDoElementoArrastado = event.dataTransfer.getData('text/plain');

    
        const elementoArrastado = document.querySelector(`.${classeDoElementoArrastado}`);

        if (elementoArrastado) {
            centro.appendChild(elementoArrastado);
        }
    });
}


// ZONA DE DROP MAO
if (mao) {
    mao.addEventListener('dragenter', (event) => {
        event.preventDefault();
        mao.classList.add('over');
    });

    mao.addEventListener('dragover', (event) => {
        event.preventDefault();
    });

    mao.addEventListener('dragleave', () => {
        mao.classList.remove('over');
    });

    mao.addEventListener('drop', (event) => {
        event.preventDefault();
        mao.classList.remove('over');

        const classeDoElementoArrastado = event.dataTransfer.getData('text/plain');
        const elementoArrastado = document.querySelector(`.${classeDoElementoArrastado}`);

        if (elementoArrastado) {
            mao.appendChild(elementoArrastado);
            console.log(`Elemento com classe ${classeDoElementoArrastado} solto na mao`);
        }
    });
}