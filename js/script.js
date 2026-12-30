
/* ===================== Partie COMMUNE : une seule fois pour l'équipe ===================== */
function afficherDate() {
  const jours = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet",
    "août", "septembre", "octobre", "novembre", "décembre"];
  const d = new Date();
  const zone = document.getElementById("date");
  if (zone) {
    zone.textContent = "Nous sommes le " + jours[d.getDay()] + " " + d.getDate() + " " +
      mois[d.getMonth()] + " " + d.getFullYear();
  }
}
afficherDate();


/* =========================================================
   P1 — Accueil (index.html) + Connexion (connexion.html)
   ========================================================= */

// ----- Accueil -----

// Salutation différente selon l'heure
function direBonjour() {
    var heure = new Date().getHours();
    var zone = document.getElementById("salutation");
    if (heure < 12) {
        zone.innerHTML = "☀️ Bonjour !";
    } else if (heure < 18) {
        zone.innerHTML = "🌤️ Bon après-midi !";
    } else {
        zone.innerHTML = "🌙 Bonsoir !";
    }
}

var heuresAffichees = 0;
var heuresTotal = 1250;

// Compteur : ajoute 25 toutes les 20 ms jusqu'au total
function animerCompteur() {
    document.getElementById("nbHeures").innerHTML = heuresAffichees + " heures";
    if (heuresAffichees < heuresTotal) {
        heuresAffichees = heuresAffichees + 25;
        window.setTimeout(animerCompteur, 20);
    }
}

// Clic sur la pièce : l'arrête ou la relance
function retournerPiece() {
    var piece = document.getElementById("piece");
    if (piece.classList.contains("arretee")) {
        piece.classList.remove("arretee");
    } else {
        piece.classList.add("arretee");
    }
}

// ----- Connexion : vérifications -----

// Affiche un message rouge ("erreur") ou vert ("succes")
function afficherMessage(idZone, texte, type) {
    var zone = document.getElementById(idZone);
    zone.innerHTML = texte;
    zone.className = "message " + type;
}

// Il faut un @, puis un point après, et rien ne doit manquer autour
function emailValide(email) {
    var arobase = email.indexOf("@");
    var point = email.lastIndexOf(".");
    if (arobase < 1) {
        return false;
    }
    if (point < arobase + 2) {
        return false;
    }
    if (point == email.length - 1) {
        return false;
    }
    return true;
}

var motsCourants = new Array("123456", "1234567", "12345678", "123456789", "azerty", "password", "motdepasse");

// Renvoie le défaut du mot de passe, ou "" s'il est bon
function defautMotDePasse(mdp) {
    if (mdp.length < 6) {
        return "Trop court : 6 caractères minimum.";
    }
    if (motsCourants.indexOf(mdp.toLowerCase()) != -1) {
        return "Trop courant : tout le monde l'utilise !";
    }
    return "";
}

// Appelée à l'envoi du formulaire de connexion
function verifierConnexion(event) {
    event.preventDefault();     // bloque l'envoi
    var champEmail = document.getElementById("email");
    var champMdp = document.getElementById("motdepasse");
    var mdp = champMdp.value;

    if (ejectionEnCours) {
        return;
    }
    if (!emailValide(champEmail.value)) {
        afficherMessage("msgConnexion", "❌ Adresse e-mail invalide (ex : exemple@esen.tn).", "erreur");
        champEmail.focus();
        return;
    }
    var defaut = defautMotDePasse(mdp);
    if (defaut != "") {
        afficherMessage("msgConnexion", "❌ Mot de passe éjecté ! " + defaut, "erreur");
        ejecterMotDePasse(mdp.length);
        champMdp.focus();
        return;
    }

    afficherMessage("msgConnexion", "✅ Connexion réussie ! Redirection vers ton compte…", "succes");
    document.getElementById("zoneFormulaire").classList.add("reussi");
    window.setTimeout(function () {
        window.location.href = "compte.html";
    }, 1800);
}

// ----- Connexion : effet lance-pierre (bonus) -----

var creux = 0;                  // profondeur de la ligne, en pixels
var ejectionEnCours = false;

