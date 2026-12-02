import { Link } from 'react-router'

function HomePage() {
    return (
        <>
            <section className="hero is-primary mb-5">
                <div className="hero-body">
                    <p className="title">Recipes' catalog</p>
                    <p className="subtitle">
                        Навчальний застосунок для теми «Маршрутизація в React»
                    </p>
                    <Link to="/recipes" className="button is-light">
                        Check recipes →
                    </Link>
                </div>
            </section>

            <div className="columns">
                <div className="column">
                    <div className="box">
                        <p className="heading">Маршрут</p>
                        <p className="title is-5"><code>/recipes</code></p>
                        <p>Список студентів з пошуком і сторінками.</p>
                    </div>
                </div>
                <div className="column">
                    <div className="box">
                        <p className="heading">Маршрут</p>
                        <p className="title is-5"><code>/recipes/:id</code></p>
                        <p>Сторінка одного студента. <code>id</code> береться з адреси.</p>
                    </div>
                </div>
                <div className="column">
                    <div className="box">
                        <p className="heading">Маршрут</p>
                        <p className="title is-5"><code>/about</code></p>
                        <p>Вкладені маршрути: вкладки всередині сторінки.</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomePage