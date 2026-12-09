// Mobile nav toggle, mega menu + footer year — shared across all pages
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  var backdrop = null;
  function getBackdrop() {
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'nav-backdrop';
      backdrop.addEventListener('click', closeNav);
      document.body.appendChild(backdrop);
    }
    return backdrop;
  }
  function openNav() {
    nav.classList.add('open');
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.innerHTML = '&times;';
    getBackdrop().classList.add('show');
    document.documentElement.classList.add('nav-locked');
    document.body.classList.add('nav-locked');
  }
  function closeNav() {
    nav.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '&#9776;';
    if (backdrop) backdrop.classList.remove('show');
    document.documentElement.classList.remove('nav-locked');
    document.body.classList.remove('nav-locked');
  }
  if (toggle && nav) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function () {
      if (nav.classList.contains('open')) closeNav(); else openNav();
    });
  }

  var groups = Array.prototype.slice.call(document.querySelectorAll('.nav-group'));
  groups.forEach(function (group) {
    var trigger = group.querySelector('.nav-trigger');
    if (!trigger) return;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-haspopup', 'true');
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      if (window.innerWidth <= 860) {
        e.preventDefault();
      } else {
        return;
      }
      var willOpen = !group.classList.contains('open');
      groups.forEach(function (g) {
        g.classList.remove('open');
        var t = g.querySelector('.nav-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        group.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
  document.addEventListener('click', function () {
    groups.forEach(function (g) {
      g.classList.remove('open');
      var t = g.querySelector('.nav-trigger');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      groups.forEach(function (g) {
        g.classList.remove('open');
        var t = g.querySelector('.nav-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (nav && nav.classList.contains('open')) closeNav();
    }
  });

  var footerCols = Array.prototype.slice.call(document.querySelectorAll('.footer-grid > div'));
  var footerHeadings = [];
  footerCols.forEach(function (col) {
    var heading = col.querySelector('h4');
    if (!heading) return;
    footerHeadings.push({ col: col, heading: heading });
    heading.setAttribute('role', 'button');
    heading.setAttribute('tabindex', '0');
    heading.setAttribute('aria-expanded', 'false');
    function toggleCol() {
      if (window.innerWidth > 760) return;
      var willOpen = !col.classList.contains('footer-open');
      footerHeadings.forEach(function (entry) {
        entry.col.classList.remove('footer-open');
        entry.heading.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        col.classList.add('footer-open');
        heading.setAttribute('aria-expanded', 'true');
      }
    }
    heading.addEventListener('click', toggleCol);
    heading.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCol();
      }
    });
  });

  var yearEl = document.querySelector('.footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    var q = item.querySelector('.faq-q');
    if (!q) return;
    q.setAttribute('aria-expanded', 'false');
    q.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        var oq = other.querySelector('.faq-q');
        if (oq) oq.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });
});

function fmtBytes(bytes) {
  if (bytes === 0) return '0 B';
  var units = ['B', 'KB', 'MB', 'GB'];
  var i = Math.floor(Math.log(bytes) / Math.log(1024));
  return (bytes / Math.pow(1024, i)).toFixed(1) + ' ' + units[i];
}

function downloadBlob(blob, filename) {
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
}
