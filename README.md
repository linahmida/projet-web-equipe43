# Projet web – Equipe 43

## Thème

BanqueDuTemps : une banque du temps pour les étudiants de l'ESEN Manouba. On échange des heures de cours au lieu d'argent : 1 heure donnée = 1 heure reçue.

## Lien du site en ligne

À COMPLÉTER : https://linahmida.github.io/projet-web-equipe43/

## Membres de l'équipe

| Nom et prénom | Rôle |
|---|---|
| Ahlem Abouelfarah | Accueil + Connexion (HTML, CSS et JavaScript) |
| Lina Hmida | Inscription + Tuteurs (HTML, CSS et JavaScript) |
| Aicha Ouhibi | Contact + Séances (HTML, CSS et JavaScript) |
| Wiem Ayari | Proposer une séance + Mon compte (HTML, CSS et JavaScript) |

## Répartition des tâches

- Ahlem : page d'accueil (`index.html`) et formulaire de connexion (`connexion.html`), fonctions direBonjour, animerCompteur, retournerPiece, emailValide, verifierConnexion
- Lina : formulaire d'inscription (`connexion.html`) et page Tuteurs (`tuteurs.html`), fonctions afficherHeures, compterMatieres, verifierSecurite, validerFormulaireInscription, note des tuteurs
- Aicha : page Séances (`seances.html`) et formulaire de contact (`index.html`), fonctions filtrerSeances, reserver, marquerCompletes, validerFormulaire, afficherDansTableau, supprimerLigne
- Wiem : formulaire « Proposer une séance » (`seances.html`) et page Mon compte (`compte.html`), fonctions proposerSeance, donner, recevoir
- Toute l'équipe : en-tête, menu, pied de page et fonction afficherDate

## Fonctionnalités JavaScript

- Vérification du formulaire de contact : verifierNom, verifierEmail, verifierTelephone, verifierDate, verifierGenre, verifierInterets, verifierHeures, verifierMessage
- Tableau des messages : validerFormulaire, afficherDansTableau, viderFormulaire, supprimerLigne
- Connexion : emailValide, defautMotDePasse, verifierConnexion
- Inscription : validerFormulaireInscription et ses fonctions de vérification, compterMatieres
- Accueil : direBonjour (message selon l'heure), animerCompteur, retournerPiece
- Tuteurs : donner une note à un tuteur
- Séances : filtrerSeances, reserver, marquerCompletes, proposerSeance
- Mon compte : donner, recevoir (mise à jour du solde)
- Toutes les pages : afficherDate

## Bonus réalisés

- Compteur d'heures animé sur l'accueil
- Pièce qui tourne en 3D (@keyframes et rotateY), avec arrêt au clic
- Effet « lance-pierre » sur le mot de passe trop faible (SVG et @keyframes)


Projet web de l'équipe 43 : Banque du temps 
