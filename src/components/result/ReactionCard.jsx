function ReactionCard({ reaction }) {
  return (
    <article className="result-card reaction-card">
      <span className="card-number" aria-hidden="true">
        03
      </span>
      <h3>Kata-kata KokGitu</h3>
      <blockquote>“{reaction}”</blockquote>
    </article>
  )
}

export default ReactionCard
