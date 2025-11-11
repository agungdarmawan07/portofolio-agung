document.addEventListener("DOMContentLoaded", function() {
        
    AOS.init({
        duration: 1000,
        once: true
    });

    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'Full-Stack Developer', 
                'Manajer Operasional', 
                'Penyelenggara Pemilu (KPPS)',
                'Web Developer (PHP/MySQL)'
            ],
            typeSpeed: 70,
            backSpeed: 40,
            loop: true,
            backDelay: 1500
        });
    }

    if (document.getElementById('particles-js')) {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#ffffff" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": false },
                "size": { "value": 3, "random": true },
                "line_linked": { "enable": true, "distance": 150, "color": "#ffffff", "opacity": 0.4, "width": 1 },
                "move": { "enable": true, "speed": 3, "direction": "none", "random": false, "straight": false, "out_mode": "out" }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
                "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 1 } }, "push": { "particles_nb": 4 } }
            },
            "retina_detect": true
        });
    }

    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500); 
        });
    }

    const navbar = document.getElementById('navbar-portfolio');
    if (navbar) {
        const shrinkNavbar = () => {
            if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
                navbar.classList.add('navbar-shrink');
            } else {
                navbar.classList.remove('navbar-shrink');
            }
        };
        
        window.onscroll = () => {
            shrinkNavbar();
        };
        
        new bootstrap.ScrollSpy(document.body, {
            target: '#navbar-portfolio',
            offset: 74 
        });
    }

});