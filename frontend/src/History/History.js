import React, { useState } from 'react'
import styled from 'styled-components'
import { useGlobalContext } from '../context/globalContext';

function History() {
    // Access incomes and expenses directly from the context
    const { incomes, expenses } = useGlobalContext();

    const [search, setSearch] = useState("");

    // Combine all transactions and sort them by date (newest first)
    // Make sure your objects have a 'createdAt' field
    const allTransactions = [...incomes, ...expenses].sort((a, b) => {
        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    // Search through the entire combined history
    const filteredHistory = allTransactions.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <HistoryStyled>
            <h2>All Transactions</h2>

            <input
                type="text"
                placeholder="Search all transactions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
            />

            {filteredHistory.map((item) => {
                const { _id, title, amount, type } = item;

                return (
                    <div key={_id} className="history-item">
                        <p
                            style={{
                                color:
                                    type === "expense"
                                        ? "red"
                                        : "var(--color-green)",
                            }}
                        >
                            {title}
                        </p>

                        <p
                            style={{
                                color:
                                    type === "expense"
                                        ? "red"
                                        : "var(--color-green)",
                            }}
                        >
                            {type === "expense"
                                ? `-${amount <= 0 ? 0 : amount}`
                                : `+${amount <= 0 ? 0 : amount}`}
                        </p>
                    </div>
                );
            })}
        </HistoryStyled>
    );
}

const HistoryStyled = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;

    .search-input{
        padding: 0.8rem;
        border-radius: 10px;
        border: 2px solid #ddd;
        outline: none;
        font-size: 1rem;
    }

    .history-item{
        background: #FCF6F9;
        border: 2px solid #FFFFFF;
        box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
        padding: 1rem;
        border-radius: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
`;

export default History;