import {NavLink} from "react-router-dom";
import "./style.css";

function Friends() {
    return (
        <div className="friends-container">
            <NavLink to='/room'>
                <button className="back-button">← В комнату просмотра</button>
            </NavLink>

            <div className="invite-box">
                <h2 className="friends-main">Ваш код приглашения</h2>
                <div className="code-box">
                    <input type="text" value="qwerty123" readOnly/>
                    <button className="copy-button">Скопировать</button>
                </div>
            </div>

            <div className="friends-box">
                <h2 className="friends-main">Ваши друзья</h2>
                <ul className="friends-list">
                    <li>
                        <div><span className="avatar">B</span> Друг 1</div>
                        <button className="invited">✓ Приглашен</button>
                    </li>
                    <li>
                        <div><span className="avatar">C</span> Друг 2</div>
                        <button className="invited">✓ Приглашен</button>
                    </li>
                    <li>
                        <div><span className="avatar">D</span> Друг 3</div>
                        <button className="invite">Пригласить</button>
                    </li>
                    <li>
                        <div><span className="avatar">E</span> Друг 4</div>
                        <button className="invite">Пригласить</button>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Friends;