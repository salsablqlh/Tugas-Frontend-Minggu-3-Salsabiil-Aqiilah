import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = () => {
        const user = JSON.parse(localStorage.getItem("user"));

        if(
            user &&
            email === user.email &&
            password === user.password
        ) {
            localStorage.setItem("isLoggedIn", "true");
            navigate("/dashboard");
        } else {
            alert("Email atau password salah!");
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h1>Login</h1>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button onClick={handleLogin}>
                    Login
                </button>

                <p>
                    Belum punya akun? <Link to="/register">Register</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
        