
(function() {

    const root = document.documentElement;

    function changerMode() {

        let theme = root.getAttribute("data-theme");

        if(theme == "dark") {
            theme = "light";
        }
        else {
            theme = "dark";
        }

        root.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);

        changerTexte();

    }

    function changerTexte() {

        let boutons = document.querySelectorAll("[data-theme-toggler]");
        let theme = root.getAttribute("data-theme");

        boutons.forEach(function(bouton) {

            if(theme == "dark") {
                bouton.textContent = "☀️ Mode clair";
            }
            else {
                bouton.textContent = "🌙 Mode sombre";
            }

        });

    }

    function init() {

        let choix = localStorage.getItem("theme");

        if(choix == "dark" || choix == "light") {
            root.setAttribute("data-theme", choix);
        }
        else {
            root.setAttribute("data-theme", "dark");
        }

    }

    init();

    document.addEventListener("DOMContentLoaded", function() {

        let boutons = document.querySelectorAll("[data-theme-toggler]");

        boutons.forEach(function(bouton) {
            bouton.addEventListener("click", changerMode);
        });

        changerTexte();

    });

})();
