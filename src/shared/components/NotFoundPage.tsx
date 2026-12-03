import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="page-content compact-page">
      <div className="page-eyebrow">ERREUR 404</div>
      <h1>Cette page n'existe pas.</h1>
      <p className="page-intro">
        L'adresse demandée ne correspond à aucune route SOPHIA.
      </p>
      <Link className="primary-link" to="/">
        Retour à l'accueil
      </Link>
    </div>
  )
}
