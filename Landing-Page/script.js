// ==============================
// Smooth Scrolling
// ==============================

document.querySelectorAll('nav a').forEach(anchor => {

    anchor.addEventListener('click', function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({

            behavior: 'smooth'

        });

    });

});

// ==============================
// Booking Form
// ==============================

const bookingForm = document.querySelector(".booking-form form");

bookingForm.addEventListener("submit", function(e){

    e.preventDefault();

    alert("🎉 Your Trip Booking Request has been Submitted Successfully!\n\nOur team will contact you soon.");

    bookingForm.reset();

});