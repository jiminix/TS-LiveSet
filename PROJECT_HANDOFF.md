# Meryl TS — Playlist Live / LiveSet — dossier de reprise

> Source de vérité pour reprendre le développement depuis un nouveau chat, appareil ou compte ChatGPT.
> Dépôt : https://github.com/jiminix/TS-LiveSet
> Branche de référence observée : main
> Dernière vérification documentaire : 2026-11-08.

## État connu et limites
- Le fichier VERSION indiquait **LiveSet V0.87** et **Viewer V0.28** lors de la vérification du 2026-11-08.
- Le README indique encore « LiveSet V0.2 » : il est donc obsolète pour les numéros de version.
- Ces numéros ne constituent **pas** des SHA de commit. Toujours relever les SHA actuels avant de modifier le code.
- Ne pas déduire l'état des fichiers ou le succès des builds des seules versions affichées.
- Ne jamais inventer les décisions ou changements des conversations précédentes non documentées.

## Fonctionnalités annoncées dans README
- Bibliothèque de chansons et recherche
- Plusieurs setlists, ajout/retrait/réorganisation
- Édition des paroles et des informations de chansons
- Réorganisation des paroles en sections
- Mode Live avec grand texte et écran maintenu éveillé
- Lecteur YouTube/web intégré
- Sauvegarde locale sur téléphone
- Import en masse Google Docs, Google Sheets TSV, TXT/CSV/TSV, DOCX
- Aperçu d'import, protection contre les doublons, création facultative de setlist

## Construction
Selon le README : GitHub Actions génère `app-debug.apk` lors des pushes sur `main`, ou via Actions > Build LiveSet APK > Run workflow. Vérifier l'état réel des workflows et les journaux avant de déclarer un APK opérationnel.

## Procédure obligatoire de reprise
1. Ouvrir ce fichier et `VERSION`, puis lire le code et les workflows pertinents dans le dépôt.
2. Identifier la branche par défaut, le dernier commit HEAD (SHA complet), les fichiers touchés et l'état des derniers builds.
3. Vérifier les changements déjà présents avant de proposer des modifications.
4. Pour chaque changement : résumer les demandes, modifier le minimum nécessaire, conserver les fonctions existantes, vérifier les impacts et lancer/contrôler les tests disponibles.
5. Noter après chaque modification : date, version LiveSet/Viewer, branche, SHA avant/après, fichiers modifiés, résultat du build, anomalies restantes.
6. Ne jamais prétendre avoir testé l'APK sur un téléphone si ce test n'a pas été réalisé.

## Journal de reprise
### 2026-11-08
- Reprise du projet depuis https://github.com/jiminix/TS-LiveSet.
- Lecture via connexion GitHub des fichiers README.md et VERSION.
- Versions observées : LiveSet V0.87 / Viewer V0.28.
- Création du présent dossier de reprise pour rendre le contexte technique durable.
- Les derniers SHA HEAD et état de build restent à vérifier.

