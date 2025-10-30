let slideIndex = 0;

function moveSlide(step) {
    const slides = document.getElementsByClassName('produto');
    slideIndex += step;

    if (slideIndex >= slides.length) {
        slideIndex = 0;
    } else if (slideIndex < 0) {
        slideIndex = slides.length - 1;
    }

    document.getElementById('produtos-slider').style.transform = `translateX(-${slideIndex * 270}px)`;
}

function comprar() {
    alert("Produto adicionado ao carrinho!");
}

function assinarNewsletter(event) {
    event.preventDefault();
    const email = document.getElementById("email").value;
    alert(`Obrigado por assinar, ${email}!`);
}

// Mostrar mais informações sobre o dono
function mostrarMaisSobre() {
    const maisInfo = document.getElementById('mais-info');
    maisInfo.style.display = maisInfo.style.display === 'none' ? 'block' : 'none';
}
