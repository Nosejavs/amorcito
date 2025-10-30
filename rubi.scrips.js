const frases = [
  {
    texto: `Hola amorcito tal vez estés molesta o confundida 
    por lo que te escribieron, pero amor, de verdad te amo. 
    Esto iba a ser parte de la sorpresa de nuestro aniversario, 
    pero quise hacerlo así, porque aunque estemos lejos, quiero explicarte todo.`,
    imagen: "kit.jpg"
  },
  {
    texto: `Amor, yo no te soy infiel. No sé por qué te habrán dicho algo así, 
    pero no es verdad. Te amo más de lo que imaginas. 
    Tal vez no soy el mejor, pero intento serlo por ti, amor. 
    No quiero construir castillos de arena, sino uno real, hecho de amor sincero.`,
    imagen: "hello2.jpg"
  },
  {
    texto: `Si llegaste hasta aquí, gracias por leerlo todo. 
    Te juro que nunca te sería infiel, jamás lo haría. 
    Eres alguien tan especial que no te cambiaría por nadie. 
    Te amo mucho, Rubicita. (Y sí, esto lo hice yo ❤️)`,
    imagen: "hello3.jpg"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const fraseTexto = document.getElementById('frase-texto');
  const fraseCard = document.getElementById('frase-card');
  const fondo = document.querySelector('.fondo');
  const loading = document.getElementById('loading');
  const btnMusica = document.getElementById('btn-musica');
  const audio = document.getElementById('audio');
  let index = 0;
  let imagesLoaded = 0;

  // Precargar imágenes
  function preloadImages() {
    loading.style.display = 'block';
    frases.forEach((frase, i) => {
      const img = new Image();
      img.src = frase.imagen;
      img.onload = () => {
        imagesLoaded++;
        if (imagesLoaded === frases.length) {
          loading.style.display = 'none';
          mostrarFrase();
        }
      };
      img.onerror = () => {
        console.warn(`⚠️ Error cargando imagen "${frase.imagen}" (índice ${i})`);
        frases[i].imagen = 'https://via.placeholder.com/800x600?text=Imagen+no+disponible';
        imagesLoaded++;
        if (imagesLoaded === frases.length) {
          loading.style.display = 'none';
          mostrarFrase();
        }
      };
    });
  }

  function mostrarFrase() {
    fraseCard.style.opacity = 0;
    setTimeout(() => {
      fraseTexto.textContent = frases[index].texto;
      fondo.style.opacity = 0;
      setTimeout(() => {
        fondo.style.backgroundImage = `url('${frases[index].imagen}')`;
        fondo.style.opacity = 1;
      }, 300);
      fraseCard.style.opacity = 1;
      index = (index + 1) % frases.length;
    }, 500);
  }

  // Control de música
  let reproduciendo = false;
  btnMusica.addEventListener('click', () => {
    if (reproduciendo) {
      audio.pause();
      btnMusica.textContent = "🎵 Reproducir música";
    } else {
      audio.play().catch(() => alert("Activa el audio manualmente si el navegador lo bloquea."));
      btnMusica.textContent = "⏸️ Pausar música";
    }
    reproduciendo = !reproduciendo;
  });

  fraseCard.addEventListener('click', mostrarFrase);

  preloadImages();
});

console.log('rubi.scrips.js cargado');
