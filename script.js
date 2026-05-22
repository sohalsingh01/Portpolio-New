document.addEventListener('DOMContentLoaded', () => {
    // --- Canvas Particles Background ---
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    
    let particlesArray = [];
    const colors = [
        'rgba(0, 240, 255, 0.45)',  // Cyan
        'rgba(189, 0, 255, 0.45)',  // Purple
        'rgba(0, 240, 255, 0.2)',   // Cyan dim
        'rgba(189, 0, 255, 0.2)'    // Purple dim
    ];
    
    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener('resize', () => {
        setCanvasSize();
        initParticles();
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 0.6 - 0.3;
            this.speedY = Math.random() * 0.6 - 0.3;
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
            if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numberOfParticles = Math.min(100, Math.floor((canvas.width * canvas.height) / 15000));
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function connectParticles() {
        let maxDistance = 110;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    let opacity = (1 - (distance / maxDistance)) * 0.15;
                    ctx.strokeStyle = `rgba(0, 240, 255, ${opacity})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        connectParticles();
        requestAnimationFrame(animateParticles);
    }
    initParticles();
    animateParticles();

    // --- Typing Animation ---
    const words = ["Web Developer", "UI/UX Designer", "PHP Developer", "Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typedTextSpan = document.querySelector(".typed-text");
    const typingDelay = 150;
    const erasingDelay = 70;
    const newWordDelay = 2000;

    function type() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            typedTextSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? erasingDelay : typingDelay;

        if (!isDeleting && charIndex === currentWord.length) {
            delay = newWordDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 500;
        }

        setTimeout(type, delay);
    }
    if (typedTextSpan) {
        setTimeout(type, newWordDelay + 250);
    }

    // --- Sticky Navbar & Scroll-to-Top Button ---
    const navbar = document.querySelector('.navbar-custom');
    const scrollTopBtn = document.querySelector('.scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }

        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Active Link Glow on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // --- Dark / Light Mode Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check saved preference
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });

    // --- Projects Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Card zoom-out animation on toggle
                item.style.transform = 'scale(0.8)';
                item.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || itemCategory === filterValue) {
                        item.classList.remove('d-none');
                        setTimeout(() => {
                            item.style.transform = 'scale(1)';
                            item.style.opacity = '1';
                        }, 50);
                    } else {
                        item.classList.add('d-none');
                    }
                }, 200);
            });
        });
    });

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');
    
    function checkReveal() {
        const triggerBottom = window.innerHeight * 0.85;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Run once initially

    // --- Skills Progress Bar Animation ---
    const skillsSection = document.querySelector('.skills-section');
    const progressBars = document.querySelectorAll('.skill-progress-bar');
    let skillAnimated = false;

    function animateSkills() {
        if (!skillsSection) return;
        const sectionTop = skillsSection.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight * 0.8;

        if (sectionTop < triggerPoint && !skillAnimated) {
            progressBars.forEach(bar => {
                const percent = bar.getAttribute('data-percent');
                bar.style.width = percent + '%';
            });
            skillAnimated = true;
        }
    }

    window.addEventListener('scroll', animateSkills);
    animateSkills(); // Run once initially

    // --- Contact Form Submission & Validation ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const subjectInput = document.getElementById('form-subject');
            const messageInput = document.getElementById('form-message');
            
            let isValid = true;
            
            // Clean up old feedback alerts
            document.querySelectorAll('.invalid-feedback').forEach(el => el.remove());
            document.querySelectorAll('.form-control-custom').forEach(el => el.classList.remove('is-invalid'));

            function showError(input, msg) {
                input.classList.add('is-invalid');
                const feedback = document.createElement('div');
                feedback.className = 'invalid-feedback d-block text-start ps-2 mt-1';
                feedback.style.color = '#ff3366';
                feedback.textContent = msg;
                input.parentNode.appendChild(feedback);
                isValid = false;
            }

            if (!nameInput.value.trim()) {
                showError(nameInput, 'Name is required.');
            }
            if (!emailInput.value.trim() || !/\S+@\S+\.\S+/.test(emailInput.value)) {
                showError(emailInput, 'A valid email is required.');
            }
            if (!subjectInput.value.trim()) {
                showError(subjectInput, 'Subject is required.');
            }
            if (!messageInput.value.trim()) {
                showError(messageInput, 'Message is required.');
            }

            if (isValid) {
                // Show floating custom glassmorphism modal alert
                const modalHtml = `
                    <div id="custom-success-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(7, 9, 19, 0.85); display: flex; align-items: center; justify-content: center; z-index: 9999; backdrop-filter: blur(10px);">
                        <div class="glass-card text-center p-5" style="max-width: 450px; border-color: var(--neon-blue); box-shadow: 0 0 25px rgba(0, 240, 255, 0.3);">
                            <i class="fas fa-check-circle neon-text-blue" style="font-size: 60px; margin-bottom: 20px;"></i>
                            <h3 class="mb-3 text-white">Message Transmitted!</h3>
                            <p class="text-secondary mb-4">Hello ${nameInput.value.trim()}, your message has been broadcasted. John will respond shortly.</p>
                            <button id="close-modal-btn" class="btn btn-neon-blue">Dismiss</button>
                        </div>
                    </div>
                `;
                document.body.insertAdjacentHTML('beforeend', modalHtml);
                
                document.getElementById('close-modal-btn').addEventListener('click', () => {
                    document.getElementById('custom-success-modal').remove();
                });

                contactForm.reset();
            }
        });
    }
});
