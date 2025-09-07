const fills = document.querySelectorAll('.skill-fill');

    function animateSkills() {
        fills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-width');
            fill.style.width = targetWidth;
        });
    }

    window.addEventListener('load', animateSkills);