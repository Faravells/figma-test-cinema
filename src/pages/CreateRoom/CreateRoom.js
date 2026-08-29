import {NavLink} from "react-router-dom";
import "./style.css"

function CreateRoom() {
    return (
        <div className="create-room">
            <div className="creation-card">
                <h2 className="creation-title">Настройки комнаты</h2>
                <div className="creation-card-block">
                    <label className="creation-label" htmlFor="room-name">Название комнаты</label>
                    <input className="creation-input" type="text" id="room-name" defaultValue="Комната"/>
                </div>
                <div className="creation-card-block">
                    <label className="creation-label" htmlFor="viewer-limit">Максимальное число зрителей</label>
                    <select className="creation-input" id="viewer-limit">
                        <option>Без ограничений</option>
                        <option>1</option>
                        <option>2</option>
                        <option>3</option>
                        <option>5</option>
                        <option>10</option>
                    </select>
                </div>
                <div className="checkbox-group">
                    <input className="creation-checkbox" type="checkbox" id="notifications"/>
                    <label htmlFor="notifications">Включить уведомления о новых зрителях</label>
                </div>
                <NavLink to={'/room'}>
                    <button className="creation-btn">Создать комнату</button>
                </NavLink>
            </div>
        </div>
    )
}

export default CreateRoom;