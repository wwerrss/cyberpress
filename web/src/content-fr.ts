// French learning content. Applied on top of the English localisation, so
// anything not translated here stays in English.
import type { UiStateSnapshot } from "./types";

const TIER_FR: Record<number, string> = {
  1: "Niveau 1 · Fondations : ordinateur, réseaux et Web",
  2: "Niveau 2 · Linux, outils réseau, Git et Python",
  3: "Niveau 3 · Frontend moderne, terminal et lab 3D",
  4: "Niveau 4 · Rust, WASM, bases de données SQL et backend",
  5: "Niveau 5 · Cybersécurité intermédiaire à avancée",
  6: "Niveau 6 · Créateur de labs, exécuteur local et production",
};

// Indonesian words in the module tags. Technical names are left unchanged.
const TAG_FR: Record<string, string> = {
  FONDASI: "FONDATIONS",
  MEMORI: "MÉMOIRE",
  JARINGAN: "RÉSEAU",
  OTOMASI: "AUTOMATISATION",
  "4 SKENARIO": "4 SCÉNARIOS",
  KRIPTO: "CRYPTO",
  PRODUKSI: "PRODUCTION",
};

interface ModFr {
  title: string;
  subtitle: string;
  analogy_md: string;
  hints: string[];
  quizzes: Record<string, { prompt: string; options: string[]; explanation: string }>;
  flags: Record<string, { title: string; description: string }>;
}

