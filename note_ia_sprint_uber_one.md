# Note IA Sprint — Uber One : Fidélisation Adaptative
**Équipe / Projet :** Sachat Broquet & Kevin Monin — Cellule Rétention Uber One  
**Outils utilisés :** Gemini (IA Générative), Mode `/design` (34 règles anti-IA), MCP Canva & API Canva Connect, HTML/CSS/JS, GitHub, Vercel  
**Règle d'or du brief :** Défendre le renouvellement et faire grimper l'usage (LTV) **sans brader l'abonnement ni casser la marge**.

---

## Arbre de Prompts, Succès, Échecs & Itérations (Livrable 4)

### Branche 1 — Cadrage du dispositif adaptatif (Jalon 1 & 2)

#### Consigne 1.0 (Initiale) — Structuration de la méthode des 4 blocs
- **Contexte :** Cellule rétention d'Uber One (50 M de membres T1 2026, abo à 5,99 €/mois ou 59,99 €/an, amorti dès la 2e commande). Problème : le churn est silencieux et les abonnés doutent de la rentabilité. Autorisation obtenue de traiter les 4 personas (Curieux one-shot, Gros mangeur, Rationnel, Trajet-only) avec une approche adaptative.
- **Rôle :** Head of CRM & Retention chez Uber One.
- **Tâche :** Propose une architecture de fidélisation adaptative sans baisse de prix ni empilement de promos.
- **Format :** Liste structurée par persona (signal de décrochage → levier de rétention).
- **Résultat :** Base posant le principe « signaux d'usage → réaction adaptée » (compteur d'amortissement, pont cross-sell trajet→Eats, privilèges VIP, défi 21 jours, pause intelligente).
- **Décision :** **ITÉRÉ** → Trop centré uniquement sur la défense à 5,99 €. L'équipe veut tester un palier sur-mesure, un quizz d'onboarding, un dashboard de rentabilité et un jeu Memory.

