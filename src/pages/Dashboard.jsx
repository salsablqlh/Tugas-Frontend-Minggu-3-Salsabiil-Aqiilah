import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const [users, setUsers] = useState([]);

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        axios
          .get("https://jsonplaceholder.typicode.com/users")
          .then((res) => {
            setUsers(res.data);
         })
          .catch((err) => {
            console.log(err);
          });
    }, []);

    const logout = () => {
        localStorage.removeItem("isLoggedIn");
        navigate("/");
    };

    return (
        <div className="dashboard">
            <h1>Dashboard</h1>

            <h2>Hai, {user?.nama}! </h2>

            <button onClick={logout}>
                Logout
            </button>

            <h2>Data dari Axios</h2>

            {users.map((user) => (
                <div className="post" key={user.id}>
                    <h3> {user.name}</h3>
                    <p> {user.email}</p>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;