// =========================
// MOBILE MENU
// =========================

function toggleMenu() {

    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenu.style.display === 'flex') {
        mobileMenu.style.display = 'none';
    } else {
        mobileMenu.style.display = 'flex';
    }
}

// =========================
// MODAL
// =========================

function openModal() {
    document.getElementById('reservationModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('reservationModal').style.display = 'none';
}

// =========================
// RESERVATION
// =========================

function submitReservation(event) {

    event.preventDefault();

    const name = document.getElementById('resName').value;
    const phone = document.getElementById('resPhone').value;
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const guests = document.getElementById('resGuests').value;

    const reservationData = {
        name,
        phone,
        date,
        time,
        guests
    };

    console.log("Нова резервация:", reservationData);

    alert(
        `Благодарим Ви, ${name}! 
Резервацията за ${guests} души на ${date} в ${time} ч. е успешна.`
    );

    event.target.reset();

    closeModal();
}

// =========================
// SCROLL ANIMATIONS
// =========================

const animatedElements = document.querySelectorAll(
    '.menu-item, .gallery-item, .review-card, .hero-content'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

        }

    });

}, {
    threshold: 0.2
});

animatedElements.forEach((el) => {
    observer.observe(el);
});

// =========================
// CLOSE MODAL OUTSIDE
// =========================

window.onclick = function (event) {

    const modal = document.getElementById('reservationModal');

    if (event.target === modal) {
        closeModal();
    }
}
