import {NavLink} from "react-router-dom";
import "./style.css";

function Room() {
    return (
        <div className="room-container">
            <div className="video-player">
                <img src="home-alone-logo.png" alt="Home Alone" className="video-placeholder"/>
            </div>
            <div className="bottom-panel">
                <div className="viewers">
                    <h3>Зрители</h3>
                    <ul>
                        <li>
                            <span className="avatar">A</span>Вы
                        </li>
                        <li>
                            <span className="avatar">B</span>Друг 1
                        </li>
                        <li>
                            <span className="avatar">C</span>Друг 2
                        </li>
                    </ul>
                    <NavLink to={'/friends'}>
                        <button>Пригласить друзей</button>
                    </NavLink>
                </div>
                <div className="playlist">
                    <h3>Плейлист комнаты "Комната 1"</h3>
                    <div className="movie">
                        <img src="home-alone-2.jpg" alt="Home Alone 2"/>
                        <div className="movie-info">
                            <strong>Один дома 2</strong>
                            <p>Американский рождественский комедийный фильм 1992 года режиссёра Криса Коламбуса.</p>
                        </div>
                    </div>
                    <div className="movie">
                        <img src="home-alone-3.jpg" alt="Home Alone 3"/>
                        <div className="movie-info">
                            <strong>Один дома 3</strong>
                            <p>Американский семейный комедийный фильм 1997 года производства и авторства Джона
                                Хьюза.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Room;