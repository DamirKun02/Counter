const inner = document.querySelector('#inner');
const bt = document.querySelector('#bt');
const btLos = document.querySelector('#btLos');

let days = []

bt.addEventListener('click', plusOne);

btLos.addEventListener('click', empty);

const saved = localStorage.getItem('days');
if (saved !== null) {
    inner.textContent = saved
}



// function plusOne (event) {
//     document.getElementById('inner').innerText = '1';
// }

function plusOne (event) {
    const n = Number(inner.textContent) || 0;
    inner.textContent = n + 1;
    localStorage.setItem('days', inner.textContent);
}

function empty () {
    inner.textContent = 0;
    localStorage.setItem('days', 0);
}


