document.addEventListener('DOMContentLoaded', function () {

    /* =========================================
       1. 스크롤 진행 바
       ========================================= */
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const scrolled = document.documentElement.scrollTop;
        const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        scrollProgress.style.width = ((scrolled / total) * 100) + '%';
    });


    /* =========================================
       2. 커스텀 커서 (마우스 환경에서만)
       ========================================= */
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top  = mouseY + 'px';
            cursor.style.opacity = '1';
            follower.style.opacity = '1';
        }, { passive: true });

        (function animateFollower() {
            followerX += (mouseX - followerX) * 0.12;
            followerY += (mouseY - followerY) * 0.12;
            follower.style.left = followerX + 'px';
            follower.style.top  = followerY + 'px';
            requestAnimationFrame(animateFollower);
        })();

        // 클릭 가능한 요소 위에서 커서 확대
        document.querySelectorAll('a, button, .work-card, .filter-btn').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(2.2)';
                follower.style.width = '48px';
                follower.style.height = '48px';
                follower.style.borderColor = 'rgba(255,87,87,0.7)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                follower.style.width = '32px';
                follower.style.height = '32px';
                follower.style.borderColor = 'rgba(255,87,87,0.4)';
            });
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
            follower.style.opacity = '0';
        });
    }


    /* =========================================
       3. 타이핑 애니메이션
       ========================================= */
    const typingEl = document.getElementById('typing-text');
    const phrases = [
        '콘텐츠 기획자 연디입니다.',
        '정보를 구조화합니다.',
        '명확하게 전달합니다.',
    ];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let delay = 100;

    function typeLoop() {
        const current = phrases[phraseIdx];

        if (isDeleting) {
            typingEl.textContent = current.substring(0, charIdx - 1);
            charIdx--;
            delay = 50;
        } else {
            typingEl.textContent = current.substring(0, charIdx + 1);
            charIdx++;
            delay = 100;
        }

        if (!isDeleting && charIdx === current.length) {
            isDeleting = true;
            delay = 2000;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            delay = 300;
        }

        setTimeout(typeLoop, delay);
    }

    setTimeout(typeLoop, 800);


    /* =========================================
       4. 햄버거 메뉴
       ========================================= */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburger.classList.toggle('active');
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        });
    });


    /* =========================================
       5. Works 필터
       ========================================= */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workCards  = document.querySelectorAll('.work-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            workCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });


    /* =========================================
       6. 스크롤 Fade-in (IntersectionObserver)
          — works 카드 stagger 포함
       ========================================= */
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

});
