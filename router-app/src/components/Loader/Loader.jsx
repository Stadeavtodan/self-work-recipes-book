// Індикатор завантаження: смужка Bulma без значення "бігає" сама
function Loader({ text = 'Завантаження…' }) {
    return (
        <div className="py-6">
            <p className="has-text-centered mb-3">{text}</p>
            <progress className="progress is-small is-primary" max="100" />
        </div>
    )
}

export default Loader