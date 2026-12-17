# Suivi d'un patient en ambulance

C'est mon test technique. Une ambulance prend en charge un patient à Lille et l'emmène à l'hôpital. Le patient porte un bracelet GPS. Le médecin suit le trajet sur son écran et reçoit une fois le message "Le patient arrive bientôt".

Le front est en Angular et le back en NestJS. Tout est gardé en mémoire, il n'y a pas de base de données.

## Lancer la démonstration

Il faut Node.js 24, et deux terminaux ouverts à la racine du projet.

Terminal 1, le back :

```bash
cd backend
npm ci
npm run start:dev
```

Terminal 2, le front :

```bash
cd frontend
npm ci
npm start
```

## Les adresses à ouvrir

- http://localhost:4200 : l'écran du médecin et la simulation, sur la même page
- http://localhost:3000/api/suivi : l'état actuel renvoyé par le back

## Rejouer le trajet

1. Ouvrir http://localhost:4200.
2. Cliquer sur "Réception suivante" et regarder le résultat après chaque clic.
3. "Réinitialiser" revient au début.

Pour changer les points du trajet, modifier les cases du tableau puis cliquer sur "Appliquer et recommencer". Le trajet repart du début avec les nouveaux points.

## Résultats attendus

| Réception | Résultat | Statut affiché |
|---|---|---|
| 1 | acceptée | Sur place |
| 2 | acceptée, le chemin apparaît | En route |
| 3 | acceptée, le message s'affiche | Arrive bientôt |
| 4 | doublon, ignorée | Arrive bientôt |
| 5 | en retard, ignorée | Arrive bientôt |
| 6 à 8 | acceptées, pas de nouveau message | Arrive bientôt |

## Arrêter et repartir d'un état vide

Faire `Ctrl+C` dans les deux terminaux. Comme tout est en mémoire, rien n'est conservé.

Pour relancer :

```bash
cd backend
npm run start:dev
```

```bash
cd frontend
npm start
```

L'écran est de nouveau vide et les huit points d'origine reviennent.

## Mes règles

- "Sur place" : à 100 m ou moins du lieu de prise en charge.
- "En route" : à plus de 100 m.
- "Arrive bientôt" : à moins de 1 000 m de l'hôpital. Le message est créé à ce moment, une seule fois.
- Le statut ne revient jamais en arrière.
- Doublon : même heure de mesure et mêmes coordonnées qu'une position déjà acceptée.
- En retard : mesurée avant la dernière position acceptée, ou à la même heure.

Elles sont dans `backend/src/suivi/suivi.regles.ts`.

## Risque, décision, vérification

Le risque que j'ai traité en premier, ce sont les messages en double ou dans le désordre. Ils pourraient faire reculer le patient sur la carte ou afficher la notification deux fois.

J'ai décidé que c'est l'heure de mesure du bracelet qui compte, pas l'heure de réception, et que le statut ne recule jamais.

Pour vérifier, j'ai rejoué les huit réceptions une par une et comparé ce qui s'affiche avec le tableau ci-dessus.

## Temps passé

48h

## Limite

Les positions aberrantes ne sont pas filtrées. Un seul point faux peut faire changer le statut, et il ne reviendra pas en arrière.