#### Consigne 1.1 (Itération) — Double tarification (5,99 € / 6,99 €) & Gamification
- **Contexte :** Création de 4 déclinaisons personnalisées à 6,99 €/mois (+1 € d'ARPU) en plus de l'offre standard à 5,99 €, avec quizz, dashboard et jeu Memory.
- **Rôle :** Product Marketing Manager & Pricing Strategist chez Uber One.
- **Tâche :** Définis les 4 formules à 6,99 € et sécurise le modèle économique du Memory.
- **Pistes explorées :**
  - **Piste A — Remises directes (-30 % / -50 %) en récompense du Memory :** **ÉCARTÉ** → Contradictoire avec le brief (« ne pas brader ni empiler les promos »), casse la marge.
  - **Piste B — Lots co-financés par les restaurants partenaires :** **VALIDÉ** → Coût nul pour Uber, valeur perçue forte pour le client, générateur de commandes additionnelles.
- **Décision :** **ITÉRÉ** → Les 4 formules à 6,99 € manquaient d'impact immédiat pour justifier le +1 €.

#### Consigne 1.2 (Itération) — Muscler la valeur perçue des 4 offres
- **Contexte :** Rendre chaque formule irrésistible avec des leviers concrets de l'écosystème Uber.
- **Résultat retenu :**
  1. **Uber One Flex** *(Curieux one-shot)* : 1 commande/mois sans minimum d'achat à 0 € de livraison + pause en 1 clic.
  2. **Uber One Express / VIP** *(Gros mangeur)* : Livraison prioritaire incluse (19h–21h30) + Garantie Zéro Friction (retard > 15 min = Uber Cash auto) + accès anticipé restos/Courses.
  3. **Uber One Sérénité** *(Rationnel)* : Garantie « 100 % Amorti ou Converti » (différence créditée en Uber Cash) + double crédit sur 1 trajet clé/mois + bilan certifié.
  4. **Uber One Move+** *(Trajet-only)* : Bouclier Majoration (2 trajets/mois plafonnés) + attente +2 min & 1 annulation sans frais + passerelle « Retour à la maison » (livraison sans minimum après un trajet du soir).
- **Décision :** **VALIDÉ** (les avantages des 4 profils sont conservés ; la tarification sera ensuite réalignée à 5,99 € en Consigne 4.1).

#### Consigne 1.3 (Itération) — Simplification radicale : 1 promesse par persona
- **Contexte :** Test d'une version ultra-condensée (1 seul avantage par persona).
- **Décision :** **ÉCARTÉ** → Trop minimaliste ; perte de leviers clés de rétention (pause 1 clic, garantie zéro friction, passerelle retour à la maison).

---

### Branche 2 — Design Produit, Prototype Mobile & Expérience Utilisateur (Jalon 2 & 3)

#### Consigne 2.0 — Création du prototype web sous charte Uber One & Anti-Design-IA
- **Contexte :** Création d'un prototype interactif complet respectant la charte Uber One (`#000000`, `#F6F6F6`, `#C59B3B`, `#06C167`) et les 34 règles anti-design-IA (zéro violet par défaut, zéro emoji, zéro tiret long).
- **Résultat :** Prototype fonctionnel (`index.html`, `styles.css`, `app.js`).
- **Décision :** **VALIDÉ** puis itéré visuellement.

#### Consigne 2.1 (Itération) — Remplacement des enseignes fictives par de vraies marques
- **Contexte :** Les enseignes fictives du Memory (« Napoli Pizza », « Sushi Kyo ») manquaient d'impact en démonstration.
- **Tâche :** Remplace par McDonald's, Burger King, KFC, Starbucks, Domino's et Sushi Shop avec logos SVG reconnaissables.
- **Décision :** **VALIDÉ**.

#### Consigne 2.2 (Itération) — Passage en format Application Mobile téléphone
- **Contexte :** Rendre la démo réaliste sur téléphone.
- **Résultat / Échec constaté :** La première version mobile empilait trop de cartes encadrées à bordures grises (« effet wireframe / maquette IA »).
- **Décision :** **ITÉRÉ** → Refonte complète nécessaire.

#### Consigne 2.3 (Itération) — Refonte vers le Design System natif d'Uber (Edge-to-Edge)
- **Tâche :** Supprime les cartes encadrées génériques ; passe en mise en page bord à bord (hero noir plein écran, séparateurs fins `1px`, bandes `#F3F3F3`, lignes de liste natives) pour tout afficher au-dessus de la ligne de flottaison.
- **Décision :** **VALIDÉ** (rendu natif fidèle à Uber).

#### Consigne 2.4 (Itération) — Test du palier d'entrée à 8,99 € → 5,99 € à J-5
- **Contexte :** Test d'une offre unique personnalisée à 8,99 € le 1er mois puis renouvellement à 5,99 € à J-5.
- **Décision :** **ÉCARTÉ ensuite en Consigne 4.1** pour risque de perception trompeuse.

---

### Branche 3 — Deck de Soutenance Canva & Intégration HTML (Jalon 3 & 4)

#### Consigne 3.0 — Génération de slides 100 % HTML
- **Décision :** **ÉCARTÉ** → Rendu jugé trop « IA / générique » ; choix de concevoir le support directement sur **Canva** via `/design` et MCP Canva.

#### Consigne 3.1 (Itération) — Création du deck officiel sur Canva (`DAHdDGeWi_I`)
- **Contexte :** Slide 1 aux couleurs Uber/Uber Eats (Noir, Vert `#06C167`, Blanc cassé), Slides 2 à 5 aux couleurs Uber One (Noir, Or `#C59B3B`), avec chiffres vérifiés T1 2026 (`199 M` MAPCs, `3,6 Md` trajets, `53,7 Md$` volume brut).
- **Échec constaté :** Lors de la génération Canva initiale, plusieurs blocs de texte ont hérité d'une taille géante (`114 px` à `124 px`), créant des chevauchements sur les slides 1 et 3.
- **Décision :** **ITÉRÉ**.

#### Consigne 3.2 (Itération) — Correction précise des chevauchements sur Canva (`edit-design`)
- **Tâche :** Inspection JSON des coordonnées via `read-design` et correction ciblée des tailles de police (`26 px`, `30 px`, `34 px`, `64 px`), positions et coquilles sur les slides 1 à 4.
- **Décision :** **VALIDÉ**.

#### Consigne 3.3 (Itération) — Export PDF Canva haute définition + Slide 6 iPhone interactif
- **Contexte :** Canva ne permettant pas d'embarquer une app locale interactive en `iframe`, export des slides Canva en PNG haute définition (`presentation.html`, plein écran `object-fit: contain`) + ajout d'une Slide 6 centrée avec le téléphone interactif sur fond blanc cassé `#F6F6F6`.
- **Décision :** **VALIDÉ**.

---

### Branche 4 — Éthique, Assistant IA, Gamification & Livrables finaux

#### Consigne 4.0 — Consolidation des Livrables 1, 2, 3 et du modèle ROI
- **Résultat :** Rédaction de `livrables_uber_one.md` avec diagnostic du churn des 4 personas, plan d'action commercial, KPIs et séquences anti-résiliation.
- **Décision :** **VALIDÉ**.

#### Consigne 4.1 (Itération éthique) — Abandon du palier 8,99 € → 5,99 € pour un tarif unique transparent à 5,99 €
- **Contexte :** Relecture critique éthique (« aide utile vs manipulation ») : l'entrée à 8,99 € suivie d'une baisse à 5,99 € risquait de paraître trompeuse.
- **Tâche :** Suppression du 8,99 € et alignement complet (app mobile, Canva, livrables, ROI) sur le **tarif unique transparent de 5,99 €/mois** (59,99 €/an).
- **Décision :** **VALIDÉ** (preuve directe de regard critique éthique).

#### Consigne 4.2 (Itération) — Passage du Memory en mécanique « Command-to-Win » (1 commande = 1 jeton)
- **Contexte :** Remplacement de la limite arbitraire « 1 partie/semaine » par `1 commande = 1 jeton de jeu` pour lier directement le jeu à la fréquence d'achat et au ROI.
- **Décision :** **VALIDÉ**.

#### Consigne 4.3 & 4.4 (Itération) — Ajout d'Uber One Assistant + flux réel d'autorisation calendrier
- **Contexte :** Assistant IA connecté à l'agenda (modale iOS d'autorisation, écran Réglages > Uber One avec switch ON/OFF, import `.ics`) qui prévoit les trajets VTC et propose 3 repas 30 min avant le déjeuner à valider en 1 tap.
- **Décision :** **VALIDÉ** (100 % opt-in, aucune commande sans validation manuelle).

