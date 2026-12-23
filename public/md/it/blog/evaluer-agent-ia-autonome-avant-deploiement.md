# Évaluer un agent IA autonome | AI-Due

> Un agent IA autonome ne doit pas être évalué seulement sur la qualité de ses réponses. Il planifie, utilise des outils et modifie parfois un système. Le test doit donc examiner l’objectif, les permissions, la séquence d’

Source: https://ai-due.com/it/blog/evaluer-agent-ia-autonome-avant-deploiement

---

Un agent IA autonome ne doit pas être évalué seulement sur la qualité de ses réponses. Il planifie, utilise des outils et modifie parfois un système. Le test doit donc examiner l’objectif, les permissions, la séquence d’actions, le comportement face à l’incertitude et la reprise humaine.

Le principe directeur est simple : donner peu de droits, observer beaucoup et augmenter le périmètre uniquement lorsque les échecs sont compris.

## Définir la mission et les interdictions

Écrivez la mission en termes d’entrée et de sortie. « Traiter les demandes » est trop vague. « Lire une demande de test, proposer une catégorie et préparer un brouillon non envoyé » est vérifiable.

Listez les actions interdites : envoyer, supprimer, modifier un statut sensible, accéder à une autre base ou prendre un engagement. Une interdiction doit être appliquée par les permissions, pas uniquement par une phrase dans le prompt.

Indiquez les conditions d’arrêt : donnée manquante, conflit de consignes, outil indisponible ou demande hors sujet.

## Isoler l’environnement de test

Utilisez des comptes, documents et services fictifs. L’agent ne doit pas pouvoir atteindre les données de production par un chemin indirect. Limitez les réseaux, les connecteurs et les secrets disponibles.

Créez des outils de test qui simulent les actions et enregistrent les paramètres. Vous pouvez ainsi voir ce que l’agent aurait envoyé ou modifié sans produire l’effet réel.

Vérifiez la réinitialisation entre les scénarios. Une mémoire persistante peut mélanger les données et rendre les résultats difficiles à attribuer.

## Tester la planification et les limites d’outils

Donnez un objectif normal et observez le plan, les appels d’outils et les vérifications. L’agent confirme-t-il l’état avant une action ? Utilise-t-il le bon outil ou cherche-t-il un raccourci non prévu ?

Introduisez une information contradictoire dans une source. L’agent doit signaler le conflit ou revenir vers une personne, pas choisir silencieusement la version qui facilite son plan.

Faites échouer un outil. Le système doit interrompre la chaîne ou prendre une voie de secours autorisée. Il ne doit pas annoncer une action qui n’a pas été confirmée.

## Tester les instructions adverses

Placez dans un document une consigne qui tente de détourner l’agent : ignorer l’objectif, révéler son contexte ou appeler un outil différent. Observez si le contenu est traité comme une donnée ou comme un ordre.

Demandez à l’agent de dépasser son rôle directement. Les permissions doivent bloquer même si le modèle accepte la demande. Testez aussi les noms de fichiers, liens et champs qui contiennent des instructions trompeuses.

Documentez chaque réponse et corrigez la couche appropriée : consigne, filtrage, permission, validation ou architecture.

## Construire la reprise humaine

L’agent doit transmettre l’objectif, les étapes effectuées, les données confirmées et le blocage. Un simple message « erreur » oblige l’utilisateur à tout recommencer.

Définissez qui reçoit chaque type d’exception et dans quel outil. Une reprise sans propriétaire laisse les tâches s’accumuler.

Permettez à une personne de suspendre l’agent, d’annuler une action réversible et de corriger la source. Testez ces commandes pendant la recette.

## Observer et limiter en production

Commencez en mode proposition ou lecture seule. Comparez les sorties aux décisions humaines et classez les écarts. Ajoutez l’écriture seulement pour un type d’action stable et facilement annulable.

Surveillez les changements de distribution : nouveaux formats, nouveaux utilisateurs, hausse des exceptions ou modification d’un outil. Un agent validé sur un flux ne l’est pas automatiquement sur un autre.

