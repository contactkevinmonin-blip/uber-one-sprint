# Livrables IA Sprint — Cellule Rétention Uber One
**Projet :** Fidélisation Adaptative Uber One (Rocket School × Uber One)  
**Équipe :** Sachat Broquet & Kevin Monin  
**Problématique :** Comment défendre le renouvellement de l'abonné Uber One et faire grimper son usage (valeur perçue et LTV), sans brader l'abonnement ni casser la marge ?  
**Autorisation spéciale :** Traitement des **4 personas** via un dispositif adaptatif unifié.

---

## Livrable 01 — Diagnostic du churn au renouvellement

### 1. Contexte chiffré (sources du brief)
- **Uber One** pèse **50 M de membres** (T1 2026) et génère **plus de 50 % des commandes** de la plateforme.
- Un membre dépense **3 fois plus** qu'un non-membre.
- Au tarif standard de **5,99 €/mois** (59,99 €/an), l'abonnement s'amortit dès la **2e commande**.
- **Le problème central :** Le prix n'est pas le frein ; le départ est **silencieux** (« syndrome de la salle de sport » : l'abonné qui commande peu doute de sa rentabilité et coupe le renouvellement automatique sans prévenir).

### 2. Moments de décrochage & segments à risque (les 4 personas)

| Persona | Segment & Comportement | Moment exact du décrochage | Risque principal |
| :--- | :--- | :--- | :--- |
| **1. Le curieux one-shot** | S'abonne pour tester ou profiter d'un besoin ponctuel, puis n'ouvre plus l'app. | **J+7 à J+14** après sa 1re commande (avant le 1er renouvellement). | Churn immédiat dès la fin du 1er mois par peur d'être engagé pour rien. |
| **2. Le gros mangeur** | Commande plusieurs fois par semaine et rentabilise déjà largement l'abo. | Lors d'un **retard aux heures de pointe** (19h–21h30) ou d'un litige support. | Débauchage par la concurrence (Deliveroo Plus, Bolt) sur le confort et la rapidité. |
| **3. Le rationnel** | Compare chaque mois ce qu'il a payé vs ce qu'il a économisé. | **Entre J-7 et J-1** avant le renouvellement, si son gain net est négatif ou flou. | Résiliation sèche après calcul mensuel (« je paie à perte »). |
| **4. Le trajet-only** | Utilise uniquement les trajets VTC, jamais Uber Eats ni Uber Courses. | Dès une **baisse de déplacements** ou une majoration VTC mal vécue. | Valeur perçue faible : il a l'impression de payer pour des avantages Eats inutiles. |

---

## Livrable 02 — Plan d'action commercial, KPI & Calcul du ROI

### 1. Architecture du dispositif : Parcours d'entrée & Offre unique transparente
1. **Application dédiée Uber One & Quizz intégré (15 sec, 3 questions) :** Au lancement de l'app dédiée Uber One (écran d'ouverture premium), l'utilisateur accède directement à l'onglet **Offre** où il répond à 3 questions pour qualifier son persona.
2. **Offre personnalisée au tarif unique transparent de 5,99 €/mois (ou 59,99 €/an, sans surcoût ni offre trompeuse) :**
   - **Uber One Flex** *(Curieux)* : 1 commande/mois sans minimum d'achat à 0 € de livraison + pause en 1 clic.
   - **Uber One Express / VIP** *(Gros mangeur)* : Livraison Prioritaire 19h–21h30 incluse + Garantie Zéro Friction (crédit Uber Cash auto si retard > 15 min) + accès anticipé restos/Courses.
   - **Uber One Sérénité** *(Rationnel)* : Garantie « 100 % Amorti ou Converti » (différence créditée en Uber Cash) + double crédit trajet (10 %) sur 1 trajet clé/mois + bilan certifié.
   - **Uber One Move+** *(Trajet-only)* : Bouclier Majoration (2 trajets/mois plafonnés) + attente chauffeur +2 min & 1 annulation sans frais + passerelle « Retour à la maison » (livraison sans minimum après un trajet du soir).
3. **Suivi & Rétention éthique à J-5 :** Aucune mécanique de prix trompeuse ; à J-5, l'abonné reçoit son bilan d'économies transparent et, s'il hésite, la possibilité de mettre son abonnement en pause 1 mois en 1 clic.

### 2. Les 4 leviers opérationnels du plan d'action

| Pilier | Mécanisme concret | Effet attendu |
| :--- | :--- | :--- |
| **Détection** | Suivi des signaux par persona : inactivité J+10 (Curieux), retard > 15 min (Gros mangeur), économies < seuil à J-7 (Rationnel), 0 commande Eats après 2 trajets (Trajet-only). | Intervention proactive avant la coupe silencieuse. |
| **Réactivation** | Notifications adaptatives éthiques + **Pause en 1 clic** (au lieu de résilier) + nudges d'usage ciblés à J-5. | Maintien dans l'écosystème sans friction ni manipulation. |
| **Valeur perçue** | **Dashboard de rentabilité** en temps réel (jauge économies vs prix) + bilan certifié. | Supprime le doute mensuel. |
| **Vente additionnelle (Cross-sell)** | Passerelle **Retour à la maison** (VTC → Eats/Courses sans minimum) + **Uber One Assistant** (connecté au planning : pré-planifie les trajets VTC pour les RDV et propose 3 styles de repas 30 min avant le déjeuner, validés en 1 tap) + **Jeu Memory Partenaires (« Command-to-Win » : 1 commande = 1 jeton)** chez McDonald's, Burger King, KFC, Starbucks, Domino's, Sushi Shop, lots **co-financés par les enseignes**. | Boucle complète d'usage hebdomadaire (agenda → commande/trajet en 1 tap → jeton Memory → nouvelle commande) à **0 € de coût marge pour Uber**. |

