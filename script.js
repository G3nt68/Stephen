document.addEventListener('DOMContentLoaded', () => {
    const pills = document.querySelectorAll('.pill');
    const allDetails = document.querySelectorAll('.details');

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            const targetId = pill.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);

            // 1. Remove active state from other pills in the same section
            pill.parentElement.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
            
            // 2. Hide other details in the same section
            pill.parentElement.parentElement.querySelectorAll('.details').forEach(d => {
                d.style.display = 'none';
            });

            // 3. Transform and Show the selected content
            pill.classList.add('active');
            targetContent.style.display = 'block';
        });
    });

    // Optional: Add a smooth intersection observer for section reveals
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section').forEach(s => {
        s.style.opacity = "0";
        s.style.transform = "translateY(30px)";
        s.style.transition = "all 0.8s ease-out";
        observer.observe(s);
    });
});