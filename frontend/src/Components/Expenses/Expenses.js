import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useGlobalContext } from '../../context/globalContext';
import { InnerLayout } from '../../styles/Layouts';
import ExpenseForm from './ExpenseForm';
import IncomeItem from '../IncomeItem/IncomeItem';

function Expenses() {
    const { expenses, getExpenses, deleteExpense, totalExpenses } = useGlobalContext();
    const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
    );

    useEffect(() => {
        getExpenses();
    }, []);

    const filteredExpenses = expenses.filter((expense) => {
    const expenseMonth =
    new Date(expense.date).getFullYear() +
    "-" +
    String(new Date(expense.date).getMonth() + 1).padStart(2, "0");

    return expenseMonth === selectedMonth;
});

const monthlyExpense = filteredExpenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
);

    return (
        <ExpenseStyled>
            <InnerLayout>
                <header className="page-header">
                    <h1>Expenses</h1>
                    <p className="subtitle">
                        Track and manage your expenses
                    </p>
                </header>

                <div className="total-expense-card">
    <div>
        <span>Expenses for Selected Month</span>
        <p>₹{monthlyExpense.toLocaleString()}</p>
    </div>

    <input
        type="month"
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
        className="month-picker"
    />
</div>

                <div className="expense-content">
                    <div className="form-container">
                        <h3>💸 Add Expense</h3>
                        <ExpenseForm />
                    </div>

                    <div className="list-container">
                        <h3>📋 Expense Records</h3>

                        <div className="scrollable-list">
                             {filteredExpenses.length === 0 ? (
                                <p className="empty-state">
                                    No transaction records detected in current ledger scope.
                                </p>
                            ) : (
                                filteredExpenses.map((expense) => {
                                    const {
                                        _id,
                                        title,
                                        amount,
                                        date,
                                        category,
                                        description,
                                        type
                                    } = expense;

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
                                            deleteItem={deleteExpense}
                                        />
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            </InnerLayout>
        </ExpenseStyled>
    );
}

const ExpenseStyled = styled.div`
    color: #1e1e2f;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

    .page-header {
        margin-bottom: 1rem;

        h1 {
            font-size: 1.6rem;
            font-weight: 700;
            color: #0f0f1a;
        }

        .subtitle {
            color: #6c757d;
            font-size: 0.8rem;
        }
    }

    .total-expense-card {
        background: #ffffff;
        border: 1px solid rgba(0, 0, 0, 0.05);
        border-radius: 10px;
        padding: 0.6rem 1rem;
        margin-bottom: 1rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        .month-picker {
    border: 1px solid rgba(0,0,0,0.1);
    border-radius: 8px;
    padding: 0.4rem 0.7rem;
    font-size: 0.85rem;
    outline: none;
    cursor: pointer;
}

        span {
            font-size: 0.75rem;
            font-weight: 600;
            color: #8c8c9e;
            text-transform: uppercase;
        }

        p {
            font-size: 1.25rem;
            font-weight: 700;
            color: #EC5B5B;
            margin: 0;
        }
    }

    .expense-content {
        display: grid;
        grid-template-columns: 5fr 7fr;
        gap: 1rem;
        align-items: start;

        h3 {
            font-size: 0.85rem;
            font-weight: 700;
            margin-bottom: 0.6rem;
            text-transform: uppercase;
        }

        .form-container,
        .list-container {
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

    & > div,
    .income-item,
    [class*="Item"] {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
        gap: 1rem !important;

        padding: 0.6rem 1rem !important;
        margin: 0 !important;
        border-radius: 8px !important;
        box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.02) !important;
        border: 1px solid rgba(0, 0, 0, 0.04) !important;
        background: #ffffff !important;
    }

    .icon {
        display: none !important;
    }

    .content {
        flex: 1 !important;
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        width: 100% !important;
    }

    .content h5 {
        min-width: 140px !important;
        margin: 0 !important;
        font-size: 1rem !important;
        font-weight: 600 !important;
        color: #EC5B5B !important;
    }

    .inner-content {
        flex: 1 !important;
        display: flex !important;
        align-items: center !important;
        width: 100% !important;
    }

    .text {
        flex: 1 !important;
        display: flex !important;
        align-items: center !important;
        gap: 1rem !important;
        flex-wrap: wrap !important;
    }

    .text p {
        margin: 0 !important;
        font-size: 0.8rem !important;
        font-weight: 600 !important;
        color: #000 !important;
        display: flex !important;
        align-items: center !important;
        gap: 0.2rem !important;
    }

    .btn-con {
        margin-left: auto !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        flex-shrink: 0 !important;
    }

    .btn-con button {
        width: 36px !important;
        height: 36px !important;
        padding: 0 !important;
        border-radius: 50% !important;

        display: flex !important;
        align-items: center !important;
        justify-content: center !important;

        background: rgba(74, 82, 255, 0.1) !important;
        border: 1px solid rgba(74, 82, 255, 0.25) !important;
        transition: all 0.2s ease !important;
    }

    .btn-con button i,
    .btn-con button svg {
        color: #4a52ff !important;
        font-size: 0.9rem !important;
        margin: 0 !important;
    }

    .btn-con button:hover {
        background: #4a52ff !important;
        border-color: #4a52ff !important;
        transform: scale(1.08);
    }

    .btn-con button:hover i,
    .btn-con button:hover svg {
        color: #ffffff !important;
    }

    &::-webkit-scrollbar {
        width: 4px;
    }

    &::-webkit-scrollbar-thumb {
        background: rgba(0, 0, 0, 0.1);
        border-radius: 4px;
    }
}

        .empty-state {
            text-align: center;
            color: #8c8c9e;
            padding: 1.5rem 0;
        }
    }
`;

export default Expenses;