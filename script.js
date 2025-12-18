const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('.menu');
hamburger.addEventListener('click', function () {
    const hamIcon = this.querySelector('.hamburger-icon');
    const crossIcon = this.querySelector('.cross-icon');
    if (hamIcon.style.display === "none") {
        hamIcon.style.display = "inline-block"
        menu.style.display = "none"
        crossIcon.style.display = "none"
    }
    else {
        crossIcon.style.display = "inline-block"
        hamIcon.style.display = "none"
        menu.style.display = "block"
    }
});
// Initialize EmailJS
emailjs.init("YOUR_USER_ID"); // Replace with your EmailJS User ID

// Contact form submission
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    emailjs.sendForm('service_cnigbff', 'YOUR_TEMPLATE_ID', this)
        .then(function() {
            alert("Message sent successfully! I will contact you soon.");
            document.getElementById('contact-form').reset();
        }, function(error) {
            alert("Oops! Something went wrong. Please try again.");
            console.log(error);
        });
});