## Sécurité, accès et autorisations
- Les droits d'accès GitHub dépendent du compte GitHub, des permissions du dépôt et de la connexion/autorisation du compte ChatGPT utilisé.
- Un changement de chat avec la même connexion peut permettre de relire ce fichier ; un autre compte ChatGPT devra connecter GitHub avec les droits nécessaires.
- Ne jamais stocker ici de token GitHub, clé API, mot de passe, secret, certificat de signature Android ou donnée personnelle.
- Un SHA est un identifiant de contenu ou de commit, pas un droit d'accès ni une autorisation.
- Avant toute opération destructrice (suppression, réécriture d'historique, remplacement important), demander confirmation explicite.

## Message de reprise à copier dans un nouveau chat
« Reprends mon projet Meryl TS — Playlist Live dans le dépôt GitHub jiminix/TS-LiveSet. Commence par lire PROJECT_HANDOFF.md, VERSION, README.md et les fichiers de code concernés. Vérifie HEAD, SHA, branche et dernier build avant toute modification. Préserve les fonctionnalités existantes. Mets à jour le dossier de reprise après chaque changement important. »

### 2026-12-13 — Viewer web V1.03
- Branche main ; base avant modification : a6d134d6a5e2d3a353615cff610cfaf0f884c25a.
- Curseur du lecteur YouTube en pleine largeur, zone tactile 44 px, poignée 28 px, boutons ±10 s et stabilisation de l'affichage pendant le déplacement et la recherche.
- Fichiers : viewer-ios/index.html et viewer-ios/sw.js (cache v108) ; aucun changement Android, données ou synchronisation.
- VERSION à la racine reste V0.87 / V0.28 (versions des applications Android) ; le pied de page web passe de V1.02 à V1.03.
- Avant modification : déploiement web réussi, build APK en échec. Contrôle du déploiement après publication à effectuer ; essai tactile réel non réalisé.

### 2026-12-14 — Viewer web V1.04
- Base main : 2ae56071c061e9fccc16c865a566064b9f9fdfff. Déploiement web précédent réussi ; build APK précédent en échec.
- Les titres OUT restent grisés et leur statut reste intact ; le bouton lecture des titres disposant d'un lien YouTube est rendu visuellement actif, et le lecteur tente de démarrer à l'ouverture pour ces titres. Aucun changement de données, de sélection Live ou des applications Android.
- Modifications : viewer-ios/index.html (f5e0785a9664bfadc9b0d42b7251390983cc0cef), viewer-ios/sw.js (13607b8475672efe74b8952ce88e8ac00be37d40, cache v109).
- Contrôle statique ; lecture réelle sur appareil et déploiement V1.04 à confirmer. Un lien YouTube valide et autorisant la lecture intégrée est nécessaire.

### 2026-12-26 — Viewer web V1.05
- Playlist principale : sélection unique d'un titre par clic ou clavier, surbrillance jaune, y compris un contour sur les titres OUT sans retirer leur gris. La sélection est locale à la page et demeure pendant les rendus de synchronisation ; elle n'est pas persistée après rechargement complet.
- Les commandes de lecture et d'expansion du medley ne modifient pas la sélection. Aucun changement de données, de statuts OUT, de synchronisation, de version Android ou d'APK demandé.
- Modifications : viewer-ios/index.html (d5316d2542db6411ca72dc4ed0ea9e85fc9dd56c), viewer-ios/sw.js (67df6e41fef973b0090751bfde25b92ec5e22782, cache v110).
- Contrôles effectués : syntaxe JavaScript et test simulé de la sélection, changement de titre, respect de la playlist principale et maintien de la classe disabled. Déploiement web en cours lors du contrôle ; test sur téléphone non effectué. Le workflow APK automatique du dépôt est en attente ; aucun numéro de version Android modifié.
- Projet MIDI à confirmer avec Meryl : une seule playlist, trois PC indépendants par titre, VC Touch canal 7, Fractal AX8 canal 8, Alesis Strike MultiPad canal 1. Séparer lecture et changement de preset. Prévoir sélection des sorties BLE-MIDI, indication de connexion, test de transmission et convention PC 0–127/1–128. La transmission MIDI n'est pas implémentée à ce stade. Tester d'abord l'interface web, puis intégrer au prochain APK final.

### 2026-12-26 — Viewer web V1.06
- Surbrillance de la ligne sélectionnée : fond jaune #f7d129, titre, numéro et tempo noirs. Un titre OUT reste gris hors sélection et reprend le même surlignage jaune lorsqu'il est sélectionné ; statut OUT inchangé.
- Fichiers : viewer-ios/index.html (dbfa66b29c79be3e5ccb9c50ac252b75aa056b64), viewer-ios/sw.js (ec91908bddcb3d5ef9316c60a2c102cc0b31db23, cache v111).
- Contrôle statique CSS, syntaxe JavaScript et cache OK. Déploiement web en file d'attente et build APK automatique en attente lors du contrôle ; test sur téléphone non effectué. Aucun changement de version ou de code Android.

### 2026-12-26 — Viewer web V1.07
- Clic ou clavier sur un titre (principal, En cours, With Fred) ouvre son texte en plein écran, avec fermeture et taille de texte réglable/mémorisée. Dans la principale, le surlignage jaune reste actif au retour. Les boutons ▶ et medley restent indépendants.
- Récupération du champ lyrics de la ligne si présent, sinon de manager_backup.songs avec correspondance exacte de l'identifiant ; textes de medley disponibles si nécessaire. Aucun texte inventé : message explicite si aucun texte enregistré. La publication courante du Manager ne contient pas les paroles ; une sauvegarde globale en ligne à jour est nécessaire.
- Modifications : viewer-ios/index.html (7c4a0a61395e06001c9eef3f291236dd1f7d7aef), viewer-ios/sw.js (171e6151a14594e2b2f8e53eac3b4d65ee4b3077, cache v112). Aucun changement Android.
- Syntaxe JS et tests sur données fictives (texte courant, sauvegarde, texte absent, correspondance d'identifiant, medley) OK. Déploiement et affichage réel des textes de Meryl à valider sur téléphone.

### 2026-12-26 — Viewer web V1.08
- Crayon dans l'écran de texte : édition, enregistrement/annulation, avertissement en cas de fermeture avec modifications non enregistrées et possibilité de revenir au texte du Manager.
- Les modifications sont stockées UNIQUEMENT dans le navigateur (localStorage, clé code du Viewer + identifiant du morceau). Elles persistent après rechargement/synchro, même si le texte a été vidé, mais ne sont pas publiées, ni partagées avec le Manager ou d'autres appareils. Ne pas modifier le manager_backup depuis le Viewer ; synchronisation bidirectionnelle à concevoir avant l'APK final.
- Modifications : viewer-ios/index.html (cd3f26b1d0bcac962dbdcc335c7fcb35054e08f4), viewer-ios/sw.js (2166faf38e6949a73524a85b94fa60adea9228d6, cache v113). Aucun changement Android.
- Syntaxe JavaScript et tests simulés d'enregistrement local, réouverture, texte vide, annulation, restauration, erreur de stockage et séparation par identifiant/code réussis. Déploiement web et essai réel du clavier tactile à confirmer.

### 2026-12-26 — Aperçu web du futur Manager V1.09
- Meryl précise que le nouveau fonctionnement doit être intégré uniquement au futur Manager Android, et non au Viewer Android. Le site web sert de prototype de validation ; Android demeure inchangé.
- Clic sur titre : sélection jaune/texte noir (y compris les titres grisés pendant la sélection), barre avec crayon, guitare/clavier (indications stageGuitar/stageKeyboard existantes, inactives atténuées) et tempo, texte déplié directement sous la ligne. Un seul titre déplié par playlist ; un second clic le replie sans retirer la sélection ; la lecture et le medley restent indépendants. La page d'édition s'ouvre uniquement au clic sur le crayon. Enregistrement, annulation et restauration reviennent à la playlist. Aucun envoi MIDI implémenté.
- Les éditions web restent locales, isolées par code et identifiant, et l'affichage inline actualise le texte après enregistrement et lors de synchronisations de la sauvegarde. Aucun changement de données cloud ni d'Android.
- Modifications : viewer-ios/index.html (9dd015fccdf9d911e0d85315a753e6746d66153a), viewer-ios/sw.js (68682847695c71036d33672e029f815b2bdc09b6, cache v114).
- Syntaxe et tests simulés de sélection, icônes, déploiement/repli, accès au crayon uniquement, retour d'édition, préservation du gris et lecture indépendante OK ; test visuel/tactile réel à confirmer.

### 2026-12-26 — Aperçu Manager V1.10
- Tempo du titre sélectionné : icône ♩ et valeur numérique uniquement, sans suffixe BPM. Aucun autre changement.
- viewer-ios/index.html (4e5e9a8b9a32ed33c60be6dba22007e97d0015a5), viewer-ios/sw.js (a56c2b8a1dd16314cd25c13f60e52b73d35d5fb5, cache v115). Aucun changement Android ; vérification statique OK, déploiement web à confirmer.

### 2026-12-26 — Aperçu Manager V1.11
- Ligne sélectionnée sur une seule rangée : numéro, lecture, titre, guitare, clavier, tempo (valeur seule), crayon. Suivant ⏭ placé après le texte déplié, sélectionne et affiche le titre immédiatement suivant, même s'il est grisé (confirmé par Meryl). Défilement jusqu'au titre ; bouton désactivé sur le dernier titre. Le crayon est seul à ouvrir l'éditeur. Le titre reste sur une ligne, avec ellipse si écran étroit. Bouton de lecture désactivé si aucun lien ; bascule medley reportée sous le texte pour le morceau sélectionné.
- viewer-ios/index.html (df4ef7c1aed998d3b4877445d3abb02a116c9a22), viewer-ios/sw.js (6aa24d9d465abd8b4410ade0a3a01dad00a3b3e3, cache v116). Tests JS simulés de l'ordre des éléments, édition, lecture indépendante, suivant grisé, repli et dernier titre OK. Test tactile/visuel réel et déploiement à confirmer. Aucun changement Android ; futur Manager uniquement.

### 2026-12-26 — Aperçu Manager V1.12
- Éditeur : ajout/retrait des indicateurs de scène guitare et clavier, et du deuxième numéro de scène rouge (stageNum2 ; 00–99, vide = retiré, deux chiffres). Ligne sélectionnée mise à jour après enregistrement, icônes non cochées masquées. stageNum1 inchangé.
- Formatage par sélection de texte : gras, encadré (bordure jaune), surlignage jaune. Les trois styles sont combinables et réversibles ; l'éditeur utilise une zone de texte et un aperçu du passage/full aperçu, tandis que les paroles dépliées rendent réellement les styles. Aucun HTML du texte utilisateur n'est interprété.
- Enregistrement web uniquement : nouveau record JSON local par code + ID (suffixe :record) pour contenu et plages de style UTF-16, stageGuitar, stageKeyboard, stageNum2 ; les anciens textes locaux sont repris et les champs non modifiés suivent le Manager. Une mise en forme conserve le texte associé pour éviter un décalage d'offset. Restauration réaffiche toutes les valeurs Manager. Pas de modification cloud/Android ; prévoir représentation des styles pour le futur Manager natif.
- viewer-ios/index.html (4292eaaefb46dc2a754866312b91db80c9a16440), viewer-ios/sw.js (3959db96444d1a74c83bda1bce28a323f7dd2b1d, cache v117). Tests simulés de migration, ajout/suppression, trois formats combinés, modification du texte, aperçu, enregistrement/réouverture, restauration et suivi du texte Manager sans override réussis. Vérification réelle de la sélection tactile et du rendu visuel à effectuer.

### 2026-12-26 — Aperçu Manager V1.13
- Lorsque le texte est déplié, le défilement est naturellement limité au morceau sélectionné (ligne et paroles, éventuel détail du medley) puis à la ligne du morceau suivant, même gris. Les autres lignes sont temporairement masquées, non supprimées. Sélection/suivant revient en haut de la nouvelle zone ; second clic replie le texte, restaure toute la liste et se repositionne sur le titre. Sur le dernier morceau, la zone se termine au texte.
- viewer-ios/index.html (142d5c4532d99705ff54db18a22588ad46e3c63b), viewer-ios/sw.js (21192c39d79cce66b46ba22e62e1719334d6e135, cache v118). Tests simulés de la zone sélectionnée, suivant, dernier titre, repli et titre absent OK. Rendu et défilement tactile réel à confirmer. Aucun changement Android ; futur Manager uniquement.

### 2026-12-26 — Aperçu Manager V1.14
- Bouton Next retiré ; clic direct sur le titre suivant conservé (y compris les titres grisés). Texte du pied de page gauche réduit et boutons −/+ ajoutés.
- Zoom de la playlist mémorisé localement (8 niveaux, -5..+2, échelle native Manager 0,62..1,152). Les lignes, icônes, tempos et texte déplié s'adaptent ; l'éditeur et son aperçu suivent le zoom, avec fenêtre responsive et contrôles accessibles. La taille des paroles conserve aussi son réglage A−/A+.
- Le verrouillage demandé porte exclusivement sur les limites du défilement, pas la veille (confirmé par Meryl). Zone sélectionnée + titre suivant conservée ; marge basse recalculée par mesure du pied de page, zoom préserve la progression en lecture (haut/bas compris).
- viewer-ios/index.html (26b69ee50cd5f713932d3b91a34ad43c4ff18b45), viewer-ios/sw.js (249fe0de345ded3b494a51b730f5ac9b51b0bf63, cache v119). Syntaxe et tests simulés minimum/maximum, mémorisation, taille texte et position du défilement OK. Essai visuel et tactile réel à confirmer. Aucune modification Android ; futur Manager uniquement.

### 2026-12-26 — Aperçu Manager V1.15
- En lecture du texte déplié, les bandeaux hauts (actions/connexion) et bas (nom, compteur, version, statut) sont masqués. Les mêmes boutons −/+ deviennent flottants en bas à gauche ; largeur/hauteur du pied recalculées pour que la dernière ligne reste visible. Défilement toujours borné au titre sélectionné et au suivant. Repli du texte restaure les bandeaux et la playlist. Aucun changement de veille du téléphone.
- viewer-ios/index.html (67cbc8ed74996eda9301c8c7a9811b8be70e8784), viewer-ios/sw.js (b9b88b5375c57ba16580c2378c6e996f72615c14, cache v120). Tests simulés du basculement lecture/liste, classes de visibilité et mesure du pied OK. Rendu tactile réel à valider. Aucun changement Android ; futur Manager uniquement.

### 2026-12-26 — Aperçu Manager V1.16
- En lecture, les boutons flottants −/+ agissent exclusivement sur la taille du texte déplié (14..48 px, mémorisée séparément). La taille de l'éditeur et le zoom normal de la playlist ne changent pas. Le zoom conserve la progression du défilement limité.
- Les lignes sélectionnée et suivante restent compactes (titre 15 px, échelle locale 0,72), indépendamment du zoom précédent. En repliant, le zoom de playlist antérieur revient intact et les boutons reprennent leur fonction normale.
- viewer-ios/index.html (509f9c4726f83c10c559ee2a674f25cd2c0b0aa5), viewer-ios/sw.js (35d08f0fe116bf0469e922af61f429bbb81fe673, cache v121). Tests simulés de séparation du zoom de lecture/playlist/éditeur, bornes et étiquettes OK. Test visuel réel à confirmer. Aucun changement Android ; futur Manager uniquement.

### 2026-12-26 — Aperçu Manager V1.17
- En-tête d'édition compact sur une seule rangée : titre, −, +, fermeture, numéro noir (stageNum1), numéro rouge (stageNum2), guitare, clavier et tempo modifiable (bpm, 0–3 chiffres conformément au Manager). Les numéros 00–99 sont effaçables ; les icônes sont basculables. Le titre peut être tronqué sur écran étroit pour conserver l'ordre et les commandes.
- Deuxième rangée : B, carré encadré, outil de surlignage et Aperçu. Enregistrement/annulation conservés en dessous. Les styles restent indépendants et combinables. Mise à jour du numéro noir et du tempo en playlist après sauvegarde ; local record étendu sans perdre les anciennes éditions. Aucun changement cloud/Android.
- viewer-ios/index.html (03e4b8bb9142890f2664f592010d3479354a3bdb), viewer-ios/sw.js (32e1bdf3d4b7d56942af6f3b3ffd0fe9b06911bd, cache v122). Syntaxe, tests simulés d'ordre des contrôles, sauvegarde/relecture des nouveaux champs, mise à jour et restauration réussis. Rendu réel à valider sur téléphone.

### 2026-12-26 — Aperçu Manager V1.18
- Éditeur : première ligne titre, fermeture, numéro noir, numéro rouge, guitare électrique, guitare acoustique (icône originale distincte), clavier, tempo. Deuxième ligne −, +, B, encadré, surlignage, Aperçu, Undo (↶) et Save (💾). Suppression de la rangée d'annulation/enregistrement : la fermeture conserve la confirmation d'abandon si des changements non sauvegardés existent.
- Undo annule la dernière modification du texte, de la mise en forme ou d'un champ de scène, jusqu'à 100 étapes locales dans la session d'édition ; fonctionne aussi en aperçu. Save conserve le comportement de sauvegarde locale puis retour au titre sélectionné.
- Nouveau booléen web `stageAcoustic`, indépendant de `stageGuitar`, affiché sur la ligne sélectionnée si activé, persisté dans les records locaux ; lecture éventuelle du champ publié ou de la sauvegarde, défaut false. À intégrer plus tard au modèle Manager natif et aux échanges cloud, sans changer l'Android à ce stade.
- viewer-ios/index.html (ee2a14967c5f6823b192335f36e0f437bda4e7e8), viewer-ios/sw.js (49fd6dd6980385768a8eab9199cb0cfe73fadcd3, cache v123). Syntaxe, ordre des commandes et tests simulés Undo texte/styles/champs/aperçu, sauvegarde/relecture, indépendance des guitares et restauration réussis. Vérification du contenu sur main OK ; déploiement web en file d'attente au moment de la vérification. Pas de test tactile/visuel réel.

### 2026-12-26 — Aperçu Manager V1.19
- Encadré : commande contextuelle Gauche / Centre / Droite lorsque la sélection ou le curseur se trouve dans un cadre, masquée hors cadre et en aperçu. Positionnement du cadre entier sur sa propre ligne, largeur ajustée à son contenu, sans modifier l'alignement du texte environnant. Les nouveaux cadres commencent à gauche ; les anciens cadres sans option gardent leur rendu inline jusqu'à un choix explicite. Plusieurs cadres sélectionnés peuvent être alignés ensemble.
- Stockage local `formats.boxAlign` : triplets [début, fin, alignment] (left/center/right), normalisés sur les plages `box` ; décalés lors de l'édition du texte, préservés en cas de découpe/extension et supprimés lorsque le cadre disparaît. Rendu dans l'échantillon, l'aperçu et le texte déplié, compatible avec Undo/Save. À intégrer plus tard au Manager natif.
- Barre de mise en forme : retrait du contour extérieur du bouton □ (le pictogramme carré reste) et du trait noir dans le bouton jaune de surlignage (pastille jaune simple).
- viewer-ios/index.html (62cd423c642576aa9a11104eb8a96ee5920aada4), viewer-ios/sw.js (4400b65b67200b38286f76c54935600b941088d1, cache v124). Syntaxe, tests simulés création, trois positions, cadres indépendants, styles combinés, position du curseur, aperçu, undo, décalage d'offsets, sauvegarde/relecture, suppression/découpe et ancien format réussis. Vérification du contenu sur main OK. Rendu tactile/visuel réel à valider. Android inchangé.

### 2026-12-26 — Aperçu Manager V1.20
- Bouton de la deuxième barre renommé visuellement « ↶ Undo » (avant Save), annulation successive de la dernière action, une à la fois, jusqu'à l'état initial de la session (historique plafonné à 100 étapes). Fonctionne sur texte, gras, cadre, surlignage, alignement, champs de scène et aperçu. Désactivé lorsque l'historique est vide ; le clic ne ferme pas l'éditeur.
- Retrait des mentions « Enregistrement dans ce navigateur uniquement » et « Revenir aux valeurs du Manager », y compris le bouton de restauration globale demandé. Le statut est masqué par défaut ; seuls les retours d'action et erreurs sont affichés lorsqu'ils sont utiles. Enregistrement toujours local ; données déjà modifiées préservées, Android et cloud inchangés.
- viewer-ios/index.html (60e7d5d2bba6cb6baf58ebdfbb1c073fff2287e6), viewer-ios/sw.js (da1051d4c237a7177c6b905ea4c19773f97a5c7b, cache v125). Syntaxe, tests simulés de sept annulations successives (cadre, alignement, gras, surlignage, texte, instrument, tempo) en aperçu, état initial, sauvegarde et réouverture réussis. Vérification du contenu sur main OK. Rendu réel à valider.

### 2026-12-26 — Aperçu Manager V1.21
- La deuxième barre (−/+ B □ surlignage Aperçu Undo Save) et le champ texte/aperçu forment maintenant un seul bloc `.lyrics-text-frame` : bordure commune, séparation fine, aucun espacement vertical entre barre et champ. Les commandes contextuelles d'alignement, l'échantillon et les éventuels messages sont placés au-dessus du bloc afin de ne jamais s'intercaler entre la barre et le champ. Focus du texte toujours visible ; largeur compacte conservée.
- viewer-ios/index.html (647f73fff9d828af429980cafcc3f963692fcd52), viewer-ios/sw.js (271c316ce0f9ed1f11311fb6be320848424563cc, cache v126). Structure HTML adjacente, syntaxe et script identique vérifiés ; contenu sur main vérifié. Test visuel réel à confirmer (navigateur local Chromium indisponible). Aucun changement Android, cloud ni logique d'édition.

### 2026-12-26 — Aperçu Manager V1.22
- Barre flottante contextuelle lors de toute sélection non vide dans le champ texte ET dans l'aperçu : B, □, jaune. Bouton □ (flottant ou fixe) ouvre Gauche/Centre/Droite avant création, annulation du choix possible ; sur cadre existant, réglage ou retrait. Création et alignement en une seule action Undo. Le reste de la barre fixe et les contrôles d'alignement d'un cadre au curseur restent disponibles.
- Positionnement à proximité de la sélection, préférence sous le texte, repli au-dessus selon l'espace, borné au dialogue et au viewport visuel (clavier/scroll/zoom). Miroir invisible pour les coordonnées de sélection du textarea ; Range natif et correspondance des offsets UTF-16 pour l'aperçu. Sélection préservée pendant les clics et restaurée après rendu riche, styles appliqués directement dans l'aperçu et sauvegardés par Save. Masquage lors de la désélection, fermeture et changement de mode. Le menu natif de sélection reste utilisable.
- viewer-ios/index.html (baba3c49127fd73a8d551024736e66e79e92b0ea), viewer-ios/sw.js (6e86965cb058077dc62569d150e6498bf36c2550, cache v127). Syntaxe, tests simulés de sélection en mode éditeur/aperçu, choix de cadre avec Undo atomique, annulation du choix, retrait de cadre, cumul des styles, restauration de sélection après rendu/Undo, sauvegarde/relecture et placement/clipping OK. Vérification du contenu sur main OK. Rendu et sélection tactile réels à vérifier sur Samsung/iPhone (menu natif et poignées de sélection peuvent varier selon le navigateur). Aucun changement Android/cloud.

### 2026-12-26 — Aperçu Manager V1.23
- Appui long (~550 ms) sur un cadre visible dans l'Aperçu ou l'échantillon de mise en forme de l'éditeur (souris/tactile) : menu flottant « Retirer le cadre » + fermeture. Clic droit également pris en charge dans ces vues. Appui court, déplacement (>10 px), scroll ou sortie du mode n'effectuent aucune suppression. Le menu natif de sélection reste disponible hors cadre.
- Suppression du cadre complet ciblé, y compris si l'échantillon ne montre qu'une partie du cadre : seul le range de format `box` et son alignement sont retirés. Texte, gras, surlignage et tous les autres cadres préservés. Une étape Undo, Save local inchangé. Pas d'édition directe depuis la playlist de lecture.
- viewer-ios/index.html (04a8f82bc54122a2e9edadc6fb1b822c177d3c64), viewer-ios/sw.js (66f23244d555f5a67bda66c8a8374f3fecb7cf26, cache v128). Syntaxe, tests simulés appui long, appui court/déplacement, annulation, retrait individuel, échantillon partiel, préservation texte/styles et autres cadres, Undo, Save/relecture OK. Contenu main vérifié. Rendu et gestuelle tactile réelle à confirmer (menu natif variable). Android/cloud inchangés.

### 2026-12-26 — Aperçu Manager V1.24
- Nouvelle interaction du bouton fixe □ : premier clic ouvre le mode visuel Cadre dans le même éditeur, avec tous les encadrés et styles existants visibles ; tracer un rectangle en glissant au doigt/souris (contour pointillé jaune), choisir G/C/D, puis cliquer une seconde fois sur □ pour valider la plage de texte réellement touchée. Un seul Undo pour la création et son alignement. La vue reste en mode Cadre après validation pour contrôler le résultat ; □ sans sélection ou Texte revient à la saisie.
- Un toucher simple sur un cadre existant sélectionne sa plage complète : modifier G/C/D et valider avec □, Retirer pour supprimer uniquement le cadre, ou Texte pour revenir au champ de saisie avec le passage sélectionné. ✕ annule la sélection en attente. Défiler/Tracer alterne entre le défilement tactile et le tracé. Save et Aperçu demandent de valider/annuler un tracé non confirmé avant de changer de mode.
- Le rectangle est converti en plage UTF-16 continue entre les premiers et derniers caractères touchés (intersections des DOM Range, exclusion des sauts de ligne aux extrémités, protection des paires de substitution). Les styles existants, le texte et les autres cadres sont préservés. Le champ de saisie reste un textarea, la vue Cadre permet la gestion visuelle des encadrés sans passer par Aperçu. Les barres flottantes précédentes en sélection de texte/aperçu restent disponibles.
- viewer-ios/index.html (c630e7f626b85c76b70088281df67eddb7b9805d), viewer-ios/sw.js (709bf9c8651bd7691589b0d28d1e82c64b44eec5, cache v129). Syntaxe et tests simulés : affichage cadres existants, glisser dans les deux sens, sélection multi-ligne, rectangle vide, validation atomique, alignement, toucher cadre, retrait, Undo, défilement, retour à la saisie avec sélection, Save/relecture OK. Contenu main vérifié. Tracé tactile et géométrie réelle à valider sur téléphone. Aucun changement Android/cloud.

### 2026-12-26 — Aperçu Manager V1.25
- À la demande de Meryl, suppression complète des encadrés : bouton □, alignements, mode de tracé, menu d'appui long, styles de contour et logique associée. La mise en forme est maintenant limitée au gras B et au surlignage du fond jaune (texte noir), utilisables depuis la barre fixe et la barre flottante dans le champ texte ou directement dans l'aperçu. Sélection + même bouton retire le style. La barre fixe reste collée au texte.
- Compatibilité ascendante : les plages `formats.box` des anciens enregistrements locaux sont réunies aux plages `highlight` lors de la lecture, sans modifier le texte, le gras ni les indications de scène. Les anciens alignements ne sont plus appliqués. Lors du prochain Save, seules les plages `bold` et `highlight` sont enregistrées, sans champs box/boxAlign. Undo, sélection et ajustement des plages après édition conservés.
- viewer-ios/index.html (30c3fb6f1f070704e035422245586aabab5e66c8), viewer-ios/sw.js (0abf30a12f9a9f1343f167e998322ba3e8d0c1ef, cache v130). Syntaxe, absence de références UI obsolètes, tests simulés de migration, rendu sans cadre, surlignage/gras dans l'éditeur et l'aperçu, Undo, Save/relecture, décalage d'offsets et préservation texte/métadonnées réussis. Contenu main vérifié. Rendu réel à valider sur téléphone. Aucun changement Android/cloud.

### 2026-12-26 — Aperçu Manager V1.26
- Ajout de l'italique (bouton I entre B et surlignage) aux barres fixe et flottante, en édition et aperçu. Plages indépendantes `formats.italic` compatibles avec gras et surlignage, rendu dans l'échantillon, l'aperçu et le texte déplié, Undo/Save, correction d'offsets après modification du texte. Les anciennes données sans italic restent compatibles.
- viewer-ios/index.html (c1f01310378d817aeb01a5377c55793887948fc2), viewer-ios/sw.js (efdc1e357324f50f9ecd312b93ef871b8b175e47, cache v131). Syntaxe, tests simulés d'application/retrait dans les deux modes, styles combinés, Undo, Save/relecture, migration/offsets réussis. Contenu main vérifié. Rendu réel à valider. Android/cloud inchangés.

### 2026-12-26 — Aperçu Manager V1.27
- Prolongement du fond jaune jusqu'au bord droit utile sur chaque ligne visuelle dont le dernier texte est surligné. Les mots non sélectionnés restent inchangés ; si un passage non surligné suit sur la même ligne, le jaune ne saute pas par-dessus. Fond continu à angles droits, compatible avec gras/italique et retours à la ligne.
- Couche décorative vide de texte, calculée à partir des DOM Range (lignes réelles, y compris les retours automatiques), recalculée après rendu, zoom et redimensionnement. Dans le texte déplié, l'aperçu et l'échantillon ; aucun changement aux plages enregistrées ni à la sélection/Undo/Save. 
- viewer-ios/index.html (ed9616e4e706ef3c951c66949bafd08100445022), viewer-ios/sw.js (3af109132a05ca468485fec0c627bf6cc57406c5, cache v132). Syntaxe, tests simulés de géométrie (ligne complète, suffixe, fin non surlignée, lignes repliées, styles combinés, sauts de ligne, padding/scroll) OK. Contenu main vérifié. Rendu réel sur téléphone à confirmer. Android/cloud inchangés.

### 2026-12-26 — Aperçu Manager V1.28
- Surlignage : couche de fond jaune désormais derrière les glyphes, sur la hauteur complète des lignes visuelles et raccordée entre lignes adjacentes, pour supprimer les interlignes noirs. Le prolongement à droite reste limité aux lignes dont le dernier texte est surligné ; sélection, texte non surligné et styles combinés préservés.
- Taille d'un bloc jaune : toucher le surlignage dans Aperçu (texte ou bande décorative) sélectionne sa plage entière et propose « Taille » dans la barre flottante. Haut +/− et Bas +/− étendent ou réduisent la plage d'une ligne de texte logique de chaque côté (ou jusqu'à l'extrémité de la ligne partiellement sélectionnée) ; ✓ ferme les commandes. Largeur toujours adaptée au champ ; aucun texte supprimé. Chaque changement est une étape Undo ; Save local. Disponible aussi à partir d'une sélection dans le texte qui recoupe un seul bloc. 
- Bouton aA (min/MAJ) fixe et flottant dans les deux modes : bascule texte sélectionné en majuscules, ou en minuscules s'il est déjà entièrement en majuscules. Les plages gras/italique/surlignage sont remappées, y compris si un caractère change de longueur (par ex. ß→SS). 
- viewer-ios/index.html (605f90bb66fd4ef1d5cacffa42bb6ce259a889ca), viewer-ios/sw.js (4220f09eb504a9fc9b8f7e3caec34417100af489, cache v133). Syntaxe, tests simulés de géométrie sans interligne, ligne vide, texte non sélectionné, toucher, quatre commandes de taille, préservation texte/styles, min/MAJ dans les deux modes, Unicode, Undo/Save/relecture OK. Contenu main vérifié. Rendu/gestuelle réelle à valider sur téléphone. Aucun changement Android/cloud.

### 2026-12-26 — Aperçu Manager V1.29
- Surlignage automatique pleine largeur des refrains dans les textes déjà présents, pour tous les titres/playlist. Repère les entêtes Refrain/Chorus/Hook (variantes numérotées, R:, [R]), exclut pré/post-refrains et autres sections ; repère aussi répétitions exactes du refrain identifié ou, sans repère explicite, le bloc répété dominant (heuristique conservatrice). Ne récupère ni n'ajoute de paroles ; les textes ambigus/non répétés peuvent nécessiter correction manuelle.
- Plages lignes complètes, réunies aux surlignages manuels existants ; gras/italique/indications scène conservés. Défauts calculés à la lecture (cache), aucun snapshot local si uniquement automatique ; `chorusAutoVersion:1` mémorise les modifications manuelles, y compris suppression du surlignage, après Save. Normalisation CRLF avec correspondance exacte des offsets.
- viewer-ios/index.html (ef04384a83265f30aa9b01fa4d628f8d5d6adf69), viewer-ios/sw.js (690f73015bb42cfd768827755e4b9007b310fc6d, cache v134). Syntaxe, tests simulés libellés, frontières, répétitions, exclusion des pré-refrains, styles existants, suppression via override, sauvegarde automatique sans gel du texte, métadonnées et CRLF OK. Contenu main vérifié, déploiement web réussi (run 52018306997). Rendu et identification sur les textes réels à vérifier sur téléphone. Aucun changement Android/cloud ; build Android automatique déclenché par le push échoué.

### 2026-12-27 — Aperçu Manager V1.30
- Éditeur : suppression des cadres et des fonds des trois icônes guitare électrique, acoustique et clavier. État actif via opacité 100 %, inactif atténué, focus clavier conservé ; zones tactiles et numéros noir/rouge inchangés. Dans la playlist, les icônes étaient déjà non encadrées.
- viewer-ios/index.html (913d755a4911a84a90399a46886ea77a25a3c515), viewer-ios/sw.js (22b5834d098dc20fcb3ca31a1d3b9753d7a12bca, cache v135). CSS et syntaxe JS vérifiées, contenu main confirmé, déploiement web réussi (run 52030138313). Rendu sur téléphone à confirmer. Aucun changement Android.

### 2026-12-27 — Aperçu Manager V1.31
- Deux crans d'agrandissement supplémentaires du texte en lecture et dans l'éditeur (48 à 52 px, pas de 2 px ; maximum effectif de l'éditeur adapté au facteur de zoom playlist). Préférences locales, borne du bouton + en lecture et recalcul du surlignage/défilement conservés. Zoom de la playlist et taille compacte des titres en lecture inchangés.
- viewer-ios/index.html (ebac43ad7f6a89312173dc37aade9ebd2bb35481), viewer-ios/sw.js (dc333c71d331c5fda767aa3dbc0f635195fb75aa, cache v136). Syntaxe JS, tests simulés des nouvelles bornes, retour au cran précédent, taille effective et indépendance du zoom playlist OK. Contenu main confirmé, déploiement web réussi (run 52037448863). Rendu téléphone non vérifié. Aucun changement Android.

### 2026-12-27 — Aperçu Manager V1.32
- Bouton T dans la première barre de l'éditeur (avant tempo) : sélecteur natif compact de 12 notes françaises, Do, Do♯, Ré, Ré♯, Mi, Fa, Fa♯, Sol, Sol♯, La, La♯, Si. T signifie aucune note. Le bouton affiche ensuite la note choisie et la note apparaît sans cadre sur la ligne sélectionnée (avant tempo). Pas de mode/intervalle/bémol.
- Champ `stageNote` dans état stage, sauvegarde locale par titre, lecture du champ éventuel Manager, effacement explicite, Undo, détection des modifications et Save. Aucun changement de texte/format/tempo. Pas de changement Android/cloud.
- viewer-ios/index.html (a10ad615fdcd3c6f19ae8217fb5d16056262ff37), viewer-ios/sw.js (059de2d902c8231cd6627b77a73544b0b5f5f352, cache v137). Syntaxe JS, tests simulés des 12 notes, normalisation # en ♯, sauvegarde/lecture/effacement, affichage ligne et conservation métadonnées OK ; contenu main vérifié, déploiement web réussi (run 52037902329). Rendu téléphone non vérifié.

### 2026-12-27 — Aperçu Manager V1.33
- Deux crans de réduction du texte en lecture et édition : minimum de 14 à 10 px (12 et 10), maximum 52 px inchangé, pas 2 px. Plancher effectif de l'éditeur adapté selon facteur playlist (6 px au minimum de zoom playlist). Préférences locales, bornes bouton −, recalcul surlignage/défilement et zoom playlist indépendant conservés.
- viewer-ios/index.html (1596024ff759c417d85e69327d9e3991a7f798de), viewer-ios/sw.js (57c5af9dae16dc952f52083b80896e1a723347e0, cache v138). Syntaxe JS, tests simulés nouvelles bornes, retour au cran supérieur, taille effective, stockage et indépendance du zoom playlist OK ; contenu main vérifié, déploiement web réussi (run 52038457708). Rendu téléphone non vérifié. Aucun changement Android.

### 2026-12-27 — Aperçu Manager V1.34
- Quatre couleurs de surlignage (jaune #f7d129 existant, orange #ffad52, gris clair #bfc4ca, mauve #c8a9ee) dans la barre fixe et la barre flottante en édition et aperçu. Chaque couleur s'étend sur la fin de ligne comme le jaune précédent ; texte noir, couleur conservée lors du redimensionnement haut/bas, Undo et Save. Toucher la même couleur sur une sélection entièrement de cette couleur l'efface ; autre couleur remplace la sélection sans superposition. Jaune automatique des refrains et anciens cadres/surlignages conservés, couleurs manuelles prioritaires. Formats disjoints `highlight`, `highlightOrange`, `highlightGray`, `highlightMauve` avec normalisation, décalage édition, conversion casse, migration CRLF, sauvegarde locale compatibles.
- Sur appareil tactile, barre flottante positionnée au bord visible du champ le plus éloigné de la sélection, tenant compte du visualViewport (clavier), en deux rangées compactes. Sur ordinateur, position proche de la sélection conservée. Le menu natif Copier/Couper n'est pas désactivé : le navigateur ne donne pas sa position, impossibilité de garantir zéro recouvrement sur tous les téléphones. Barre fixe avec palette toujours disponible ; retour à la ligne sur écrans étroits si nécessaire.
- viewer-ios/index.html (7cbe13ce01bafb038d99bebeed1912ccaa5dad7e), viewer-ios/sw.js (3889cd882f4bdfd2543918e5b4a53ca374b1822e, cache v139). Tests simulés syntaxe, migration jaune, remplacement/retrait multicolore, absence de chevauchement, décalage texte, changement casse, rendu span et remplissage tail multicolore, positions tactile haut/bas et ordinateur OK ; contenu main vérifié, déploiement web réussi (run 52040094300). Rendu/sélection natifs sur téléphone non vérifiés. Aucun changement Android/cloud.

### 2026-12-27 — Aperçu Manager V1.35
- Bouton ┄ dans la barre fixe et la barre flottante d'édition/aperçu : insère un marqueur texte `-----` sur sa propre ligne, à la limite du curseur ou après la ligne du passage choisi (sans effacer ni couper le texte, sans ajouter de ligne vide entre deux lignes). Si aucun curseur/sélection en aperçu, insère à la fin. Les lignes composées d'au moins cinq tirets sont rendues en trait horizontal pointillé pleine largeur en lecture/aperçu, indépendant du zoom. Le marqueur reste éditable dans le textarea. Conserve les caractères, plages de styles existantes, Undo/Save et offsets de sélection. Aucun changement Android/cloud.
- viewer-ios/index.html (ce8cee56afb350d30d918a3ddc8e394030aad5c2), viewer-ios/sw.js (3aef6e36aa08c9a7265157df43af68fd221a2969, cache v140). Syntaxe JS et tests simulés insertion début/milieu/fin/sélection, absence de saut vide, décalage exact des formats, rendu marqueur, préservation texte OK ; contenu main vérifié, déploiement web réussi (run 52041604620). Test visuel Chromium non réalisable dans l'environnement (binaire manquant), rendu téléphone à confirmer.

### 2026-12-27 — Aperçu Manager V1.36
- Le bouton ┄ complète désormais la ligne du titre/section avec ` -----` en fin de ligne, sans insertion de retour ligne. Si le curseur est sur la ligne vide juste après le titre, le titre précédent est complété. Une sélection se termine sur la ligne choisie (sans effacement) ; pas de doublon si séparateur déjà présent. Les séparateurs autonomes V1.35 restent possibles et inchangés. Dans le textarea, le marqueur reste texte ; en aperçu/lecture, le titre conserve ses styles et le trait pointillé flexible occupe l'espace restant à droite sur la même ligne, indépendant du zoom. Les plages de format existantes et Undo/Save restent compatibles.
- viewer-ios/index.html (f8e2f5bb5c1c273ed091f2a590c9a13979f22a5f), viewer-ios/sw.js (ea6bd1949b8f77947be26d1932d334fd1ba0062d, cache v141). Syntaxe JS, tests simulés ajout en fin de titre, curseur sur ligne vide, sélection, absence de saut de ligne et doublon, décalage formats, structure titre/trait et conservation exacte du texte, séparateurs anciens OK ; contenu main vérifié, déploiement web réussi (run 52042403854). Rendu téléphone non vérifié. Aucun changement Android/cloud.

### 2026-12-27 — Aperçu Manager V1.37
- Gris de surlignage assombri de #bfc4ca à #92979d (boutons et rendu, texte noir conservé). Les plages grises existantes adoptent automatiquement la nouvelle teinte ; autres couleurs et séparateurs inchangés.
- viewer-ios/index.html (809c8c0875e1b3add5b0b915ef578bc83225ae6d), viewer-ios/sw.js (e25e3b25fc9a77c1e4e2ed2591584155ea97406a, cache v142). Syntaxe JS et contenu main vérifiés, déploiement web réussi (run 52043434395). Rendu téléphone non vérifié. Aucun changement Android.

### 2026-12-27 — Aperçu Manager V1.38
- Gris surlignage encore assombri (#92979d → #7e8389), boutons et toutes plages existantes, texte noir conservé. Autres couleurs inchangées.
- Bandeau principal des actions désormais visible et sticky en lecture texte (bannière synchro toujours masquée ; pied flottant et zoom indépendants conservés). Hauteur du bandeau mesurée pour scroll-margin et défilement borné. Barre haute propre à l'éditeur maintenue, hauteur et position du dialogue mobile adaptées au visualViewport lorsque le clavier s'affiche.
- Medley ciné/cinéma : trait vertical de couleur distincte par morceau à gauche du texte en lecture et aperçu (palette cyclique 8 couleurs) et dans la liste des sous-titres dépliée. Reconnaissance à partir des medleyItems et medleyLyrics existants, éventuellement sauvegarde Manager ; titres numérotés/accentués/avec marqueurs ----- normalisés, correspondances exactes ou parties textuelles enregistrées, en absence de correspondance explicite utilisation de plusieurs titres finissant par ----- hors libellés de sections couplet/refrain/intro. Pas d'ajout ou de modification du texte, pas de recherche extérieure ; limites non identifiées de manière fiable si aucun repère. Traits décoratifs sans texte, recalculés au zoom/resize, offsets de sélection et format préservés.
- viewer-ios/index.html (dea5825490fe9b2185bfc44eedec099f591f3db6), viewer-ios/sw.js (0657180c3addbfbf93dff838af21a55710802e36, cache v143). Syntaxe JS, tests simulés medley titres/parties/backup, titres manuels, non-medley, ignorance des repères absents, coordonnées de traits et visualViewport OK ; contenu main vérifié, déploiement web réussi (run 52045864065). Textes réels et rendu téléphone/clavier à confirmer. Aucun changement Android/cloud.

### 2026-12-27 — Aperçu Manager V1.39
- Palette de surlignage étendue aux 8 teintes exactes du medley ciné (#4cc9f0, #ffab54, #df8ceb, #69d6a5, #f4d45c, #f47781, #859bff, #a6d86e) en plus des 4 couleurs existantes, 12 au total. Barre fixe mobile sur rangée dédiée de 12 cases ; barre flottante grille 2×6. Boutons accessibles au nom de la couleur, mêmes comportements colorisation exclusive, pleine largeur, taille, Undo et Save. Nouvelles clés highlightMedley* dans le format local, anciens surlignages inchangés.
- viewer-ios/index.html (1e42ce1c0a1af1d323c3dae082633653eca00ca3), viewer-ios/sw.js (6deeff53cc6d64957006e1cffb264b35c0781eaa, cache v144). Syntaxe JS, présence 24 boutons, correspondance palette, tests simulés 12 couleurs (application/retrait, absence de chevauchement, stockage/lecture, décalage édition, anciens formats) OK ; contenu main vérifié, déploiement web réussi (run 52046183128). Rendu téléphone non vérifié. Aucun changement Android/cloud.

### 2026-12-27 — Aperçu Manager V1.40
- Gris rétabli à #92979d. Palette réduite aux 4 couleurs initiales + couleurs effectivement utilisées dans le medley Ciné (liste des morceaux et repères du texte réel de l'application), conserve une teinte anciennement utilisée si présente dans le texte en cours pour pouvoir la modifier. Orange et jaune medley quasi identiques fusionnés avec orange #ffad52 et jaune #f7d129 existants ; anciens champs highlightMedleyOrange/Yellow migrés sans perdre de plages, couleurs des traits harmonisées. Grille palette fixe/flottante ajustée au nombre de couleurs actives.
- Navigation permanente en bas à droite pendant la lecture du medley Ciné, distincte du zoom flottant gauche. Boutons précédent/suivant et sélecteur des morceaux repérés (libellés issus des titres existants), bord de la couleur du morceau courant. Défilement vers le début de la partie, sous le bandeau sticky, borné à la zone du medley ; mise à jour lors du défilement manuel, derniers/premiers boutons désactivés, aucun passage automatique au titre de playlist suivant. Cas non identifié : menu désactivé « Aucun repère ». Les textes ne sont pas modifiés et aucune musique n'est lancée.
- viewer-ios/index.html (a9d7b5b646438506105d4da6498e5d2c2da25c1c), viewer-ios/sw.js (12cbfd4135c462a16fe53d2872b1ca6d7808f77b, cache v145). Syntaxe JS, tests simulés palette selon nombre réel, migration alias orange/jaune, titres et couleurs, contexte menu, navigation avant/arrière y compris dernier morceau et scroll borné, masquage hors medley OK ; contenu main vérifié, déploiement web réussi (run 52046931624). Nombre de titres détectés et rendu sur téléphone à confirmer. Aucun changement Android/cloud.

### 2026-12-27 — Aperçu Manager V1.41
- Chaque morceau identifié du Medley Ciné reçoit un fond teinté de sa couleur (18 % d'opacité, pleine largeur et hauteur de la partie), en lecture, aperçu et liste des sous-titres dépliés. Traits verticaux francs conservés. Fonds décoratifs séparés z-index -2, sous les surlignages z-index -1 et le texte ; recalcul des rectangles sur zoom/resize, sans texte ajouté ni modification des plages, de la navigation ou des sauvegardes. Retrait automatique hors medley.
- viewer-ios/index.html (bb605b9b41dd70dca2265132dedf80b0f925dde9), viewer-ios/sw.js (25d414e47e6eedf31964364ea3882b69b7d6dea1, cache v146). Syntaxe JS, tests simulés rectangles contigus, pleine largeur, couleurs alpha et limites OK ; contenu main vérifié, déploiement web réussi (run 52047496340). Rendu téléphone non vérifié. Aucun changement Android/cloud.

### 2026-12-27 — Aperçu Manager V1.42
- Liste + Medley Ciné : Eye of the Tiger affiché en n°1, sans doublon si déjà présent ; les autres titres conservent leur ordre et leurs couleurs existantes, nouveau trait/fond utilise la couleur suivante. Liste/repères/menu/palette cohérents ; navigation vers Eye of the Tiger seulement si titre ou partie déjà disponible dans le texte, sans ajout de paroles, sans modification de la sauvegarde Manager. Repères triés selon leur emplacement réel dans le texte même si ordre du catalogue différent. Alignement des parties existantes préservé ; partie vide si aucun texte associé.
- Bouton 👂 à côté de −/+ en playlist et lecture. Dialogue Notes d'écoute : notes générales et carnet par titre sélectionné, stockage local par code Manager/id (clés séparées des textes). Enregistrement automatique à la saisie, Save/X ferment en sauvegardant ; erreur de stockage signalée, fermeture sans enregistrer seulement après confirmation. Ouverture avec carnet du titre sélectionné ou général si aucun, clavier/visualViewport adaptés. Largeur pied et menu medley ajustée pour éviter recouvrement des trois boutons.
- viewer-ios/index.html (9da94a5d9d6bb8a3d0fd11e69692302da885352f), viewer-ios/sw.js (b83a3c161a417ba543a9a812f8a6386012f66c9f, cache v147). Syntaxe JS, tests simulés ajout/déduplication, maintien des couleurs, repérage du nouveau titre lorsqu'il existe, ordre réel, notes générales/par titre, restauration et gestion d'échec de stockage OK ; contenu main vérifié, déploiement web réussi (run 52048179827). Rendu téléphone et texte réel à confirmer. Aucun changement Android/cloud.

### 2026-12-27 — Aperçu Manager V1.43
- Icône 👂 sans cadre sur la ligne de chaque titre ayant des notes locales non vides (y compris titre grisé/non sélectionné). Clic ouvre directement son carnet sans changer la sélection ni la lecture. Apparition immédiate après saisie, disparaît si notes effacées ou uniquement espaces ; notes générales n'affichent pas d'icône sur les titres. Mise à jour locale et via événement storage si autre onglet. Clés existantes V1.42 conservées.
- viewer-ios/index.html (ccd7a3c70bfd15390357ea3f20da5024e539e0f7), viewer-ios/sw.js (d3cc7d54c2183936cd85741896e2010d6393bd4b, cache v148). Syntaxe JS, tests simulés notes préexistantes, apparition/effacement, notes générales séparées et ouverture directe sans modifier sélection OK ; contenu main vérifié, déploiement web réussi (run 52048449542). Rendu téléphone non vérifié. Aucun changement Android/cloud.

### 2026-12-27 — Aperçu Manager V1.44
- Remplacement des deux icônes de notes d’écoute (pied de page et marques des titres) par un bulldozer jaune à chenilles, pictogramme vectoriel intégré au CSS. Boutons, visibilité conditionnelle, ouverture et clés de stockage des notes inchangés.
- Suppression du bandeau « Modifications locales sur cet appareil » au-dessus des paroles. Les données locales restent conservées. Bandeau supérieur sticky en mode lecture TXT conservé conformément à la demande antérieure ; à confirmer avec l’utilisateur en cas de changement souhaité.
- viewer-ios/index.html et viewer-ios/sw.js (cache v149), commit 60291b5c09661a6f79d3442bc180983a892d8525, branche main. Syntaxe JS vérifiée, contenu GitHub vérifié, déploiement web run 52049101248 terminé avec succès ; rendu téléphone non testé. Aucun changement de code/version Android. Le workflow Build LiveSet APK ignore désormais les pushes ne touchant que viewer-ios/** ou PROJECT_HANDOFF.md (commit d52b1621280ebd873007f07bd0e30f9eceee413b) ; déclenchement manuel et changements Android conservés.
- Rappel à la reprise des tests MIDI (demandé explicitement) : deux switches dédiés du VC-touch pour titre précédent/suivant, proposition CC110/111 sur canal 16, Bluetooth MIDI bidirectionnel. Tester réception des CC sur téléphone, réception du PC par le VC-touch sur Bluetooth, filtrer relâchement/échos. Quand l’app change de titre (même grisé), ouvrir le texte puis envoyer les PC correspondants au VC-touch canal 7, AX8 canal 8 et Alesis Strike MultiPad canal 1. Intégrer dans la future Manager Android après tests ; ne pas multiplier les APK.

### 2026-12-27 — Aperçu Manager V1.45
- Essai uniquement sur la position 04 de la playlist principale : affichage TXT avec taille de police indépendante pour chaque ligne non vide, mesurée sur la largeur réelle du texte formaté (gras/italique), agrandie/réduite à la largeur du cadre sans retour à la ligne. Les lignes vides et les séparateurs en pointillés conservent leur mise en page. Les surlignages sont recalculés ligne par ligne. Recalcul au redimensionnement, zoom −/+ local à l’essai (60 % à 100 % de largeur) ; zoom général et éditeur inchangés. Chanson repérée par position 04, pas par titre ou identifiant ; si la playlist est réordonnée, l’essai suit la nouvelle position 04.
- viewer-ios/index.html et viewer-ios/sw.js, cache v150, main 94cdd6365649226386d756df07c1dbab07f00855. Syntaxe JS et simulation DOM : texte exact, tailles indépendantes, séparateurs, zoom, redimensionnement et retour mode standard vérifiés. Chromium local indisponible : pas de rendu réel vérifié. Déploiement web réussi (run 52049625330), aucun workflow Android déclenché. Aucun changement de données, ni de code Android.

### 2026-12-27 — Aperçu Manager V1.46
- Déplacement des quatre boutons de l’en-tête dans le pied fixe compact, libellés NEXT, FRED, ↻ et CODE. Les raccourcis restent accessibles en TXT ; NEXT/FRED signalent leur sélection et un second clic revient à la principale. Zoom et bulldozer conservés. Version seule (sans titre d’app) et « Viewers On » avec nombre réel dessous, tiret si inconnu. Nom et quantité de titres conservés en playlist, masqués en TXT. En-tête vide retiré ; bannière de synchro reste en playlist seulement. Menu flottant Medley placé au-dessus du pied, espace de défilement ajusté.
- viewer-ios/index.html et viewer-ios/sw.js, cache v151, main 97ffaf534a4989c6084bddec471e9fec8d1a78ce. Syntaxe JS, présence vraie/inconnue, commutation NEXT/FRED/principale et unicité des commandes vérifiées en simulation ; contenu main vérifié, déploiement web réussi (run 52050027864). Rendu téléphone non vérifié. Aucun workflow APK déclenché.

### 2026-12-27 — Aperçu Manager V1.47
- Annulation complète de l’essai auto-fit V1.45 sur le titre 04 (rendu/zoom standard pour tous les titres). Dans l’éditeur, boutons flottants A− / A+ pour la sélection en saisie ou aperçu : pas de 15 % entre 100 % et 220 %, tailles relatives indépendantes par plage, réductibles jusqu’à la taille normale. Plages de taille exclusives entre elles, compatibles gras/italique/surlignages, remappées à la modification du texte, min/maj, séparateur et extrait ; sauvegardées dans les formats locaux existants et intégrées aux snapshots Undo. Échantillon de format en saisie (textarea sans styles partiels), rendu en aperçu et lecture ; pas de changement de taille des autres phrases.
- Truelle à la place du bulldozer dans le pied et sur les titres avec notes. NEXT affiche 2026 en playlist EN COURS, revient à NEXT après retour à la principale ; FRED et autres boutons inchangés.
- viewer-ios/index.html et viewer-ios/sw.js, cache v152, main c913dda5053bdab44cd3317253bf492016d2f948. Syntaxe JS, plages et limites, coexistence styles, redimensionnement de sous-plage, remappages texte/maj/diviseur, conservation après sérialisation, rendu DOM simulé et bascule NEXT/2026 vérifiés. Déploiement web réussi run 52050406013, aucun workflow APK déclenché. Interaction et rendu téléphone non testés.

### 2026-12-27 — Aperçu Manager V1.48
- Bannière synchro visible uniquement à l’ouverture/changement de code ou en cas de problème réseau. Après OK, masquée au bout de 3 secondes ; rafraîchissement automatique toutes les 8 s maintenu silencieusement. Indication hors connexion si cache disponible, OK temporaire lors de la reconnexion. La bannière reste masquée en mode TXT.
- Plein écran web : essai à la première interaction réelle via Fullscreen API (navigationUI hide), pas de réentrée forcée après sortie. Numéro de version en bas cliquable pour entrer/quitter, indicateur ⛶ si API disponible. Manifest PWA display fullscreen ; l'OS/navigateur peut limiter le plein écran ou appliquer le manifest après actualisation de l'installation. Aucun APK.
- viewer-ios/index.html, viewer-ios/manifest.webmanifest et viewer-ios/sw.js, cache v153, main 80f7eafd6926249d6730120ff9b178f126b2a066. Syntaxe JS/JSON, tests simulés minuterie 3 s, polls silencieux, récupération erreurs, reset, interaction plein écran et fallback navigateur non compatible OK ; contenu main vérifié, déploiement web réussi run 52050653207. Comportement réel sur téléphone non vérifié, aucun workflow APK déclenché.

### 2026-12-27 — Aperçu Manager V1.49 / V1.50
- V1.49 : mur de briques inachevé à la place de la truelle (pied et titres ayant des notes), fond noir sans cadre sur les deux pictogrammes de guitare électrique/acoustique en playlist et éditeur. Commit d0e04f38a273fe17d198ccaf378035f4b8a46aad, cache v154 ; déploiement web réussi run 52050892627.
- V1.50 : appui long 480 ms sur une ligne de titre (ou clic droit / menu clavier) ouvre un menu rapide à trois choix d’instruments (électrique, acoustique, clavier), indépendants, ajout/retrait immédiat sauvegardé localement. Un appui normal ouvre le texte comme avant, déplacement/scroll annule l’appui long, clic de relâchement consommé. Aucune modification du texte, notes, tempo, numéros, formats existants ; conversion prudente des éventuelles anciennes sauvegardes texte seules avant création d’un override instrument, erreurs de stockage signalées. Les icônes actives sont visibles également sur les titres non sélectionnés (plus petites), sans changement des autres contrôles de sélection.
- viewer-ios/index.html et viewer-ios/sw.js, cache v155, main f646dda04d5ae513d06b78c7b2b6f4884248aeba. Syntaxe JS, tests simulés appui court/long, défilement, annulation et conservation des sauvegardes/formatages/legacy vérifiés ; contenu main vérifié, déploiement web réussi run 52051158353. Rendu et gestes téléphone non testés, aucun workflow APK déclenché.

### 2026-12-27 — Aperçu Manager V1.51
- Bouton + flottant fixe en bas à droite, affiche/masque le pied complet (barre visible par défaut ; préférence conservée en local, également en TXT). Bouton toujours accessible et indépendant du pied ; recalcul de la hauteur et de l’espace de défilement, menu Medley décalé à gauche du bouton, safe-area prise en compte.
- Ampoule allumée 💡 à la place du mur pour le bouton et les marques de notes, stockage/clics inchangés. Guitares plus grandes et contrastées en playlist et sélection, fond noir sans cadre conservé, acoustique éclaircie.
- viewer-ios/index.html et viewer-ios/sw.js, cache v156, main e168106fa4a2c75ce5e96e6196cf9c01a083179b. Syntaxe JS, tests simulés masquage/réouverture, persistance, hauteur de pied et conservation des clics notes OK ; contenu main vérifié, déploiement web réussi run 52051598571. Rendu téléphone non vérifié, aucun workflow APK déclenché.

### 2026-12-27 — Aperçu Manager V1.52
- Palette fixe des cinq premières couleurs uniquement (jaune, orange, gris, mauve, cyan) dans la barre de l’éditeur et la barre flottante de sélection, y compris medley. Les autres couleurs déjà présentes dans les textes restent sauvegardées, rendues et modifiables via les couleurs proposées ; aucune modification des couleurs des parties du medley.
- viewer-ios/index.html et viewer-ios/sw.js, cache v157, main e674c5752a522a28d2f7ea81cd3a544450f1e9ce. Syntaxe JS et test simulé des deux palettes exactement à 5 boutons OK, contenu main vérifié, déploiement web réussi run 52051847354. Aucun workflow APK déclenché. Rendu téléphone non vérifié.

### 2026-12-27 — Aperçu Manager V1.53
- Fond noir retiré des pictogrammes de guitare électrique/acoustique (playlist, éditeur et menu rapide), fond transparent. Taille agrandie et contraste de la V1.51 conservés ; illustration acoustique inchangée.
- viewer-ios/index.html et viewer-ios/sw.js, cache v158, main 280dd431e2d94e7b37c56214b0a674230b334635. Syntaxe JS et contenu main vérifiés, déploiement web réussi run 52052237250. Rendu téléphone non vérifié, aucun workflow APK déclenché.

### 2026-12-27 — Aperçu Manager V1.54
- Titres grisés : fond gris conservé, texte et numérotation blancs comme les autres, sélection jaune avec texte noir inchangée. Bouton de lecture YouTube rouge ▶ sur tous les titres, même sans lien affecté : lecteur existant pour un lien YouTube fourni, sinon ouverture de la recherche YouTube titre/artiste au clic (choix laissé à l’utilisateur, aucune vidéo devinée). Clic du bouton n’ouvre pas le texte.
- viewer-ios/index.html et viewer-ios/sw.js, cache v159, main a6a97f5361d2f81b08519e701f3f6b8a9350d51f. Syntaxe JS, simulation routage lien fourni/recherche/absence titre, CSS et contenu main vérifiés, déploiement web réussi run 52052793747. Lecture réelle/rendu téléphone non vérifiés, aucun workflow APK déclenché.

### 2026-12-27 — Aperçu Manager V1.55
- Palette de couleurs retirée de la barre d’édition fixe ; les cinq couleurs restent proposées uniquement dans la barre flottante de sélection/surlignage en saisie ou aperçu. B/I, min/maj, séparateur, aperçu, Undo, Save et zoom fixes conservés. Formats enregistrés inchangés.
- viewer-ios/index.html et viewer-ios/sw.js, cache v160, main 17cf0fe0f35a978dd56f72d5ecd87d9b9de428b3. Syntaxe JS, présence d’une seule palette flottante et cohérence des bindings vérifiées, contenu main vérifié, déploiement web réussi run 52053114610. Rendu téléphone non vérifié, aucun workflow APK déclenché.

### 2026-12-27 — Aperçu Manager V1.56 — Protection des modifications locales
- L’utilisateur complète les URL YouTube dans son Manager et veut conserver impérativement ses retouches web. Vérification du code : les payloads synchronisés ne remplacent que le cache serveur ; textes/formats/stage locaux sont enregistrés séparément par code Manager + ID de chanson, et prioritaires au rendu. Modifier les URL de chansons existantes (mêmes IDs et code) ne les écrase pas. Ne pas effacer les données du navigateur, recréer les chansons ou changer de code. Les modifications web ne sont pas encore transférées automatiquement au Manager Android.
- Ajout dans CODE de « Sauvegarder les modifications » : JSON local contenant valeurs brutes exactes des enregistrements paroles/formats/indications de scène (y compris anciennes clés), notes et index ID/titre disponible, uniquement pour le code actuellement connecté. Ni cache cloud, ni accès réseau, ni écriture Manager. Le fichier doit être téléchargé et conservé par l’utilisateur après Save ; l’agent ne peut pas vérifier les données du téléphone.
- « Restaurer une sauvegarde » contrôle format/version/code et clés autorisées ; restaure uniquement les entrées manquantes, n’écrase jamais un conflit (y compris anciennes clés texte vs nouveaux records), confirmation avant écriture, rollback des écritures ajoutées en cas d’erreur. Affichage rafraîchi, données existantes conservées.
- viewer-ios/index.html et viewer-ios/sw.js, cache v161, main ff17024054cae916708ab4750fb3d76c10bdf740. Syntaxe JS, round-trip exact sur données simulées, séparation codes/cache, contrôle fichier, conflits, compatibilité legacy et rollback quota vérifiés ; contenu main vérifié, déploiement web réussi run 52053585155. Aucun workflow APK déclenché. Export réel depuis le Samsung à effectuer par l’utilisateur.


### 2026-12-27 — Aperçu Manager V1.57 — Ajout web, URL, BPM, durée
- Bouton flottant ♪+ à gauche : ouvre le véritable éditeur vide, titre saisissable, paroles et formatage, recherche utilisateur des paroles et BPM (nouvel onglet), bouton YT permettant la recherche puis la saisie, modification ou suppression de l’URL, durée m:ss modifiable. Au Save, titre ajouté à la fin de la playlist active (main/NEXT/FRED), ID stable web local et record séparé. Annuler ne crée aucun titre ; rollback du nouveau record si l’ajout échoue.
- Bouton droit − lorsque pied visible ; + lorsqu’il est masqué. Masque/réaffiche aussi ajout et timer. Bouton ⏱ flottant central, total des durées en bas à droite au-dessus du bouton droit. Addition de tous les titres affichés, y compris grisés. Durées manquantes indiquées par le nombre suivi de ?, saisissables en lot ou via l’éditeur. Utilisation des métadonnées disponibles, récupération de la durée du lecteur existant uniquement lors d’une ouverture vidéo déclenchée par l’utilisateur (pas de chargement automatique de vidéos ni de durées inventées).
- BPM en chiffres plus grands, directement cliquable sur toutes les lignes ; saisie/effacement et recherche dans une fenêtre modale. La mise à jour conserve le record brut et les formats existants. URL/durée et autres champs non modifiés préservés à l’identique lors du Save. URL locale prioritaire sur Manager, vide explicite supprime le lien et revient à la recherche. Nouvelle liste et métadonnées de durée incluses dans l’export CODE/restore sans écrasement ; aucune écriture du Manager.
- viewer-ios/index.html et viewer-ios/sw.js seuls, cache v162, commit 2ba1aa32ad930b1923af6c4590c908d4cfd3b82c. Syntaxe JS, simulation de conservation exacte des formats après URL seule, URL prioritaire/effacement, ajout et données de durée, sauvegarde/restauration round-trip, masquage du pied OK. Contenu main vérifié, déploiement web réussi run 52068870939 ; aucun APK déclenché. Rendu téléphone non vérifié (Chromium local indisponible). Les durées inconnues doivent être renseignées ou obtenues au fil des ouvertures vidéo.


### 2026-12-27 — Aperçu Manager V1.58 — Durées en ligne
- Titre dans l’éditeur (y compris champ de nouveau titre) : police, graisse et échelle du titre normal de la playlist ; affichage majuscules dans le champ sans modifier la valeur saisie.
- Clic sur ⏱ : affiche/masque la durée à côté de chaque titre, remplace le bouton lui-même par le total des durées connues. Second clic rétablit ⏱, retire les durées, aucune fenêtre. Durée inconnue —:—, nombre de durées manquantes indiqué dans le total. Saisie/modification toujours possible dans l’éditeur ; cache des durées YouTube et données locales inchangés. Total actualisé après changement de playlist, sauvegarde et durée reçue du lecteur. Barre du bas masquable comme avant.
- viewer-ios/index.html et viewer-ios/sw.js seuls, cache v163, commit 5782be94c12fa35ce852d44abfc6390b47affab7. Syntaxe JS et test simulé de bascule, valeurs par ligne, total incluant titres grisés, mise à jour et durées manquantes OK ; aucun accès/écriture des textes ou formats. Contenu main vérifié, déploiement web réussi run 52069742176. Aucun APK déclenché. Rendu téléphone non vérifié.


### 2026-12-27 — Aperçu Manager V1.59 — Taille constante des titres
- Même police/taille et même échelle playlist pour tous les titres, sélectionnés ou non, y compris les titres haut/bas lorsqu’un texte est déplié. Variable de zoom des titres indépendante de l’échelle compacte des commandes en mode TXT ; zoom des paroles ne modifie pas les titres. Surbrillance jaune, durée, BPM et commandes inchangés.
- viewer-ios/index.html et viewer-ios/sw.js seuls, cache v164, commit def83b0436bccd4df79892981eed5387507c2a0a. Syntaxe JS, vérification des règles CSS et des deux extrêmes de zoom OK, fichiers main vérifiés, déploiement web réussi run 52069897337. Aucun APK ; données utilisateur inchangées. Rendu téléphone non vérifié.
