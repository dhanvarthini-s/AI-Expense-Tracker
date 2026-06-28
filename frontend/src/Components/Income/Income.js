import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useGlobalContext } from '../../context/globalContext';
import { InnerLayout } from '../../styles/Layouts';
import Form from '../Form/Form'; 
import IncomeItem from '../IncomeItem/IncomeItem';

function Income() {
    const { incomes, getIncomes, deleteIncome, totalIncome } = useGlobalContext();
    const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
    );

    useEffect(() => {
        getIncomes();
    }, []);

    const filteredIncomes = incomes.filter((income) => {
    const incomeMonth =
    new Date(income.date).getFullYear() +
    "-" +
    String(new Date(income.date).getMonth() + 1).padStart(2, "0");

    return incomeMonth === selectedMonth;
});

const monthlyIncome = filteredIncomes.reduce(
    (total, income) => total + Number(income.amount),
    0
);

    return (
        <IncomeStyled>
            <InnerLayout>
                <header className="page-header">
                    <h1>Income</h1>
                    <p className="subtitle">Track all your income sources</p>
                    
                </header>

                <div className="total-income-card">
    <div>
        <span>Income for Selected Month</span>
        <p>₹{monthlyIncome.toLocaleString()}</p>
    </div>

    <input
        type="month"
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
        className="month-picker"
    />
</div>

                <div className="income-content">
                    <div className="form-container">
                        <h3>📥 Add Income</h3>
                        <Form />
                    </div>
                    <div className="list-container">
                        <h3>📋 Income Records</h3>
                        <div className="scrollable-list">
                            {incomes.length === 0 ? (
                                <p className="empty-state">No transaction records detected in current ledger scope.</p>
                            ) : (
                                filteredIncomes.map((income) => {
                                    const { _id, title, amount, date, category, description, type } = income;
                                    return (
                                        <IncomeItem
                                            key={_id}
                                            id={_id}
                                            title={title}
                                            description={description}
                                            amount={amount}
                                            date={date}
                                            type={type}
                                            category={category}
                                            indicatorColor="transparent"
                                            deleteItem={deleteIncome}
                                        />
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            </InnerLayout>
        </IncomeStyled>
    );
}

const IncomeStyled = styled.div`
    color: #1e1e2f;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

    .page-header {
        margin-bottom: 1rem;
        h1 { font-size: 1.6rem; font-weight: 700; color: #0f0f1a; letter-spacing: -0.3px; }
        .subtitle { color: #6c757d; font-size: 0.8rem; }
    }

    .total-income-card {
        background: #ffffff;
        border: 1px solid rgba(0, 0, 0, 0.05);
        border-radius: 10px;
        padding: 0.6rem 1rem;
        margin-bottom: 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .month-picker{
    border: 1px solid rgba(0,0,0,0.1);
    border-radius: 8px;
    padding: 0.4rem 0.7rem;
    font-size: 0.85rem;
    outline: none;
    cursor: pointer;
}

        span { font-size: 0.75rem; font-weight: 600; color: #8c8c9e; text-transform: uppercase; letter-spacing: 0.5px; }
        p { font-size: 1.25rem; font-weight: 700; color: #2ECC71; margin: 0; }
    }

    .income-content {
        display: grid;
        grid-template-columns: 5fr 7fr;
        gap: 1rem;
        align-items: start;

        h3 { font-size: 0.85rem; font-weight: 700; color: #0f0f1a; margin-bottom: 0.6rem; text-transform: uppercase; letter-spacing: 0.3px; }

        .form-container, .list-container {
            background: #ffffff;
            border: 1px solid rgba(0, 0, 0, 0.05);
            border-radius: 12px;
            padding: 0.8rem;
        }

        .scrollable-list {
            max-height: 350px;
            overflow-y: auto;
            padding-right: 0.2rem;
            display: flex;
            flex-direction: column;
            gap: 0.4rem;

            & > div, .income-item, [class*="Item"] {
                display: flex !important;
                align-items: center !important; 
                justify-content: flex-start !important; /* Change to flex-start */
                gap: 1.5rem !important;
                
                padding: 0.6rem 1rem !important;
                margin: 0 !important;
                border-radius: 8px !important;
                gap: 0.8rem !important;
                box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.02) !important;
                border: 1px solid rgba(0, 0, 0, 0.04) !important;
                background: #ffffff !important;

                .icon { display: none !important; }

                .content {
                    flex: 1 !important;
                    display: flex !important;
                    flex-direction: row !important; /* Ensure it stays in a row */
                    align-items: center !important;
                    justify-content: fl !important; /* CHANGE: This aligns items to the left */
                    gap: 1.5rem !important; /* Adds space between title and amount */
                    
                    h5 {
                        font-size: 1.0rem !important;
                        font-weight: 600 !important;
                        margin: 0 !important;
                        color: #2ECC71 !important;
                        min-width: 120px; /* Optional: ensures titles align consistently */
                    }

                    .inner-content {
                        display: flex !important;
                        align-items: center !important;
                        gap: 1rem !important;
                        margin: 0 !important;
                        
                        p {
                            margin: 0 !important;
                            font-size: 0.8rem !important;
                            color: #000000 !important;
                            font-weight: 600 !important;
                            display: flex !important;
                            align-items: center !important;
                            gap: 0.2rem !important;
                        }
                    }
                }

                .btn-con {
                    
                    padding: 0 !important;
                    display: flex !important;
                    align-items: center !important;
                    flex-shrink: 0 !important;

                    button {
                        width: 32px !important;
                        height: 32px !important;
                        background: rgba(74, 82, 255, 0.1) !important; 
                        border: 1px solid rgba(74, 82, 255, 0.25) !important;
                        padding: 0 !important;
                        border-radius: 50% !important;
                        display: flex !important;
                        align-items: center !important;
                        justify-content: center !important;
                        transition: all 0.2s ease;

                        i, svg { color: #4a52ff !important; font-size: 0.85rem !important; }

                        &:hover {
                            background: #4a52ff !important;
                            border-color: #4a52ff !important;
                            i, svg { color: #ffffff !important; }
                        }
                    }
                }
            }
            &::-webkit-scrollbar { width: 4px; }
            &::-webkit-scrollbar-thumb { background: rgba(0, 0, 0, 0.1); border-radius: 4px; }
        }
        .empty-state { text-align: center; color: #8c8c9e; font-size: 0.8rem; padding: 1.5rem 0; }
    }
`;

export default Income;