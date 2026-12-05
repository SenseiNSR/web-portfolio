(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const $ = (s, root = document) => root.querySelector(s);
    const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));

    /* ---------- Toast ---------- */
    const toast = $('.toast');
    let toastTimer;
    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    /* ---------- Header, progress bar, back-to-top ---------- */
    const header = $('.site-header');
    const progress = $('.progress');
    const toTop = $('.to-top');

    function onScroll() {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        header.classList.toggle('scrolled', y > 8);
        progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        toTop.classList.toggle('show', y > 700);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

    /* ---------- Mobile nav ---------- */
    const nav = $('#nav');
    const toggle = $('.nav-toggle');
    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
    });
    $$('a', nav).forEach(a => a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = '<i class="fas fa-bars"></i>';
    }));

    /* ---------- Active nav link ---------- */
    const navLinks = $$('a', nav);
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(l => {
        const s = $(l.getAttribute('href'));
        if (s) sectionObserver.observe(s);
    });

    /* ---------- Reveal on scroll ---------- */
    $$('.reveal-stagger').forEach(group => {
        Array.from(group.children).forEach((child, i) => child.style.setProperty('--i', i));
    });
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    $$('.reveal, .reveal-stagger').forEach(el => revealObserver.observe(el));

    /* ---------- Rotating words ---------- */
    const rotator = $('.rotator');
    if (rotator && !reduceMotion) {
        const words = rotator.dataset.words.split('|');
        let w = 0, c = words[0].length, deleting = false;
        function tick() {
            const word = words[w];
            if (!deleting && c === word.length) {
                deleting = true;
                return setTimeout(tick, 1800);
            }
            if (deleting && c === 0) {
                deleting = false;
                w = (w + 1) % words.length;
                return setTimeout(tick, 250);
            }
            c += deleting ? -1 : 1;
            rotator.textContent = words[w].slice(0, c);
            setTimeout(tick, deleting ? 35 : 65);
        }
        setTimeout(tick, 1800);
    }

    /* ---------- Count-up stats ---------- */
    const counters = $$('[data-count]');
    const countObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            countObserver.unobserve(el);
            const target = parseFloat(el.dataset.count);
            const decimals = parseInt(el.dataset.decimals || '0', 10);
            const suffix = el.dataset.suffix || '';
            if (reduceMotion) { el.textContent = target.toFixed(decimals) + suffix; return; }
            const start = performance.now();
            const dur = 1400;
            (function frame(now) {
                const t = Math.min((now - start) / dur, 1);
                const eased = 1 - Math.pow(1 - t, 3);
                el.textContent = (target * eased).toFixed(decimals) + suffix;
                if (t < 1) requestAnimationFrame(frame);
            })(start);
        });
    }, { threshold: 0.6 });
    counters.forEach(el => countObserver.observe(el));

    /* ---------- Pointer effects (desktop only) ---------- */
    if (finePointer && !reduceMotion) {
        // Page spotlight
        const root = document.documentElement;
        window.addEventListener('pointermove', e => {
            root.style.setProperty('--mx', e.clientX + 'px');
            root.style.setProperty('--my', e.clientY + 'px');
        }, { passive: true });

        // Card glow
        $$('.glow').forEach(card => {
            card.addEventListener('pointermove', e => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--x', (e.clientX - r.left) + 'px');
                card.style.setProperty('--y', (e.clientY - r.top) + 'px');
            });
        });

        // Portrait tilt
        $$('[data-tilt]').forEach(el => {
            el.addEventListener('pointermove', e => {
                const r = el.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                el.style.transform = `perspective(800px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) scale(1.02)`;
            });
            el.addEventListener('pointerleave', () => { el.style.transform = ''; });
        });

        // Magnetic buttons
        $$('.magnetic').forEach(btn => {
            btn.addEventListener('pointermove', e => {
                const r = btn.getBoundingClientRect();
                const dx = e.clientX - (r.left + r.width / 2);
                const dy = e.clientY - (r.top + r.height / 2);
                btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.25}px)`;
            });
            btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
        });
    }

    /* ---------- Skill ↔ project highlighting ---------- */
    $$('.skill-groups .tag').forEach(tag => {
        const skill = tag.dataset.skill;
        const related = () => $$(`.project .tag[data-skill="${skill}"]`);
        tag.addEventListener('mouseenter', () => related().forEach(t => t.classList.add('lit')));
        tag.addEventListener('mouseleave', () => related().forEach(t => t.classList.remove('lit')));
        tag.addEventListener('click', () => {
            const first = related()[0];
            if (first) first.closest('.project').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        });
        if (related().length) {
            tag.style.cursor = 'pointer';
            tag.title = `Used in ${related().length} project${related().length > 1 ? 's' : ''}`;
        }
    });

    /* ---------- Project filters ---------- */
    const projects = $$('.project');
    $$('.filter').forEach(btn => {
        btn.addEventListener('click', () => {
            $$('.filter').forEach(b => {
                b.classList.toggle('active', b === btn);
                b.setAttribute('aria-selected', String(b === btn));
            });
            const f = btn.dataset.filter;
            projects.forEach(p => {
                const show = f === 'all' || p.dataset.category.split(' ').includes(f);
                p.classList.toggle('hidden', !show);
                p.classList.remove('fade-in');
                if (show) {
                    p.classList.add('visible');
                    void p.offsetWidth;
                    p.classList.add('fade-in');
                }
            });
        });
    });

    /* ---------- Lightbox ---------- */
    const lightbox = $('#lightbox');
    const lbImg = $('img', lightbox);
    let lastFocus = null;
    function openLightbox(src, alt) {
        lastFocus = document.activeElement;
        lbImg.src = src;
        lbImg.alt = alt || '';
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        $('.lightbox-close', lightbox).focus();
    }
    function closeLightbox() {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
    }
    $$('.project-media').forEach(btn => {
        btn.addEventListener('click', () => openLightbox(btn.dataset.src, $('img', btn).alt));
    });
    $('.lightbox-close', lightbox).addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });

    /* ---------- Copy email ---------- */
    $$('[data-copy]').forEach(btn => {
        btn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(btn.dataset.copy);
                showToast('Email copied to clipboard');
            } catch {
                showToast(btn.dataset.copy);
            }
        });
    });

    /* ---------- Contact form ---------- */
    function getFormData() {
        const name = $('#senderName').value.trim();
        const email = $('#senderEmail').value.trim();
        const message = $('#senderMessage').value.trim();
        if (!name || !email || !message) {
            showToast('Please fill in all fields');
            const empty = [$('#senderName'), $('#senderEmail'), $('#senderMessage')].find(f => !f.value.trim());
            if (empty) empty.focus();
            return null;
        }
        return { name, email, message };
    }
    $$('[data-send]').forEach(btn => {
        btn.addEventListener('click', () => {
            const d = getFormData();
            if (!d) return;
            if (btn.dataset.send === 'whatsapp') {
                const text = encodeURIComponent(`Hi Nahar!\n\nName: ${d.name}\nEmail: ${d.email}\n\nMessage:\n${d.message}`);
                window.open(`https://wa.me/918269016285?text=${text}`, '_blank', 'noopener');
            } else {
                const subject = encodeURIComponent(`Portfolio contact from ${d.name}`);
                const body = encodeURIComponent(`Hi Nahar,\n\nName: ${d.name}\nEmail: ${d.email}\n\nMessage:\n${d.message}`);
                window.location.href = `mailto:naharsinghranas@gmail.com?subject=${subject}&body=${body}`;
            }
        });
    });

    /* ---------- Footer year ---------- */
    $('#year').textContent = new Date().getFullYear();
})();
