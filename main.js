let revealElements = document.querySelectorAll('.reveal, .reveal-right');

const observer = new IntersectionObserver((entries) =>{
    entries.forEach(entry =>{
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
},
{
    threshold: 0.2,
}
)
revealElements.forEach(el => observer.observe(el));