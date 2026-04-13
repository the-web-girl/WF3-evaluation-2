/* =========================================================
   VTC – script.js
   - Slideshow hero (auto toutes les 15s)
   - Menu burger (open/close)
   - Sliders véhicules (prev/next)
   - Tri par prix croissant (Isotope-like en JS pur)
   - Mini datepicker
   ========================================================= */

/* ---- 1. HERO SLIDESHOW ---- */
(function () {
  const backgrounds = [
    'images/background1.jpg',
    'images/background2.jpg',
    'images/background3.jpg'
  ];
  let current = 0;
  const hero = document.getElementById('hero');

  function nextBg() {
    current = (current + 1) % backgrounds.length;
    // Fade via opacity trick with a pseudo-overlay transition
    hero.style.transition = 'background-image 0s';
    const img = new Image();
    img.src = backgrounds[current];
    img.onload = function () {
      hero.style.backgroundImage = "url('" + backgrounds[current] + "')";
    };
  }

  setInterval(nextBg, 15000);
})();


/* ---- 2. MENU BURGER ---- */
(function () {
  const btn = document.getElementById('burgerBtn');
  const overlay = document.getElementById('menuOverlay');

  // Ajouter bouton fermeture dans le menu
  const closeBtn = document.createElement('button');
  closeBtn.className = 'menu-close-btn';
  closeBtn.innerHTML = '&times;';
  closeBtn.setAttribute('aria-label', 'Fermer le menu');
  overlay.prepend(closeBtn);

  btn.addEventListener('click', function () {
    overlay.classList.toggle('open');
  });

  closeBtn.addEventListener('click', function () {
    overlay.classList.remove('open');
  });

  // Fermer en cliquant en dehors
  document.addEventListener('click', function (e) {
    if (overlay.classList.contains('open') &&
        !overlay.contains(e.target) &&
        !btn.contains(e.target)) {
      overlay.classList.remove('open');
    }
  });
})();


/* ---- 3. SLIDERS VÉHICULES ---- */
(function () {
  // Chaque véhicule a plusieurs images (on réutilise la même pour satisfaire l'énoncé)
  const vehicleImages = {
    0: ['images/vehicule1.png', 'images/vehicule2.png', 'images/vehicule3.png'],
    1: ['images/vehicule2.png', 'images/vehicule1.png', 'images/vehicule3.png'],
    2: ['images/vehicule3.png', 'images/vehicule4.png', 'images/vehicule1.png'],
    3: ['images/vehicule4.png', 'images/vehicule3.png', 'images/vehicule2.png']
  };

  const cards = document.querySelectorAll('.car-card');

  cards.forEach(function (card, idx) {
    const imgs = vehicleImages[idx] || [];
    let current = 0;
    const imgEl = card.querySelector('.car-img');

    card.querySelector('.slider-btn.prev').addEventListener('click', function () {
      if (imgs.length === 0) return;
      current = (current - 1 + imgs.length) % imgs.length;
      fadeImg(imgEl, imgs[current]);
    });

    card.querySelector('.slider-btn.next').addEventListener('click', function () {
      if (imgs.length === 0) return;
      current = (current + 1) % imgs.length;
      fadeImg(imgEl, imgs[current]);
    });
  });

  function fadeImg(imgEl, src) {
    imgEl.style.opacity = '0';
    imgEl.style.transition = 'opacity 0.25s';
    setTimeout(function () {
      imgEl.src = src;
      imgEl.style.opacity = '1';
    }, 250);
  }
})();


