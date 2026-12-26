import { useState } from 'react';

const CHECKLIST = [
  { id: 1, level: 'Niveau 1', text: 'Mettre le projet sur GitHub (sans fichier .env !).' },
  { id: 2, level: 'Niveau 1', text: 'Déployer sur Netlify et obtenir une URL HTTPS gratuite.' },
  { id: 3, level: 'Niveau 1', text: 'Scanner le site sur securityheaders.com et noter la note de départ.' },
  { id: 4, level: 'Niveau 1', text: 'Copier SOLUTION_headers dans public/_headers, redéployer et viser A / A+.' },
  { id: 5, level: 'Niveau 2', text: 'Emballer l’app avec Docker (image alpine, utilisateur non-root).' },
  { id: 6, level: 'Niveau 3', text: 'Activer le CI/CD GitHub Actions + scan de failles (Trivy).' },
];

const SECURITY_HEADERS = [
  'strict-transport-security',
  'content-security-policy',
  'x-frame-options',
  'x-content-type-options',
  'referrer-policy',
  'permissions-policy',
];

export default function App() {
  const [checked, setChecked] = useState({});
  const [headerReport, setHeaderReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const isHttps = window.location.protocol === 'https:';
  const host = window.location.host || 'localhost';
  const scanUrl = isHttps
    ? `https://securityheaders.com/?q=${encodeURIComponent(window.location.origin)}&followRedirects=on`
    : 'https://securityheaders.com/';

  const toggleItem = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const doneCount = CHECKLIST.filter((item) => checked[item.id]).length;

  const inspectHeaders = async () => {
    setLoading(true);
    try {
      const res = await fetch(window.location.href, { method: 'HEAD', cache: 'no-store' });
      const results = SECURITY_HEADERS.map((name) => ({
        name,
        value: res.headers.get(name),
      }));
      setHeaderReport({ ok: true, results });
    } catch (err) {
      setHeaderReport({
        ok: false,
        message: `Impossible de lire les en-têtes (${err.message}). Utilisez DevTools → Réseau ou securityheaders.com.`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      <div className="container">
        <header className="hero">
          <span className="badge">Atelier Pratique • React + Netlify</span>
          <h1>De localhost à la production</h1>
          <p className="subtitle">
            Déployez cette application React gratuitement, testez sa sécurité en direct et passez votre note d’en-têtes HTTP vers <strong>A / A+</strong>.
          </p>
        </header>

        <section className="card">
          <h2>État de la connexion</h2>
          <div className="stats">
            <div className="stat">
              <span className="stat-label">Protocole</span>
              <span className={`stat-value ${isHttps ? 'ok' : 'warn'}`}>
                {isHttps ? 'HTTPS (sécurisé)' : 'HTTP (local)'}
              </span>
            </div>
            <div className="stat">
              <span className="stat-label">Hôte</span>
              <span className="stat-value">{host}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Progression</span>
              <span className="stat-value ok">
                {doneCount} / {CHECKLIST.length}
              </span>
            </div>
          </div>

          <div className="actions">
            <button type="button" onClick={inspectHeaders} disabled={loading}>
              {loading ? 'Vérification...' : 'Vérifier les en-têtes HTTP'}
            </button>
            <a className="btn-secondary" href={scanUrl} target="_blank" rel="noopener noreferrer">
              Ouvrir securityheaders.com
            </a>
          </div>

          {headerReport && (
            <div className="report">
              {headerReport.ok ? (
                <ul>
                  {headerReport.results.map(({ name, value }) => (
                    <li key={name}>
                      <span className={value ? 'tag pass' : 'tag miss'}>
                        {value ? 'OK' : 'MANQUANT'}
                      </span>
                      <code>{name}</code>
                      <span className="hdr-val">{value || 'non configuré'}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{headerReport.message}</p>
              )}
            </div>
          )}
        </section>

        <section className="card">
          <h2>Checklist de l’atelier</h2>
          <ul className="checklist">
            {CHECKLIST.map((item) => (
              <li key={item.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={Boolean(checked[item.id])}
                    onChange={() => toggleItem(item.id)}
                  />
                  <span className="level">{item.level}</span>
                  <span className={checked[item.id] ? 'done' : ''}>{item.text}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <footer>
          Projet de démonstration — Atelier Hébergement Web, Docker, CI/CD &amp; Sécurité (0 €).
        </footer>
      </div>
    </main>
  );
}
// this is a comment to test the git diff feature