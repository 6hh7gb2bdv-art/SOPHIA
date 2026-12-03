type PlaceholderPageProps = { title: string }

export default function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="page-content compact-page">
      <div className="page-eyebrow">ESPACE SOPHIA</div>
      <h1>{title}</h1>
      <p className="page-intro">
        Cet espace est défini dans l'architecture fonctionnelle. Son parcours
        sera construit dans une étape dédiée.
      </p>
    </div>
  )
}
