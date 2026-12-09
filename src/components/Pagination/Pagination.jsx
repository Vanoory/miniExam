function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) {
    return null
  }

  return (
    <nav className="level mt-5" aria-label="Посторінкова навігація">
      <div className="level-left">
        <button
          type="button"
          className="button is-light"
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
        >
          ← Попередня
        </button>
      </div>

      <div className="level-item">
        {page} з {totalPages}
      </div>

      <div className="level-right">
        <button
          type="button"
          className="button is-light"
          disabled={page === totalPages}
          onClick={() => onChange(page + 1)}
        >
          Наступна →
        </button>
      </div>
    </nav>
  )
}

export default Pagination
