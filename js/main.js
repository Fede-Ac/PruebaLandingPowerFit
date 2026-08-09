/* ==========================================================
   POWERFIT
   main.js
   Interacciones principales
========================================================== */


/* ==========================================================
   1. ELEMENTOS DEL DOM
========================================================== */

const header = document.getElementById("header");

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

const navItems = document.querySelectorAll(".nav-links a");

const backToTop = document.getElementById("backToTop");

const contactForm = document.getElementById("contact-form");

const formMessage = document.getElementById("form-message");

const currentYear = document.getElementById("current-year");


/* ==========================================================
   2. AÑO ACTUAL
========================================================== */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ==========================================================
   3. HEADER AL HACER SCROLL
========================================================== */

function handleHeaderScroll() {

    if (!header) {
        return;
    }


    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    handleHeaderScroll,
    { passive: true }
);


/* Ejecutar una vez al cargar */

handleHeaderScroll();


/* ==========================================================
   4. MENÚ MOBILE
========================================================== */

function toggleMobileMenu() {

    if (!menuToggle || !navLinks) {
        return;
    }


    const isOpen =
        navLinks.classList.toggle("active");


    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );


    document.body.classList.toggle(
        "no-scroll",
        isOpen
    );


    const icon =
        menuToggle.querySelector("i");


    if (icon) {

        if (isOpen) {

            icon.classList.remove(
                "fa-bars"
            );

            icon.classList.add(
                "fa-xmark"
            );

        } else {

            icon.classList.remove(
                "fa-xmark"
            );

            icon.classList.add(
                "fa-bars"
            );

        }

    }

}


if (menuToggle) {

    menuToggle.addEventListener(
        "click",
        toggleMobileMenu
    );

}


/* ==========================================================
   5. CERRAR MENÚ AL SELECCIONAR UNA SECCIÓN
========================================================== */

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        if (!navLinks || !menuToggle) {
            return;
        }


        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.classList.remove(
            "no-scroll"
        );


        const icon =
            menuToggle.querySelector("i");


        if (icon) {

            icon.classList.remove(
                "fa-xmark"
            );

            icon.classList.add(
                "fa-bars"
            );

        }

    });

});


/* ==========================================================
   6. CERRAR MENÚ CON ESC
========================================================== */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key !== "Escape" ||
            !navLinks ||
            !navLinks.classList.contains("active")
        ) {
            return;
        }


        navLinks.classList.remove("active");

        menuToggle?.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.classList.remove(
            "no-scroll"
        );


        const icon =
            menuToggle?.querySelector("i");


        if (icon) {

            icon.classList.remove(
                "fa-xmark"
            );

            icon.classList.add(
                "fa-bars"
            );

        }

    }
);


/* ==========================================================
   7. NAVEGACIÓN ACTIVA
========================================================== */

const sections = document.querySelectorAll(
    "main section[id]"
);


function updateActiveNavigation() {

    if (!sections.length) {
        return;
    }


    const scrollPosition =
        window.scrollY + 150;


    let currentSection = "";


    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.offsetHeight;


        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navItems.forEach((link) => {

        link.classList.remove("active");


        const href =
            link.getAttribute("href");


        if (
            href === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);


updateActiveNavigation();


/* ==========================================================
   8. BOTÓN VOLVER ARRIBA
========================================================== */

function handleBackToTop() {

    if (!backToTop) {
        return;
    }


    if (window.scrollY > 600) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}


window.addEventListener(
    "scroll",
    handleBackToTop,
    { passive: true }
);


if (backToTop) {

    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* ==========================================================
   9. ANIMACIONES AL HACER SCROLL
========================================================== */

const animatedElements =
    document.querySelectorAll(
        ".fade-up, .slide-left, .slide-right, .zoom, .animate"
    );


if (
    animatedElements.length &&
    "IntersectionObserver" in window
) {


    const animationObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    entry.target.classList.add(
                        "show"
                    );


                    observer.unobserve(
                        entry.target
                    );

                });

            },
            {
                threshold: 0.15,

                rootMargin:
                    "0px 0px -50px 0px"
            }
        );


    animatedElements.forEach(
        (element) => {

            animationObserver.observe(
                element
            );

        }
    );

}


/* ==========================================================
   10. ANIMACIÓN DE CONTADORES
========================================================== */

const counters =
    document.querySelectorAll(
        "[data-counter]"
    );


