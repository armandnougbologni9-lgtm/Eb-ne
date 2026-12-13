const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('#site-navigation');

menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute('aria-label', expanded ? 'Ouvrir le menu' : 'Fermer le menu');
    navigation?.classList.toggle('is-open', !expanded);
});

navigation?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        menuToggle?.setAttribute('aria-expanded', 'false');
        menuToggle?.setAttribute('aria-label', 'Ouvrir le menu');
        navigation?.classList.remove('is-open');
    });
});

window.addEventListener('scroll', () => {
    document.querySelector('.site-header')?.classList.toggle('is-scrolled', window.scrollY > 24);
}, { passive: true });
