document.addEventListener('DOMContentLoaded', () => {
    console.log("Hannah's Portfolio Loaded, Doc!");

    // Home button log
    const homeBtn = document.querySelector('.home-btn');
    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            console.log("Heading back home...");
        });
    }

    // FORM LOGIC
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            
            event.preventDefault();

            
            alert("Message Sent! Thank you for reaching out.");

            
            contactForm.reset();

            
            window.location.reload();
        });
    }
    
});