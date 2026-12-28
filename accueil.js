// Effets au défilement de la page d'accueil.
// Si le visiteur a demandé moins d'animations, rien ne bouge et le mur défile à la main.
(function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // 1. Les éléments sous la ligne de flottaison apparaissent en arrivant à l'écran
    const observateur = new IntersectionObserver(entrees => entrees.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.remove('cache');
        observateur.unobserve(e.target);
    }), { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.apparait').forEach(el => {
        if (el.getBoundingClientRect().top < innerHeight) return;
        el.classList.add('cache');
        observateur.observe(el);
    });

    // 2. Le mur : la page reste en place et le défilement fait marcher le long des tableaux
    const mur = document.getElementById('mur');
    const scene = mur.querySelector('.mur-scene');
    const rail = mur.querySelector('.mur-rail');
    let course = 0;
    let attente = false;

    function avancer() {
        attente = false;
        const x = Math.min(Math.max(-mur.getBoundingClientRect().top, 0), course);
        rail.style.transform = `translate3d(${-x}px, 0, 0)`;
    }
    function mesurer() {
        course = Math.max(rail.scrollWidth - scene.clientWidth, 0);
        mur.style.height = `${scene.clientHeight + course}px`;
        avancer();
    }

    mur.classList.add('epingle');
    mesurer();
    new ResizeObserver(mesurer).observe(rail);
    window.addEventListener('resize', mesurer);
    window.addEventListener('scroll', () => {
        if (!attente) { attente = true; requestAnimationFrame(avancer); }
    }, { passive: true });

    // Au clavier, on fait défiler la page jusqu'au tableau sélectionné
    rail.addEventListener('focusin', e => {
        scene.scrollLeft = 0;
        const lien = e.target.closest('a');
        if (!lien.matches(':focus-visible')) return;
        const milieu = lien.offsetLeft + lien.offsetWidth / 2 - scene.clientWidth / 2;
        const debut = mur.getBoundingClientRect().top + scrollY;
        scrollTo({ top: debut + Math.min(Math.max(milieu, 0), course), behavior: 'instant' });
    });
})();
