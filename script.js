// Welcome message
console.log("Welcome to Wat Phou Champasak Tourism!");

// Smooth scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Gallery image click
document.querySelectorAll('.gallery-container img')
.forEach(image => {
    image.addEventListener('click', function() {
        alert('ຂອບໃຈທີ່ຮັບຊົມຮູບພາບວັດພູ!');
    });
});