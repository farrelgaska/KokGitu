function ExplanationCard({ summary, cause }) {
  return (
    <article className="result-card explanation-card">
      <span className="card-number" aria-hidden="true">
        01
      </span>
      <h3>Ini Kenapa?</h3>
      <p>{summary}</p>
      <div className="cause-block">
        <h4>Kemungkinan biang kerok</h4>
        <p>{cause}</p>
      </div>
    </article>
  )
}

export default ExplanationCard
