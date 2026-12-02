import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { getRecipeById } from '../../api/recipesApi'
import RecipeDetails from '../RecipeDetails/RecipeDetails'
import Loader from '../Loader/Loader'
import ErrorMessage from '../ErrorMessage/ErrorMessage'

function RecipePage() {
    const { id } = useParams()       // "5" з адреси /students/5
    const navigate = useNavigate()   // перехід з коду
    const [recipe, setRecipe] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Завантажуємо заново щоразу, коли змінюється id
    useEffect(() => {
        async function load() {
            setLoading(true)
            setError('')
            try {
                const data = await getRecipeById(id)
                setRecipe(data)
            } catch (e) {
                setError(e.message)
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [id])
    return (
        <>
            <nav className="breadcrumb" aria-label="breadcrumbs">
                <ul>
                    <li><Link to="/">Головна</Link></li>
                    <li><Link to="/recipes">Студенти</Link></li>
                    <li className="is-active"><a aria-current="page">Студент #{id}</a></li>
                </ul>
            </nav>

            <div className="buttons">
                <button type="button" className="button is-light" onClick={() => navigate(-1)}>
                    ← Назад
                </button>
                <button type="button" className="button is-light" onClick={() => navigate('/')}>
                    На головну
                </button>
            </div>

            {loading && <Loader text="Завантажуємо студента…" />}
            {error && <ErrorMessage text={error} />}
            {!loading && !error && recipe && <RecipeDetails recipe={recipe} />}
        </>
    )
}

export default RecipePage