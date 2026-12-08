# Note IA Sprint — Uber One : Fidélisation Adaptative
**Équipe / Projet :** Cellule Rétention Uber One  
**Outil :** IA Générative (Gemini)  
**Règle d'or du brief :** Défendre le renouvellement et faire grimper l'usage (LTV) **sans brader l'abonnement ni casser la marge**.

---

## Arbre de Prompts & Itérations (Livrable 4)

### Branche 1 — Cadrage du dispositif adaptatif (Jalon 1 & 2)

#### Consigne 1.0 (Initiale) — Structuration de la méthode des 4 blocs
- **Contexte :** Je suis dans la cellule rétention d'Uber One (50 M de membres, abo à 5,99 €/mois ou 59,99 €/an, amorti dès la 2e commande). Problème : le churn est silencieux et les abonnés doutent de la rentabilité. Nous avons l'autorisation de traiter les 4 personas (Curieux one-shot, Gros mangeur, Rationnel, Trajet-only) avec une approche de fidélisation adaptative.
- **Rôle :** Tu es Head of CRM & Retention chez Uber One.
- **Tâche :** Propose une architecture de fidélisation adaptative sans baisse de prix ni empilement de promos.
- **Format :** Une liste structurée par persona (signal de décrochage → levier de rétention).
- **Résultat :** Base de réflexion posant le principe « signaux d'usage → réaction adaptée » (compteur d'amortissement, pont cross-sell trajet→Eats, privilèges VIP, défi 21 jours, pause intelligente).
- **Décision :** **ITÉRÉ** → Trop centré uniquement sur la défense à 5,99 €. Nous voulons intégrer une **double tarification (5,99 € standard vs 6,99 € sur-mesure par persona)**, un **quizz d'onboarding**, un **dashboard de rentabilité** et un **mini-jeu Memory** avec les logos de restaurants.

---

#### Consigne 1.1 (Itération) — Double tarification (5,99 € / 6,99 €) & Gamification sans casser la marge
- **Contexte :** En plus de l'offre standard à 5,99 €/mois, nous voulons créer 4 déclinaisons personnalisées à **6,99 €/mois** (+1 € d'ARPU), attribuées via un quizz pour les nouveaux clients ou recommandées via l'usage, accompagnées d'un dashboard de rentabilité, de notifications adaptatives et d'un mini-jeu Memory (logos de restos) offrant des récompenses.
- **Rôle :** Tu es Product Marketing Manager & Pricing Strategist chez Uber One.
- **Tâche :** Définis les 4 formules à 6,99 € adaptées à chaque persona et sécurise le modèle économique du jeu Memory pour éviter de tomber dans la promo qui détruit la marge.
- **Format :** Un tableau comparatif des 4 offres à 6,99 € + les règles éthiques et économiques du Memory.
- **Pistes explorées :**
  - **Piste A — Remises directes (-30 % / -50 %) en récompense du Memory :** **ÉCARTÉ** → Contradictoire avec la règle du brief (« ne pas brader ni empiler les promos ») ; grignote la marge d'Uber.
  - **Piste B — Offres co-financées par les restaurants partenaires (ex. boisson/entrée offerte dès 15 € d'achat) + boosts de confort (livraison prioritaire) limités à 1 partie/semaine :** **VALIDÉ (à affiner)** → Coût nul pour Uber, valeur perçue forte pour le client, générateur de commandes additionnelles (cross-sell/fréquence) et éthique (pas de mécanique addictive).
- **Décision :** **ITÉRÉ** → Les 4 formules à 6,99 € proposées en 1.1 manquaient d'impact et d'attractivité immédiate (« pas assez fortes pour justifier le +1 € »).

---

#### Consigne 1.2 (Itération) — Muscler la valeur perçue des 4 offres à 6,99 €
- **Contexte :** La version 1.1 des offres à 6,99 € était trop timide. Il faut que le passage de 5,99 € à 6,99 € (+1 €/mois) soit une évidence (« no-brainer ») pour chaque persona, tout en restant rentable et sans brader l'abonnement.
- **Rôle :** Tu es Product Marketing Manager senior chez Uber One.
- **Tâche :** Améliore les 4 formules à 6,99 € en intégrant des leviers concrets de l'écosystème Uber (suppression ponctuelle du minimum de commande, livraison prioritaire aux heures de pointe, bouclier majoration VTC, garantie d'amortissement en Uber Cash).
- **Format :** Un tableau détaillé par persona avec l'avantage clé, le coût réel pour Uber et l'effet sur la rétention/usage.
- **Résultat retenu :** Les 4 formules à 6,99 €/mois :
  1. **Uber One Flex** *(Le curieux one-shot)* : 1 commande/mois sans minimum d'achat à 0 € de livraison + pause en 1 clic.
  2. **Uber One Express / VIP** *(Le gros mangeur)* : Livraison prioritaire incluse aux heures de pointe (19h–21h30) + Garantie Zéro Friction (retard > 15 min = Uber Cash auto) + accès anticipé restos/créneaux Courses.
  3. **Uber One Sérénité** *(Le rationnel)* : Garantie « 100 % Amorti ou Converti » (différence créditée en Uber Cash) + double crédit sur 1 trajet clé/mois + bilan certifié dans le dashboard.
  4. **Uber One Move+** *(Le trajet-only)* : Bouclier Majoration (2 trajets/mois plafonnés) + attente chauffeur +2 min & 1 annulation sans frais/mois + passerelle « Retour à la maison » (livraison sans minimum après un trajet du soir).
