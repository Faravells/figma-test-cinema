import "./style.css"
import info from "./info.svg";
import {NavLink} from "react-router-dom";

function Home() {
    return (
        <div className="home-page">
            <div className="home-hero">
                <h1 className="home-main-text">Смотрите фильмы вместе с друзьями</h1>
                <p className="home-sub-text">Регистрация не нужна</p>
                <div className="btn-container">
                    <NavLink to="/create">
                        <button className="home-btn primary">Создать комнату</button>
                    </NavLink>
                    <NavLink to="/invitation">
                        <button className="home-btn secondary">Ввести код приглашения</button>
                    </NavLink>
                </div>
            </div>
            <section className="faq-section">
                <h2>Популярные вопросы</h2>
                <div className="faq-container">
                    <div className="faq-item">
                        <img src={info} alt="info" className="icon"/>
                        <div>
                            <h3 className="faq-main">Как смотреть вместе?</h3>
                            <p className="faq-sub">Нажмите кнопку “Создать комнату”, выберите что посмотреть и поделитесь ссылкой с другом.</p>
                        </div>
                    </div>
                    <div className="faq-item">
                        <img src={info} alt="info" className="icon"/>
                        <div>
                            <h3 className="faq-main">Сколько комнат я могу создать?</h3>
                            <p className="faq-sub">Без регистрации у вас сохраняется только одна комната.</p>
                        </div>
                    </div>
                    <div className="faq-item">
                        <img src={info} alt="info" className="icon"/>
                        <div>
                            <h3 className="faq-main">Есть ли ограничение на количество людей?</h3>
                            <p className="faq-sub">В настоящее время жестких ограничений на количество людей, кроме устанавливаемых пользователем, нет.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home;