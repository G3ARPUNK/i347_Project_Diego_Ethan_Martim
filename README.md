# World Clock – Projet i347 (Docker)

Petite application web servie par Node.js qui affiche l'heure actuelle dans plusieurs villes du monde (Zurich, Paris, Londres, New York, Tokyo, etc.). Le projet sert à tester un environnement Docker avec une version **dev** et une version **prod**.

**Auteurs :** Diego, Ethan, Martim

[https://hub.docker.com/repository/docker/mmc2000/i347_project_diego_ethan_martim/general](https://hub.docker.com/r/mmc2000/i347_project_diego_ethan_martim)

## Contenu du projet

| Fichier         | Rôle                                          |
| --------------- | --------------------------------------------- |
| `server.js`     | Serveur HTTP Node.js qui renvoie la page HTML |
| `package.json`  | Informations du projet Node.js                |
| `Dockerfile`    | Image Docker (basée sur `node:22-alpine`)     |
| `compose.yaml`  | Définition des services `dev` et `prod`       |
| `.dockerignore` | Fichiers exclus de l'image                    |

## 1. Installer Docker

### macOS

1. Télécharger **Docker Desktop** : https://www.docker.com/products/docker-desktop/
   (choisir la version _Apple Silicon_ pour les Mac M1/M2/M3/M4, sinon _Intel_).
2. Ouvrir le fichier `.dmg` et glisser Docker dans le dossier **Applications**.
3. Lancer **Docker** depuis les Applications et accepter les conditions.
4. Attendre que l'icône de la baleine dans la barre de menus indique que Docker est démarré.

Alternative avec Homebrew :

```bash
brew install --cask docker
```

### Windows

1. Activer WSL 2 (PowerShell en administrateur) :
   ```powershell
   wsl --install
   ```
   puis redémarrer le PC.
2. Télécharger et installer **Docker Desktop** : https://www.docker.com/products/docker-desktop/
3. Lancer Docker Desktop et attendre qu'il soit démarré.

### Linux (Ubuntu/Debian)

```bash
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER   # utiliser docker sans sudo (se reconnecter ensuite)
```

### Vérifier l'installation

```bash
docker --version
docker compose version
docker run hello-world
```

> **Important :** sur macOS et Windows, Docker Desktop doit être **ouvert** avant d'utiliser les commandes `docker`. Sinon, elles échouent avec une erreur de connexion au daemon.

## 2. Récupérer le projet

```bash
git clone https://github.com/G3ARPUNK/i347_Project_Diego_Ethan_Martim.git
cd i347_Project_Diego_Ethan_Martim
```

## 3. Lancer l'application

Depuis le dossier du projet :

```bash
docker compose up -d --build
```

Cette commande construit l'image et démarre les deux services :

| Service | Mode          | URL                   | Détails                                                        |
| ------- | ------------- | --------------------- | -------------------------------------------------------------- |
| `dev`   | développement | http://localhost:3000 | `node --watch` : le serveur redémarre quand `server.js` change |
| `prod`  | production    | http://localhost:8080 | `node server.js`                                               |

> **Attention :** la version prod est sur le port **8080**, pas 3000.

Pour ne lancer qu'un seul service :

```bash
docker compose up -d --build dev
docker compose up -d --build prod
```

## 4. Commandes utiles

```bash
docker compose ps          # voir l'état des conteneurs
docker compose logs -f     # suivre les logs en direct
docker compose restart     # redémarrer les services
docker compose down        # arrêter et supprimer les conteneurs
```

Après une modification du code, reconstruire l'image :

```bash
docker compose up -d --build
```

## 5. Dépannage

| Problème                                      | Cause probable                        | Solution                                                                        |
| --------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------- |
| `Cannot connect to the Docker daemon`         | Docker Desktop n'est pas lancé        | Ouvrir Docker Desktop et attendre qu'il démarre                                 |
| `port is already allocated`                   | Le port 3000 ou 8080 est déjà utilisé | Arrêter l'autre programme, ou changer le port dans `compose.yaml`               |
| La page ne s'ouvre pas                        | Aucun conteneur lancé                 | Vérifier avec `docker compose ps`, puis relancer `docker compose up -d --build` |
| Page introuvable sur `localhost:3000` en prod | Mauvais port                          | La prod est sur `localhost:8080`                                                |
