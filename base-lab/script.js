/* BASE / LAB - navigazione dei contenuti e preferenze di tema. */
(function () {
    const cTemaSistema = window.matchMedia("(prefers-color-scheme: dark)");
    const selettoreTema = document.getElementById("lab-tema");
    const pulsanti = document.querySelectorAll(".lab-tabs button");
    const laboratorio = document.querySelectorAll("[data-lab-sezione='laboratorio']");
    const teoria = document.querySelectorAll("[data-lab-sezione='teoria']");
    const esercizio = document.querySelectorAll("[data-lab-sezione='esercizio']");
    let preferenza = "sistema";
    try { preferenza = localStorage.getItem("base-lab-tema") || "sistema"; } catch (errore) {}
    if (!["sistema","chiaro","scuro"].includes(preferenza)) preferenza = "sistema";
    function aggiornaTema() {
        document.documentElement.dataset.tema = preferenza === "sistema" ? (cTemaSistema.matches ? "scuro" : "chiaro") : preferenza;
        selettoreTema.value = preferenza;
    }
    function mostraSezione(nome) {
        [laboratorio, teoria, esercizio].forEach(function (elementi) {
            elementi.forEach(function (elemento) {
                elemento.classList.toggle("lab-oculto", elemento.dataset.labSezione !== nome);
            });
        });
        pulsanti.forEach(function (pulsante) {
            pulsante.setAttribute("aria-pressed", String(pulsante.dataset.sezione === nome));
        });
    }
    selettoreTema.addEventListener("change", function () {
        preferenza = this.value;
        try { localStorage.setItem("base-lab-tema", preferenza); } catch (errore) {}
        aggiornaTema();
    });
    cTemaSistema.addEventListener("change", aggiornaTema);
    pulsanti.forEach(function (pulsante) {
        pulsante.addEventListener("click", function () { mostraSezione(this.dataset.sezione); });
    });
    aggiornaTema();
    mostraSezione("laboratorio");
})();
