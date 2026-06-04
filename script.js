// Aspetta che tutto il contenuto HTML della pagina sia stato caricato
document.addEventListener("DOMContentLoaded", () => {

  /* ================= DARK MODE ================= */

  // Seleziona il bottone con id "darkModeToggle"
  const btn = document.getElementById("darkModeToggle");

  // Controlla che il bottone esista nella pagina
  if(btn){

    // Aggiunge un evento al click del bottone
    btn.addEventListener("click", () => {

      // Aggiunge o rimuove la classe "dark" dal body
      // Questo serve per attivare/disattivare la modalità scura
      document.body.classList.toggle("dark");

      // Cambia l'icona del bottone in base al tema attivo

      // Se il body contiene la classe "dark"
      if(document.body.classList.contains("dark")){

        // Mostra il sole (tema scuro attivo)
        btn.textContent = "☀️";

      }else{

        // Mostra la luna (tema chiaro attivo)
        btn.textContent = "🌙";

      }

    });

  }

  /* ================= ANIMAZIONI ================= */

  // Seleziona tutti gli elementi con classe "fade-in"
  const elements = document.querySelectorAll(".fade-in");

  // Crea un observer che controlla quando gli elementi
  // entrano nella parte visibile della pagina
  const observer = new IntersectionObserver(entries => {

    // Scorre tutti gli elementi osservati
    entries.forEach(entry => {

      // Se l'elemento è visibile nello schermo
      if(entry.isIntersecting){

        // Aggiunge la classe "show"
        // utile per attivare animazioni CSS
        entry.target.classList.add("show");

      }

    });

  });

  // Fa partire l'osservazione per ogni elemento selezionato
  elements.forEach(el => observer.observe(el));

});