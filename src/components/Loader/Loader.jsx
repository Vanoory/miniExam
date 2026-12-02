function Loader({ text = 'Завантаження' }) {
  return (
    <div className="has-text-centered py-5">
      <progress className="progress is-primary" />
      <p>{text}</p>
    </div>
  )
}

export default Loader
