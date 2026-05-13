document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Cinematográfico e Fade-in das Seções
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Se for a seção de habilidades, anima as barras
                if (entry.target.id === 'habilidades') {
                    animateSkills();
                }
            }
        });
    }, observerOptions);

    // Observar todos os títulos de seção e as próprias seções
    document.querySelectorAll('.section-title, section').forEach(el => {
        observer.observe(el);
    });

    // 2. Animação das Barras de Habilidades
    function animateSkills() {
        const skillLevels = document.querySelectorAll('.skill-level');
        skillLevels.forEach(level => {
            // O width já está definido no HTML via style="width: XX%"
            // Mas podemos reforçar ou disparar a transição aqui se necessário
            const targetWidth = level.style.width;
            level.style.width = '0';
            setTimeout(() => {
                level.style.width = targetWidth;
            }, 100);
        });
    }

    // 3. Botão "Conheça a história" - Scroll Suave
    const btnHero = document.querySelector('.btn-know-more');
    if (btnHero) {
        btnHero.addEventListener('click', () => {
            document.getElementById('origem').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // 4. Efeito Glitch Aleatório nos Títulos
    const titles = document.querySelectorAll('.hero-name, .section-title');
    setInterval(() => {
        const randomTitle = titles[Math.floor(Math.random() * titles.length)];
        randomTitle.classList.add('glitch');
        setTimeout(() => {
            randomTitle.classList.remove('glitch');
        }, 500);
    }, 3000);

    // 5. Galeria - Efeito Simples de Zoom (CSS já lida com hover, aqui podemos adicionar um log ou interação futura)
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            console.log('Visualizando imagem:', img.src);
            // Aqui poderia ser implementado um Lightbox completo se necessário
        });
    });

    console.log('Documentário Zoeiro carregado com sucesso! Pronto para a lenda.');
});
