// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====



/*const analyse = document.querySelector(".analyse");
if(analyse){
    let compteur = 0;
    analyse.querySelectorAll("li").forEach(function(ligne){
        const mots = ligne.textContent.trim().split(/\s+/); 
        ligne.textContent = "";   
        mots.forEach(function(mot, index){
            const span = document.createElement("span");
            span.className = "mot";
            span.textContent = mot;
            span.style.setProperty("--i", compteur);  
            ligne.append(span);
            if (index < mots.length - 1) {
                ligne.append(" ");
            }
            compteur++;
        });
    });
    const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
    if (entree.isIntersecting) {
        analyse.classList.add("visible");
        observateur.unobserve(analyse);
    }
    });
    },{threshold:0.3});
    observateur.observe(analyse);
}
*/

    const boutonPhotos = document.querySelector("#photos");
    if(boutonPhotos){
        const images = boutonPhotos.querySelectorAll("img");
        let numero = 0;
        images[numero].classList.add("active");
        boutonPhotos.addEventListener("click", function(){
            images[numero].classList.remove("active");
            numero = (numero+1) %images.length;
            images[numero].classList.add("active");
        });
    }

    for(let i=1; i<=4; i++){
        const question = document.querySelector("#quest" +i);
        const answers = document.querySelector(".reponse" +i); 
        if(question && answers){
            question.setAttribute("aria-expanded", "false");

            question.addEventListener("click", function(){
                const ouvert = answers.classList.toggle("visible");
                question.setAttribute("aria-expanded", ouvert);
            });
        }
    }








// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====



/*const formulaire = document.querySelector("form");
const message = document.getElementById("message_confirmation");
const champs = formulaire.querySelectorAll("input , select");

formulaire.addEventListener("submit", function(evenement){
    evenement.preventDefault();

    let tout_rempli = true;
    champs.forEach(function(champ){
        if(champ.value.trim() == ""){
            tout_rempli = false;
        }
    });

    if (tout_rempli == false){
        message.textContent = "LE FORMULAIRE EST INCOMPLET, merci de bien vouloir remplir tous les champs."
        message.className = "erreur";
    }
    else{
        message.textContent = "NOUS AVONS BIEN RECEPRIONNER VOTRE DEMANDE, nous vous répondrons très vite."
        message.className = "succes";
        formulaire.reset();
    }
});*/


