import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { getRecipes, PAGE_SIZE } from '../../api/recipesApi'
import { getMealTypeLabel } from '../../data/labels'
import Loader from '../../components/Loader/Loader'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'
import RecipeList from '../../components/RecipeList/RecipeList'
import SearchBar from '../../components/SearchBar/SearchBar'
import RecipeFilters from '../../components/RecipeFilters/RecipeFilters'
import Pagination from '../../components/Pagination/Pagination'

function RecipesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''
  const type = searchParams.get('type') ?? ''
  const page = Math.max(1, Number(searchParams.get('page')) || 1)
  const [recipes, setRecipes] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadRecipes() {
      setLoading(true)
      setError('')

      try {
        const data = await getRecipes({ q, type, page })

        if (ignore) {
          return
        }

        setRecipes(data.recipes)
        setTotal(data.total)
      } catch (e) {
        if (ignore) {
          return
        }

        setError(e.message)
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadRecipes()
    return () => {
      ignore = true
    }
  }, [q, type, page])

  function handleSearch(text) {
    const nextParams = new URLSearchParams()
    const value = text.trim()

    if (value) {
      nextParams.set('q', value)
    }

    setSearchParams(nextParams)
  }

  function handleTypeChange(value) {
    const nextParams = new URLSearchParams()

    if (value) {
      nextParams.set('type', value)
    }

    setSearchParams(nextParams)
  }

  function handlePageChange(value) {
    const nextParams = new URLSearchParams()

    if (q) {
      nextParams.set('q', q)
    } else if (type) {
      nextParams.set('type', type)
    }

    if (value > 1) {
      nextParams.set('page', value)
    }

    setSearchParams(nextParams)
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  let resultText = `Усього рецептів: ${total}`

  if (q) {
    resultText = `За запитом «${q}» знайдено: ${total}`
  } else if (type) {
    resultText = `${getMealTypeLabel(type)}: ${total}`
  }

  return (
    <>
      <h1 className="title">Рецепти</h1>

      <SearchBar key={q} initialValue={q} onSearch={handleSearch} />
      <RecipeFilters
        activeType={q ? '' : type}
        onChange={handleTypeChange}
      />

      {loading && <Loader text="Завантажуємо рецепти..." />}
      {error && <ErrorMessage text={error} />}

      {!loading && !error && (
        <>
          <p className="mb-4">{resultText}</p>

          {recipes.length === 0 ? (
            <div className="notification is-warning is-light">
              Нічого не знайдено.
            </div>
          ) : (
            <RecipeList recipes={recipes} />
          )}

          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={handlePageChange}
          />
        </>
      )}
    </>
  )
}

export default RecipesPage