### 3. KPIs pilotés
- **Taux de renouvellement** : M1 → M2 et rétention M3+ (sans brader le tarif de 5,99 €/mois).
- **Usage & Fréquence** : nombre moyen de commandes Eats/Courses et trajets VTC par membre et par mois.
- **Taux de cross-sell** : % de membres *Trajet-only* effectuant leur 1re commande Eats ou Courses.
- **LTV (Valeur Vie Client)** : marge nette cumulée par abonné sur 12 mois.

### 4. Calcul du ROI complet (Simulation sur une cohorte de 10 000 abonnés à 5,99 €/mois)
*Note méthodologique : les hypothèses de rétention et d'usage ci-dessous sont des projections pédagogiques construites à partir des données réelles du brief (5,99 €/mois, amorti dès la 2e commande, dépense 3× supérieure des membres).*

1. **Revenu de référence de la cohorte (à 5,99 €/mois) :**
   - `10 000 abonnés × 5,99 € = 59 900 € / mois` de MRR initial (0 € de remise sur le prix de l'abonnement).
2. **Gain Rétention M1 → M2 (Offre personnalisée + Quizz + Suivi ROI + Pause 1 clic) :**
   - Hypothèse prudente : **+15 points** de renouvellement au Mois 2 (ex. de 65 % à 80 %, soit **+1 500 abonnés retenus**).
   - **MRR sauvé :** `1 500 × 5,99 € = +8 985 € / mois` (**`+107 820 € / an`**).
3. **Gain « Command-to-Win » (Jeu Memory : 1 commande = 1 jeton) :**
   - Si **20 %** des membres (`2 000`) passent **+1 commande/mois** pour obtenir un jeton ou utiliser leur lot co-financé (marge nette estimée `3,50 €`/commande) : **`+7 000 € / mois`** (**`+84 000 € / an`**).
4. **Gain « Uber One Assistant » (Agenda connecté : VTC + repas 1 tap) :**
   - Si **15 %** des membres (`1 500`) connectent leur agenda et valident **+1 trajet VTC ou +1 déjeuner/mois** en 1 tap (marge nette estimée `3,00 €`/acte) : **`+4 500 € / mois`** (**`+54 000 € / an`**).
5. **Coûts directs du dispositif :**
   - Lots Memory par partie : **0 €** (co-financés par McDonald's, Burger King, KFC, Starbucks, Domino's, Sushi Shop dès 12 €–18 € d'achat).
   - Récompense Classement mensuel : **`-5 € / mois`** (`-60 € / an` pour 1 seul vainqueur/mois en Uber Cash).
   - Garanties Sérénité / Zéro Friction : créditées en **Uber Cash** (0 € de fuite de trésorerie, déclenche une commande suivante).
6. **Total Net Projeté (Rétention + Command-to-Win + Assistant IA − Coût Classement) :**
   - `8 985 € + 7 000 € + 4 500 € - 5 € =` **`+20 480 € / mois`** soit **`+245 760 € / an`** pour 10 000 abonnés (rappel brief : un membre dépense **3× plus** qu'un non-membre).

---

## Livrable 03 — Séquence de rétention prête à l'emploi & Regard critique

### 1. Séquences de notifications & messages anti-résiliation (prêts à l'emploi)

- **J+10 — Activation (Le curieux one-shot / Flex) :**
  > *« Votre livraison sans minimum d'achat du mois est toujours disponible. Un café ou un dessert livré à 0 € de frais suffit pour tester votre Uber One Flex. »*
- **Heure de pointe / Retard — Fidélisation confort (Le gros mangeur / Express VIP) :**
  > *« Votre commande a eu 18 min de retard : 3,00 € d'Uber Cash viennent d'être crédités automatiquement sur votre compte. Bonne soirée avec Uber One Express. »*
- **Fin de trajet après 19h — Cross-sell (Le trajet-only / Move+) :**
  > *« Vous rentrez chez vous ? Votre livraison Eats sans minimum d'achat est débloquée ce soir pour que votre dîner arrive en même temps que vous. »*
- **J-5 avant renouvellement — Bilan transparent (Le rationnel / Tous personas) :**
  > *« Bilan de votre mois à 5,99 € : vous avez économisé [X] €. Tout est clair dans votre suivi, et votre formule reste active sans changement de prix. »*
- **Clic sur « Résilier » — Alternative éthique (anti-churn silencieux) :**
  > *« Mois plus calme prévu ? Vous pouvez mettre votre abonnement en pause pendant 1 mois en un clic, ou résilier immédiatement sans frais. »*

### 2. Audit Éthique & Sobriété (Nudge utile vs Manipulation)
- **Nudge utile validé :**
  - Transparence totale sur le tableau de bord (`économies réelles vs prix payé`).
  - Bouton de résiliation ou de pause **visible et accessible en 1 clic**.
  - Jeu Memory lié à l'usage réel (**1 commande = 1 jeton**, zéro mécanique de casino ou d'achat de jetons).
- **Manipulation bannie :**
  - Zéro fausse urgence (« plus que 2h ! »).
  - Zéro culpabilisation à la résiliation.
  - Zéro promo destructrice de marge.
