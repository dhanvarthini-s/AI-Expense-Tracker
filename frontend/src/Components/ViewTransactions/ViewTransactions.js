import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useGlobalContext } from '../../context/globalContext';
import History from '../../History/History';
import { InnerLayout } from '../../styles/Layouts';

function ViewTransactions() {
    const { incomes, expenses, getIncomes, getExpenses } = useGlobalContext();

    useEffect(() => {
        getIncomes();
        getExpenses();
    }, []);

    return (
        <ViewTransactionsStyled>
            <InnerLayout>
                <header className="page-header">
                    <h1>Transaction History</h1>
                    <p className="subtitle">Audit, search, and monitor structural financial entries</p>
                </header>

                <div className="ledger-grid">
                    <div className="main-history-panel">
                        <History />
                    </div>

                    <div className="side-analytics-panel">
                        <div className="margin-card">
                            <h3> Income Summary</h3>
                            <div className="metric-row">
                                <div className="metric-block">
                                    <span>Minimum</span>
                                    <p className="green">₹{incomes.length > 0 ? Math.min(...incomes.map(item => item.amount)).toLocaleString() : 0}</p>
                                </div>
                                <div className="metric-block">
                                    <span>Maximum</span>
                                    <p className="green">₹{incomes.length > 0 ? Math.max(...incomes.map(item => item.amount)).toLocaleString() : 0}</p>
                                </div>
                            </div>
                        </div>

                        <div className="margin-card">
                            <h3> Expense Summary</h3>
                            <div className="metric-row">
                                <div className="metric-block">
                                    <span>Minimum</span>
                                    <p className="red">₹{expenses.length > 0 ? Math.min(...expenses.map(item => item.amount)).toLocaleString() : 0}</p>
                                </div>
                                <div className="metric-block">
                                    <span>Maximum</span>
                                    <p className="red">₹{expenses.length > 0 ? Math.max(...expenses.map(item => item.amount)).toLocaleString() : 0}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </InnerLayout>
        </ViewTransactionsStyled>
    );
}

const ViewTransactionsStyled = styled.div`
    color: #1e1e2f;
    font-family: -apple-system, BlinkMacSystemFont, sans-serif;

    .page-header {
        margin-bottom: 2rem;
        h1 { font-size: 2.2rem; font-weight: 800; color: #0f0f1a; }
        .subtitle { color: #6c757d; font-size: 0.95rem; }
    }

    .ledger-grid {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 2rem;

        .main-history-panel {
            grid-column: span 8;
            background: #ffffff;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
            border-radius: 16px;
            padding: 1.5rem;
            
            h2 {
                font-size: 1.2rem;
                font-weight: 700;
                color: #0f0f1a;
                margin-bottom: 1rem;
            }
            input {
                width: 100%;
                background: #f8f9fa;
                border: 1px solid #e2e8f0 !important;
                border-radius: 10px !important;
                padding: 0.7rem 1rem !important;
                margin-bottom: 1.5rem;
                font-size: 0.95rem;
                &:focus {
                    background: #ffffff;
                    border-color: #4a52ff !important;
                }
            }
        }

        .side-analytics-panel {
            grid-column: span 4;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;

            .margin-card {
                background: #ffffff;
                border: 1px solid rgba(0, 0, 0, 0.05);
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
                border-radius: 16px;
                padding: 1.5rem;

                h3 {
                    font-size: 0.85rem;
                    color: #8c8c9e;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    margin-bottom: 1rem;
                }

                .metric-row {
                    display: flex;
                    justify-content: space-between;
                    gap: 1rem;
                    
                    .metric-block {
                        span { font-size: 0.75rem; color: #a0aec0; font-weight: 500; }
                        p { font-size: 1.4rem; font-weight: 700; margin-top: 0.2rem; }
                        p.green { color: #2ecc71; }
                        p.red { color: #e74c3c; }
                    }
                }
            }
        }
    }

    @media (max-width: 992px) {
        .ledger-grid {
            grid-template-columns: 1fr;
            .main-history-panel, .side-analytics-panel { grid-column: span 12; }
        }
    }
`;

export default ViewTransactions;