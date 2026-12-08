/* Nouvill practice page: live search, category filter, "learn more" toggles, the
   contact form note, and the motion layer (scroll reveals, staggered cards, a
   filter that animates results out and back in). */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cards = Array.prototype.slice.call(document.querySelectorAll('.course-card'));
  var search = document.getElementById('courseSearch');
  var searchForm = document.getElementById('courseSearchForm');
  var catLinks = Array.prototype.slice.call(document.querySelectorAll('.cat-link'));
  var noResults = document.getElementById('noResults');
  var activeCat = 'all';
  var pass = 0;

  /* ---------- motion: sections fade up as they come into view ---------- */

  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  function revealAll() {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- motion: the cards enter with a short stagger ---------- */

  function playCards() {
    var shown = cards.filter(function (card) { return !card.classList.contains('d-none'); });
    shown.forEach(function (card, index) {
      card.classList.remove('is-in');
      card.style.setProperty('--i', Math.min(index, 8));
      void card.offsetWidth;
      card.classList.add('is-in');
    });
  }

  if (reduce) {
    revealAll();
  } else if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el, index) {
      el.style.setProperty('--d', (index % 4) * 55 + 'ms');
      revealObserver.observe(el);
    });

    var cardsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        playCards();
        cardsObserver.disconnect();
      });
    }, { threshold: 0.04 });
    var courseList = document.getElementById('courseList');
    if (courseList) cardsObserver.observe(courseList);
  } else {
    revealAll();
    playCards();
  }

  /* ---------- search and category filter ---------- */

  function matches(card) {
    var q = (search && search.value ? search.value : '').trim().toLowerCase();
    var cat = card.getAttribute('data-cat') || '';
    var okCat = activeCat === 'all' || cat === activeCat;
    var okText = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
    return okCat && okText;
  }

  function apply() {
    var run = ++pass;
    var shown = 0;
    var list = [];

    /* finish any card still on its way out from the previous pass */
    cards.forEach(function (card) {
      if (card.classList.contains('is-out')) {
        card.classList.add('d-none');
        card.classList.remove('is-out');
      }
    });

    cards.forEach(function (card) {
      if (matches(card)) {
        list.push(card);
        shown++;
      } else if (!card.classList.contains('d-none')) {
        card.classList.remove('is-in');
        if (reduce) {
          card.classList.add('d-none');
        } else {
          card.classList.add('is-out');
          window.setTimeout(function () {
            if (run !== pass) return;
            card.classList.add('d-none');
            card.classList.remove('is-out');
          }, 150);
        }
      }
    });

    list.forEach(function (card, index) {
      card.classList.remove('d-none', 'is-out');
      if (reduce) return;
      card.classList.remove('is-in');
      card.style.setProperty('--i', Math.min(index, 8));
      void card.offsetWidth;
      card.classList.add('is-in');
    });

    if (noResults) noResults.classList.toggle('d-none', shown !== 0);
  }

  if (searchForm) {
    searchForm.addEventListener('submit', function (e) { e.preventDefault(); apply(); });
  }
  if (search) {
    search.addEventListener('input', apply);
    search.addEventListener('search', apply);
  }
  catLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      activeCat = link.getAttribute('data-cat') || 'all';
      catLinks.forEach(function (l) { l.classList.toggle('active', l === link); });
      apply();
    });
  });

  /* ---------- header and search field states ---------- */

  var nav = document.querySelector('.navbar');
  var hero = document.querySelector('.jumbotron');

  if (nav) {
    var stuck = false;
    var onScroll = function () {
      var next = window.pageYOffset > 16;
      if (next === stuck) return;
      stuck = next;
      nav.classList.toggle('is-stuck', stuck);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (search && hero && !reduce) {
    search.addEventListener('focus', function () { hero.classList.add('is-focus'); });
    search.addEventListener('blur', function () { hero.classList.remove('is-focus'); });
  }

  /* ---------- card details ---------- */

  Array.prototype.slice.call(document.querySelectorAll('.learn-more')).forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var more = btn.parentElement.querySelector('.card-more');
      if (!more) return;
      var open = more.classList.toggle('d-none') === false;
      btn.textContent = open ? 'less' : 'learn more';
    });
  });

  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = document.getElementById('contactNote');
      if (note) note.classList.remove('d-none');
    });
  }
})();

/* ---------- scroll progress + back-to-top (design upgrade) ---------- */
(function(){var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var bar=document.getElementById('scrollProgress');if(bar){var update=function(){var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';};window.addEventListener('scroll',update,{passive:true});update();}var btn=document.getElementById('backToTop');if(btn){var toggle=function(){btn.classList.toggle('is-visible',window.pageYOffset>600);};window.addEventListener('scroll',toggle,{passive:true});toggle();btn.addEventListener('click',function(){if(reduce){window.scrollTo(0,0);}else{window.scrollTo({top:0,behavior:'smooth'});}});}})();

/* ---------- back-to-top: set up after DOM is ready (button is after the scripts) ---------- */
(function(){var setup=function(){var b=document.getElementById('backToTop');if(!b)return;var show=function(){b.classList.toggle('is-visible',window.pageYOffset>600);};window.addEventListener('scroll',show,{passive:true});show();b.addEventListener('click',function(){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){window.scrollTo(0,0);}else{window.scrollTo({top:0,behavior:'smooth'});}});};if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',setup);}else{setup();}})();
