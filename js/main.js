
/* ============================================================
   GTS-S.A. — JAVASCRIPT FRONT-END
   Menu mobile, animations et formulaire de contact
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* =================================
       1. MENU MOBILE
    ================================= */

    var header = document.getElementById('site-header');
    var toggle = document.getElementById('menuToggle');

    if (toggle && header) {

        toggle.addEventListener('click', function () {

            var isOpen = header.classList.toggle('open');

            toggle.setAttribute('aria-expanded', String(isOpen));

        });

        var menuLinks = header.querySelectorAll('nav a');

        menuLinks.forEach(function (link) {

            link.addEventListener('click', function () {

                header.classList.remove('open');

                toggle.setAttribute('aria-expanded', 'false');

            });

        });

    }


    /* =================================
       2. ANIMATIONS AU DEFILEMENT
    ================================= */

    var revealElements = document.querySelectorAll(
        '.section-head, .fact, .director, .activity, ' +
        '.eng-item, .news-card, .contact-list .row, ' +
        '.board-item, .fleet-gallery, .presentation-grid'
    );

    if ('IntersectionObserver' in window) {

        var revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add('is-visible');

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: '0px 0px -35px 0px'
            }

        );

        revealElements.forEach(function (element) {

            element.classList.add('reveal');

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add('is-visible');

        });

    }


    /* =================================
       3. FORMULAIRE DE CONTACT
    ================================= */

    var form = document.getElementById('contactForm');

    if (form) {

        var submitBtn = document.getElementById('submitBtn');
        var formMsg = document.getElementById('formMsg');


        function setFieldError(fieldName, hasError) {

            var field = form.querySelector(
                '[data-field="' + fieldName + '"]'
            );

            if (field) {

                field.classList.toggle('field-error', hasError);

            }

        }


        function validate(data) {

            var valid = true;

            // Vérification du nom

            if (!data.name.trim()) {

                setFieldError('name', true);

                valid = false;

            } else {

                setFieldError('name', false);

            }


            // Vérification de l'adresse e-mail

            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(data.email.trim())) {

                setFieldError('email', true);

                valid = false;

            } else {

                setFieldError('email', false);

            }


            // Vérification du message

            if (!data.message.trim()) {

                setFieldError('message', true);

                valid = false;

            } else {

                setFieldError('message', false);

            }

            return valid;

        }


        // Simulation d'envoi : aucun serveur n'est connecté.

        function simulateSend(data) {

            return new Promise(function (resolve) {

                setTimeout(function () {

                    resolve({

                        success: true,

                        message:
                            'Merci ' + data.name +
                            ', votre message a bien été pris en compte.'

                    });

                }, 700);

            });

        }


        form.addEventListener('submit', function (e) {

            e.preventDefault();

            var data = {

                name: form.elements.name.value,

                email: form.elements.email.value,

                message: form.elements.message.value,

                website: form.elements.website
                    ? form.elements.website.value
                    : ''

            };


            if (formMsg) {

                formMsg.className = 'form-msg';

                formMsg.textContent = '';

            }


            if (!validate(data)) {

                if (formMsg) {

                    formMsg.className = 'form-msg error';

                    formMsg.textContent =
                        'Merci de corriger les champs indiqués ci-dessus.';

                }

                return;

            }


            if (submitBtn) {

                submitBtn.disabled = true;

                submitBtn.textContent = 'Envoi en cours…';

            }


            simulateSend(data)

                .then(function (result) {

                    if (result.success) {

                        if (formMsg) {

                            formMsg.className = 'form-msg success';

                            formMsg.textContent = result.message;

                        }

                        form.reset();

                    } else {

                        if (formMsg) {

                            formMsg.className = 'form-msg error';

                            formMsg.textContent =
                                result.message ||
                                "Une erreur s'est produite. Merci de réessayer.";

                        }

                    }

                })

                .catch(function () {

                    if (formMsg) {

                        formMsg.className = 'form-msg error';

                        formMsg.textContent =
                            "Une erreur s'est produite. Merci de réessayer.";

                    }

                })

                .finally(function () {

                    if (submitBtn) {

                        submitBtn.disabled = false;

                        submitBtn.textContent = 'Envoyer le message';

                    }

                });

        });

    }

});