#### Consigne 4.5 (Itération) — Application dédiée Uber One & fusion Quizz + Offre (5 onglets)
- **Contexte :** Passage à une app dédiée **Uber One** (logo officiel cercle + 1 or + écran de bienvenue `#splash-screen` conservé jusqu'au clic) et intégration du Quizz directement dans l'onglet **Offre** (5 onglets : `Accueil`, `Offre`, `Assistant`, `Suivi`, `Jeu`).
- **Décision :** **VALIDÉ**.

#### Consigne 4.6 (Itération) — Classement mensuel du Memory (1er = 5 € sur la prochaine commande)
- **Contexte :** Ajout d'un classement mensuel dans l'onglet `Jeu` récompensant le 1er du mois par `5,00 €` d'Uber Cash (coût maîtrisé à 5 €/mois pour 1 seul vainqueur) + bouton de simulation en direct.
- **Décision :** **VALIDÉ**.

#### Consigne 4.7 & 4.8 (Itération finale) — Restructuration des Slides 3-4-5, ROI complet & Déploiement
- **Contexte :**
  - **Slide 3 :** Présentation des 5 idées (App dédiée, Offre + Quizz, Assistant IA, Suivi ROI, Jeu Memory + classement 5 €/mois).
  - **Slide 4 :** Calcul du ROI complet intégrant Rétention (`+8 985 €/mois`), Command-to-Win (`+7 000 €/mois`), Assistant IA (`+4 500 €/mois`) et coût classement (`-5 €/mois`) = **`+20 480 €/mois` (`+245 760 €/an`)** sur 10 000 abonnés.
  - **Slide 5 :** Récapitulatif IA détaillant succès rapides vs échecs corrigés + logos officiels (**Gemini**, **Canva + MCP**, **GitHub**, **Vercel**).
  - **Déploiement :** Code versionné sur GitHub et mis en ligne en production sur Vercel (`https://uber-one-sprint.vercel.app/presentation.html`).
- **Décision :** **VALIDÉ**.
