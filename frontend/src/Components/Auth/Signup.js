import React, { useState } from "react";
import axios from "axios";
import styled from "styled-components";

function Signup({ setShowSignup }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "https://ai-expense-tracker-backend-td79.onrender.com/api/v1/register",
                {
                    name,
                    email,
                    password,
                }
            );

            alert("Account created successfully!");

            setShowSignup(false);

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (
        <SignupStyled>
            <div className="auth-card">

                <h1>Expense Tracker</h1>

                <p className="subtitle">
                    Create your account to start tracking your finances
                </p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Create Account
                    </button>

                </form>

                <div className="divider"></div>

                <p className="switch-text">
                    Already have an account?

                    <span
                        onClick={() => setShowSignup(false)}
                    >
                        Sign In
                    </span>

                </p>

            </div>
        </SignupStyled>
    );
}

const SignupStyled = styled.div`
    width:100%;
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    background:linear-gradient(135deg,#eef2ff,#f7f8fc);

    .auth-card{
        width:420px;
        background:white;
        padding:40px;
        border-radius:20px;
        box-shadow:0 15px 40px rgba(0,0,0,.08);
    }

    h1{
        text-align:center;
        color:#4A52FF;
        margin-bottom:10px;
        font-size:2rem;
    }

    .subtitle{
        text-align:center;
        color:#777;
        margin-bottom:30px;
        font-size:.95rem;
    }

    form{
        display:flex;
        flex-direction:column;
        gap:18px;
    }

    input{
        padding:14px 16px;
        border:1px solid #ddd;
        border-radius:10px;
        font-size:15px;
        outline:none;
        transition:.3s;
    }

    input:focus{
        border-color:#4A52FF;
        box-shadow:0 0 0 3px rgba(74,82,255,.15);
    }

    button{
        padding:14px;
        border:none;
        border-radius:10px;
        background:#4A52FF;
        color:white;
        font-size:16px;
        font-weight:600;
        cursor:pointer;
        transition:.3s;
    }

    button:hover{
        background:#353de2;
    }

    .divider{
        width:100%;
        height:1px;
        background:#ececec;
        margin:28px 0 20px;
    }

    .switch-text{
        text-align:center;
        color:#666;
        font-size:.95rem;
    }

    .switch-text span{
        color:#4A52FF;
        font-weight:600;
        cursor:pointer;
        margin-left:6px;
    }

    .switch-text span:hover{
        text-decoration:underline;
    }
`;

export default Signup;