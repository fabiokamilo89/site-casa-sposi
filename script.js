/* ==========================================================================
   CASA SPOSI ALFAIATARIA E ALUGUEL DE ROUPAS
   Script JavaScript de Interatividade e Efeitos Visual
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. MENU MOBILE TOGGLE ---
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    // Fechar menu mobile ao clicar em um link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // --- 2. HEADER SCROLL & SHADOW ---
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 3. DESTACAR LINK DE NAVEGAÇÃO ATIVO AO ROLAR (INTERSECTION OBSERVER) ---
  const sections = document.querySelectorAll('section[id]');
  
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // --- 4. FILTROS DA VITRINE (CATÁLOGO DE TRAJES) ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remover ativo de todos os botões
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'todos' || filterValue === category) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // --- 5. CARROSSEL DE TERNOS AUTOMÁTICO (LÊ FOTOS E DOCUMENTOS DA PASTA) ---
  async function initSuitsCarousel() {
    const track = document.getElementById('suitsCarouselTrack');
    const dotsContainer = document.getElementById('suitsCarouselDots');
    const prevBtn = document.getElementById('suitsPrevBtn');
    const nextBtn = document.getElementById('suitsNextBtn');
    if (!track || !dotsContainer || !prevBtn || !nextBtn) return;

    const dynamicSlides = [];
    const maxItems = 50;

    for (let i = 1; i <= maxItems; i++) {
      let hasDoc = false;
      let hasImg = false;
      let imgSrc = `Fotos de roupas - carrossel/foto${i}.png`;
      let title = `Traje Casa Sposi`;
      let category = `Coleção Casa Sposi`;
      let desc = ``;

      // 1. Tenta carregar o arquivo docI.txt se existir
      try {
        const response = await fetch(`Fotos de roupas - carrossel/doc${i}.txt?v=${Date.now()}`);
        if (response.ok) {
          hasDoc = true;
          const text = await response.text();
          const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);

          lines.forEach(line => {
            if (line.toLowerCase().startsWith('título:') || line.toLowerCase().startsWith('titulo:')) {
              title = line.split(':').slice(1).join(':').trim();
            } else if (line.toLowerCase().startsWith('categoria:')) {
              category = line.split(':').slice(1).join(':').trim();
            } else if (line.toLowerCase().startsWith('descrição:') || line.toLowerCase().startsWith('descricao:')) {
              desc = line.split(':').slice(1).join(':').trim();
            }
          });

          if (!text.toLowerCase().includes('título:') && !text.toLowerCase().includes('titulo:')) {
            if (lines.length === 1) {
              title = lines[0];
              desc = '';
            } else if (lines.length === 2) {
              title = lines[0];
              desc = lines[1];
              category = 'Coleção Casa Sposi';
            } else if (lines.length >= 3) {
              title = lines[0];
              category = lines[1];
              desc = lines.slice(2).join(' ');
            }
          }
        }
      } catch (err) {
        // Ignora erro de fetch
      }

      // 2. Verifica se a imagem fotoI existe na pasta (.png, .jpg, .jpeg)
      const foundImg = await checkCarouselImgExists(i);
      if (foundImg) {
        hasImg = true;
        imgSrc = foundImg;
      }

      // Se encontrou documento OU imagem, adiciona ao carrossel
      if (hasDoc || hasImg) {
        dynamicSlides.push({
          num: i,
          imgSrc,
          title: hasDoc ? title : `Traje Casa Sposi`,
          category,
          desc: hasDoc ? desc : ''
        });
      }
    }

    // Se no protocolo file:// o fetch for bloqueado, gera fallback das 22 fotos existentes
    if (dynamicSlides.length === 0) {
      const knownCount = 22;
      for (let i = 1; i <= knownCount; i++) {
        let t = `Traje Casa Sposi`;
        let d = ``;
        if (i === 1) {
          t = `Terno Slim Azul Imperial Marinho.`;
          d = `Feito no tecido Oxford com lapela mais alongada e duas aberturas atrás, trazendo mais modernidade à peça.`;
        } else if (i === 2) {
          t = `Smoking Slim Tradicional`;
        }
        dynamicSlides.push({
          num: i,
          imgSrc: `Fotos de roupas - carrossel/foto${i}.png`,
          title: t,
          category: `Coleção Casa Sposi`,
          desc: d
        });
      }
    }

    // Constrói os slides no DOM
    if (dynamicSlides.length > 0) {
      track.innerHTML = '';

      dynamicSlides.forEach((item, index) => {
        const slide = document.createElement('div');
        slide.className = `suits-carousel-slide ${index === 0 ? 'active' : ''}`;
        
        const encodedTitle = encodeURIComponent(item.title);
        const whatsappUrl = `https://wa.me/5511998442706?text=Ol%C3%A1!%20Gostaria%20de%20consultar%20a%20disponibilidade%20do%20${encodedTitle}%20(foto%20${item.num}).`;

        slide.innerHTML = `
          <div class="slide-image-box" onclick="openLightbox('${item.imgSrc}', '${item.title}', true)" style="cursor: pointer;" title="Clique para ampliar a foto em tela cheia">
            <img src="${item.imgSrc}" alt="${item.title}" class="slide-img" onerror="handleCarouselImgError(this, 'foto${item.num}')">
            <span class="slide-badge">Modelo foto ${item.num}</span>
          </div>
          <div class="slide-content-box">
            <span class="slide-category">${item.category}</span>
            <h3 class="slide-title">${item.title}</h3>
            ${item.desc ? `<p class="slide-desc">${item.desc}</p>` : ''}
            <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp-inline">
              <i class="fa-brands fa-whatsapp"></i>
              <span>Consultar Disponibilidade</span>
            </a>
          </div>
        `;
        track.appendChild(slide);
      });
    }

    // Inicializa controles de navegação
    setupCarouselNavigation(track, dotsContainer, prevBtn, nextBtn);
  }

  async function checkCarouselImgExists(num) {
    const exts = ['.png', '.jpg', '.jpeg', '.PNG', '.JPG', '.JPEG'];
    for (const ext of exts) {
      try {
        const res = await fetch(`Fotos de roupas - carrossel/foto${num}${ext}`, { method: 'HEAD' });
        if (res.ok) {
          return `Fotos de roupas - carrossel/foto${num}${ext}`;
        }
      } catch (e) {
        try {
          const resGet = await fetch(`Fotos de roupas - carrossel/foto${num}${ext}`);
          if (resGet.ok) {
            return `Fotos de roupas - carrossel/foto${num}${ext}`;
          }
        } catch(e2) {}
      }
    }
    return null;
  }

  function setupCarouselNavigation(track, dotsContainer, prevBtn, nextBtn) {
    const slides = Array.from(track.children);
    if (slides.length === 0) return;
    
    dotsContainer.innerHTML = '';
    let currentIndex = 0;

    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.classList.add('dot');
      if (idx === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Ir para o slide ${idx + 1}`);
      dot.onclick = () => goToSlide(idx);
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    function updateCarousel() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }

    function goToSlide(index) {
      currentIndex = index;
      updateCarousel();
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateCarousel();
    }

    nextBtn.onclick = nextSlide;
    prevBtn.onclick = prevSlide;

    let autoPlayTimer = setInterval(nextSlide, 5000);

    const carouselContainer = document.querySelector('.suits-carousel-container');
    if (carouselContainer) {
      carouselContainer.onmouseenter = () => clearInterval(autoPlayTimer);
      carouselContainer.onmouseleave = () => {
        autoPlayTimer = setInterval(nextSlide, 5000);
      };
    }
  }

  initSuitsCarousel();
});

// --- 5. LIGHTBOX DE IMAGENS ---
function openLightbox(imgSrc, title, showWhatsapp = true) {
  const modal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxWhatsapp = document.getElementById('lightboxWhatsapp');

  if (modal && lightboxImg && lightboxTitle && lightboxWhatsapp) {
    lightboxImg.src = imgSrc;
    lightboxTitle.textContent = title;

    if (showWhatsapp) {
      // Gerar link formatado do WhatsApp
      const encodedTitle = encodeURIComponent(title);
      lightboxWhatsapp.href = `https://wa.me/5511998442706?text=Ol%C3%A1!%20Estou%20vendo%20o%20site%20da%20Casa%20Sposi%20e%20gostaria%20de%20consultar%20a%20disponibilidade%20do%20traje:%20${encodedTitle}.`;
      lightboxWhatsapp.style.display = 'inline-flex';
    } else {
      lightboxWhatsapp.style.display = 'none';
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Evitar rolagem ao fundo
  }
}

function closeLightbox(event) {
  // Fechar se clicar no botão fechar ou fora da caixa de conteúdo
  if (event.target.id === 'lightboxModal' || event.target.classList.contains('lightbox-close') || event.target.tagName === 'BUTTON') {
    const modal = document.getElementById('lightboxModal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
}

// --- 6. TRATAMENTO INTELIGENTE DE EXTENSÕES DE IMAGEM DO CARROSSEL ---
function handleCarouselImgError(img, baseName) {
  const exts = ['.png', '.jpg', '.jpeg', '.PNG', '.JPG', '.JPEG'];
  let attempt = parseInt(img.getAttribute('data-attempt') || '0', 10);
  
  const currentSrc = img.src || '';
  while (attempt < exts.length && currentSrc.toLowerCase().endsWith(exts[attempt].toLowerCase())) {
    attempt++;
  }

  if (attempt < exts.length) {
    img.setAttribute('data-attempt', (attempt + 1).toString());
    img.src = `Fotos de roupas - carrossel/${baseName}${exts[attempt]}`;
  } else {
    // Fallback se a imagem não for encontrada
    img.src = 'Formatura Becas/18_img_masc.jpeg';
  }
}

// --- 7. TRATAMENTO INTELIGENTE DE IMAGENS DA NOSSA ALFAIATARIA ---
function handleCraftImgError(img, num) {
  const patterns = [
    `Nossa alfaiataria/processo${num}.jpeg`,
    `Nossa alfaiataria/processo${num}.jpg`,
    `Nossa alfaiataria/processo${num}.png`,
    `Nossa alfaiataria/foto${num}.jpg`,
    `Nossa alfaiataria/foto${num}.png`,
    `Nossa alfaiataria/foto${num}.jpeg`,
    `Nossa alfaiataria/${num}.jpg`,
    `Nossa alfaiataria/${num}.png`,
    `Nossa alfaiataria/${num}.jpeg`,
    `Nossa alfaiataria/foto_${num}.jpg`,
    `Nossa alfaiataria/foto_${num}.png`,
    `Nossa alfaiataria/Foto${num}.jpg`,
    `Nossa alfaiataria/Foto${num}.png`
  ];
  
  let attempt = parseInt(img.getAttribute('data-craft-attempt') || '0', 10);
  
  if (attempt < patterns.length) {
    img.setAttribute('data-craft-attempt', (attempt + 1).toString());
    img.src = patterns[attempt];
  } else {
    img.src = 'Fotos de roupas - carrossel/foto1.png';
  }
}
