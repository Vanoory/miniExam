import { useState } from 'react'

function SearchBar({ initialValue = '', onSearch }) {
  const [value, setValue] = useState(initialValue)

  function handleSubmit(event) {
    event.preventDefault()
    onSearch(value)
  }

  return (
    <form className="field has-addons mb-5" onSubmit={handleSubmit}>
      <div className="control is-expanded">
        <input
          className="input"
          type="search"
          placeholder="Пошук за назвою"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </div>
      <div className="control">
        <button type="submit" className="button is-dark">
          Знайти
        </button>
      </div>
    </form>
  )
}

export default SearchBar
