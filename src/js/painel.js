const slides = document.querySelectorAll(".hero__slide");
const btnVoltar = document.getElementById("btn-voltar");
const btnAvancar = document.getElementById("btn-avancar");
let slideAtual = 0;

function esconderSlides() {
  slides.forEach((slide) => {
    slide.classList.remove("ativo");
  });
}

function mostrarSlide() {
  slides[slideAtual].classList.add("ativo");
}

btnAvancar.addEventListener("click", function () {
  if (slideAtual === slides.length - 1) {
    return;
  }

  slideAtual++;
  esconderSlides();
  mostrarSlide();
});

btnVoltar.addEventListener("click", function () {
  if (slideAtual === 0) {
    return;
  }

  slideAtual--;
  esconderSlides();
  mostrarSlide();
});

mostrarSlide();
