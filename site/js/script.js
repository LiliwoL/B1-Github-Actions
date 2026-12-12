const options = [
  {
    sigle: "SLAM",
    titre: "Développeur d'applications",
    texte: "Concevoir et coder des sites, des API et des applications métier"
  },
  {
    sigle: "SISR",
    titre: "Administrateur systèmes et réseaux",
    texte: "Installer, sécuriser et superviser les infrastructures informatiques"
  }
];

const bouton = document.querySelector("#btn-options");
const zone = document.querySelector("#cartes");

bouton.addEventListener("click", () => {
  zone.innerHTML = options
    .map((option) => `
      <article class="carte">
        <h3>${option.sigle}</h3>
        <p><strong>${option.titre}</strong></p>
        <p>${option.texte}</p>
      </article>
    `)
    .join("");
  zone.classList.remove("masque");
  bouton.disabled = true;
});

document.querySelector("#annee").textContent = new Date().getFullYear();
