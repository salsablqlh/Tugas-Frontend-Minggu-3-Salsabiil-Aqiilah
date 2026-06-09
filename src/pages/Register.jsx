import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
    const [nama, setNama] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = () => {
        const user = {
            nama,
            email,
            password,
        };

        localStorage.setItem("user", JSON.stringify(user));
        alert("Registrasi berhasil!");
        navigate("/");
    
    };

    return (
        <div className="container">
            <div className="card">
                <h1>Register</h1>

                <input
                    type="text"
                    placeholder="Nama Lengkap"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                />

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

                <button onClick={handleRegister}>
                    Register
                </button>

                <p>
                    Sudah punya akun? <Link to="/">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
