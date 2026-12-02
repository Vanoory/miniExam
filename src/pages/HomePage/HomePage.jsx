import { Link } from 'react-router'

function HomePage() {
  return (
    <>
      <section className="hero is-primary mb-5">
        <div className="hero-body">
          <p className="title">Книга рецептів</p>

          <Link to="/recipes" className="button is-light">
            Переглянути рецепти
          </Link>
        </div>
      </section>

      <div className="columns">
        <div className="column">
          <div className="box">
            <p className="heading">Рецепти</p>
            <p>Рецепти для щоденного приготування.</p>
          </div>
        </div>
        <div className="column">
          <div className="box">
            <p className="heading">Інгредієнти</p>
            <p>У рецептах вказані потрібні інгредієнти.</p>
          </div>
        </div>
        <div className="column">
          <div className="box">
            <p className="heading">Приготування</p>
            <p>Кожен рецепт має опис приготування страви.</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default HomePage
