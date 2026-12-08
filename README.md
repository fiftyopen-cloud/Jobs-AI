# JOBS AI

> Cahier des charges — ADW, Atelier 4
> Auteur : Raphaël Bruggeman · Date : [jj/mm/aaaa]

---

## 1. Contexte

Dispositif de recherche d'annonces automatique a disposition des allocataires sociaux dans le cadre de leurs recherches active d'emploi. 
Peux être suivi par un Agent de control (assistante social ou autre).

Ceci dans le but d'avoir un suivi plus souple des allocataires sociaux et de
rendre le ciblage plus cohérent avec le parcours du candidat.


## 2. Utilisateurs et rôles

Rôle
Ce qu'il peut faire 
-----------------------------
Visiteur (non connecter)
 - Création d'une compte.
 - Renouveler le mot de passe en cas d'oubli.
 - Choisir un abonnement.
 
Membre connecté
- Création de un ensemble de critères de recherches.
    - Type de candidature (spontanée, candidature).
    - Dépot d'annonces ou (interime, site d'annonces, commerces, etc...).
    - Type de contrat (CDI, CDD, Plein temps, Mi temps, 3/5 temps, ART60, ART61, etc...). 
    - Rayon de recherche (en temps, en metre).
    - Les formes juridique (ASBL, SRL, SA, etc..).
    - Ajoute de pieces jointes.
- Modifier les critères des packets.
- Ecarter une critère du packet.
- Visualiser les packets de critères.  

- Parcourir le résultat de recherche.
- Visuel sur les statiqtiques. 
    - Nombre de candidatures trouvées.
    - Pourçentage de correspondance avec critère.
    - Nombre de candidature envoyer. 
- Introduire le CV et la lettre de motivation type.
- Demander révision du CV et de la lettre de motivation.  

Admin 
- Agir sur les options des critères de recherche.

Agent de control
- Devenir le gestionnaire du membre.
- Ajouter des critères de recherche.
- Editer les critères introduits par le membre.
- Définir les critères en lecture seul.

## 3. User stories
En tant que Utilisateur
    - je veux pouvoir créer un compte pour acceder aux outils de recherches.
    - je veux pouvoir me connecter pour postuler avec mes agents IA.
    - je veux pouvoir me déconnecté pour quitter la plateform.
    - je veux pouvoir avoir un aperçu de ma recherche d'emploi. 

En tant que Membre
    - je veux pouvoir créer des ensembles de critères pour cible une recherche.
    - je veux avoir une vue global sur les résultats des recherches.
    - je veux savoir modifier ses critères afin d'ajuster la recherche.
    - je veux pouvoir postuler aux annonces non recommander. 

En tant que Agent de controle
    - je veux pouvoir bloquer les critères d'un allocatère social.
    - je veux pouvoir ajouter des ensembles verrouillé de critères.
    - je veux pouvoir avoir une récapitulatif de la recherche d'emploi.
  
En tant que Admin
    - je veux pouvoir agir sur les critères de recherche.

## 4. Entités et relations

<!-- 3 à 5 entités, avec leurs champs principaux. Au moins une relation. -->

### [Entité 1] (ex. : User)
| Champ | Type | Remarque |
|---|---|---|
| id | Int | clé primaire |
| ... | ... | ... |

### [Entité 2]
| Champ | Type | Remarque |
|---|---|---|
| id | Int | clé primaire |
| ... | ... | ... |

### [Entité 3]
| Champ | Type | Remarque |
|---|---|---|
| id | Int | clé primaire |
| ... | ... | ... |

### Relations

- Un(e) [Entité A] possède plusieurs [Entité B] (1-N)
- ...

## 5. Pages de la SPA

| Page | Accès | Contenu |
|---|---|---|
| Accueil | Tous | ... |
| Connexion / Inscription | Visiteur | ... |
| ... | ... | ... |

## 6. MVP et bonus

**MVP (obligatoire)**
- [ ] ...
- [ ] ...
