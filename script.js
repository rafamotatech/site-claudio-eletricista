
// Atualiza automaticamente o ano do rodapé
const ano = document.getElementById('year');

if (ano) {
  ano.textContent = new Date().getFullYear();
}

// Navegação suave pelos links internos
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (event) {
    const destino = document.querySelector(this.getAttribute('href'));

    if (destino) {
      event.preventDefault();

      destino.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

