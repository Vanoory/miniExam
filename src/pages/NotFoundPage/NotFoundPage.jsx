import { Link, useLocation } from 'react-router'

function NotFoundPage() {
  const location = useLocation()

  return (
    <div className="has-text-centered py-6">
      <h1 className="title">404</h1>
      <p className="subtitle">
        Сторінку <code>{location.pathname}</code> не знайдено
      </p>
      <Link to="/" className="button is-primary">
        На головну
      </Link>
    </div>
  )
}

export default NotFoundPage
