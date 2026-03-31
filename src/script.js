// Referências do DOM HTML

const btnListar = document.getElementById('btnListar');
const inpFrutas = document.getElementById('inpFrutas');
const btnAdic = document.getElementById('btnAdic');
const itensList = document.getElementById('itensList');
const btnFirst = document.getElementById('btnFirst');
const btnLast = document.getElementById('btnLast');
const btnElem = document.getElementById('btnElem');
const elem = document.getElementById('elem');

//Lógica de Programação
let vetor = ['Banana', 'Uva', 'Maça', 'Pera'];

btnAdic.onclick = ()=>{
    let elemento = inpFrutas.value;
    vetor.push(elemento);
    listar();
};

btnListar.onclick = ()=>{
   listar();
};

function listar(){
    itensList.innerHTML = 'Frutas:'; 
    vetor.map((item)=>{
        let li = document.createElement('li');
        li.textContent = item;
        itensList.appendChild(li);
    });   
};


btnFirst.onclick = ()=>{
    vetor.shift();
    listar();
};


btnLast.onclick = ()=>{
    vetor.pop();
    listar();
};


btnElem.onclick = ()=>{
    let jk
    jk = elem.value
    vetor.splice(jk,1);
    listar();
};
