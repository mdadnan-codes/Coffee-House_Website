const theme8tn =document.getElementById('theme-icon');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const body = document.body;

theme8tn.addEventListener('click',() => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains ('dark-mode')) {
        theme8tn.classList.replace('fa-moon', 'fa-sun');
    } else {
        theme8tn.classList.replace('fa-sun','fa-moon');
    }
});

hamburger.addEventListener('click', () => (
    navLinks.classList.toggle('active')
));

const prev8tn = document.querySelector('.carousel-btn.prev');
const next8tn = document.querySelector('.carousel-btn.next');
const testimonials = document.querySelectorAll('.testimonials-card')


let current =0;
 function showTesimonial(index) {
    testimonials.forEach((card, i) => {
        card.classList.remove('active');
        if(i ===index ) card.classList.add('active');
    })
 }
 prev8tn.addEventListener('click',() => {
    current =(current - 1 + testimonials.length)% testimonials.length;
    showTesimonial(current);
 });
 next8tn.addEventListener('click', () => {
    current = (current + 1) % testimonials.length;
    showTesimonial(current);
 });

 setInterval(() => {
    current = (current + 1) % testimonials.length;
    showTesimonial(current); 

 },3000);

 //3D tilt effect for specialty cards

const specialtyCards=document.querySelectorAll('.specially-card');

speciallyCards.forEach(card => {
    card.addEventListener('mousemove',(e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientx - rect.left;
        const y = e.clienty - rect.top;

        const rotateX =(( y-clientY)/ clientY)*10;
        const rotateY =(( y-clientx)/ clientx)*10;

        card.style.transform = 'rotateX($(-rotateX)deg) rotateY($(rotateY)deg) scale(1.05)';

    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });

    card.addEventListener('mousedown', () => {
        card.style.cursor ='grabbing';
    });

    card.addEventListener('mouseup', () => {
        card.style.cursor ='grab';
    });
})
 
 

 
 





