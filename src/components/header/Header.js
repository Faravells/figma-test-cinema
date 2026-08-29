import {NavLink} from "react-router-dom";
import "./style.css";

function Header() {
    return (
        <div className="header">
            <NavLink to="/" className="logo">
                <p>⌘</p>
            </NavLink>
            <button className="login-btn">Войти</button>
        </div>
    )
}

export default Header;