function animateCounter(element) {

    const target =
        Number(
            element.dataset.counter
        );


    if (
        Number.isNaN(target) ||
        target < 0
    ) {
        return;
    }


    const duration = 1400;

    const startTime =
        performance.now();


    function updateCounter(
        currentTime
    ) {

        const elapsed =
            currentTime - startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        /*
         * Ease-out.
         * Empieza rápido y termina suavemente.
         */

        const easedProgress =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        const currentValue =
            Math.floor(
                easedProgress * target
            );


        element.textContent =
            currentValue;


        if (progress < 1) {

            requestAnimationFrame(
                updateCounter
            );

        } else {

            element.textContent =
                target;

        }

    }


    requestAnimationFrame(
        updateCounter
    );

}


if (
    counters.length &&
    "IntersectionObserver" in window
) {


    const counterObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    animateCounter(
                        entry.target
                    );


                    observer.unobserve(
                        entry.target
                    );

                });

            },
            {
                threshold: 0.5
            }
        );


    counters.forEach(
        (counter) => {

            counterObserver.observe(
                counter
            );

        }
    );

}


/* ==========================================================
   11. VALIDACIÓN DEL FORMULARIO
========================================================== */

function showFormMessage(
    message,
    type
) {

    if (!formMessage) {
        return;
    }


    formMessage.textContent =
        message;


    formMessage.className =
        `form-message ${type}`;

}


function validateEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const name =
                document
                    .getElementById("name")
                    ?.value
                    .trim();


            const email =
                document
                    .getElementById("email")
                    ?.value
                    .trim();


            const subject =
                document
                    .getElementById("subject")
                    ?.value;


            const message =
                document
                    .getElementById("message")
                    ?.value
                    .trim();


            /* ----------------------------------------------
               Validar nombre
            ---------------------------------------------- */

            if (!name) {

                showFormMessage(
                    "Por favor, ingresá tu nombre.",
                    "error"
                );

                return;

            }


            /* ----------------------------------------------
               Validar email
            ---------------------------------------------- */

            if (!email) {

                showFormMessage(
                    "Por favor, ingresá tu email.",
                    "error"
                );

                return;

            }


            if (!validateEmail(email)) {

                showFormMessage(
                    "Ingresá un email válido.",
                    "error"
                );

                return;

            }


            /* ----------------------------------------------
               Validar motivo
            ---------------------------------------------- */

            if (!subject) {

                showFormMessage(
                    "Seleccioná el motivo de consulta.",
                    "error"
                );

                return;

            }


            /* ----------------------------------------------
               Validar mensaje
            ---------------------------------------------- */

            if (!message) {

                showFormMessage(
                    "Escribí un mensaje.",
                    "error"
                );

                return;

            }


            /* ----------------------------------------------
               Simulación de envío
            ---------------------------------------------- */

            showFormMessage(
                "¡Mensaje enviado correctamente! Te contactaremos a la brevedad.",
                "success"
            );


            contactForm.reset();

        }
    );

}


/* ==========================================================
   12. SMOOTH SCROLL
========================================================== */

const internalLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


internalLinks.forEach((link) => {

    link.addEventListener(
        "click",
        (event) => {

            const targetId =
                link.getAttribute("href");


            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }


            const target =
                document.querySelector(
                    targetId
                );


            if (!target) {
                return;
            }


            event.preventDefault();


            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }
    );

});


/* ==========================================================
   13. CERRAR MENÚ SI CAMBIA EL TAMAÑO
========================================================== */

window.addEventListener(
    "resize",
    () => {

        if (
            window.innerWidth > 900 &&
            navLinks
        ) {

            navLinks.classList.remove(
                "active"
            );


            document.body.classList.remove(
                "no-scroll"
            );


            menuToggle?.setAttribute(
                "aria-expanded",
                "false"
            );


            const icon =
                menuToggle?.querySelector("i");


            if (icon) {

                icon.classList.remove(
                    "fa-xmark"
                );

                icon.classList.add(
                    "fa-bars"
                );

            }

        }

    }
);


/* ==========================================================
   14. WHATSAPP
========================================================== */

const whatsappButton =
    document.getElementById(
        "whatsapp-button"
    );


if (whatsappButton) {

    /*
     * Pequeño retraso para evitar que el botón
     * aparezca instantáneamente al cargar.
     */

    whatsappButton.style.opacity = "0";


    window.setTimeout(
        () => {

            whatsappButton.style.transition =
                "opacity 0.4s ease, transform 0.2s ease";

            whatsappButton.style.opacity =
                "1";

        },
        800
    );

}


/* ==========================================================
   15. CARGA INICIAL
========================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        handleHeaderScroll();

        handleBackToTop();

        updateActiveNavigation();

    }
);