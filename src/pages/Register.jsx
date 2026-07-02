import React from "react";
import '../App.css'

function Register() {

    return (
        <>
            <h2>Register Form</h2>

            <div className="register-box">
                <form className="App" >
                    <input
                        type="email"
                        placeholder="Email"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                    />

                    <input type="submit" style={{ backgroundColor: "#a1eafb" }} />
                </form>
            </div>
        </>
    );
}

export default Register;