const destaque = document.getElementById('destaque');
const miniaturas = document.querySelectorAll('.miniatura');

for (let i = 0; i < miniaturas.length; i++) {
  miniaturas[i].onclick = function() {
    destaque.src = this.src;

    for (let j = 0; j < miniaturas.length; j++) {
      miniaturas[j].classList.remove('ativa');
    }

    this.classList.add('ativa');
  };
}