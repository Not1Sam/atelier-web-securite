# Atelier Web & Sécurité — Projet React (prêt pour Netlify)

Application React simple (Vite) prête à être partagée avec les participants et déployée gratuitement sur **Netlify**.

## 1. Tester en local
```bash
npm install
npm run dev
```
Ouvrez l'adresse affichée (ex : `http://localhost:5173`).

## 2. Déployer sur Netlify (gratuit, sans carte bancaire)

### Option A — Via GitHub (recommandé)
1. Créez un dépôt GitHub et poussez ce dossier (vérifiez que `.env` n'est **pas** dans Git !).
2. Sur [https://app.netlify.com/start](https://app.netlify.com/start), cliquez sur **Import from Git**.
3. Sélectionnez le dépôt : Netlify détecte automatiquement `netlify.toml` (`npm run build` → dossier `dist`).
4. Cliquez sur **Deploy site**.

### Option B — Glisser-déposer (sans Git)
1. Lancez `npm run build` (génère le dossier `dist`).
2. Glissez-déposez le dossier `dist` sur [https://app.netlify.com/drop](https://app.netlify.com/drop).

## 3. Faire l'exercice de sécurité (D/F → A/A+)
1. Ouvrez votre URL `https://...netlify.app`.
2. Cliquez sur **Vérifier les en-têtes HTTP** (ou scannez sur [https://securityheaders.com](https://securityheaders.com)).
3. Copiez le contenu de `SOLUTION_headers` dans `public/_headers`.
4. Redéployez (`git push` ou nouveau `npm run build` + glisser `dist`).
5. Rechargez sans cache (`Ctrl+Shift+R`) et re-scannez → objectif **A / A+** !