- **Décision :** **VALIDÉ** (après comparaison avec la v1.3, l'équipe retient la v1.2 jugée plus riche et plus différenciante face au jury).

---

#### Consigne 1.3 (Itération) — Simplification radicale : 1 promesse forte par persona
- **Contexte :** Test d'une version ultra-condensée (1 seul avantage par persona) pour comparer lisibilité vs valeur perçue.
- **Rôle :** Tu es Head of Product chez Uber One.
- **Tâche :** Réduis chaque offre à 6,99 € à 1 promesse simple, sans sous-conditions.
- **Format :** 4 lignes ultra-courtes.
- **Décision :** **ÉCARTÉ** → Trop minimaliste ; la v1.2 offre des leviers de rétention et de cross-sell beaucoup plus solides (notamment la pause 1 clic, la garantie zéro friction et la passerelle retour à la maison).

---

### Branche 2 — Design Produit (DA Uber One), Parcours Quizz & Jeu Memory (Jalon 2 & 3)

#### Consigne 2.0 — Création du prototype interactif sous charte Uber One & Anti-Design-IA
- **Contexte :** Nous devons concevoir le parcours complet (écran avantages généraux + quizz de qualification persona + double offre 5,99 € / 6,99 € + dashboard de rentabilité avec notifications adaptatives + mini-jeu Memory avec logos de restaurants partenaires), en respectant strictement la DA Uber One (Noir `#000000`, Blanc cassé `#F6F6F6`, Or `#C59B3B`, Vert `#06C167`) et la charte des 34 signes anti-design-IA (zéro violet par défaut, zéro emoji, zéro tiret long, zéro carte de prix à 3 colonnes).
- **Rôle :** Tu es Directeur Artistique & Designer Produit Senior chez Uber One.
- **Tâche :** Produis un prototype web interactif complet (HTML/CSS/JS) permettant de tester le quizz, de comparer les 4 offres à 6,99 € face à l'offre à 5,99 €, de simuler la rentabilité dans le dashboard et de jouer au Memory.
- **Format :** Application web modulaire (`index.html`, `styles.css`, `app.js`) prête à être démontrée au jury.
- **Résultat :** Prototype fonctionnel créé dans `uber-one-sprint/` avec logos SVG sur-mesure des 6 restaurants partenaires, simulateur d'économies en direct et récompenses co-financées adaptées à chaque persona.
- **Décision :** **VALIDÉ** (conforme à la DA Uber One et audité sur les 34 règles anti-IA).

---

#### Consigne 2.1 (Itération) — Remplacement des enseignes fictives par de vraies marques phares d'Uber Eats
- **Contexte :** Lors du test visuel du Memory, les enseignes fictives (« Napoli Pizza », « Sushi Kyo ») manquaient d'impact immédiat pour une démonstration au jury.
- **Rôle :** Tu es Designer Produit chez Uber One.
- **Tâche :** Remplace les 6 cartes par des marques immédiatement parlantes (McDonald's, Burger King, KFC, Starbucks, Domino's, Sushi Shop) avec leurs codes couleurs et logos SVG reconnaissables, et aligne les récompenses ciblées sur ces enseignes.
- **Décision :** **VALIDÉ** (rendu plus concret et crédible pour la soutenance).

---

#### Consigne 2.2 (Itération) — Passage en format Application Mobile Uber Eats native
- **Contexte :** Pour une démonstration réaliste au jury, l'interface doit s'ouvrir comme une vraie application mobile Uber Eats sur téléphone, avec une bannière d'entrée Uber One menant au Quizz, aux offres 5,99 €/6,99 €, au Dashboard et au jeu Memory (grille 3×4 tactile) avec barre de navigation en bas.
- **Rôle :** Tu es Lead Product Designer Mobile chez Uber.
- **Tâche :** Transforme le prototype web en simulateur mobile (format smartphone + plein écran sur téléphone) s'ouvrant sur le feed Uber Eats.
- **Décision :** **ITÉRÉ** → La première version mobile empilait trop de cartes encadrées à bordures grises (« effet wireframe / SaaS générique »).

---

#### Consigne 2.3 (Itération) — Refonte vers le Design System natif d'Uber (Edge-to-Edge)
- **Contexte :** Le rendu précédent faisait encore trop « maquette IA » à cause des boîtes encadrées empilées et des puces textuelles.
- **Rôle :** Tu es Staff Product Designer chez Uber (Design System Base).
- **Tâche :** Supprime les cartes encadrées génériques : passe en mise en page bord à bord (hero noir plein écran, séparateurs fins 1px, bandes de section `#F3F3F3`, lignes de liste natives et contrôle segmenté iOS/Uber) pour que toutes les options tiennent au-dessus de la ligne de flottaison.
- **Décision :** **VALIDÉ** (rendu fidèle à l'app mobile Uber Eats / Uber One).

---

### Branche 3 — Deck de Soutenance 5 Slides (DA Uber / Uber Eats & DA Uber One)

#### Consigne 3.0 — Création du support de présentation interactif en 5 slides
- **Contexte :** Construction du deck de soutenance structuré en 5 slides : (1) Uber & Uber Eats avec chiffres officiels T1 2026 sous DA Uber/Eats, (2) Uber One actuel + SWOT sous DA Uber One, (3-4) Propositions (fidélisation adaptative, quizz, double tarification 5,99 €/6,99 €, dashboard et Memory co-financé), (5) Démonstration live avec l'application mobile interactive embarquée.
- **Rôle :** Tu es Directeur Artistique & Consultant Stratégie chez Uber One.
- **Tâche :** Crée une présentation 16:9 navigable au clavier (`presentation.html`) respectant les deux chartes (Uber/Uber Eats en slide 1, Uber One en slides 2 à 5) et les 34 règles anti-design-IA, avec vérification des chiffres à la source (résultats Uber T1 2026).
- **Décision :** **ÉCARTÉ** → L'équipe a choisi de produire le support de présentation directement sur **Canva** (outil éditable) et de réserver le prototype HTML pour la démo live du téléphone.

---

#### Consigne 3.1 (Itération) — Création du deck officiel sur Canva (`DAHdDGeWi_I`)
- **Contexte :** Création d'une présentation 16:9 de 5 slides directement sur Canva via le mode `/design` : Slide 1 aux couleurs Uber/Uber Eats (Noir, Vert `#06C167`, Blanc cassé `#F6F6F6`), Slides 2 à 5 aux couleurs Uber One (Noir `#000000`, Or `#C59B3B`).
- **Rôle :** Tu es Directeur Artistique Senior sous `/design` (charte 34 signes anti-IA).
- **Tâche :** Génère la présentation complète sur Canva avec les chiffres T1 2026 vérifiés, le SWOT d'Uber One, les 4 offres à 6,99 € (Flex, Move+, Express/VIP, Sérénité), le Dashboard, le Memory co-financé et la slide de démo.
- **Décision :** **VALIDÉ (en cours d'audit visuel)**.

---

#### Consigne 3.2 (Itération) — Audit visuel et correction des chevauchements sur Canva (`edit-design`)
- **Contexte :** Lors de la relecture visuelle des slides générées par Canva, plusieurs blocs de texte avaient hérité d'une taille de titre (`114 px` à `124 px`) provoquant des chevauchements sur les slides 1 et 3, ainsi que deux coquilles mineures (slides 1, 2 et 4).
- **Rôle :** Tu es Directeur Artistique / Maquettiste Canva.
- **Tâche :** Corrige précisément les tailles de police (`30 px`, `26 px`, `34 px`, `64 px`) et les textes directement via `edit-design` dans la transaction Canva avant de valider.
- **Décision :** **VALIDÉ** (toutes les corrections appliquées et enregistrées sur `DAHdDGeWi_I`).

---

#### Consigne 3.3 (Itération) — Intégration fidèle du PDF Canva en HTML + Slide 6 interactive
- **Contexte :** Une fois les 5 slides finalisées et exportées depuis Canva en PDF (`Rocket School x Uber One.pdf`), l'équipe souhaite les afficher en HTML à l'identique (sans aucune altération visuelle) et ajouter une 6e slide embarquant le téléphone interactif en direct.
- **Rôle :** Tu es Développeur Frontend / Intégrateur.
- **Tâche :** Convertis les 5 pages du PDF Canva en images haute définition et intègre-les dans `presentation.html` avec une 6e slide dédiée à l'application mobile interactive (`index.html`).
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 4.6 (Itération) — Classement mensuel du Memory (1er = 5 € sur la prochaine commande)
- **Contexte :** Pour renforcer la rétention sur la durée du mois, ajout d'un classement mensuel dans l'onglet Jeu récompensant le 1er du mois par 5,00 € d'Uber Cash sur sa prochaine commande (coût fixe maîtrisé à 5 € pour 1 seul vainqueur/mois).
- **Décision :** **VALIDÉ** (bouton `Classement (5 €)` + simulation en direct intégrée).

---

#### Consigne 4.7 (Itération) — Restructuration finale des Slides 3, 4 et 5 sur Canva
- **Contexte :** Réorganisation du deck final avant soutenance : Slide 3 (les 5 idées + Offre personnalisée avec Quizz), Slide 4 (Calcul du ROI & Utilisation du ROI), Slide 5 (Récapitulatif IA, prompts, mode `/design`, MCP Canva, GitHub et Vercel), Slide 6 (téléphone simulé interactif inchangé).
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 4.5 (Itération) — Application dédiée Uber One & fusion Quizz + Offre (5 onglets)
- **Contexte :** Pour affirmer l'identité d'une application dédiée **Uber One**, le logo d'accueil passe à **Uber One** (cercle + 1 or) et le Quizz est fusionné directement dans l'onglet **Offre** afin de simplifier la navigation à 5 onglets (`Accueil`, `Offre`, `Assistant`, `Suivi`, `Jeu`).
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 4.6 (Itération) — Classement mensuel du Memory (1er = 5 € sur la prochaine commande)
- **Contexte :** Pour renforcer la rétention sur la durée du mois, ajout d'un classement mensuel dans l'onglet Jeu récompensant le 1er du mois par 5,00 € d'Uber Cash sur sa prochaine commande (coût fixe maîtrisé à 5 € pour 1 seul vainqueur/mois).
- **Décision :** **VALIDÉ** (bouton `Classement (5 €)` + simulation en direct intégrée).

---

#### Consigne 4.7 (Itération) — Restructuration finale des Slides 3, 4 et 5 sur Canva
- **Contexte :** Réorganisation du deck final avant soutenance : Slide 3 (les 5 idées + Offre personnalisée avec Quizz), Slide 4 (Calcul du ROI & Utilisation du ROI), Slide 5 (Récapitulatif IA, prompts, mode `/design`, MCP Canva, GitHub et Vercel), Slide 6 (téléphone simulé interactif inchangé).
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 3.4 (Itération) — Mise à jour des slides Canva sur le modèle 8,99 € (1er mois) → 5,99 € (renouvellement J-5)
- **Contexte :** Suite au pivot tarifaire (suppression de l'offre de base, offre unique personnalisée à 8,99 € le 1er mois puis passage à 5,99 €/mois à J-5), il faut synchroniser les slides 3, 4 et 5 directement dans Canva (`DAHdDGeWi_I`).
- **Rôle :** Tu es Maquettiste Canva.
- **Tâche :** Remplace les tarifs et libellés sur les pages 3, 4 et 5 via `edit-design` puis enregistre la transaction.
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 4.6 (Itération) — Classement mensuel du Memory (1er = 5 € sur la prochaine commande)
- **Contexte :** Pour renforcer la rétention sur la durée du mois, ajout d'un classement mensuel dans l'onglet Jeu récompensant le 1er du mois par 5,00 € d'Uber Cash sur sa prochaine commande (coût fixe maîtrisé à 5 € pour 1 seul vainqueur/mois).
- **Décision :** **VALIDÉ** (bouton `Classement (5 €)` + simulation en direct intégrée).

---

#### Consigne 4.7 (Itération) — Restructuration finale des Slides 3, 4 et 5 sur Canva
- **Contexte :** Réorganisation du deck final avant soutenance : Slide 3 (les 5 idées + Offre personnalisée avec Quizz), Slide 4 (Calcul du ROI & Utilisation du ROI), Slide 5 (Récapitulatif IA, prompts, mode `/design`, MCP Canva, GitHub et Vercel), Slide 6 (téléphone simulé interactif inchangé).
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 4.5 (Itération) — Application dédiée Uber One & fusion Quizz + Offre (5 onglets)
- **Contexte :** Pour affirmer l'identité d'une application dédiée **Uber One**, le logo d'accueil passe à **Uber One** (cercle + 1 or) et le Quizz est fusionné directement dans l'onglet **Offre** afin de simplifier la navigation à 5 onglets (`Accueil`, `Offre`, `Assistant`, `Suivi`, `Jeu`).
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 4.6 (Itération) — Classement mensuel du Memory (1er = 5 € sur la prochaine commande)
- **Contexte :** Pour renforcer la rétention sur la durée du mois, ajout d'un classement mensuel dans l'onglet Jeu récompensant le 1er du mois par 5,00 € d'Uber Cash sur sa prochaine commande (coût fixe maîtrisé à 5 € pour 1 seul vainqueur/mois).
- **Décision :** **VALIDÉ** (bouton `Classement (5 €)` + simulation en direct intégrée).

---

#### Consigne 4.7 (Itération) — Restructuration finale des Slides 3, 4 et 5 sur Canva
- **Contexte :** Réorganisation du deck final avant soutenance : Slide 3 (les 5 idées + Offre personnalisée avec Quizz), Slide 4 (Calcul du ROI & Utilisation du ROI), Slide 5 (Récapitulatif IA, prompts, mode `/design`, MCP Canva, GitHub et Vercel), Slide 6 (téléphone simulé interactif inchangé).
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 2.4 (Itération) — Pivot tarifaire : offre unique personnalisée à 8,99 € le 1er mois puis 5,99 €/mois à J-5
- **Contexte :** L'équipe décide de supprimer l'offre de base à 5,99 € à l'entrée pour ne proposer que la formule personnalisée (Flex, Express/VIP, Sérénité ou Move+) à **8,99 € pour 1 mois**, puis de déclencher une proposition de renouvellement à **5,99 €/mois** à quelques jours de la fin du mois.
- **Rôle :** Tu es Pricing Strategist & Product Designer chez Uber One.
- **Tâche :** Mets à jour l'application mobile (`index.html`, `app.js`) pour supprimer l'offre de base, afficher le tarif 8,99 € (1er mois) et intégrer la carte de renouvellement à 5,99 €/mois à J-5 dans le Dashboard.
- **Décision :** **VALIDÉ** (à noter pour la soutenance : présenter 5,99 € comme le tarif officiel de fidélité après un 1er mois d'essai sur-mesure à 8,99 €, afin de respecter la règle « sans brader l'abonnement »).

---

### Branche 4 — Rédaction des Livrables & Calcul du ROI (Jalon 3 & 4)

#### Consigne 4.0 — Consolidation des Livrables 1, 2, 3 et du modèle ROI
- **Contexte :** Après finalisation de l'application mobile (`index.html`) et du deck Canva (`DAHdDGeWi_I` / `presentation.html`), il faut formaliser les livrables écrits attendus par le jury : diagnostic du churn, plan d'action commercial avec calcul du ROI (modèle 8,99 € M1 → 5,99 € J-5 + Memory à coût 0 €), et séquences de rétention auditées sur le plan éthique.
- **Rôle :** Tu es Head of Retention & Business Analyst chez Uber One.
- **Tâche :** Rédige le dossier complet des livrables 1, 2 et 3 en vérifiant la cohérence de tous les chiffres avec les sources du brief (T1 2026) et en distinguant explicitement les données réelles des hypothèses de simulation ROI.
- **Format :** Document Markdown structuré (`livrables_uber_one.md`) avec tableaux et séquences prêtes à l'emploi.
- **Décision :** **VALIDÉ** (ensemble des 4 livrables bouclé et aligné entre le deck Canva, le prototype mobile et la note IA Sprint).

---

#### Consigne 4.1 (Itération éthique) — Abandon du palier 8,99 € → 5,99 € pour un tarif unique transparent à 5,99 €
- **Contexte :** Après relecture critique sous l'angle éthique du brief (« aide utile vs manipulation »), le mécanisme d'entrée à 8,99 € suivi d'une baisse à 5,99 € à J-5 risquait d'être perçu comme un ancrage artificiel ou une offre trompeuse.
- **Rôle :** Tu es Ethics & Retention Lead chez Uber One.
- **Tâche :** Supprime le tarif d'entrée à 8,99 € et aligne l'ensemble du dispositif (app mobile, slides Canva 3-4-5, livrables et ROI) sur le **tarif unique transparent de 5,99 €/mois** (59,99 €/an), avec personnalisation incluse sans surcoût.
- **Décision :** **ÉCARTÉ** (modèle 8,99 € → 5,99 €) / **VALIDÉ** (tarif unique 5,99 €/mois transparent — preuve directe de regard critique éthique pour le jury).

---

#### Consigne 4.2 (Itération) — Passage du Memory en mécanique « Command-to-Win » (1 commande = 1 jeton)
- **Contexte :** Pour lier directement la gamification à la fréquence d'achat (et au ROI), le Memory passe d'une limite arbitraire « 1 partie/semaine » à un système de jetons gagnés après chaque commande (`1 commande = 1 jeton`).
- **Rôle :** Tu es Retention & Gamification Strategist chez Uber One.
- **Tâche :** Implémente le compteur de jetons dans l'app (`index.html`, `app.js`), ajuste le calcul du ROI dans `livrables_uber_one.md` (impact incrémental de +2 000 commandes/mois sur 10 000 membres) et mets à jour la Slide 4 sur Canva.
- **Décision :** **VALIDÉ** (boucle d'usage directe sans coût de marge).

---

#### Consigne 4.3 (Itération) — Ajout d'Uber One Assistant (planification agenda & commande en 1 tap)
- **Contexte :** Pour supprimer la friction de décision et créer une habitude hebdomadaire sur les repas et les trajets, l'équipe ajoute **Uber One Assistant** : connexion opt-in à l'agenda, pré-planification des trajets VTC avant les RDV et notification 30 min avant le déjeuner avec 3 styles de repas pré-sélectionnés à valider en 1 tap.
- **Rôle :** Tu es AI Product Manager chez Uber One.
- **Tâche :** Intègre l'onglet **Assistant** dans le simulateur téléphone (`index.html`, `styles.css`, `app.js`) connecté au compteur de rentabilité et aux jetons Memory, et mets à jour les livrables.
- **Décision :** **VALIDÉ** (ancrage fort sur le thème IA Sprint et 100 % éthique : aucune commande sans validation manuelle).

---

#### Consigne 4.4 (Itération) — Flux réaliste d'autorisation calendrier (Modale iOS + Réglages système + Import `.ics`)
- **Contexte :** Pour que la démonstration d'Uber One Assistant soit crédible devant le jury, l'accès à l'agenda doit suivre le parcours réel d'un smartphone (demande d'autorisation système, écran Réglages > Uber Eats > Calendrier avec switch ON/OFF, et possibilité d'importer un vrai fichier `.ics`).
- **Rôle :** Tu es Lead Mobile Engineer (iOS / Web) chez Uber.
- **Tâche :** Ajoute la modale de permission calendrier iOS, l'écran Réglages système interactif et le lecteur `.ics` dans l'onglet Assistant.
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 4.6 (Itération) — Classement mensuel du Memory (1er = 5 € sur la prochaine commande)
- **Contexte :** Pour renforcer la rétention sur la durée du mois, ajout d'un classement mensuel dans l'onglet Jeu récompensant le 1er du mois par 5,00 € d'Uber Cash sur sa prochaine commande (coût fixe maîtrisé à 5 € pour 1 seul vainqueur/mois).
- **Décision :** **VALIDÉ** (bouton `Classement (5 €)` + simulation en direct intégrée).

---

#### Consigne 4.7 (Itération) — Restructuration finale des Slides 3, 4 et 5 sur Canva
- **Contexte :** Réorganisation du deck final avant soutenance : Slide 3 (les 5 idées + Offre personnalisée avec Quizz), Slide 4 (Calcul du ROI & Utilisation du ROI), Slide 5 (Récapitulatif IA, prompts, mode `/design`, MCP Canva, GitHub et Vercel), Slide 6 (téléphone simulé interactif inchangé).
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 4.5 (Itération) — Application dédiée Uber One & fusion Quizz + Offre (5 onglets)
- **Contexte :** Pour affirmer l'identité d'une application dédiée **Uber One**, le logo d'accueil passe à **Uber One** (cercle + 1 or) et le Quizz est fusionné directement dans l'onglet **Offre** afin de simplifier la navigation à 5 onglets (`Accueil`, `Offre`, `Assistant`, `Suivi`, `Jeu`).
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).

---

#### Consigne 4.6 (Itération) — Classement mensuel du Memory (1er = 5 € sur la prochaine commande)
- **Contexte :** Pour renforcer la rétention sur la durée du mois, ajout d'un classement mensuel dans l'onglet Jeu récompensant le 1er du mois par 5,00 € d'Uber Cash sur sa prochaine commande (coût fixe maîtrisé à 5 € pour 1 seul vainqueur/mois).
- **Décision :** **VALIDÉ** (bouton `Classement (5 €)` + simulation en direct intégrée).

---

#### Consigne 4.7 (Itération) — Restructuration finale des Slides 3, 4 et 5 sur Canva
- **Contexte :** Réorganisation du deck final avant soutenance : Slide 3 (les 5 idées + Offre personnalisée avec Quizz), Slide 4 (Calcul du ROI & Utilisation du ROI), Slide 5 (Récapitulatif IA, prompts, mode `/design`, MCP Canva, GitHub et Vercel), Slide 6 (téléphone simulé interactif inchangé).
- **Décision :** **VALIDÉ**.

---

#### Consigne 4.8 (Itération) — Logos stack IA & détail des échecs/itérations sur Slide 5
- **Contexte :** Pour prouver la maîtrise de l'IA et la traçabilité devant le jury, ajout des logos réels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**) sur la Slide 5 et mise en avant explicite des pistes écartées (tarifs 6,99 €/8,99 € jugés moins clairs/éthiques, chevauchements Canva corrigés, refonte du design initial « trop IA »).
- **Décision :** **VALIDÉ** (ensemble des 4 livrables finalisés et déployés).
