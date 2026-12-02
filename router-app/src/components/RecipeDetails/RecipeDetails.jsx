import { Link } from 'react-router'

// Показує дані одного студента (без завантаження — лише вивід)
function RecipesDetails({ recipe }) {
    const id = recipe.id

    return (
        <>
            <div className="box">
                <article className="media">
                    <div className="media-left">
                        <figure className="image is-128x128">
                            <img className="is-rounded" src={recipe.image} alt={recipe.name} />
                        </figure>
                    </div>

                    <div className="media-content">
                        <h1 className="title">
                            {recipe.name} {recipe.cuisine}
                        </h1>
                        <div className="tags">
                            <span className="tag is-primary is-light">id: {id}</span>
                            <span className="tag is-info is-light">Вік: {recipe.difficulty}</span>
                        </div>
                        <table className="table is-fullwidth is-narrow student-table">
                            <tbody>
                                <tr><th>Університет</th><td>{recipe.rating}</td></tr>
                                <tr><th>Email</th><td>{recipe.prepTimeMinutes}</td></tr>
                                <tr><th>Телефон</th><td>{recipe.cookTimeMinutes}</td></tr>
                            </tbody>
                        </table>
                    </div>
                </article>
            </div>
            {/* Сусідні студенти: змінюється лише :id у тому ж маршруті */}
            <div className="buttons">
                {id > 1 && (
                    <Link to={`/recipes/${id - 1}`} className="button">
                        ← Попередній
                    </Link>
                )}
                <Link to={`/recipes/${id + 1}`} className="button">
                    Наступний →
                </Link>
            </div>
        </>
    )
}

export default RecipesDetails