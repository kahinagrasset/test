// Déclaration du tableau vide
let collectionDeJeux = [];

// Fonction d'affichage du menu
function afficherMenu() {
    return prompt(
        "Que souhaitez-vous faire ?\n" +
        "1. Ajouter un jeu\n" +
        "2. Supprimer un jeu\n" +
        "3. Afficher la collection\n" +
        "4. Chercher un jeu\n" +
        "5. Quitter"
    );
}

// Fonction d'ajout d'un nouveau jeu
function ajouterJeu() {
    let jeu = prompt("Entrez le nom du jeu à ajouter :");
    if (collectionDeJeux.includes(jeu)) {
        alert("Le jeu est déjà dans la collection !");
    } else {
        collectionDeJeux.push(jeu);
        alert(`Le jeu "${jeu}" a été ajouté à la collection.`);
    }
}

// Fonction de suppression d'un jeu
function supprimerJeu() {
    if (collectionDeJeux.length === 0) {
        alert("La collection est vide.");
        return;
    }
    let jeu = prompt("Entrez le nom du jeu à supprimer :");
    let index = collectionDeJeux.indexOf(jeu);
    if (index !== -1) {
        collectionDeJeux.splice(index, 1);
        alert(`Le jeu "${jeu}" a été supprimé.`);
    } else {
        alert("Le jeu n'a pas été trouvé dans la collection.");
    }
}

// Fonction d'affichage de la collection de jeux vidéo
function afficherCollection() {
    if (collectionDeJeux.length === 0) {
        alert("Votre collection est vide.");
    } else {
        alert("Votre collection de jeux :\n" + collectionDeJeux.join(", "));
    }
}

// Fonction de recherche
function chercherJeu() {
    let jeu = prompt("Entrez le nom du jeu à rechercher :");
    if (collectionDeJeux.includes(jeu)) {
        alert(`Le jeu "${jeu}" est dans votre collection.`);
    } else {
        alert(`Le jeu "${jeu}" n'a pas été trouvé.`);
    }
}

// Fonction du programme princiapl (Appels de fonctions)
function gestionCollection() {
    let quitter = false;
    while (!quitter) {
        let choix = afficherMenu();
        switch (choix) {
            case "1":
                ajouterJeu();
                break;
            case "2":
                supprimerJeu();
                break;
            case "3":
                afficherCollection();
                break;
            case "4":
                chercherJeu();
                break;
            case "5":
                quitter = confirm("Voulez-vous vraiment quitter ?");
                break;
            default:
                alert("Option non valide. Veuillez réessayer.");
        }
    }
}

gestionCollection();
