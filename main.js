/* Nouvill practice page: live search, category filter, "learn more" toggles and the contact form note. */
(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.course-card'));
  var search = document.getElementById('courseSearch');
  var searchForm = document.getElementById('courseSearchForm');
  var catLinks = Array.prototype.slice.call(document.querySelectorAll('.cat-link'));
  var noResults = document.getElementById('noResults');
  var activeCat = 'all';

  function apply() {
    var q = (search && search.value ? search.value : '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var cat = card.getAttribute('data-cat') || '';
      var text = card.textContent.toLowerCase();
      var okCat = activeCat === 'all' || cat === activeCat;
      var okText = !q || text.indexOf(q) !== -1;
      var show = okCat && okText;
      card.classList.toggle('d-none', !show);
      if (show) shown++;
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
