const pantalla = document.getElementById('pantalla');
let expresion = '0';
let reiniciar = false;

function mostrar() {
  pantalla.textContent = expresion;
}

function agregarDigito(d) {
  if (reiniciar) {
    expresion = '0';
    reiniciar = false;
  }
  const partes = expresion.split(/[+\-*/]/);
  const ultimoNumero = partes[partes.length - 1];
  if (d === '.' && ultimoNumero.includes('.')) return;

  if (expresion === '0' && d !== '.') {
    expresion = d;
  } else if (ultimoNumero === '0' && d !== '.' && !ultimoNumero.includes('.')) {
    expresion = expresion.slice(0, -1) + d;
  } else {
    expresion += d;
  }
  mostrar();
}

function elegirOperador(op) {
  if (expresion === 'Error') return;
  if (reiniciar) {
    const partesIgual = expresion.split('=');
    expresion = partesIgual[partesIgual.length - 1];
    reiniciar = false;
  }
  if (/[+\-*/]$/.test(expresion)) {
    expresion = expresion.slice(0, -1) + op;
  } else {
    expresion += op;
  }
  mostrar();
}

function porcentaje() {
  if (expresion === 'Error') return;
  if (reiniciar) {
    const partesIgual = expresion.split('=');
    expresion = partesIgual[partesIgual.length - 1];
    reiniciar = false;
  }
  const match = expresion.match(/^(.*?)([+\-*/])(\d+(?:\.\d+)?)$/);
  if (match) {
    const base = Function(`"use strict"; return (${match[1]})`)();
    const op = match[2];
    const pct = Number(match[3]);
    const valorPct = (op === '+' || op === '-') ? (base * pct / 100) : (pct / 100);
    expresion = `${match[1]}${op}${Math.round(valorPct * 1e10) / 1e10}`;
  } else {
    const n = Number(expresion);
    if (!Number.isNaN(n)) {
      expresion = String(Math.round((n / 100) * 1e10) / 1e10);
    }
  }
  mostrar();
}

function calcular() {
  if (expresion === 'Error' || reiniciar) return;
  const limpia = expresion.replace(/[+\-*/]$/, '');
  if (!/[+\-*/]/.test(limpia)) return;

  if (/\/0(?:\.0+)?(?![0-9.])/.test(limpia)) {
    expresion = `${limpia}=Error`;
    reiniciar = true;
    mostrar();
    return;
  }

  const r = Function(`"use strict"; return (${limpia})`)();
  const resultado = Math.round(r * 1e10) / 1e10;
  expresion = `${limpia}=${resultado}`;
  reiniciar = true;
  mostrar();
}

function limpiar() {
  expresion = '0';
  reiniciar = false;
  mostrar();
}

const teclado = document.querySelector('.teclado');
teclado.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.num) agregarDigito(b.dataset.num);
  if (b.dataset.op) elegirOperador(b.dataset.op);
  if (b.dataset.accion === 'igual') calcular();
  if (b.dataset.accion === 'limpiar') limpiar();
  if (b.dataset.accion === 'porcentaje') porcentaje();
});

document.addEventListener('keydown', (e) => {
  if (/^[0-9.]$/.test(e.key)) agregarDigito(e.key);
  if ('+-*/'.includes(e.key)) elegirOperador(e.key);
  if (e.key === '%') porcentaje();
  if (e.key === 'Escape') limpiar();
  if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    calcular();
  }
});