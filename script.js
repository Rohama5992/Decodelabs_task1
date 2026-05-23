// ==========================
// MOBILE MENU TOGGLE
// ==========================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}



// ==========================
// SMOOTH SCROLLING
// ==========================

const allLinks = document.querySelectorAll('a[href^="#"]');

allLinks.forEach(link => {

    link.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (targetId && targetId !== "#") {

            e.preventDefault();

            const targetSection =
                document.querySelector(targetId);

            if (targetSection) {

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

        if (navLinks) {

            navLinks.classList.remove("active");

        }

    });

});



// ==========================
// BOOKING FORM
// ==========================

const bookingForm =
    document.querySelector(".booking-card form");

if (bookingForm) {

    bookingForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const inputs =
            bookingForm.querySelectorAll("input");

        const select =
            bookingForm.querySelector("select");

        const checkIn =
            inputs[0]?.value || "";

        const checkOut =
            inputs[1]?.value || "";

        const guests =
            select?.value || "1 Guest";

        if (checkIn === "" || checkOut === "") {

            alert(
                "Please select check-in and check-out dates!"
            );

            return;
        }

        alert(
            `Booking Successful!\n\nCheck In: ${checkIn}\nCheck Out: ${checkOut}\nGuests: ${guests}`
        );

        bookingForm.reset();

    });

}



// ==========================
// NEWSLETTER FORM
// ==========================

const newsletterForm =
    document.querySelector(".newsletter");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const emailInput =
            newsletterForm.querySelector("input");

        const email =
            emailInput?.value.trim();

        if (!email) {

            alert("Please enter your email!");

            return;
        }

        alert("Thank you for subscribing!");

        newsletterForm.reset();

    });

}



// ==========================
// HERO BUTTONS
// ==========================

const primaryBtns =
    document.querySelectorAll(".primary-btn");

primaryBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        const bookingSection =
            document.querySelector(".booking-card");

        if (bookingSection) {

            bookingSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});



const secondaryBtns =
    document.querySelectorAll(".secondary-btn");

secondaryBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        const roomsSection =
            document.querySelector("#rooms");

        if (roomsSection) {

            roomsSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});



// ==========================
// ROOM BUTTONS
// ==========================

const roomButtons =
    document.querySelectorAll(".room-btn");

roomButtons.forEach(button => {

    button.addEventListener("click", () => {

        const bookingSection =
            document.querySelector(".booking-card");

        if (bookingSection) {

            bookingSection.scrollIntoView({
                behavior: "smooth"
            });

        }

        alert("Redirecting to booking section!");

    });

});



// ==========================
// SERVICE BUTTONS
// ==========================

const serviceButtons =
    document.querySelectorAll(".service-btn");

serviceButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert(
            "More luxury service details coming soon!"
        );

    });

});



// ==========================
// STICKY HEADER
// ==========================

window.addEventListener("scroll", () => {

    const header =
        document.querySelector(".header");

    if (header) {

        if (window.scrollY > 50) {

            header.classList.add("sticky");

        } else {

            header.classList.remove("sticky");

        }

    }

});



// ==========================
// SCROLL ANIMATION
// ==========================

const animatedCards = document.querySelectorAll(
    ".service-card, .room-card, .testimonial-card, .stat-box, .feature-item"
);

function revealCards() {

    animatedCards.forEach(card => {

        const windowHeight =
            window.innerHeight;

        const cardTop =
            card.getBoundingClientRect().top;

        const revealPoint = 100;

        if (cardTop < windowHeight - revealPoint) {

            card.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealCards);

revealCards();



// ==========================
// ACTIVE NAV LINK
// ==========================

const sections =
    document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.clientHeight;

        if (
            window.pageYOffset >=
            sectionTop - sectionHeight / 3
        ) {

            current =
                section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {

            link.classList.add("active-link");

        }

    });

});



// ==========================
// AUTO YEAR IN FOOTER
// ==========================

const footerText =
    document.querySelector(".footer-bottom p");

if (footerText) {

    const currentYear =
        new Date().getFullYear();

    footerText.innerHTML =
        `© ${currentYear} LuxuryStay Hotel. All Rights Reserved.`;

}



// ==========================
// WEBSITE LOADED
// ==========================

window.addEventListener("load", () => {

    console.log(
        "LuxuryStay Hotel Website Loaded Successfully!"
    );

});