import { Button, Toast } from "bootstrap";
import React from "react";
import { useState } from "react";
import { login } from '../api/authApi';
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = await login(username, password);

            if (token) {
                localStorage.setItem("token", token);

                console.log("Login Success");
                navigate("/dashboard");
            } else {
                console.log("Login Failed");
                toast.error("login failed")
            }
        } catch (err) {
            toast.error("login failed")
            console.error(err);
        }
    };

    return (
        <>
            <div className="border border-3 border-primary rounded p-3 bg-light">
                <h2>Login Form</h2>

                <form className="App" onSubmit={handleSubmit} >

                    <div className="d-flex flex-column align-items-center justify-content-around" style={{ height: "100px" }}>
                        <input
                            type="text"
                            placeholder="user"
                            onChange={(e) => setUsername(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <input type="submit" value={"Log in"} style={{ backgroundColor: "#239718" }} />
                </form>
            </div>
        </>
    );
}

export default Login;