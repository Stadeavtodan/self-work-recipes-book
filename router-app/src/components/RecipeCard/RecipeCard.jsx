import { Link } from 'react-router'

function RecipeCard({ recipe }) {
    return (
        <div className="card recipe-card">
            <div className="card-content">
                <div className="media">
                    <div className="media-left">
                        <figure className="image is-64x64">
                            <img className="is-rounded" src={recipe.image} alt={recipe.name} />
                        </figure>
                    </div>
                    <div className="media-content">
                        <p className="title is-5">
                            {recipe.name} {recipe.cuisine}
                        </p>
                        <p className="subtitle is-6">Вік: {recipe.difficulty}</p>
                    </div>
                </div>
                <p className="is-size-7 has-text-grey">🎓 {recipe.rating}</p>
            </div>

            <footer className="card-footer">
                {/* Посилання на динамічний маршрут /students/:id */}
                <Link to={`/recipes/${recipe.id}`} className="card-footer-item">
                    Детальніше →
                </Link>
            </footer>
        </div>
    )
}

export default RecipeCard