function About() {
    return (
        <section className="about-page">
            <h1>О проекте</h1>
            <div className="about-card">
                <h2>Social Network</h2>
                <p>
                    Учебный проект по React — небольшая социальная сеть,
                    в которой можно публиковать посты, переключать тему
                    оформления, следить за погодой и курсами валют.
                </p>
                <ul className="about-features">
                    <li>📝 Публикация постов с сохранением в localStorage</li>
                    <li>🌓 Переключение светлой и тёмной темы</li>
                    <li>🌤 Прогноз погоды через Open-Meteo</li>
                    <li>💱 Курсы валют ЦБ РФ в реальном времени</li>
                    <li>👤 Профиль с настройкой имени и аватара</li>
                </ul>
            </div>
        </section>
    );
}

export default About;