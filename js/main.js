
/* =====================================================
   GTS-S.A. — JAVASCRIPT PRINCIPAL
   Menu mobile | Animations | Compteurs | Formulaire
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. MENU MOBILE
    ===================================== */

    const header = document.getElementById("site-header");
    const toggle = document.getElementById("menuToggle");

    if (header && toggle) {

        toggle.setAttribute("aria-expanded", "false");

        toggle.addEventListener("click", function () {
            const isOpen = header.classList.toggle("open");

            toggle.setAttribute("aria-expanded", String(isOpen));
            toggle.setAttribute(
                "aria-label",
                isOpen ? "Fermer le menu" : "Ouvrir le menu"
            );

            toggle.textContent = isOpen ? "✕" : "☰";
        });

        // Fermer le menu après un clic sur un lien
        header.querySelectorAll("nav a").forEach(function (link) {
            link.addEventListener("click", function () {
                header.classList.remove("open");
                toggle.textContent = "☰";
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", "Ouvrir le menu");
            });
        });

        // Fermer le menu avec la touche Échap
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                header.classList.remove("open");
                toggle.textContent = "☰";
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", "Ouvrir le menu");
            }
        });

    }


    /* =====================================
       2. ANIMATIONS AU DÉFILEMENT
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".section-head, .activity, .news-card, " +
        ".eng-item, .director, .fact-item, " +
        ".contact-info, .contact-form, " +
        ".presentation-grid, .fleet-gallery, .img-frame"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries, obs) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        });

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });

    }


    /* =====================================
       3. COMPTEURS ANIMÉS
    ===================================== */

    const counters = document.querySelectorAll(
        ".board-num[data-target]"
    );

    function animateCounter(element) {

        const target = parseInt(
            element.getAttribute("data-target"),
            10
        );

        const suffix = element.getAttribute("data-suffix") || "";
        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 2);

            element.textContent =
                Math.round(target * eased) + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }

        }

        requestAnimationFrame(updateCounter);
    }

    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }

                });

            },
            { threshold: 0.5 }
        );

        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });

    } else {

        counters.forEach(function (counter) {
            animateCounter(counter);
        });

    }


    /* =====================================
       4. BARRE DE PROGRESSION
    ===================================== */

    let progressBar = document.querySelector(".scroll-progress");

    if (!progressBar) {
        progressBar = document.createElement("div");
        progressBar.className = "scroll-progress";
        document.body.appendChild(progressBar);
    }

    function updateProgress() {

        const scrollTop = window.scrollY;
        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        progressBar.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateProgress, {
        passive: true
    });

    updateProgress();


    /* =====================================
       5. FORMULAIRE DE CONTACT
    ===================================== */

    const form = document.getElementById("contactForm");

    if (form) {

        const submitBtn = document.getElementById("submitBtn");
        const formMsg = document.getElementById("formMsg");

        function setFieldError(fieldName, hasError) {

            const field = form.elements.namedItem(fieldName);

            if (field) {
                field.style.borderColor = hasError
                    ? "#C62828"
                    : "";
            }
        }

        function validate(data) {

            let valid = true;

            const name = data.get("name");
            const email = data.get("email");
            const message = data.get("message");

            setFieldError("name", !name || !name.trim());
            setFieldError(
                "email",
                !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
            );
            setFieldError(
                "message",
                !message || !message.trim()
            );

            if (!name || !name.trim()) valid = false;

            if (
                !email ||
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
            ) {
                valid = false;
            }

            if (!message || !message.trim()) valid = false;

            return valid;
        }

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const data = new FormData(form);

            // Protection anti-spam : champ invisible
            const website = data.get("website");

            if (website && website.trim() !== "") {
                return;
            }

            if (!validate(data)) {

                if (formMsg) {
                    formMsg.textContent =
                        "Veuillez vérifier les champs obligatoires.";
                    formMsg.style.color = "#C62828";
                }

                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "Envoi en cours...";
            }

            if (formMsg) {
                formMsg.textContent = "Traitement de votre demande...";
                formMsg.style.color = "#12723C";
            }

            /*
              Simulation locale uniquement.
              Ce code ne transmet pas réellement le message
              à l'adresse contact@gts-sa.sn.
            */

            setTimeout(function () {

                if (formMsg) {
                    formMsg.textContent =
                        "Votre formulaire a été validé. " +
                        "L'envoi réel nécessite une connexion à un service serveur.";
                    formMsg.style.color = "#12723C";
                }

                form.reset();

                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Envoyer le message";
                }

            }, 1000);

        });

    }

});
