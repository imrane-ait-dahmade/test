const services = [
  {
    title: 'Assistance 7j/7',
    description: 'Un conseiller dédié pour vous accompagner dans toutes vos démarches quotidiennes.'
  },
  {
    title: 'Gestion premium',
    description: 'Organisation de rendez-vous, réservations et suivi administratif personnalisé.'
  },
  {
    title: 'Réponse rapide',
    description: 'Traitement des demandes prioritaires avec des délais optimisés et transparents.'
  }
];

const steps = [
  {
    number: '01',
    title: 'Créer votre demande',
    text: 'Décrivez votre besoin en quelques clics depuis votre espace en ligne.'
  },
  {
    number: '02',
    title: 'Validation par un expert',
    text: 'Notre équipe analyse votre demande et construit une solution adaptée.'
  },
  {
    number: '03',
    title: 'Suivi en temps réel',
    text: 'Recevez les mises à jour et confirmez les actions depuis votre dashboard.'
  }
];

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <p className="badge">Plateforme e-conciergerie</p>
        <h1>Votre assistant personnel pour simplifier votre quotidien</h1>
        <p className="subtitle">
          Centralisez vos demandes, pilotez vos services et échangez avec un concierge dédié en toute simplicité.
        </p>
        <div className="actions">
          <button type="button" className="btn btn-primary">
            Commencer
          </button>
          <button type="button" className="btn btn-secondary">
            Voir une démo
          </button>
        </div>
      </section>

      <section className="cards">
        {services.map((service) => (
          <article key={service.title} className="card">
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </article>
        ))}
      </section>

      <section className="process">
        <h2>Comment ça marche ?</h2>
        <div className="timeline">
          {steps.map((step) => (
            <article key={step.number} className="step">
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
