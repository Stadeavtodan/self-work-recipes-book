function RecipesPage() {
    return(
        <>
            {loading && <Loader text="Завантажуємо студентів…" />}
            {error && <ErrorMessage text={error} />}

            {!loading && !error && (
                <>
                    <p className="mb-4 has-text-grey">
                        {q ? `За запитом «${q}» знайдено: ${total}` : `Усього студентів: ${total}`}
                    </p>

                    {recipes.length === 0 ? (
                        <div className="notification is-warning is-light">Нікого не знайдено.</div>
                    ) : (
                        <StudentList students={recipes} />
                    )}
                </>
            )}
        </>
    )
}

export default RecipesPage