/* ---- 4. TRI PAR PRIX CROISSANT ---- */
(function () {
  const btnSort = document.getElementById('btnSort');
  const catalogue = document.getElementById('catalogue');
  let sorted = false;

  btnSort.addEventListener('click', function () {
    const cards = Array.from(catalogue.querySelectorAll('.car-card'));

    if (!sorted) {
      // Trier par prix croissant
      cards.sort(function (a, b) {
        return parseInt(a.dataset.price) - parseInt(b.dataset.price);
      });
      sorted = true;
      btnSort.textContent = 'Prix Décroissant';
    } else {
      // Trier par prix décroissant
      cards.sort(function (a, b) {
        return parseInt(b.dataset.price) - parseInt(a.dataset.price);
      });
      sorted = false;
      btnSort.textContent = 'Prix Croissant';
    }

    // Animation de réorganisation
    cards.forEach(function (card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(8px)';
    });

    // Re-append dans le bon ordre
    cards.forEach(function (card) {
      catalogue.appendChild(card);
    });

    // Fade in
    setTimeout(function () {
      cards.forEach(function (card, i) {
        setTimeout(function () {
          card.style.transition = 'opacity 0.3s, transform 0.3s';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 60);
      });
    }, 50);
  });
})();


/* ---- 5. MINI DATEPICKER ---- */
(function () {
  const popup   = document.getElementById('datepickerPopup');
  const dpGrid  = document.getElementById('dpGrid');
  const dpMY    = document.getElementById('dpMonthYear');
  const dpPrev  = document.getElementById('dpPrev');
  const dpNext  = document.getElementById('dpNext');

  const MONTHS = [
    'Janvier','Février','Mars','Avril','Mai','Juin',
    'Juillet','Août','Septembre','Octobre','Novembre','Décembre'
  ];
  const DAYS = ['Lu','Ma','Me','Je','Ve','Sa','Di'];

  let activeInput = null;
  let viewDate = new Date();
  viewDate.setDate(1);

  function openPicker(inputEl) {
    activeInput = inputEl;
    viewDate = new Date();
    viewDate.setDate(1);
    renderCalendar();
    const rect = inputEl.getBoundingClientRect();
    popup.style.top  = (rect.bottom + window.scrollY + 6) + 'px';
    popup.style.left = (rect.left  + window.scrollX)      + 'px';
    popup.classList.add('open');
  }

  function renderCalendar() {
    dpGrid.innerHTML = '';
    dpMY.textContent = MONTHS[viewDate.getMonth()] + ' ' + viewDate.getFullYear();

    // Noms des jours
    DAYS.forEach(function (d) {
      const el = document.createElement('div');
      el.className = 'dp-day-name';
      el.textContent = d;
      dpGrid.appendChild(el);
    });

    const year  = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay(); // 0=dim
    const offset = (firstDay === 0) ? 6 : firstDay - 1; // lundi=0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    // Cellules vides
    for (let i = 0; i < offset; i++) {
      const el = document.createElement('div');
      el.className = 'dp-day empty';
      dpGrid.appendChild(el);
    }

    // Jours
    for (let d = 1; d <= daysInMonth; d++) {
      const el = document.createElement('div');
      el.className = 'dp-day';
      el.textContent = d;

      const thisDate = new Date(year, month, d);
      if (
        today.getDate() === d &&
        today.getMonth() === month &&
        today.getFullYear() === year
      ) {
        el.classList.add('today');
      }

      el.addEventListener('click', function () {
        const fmt = pad(d) + '/' + pad(month + 1) + '/' + year;
        if (activeInput) activeInput.value = fmt;
        popup.classList.remove('open');
        activeInput = null;
      });

      dpGrid.appendChild(el);
    }
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  dpPrev.addEventListener('click', function () {
    viewDate.setMonth(viewDate.getMonth() - 1);
    renderCalendar();
  });

  dpNext.addEventListener('click', function () {
    viewDate.setMonth(viewDate.getMonth() + 1);
    renderCalendar();
  });

  // Attacher aux inputs date
  document.getElementById('dateDebut').addEventListener('click', function () {
    openPicker(this);
  });
  document.getElementById('dateFin').addEventListener('click', function () {
    openPicker(this);
  });
  // Aussi sur les icônes calendrier
  document.querySelectorAll('.cal-icon').forEach(function (icon, idx) {
    const inputs = document.querySelectorAll('.date-wrap input');
    icon.style.pointerEvents = 'auto';
    icon.style.cursor = 'pointer';
    icon.addEventListener('click', function () {
      openPicker(inputs[idx]);
    });
  });

  // Fermer en cliquant ailleurs
  document.addEventListener('click', function (e) {
    if (
      popup.classList.contains('open') &&
      !popup.contains(e.target) &&
      e.target !== document.getElementById('dateDebut') &&
      e.target !== document.getElementById('dateFin') &&
      !e.target.classList.contains('cal-icon')
    ) {
      popup.classList.remove('open');
      activeInput = null;
    }
  });
})();
