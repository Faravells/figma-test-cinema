import {NavLink} from "react-router-dom";
import "./style.css";

function InvitationCode() {
    return (
        <div className="invitation">
            <p className="main-text">Введите ваш код приглашения</p>
            <div className="input-container">
                <input className="input-text" type="text"/>
                <NavLink to={'/room'}>
                    <button className="input-btn">Ввод</button>
                </NavLink>
            </div>
        </div>
    )
}

export default InvitationCode;