// Smooth scrolling
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Hamburger toggle menu
function toggleMenu() {
    const nav = document.querySelector('nav ul');
    nav.classList.toggle('active');
}

// Animate skill bars on scroll
window.addEventListener('scroll', () => {
    const skills = document.querySelectorAll('.skill-progress');
    const triggerBottom = window.innerHeight / 1.2;

    skills.forEach(skill => {
        const skillTop = skill.getBoundingClientRect().top;
        if(skillTop < triggerBottom) {
            skill.style.width = skill.style.width || skill.getAttribute('style').split('width:')[1];
        }
    });
});
