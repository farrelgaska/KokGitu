function FixesCard({ fixes }) {
  return (
    <article className="result-card fixes-card">
      <span className="card-number" aria-hidden="true">
        02
      </span>
      <h3>Cara Benerinnya</h3>
      <ol>
        {fixes.map((fix) => (
          <li key={fix}>{fix}</li>
        ))}
      </ol>
    </article>
  )
}

export default FixesCard