// Dessine la ligne, tirée vers le bas en son milieu
function dessinerElastique(nouveauCreux) {
    creux = nouveauCreux;
    document.getElementById("ligne").setAttribute("d", "M 0 0 Q 50 " + (creux * 2) + " 100 0");
}

// À chaque lettre : ligne rouge et courbée si faible, verte et droite si bon
function tendreElastique() {
    var mdp = document.getElementById("motdepasse").value;
    var champ = document.getElementById("champElastique");
    var conseil = document.getElementById("conseil");
    var defaut = defautMotDePasse(mdp);

    if (mdp.length == 0) {
        remettreElastique();
    } else if (defaut != "") {
        champ.className = "champ-elastique faible";
        conseil.innerHTML = defaut;
        dessinerElastique(8);
    } else {
        champ.className = "champ-elastique solide";
        conseil.innerHTML = "Bon mot de passe !";
        dessinerElastique(0);
    }
}

// Remet la ligne droite et sans couleur
function remettreElastique() {
    document.getElementById("champElastique").className = "champ-elastique";
    document.getElementById("conseil").innerHTML = "";
    dessinerElastique(0);
}

// Étape 1 : remplace le mot de passe par des points
function ejecterMotDePasse(nbLettres) {
    var zone = document.getElementById("points");
    ejectionEnCours = true;
    document.getElementById("motdepasse").value = "";
    document.getElementById("conseil").innerHTML = "";
    document.getElementById("champElastique").className = "champ-elastique faible tendu";

    zone.innerHTML = "";
    for (var i = 0; i < nbLettres && i < 25; i++) {
        var point = document.createElement("span");
        point.style.left = (12 + i * 10) + "px";
        zone.appendChild(point);
    }
    tirer();
}

// Étape 2 : la ligne descend et les points la suivent
function tirer() {
    var points = document.getElementById("points").children;
    var largeur = document.getElementById("points").offsetWidth;

    dessinerElastique(creux + 1);
    for (var i = 0; i < points.length; i++) {
        var position = points[i].offsetLeft / largeur;
        points[i].style.top = (creux * 4 * position * (1 - position)) + "px";
    }
    if (creux < 28) {
        window.setTimeout(tirer, 20);
    } else {
        lacher();
    }
}

// Étape 3 : les points s'envolent au hasard
function lacher() {
    var points = document.getElementById("points").children;
    for (var i = 0; i < points.length; i++) {
        points[i].style.setProperty("--cote", (Math.random() * 300 - 150) + "px");
        points[i].style.setProperty("--haut", (-120 - Math.random() * 160) + "px");
        points[i].className = "envole";
    }
    vibrer(0);
    window.setTimeout(function () {
        document.getElementById("points").innerHTML = "";
        ejectionEnCours = false;
        tendreElastique();
    }, 1300);
}

// Étape 4 : la ligne vibre de moins en moins
function vibrer(n) {
    if (n < 20) {
        dessinerElastique(28 * Math.cos(n) * Math.pow(0.8, n));
        window.setTimeout(function () { vibrer(n + 1); }, 25);
    } else {
        dessinerElastique(0);
    }
}

// ----- Événements de P1 (le « if » évite une erreur sur les autres pages) -----

// Seulement sur la page d'accueil
if (document.getElementById("piece")) {
    direBonjour();
    animerCompteur();
    document.getElementById("piece").addEventListener("click", retournerPiece);
}

// Seulement sur la page de connexion
if (document.getElementById("formConnexion")) {
    document.getElementById("formConnexion").addEventListener("submit", verifierConnexion);
    document.getElementById("formConnexion").addEventListener("reset", remettreElastique);
    document.getElementById("motdepasse").addEventListener("input", tendreElastique);
}


/* =========================================================
   P1  et P2 — connexion.html :
  partie formulaire Inscription (code de P2)
  partie formulaire connexion (code de P1)
   ========================================================= */  

   //partie de formulaire inscription de (P2): 
// ----- 1. Recuperer les elements HTML -----
const formInscription = document.getElementById("formulaire");     
const curseur = document.getElementById("heures");
const valeurHeures = document.getElementById("valeurHeures");
const compteur = document.getElementById("compteur");
const messageInscription = document.getElementById("messageErreur"); 

