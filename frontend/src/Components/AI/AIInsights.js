import React, { useState } from "react";
import axios from "axios";
import { useGlobalContext } from "../../context/globalContext";
import styled from "styled-components";

function AIInsights() {
    const { incomes, expenses } = useGlobalContext();

    const [loading, setLoading] = useState(false);
    const [insights, setInsights] = useState("");

    const generateInsights = async () => {
        setLoading(true);

        try {
            const res = await axios.post(
                "https://ai-expense-tracker-backend-td79.onrender.com/api/v1/ai-insights",
                {
                    incomes,
                    expenses
                }
            );

            setInsights(res.data.insights);

        } catch (err) {
            alert("Unable to generate AI insights.");
        }

        setLoading(false);
    };

    return (
        <Container>

            <button
                className="ai-btn"
                onClick={generateInsights}
            >
                ✨ Generate AI Insights
            </button>

            {loading && (
                <div className="card">
                    Generating insights...
                </div>
            )}

            {insights && (
    <div className="card">
        <h3>🤖 AI Financial Insights</h3>

        <div className="ai-text">
            {insights}
        </div>
    </div>
)}

        </Container>
    );
}

const Container = styled.div`

    .ai-btn{
        width:100%;
        margin:1rem 0;
        padding:.9rem;
        border:none;
        border-radius:12px;
        background:#4a52ff;
        color:white;
        cursor:pointer;
        font-size:15px;
        font-weight:600;
    }

    .ai-btn:hover{
        background:#3942e6;
    }

    .card{
        background:white;
        border-radius:16px;
        padding:1rem;
        margin-bottom:1rem;
        border:1px solid #e7e7e7;
        box-shadow:0 2px 10px rgba(0,0,0,.05);
    }

    h3{
        margin-bottom:10px;
    }

    .ai-text{
    white-space: pre-wrap;
    line-height: 1.8;
    font-size: .95rem;
    color:#555;
}

`;

export default AIInsights;