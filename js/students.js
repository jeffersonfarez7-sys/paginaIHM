const STUDENTS = [
  { name: 'Albert Einstein',     email: 'albert.einstein@uni.edu',     img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Albert_Einstein_Head.jpg/100px-Albert_Einstein_Head.jpg', grade: 9  },
  { name: 'Marie Curie',         email: 'marie.curie@uni.edu',         img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Marie_Curie_c._1920s.jpg/100px-Marie_Curie_c._1920s.jpg', grade: 10 },
  { name: 'Frida Kahlo',         email: 'frida.kahlo@uni.edu',         img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Frida_Kahlo%2C_by_Guillermo_Kahlo.jpg/100px-Frida_Kahlo%2C_by_Guillermo_Kahlo.jpg', grade: 8  },
  { name: 'Nelson Mandela',      email: 'nelson.mandela@uni.edu',      img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Nelson_Mandela_1994.jpg/100px-Nelson_Mandela_1994.jpg', grade: 9  },
  { name: 'Stephen Hawking',     email: 'stephen.hawking@uni.edu',     img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Stephen_Hawking.StarChild.jpg/100px-Stephen_Hawking.StarChild.jpg', grade: 10 },
  { name: 'Leonardo da Vinci',   email: 'leonardo.davinci@uni.edu',    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Leonardo_da_Vinci_-_presumed_self-portrait.jpg/100px-Leonardo_da_Vinci_-_presumed_self-portrait.jpg', grade: 9  },
  { name: 'Jane Goodall',        email: 'jane.goodall@uni.edu',        img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Jane_Goodall_2016.jpg/100px-Jane_Goodall_2016.jpg', grade: 9  },
  { name: 'Nikola Tesla',        email: 'nikola.tesla@uni.edu',        img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Tesla_circa_1890.jpeg/100px-Tesla_circa_1890.jpeg', grade: 5  },
  { name: 'Rosa Parks',          email: 'rosa.parks@uni.edu',          img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Rosa_Parks_1955.jpg/100px-Rosa_Parks_1955.jpg', grade: 9  },
  { name: 'Vincent van Gogh',    email: 'vincent.vangogh@uni.edu',     img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg/100px-Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg', grade: 4  },
  { name: 'Alan Turing',         email: 'alan.turing@uni.edu',         img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Alan_Turing_Aged_16.jpg/100px-Alan_Turing_Aged_16.jpg', grade: 10 },
  { name: 'Malala Yousafzai',    email: 'malala.yousafzai@uni.edu',    img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Malala_Yousafzai_2015.jpg/100px-Malala_Yousafzai_2015.jpg', grade: 10 },
  { name: 'Amelia Earhart',      email: 'amelia.earhart@uni.edu',      img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Amelia_Earhart_photograph_1935.jpg/100px-Amelia_Earhart_photograph_1935.jpg', grade: 8  },
  { name: 'Charles Darwin',      email: 'charles.darwin@uni.edu',      img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Charles_Darwin_1880.jpg/100px-Charles_Darwin_1880.jpg', grade: 9  },
  { name: 'Florence Nightingale', email: 'florence.nightingale@uni.edu', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Florence_Nightingale_1920.jpg/100px-Florence_Nightingale_1920.jpg', grade: 9 },
  { name: 'Confucio',            email: 'confucio@uni.edu',            img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Confucius_02.png/100px-Confucius_02.png', grade: 8  },
  { name: 'William Shakespeare', email: 'william.shakespeare@uni.edu', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Shakespeare.jpg/100px-Shakespeare.jpg', grade: 6  },
  { name: 'Harriet Tubman',      email: 'harriet.tubman@uni.edu',      img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Harriet_Tubman_1895.jpg/100px-Harriet_Tubman_1895.jpg', grade: 9  },
  { name: 'Neil Armstrong',      email: 'neil.armstrong@uni.edu',      img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Neil_Armstrong_pose.jpg/100px-Neil_Armstrong_pose.jpg', grade: 10 },
  { name: 'Platon',              email: 'platon@uni.edu',              img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Plato_Silanion_Musei_Vaticani.jpg/100px-Plato_Silanion_Musei_Vaticani.jpg', grade: 9  },
];

const GRADE_COLORS = {
  high:   { cls: 'high',   limit: 7 },
  medium: { cls: 'medium', limit: 5 },
  low:    { cls: 'low',    limit: 0 },
};

function getGradeColorClass(grade) {
  if (grade >= 7) return GRADE_COLORS.high;
  if (grade >= 5) return GRADE_COLORS.medium;
  return GRADE_COLORS.low;
}

function isAprobado(grade) {
  return grade >= 6;
}

function svgFallback(letter) {
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="#334155" width="100" height="100"/><text x="50" y="54" text-anchor="middle" fill="#94a3b8" font-size="36" font-family="sans-serif" font-weight="700">${letter}</text></svg>`);
}

let currentPage = 1;
const PER_PAGE = 10;
const TOTAL_PAGES = Math.ceil(STUDENTS.length / PER_PAGE);

function renderTable(page) {
  const tbody = document.querySelector('#students-tbody');
  const pagination = document.querySelector('#pagination');
  if (!tbody) return;

  currentPage = page;
  const start = (page - 1) * PER_PAGE;
  const end = Math.min(start + PER_PAGE, STUDENTS.length);
  const pageData = STUDENTS.slice(start, end);

  tbody.innerHTML = '';

  pageData.forEach((s) => {
    const passed = isAprobado(s.grade);
    const statusCls = passed ? 'status-aprobado' : 'status-reprobado';
    const statusLabel = passed ? 'Aprobado' : 'Reprobado';
    const gradeColor = getGradeColorClass(s.grade);

    const tr = document.createElement('tr');
    tr.innerHTML =
      '<td>' +
        '<div class="student-avatar">' +
          '<img src="' + s.img + '" alt="' + s.name + '" loading="lazy" onerror="this.src=\'' + svgFallback(s.name.charAt(0)) + '\'">' +
          '<span>' + s.name + '</span>' +
        '</div>' +
      '</td>' +
      '<td>' + s.email + '</td>' +
      '<td><span class="status-badge ' + statusCls + '">' + statusLabel + '</span></td>' +
      '<td>' +
        '<span class="grade-bar"><span class="grade-fill ' + gradeColor.cls + '" data-grade="' + s.grade + '" style="width:0%"></span></span> ' + s.grade + '/10' +
      '</td>' +
      '<td><button class="action-btn" data-student="' + s.name + '" aria-label="Enviar mensaje">Msg</button></td>' +
    '</tr>';
    tbody.appendChild(tr);
  });

  renderPagination(pagination);

  const gradeBars = tbody.querySelectorAll('.grade-fill');
  const gradeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = Math.min((parseFloat(entry.target.dataset.grade) / 10) * 100, 100) + '%';
        gradeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  gradeBars.forEach(bar => gradeObserver.observe(bar));

  const rows = tbody.querySelectorAll('tr');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('revealed'), idx * 70);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  rows.forEach(el => revealObserver.observe(el));

  tbody.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.student || 'estudiante';
      openModal('Mensaje', 'Se abrira el panel de mensajeria para comunicarte con ' + name + '. Esta funcion estara disponible proximamente.');
    });
  });
}

function renderPagination(container) {
  container.innerHTML = '';

  const prev = document.createElement('button');
  prev.className = 'page-btn' + (currentPage === 1 ? ' disabled' : '');
  prev.textContent = 'Anterior';
  prev.disabled = currentPage === 1;
  prev.addEventListener('click', function () { if (currentPage > 1) renderTable(currentPage - 1); });
  container.appendChild(prev);

  for (let i = 1; i <= TOTAL_PAGES; i++) {
    const btn = document.createElement('button');
    btn.className = 'page-btn' + (i === currentPage ? ' active' : '');
    btn.textContent = i;
    btn.addEventListener('click', function () { renderTable(i); });
    container.appendChild(btn);
  }

  const next = document.createElement('button');
  next.className = 'page-btn' + (currentPage === TOTAL_PAGES ? ' disabled' : '');
  next.textContent = 'Siguiente';
  next.disabled = currentPage === TOTAL_PAGES;
  next.addEventListener('click', function () { if (currentPage < TOTAL_PAGES) renderTable(currentPage + 1); });
  container.appendChild(next);
}

document.addEventListener('DOMContentLoaded', function () {
  renderTable(1);
});
