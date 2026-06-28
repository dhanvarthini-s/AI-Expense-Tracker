import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useGlobalContext } from '../../context/globalContext';
import { InnerLayout } from '../../styles/Layouts';
import { dollar } from '../../utils/Icons';
import Chart from '../Chart/Chart';
import AIInsights from "../AI/AIInsights";
function Dashboard() {
    const {
        totalExpenses,
        incomes,
        expenses,
        totalIncome,
        totalBalance,
        getIncomes,
        getExpenses
    } = useGlobalContext();

    const [budgetLimit, setBudgetLimit] = useState(20000);
    const [isEditingBudget, setIsEditingBudget] = useState(false);
    const [tempBudget, setTempBudget] = useState(budgetLimit);

    useEffect(() => {
        getIncomes();
        getExpenses();
    }, []);

    const totalTransactions = incomes.length + expenses.length;
    const avgIncome = incomes.length > 0 ? (totalIncome() / incomes.length).toFixed(2) : 0;
    const avgExpense = expenses.length > 0 ? (totalExpenses() / expenses.length).toFixed(2) : 0;

    const categoryTotals = {};
    expenses.forEach((expense) => {
        const category = expense.category || "Other";
        categoryTotals[category] = (categoryTotals[category] || 0) + expense.amount;
    });

    const topCategory = Object.keys(categoryTotals).length > 0
        ? Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]
        : ["None", 0];

    const currentExpenses = totalExpenses();
    const remainingBudget = budgetLimit - currentExpenses;
    const isOverBudget = currentExpenses > budgetLimit;

    // Get strictly the 3 most recent transactions across both income and expenses
    const recentActivity = [...incomes.map(i => ({...i, type: 'income'})), ...expenses.map(e => ({...e, type: 'expense'}))]
        .sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date))
        .slice(0, 3);

    const handleBudgetSave = () => {
        setBudgetLimit(Number(tempBudget));
        setIsEditingBudget(false);
    };

    const handleExportCSV = () => {

    const allTransactions = [
        ...incomes.map(i => ({ ...i, type: "income" })),
        ...expenses.map(e => ({ ...e, type: "expense" }))
    ];

    if (allTransactions.length === 0) {
        alert("No transactions found!");
        return;
    }

    const headers = [
        "Title",
        "Amount",
        "Category",
        "Type",
        "Date"
    ];

    const rows = allTransactions.map((t) => [
        t.title,
        `₹${t.amount}`,
        t.category || "N/A",
        t.type,
        new Date(t.date).toLocaleDateString("en-IN")
    ]);

    const csvContent = [headers, ...rows]
        .map(row => row.join(","))
        .join("\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        {
            type: "text/csv;charset=utf-8;"
        }
    );

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "Expense_Transactions.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
};

    return (
        <DashboardStyled>
            <InnerLayout>
                <header className="dashboard-header">
                    <h1>Dashboard Overview</h1>
                    <p className="subtitle">Real-time financial analysis and assistance</p>
                </header>

                <div className="stats-con">
                    <div className="chart-con">
                        <div className="chart-wrapper"><Chart /></div>
                        <div className="amount-con">
                            <div className="amount-card income">
                                <span className="card-label">Total Income</span>
                                <p className="card-value">₹{totalIncome().toLocaleString('en-IN')}</p> 
                            </div>
                            <div className="amount-card expense">
                                <span className="card-label">Total Expenses</span>
                                <p className="card-value">₹{totalExpenses().toLocaleString('en-IN')}</p>
                            </div>
                            <div className="amount-card balance">
                                <span className="card-label">Balance</span>
                                <p className="card-value">₹{totalBalance().toLocaleString('en-IN')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="history-con">
                        <div className="summary-box">
                            <h3>Analytics Summary</h3>
                            <div className="summary-item"><span className="label">Total Transactions</span><span className="val">{totalTransactions} txs</span></div>
                            <div className="summary-item"><span className="label">Avg Income</span><span className="val">₹{Number(avgIncome).toLocaleString()}</span></div>
                            <div className="summary-item"><span className="label">Avg Expense</span><span className="val">₹{Number(avgExpense).toLocaleString()}</span></div>
                            <div className="summary-item"><span className="label">Primary Expense Area</span><span className="val highlight-tag">{topCategory[0]}</span></div>
                            <hr className="divider" />
                            <div className="budget-section">
                                <div className="summary-item">
                                    <span className="label">Budget Limit</span>
                                    {isEditingBudget ? (
                                        <div className="budget-edit-input">
                                            <input type="number" value={tempBudget} onChange={(e) => setTempBudget(e.target.value)} />
                                            <button onClick={handleBudgetSave}>Apply</button>
                                        </div>
                                    ) : (
                                        <span className="budget-value" onClick={() => setIsEditingBudget(true)}>₹{budgetLimit.toLocaleString()} ✏️</span>
                                    )}
                                </div>
                                <div className="summary-item">
                                    <span className="label">Remaining Budget</span>
                                    <span className="val" style={{ color: remainingBudget < 0 ? '#EC5B5B' : '#2ECC71', fontWeight: '700' }}>₹{remainingBudget.toLocaleString()}</span>
                                </div>
                                <div className="summary-item status-item">
                                    <span className="label">Budget Status</span>
                                    <span className={`status-badge ₹{isOverBudget ? 'danger' : 'success'}`}>{isOverBudget ? 'Over Budget' : 'Nominal'}</span>
                                </div>
                            </div>
                        </div>

                        <button className="csv-btn" onClick={handleExportCSV}>📥 Download Transactions (.CSV)</button>
                        <AIInsights />

                        <div className="recent-preview-box">
                            <h4>⚡ Recent Activities </h4>
                            {recentActivity.map((item, index) => (
                                <div key={index} className="mini-log-row">
                                    <span className="title">{item.title}</span>
                                    <span className={`amount ₹{item.type}`}>{item.type === 'expense' ? '-' : '+'}₹{item.amount}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </InnerLayout>
        </DashboardStyled>
        
    );
}

const DashboardStyled = styled.div`
    color: #1e1e2f;
    .dashboard-header { margin-bottom: 2rem; h1 { font-size: 2.2rem; font-weight: 800; color: #0f0f1a; } .subtitle { color: #6c757d; font-size: 0.95rem; } }
    .stats-con { display: grid; grid-template-columns: repeat(12, 1fr); gap: 2rem;
        .chart-con { grid-column: span 7; display: flex; flex-direction: column; gap: 1.5rem; .chart-wrapper { background: #ffffff; border: 1px solid rgba(0, 0, 0, 0.05); border-radius: 16px; padding: 1.5rem; }
            .amount-con { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.2rem;
                .amount-card { background: #ffffff; border: 1px solid rgba(0, 0, 0, 0.05); border-radius: 16px; padding: 1.2rem; display: flex; flex-direction: column; .card-label { font-size: 0.85rem; font-weight: 600; color: #8c8c9e; text-transform: uppercase; } .card-value { font-size: 1.8rem; font-weight: 700; color: #0f0f1a; margin-top: 0.5rem; } &.balance { background: #1e1e38; .card-label { color: #a1a1b5; } .card-value { color: #ffffff; } } }
            }
        }
        .history-con { grid-column: span 5; display: flex; flex-direction: column;
            .summary-box { background: #ffffff; border: 1px solid rgba(0, 0, 0, 0.05); border-radius: 16px; padding: 1.5rem; margin-bottom: 1rem; h3 { font-size: 1.1rem; font-weight: 700; margin-bottom: 1.2rem; } }
            .summary-item { display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0; font-size: 0.95rem; border-bottom: 1px solid rgba(0, 0, 0, 0.02); .label { color: #6c757d; } .val { font-weight: 600; } .highlight-tag { background: #f1f3f9; padding: 0.15rem 0.5rem; border-radius: 6px; font-size: 0.85rem; } }
            .divider { margin: 1rem 0; border: none; border-top: 1px solid rgba(0,0,0,0.06); }
            .budget-value { cursor: pointer; color: #4a52ff; font-weight: 600; }
            .budget-edit-input { display: flex; gap: 0.3rem; input { width: 90px; border: 1px solid #e2e8f0; border-radius: 6px; padding: 0.2rem; } button { background: #1e1e38; color: white; border: none; padding: 0.2rem 0.6rem; border-radius: 6px; cursor: pointer; } }
            .status-badge { padding: 0.2rem 0.5rem; border-radius: 6px; font-size: 0.8rem; font-weight: 700; &.success { background: #e8f8f0; color: #2ecc71; } &.danger { background: #fdeded; color: #e74c3c; } }
            .csv-btn { background: #ffffff; color: #0f0f1a; border: 1px solid #e2e8f0; padding: 0.75rem; border-radius: 12px; font-weight: 600; cursor: pointer; margin-bottom: 1.2rem; }
            
            .recent-preview-box { background: #ffffff; border: 1px solid rgba(0,0,0,0.05); border-radius: 16px; padding: 1.2rem;
                h4 { font-size: 0.9rem; color: #8c8c9e; text-transform: uppercase; margin-bottom: 0.8rem; }
                .mini-log-row { display: flex; justify-content: space-between; padding: 0.5rem 0; font-size: 0.95rem; font-weight: 600; border-bottom: 1px solid rgba(0,0,0,0.02);
                    &:last-child { border: none; }
                    .amount.income { color: #2ecc71; }
                    .amount.expense { color: #e74c3c; }
                }
            }
        }
    }
    @media (max-width: 1100px) { .stats-con { grid-template-columns: 1fr; .chart-con, .history-con { grid-column: span 12; } } }
`;

export default Dashboard;