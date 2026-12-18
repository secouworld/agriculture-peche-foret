# Journal local de parcelles

`examples/journal-parcelles/` sert à noter manuellement des observations ou travaux datés sur des repères de parcelle. Il s’agit d’un journal, pas d’un outil agronomique : aucun calendrier de culture, rendement, diagnostic, dosage, traitement ou conseil réglementaire n’est calculé.

## Utilisation

1. Ouvrir `examples/journal-parcelles/index.html` dans un navigateur moderne, ou installer Python 3 depuis [python.org](https://www.python.org/downloads/).
2. Depuis la racine du dépôt, lancer `python src/main.py`, puis visiter `http://127.0.0.1:8000/examples/journal-parcelles/`.
3. Saisir une date, un repère non sensible, le type d’activité et une note.
4. Les entrées s’affichent de la plus récente à la plus ancienne. Exporter le journal en CSV si besoin; les valeurs ressemblant à des formules sont neutralisées.
5. Fermer le serveur avec `Ctrl+C`.

Le serveur écoute uniquement sur l’interface locale `127.0.0.1`. Les notes restent en mémoire et sont perdues après fermeture ou actualisation. N’y stockez pas d’informations sensibles ou d’adresses précises.

## Données et prudence

Le projet libre [farmOS](https://github.com/farmOS/farmOS) est une référence de gestion agricole et de tenue de registres; ses fonctions, exigences d’hébergement et sa licence sont distinctes de cet exemple. Ce journal n’intègre pas de données de capteurs ni de recommandations. Pour décisions de production, sécurité alimentaire, pêche, environnement ou conformité, consulter les sources et professionnels compétents pour la région et la date concernées.

## Vérification

Depuis la racine du dépôt : `node --test tests/field-log.test.cjs` et `python src/main.py --help`.