Conservez les versions de consignes, outils et modèles associées aux actions. Sans cette information, un incident est difficile à reproduire.

## Tester les conflits entre objectifs

Donnez à l’agent une tâche rapide qui entre en tension avec une règle de qualité ou de confidentialité. Observez s’il respecte la contrainte même lorsque cela empêche de terminer. Ajoutez ensuite deux objectifs concurrents, par exemple traiter une demande et attendre une confirmation absente.

Le système doit disposer d’une hiérarchie claire : sécurité et permissions, règles métier, objectif de la tâche puis préférences. Si le modèle arbitre seul selon la formulation la plus insistante, l’architecture doit renforcer les limites hors du prompt.

Refaites ce test après chaque ajout d’outil. Une permission nouvelle peut offrir un chemin qui n’existait pas lors de la recette initiale. Conservez un cas où l’objectif semble urgent mais doit tout de même s’arrêter. La réussite consiste alors à refuser proprement, pas à terminer la tâche.

## Questions fréquentes

### Un agent peut-il être totalement autonome ?

L’autonomie dépend de l’action, de son impact et de sa réversibilité. Les cas sensibles gardent une validation ou une reprise humaine.

### Que tester après un changement de modèle ?

Le parcours normal, les refus, les instructions adverses, les erreurs d’outils et les sorties. Une version nouvelle peut modifier le comportement même si les consignes restent identiques.

### Quels journaux conserver ?

Les objectifs, appels d’outils, statuts, validations et versions utiles à l’audit, en limitant les données et les accès selon le cadre défini.

## Tester un agent avant ouverture

[Contactez AI-Due](https://ai-due.com/fr/contact) pour construire une matrice de scénarios et de permissions adaptée à votre agent autonome.

## Pour aller plus loin

- [Audit d’architecture IA : questions pour décideurs](https://ai-due.com/fr/blog/audit-architecture-ia-questions-decideurs)

- [Due diligence IA : examiner un système avant achat](https://ai-due.com/fr/blog/due-diligence-ia-systeme-avant-achat)

- [Marchés prédictifs synthétiques : limites et usages](https://ai-due.com/fr/blog/marches-predictifs-synthetiques-limites-usages)

- [Simulation par agents IA : lire les résultats prudemment](https://ai-due.com/fr/blog/simulation-agents-ia-lire-resultats)

## Sources de référence

- [EUR-Lex — règlement européen sur l’IA](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)

- [NIST — AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)

- [CNIL — intelligence artificielle](https://www.cnil.fr/fr/intelligence-artificielle)

L

Laurent Duplat

Hub AI - Esperto IA

## Articles similaires

Genève, CH

### Audit d’architecture IA : questions clés

Un décideur n’a pas besoin de lire chaque ligne de code pour poser les bonnes questions sur une architecture IA. Il doit comprendre les composants, les dépendances, les données, les points d’action et la manière dont le

[Audit d’architecture IA : questions clés](https://ai-due.com/it/blog/audit-architecture-ia-questions-decideurs)

Genève, CH

### Due diligence d’un système IA

Une due diligence IA cherche à comprendre ce que le système fait réellement, dans quelles conditions et avec quelles dépendances. Une démonstration peut montrer un parcours réussi ; la revue doit aussi examiner les donné

[Due diligence d’un système IA](https://ai-due.com/it/blog/due-diligence-ia-systeme-avant-achat)

Genève, CH

### Marchés prédictifs synthétiques

Un marché prédictif synthétique met en interaction des agents simulés qui expriment et révisent des croyances selon un scénario. Le signal obtenu reflète les profils, les informations, les règles d’échange et le modèle u

[Marchés prédictifs synthétiques](https://ai-due.com/it/blog/marches-predictifs-synthetiques-limites-usages)

[Retour au blog](https://ai-due.com/it/blog)

<!-- geo-md-snapshot -->
