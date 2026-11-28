const produits = [
    { nom: 'Clavier', prix: 250, stock: 4 },
    { nom: 'Souris', prix: 90, stock: 0 },
    { nom: 'Écran', prix: 1400, stock: 2 },
    { nom: 'Tapis', prix: 60, stock: 12 }
];
const liste = document.querySelector("#liste")

function afficher(tableau) {
    liste.innerHTML = "";
    tableau.forEach((produit) => {
        const li = document.createElement("li");
        li.textContent = `${produit.nom} - ${produit.prix} DH`
        liste.appendChild(li);

    })
}
const tous = document.querySelector("#tous")
tous.addEventListener("click", function(){
    afficher(produits);

})
const stock = document.querySelector("#stock")
stock.addEventListener("click", function () {
    const stock = [];
    produits.forEach((pro) => {
        if (pro.stock > 0) {
            stock.push(pro)
        }
    })
    afficher(stock);
})
//Au clic sur #petitPrix, n'affiche que ceux à moins de 200 DH.
const petit_Prix = document.querySelector("#petitPrix");
petit_Prix.addEventListener("click", function(){
    //const nouveauTableau = tableau.filter(element => condition);
    const newTab = produits.filter(pPrix => pPrix.prix < 200);
    afficher(newTab);
})

const combo = document.querySelector("#combo")
combo.addEventListener("click", function(){
    const comboSt = produits.filter(combPrix => combPrix.stock > 0 && combPrix.prix < 200);
    afficher(comboSt)

    console.log("nombre d'elements:", produits.length);
    console.log("tableau total :", produits);
    

})
afficher(produits);