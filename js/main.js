/* =====================================================
   GTS-S.A. — JAVASCRIPT PRINCIPAL
   Menu mobile | Animations | Compteurs | Formulaire
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* Visiteur ayant demandé de réduire les animations (réglage de son appareil) */
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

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

    if ("IntersectionObserver" in window && !reduceMotion) {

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

        // Sans animation : on affiche directement la valeur finale
        if (reduceMotion) {
            element.textContent = target + suffix;
            return;
        }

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
       5. FORMULAIRE DE CONTACT (envoi réel via Formspree)
       L'adresse d'envoi est celle de l'attribut « action »
       de la balise <form> dans contact.html.
    ===================================== */

    const form = document.getElementById("contactForm");

    if (form) {

        const submitBtn = document.getElementById("submitBtn");
        const formMsg = document.getElementById("formMsg");
        const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const defaultBtnText = submitBtn
            ? submitBtn.textContent
            : "Envoyer le message";

        // Affiche un message : type = "success" ou "error"
        function showMessage(text, type) {

            if (!formMsg) return;

            formMsg.textContent = text;
            formMsg.className = "form-msg " + type;
        }

        // Entoure un champ invalide (couleur de la charte)
        function setFieldError(fieldName, hasError) {

            const field = form.elements.namedItem(fieldName);

            if (field) {
                field.style.borderColor = hasError
                    ? "#064218"
                    : "";
            }
        }

        function validate(data) {

            const name = (data.get("name") || "").trim();
            const email = (data.get("email") || "").trim();
            const message = (data.get("message") || "").trim();

            const nameOk = name !== "";
            const emailOk = EMAIL_REGEX.test(email);
            const messageOk = message !== "";

            setFieldError("name", !nameOk);
            setFieldError("email", !emailOk);
            setFieldError("message", !messageOk);

            return nameOk && emailOk && messageOk;
        }

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const data = new FormData(form);

            // Protection anti-spam : champ invisible (reconnu par Formspree)
            const trap = data.get("_gotcha");

            if (trap && trap.trim() !== "") {
                return;
            }

            if (!validate(data)) {
                showMessage(
                    "Veuillez vérifier les champs obligatoires.",
                    "error"
                );
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "Envoi en cours...";
            }

            showMessage("Envoi de votre message...", "success");

            fetch(form.action, {
                method: "POST",
                body: data,
                headers: { Accept: "application/json" }
            })
                .then(function (response) {

                    if (!response.ok) {
                        throw new Error(
                            "Envoi refusé (code " + response.status + ")"
                        );
                    }

                    form.reset();

                    showMessage(
                        "Merci, votre message a bien été envoyé. " +
                        "Nous vous répondrons dans les meilleurs délais.",
                        "success"
                    );

                })
                .catch(function (error) {

                    if (window.console) {
                        console.error("Formulaire de contact :", error);
                    }

                    showMessage(
                        "L'envoi a échoué. Réessayez, ou écrivez-nous " +
                        "à contact@gts-sa.sn.",
                        "error"
                    );

                })
                .finally(function () {

                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = defaultBtnText;
                    }

                });

        });

    }

});