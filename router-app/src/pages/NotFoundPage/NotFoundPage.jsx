import { Link, useLocation } from "react-router"

function NotFoundPage() {

    const location = useLocation()   // поточна адреса

    return (
        <div className="has-text-centered py-6">
            <h1 className="title">404</h1>
            <p className="subtitle"> Page <code>{location.pathname}</code> not found</p>
            <Link to="/" className="button is-primary">
                To main page
            </Link>
        </div>
    )
}

export default NotFoundPage