(function () {
  'use strict';

  const track = document.getElementById('track');
  const pages = Array.from(document.querySelectorAll('.page'));
  const totalPages = pages.length;
  const arrowLeft = document.getElementById('arrowLeft');
  const arrowRight = document.getElementById('arrowRight');
  const pageNumEl = document.getElementById('pageNum');
  const notebook = document.getElementById('notebook');

  let current = 0;
  let isAnimating = false;

  function renderArrows() {
    arrowLeft.classList.toggle('is-hidden', current === 0);
    arrowRight.classList.toggle('is-hidden', current === totalPages - 1);
  }

  function goTo(index) {
    if (index < 0 || index > totalPages - 1 || index === current) return;
    current = index;
    track.style.transform = `translateX(-${current * (100 / totalPages)}%)`;
    pageNumEl.textContent = current + 1;
    renderArrows();
    pages[current].scrollTop = 0;
    isAnimating = true;
    setTimeout(() => { isAnimating = false; }, 560);
  }

  function next() { if (!isAnimating) goTo(current + 1); }
  function prev() { if (!isAnimating) goTo(current - 1); }

  arrowRight.addEventListener('click', next);
  arrowLeft.addEventListener('click', prev);

  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => {
      goTo(parseInt(btn.getAttribute('data-goto'), 10));
    });
  });

  window.addEventListener('keydown', (e) => {
    if (document.getElementById('projectModal').classList.contains('is-open')) {
      if (e.key === 'Escape') closeModal();
      return;
    }
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  let touchStartX = 0;
  let touchStartY = 0;
  let touchTracking = false;

  notebook.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchTracking = true;
  }, { passive: true });

  notebook.addEventListener('touchend', (e) => {
    if (!touchTracking) return;
    touchTracking = false;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    const SWIPE_THRESHOLD = 55;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) next(); else prev();
    }
  }, { passive: true });

  renderArrows();

  /* MODAL DE PROYECTOS */
  const projectData = {
    1: {
      title: 'El Chambeador Dragón',
      description: [
        'Proyecto desarrollado en Python enfocado en recopilar información automáticamente desde diferentes fuentes de la web mediante técnicas de web scraping.',
        'Se utilizaron diferentes librerías y herramientas para realizar la extracción y procesamiento de los datos, incluyendo "scrappers.base" y otras librerías relacionadas.',
        'Todo el proceso se ejecuta directamente desde la terminal, permitiendo automatizar la recopilación de información. Una vez obtenidos los datos, el programa permite exportarlos en archivos .txt para poder utilizarlos posteriormente.'
      ],
      tech: ['Python', 'Web Scraping', 'scrappers.base', 'Requests', 'BeautifulSoup', 'Archivos .txt', 'Terminal / CLI'],
      github: 'https://github.com/MaViZaG2/ElChambeadorDragon.git'
    },
    2: {
      title: 'Sistema de Registro de Asistencias UGEL',
      description: [
        'Aplicación desarrollada en Python utilizando Streamlit para crear una interfaz web sencilla y funcional para gestionar registros de asistencia.',
        'El proyecto utiliza la API de Google Sheets para trabajar con los datos de forma dinámica y utilizar una hoja de cálculo como fuente de almacenamiento y gestión de información.',
        'Además, permite visualizar y gestionar los registros desde la aplicación y descargar la información recopilada directamente en formato .xlsx.'
      ],
      tech: ['Python', 'Streamlit', 'Google Sheets API', 'Pandas', 'OpenPyXL', 'Excel / .xlsx'],
      github: 'https://github.com/MaViZaG2/asistencias.git'
    },
    3: {
      title: 'Mejor Elección Pokémon',
      description: [
        'Herramienta desarrollada en Python que ayuda a determinar cuál sería la mejor elección de Pokémon dependiendo de los tipos del rival.',
        'El proyecto utiliza PokéAPI para obtener automáticamente información de los 1,025 Pokémon y sus respectivos tipos.',
        'Posteriormente, Python utiliza esa información para aplicar la lógica de efectividad de tipos y determinar qué Pokémon o tipos resultan más convenientes frente al enemigo seleccionado. La información se almacena y gestiona mediante archivos .JSON.'
      ],
      tech: ['Python', 'PokéAPI', 'JSON', 'Requests', 'Lógica de efectividad de tipos'],
      github: 'https://github.com/MaViZaG2/tabla-de-tipos-pokemon.git'
    }
  };

  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');

  function openModal(id) {
    const data = projectData[id];
    if (!data) return;

    const paragraphs = data.description.map(p => `<p>${p}</p>`).join('');
    const tags = data.tech.map(t => `<span>${t}</span>`).join('');

    modalContent.innerHTML = `
      <h2>${data.title}</h2>
      ${paragraphs}
      <h4>TECNOLOGÍAS Y LIBRERÍAS</h4>
      <div class="tech-tags">${tags}</div>
      <a class="github-btn" href="${data.github}" target="_blank" rel="noopener">💻 Ver código en GitHub</a>
    `;
    modal.classList.add('is-open');
  }

  function closeModal() {
    modal.classList.remove('is-open');
  }

  document.querySelectorAll('.project-note').forEach(note => {
    note.addEventListener('click', () => {
      openModal(note.getAttribute('data-project'));
    });
  });

  modalBackdrop.addEventListener('click', closeModal);
  modalClose.addEventListener('click', closeModal);
})();