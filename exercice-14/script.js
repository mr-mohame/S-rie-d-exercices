const Choix = document.querySelectorAll(".choix");
const apercu = document.querySelector("#apercu");
const info = document.querySelector("#info")
// console.log(Choix.dataset);


Choix.forEach((cho) => {
    console.log(cho.dataset);
    console.log(cho.dataset.prixUnitaire);
    cho.addEventListener("click", function () {
        const nom = cho.dataset.nom;
        const color = cho.dataset.couleur;

        apercu.classList.remove("bg-red-500", "bg-green-500", "bg-blue-500", "bg-yellow-500", "bg-purple-500", "bg-orange-500")

        apercu.classList.add(color)

        info.textContent = `couleur choisie : ${nom}`;
    })
})