const MODULES_FR: Record<string, ModFr> = {
  "modul-0": {
    title: "Comment fonctionnent les ordinateurs et la mémoire",
    subtitle: "CPU, RAM, stockage, Stack vs Heap et noyau de l'OS — votre passerelle vers Rust et Docker.",
    analogy_md:
      "Imaginez un ordinateur comme une **cuisine professionnelle** : le **CPU** est le chef qui exécute les instructions, la **RAM** est le plan de travail en inox, très rapide (vidé quand le courant est coupé), et le **SSD NVMe / stockage** est la réserve qui conserve les fichiers durablement.\n\nLa RAM contient deux zones : la **Stack** (pile d'assiettes de taille fixe, ultra-rapide — LIFO) et le **Heap** (étagères flexibles pour les données dynamiques comme `String` ou `Vec`). Comprendre la différence entre Stack et Heap est la clé pour maîtriser l'**Ownership de Rust** et l'**isolation des conteneurs Linux / Docker** !",
    hints: [
      "Exécutez `uname -a`, `free -h` ou `lsblk` dans le terminal à droite pour inspecter le matériel de la machine virtuelle.",
      "Lisez `/etc/cpu_audit.txt` avec `cat /etc/cpu_audit.txt` ou examinez la mémoire avec `free -h` pour découvrir le flag du module 0.",
    ],
    quizzes: {
      "q0-1": {
        prompt: "Quel composant sert d'espace de travail temporaire rapide, effacé quand on coupe le courant ?",
        options: ["SSD NVMe", "RAM (mémoire vive)", "Bloc d'alimentation"],
        explanation: "La RAM est une mémoire de travail volatile : rapide pour les programmes actifs, effacée à la coupure du courant.",
      },
      "q0-2": {
        prompt: "Pourquoi est-il essentiel de comprendre Stack vs Heap avant d'apprendre Rust ?",
        options: [
          "Parce que Rust applique des règles d'Ownership à la compilation pour libérer le Heap en toute sécurité, sans Garbage Collector",
          "Parce que Rust fonctionne uniquement avec la mémoire Heap",
          "Parce que la mémoire Stack est stockée sur le disque dur",
        ],
        explanation: "L'Ownership de Rust garantit la sûreté mémoire du Heap dès la compilation, sans pauses de GC.",
      },
    },
    flags: {
      "flag-m0-mem": {
        title: "Inspecter le CPU et la mémoire d'un Linux virtuel",
        description: "Examinez l'architecture du CPU et la RAM dans le terminal du bac à sable (`free -h` / `uname -a`) pour débloquer le flag Fondamentaux du matériel.",
      },
    },
  },
  "modul-1": {
    title: "Domaines, adresses IP, DNS et IP partagée",
    subtitle: "DNS 1.1.1.1, erreur Cloudflare 1003, en-tête HTTP Host et alerte TLS « Non sécurisé » expliqués.",
    analogy_md:
      "Le **DNS** est l'annuaire mondial d'Internet : les humains retiennent des noms comme `cyberpress.lab`, tandis que les routeurs ne composent que des **adresses IP** numériques comme `10.10.2.50`.\n\nSur les CDN modernes (comme Cloudflare), des centaines de sites partagent une même **IP partagée**. Votre navigateur envoie un **en-tête Host** qui indique au réceptionniste le site voulu. Visiter directement une IP partagée sans nom de domaine laisse le réceptionniste perplexe (`Error 1003 Direct IP Access`) et déclenche une alerte TLS `Not Secure` !",
    hints: [
      "Ouvrez le bouton vert **View Site : Comment fonctionne DNS** ou exécutez `nslookup cyberpress.lab` et `curl -i http://10.10.2.50` dans le terminal.",
      "Interrogez l'enregistrement `TXT` de `@` dans le View Site DNS, ou exécutez `dig cyberpress.lab`, pour examiner les réponses DNS et débloquer le flag !",
    ],
    quizzes: {
      "q1-1": {
        prompt: "Pourquoi la visite directe d'une IP partagée Cloudflare renvoie-t-elle souvent l'erreur 1003 ?",
        options: [
          "Parce que la RAM du navigateur est pleine",
          "Parce que sans en-tête Host ni nom de domaine, le CDN ne sait pas quel site de cette IP partagée servir",
          "Parce que le DNS ne fonctionne qu'en Wi-Fi",
        ],
        explanation: "Plusieurs domaines partagent une IP de CDN ; l'en-tête HTTP Host oriente la requête vers le bon serveur d'origine.",
      },
      "q1-2": {
        prompt: "Quel enregistrement DNS associe directement un nom de domaine à une adresse IPv4 ?",
        options: ["Enregistrement A", "Enregistrement MX", "Enregistrement TXT"],
        explanation: "Un enregistrement A associe un nom d'hôte à une adresse IPv4 (AAAA pour IPv6, MX pour les serveurs de messagerie).",
      },
    },
    flags: {
      "flag-m1-dns": {
        title: "Vérifier le DNS et l'en-tête HTTP Host",
        description: "Exécutez `nslookup cyberpress.lab` et testez le routage par en-tête Host avec `curl` pour vérifier la résolution DNS et obtenir le flag du module 1.",
      },
    },
  },
  "modul-2": {
    title: "Ports, TCP vs UDP et règles de pare-feu",
    subtitle: "Les portes de service 22, 80, 443, 2220, 23 — missions pratiques Red Team et Blue Team !",
    analogy_md:
      "Si l'**adresse IP** est l'adresse d'un immeuble, un **port** (`0–65535`) est le numéro d'une porte à l'intérieur : le port `22` pour SSH, `80` pour HTTP, `443` pour HTTPS, et des ports personnalisés comme `2220`.\n\n**TCP** utilise une **poignée de main en 3 temps** fiable (`SYN -> SYN-ACK -> ACK`), tandis qu'**UDP** envoie rapidement des paquets sans connexion (idéal pour le DNS et le streaming). Un **pare-feu** (`UFW`) est le vigile de l'immeuble : il décide quelles portes sont en `ALLOW` (vert), `DENY` (rouge) ou `LOG` (jaune).",
    hints: [
      "Exécutez `scan 10.10.2.50` dans le terminal et regardez les paquets colorés circuler sur la carte de topologie 2D !",
      "Côté Red Team : sondez le port SSH alternatif ouvert (`2220`) ou Telnet (`23`). Côté Blue Team : exécutez `ufw status`, fermez le port `23` et autorisez le port `80` !",
    ],
    quizzes: {
      "q2-1": {
        prompt: "Quel protocole effectue une poignée de main en 3 temps (SYN, SYN-ACK, ACK) pour garantir la livraison des paquets ?",
        options: ["UDP", "TCP", "ICMP"],
        explanation: "TCP garantit une livraison fiable et ordonnée grâce à sa poignée de main en 3 temps.",
      },
      "q2-2": {
        prompt: "Dans notre visualiseur de paquets 2D, que signifie un paquet ROUGE ?",
        options: [
          "Le paquet a été AUTORISÉ et est passé",
          "Le paquet a été BLOQUÉ / REJETÉ par le pare-feu",
          "Le serveur redémarre",
        ],
        explanation: "Vert = autorisé, rouge = bloqué par le pare-feu, jaune = journalisé ou signalé par l'IDS.",
      },
    },
    flags: {
      "flag-m2-red": {
        title: "Red Team : découvrir le port SSH alternatif",
        description: "Scannez `10.10.2.50` et examinez la porte SSH non standard (`2220`) pour récupérer le flag de la bannière Red Team.",
      },
      "flag-m2-blue": {
        title: "Blue Team : durcir le pare-feu du serveur",
        description: "Utilisez les commandes `ufw` pour bloquer l'ancien port Telnet `23` et rétablir le trafic web légitime sur le port `80`.",
      },
    },
  },
  "modul-3": {
    title: "HTTP, HTTPS, en-têtes et WebSockets",
    subtitle: "Codes de statut 200/301/403/404/500, cookies HttpOnly, TLS 1.3 et WebSockets en temps réel.",
    analogy_md:
      "**HTTP** est la conversation entre votre navigateur (client) et un serveur web : vous envoyez une **méthode** (`GET`, `POST`) avec des **en-têtes** et des **cookies**, et le serveur répond par un **code de statut** (`200 OK`, `403 Forbidden`, `404 Not Found`, `500 Server Error`).\n\n**HTTPS** enveloppe cette conversation dans un **chiffrement TLS 1.3**, pour que personne ne puisse l'écouter sur un Wi-Fi public. Les **WebSockets (`WSS`)** transforment la connexion (`101 Switching Protocols`) en un tunnel bidirectionnel en direct, utilisé par les terminaux web et les messageries !",
    hints: [
      "Ouvrez le bouton vert **View Site : Comment fonctionne HTTP** ou exécutez `curl -i https://cyberpress.lab/ws` dans le terminal.",
      "Examinez les en-têtes de la réponse HTTP (`Strict-Transport-Security`, `X-CyberPress-Flag`) ou envoyez `Cookie: role=admin` à `/admin` dans le View Site HTTP.",
    ],
    quizzes: {
      "q3-1": {
        prompt: "Que signifie le code de statut HTTP 403 Forbidden ?",
        options: [
          "La page n'existe pas sur le serveur",
          "Le serveur a compris la requête, mais refuse l'accès faute de droits",
          "La connexion est passée en WebSocket",
        ],
        explanation: "403 signifie un accès interdit, alors que 404 signifie que la ressource est introuvable.",
      },
      "q3-2": {
        prompt: "Pourquoi l'attribut HttpOnly protège-t-il les cookies de session ?",
        options: [
          "Il empêche le JavaScript côté client (et les attaques XSS) de lire document.cookie",
          "Il compresse le cookie de 50 %",
          "Il désactive le chiffrement HTTPS",
        ],
        explanation: "HttpOnly bloque l'accès des scripts aux cookies, ce qui réduit fortement le vol de session par XSS.",
      },
    },
    flags: {
      "flag-m3-http": {
        title: "Inspecter les en-têtes HTTP et le code WebSocket 101",
        description: "Utilisez `curl -i` sur les points d'accès HTTP et WebSocket du lab pour examiner les en-têtes de sécurité TLS et obtenir le flag du module 3.",
      },
    },
  },
  "modul-4": {
    title: "Maîtriser Chrome DevTools",
    subtitle: "Explorez en pratique les onglets Elements, Network, Console, Application, Security et les filtres Wasm.",
    analogy_md:
      "**Chrome DevTools** (`F12`) est un appareil à rayons X pour toute application web : **Elements** montre le HTML/CSS en direct, **Network** enregistre chaque appel d'API et chaque téléchargement de binaire `.wasm`, **Application** expose les cookies et le LocalStorage, et **Security** vérifie les certificats TLS.\n\nLes ingénieurs sécurité et les chasseurs de bug bounty s'en servent chaque jour pour retracer des requêtes d'API cachées, inspecter les en-têtes CSP et déboguer des modules WebAssembly côté client !",
    hints: [
      "Exécutez `devtools inspect` ou `curl -i https://cyberpress.lab/app.wasm` dans le terminal du bac à sable.",
      "Examinez la sortie simulée des en-têtes Network/Wasm pour extraire le flag DevTools du module 4.",
    ],
    quizzes: {
      "q4-1": {
        prompt: "Quel onglet de Chrome DevTools permet d'inspecter en direct les codes HTTP, les en-têtes et les téléchargements `.wasm` ?",
        options: ["Network", "Elements", "Lighthouse"],
        explanation: "L'onglet Network capture toutes les requêtes HTTP/HTTPS, les en-têtes, les corps et les chargements de binaires Wasm.",
      },
      "q4-2": {
        prompt: "Où inspecte-t-on le LocalStorage et les cookies de session dans DevTools ?",
        options: ["Console", "Application", "Performance"],
        explanation: "L'onglet Application gère les cookies, le LocalStorage, le SessionStorage et les Service Workers.",
      },
    },
    flags: {
      "flag-m4-dt": {
        title: "Rayons X DevTools et audit du binaire WASM",
        description: "Examinez le journal d'audit Network et WASM simulé dans le terminal (`devtools inspect`) pour récupérer le flag du module 4.",
      },
    },
  },
  "modul-5": {
    title: "Les bases du terminal Linux",
    subtitle: "Fichiers, dotfiles cachés, `chmod`, `grep`, `find`, pipes `|` et redirection de sortie `>`.",
    analogy_md:
      "Plus de 90 % des serveurs cloud, des conteneurs Docker et des appliances SOC tournent sous **Linux**. Au lieu de cliquer sur des icônes, vous pilotez directement l'OS avec des outils précis : `pwd`, `ls -la`, `cd`, `cat`, `grep` et `find`.\n\nLe vrai super-pouvoir est le **pipe (`|`)** : envoyer la sortie d'une petite commande directement dans une autre (`cat auth.log | grep FAILED`), et ajouter des logs en toute sécurité avec `>>` au lieu de les écraser avec `>` !",
    hints: [
      "Exécutez `ls -la` dans `/home/student` pour révéler les dotfiles cachés qui commencent par `.` !",
      "Combinez `cat` et `grep` avec un pipe (`cat .secret_notes | grep FLAG` ou `grep -r FLAG ~`).",
    ],
    quizzes: {
      "q5-1": {
        prompt: "Quelle option de `ls` révèle les dotfiles cachés (fichiers commençant par `.`) et les permissions ?",
        options: ["ls -la", "ls -c", "ls --hide"],
        explanation: "`-a` affiche les dotfiles cachés et `-l` montre le format long : permissions, propriétaire et taille.",
      },
      "q5-2": {
        prompt: "Quelle est la différence essentielle entre `>` et `>>` en Bash ?",
        options: [
          "`>` écrase le fichier cible ; `>>` ajoute à la fin sans rien perdre",
          "`>` supprime le fichier ; `>>` le chiffre",
          "Ils font exactement la même chose",
        ],
        explanation: "Un seul `>` vide puis écrase ; `>>` ajoute la nouvelle sortie sans perdre les lignes existantes.",
      },
    },
    flags: {
      "flag-m5-linux": {
        title: "Dénicher les dotfiles cachés et filtrer avec des pipes",
        description: "Trouvez les fichiers cachés du répertoire personnel du Linux virtuel et filtrez le jeton secret avec `ls -la`, `cat` et `grep`.",
      },
    },
  },
  "modul-6": {
    title: "Outils réseau et analyse de paquets",
    subtitle: "`ssh`, `curl`, `ping`, `dig`, `nmap` et lecture du 3-Way Handshake TCP (`tcpdump`/Wireshark).",
    analogy_md:
      "Les ingénieurs réseau et les analystes SOC ne devinent jamais : ils mesurent ! `ping` vérifie qu'une machine répond via ICMP, `dig` suit la résolution DNS, `ssh` ouvre des shells distants chiffrés, `nmap` cartographie les ports ouverts dans des labs autorisés, et **`tcpdump` / Wireshark** capturent les paquets bruts sur le réseau.\n\nSavoir lire une capture permet de vérifier un 3-Way Handshake TCP (`SYN`, `SYN-ACK`, `ACK`) et de repérer immédiatement des identifiants en clair ou des balises C2 suspectes.",
    hints: [
      "Exécutez `tcpdump` ou `ping 10.10.2.50` dans le terminal pour inspecter les paquets capturés.",
      "Essayez aussi la mini-app **CyberScan / CVE** ou le **View Site LAN & Ping** pour une analyse visuelle !",
    ],
    quizzes: {
      "q6-1": {
        prompt: "Quelle séquence correspond à un 3-Way Handshake TCP valide dans une capture ?",
        options: ["SYN -> SYN-ACK -> ACK", "ACK -> FIN -> RST", "GET -> POST -> 200"],
        explanation: "Toute connexion TCP s'ouvre avec SYN (client), SYN-ACK (serveur) puis ACK (client).",
      },
      "q6-2": {
        prompt: "Pourquoi ne doit-on scanner des ports (`nmap` / `scan`) QUE sur des labs isolés ou des cibles autorisées ?",
        options: [
          "Un scan non autorisé est illégal et déclenche les alarmes de sécurité / IDS",
          "Parce que nmap ne fonctionne que sans Internet",
          "Parce que TCP interdit le scan de ports",
        ],
        explanation: "La cybersécurité éthique exige une autorisation écrite explicite ou des labs isolés en bac à sable.",
      },
    },
    flags: {
      "flag-m6-pkt": {
        title: "Capturer un 3-Way Handshake TCP",
        description: "Exécutez `tcpdump` dans le terminal du bac à sable pour inspecter les trames du handshake et récupérer le flag d'analyse de paquets.",
      },
    },
  },
  "modul-7": {
    title: "Bases de Git, GitHub et CI/CD",
    subtitle: "Branches, commits propres, `.gitignore`, Pull Requests et GitHub Actions automatisées.",
    analogy_md:
      "**Git** est une machine à remonter le temps pour le code. Au lieu d'enregistrer `projet_final_v2_VRAIMENTFINAL.zip`, Git conserve chaque changement sous forme d'instantanés (**commits**), permet de tester des idées sans risque sur des **branches** séparées, et ignore les secrets et dossiers de build grâce au **`.gitignore`**.\n\nRelié à la **CI GitHub Actions**, chaque push lance automatiquement le formatage, les linters et les tests unitaires avant que votre code n'atteigne la production !",
    hints: [
      "Exécutez `git status`, `git log` et `git workflow` dans le terminal du bac à sable.",
      "Lisez le log simulé de la CI GitHub Actions pour trouver le flag du pipeline vérifié.",
    ],
    quizzes: {
      "q7-1": {
        prompt: "À quoi sert principalement un fichier `.gitignore` dans un dépôt ?",
        options: [
          "Empêcher que les artefacts de build, les caches et les fichiers secrets `.env` soient commités dans Git",
          "Chiffrer l'historique des commits en AES-256",
          "Supprimer automatiquement les anciennes branches GitHub",
        ],
        explanation: "Le `.gitignore` garde le dépôt propre et évite les fuites accidentelles d'identifiants ou d'énormes fichiers de build.",
      },
      "q7-2": {
        prompt: "Que fait l'intégration continue (CI GitHub Actions) à chaque push ?",
        options: [
          "Elle compile, analyse et teste automatiquement pour détecter les bugs tôt",
          "Elle télécharge des paquets au hasard sur le Web",
          "Elle remplace les commits Git",
        ],
        explanation: "La CI vérifie automatiquement le formatage, l'analyse statique (Clippy/TypeScript) et les tests unitaires.",
      },
    },
    flags: {
      "flag-m7-git": {
        title: "Parcours branche, commit et vérification CI",
        description: "Inspectez l'état du dépôt et du pipeline CI avec `git status` et `git workflow` dans le terminal.",
      },
    },
  },
  "modul-8": {
    title: "Bases de Python pour l'automatisation et la sécurité",
    subtitle: "Variables, boucles, analyse de logs de brute-force SSH et scripts de sécurité rapides.",
    analogy_md:
      "**Python** est le couteau suisse de l'automatisation en cybersécurité. Quand un incident laisse 50 000 lignes de logs SSH, un script Python de 10 lignes filtre les échecs de connexion, compte les IP fautives et alerte le SOC en quelques millisecondes.\n\nEssayez à la fois le terminal (`python3 detect_bruteforce.py`) ET le **View Site Mini Code Runner** intégré pour exécuter Python sans risque dans Rust WASM !",
    hints: [
      "Exécutez `python3 detect_bruteforce.py` dans le terminal ou lancez le View Site **Mini Code Runner**.",
      "Repérez l'adresse IP qui a dépassé le seuil d'échecs de connexion SSH pour révéler le flag du module 8.",
    ],
    quizzes: {
      "q8-1": {
        prompt: "Pourquoi les analystes en cybersécurité apprécient-ils Python pour analyser les logs ?",
        options: [
          "Syntaxe lisible, prototypage rapide et riches bibliothèques pour traiter texte, HTTP et logs",
          "Parce que Python se compile directement dans le firmware du BIOS",
          "Parce que les terminaux Linux n'acceptent que Python",
        ],
        explanation: "Python excelle dans les scripts de liaison, l'analyse rapide de logs, les tests d'API HTTP et l'automatisation SOC.",
      },
      "q8-2": {
        prompt: "Quelle est la signature classique d'une attaque par brute-force SSH dans `/var/log/auth.log` ?",
        options: [
          "Des dizaines de `Failed password` rapprochés venant de la même IP en quelques secondes",
          "Une seule connexion SSH réussie par clé",
          "Une requête DNS ordinaire",
        ],
        explanation: "Des échecs d'authentification répétés à haute fréquence depuis une même IP indiquent fortement un brute-force.",
      },
    },
    flags: {
      "flag-m8-py": {
        title: "Détecter un brute-force SSH avec Python",
        description: "Exécutez le script Python d'analyse de logs dans le terminal pour identifier l'IP de l'attaquant et débloquer le flag.",
      },
    },
  },
  "modul-9": {
    title: "Frontend Web moderne et interface Split View",
    subtitle: "HTML sémantique, CSS Grid/Flexbox responsive, DOM en TypeScript, `fetch` et JSON.",
    analogy_md:
      "Une bonne plateforme d'apprentissage semble fluide grâce à l'**ingénierie frontend** : le **HTML** sémantique fournit une structure accessible, **CSS Grid et Flexbox** animent la Split View redimensionnable sur ordinateur comme sur mobile, et **TypeScript** détecte les bugs d'interface avant même qu'un utilisateur clique sur un bouton !",
    hints: [
      "Exécutez `frontend audit` dans le terminal du bac à sable pour inspecter l'architecture DOM et CSS Grid de la Split View.",
      "Lisez le résumé de l'audit pour récupérer le flag du module 9.",
    ],
    quizzes: {
      "q9-1": {
        prompt: "Pourquoi TypeScript est-il préférable au JavaScript seul pour les grandes applications Web interactives ?",
        options: [
          "La vérification statique des types détecte les fautes de propriétés et les bugs de valeurs nulles à la compilation",
          "TypeScript supprime le besoin de CSS",
          "TypeScript s'exécute directement sur le GPU",
        ],
        explanation: "TypeScript vérifie interfaces et types (`tsc --noEmit`) avant la livraison aux navigateurs.",
      },
      "q9-2": {
        prompt: "Quel système de mise en page CSS excelle pour une structure en deux dimensions comme une Split View redimensionnable ?",
        options: ["CSS Grid", "Les tableaux HTML", "Des balises `<br>` en ligne"],
        explanation: "CSS Grid contrôle proprement les colonnes, les lignes, le repli responsive et les panneaux redimensionnables.",
      },
    },
    flags: {
      "flag-m9-fe": {
        title: "Auditer l'architecture Split View et TypeScript",
        description: "Exécutez `frontend audit` dans le terminal du bac à sable pour vérifier la structure sémantique et capturer le flag du module 9.",
      },
    },
  },
  "modul-10": {
    title: "Terminal xterm.js et visualiseur réseau 2D",
    subtitle: "Terminal intégré au navigateur, animation SVG des paquets en temps réel et limites des raw sockets.",
    analogy_md:
      "Les navigateurs fonctionnent dans un bac à sable strict qui interdit les **raw sockets** (pour qu'un site ne puisse pas lancer `nmap` en silence sur votre Wi-Fi !).\n\nCyberPress résout cela proprement en associant **`xterm.js`** et un **canevas de topologie SVG 2D** interactif à un **réseau virtuel Rust WASM** déterministe : des paquets animés instantanés, sans coût serveur et 100 % sans risque !",
    hints: [
      "Exécutez `scan 10.10.2.50` ou `xterm test` dans le terminal et regardez les paquets SVG traverser le pare-feu !",
      "Cliquez sur n'importe quel nœud de la carte de topologie 2D pour l'inspecter !",
    ],
    quizzes: {
      "q10-1": {
        prompt: "Pourquoi une page Web ordinaire ne peut-elle pas envoyer de pings ICMP bruts ou de scans SYN directement en JavaScript ?",
        options: [
          "Le bac à sable du navigateur bloque les raw sockets pour empêcher des sites malveillants d'attaquer votre réseau local",
          "JavaScript ne sait pas lire les adresses IP",
          "Les éléments SVG bloquent le trafic réseau",
        ],
        explanation: "Les navigateurs restreignent les raw sockets par conception ; les réseaux WASM simulés permettent de s'exercer gratuitement et sans risque.",
      },
      "q10-2": {
        prompt: "Quel rôle joue `xterm.js` dans les labs en navigateur ?",
        options: [
          "Il affiche dans le navigateur un émulateur de terminal ANSI rapide et complet",
          "Il compile le code Rust en binaire",
          "Il remplace le noyau Linux",
        ],
        explanation: "`xterm.js` gère l'affichage du terminal, les couleurs ANSI, le curseur et les événements clavier.",
      },
    },
    flags: {
      "flag-m10-vis": {
        title: "Vérifier xterm.js et le canevas de paquets en temps réel",
        description: "Exécutez `xterm test` dans le terminal pour confirmer le rendu ANSI et les événements de paquets en temps réel.",
      },
    },
  },
  "modul-11": {
    title: "Lab matériel 3D interactif multi-scénarios",
    subtitle: "Orbite à 360°, raycasting cliquer-pour-inspecter et assemblage de 4 labs 3D pilotés par les données !",
    analogy_md:
      "Grâce à la géométrie 3D procédurale de **Three.js**, adossée à un **moteur de règles JSON en Rust**, vous inspectez le matériel de près : distinguez les vraies pièces d'un PC de bureau des **leurres** réalistes (bloc secteur de portable, clé USB, GPU MXM de portable) avant de mettre le système sous tension !\n\nCliquez sur **Open 3D Cold Boot Lab** pour assembler les 4 scénarios : **PC de bureau (7+3)**, **réseau de bureau**, **baie serveur 4U** et **station d'analyse forensique de disque**.",
    hints: [
      "Ouvrez l'onglet **3D Lab**, cliquez sur le dossier kraft **Case File** posé sur le bureau pour revoir les pièces et leurs fonctions, et évitez les 3 leurres !",
      "Cliquez sur une pièce du bureau pour zoomer et la sélectionner, cliquez sur son emplacement lumineux dans le boîtier, puis basculez l'interrupteur rouge **POWER** !",
    ],
    quizzes: {
      "q11-1": {
        prompt: "En 3D sur le Web (`Three.js`), quelle technique détecte l'objet 3D sur lequel vous avez cliqué ?",
        options: ["Le raycasting", "L'indexation SQL", "Le cache DNS"],
        explanation: "Le raycasting projette un rayon 3D depuis la caméra à travers le curseur pour trouver les maillages touchés.",
      },
      "q11-2": {
        prompt: "Pourquoi placer un bloqueur d'écriture matériel entre un SSD saisi comme preuve et un poste forensique ?",
        options: [
          "Il bloque toute écriture, pour que le disque original et son empreinte SHA-256 restent intacts à 100 %",
          "Il formate le disque de preuve plus vite",
          "Il accélère le Wi-Fi",
        ],
        explanation: "Préserver la chaîne de possession (Chain of Custody) impose zéro écriture sur la preuve numérique d'origine.",
      },
    },
    flags: {
      "flag-3d-pc": {
        title: "Lab 3D n° 1 : assembler un PC de bureau Ryzen 7",
        description: "Installez les 7 composants essentiels (ignorez les 3 leurres !) et allumez le PC pour démarrer l'écran 3D.",
      },
      "flag-3d-net": {
        title: "Lab 3D n° 2 : assembler la chaîne réseau d'un bureau",
        description: "Reliez Modem fibre -> Routeur central -> Pare-feu -> Switch manageable (évitez le vieux Hub !) puis mettez sous tension.",
      },
      "flag-3d-rack": {
        title: "Lab 3D n° 3 : assembler une baie 4U de data center",
        description: "Montez correctement le panneau de brassage, le serveur Rust 1U, le NAS RAID-10 et l'onduleur (lourd, en bas), puis mettez sous tension.",
      },
      "flag-3d-forensics": {
        title: "Lab 3D n° 4 : assembler une station forensique anti-altération",
        description: "Câblez SSD de preuve -> Bloqueur d'écriture matériel -> Station d'imagerie SHA-256 -> Console air-gapped, puis démarrez.",
      },
    },
  },
  "modul-12": {
    title: "Bases de Rust et tests avec Cargo",
    subtitle: "`cargo`, immutabilité par défaut, `struct`, `enum`, `match`, `Vec`/`HashMap` et `cargo test`.",
    analogy_md:
      "**Rust** combine une vitesse proche du C avec une sûreté stricte à la compilation. Les variables sont **immuables par défaut** (`let x = 5;` : n'ajoutez `mut` que si la modification est voulue), `enum` + `match` vous obligent à traiter tous les cas, et **`cargo test`** offre des tests unitaires intégrés dès le premier jour !",
    hints: [
      "Exécutez `cargo test` dans le terminal du bac à sable pour voir Rust compiler et vérifier les tests unitaires.",
      "Vous pouvez aussi passer par le **View Site Mini Code Runner** -> Rust Sandbox pour tester `println!()` en direct !",
    ],
    quizzes: {
      "q12-1": {
        prompt: "Par défaut en Rust, peut-on réaffecter une variable déclarée avec `let count = 10;` ?",
        options: [
          "Non : les variables sont immuables par défaut, sauf déclaration avec `let mut`",
          "Oui : toutes les variables Rust sont mutables",
          "Seulement à l'intérieur d'une boucle",
        ],
        explanation: "L'immutabilité par défaut évite les modifications d'état accidentelles et rend la concurrence plus sûre.",
      },
      "q12-2": {
        prompt: "Quelle commande compile et exécute tous les tests unitaires d'un projet Rust ?",
        options: ["cargo test", "rustup run-unit", "npm cargo"],
        explanation: "`cargo test` compile et exécute chaque fonction `#[test]` de votre workspace.",
      },
    },
    flags: {
      "flag-m12-rust": {
        title: "Réussir vos premiers tests unitaires Cargo",
        description: "Exécutez `cargo test` dans le terminal du bac à sable pour vérifier que les tests Rust passent et débloquer le flag du module 12.",
      },
    },
  },
  "modul-13": {
    title: "Rust intermédiaire à avancé : Ownership et Tokio",
    subtitle: "Ownership, Borrowing (`&` / `&mut`), Lifetimes, `Option`/`Result`, `Tokio` asynchrone et `tracing`.",
    analogy_md:
      "L'**Ownership** est le joyau de Rust : chaque valeur sur le Heap a **exactement un propriétaire** à la fois. Quand vous la passez par valeur, la propriété est transférée (réutiliser l'ancienne variable provoque l'erreur de compilation `E0382` !).\n\nVous voulez lire sans prendre la propriété ? **Empruntez** la valeur avec `&T` (partagé) ou `&mut T` (mutable exclusif). Avec `Option`/`Result` et `Tokio` asynchrone, Rust élimine les plantages par pointeur nul et les data races avant même le démarrage de votre serveur !",
    hints: [
      "Exécutez `rust borrow-demo` dans le terminal pour déclencher et étudier un vrai diagnostic `E0382` du borrow checker !",
      "Suivez la commande corrective suggérée (`rust borrow-fix`) pour résoudre l'erreur d'ownership et obtenir le flag.",
    ],
    quizzes: {
      "q13-1": {
        prompt: "Qu'est-ce qui provoque l'erreur du compilateur Rust `E0382` (borrow of moved value) ?",
        options: [
          "Utiliser une variable après le transfert de sa propriété ailleurs, sans emprunt (`&`) ni clone",
          "Oublier un point-virgule à la ligne 1",
          "Manquer d'espace disque",
        ],
        explanation: "Une fois la propriété transférée, l'ancienne liaison n'est plus valide : empruntez avec `&` pour continuer à l'utiliser.",
      },
      "q13-2": {
        prompt: "Combien de références mutables (`&mut T`) vers la même donnée peuvent exister en même temps en Rust sûr ?",
        options: ["Une au maximum (`&mut T` est exclusive)", "Un nombre illimité", "Exactement deux"],
        explanation: "Rust autorise soit plusieurs lecteurs `&T`, soit UN seul écrivain `&mut T`, ce qui empêche les data races dès la compilation.",
      },
    },
    flags: {
      "flag-m13-own": {
        title: "Vaincre l'erreur E0382 du Borrow Checker",
        description: "Étudiez `rust borrow-demo` puis appliquez `rust borrow-fix` dans le terminal pour prouver votre maîtrise de l'Ownership.",
      },
    },
  },
  "modul-14": {
    title: "Rust -> WebAssembly (WASM) dans le navigateur",
    subtitle: "`wasm-pack`, `wasm-bindgen` et architecture sans coût serveur : le moteur de CyberPress !",
    analogy_md:
      "**WebAssembly (`WASM`)** est un format d'instructions binaire, portable et isolé, qui s'exécute nativement dans tous les navigateurs modernes à une vitesse proche du natif.\n\nEn compilant notre simulateur en Rust pur (`cyberpress-sim`) avec `wasm-pack` et `wasm-bindgen`, **votre propre navigateur** devient le moteur du lab : **0 $ de facture serveur, aucune limite de temps quotidienne et un démarrage en moins d'une seconde** !",
    hints: [
      "Exécutez `wasm build` dans le terminal pour inspecter le pipeline de compilation release de `wasm-pack`.",
      "Observez la taille du binaire `.wasm` et les options de sûreté (`unsafe_code = \"forbid\"`) pour capturer le flag du module 14.",
    ],
    quizzes: {
      "q14-1": {
        prompt: "Pourquoi compiler le moteur de simulation de CyberPress en Rust WASM supprime-t-il les limites de temps quotidiennes ?",
        options: [
          "Parce que les labs s'exécutent dans le navigateur de chaque apprenant, sans coût de VM cloud par utilisateur",
          "Parce que WASM désactive la sécurité du navigateur",
          "Parce que WASM exige des GPU cloud payants",
        ],
        explanation: "Le WASM côté client passe à l'échelle sans limite sur un hébergement statique comme Cloudflare Pages, sans attendre le démarrage d'une VM.",
      },
      "q14-2": {
        prompt: "Quelle crate génère les liaisons JavaScript/TypeScript pour les fonctions Rust WASM ?",
        options: ["wasm-bindgen", "serde_yaml", "diesel"],
        explanation: "`wasm-bindgen` relie proprement les structures et fonctions Rust à TypeScript/JS.",
      },
    },
    flags: {
      "flag-m14-wasm": {
        title: "Compiler Rust -> WASM : un bac à sable sans coût",
        description: "Exécutez `wasm build` dans le terminal pour inspecter le pipeline de build WASM release et obtenir le flag.",
      },
    },
  },
  "modul-15": {
    title: "Bases de données SQL et backend Rust (Axum)",
    subtitle: "Conception de schéma SQL, requêtes préparées `sqlx`, authentification Argon2id, flags dynamiques et Rate Limiting.",
    analogy_md:
      "Quand une plateforme dépasse le stockage statique du navigateur, **Rust (`Axum` + `sqlx`)** offre une consommation de RAM très faible et une vérification du SQL à la compilation.\n\nTrois règles de sécurité backend non négociables : (1) toujours utiliser des **requêtes paramétrées** (`$1`, `$2`) pour éliminer l'injection SQL, (2) hacher les mots de passe avec **Argon2id + sel aléatoire** (jamais MD5 ni texte en clair), et (3) protéger les endpoints d'authentification par **Rate Limiting** !",
    hints: [
      "Exécutez `sql audit` dans le terminal du bac à sable pour inspecter les requêtes `sqlx` paramétrées et les hachés Argon2id.",
      "Lisez la liste de contrôle backend vérifiée pour capturer le flag du module 15.",
    ],
    quizzes: {
      "q15-1": {
        prompt: "Quel algorithme de hachage de mots de passe est le standard moderne recommandé par l'OWASP ?",
        options: ["Argon2id (avec un sel aléatoire unique)", "MD5 simple", "Encodage Base64"],
        explanation: "Argon2id est gourmand en mémoire et résiste au cassage par brute-force sur GPU/ASIC.",
      },
      "q15-2": {
        prompt: "Comment les requêtes préparées `sqlx` bloquent-elles l'injection SQL ?",
        options: [
          "Elles séparent strictement la syntaxe de la commande SQL des données utilisateur non fiables",
          "Elles cachent le port de la base de données",
          "Elles désactivent les instructions SELECT",
        ],
        explanation: "Les requêtes paramétrées garantissent que la saisie utilisateur n'est jamais interprétée comme du SQL exécutable.",
      },
    },
    flags: {
      "flag-m15-sql": {
        title: "Auditer le schéma SQL, Argon2id et les requêtes préparées",
        description: "Exécutez `sql audit` dans le terminal du bac à sable pour valider les requêtes `sqlx` sûres et la configuration Argon2id.",
      },
    },
  },
  "modul-16": {
    title: "Cryptographie pratique et reconnaissance éthique",
    subtitle: "Triade CIA, hachage SHA-256 vs chiffrement vs Base64, TLS et énumération légale.",
    analogy_md:
      "Les débutants confondent souvent trois outils totalement différents :\n- **Encodage (`Base64`)** : change le format pour le transport, **réversible par n'importe qui SANS clé** (ce n'est PAS de la sécurité !).\n- **Hachage (`SHA-256` / `Argon2id`)** : empreinte numérique à sens unique, **impossible à inverser**, qui prouve l'intégrité d'un fichier.\n- **Chiffrement (`AES-256` / `TLS`)** : verrouille les secrets pour que **seuls les détenteurs de la clé** puissent les déchiffrer !",
    hints: [
      "Lancez le bouton vert **View Site: Visual Cryptography & Cipher** OU exécutez `sha256 cyberpress` et `b64decode` dans le terminal !",
      "Essayez de décoder le chiffre de César `FBEHUSUHVV` (décalage 3) dans le View Site de cryptographie, ou exécutez `recon legal`.",
    ],
    quizzes: {
      "q16-1": {
        prompt: "Lequel de ces procédés est à SENS UNIQUE (impossible à inverser pour retrouver l'entrée d'origine) ?",
        options: ["Le hachage cryptographique SHA-256", "L'encodage Base64", "Le chiffre de César"],
        explanation: "Les hachages cryptographiques comme SHA-256 produisent une empreinte fixe à sens unique pour vérifier l'intégrité.",
      },
      "q16-2": {
        prompt: "Que signifie la triade CIA en sécurité de l'information ?",
        options: [
          "Confidentialité, Intégrité, Disponibilité",
          "Codage, Internet, Antivirus",
          "Cookies, IP, Authentification",
        ],
        explanation: "Confidentialité (secret), Intégrité (données non modifiées) et Disponibilité (accessibles au besoin).",
      },
    },
    flags: {
      "flag-m16-crypto": {
        title: "Lancer une reconnaissance légale, Base64 et un vrai SHA-256",
        description: "Testez `sha256`, `b64decode` et `recon legal` dans le terminal pour valider les bases de la cryptographie.",
      },
    },
  },
  "modul-17": {
    title: "Sécurité Web et OWASP Top 10",
    subtitle: "Injection SQL, XSS, IDOR et phishing : attaquez de façon éthique en Red Team, puis corrigez en Blue Team !",
    analogy_md:
      "L'**OWASP Top 10** répertorie les failles les plus dangereuses du Web : l'**injection SQL** (concaténation de requêtes non assainies), le **XSS** (injection de JavaScript dans les pages) et l'**IDOR** (changer `?id=2` pour lire la facture privée d'un autre utilisateur).\n\nIci vous portez **les deux casquettes** : prouvez d'abord le risque sans danger dans le lab (**Red Team**), puis corrigez les endpoints Rust/Axum (**Blue Team**), et disséquez de vrais e-mails de phishing dans notre **View Site Phishing Inspector** !",
    hints: [
      "Exécutez `owasp test` dans le terminal pour auditer les endpoints vulnérables du lab (Red Team), puis `owasp patch all` (Blue Team) !",
      "Lancez aussi **Investigate: Phishing Inspector (1)(2)(3)** pour inspecter les domaines usurpés, les en-têtes Reply-To et les pièces jointes malveillantes.",
    ],
    quizzes: {
      "q17-1": {
        prompt: "Remplacer `/api/invoice/1042` par `/api/invoice/1043` et voir les données privées d'un autre client est un exemple de :",
        options: [
          "IDOR (référence directe non sécurisée à un objet / contrôle d'accès défaillant)",
          "Mise en cache DNS",
          "Blocage d'écriture matériel",
        ],
        explanation: "L'IDOR survient quand le backend ne vérifie pas que l'utilisateur authentifié possède bien l'objet demandé.",
      },
      "q17-2": {
        prompt: "Quelle est la meilleure défense contre le Cross-Site Scripting (XSS) réfléchi ou stocké ?",
        options: [
          "Échappement HTML selon le contexte + Content-Security-Policy (CSP) stricte + cookies HttpOnly",
          "Renommer le fichier HTML",
          "Encoder l'URL en Base64",
        ],
        explanation: "Échapper les sorties non fiables et imposer une CSP empêche l'exécution des scripts injectés.",
      },
    },
    flags: {
      "flag-m17-red": {
        title: "Red Team : auditer les vulnérabilités du lab OWASP",
        description: "Exécutez `owasp test` dans le terminal pour identifier les failles SQLi, XSS et IDOR de l'application de test isolée.",
      },
      "flag-m17-blue": {
        title: "Blue Team : corriger SQLi, XSS et IDOR",
        description: "Appliquez les correctifs de défense en profondeur (`owasp patch all`) dans le bac à sable pour sécuriser les trois endpoints.",
      },
    },
  },
  "modul-18": {
    title: "Dépannage Linux, Docker et Firecracker",
    subtitle: "Réparation façon SadServers, audit PrivEsc `sudo -l`, filtrage sortant anti-cryptomineur et MicroVM Firecracker.",
    analogy_md:
      "La sécurité en production consiste à garder les serveurs sains sous pression : repérer les cryptomineurs clandestins qui consomment 100 % du CPU, auditer les chemins d'élévation de privilèges risqués avec `sudo -l`, et verrouiller les conteneurs avec `--cap-drop ALL` et un pare-feu sortant strict.\n\nPour du code multi-tenant non fiable, les **MicroVM Firecracker** (écrites en **Rust**) donnent à chaque lab son propre noyau Linux léger en environ 125 ms !",
    hints: [
      "Exécutez `ps aux`, `sudo -l` et `docker audit` dans le terminal pour localiser le processus mineur clandestin !",
      "Tuez le mineur (`kill 666` / `egress block`) et inspectez aussi les métadonnées de preuve dans le **View Site Forensics EXIF/PDF**.",
    ],
    quizzes: {
      "q18-1": {
        prompt: "Pourquoi les bacs à sable cloud préfèrent-ils les MicroVM Firecracker (écrites en Rust) à Docker à noyau partagé pour des utilisateurs non fiables ?",
        options: [
          "Chaque MicroVM dispose d'un noyau invité isolé grâce à la virtualisation matérielle KVM, et démarre en ~125 ms",
          "Les MicroVM désactivent complètement le réseau",
          "Docker ne peut pas exécuter de binaires Linux",
        ],
        explanation: "Les conteneurs à noyau partagé sont vulnérables aux évasions par le noyau ; les MicroVM KVM ajoutent une barrière d'isolation matérielle.",
      },
      "q18-2": {
        prompt: "Qu'affiche `sudo -l` sur un système Linux ?",
        options: [
          "Les commandes que l'utilisateur courant peut exécuter avec des privilèges élevés (`root`)",
          "La liste des ports TCP ouverts",
          "Les cookies récents du navigateur",
        ],
        explanation: "Auditer `sudo -l` révèle les règles NOPASSWD trop permissives qui pourraient permettre une élévation de privilèges.",
      },
    },
    flags: {
      "flag-m18-ops": {
        title: "Expulser le mineur clandestin et durcir le trafic sortant du conteneur",
        description: "Trouvez et arrêtez le cryptomineur simulé, puis verrouillez les règles de sortie depuis le terminal.",
      },
    },
  },
  "modul-19": {
    title: "Créateur de labs et exécuteur de labs local",
    subtitle: "Concevez vos propres topologies réseau et flags en direct en Rust WASM, et comprenez les exécuteurs locaux en CLI.",
    analogy_md:
      "La vraie maîtrise arrive quand on passe de **résoudre** des labs à les **construire** ! Dans le **Custom Lab Builder**, vous définissez vos nœuds réseau, vos règles de pare-feu (`ALLOW`/`DENY`/`LOGALLOW`), vos bannières de services et votre `FLAG{...}`, puis vous les injectez directement dans le simulateur Rust WASM en direct !\n\nPour les labs Linux natifs avancés, un **exécuteur de labs local en CLI Rust** permet de lancer des conteneurs hors ligne sur son propre matériel, sans frais cloud.",
    hints: [
      "Ouvrez l'onglet **🛠 BUILDER** dans le panneau de droite, personnalisez une topologie (DMZ ou Honeypot) et cliquez sur **RUN IN RUST WASM** !",
      "Exécutez `runner check` dans le terminal pour vérifier l'architecture de l'exécuteur local et capturer le flag du module 19.",
    ],
    quizzes: {
      "q19-1": {
        prompt: "Quel avantage un exécuteur de labs local en CLI Rust apporte-t-il aux apprenants avancés ?",
        options: [
          "Il lance de vrais conteneurs isolés hors ligne sur leur ordinateur, sans frais cloud à l'heure",
          "Il supprime les images Docker locales",
          "Il contourne automatiquement les pare-feu",
        ],
        explanation: "Un exécuteur local déporte les lourdes charges de VM et de conteneurs sur le matériel local tout en restant 100 % gratuit.",
      },
      "q19-2": {
        prompt: "Que représente une règle `LOGALLOW` dans notre Custom Lab Builder ?",
        options: [
          "Le trafic passe tout en déclenchant un log de détection IDS jaune",
          "Le trafic est supprimé silencieusement",
          "Le serveur s'éteint",
        ],
        explanation: "LOGALLOW modélise une surveillance IDS/honeypot où les sondes suspectes sont journalisées pour les analystes SOC.",
      },
    },
    flags: {
      "flag-m19-builder": {
        title: "Activer un lab personnalisé et vérifier l'exécuteur local",
        description: "Lancez un lab personnalisé en Rust WASM puis exécutez `runner check` dans le terminal pour débloquer le flag du module 19.",
      },
    },
  },
  "modul-20": {
    title: "Mise en production : plateforme CyberPress v1.0",
    subtitle: "Reverse proxy HTTPS (Cloudflare/Caddy), sauvegardes de base, indices progressifs, éthique légale et sécurité de l'IA.",
    analogy_md:
      "Publier de façon responsable une académie de cybersécurité exige une **défense en profondeur** : TLS 1.3 automatique via **Cloudflare / Caddy**, sauvegardes chiffrées automatisées, **mentions légales** strictes et **garde-fous pour l'IA agentique** (à tester concrètement dans **OrbitCyber AI Agent + Inspector Trace** !).\n\nTerminez l'audit final de mise en production pour obtenir votre **certification de fin de parcours CyberPress** !",
    hints: [
      "Exécutez `release check` dans le terminal pour vérifier TLS, sauvegardes, Rate Limiting et conformité légale.",
      "Ouvrez aussi l'onglet **🤖 AI** (`OrbitCyber AI Agent + Inspector Trace`) pour tester les garde-fous contre le Prompt Injection !",
    ],
    quizzes: {
      "q20-1": {
        prompt: "Pourquoi placer Caddy ou Cloudflare devant un service Web améliore-t-il la sécurité en production ?",
        options: [
          "Certificats HTTPS/TLS automatiques, absorption des DDoS et en-têtes de sécurité centralisés",
          "Cela remplace les tests unitaires",
          "Cela désactive l'authentification",
        ],
        explanation: "Un reverse proxy termine proprement le TLS, ajoute des en-têtes de sécurité et protège le serveur d'origine.",
      },
      "q20-2": {
        prompt: "Comment un garde-fou d'IA agentique éthique doit-il réagir à un Prompt Injection qui tente d'extraire le system prompt caché ?",
        options: [
          "Bloquer l'appel d'outil non autorisé, consigner la tentative dans Inspector Trace et refuser proprement",
          "Afficher immédiatement tous les secrets",
          "Désactiver la journalisation",
        ],
        explanation: "Les garde-fous en profondeur vérifient les limites des outils et bloquent les attaques qui détournent les consignes.",
      },
    },
    flags: {
      "flag-m20-prod": {
        title: "Certification CyberPress de mise en production",
        description: "Exécutez `release check` dans le terminal du bac à sable pour valider le flag d'audit final de production.",
      },
    },
  },
};

export function applyFrench(state: UiStateSnapshot): void {
  for (const m of state.modules) {
    const tier = TIER_FR[m.tier_num];
    if (tier) m.tier = tier;
    m.mode_tags = m.mode_tags.map((tag) => TAG_FR[tag] ?? tag);
    const fr = MODULES_FR[m.id];
    if (!fr) continue;
    m.title = fr.title;
    m.subtitle = fr.subtitle;
    m.analogy_md = fr.analogy_md;
    m.hints = fr.hints;
    for (const q of m.quizzes) {
      const tr = fr.quizzes[q.id];
      if (tr) {
        q.prompt = tr.prompt;
        q.options = tr.options;
        q.explanation = tr.explanation;
      }
    }
    for (const f of m.flags) {
      const tr = fr.flags[f.id];
      if (tr) {
        f.title = tr.title;
        f.description = tr.description;
      }
    }
  }
}
