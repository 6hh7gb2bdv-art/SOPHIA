export default function HomePage() {
  return (
    <div className="page-content">
      <div className="page-eyebrow">VOTRE ESPACE DE MÉMOIRE</div>
      <h1>Construire une mémoire maîtrisée.</h1>
      <p className="page-intro">
        Apprendre les méthodes, construire vos systèmes et entraîner votre
        mémoire, étape après étape.
      </p>
      <section className="pillar-grid" aria-label="Les trois piliers de SOPHIA">
        <article className="pillar-card">
          <span className="card-index">01</span>
          <h2>Apprendre</h2>
          <p>
            Comprendre les principes et progresser dans les méthodes
            mnémotechniques.
          </p>
          <span className="card-arrow" aria-hidden="true">
            ↗
          </span>
        </article>
        <article className="pillar-card">
          <span className="card-index">02</span>
          <h2>Construire</h2>
          <p>
            Créer des palais, des itinéraires et des systèmes d'encodage
            personnels.
          </p>
          <span className="card-arrow" aria-hidden="true">
            ↗
          </span>
        </article>
        <article className="pillar-card">
          <span className="card-index">03</span>
          <h2>Mémoriser</h2>
          <p>
            Placer, rappeler et réviser des contenus dans des sessions
            structurées.
          </p>
          <span className="card-arrow" aria-hidden="true">
            ↗
          </span>
        </article>
      </section>
      <section className="foundation-panel">
        <div>
          <span className="panel-kicker">SOCLE EN CONSTRUCTION</span>
          <h2>Un espace, trois gestes, une progression.</h2>
        </div>
        <p>
          Le socle de l'application est initialisé. Les parcours pédagogiques et
          les outils de mémorisation seront intégrés progressivement selon la
          feuille de route.
        </p>
      </section>
      <footer className="page-footer">
        SOPHIA <span>—</span> ART DE LA MÉMOIRE <span>·</span> VERSION 0.1.0
      </footer>
    </div>
  )
}
