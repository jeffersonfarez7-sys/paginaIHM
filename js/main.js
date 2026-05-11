let openModalGlobal = null;

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     HEADER SCROLL EFFECT
     ========================================== */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* ==========================================
     MOBILE MENU TOGGLE
     ========================================== */
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const nav = document.querySelector('.nav');
  const overlay = document.querySelector('.menu-overlay');

  const closeMenus = () => {
    sidebar?.classList.remove('open');
    nav?.classList.remove('open');
    overlay?.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const target = sidebar || nav;
      if (target) {
        target.classList.toggle('open');
        overlay?.classList.toggle('active');
        document.body.style.overflow = target.classList.contains('open') ? 'hidden' : '';
      }
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeMenus);
  }

  /* ==========================================
     SCROLL TO TOP
     ========================================== */
  const scrollBtn = document.querySelector('.scroll-top');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================
     SCROLL REVEAL ANIMATIONS
     ========================================== */
  const revealElements = document.querySelectorAll('.topic');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, index * 100);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ==========================================
     MODAL SYSTEM
     ========================================== */
  const modal = document.querySelector('.modal');
  const modalBackdrop = document.querySelector('.modal-backdrop');
  const modalClose = document.querySelector('.modal-close');
  const modalTitle = document.querySelector('.modal-content h3');
  const modalDesc = document.querySelector('.modal-content p');

  window.openModal = (title, desc) => {
    if (!modal) return;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* Nav, sidebar, and footer links with "#" */
  document.querySelectorAll('.nav a[href="#"], .sidebar a[href="#"], .footer a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      closeMenus();

      const text = link.textContent.trim();
      const map = {
        'Contenido': ['Contenido del curso', 'Aqui encontraras todo el material didactico, guias y recursos para la asignatura. Proximamente disponible.'],
        'Contacto': ['Contacto', 'Puedes escribirnos a contacto@desarrolloweb.edu o visitar nuestra oficina en horario de atencion.'],
        'Foro de la asignatura': ['Foro de la asignatura', 'El foro estara habilitado pronto. Aqui podras discutir temas, resolver dudas y compartir conocimientos con tus companeros.'],
        'Foro': ['Foro de la asignatura', 'El foro estara habilitado pronto. Aqui podras discutir temas, resolver dudas y compartir conocimientos con tus companeros.'],
        'Calificaciones': ['Calificaciones', 'Las calificaciones se publicaran una vez que el profesor realice las evaluaciones correspondientes.'],
        'Politica de privacidad': ['Politica de privacidad', 'Tus datos estan seguros con nosotros. No compartimos informacion personal con terceros sin tu consentimiento.'],
        'All rights reserved': ['All rights reserved', 'Todo el contenido de este sitio esta protegido por derechos de autor. 2026 Sebastian Nugra.'],
        '2026 Sebas Nugra': ['All rights reserved', 'Todo el contenido de este sitio esta protegido por derechos de autor. 2026 Sebastian Nugra.'],
        'Universidad': ['Universidad', 'Perteneciente a la Facultad de Ingenieria — Carrera de Desarrollo Web.'],
        'Privacidad': ['Privacidad', 'Manejamos tus datos con total confidencialidad y transparencia.'],
        '2026 Campus Virtual': ['Campus Virtual', 'Todos los derechos reservados. 2026 Campus Virtual.'],
        'Sebastian Nugra': ['Sebastian Nugra', 'Desarrollador web y estudiante de la carrera de Ingenieria en Sistemas. Apasionado por la tecnologia y el diseno.'],
      };

      const data = map[text] || [text, 'Esta seccion esta en construccion. Vuelve pronto para mas contenido.'];
      window.openModal(data[0], data[1]);
    });
  });

  /* ==========================================
     ACTIVE NAV LINK
     ========================================== */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ==========================================
     CARD TILT EFFECT (desktop only)
     ========================================== */
  if (window.innerWidth > 768) {
    document.querySelectorAll('.topic').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        card.style.setProperty('--rx', ((y - cy) / 20) + 'deg');
        card.style.setProperty('--ry', ((cx - x) / 20) + 'deg');
        card.style.transform = 'perspective(800px) rotateX(var(--rx)) rotateY(var(--ry)) translateY(-3px)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

});
