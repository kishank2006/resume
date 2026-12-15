/* jQuery interactions for the portfolio. */
$(function () {
  const $menuButton = $('.menu-toggle');
  const $navigation = $('.main-nav');

  $menuButton.on('click', function () {
    const isOpen = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', String(!isOpen));
    $(this).attr('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    $navigation.toggleClass('is-open', !isOpen);
  });

  $navigation.find('a').on('click', function () {
    $navigation.removeClass('is-open');
    $menuButton.attr('aria-expanded', 'false').attr('aria-label', 'Open navigation');
  });

  $('#year').text(new Date().getFullYear());

  // Reveal sections when they enter view; fall back to visible content on older browsers.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $('.reveal').each(function () { observer.observe(this); });
  } else {
    $('.reveal').addClass('is-visible');
  }

  // Make local same-page links close the mobile menu and scroll smoothly.
  $('a[href^="#"]').on('click', function (event) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', this.getAttribute('href'));
    }
  });
});