// ----- 2. Afficher la valeur des heures -----
function afficherHeures() {
  valeurHeures.textContent = curseur.value;
}

// ----- 3. Compter les matieres cochees -----
function compterMatieres() {
  let total = 0;
  const cases = document.getElementsByName("matieres");
  for (let i = 0; i < cases.length; i++) {
    if (cases[i].checked) {
      total = total + 1;
    }
  }
  compteur.textContent = total;
  return total;
}

// ----- 4. Afficher les erreurs sous les champs -----
function afficherErreur(id, texte) {
  document.getElementById(id).textContent = texte;
}

// ----- 5. Verifier le nom et le prenom -----
function verifierNomInscription() {
  const nom = document.getElementById("nom");
  const prenom = document.getElementById("prenom");
  let ok = true;
  const expression = /^[A-Za-zÀ-ÿ\s'-]+$/;

  if (nom.value.trim().length < 3 || !expression.test(nom.value.trim())) {
    afficherErreur("erreurNom", "Le nom doit contenir au moins 3 lettres.");
    nom.className = "invalide";
    ok = false;
  } else {
    afficherErreur("erreurNom", "");
    nom.className = "valide";
  }

  if (prenom.value.trim().length < 3 || !expression.test(prenom.value.trim())) {
    afficherErreur("erreurPrenom", "Le prénom doit contenir au moins 3 lettres.");
    prenom.className = "invalide";
    ok = false;
  } else {
    afficherErreur("erreurPrenom", "");
    prenom.className = "valide";
  }
  return ok;
}

// ----- 6. Verifier l'adresse e-mail -----
function verifierEmailInscription() {
  const email = document.getElementById("emailInscription");   
  const positionArobase = email.value.indexOf("@");
  const positionPoint = email.value.lastIndexOf(".");
  
  if (positionArobase < 1 || positionPoint < positionArobase + 2 || positionPoint === email.value.length - 1) {
    afficherErreur("erreurEmail", "Entre une adresse e-mail valide.");
    email.className = "invalide";
    return false;
  }
  afficherErreur("erreurEmail", "");
  email.className = "valide";
  return true;
}

// ----- 7. Verifier le telephone -----
function verifierTelephoneInscription() {
  const tel = document.getElementById("tel");
  const expression = /^[0-9]{8}$/;
  if (!expression.test(tel.value)) {
    afficherErreur("erreurTelephone", "Le téléphone doit contenir exactement 8 chiffres.");
    tel.className = "invalide";
    return false;
  }
  afficherErreur("erreurTelephone", "");
  tel.className = "valide";
  return true;
}

// ----- 8. Verifier la date de naissance -----
function verifierDateInscription() {
  const naissance = document.getElementById("naissance");
  const dateActuelle = new Date();
  const dateSaisie = new Date(naissance.value + "T00:00:00");
  if (naissance.value === "" || dateSaisie > dateActuelle) {
    afficherErreur("erreurDate", "Entre une date valide qui n'est pas dans le futur.");
    naissance.className = "invalide";
    return false;
  }
  afficherErreur("erreurDate", "");
  naissance.className = "valide";
  return true;
}

// ----- 9. Verifier le genre -----
function verifierGenreInscription() {
  const genres = document.getElementsByName("genre");
  let trouve = false;
  for (let i = 0; i < genres.length; i++) {
    if (genres[i].checked) {
      trouve = true;
    }
  }
  if (trouve === false) {
    afficherErreur("erreurGenre", "Choisis ton genre.");
    return false;
  }
  afficherErreur("erreurGenre", "");
  return true;
}

// ----- 10. Verifier les matieres cochees -----
function verifierInteretsInscription() {
  const cases = document.getElementsByName("matieres");
  let trouve = false;
  for (let i = 0; i < cases.length; i++) {
    if (cases[i].checked) {
      trouve = true;
    }
  }
  const objectif = document.getElementsByName("objectif");
  let choixObjectif = "";
  for (let i = 0; i < objectif.length; i++) {
    if (objectif[i].checked) {
      choixObjectif = objectif[i].value;
    }
  }
  if ((choixObjectif === "donner" || choixObjectif === "deux") && trouve === false) {
    afficherErreur("erreurInterets", "Coche au moins une matière que tu peux enseigner.");
    return false;
  }
  afficherErreur("erreurInterets", "");
  return true;
}

// ----- 11. Verifier le message -----
function verifierMessageInscription() {
  const texte = document.getElementById("message");
  const longueur = texte.value.trim().length;
  if (longueur < 10 || longueur > 300) {
    afficherErreur("erreurMessage", "Le message doit contenir entre 10 et 300 caractères.");
    texte.className = "invalide";
    return false;
  }
  afficherErreur("erreurMessage", "");
  texte.className = "valide";
  return true;
}

// ----- 12. Verifier la securite -----
function verifierSecurite() {
  const mdp = document.getElementById("mdp");
  const mdp2 = document.getElementById("mdp2");
  const engagement = document.getElementById("engagement");
  let ok = true;

  if (mdp.value.length < 6) {
    afficherErreur("erreurMdp", "Le mot de passe doit contenir au moins 6 caractères.");
    mdp.className = "invalide";
    ok = false;
  } else {
    afficherErreur("erreurMdp", "");
    mdp.className = "valide";
  }

  if (mdp.value !== mdp2.value || mdp2.value === "") {
    afficherErreur("erreurMdp2", "Les deux mots de passe doivent être identiques.");
    mdp2.className = "invalide";
    ok = false;
  } else {
    afficherErreur("erreurMdp2", "");
    mdp2.className = "valide";
  }

  if (engagement.checked === false) {
    afficherErreur("erreurEngagement", "Tu dois accepter cet engagement.");
    ok = false;
  } else {
    afficherErreur("erreurEngagement", "");
  }
  return ok;
}


function effacerErreurs() {
  const erreurs = formInscription.getElementsByClassName("erreur");  
  for (let i = 0; i < erreurs.length; i++) {
    erreurs[i].textContent = "";
  }
  const champs = [
    "nom", "prenom", "emailInscription", "tel",
    "naissance", "message", "mdp", "mdp2"
  ];
  for (let i = 0; i < champs.length; i++) {
    document.getElementById(champs[i]).className = "";
  }
  afficherHeures();
  compterMatieres();
}


function validerFormulaireInscription(event) {
  event.preventDefault();
  const ok = verifierNomInscription() &
    verifierEmailInscription() &
    verifierTelephoneInscription() &
    verifierDateInscription() &
    verifierGenreInscription() &
    verifierInteretsInscription() &
    verifierMessageInscription() &
    verifierSecurite();

  if (ok) {
    formInscription.reset();
    // CORRIGÉ : le bouton reset efface les erreurs « plus tard » (setTimeout) :
    // on écrit donc le message de bienvenue juste après, sinon il était effacé aussitôt
    setTimeout(function () {
      messageInscription.textContent = "Bienvenue ! Ton compte est créé avec 2 heures offertes.";
      messageInscription.className = "succes";
    }, 0);
  } else {
    messageInscription.textContent = "Vérifie les informations indiquées en rouge.";
    messageInscription.className = "rouge";
  }
}

// ----- 15. Evenements -----
// CORRIGÉ : le « if » évite une erreur sur les 4 autres pages, où il n'y a pas d'inscription
if (formInscription) {
  curseur.addEventListener("input", afficherHeures);

  const casesMatieres = document.getElementsByName("matieres");
  for (let i = 0; i < casesMatieres.length; i++) {
    casesMatieres[i].addEventListener("change", compterMatieres);
  }

  formInscription.addEventListener("submit", validerFormulaireInscription);

  // ----- 16. Bouton recommencer -----
  formInscription.addEventListener("reset", function () {
    setTimeout(function () {
      effacerErreurs();
      messageInscription.textContent = "";
    }, 0);
  });
}


/* =========================================================
   P2 — tuteurs.html (code de P2)
   ========================================================= */

   // On récupère tous les boutons Noter
const boutons = document.querySelectorAll("#tuteurs .carte button");
// On parcourt les boutons
boutons.forEach(function (bouton) {
  // On détecte le clic
  bouton.addEventListener("click", function () {
    // On récupère la carte du tuteur
    const carte = bouton.closest(".carte");
    // On récupère la liste de notes
    const liste = carte.querySelector("select");
    // On récupère la note choisie
    const note = Number(liste.value);
    // On récupère le paragraphe de la note
    const paragrapheNote = carte.querySelector(".note");
    // On récupère la barre de progression
     const barre = carte.querySelector("progress");
    // On change la note affichée
    paragrapheNote.textContent = "Note : " + note + "/5";
    // On change la jauge
    barre.value = note;
    // On affiche un message
    alert("Votre note a été enregistrée !");
  });
});


/* ===================== Partie Contact (P3) — index.html ===================== */

// Affiche l'erreur et colore le champ. texte vide = champ correct.
// Retourne true si le champ est correct, sinon false.
function resultat(idChamp, idErreur, texte) {
  document.getElementById(idErreur).textContent = texte;
  if (idChamp !== "") {
    const champ = document.getElementById(idChamp);
    champ.className = texte === "" ? "valide" : "invalide";
  }
  return texte === "";
}

// Lit la valeur d'un champ, sans les espaces du début et de la fin
function lire(id) {
  return document.getElementById(id).value.trim();
}

// Nom et prénom : au moins 3 caractères, lettres (et espaces) seulement
function verifierNom() {
  const modele = /^[A-Za-zÀ-ÿ ]{3,}$/;
  const texte = "3 lettres au minimum, sans chiffres";
  // Un seul & : les deux champs sont toujours vérifiés
  return Boolean(
    resultat("nom", "erreurNom", modele.test(lire("nom")) ? "" : texte) &
    resultat("prenom", "erreurPrenom", modele.test(lire("prenom")) ? "" : texte)
  );
}

// E-mail : un @ (pas au début), puis un point après le @
function verifierEmail() {
  const email = lire("email");
  const arobase = email.indexOf("@");
  const point = email.lastIndexOf(".");
  const correct = arobase > 0 && point > arobase + 1 && point < email.length - 1;
  return resultat("email", "erreurEmail", correct ? "" : "Exemple : nom@site.com");
}

// Téléphone : exactement 8 chiffres
function verifierTelephone() {
  const correct = /^[0-9]{8}$/.test(lire("telephone"));
  return resultat("telephone", "erreurTelephone", correct ? "" : "Il faut 8 chiffres");
}

// Date : remplie et pas dans le futur
function verifierDate() {
  const valeur = lire("naissance");
  const correct = valeur !== "" && new Date(valeur) <= new Date();
  return resultat("naissance", "erreurDate", correct ? "" : "Date vide ou dans le futur");
}

// Retourne les valeurs cochées d'un groupe (radio ou checkbox)
function valeursCochees(nom) {
  const choix = document.getElementsByName(nom);
  let liste = "";
  for (let i = 0; i < choix.length; i++) {
    if (choix[i].checked) {
      liste += choix[i].value + " ";
    }
  }
  return liste.trim();
}

function verifierGenre() {
  return resultat("", "erreurGenre", valeursCochees("genre") !== "" ? "" : "Choisis un genre");
}

function verifierInterets() {
  return resultat("", "erreurInterets", valeursCochees("interets") !== "" ? "" : "Coche au moins une case");
}

// Heures : un nombre entre 1 et 20
function verifierHeures() {
  const heures = Number(lire("heures"));
  const correct = heures >= 1 && heures <= 20;
  return resultat("heures", "erreurHeures", correct ? "" : "Entre 1 et 20");
}

// Message : entre 10 et 300 caractères
function verifierMessage() {
  const longueur = lire("message").length;
  const correct = longueur >= 10 && longueur <= 300;
  return resultat("message", "erreurMessage", correct ? "" : "Entre 10 et 300 caractères");
}

// Met à jour le compteur pendant la saisie
function compterCaracteres() {
  // CORRIGÉ : "compteur" -> "compteurMessage" (l'accueil a déjà un id="compteur")
  document.getElementById("compteurMessage").textContent = document.getElementById("message").value.length;
}

// Ajoute une ligne au tableau, une cellule par champ
function afficherDansTableau() {
  const ligne = document.getElementById("tableResultats").insertRow(-1);
  const valeurs = [
    lire("nom"), lire("prenom"), lire("email"), lire("telephone"), lire("naissance"),
    valeursCochees("genre"), valeursCochees("interets"), lire("heures"),
    lire("sujet"), lire("message")
  ];
  for (let i = 0; i < valeurs.length; i++) {
    // textContent : le texte saisi n'est jamais lu comme du HTML
    ligne.insertCell(i).textContent = valeurs[i];
  }
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Supprimer";
  bouton.addEventListener("click", supprimerLigne);
  ligne.insertCell(valeurs.length).appendChild(bouton);
}

// bouton -> parent = cellule (td) -> parent = ligne (tr)
function supprimerLigne(event) {
  event.target.parentNode.parentNode.remove();
}

// Vide le formulaire, les couleurs et le compteur
function viderFormulaire() {
  document.getElementById("formContact").reset();
  const champs = ["nom", "prenom", "email", "telephone", "naissance", "heures", "message"];
  for (let i = 0; i < champs.length; i++) {
    document.getElementById(champs[i]).className = "";
  }
  compterCaracteres();
}

function validerFormulaire(event) {
  event.preventDefault(); // la page ne se recharge pas
  // & (et non &&) : toutes les erreurs s'affichent en même temps
  document.getElementById("confirmation").textContent = "";
  const ok = verifierNom() & verifierEmail() & verifierTelephone() & verifierDate() &
    verifierGenre() & verifierInterets() & verifierHeures() & verifierMessage();
  if (ok) {
    afficherDansTableau();
    envoyerMessage(); // avant de vider, pour lire le sujet
    viderFormulaire();
  }
}

// Message de confirmation selon le sujet choisi
function envoyerMessage() {
  let texte;
  switch (lire("sujet")) {
    case "Question":
      texte = "Merci ! Nous répondrons à ta question.";
      break;
    case "Problème":
      texte = "Merci ! Nous allons examiner ton problème.";
      break;
    case "Idée":
      texte = "Merci pour ton idée !";
      break;
    default:
      texte = "Message envoyé.";
  }
  document.getElementById("confirmation").textContent = texte;
}

// Événements. Le "if" évite une erreur sur les pages sans ce formulaire.
const formulaire = document.getElementById("formContact");
if (formulaire) {
  formulaire.addEventListener("submit", validerFormulaire);
  document.getElementById("message").addEventListener("input", compterCaracteres);
}


/* ===================== Partie Séances (P3) — seances.html ===================== */
const nombreSeances = 6;
let soldeEtudiant = 3;

// Affiche ou cache chaque carte selon la recherche et la matière
function filtrerSeances() {
  const mot = document.getElementById("recherche").value.toLowerCase();
  const matiere = document.getElementById("matiere").value;
  for (let i = 1; i <= nombreSeances; i++) {
    const carte = document.getElementById("carte" + i);
    const bonMot = carte.textContent.toLowerCase().indexOf(mot) !== -1;
    const bonneMatiere = matiere === "toutes" || carte.className.indexOf(matiere) !== -1;
    carte.style.display = bonMot && bonneMatiere ? "" : "none";
  }
}

// Si toutes les places sont prises : carte grisée et bouton désactivé
function marquerCompletes() {
  for (let i = 1; i <= nombreSeances; i++) {
    const places = document.getElementById("places" + i);
    // CORRIGÉ : on n'ajoute "complet" qu'une seule fois (la fonction est rappelée après chaque réservation)
    if (places.value >= places.max && !document.getElementById("carte" + i).classList.contains("complet")) {
      document.getElementById("carte" + i).className += " complet";
      document.getElementById("bouton" + i).disabled = true;
    }
  }
}

// Réservation en 2 clics
function reserver(event) {
  const bouton = event.target;
  const prix = Number(bouton.value);
  const info = document.getElementById("info");
  const numero = bouton.id.replace("bouton", ""); // "bouton1" -> "1"

  if (soldeEtudiant < prix) {
    info.textContent = "Solde insuffisant : donne une séance pour gagner des heures.";
  } else if (bouton.textContent !== "Confirmer ?") {
    bouton.textContent = "Confirmer ?";   // 1er clic
  } else {                                // 2e clic
    soldeEtudiant -= prix;
    document.getElementById("solde").textContent = soldeEtudiant;
    const places = document.getElementById("places" + numero);
    places.value += 1;
    document.getElementById("texte" + numero).textContent = places.value + "/" + places.max;
    bouton.textContent = "Réservé";
    bouton.disabled = true;
    info.textContent = "";
    marquerCompletes();   // CORRIGÉ : la séance devient « complet » si c'était la dernière place
  }
}

// Seulement sur la page des séances
if (document.getElementById("recherche")) {
  document.getElementById("recherche").addEventListener("input", filtrerSeances);
  document.getElementById("matiere").addEventListener("change", filtrerSeances);
  for (let i = 1; i <= nombreSeances; i++) {
    document.getElementById("bouton" + i).addEventListener("click", reserver);
  }
  marquerCompletes();
}


/* =====================================================
   Partie Proposer une séance (P4) : page seances.html
   ===================================================== */
// CORRIGÉ : la date du footer est déjà affichée par la partie commune (code de date en double supprimé)

let btnPublier = document.getElementById("btnPublier");
if (btnPublier) {
  btnPublier.addEventListener("click", proposerSeance);
}

// Clic sur « Publier la séance » : lire le formulaire et afficher la séance
function proposerSeance() {
  // 1. Lire les cases du formulaire
    let matiere = document.getElementById("matiereSeance").value;
    let sujet = document.getElementById("sujet").value;
    let date = document.getElementById("dateSeance").value;
    let heure = document.getElementById("heure").value;
    let duree = document.getElementById("duree").value;
    let places = document.getElementById("places").value;
    let salle = document.getElementById("salle").value;

    // 2. Lire le bouton radio coché (en présentiel ou en ligne)
    let choix = document.getElementsByName("lieu");
    let lieu = "";
    for (let i = 0; i < choix.length; i++) {
        if (choix[i].checked) {
            lieu = choix[i].value;
        }
    }

    // 3. Vérifier la matière et la date (NOUVEAU)
    if (matiere == "" || date == "") {
        document.getElementById("mesSeances").innerHTML = "Choisis une matière et une date !";
        return;
    }

    // 4. Vérifier que le sujet n'est pas vide
    if (sujet == "") {
        document.getElementById("mesSeances").innerHTML = "Écris un sujet avant de publier !";
        return;
    }

    // 5. En ligne : pas de salle. En présentiel : salle obligatoire
    let ou;
    if (lieu == "enligne") {
        ou = "en ligne";
    } else if (salle == "") {
        document.getElementById("mesSeances").innerHTML = "Choisis une salle pour une séance en présentiel !";
        return;
    } else {
        ou = "en présentiel, salle " + salle;
    }

    // 6. Afficher la séance sous « Mes séances proposées »
    document.getElementById("mesSeances").innerHTML =
        "Séance proposée : " + matiere + " — " + sujet +
        ", le " + date + " à " + heure +
        ", durée " + duree + " h, " + places + " places, " + ou + ".";
}


/* =====================================================
   Partie Mon compte (P4) : page compte.html
   ===================================================== */
let solde = 3;

// On relie les 2 boutons à leurs fonctions (pas de onclick dans le HTML)
let btnDonner = document.getElementById("btnDonner");
let btnRecevoir = document.getElementById("btnRecevoir");
if (btnDonner) {
  btnDonner.addEventListener("click", donner);
}
if (btnRecevoir) {
  btnRecevoir.addEventListener("click", recevoir);
}

// Clic sur « J'ai donné 1 h » : +1 h (maximum 20)
function donner() {
  if (solde < 20) {
    solde = solde + 1;
    document.getElementById("solde").innerHTML = solde + " h";
    document.getElementById("soldeResume").innerHTML = solde + " h";   // CORRIGÉ : le résumé en haut suit aussi
    document.getElementById("jaugeSolde").value = solde;
  }
}

// Clic sur « J'ai reçu 1 h » : -1 h (minimum 0)
function recevoir() {
  if (solde > 0) {
    solde = solde - 1;
    document.getElementById("solde").innerHTML = solde + " h";
    document.getElementById("soldeResume").innerHTML = solde + " h";   // CORRIGÉ
    document.getElementById("jaugeSolde").value = solde;
  }
}
