import { Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  return (
    <div className="app">
      <nav className="nav">
        <Link to="/">Login</Link>
        <Link to="/signup">Signup</Link>
      </nav>

      <main className="main">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;


