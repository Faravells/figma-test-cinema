import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Header from "./components/header/Header";
import Home from "./pages/Home/Home";
import InvitationCode from "./pages/InvitationCode/InvitationCode";
import CreateRoom from "./pages/CreateRoom/CreateRoom";
import "./main.css"
import Room from "./pages/Room/Room";
import Friends from "./pages/Friends/Friends";

function App() {
  return (
    <div className="App">
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/invitation" element={<InvitationCode />} />
                <Route path="/create" element={<CreateRoom />} />
                <Route path="/room" element={<Room />} />
                <Route path="/friends" element={<Friends />} />
            </Routes>
        </Router>
    </div>
  );
}

export default App;