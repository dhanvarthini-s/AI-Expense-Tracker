import React, { useState } from 'react';
import {
    Chart as ChartJs,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

import { Bar } from 'react-chartjs-2';
import styled from 'styled-components';
import { useGlobalContext } from '../../context/globalContext';

ChartJs.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

// Helper function to get YYYY-MM in local time
const getMonthKey = (date) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

function Chart() {
    const { incomes, expenses } = useGlobalContext();

    // Initialize with local time YYYY-MM
    const [selectedMonth, setSelectedMonth] = useState(getMonthKey(new Date()));

    const monthlyIncome = incomes
        .filter(income => getMonthKey(income.date) === selectedMonth)
        .reduce((sum, income) => sum + Number(income.amount), 0);

    const monthlyExpense = expenses
        .filter(expense => getMonthKey(expense.date) === selectedMonth)
        .reduce((sum, expense) => sum + Number(expense.amount), 0);

    const savings = monthlyIncome - monthlyExpense;

    const data = {
        labels: ['Income', 'Expense', 'Savings'],
        datasets: [
            {
                label: selectedMonth,
                data: [monthlyIncome, monthlyExpense, savings],
                backgroundColor: ['#2ECC71', '#EC5B5B', '#4A52FF'],
                borderRadius: 8,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
        },
    };

    return (
        <ChartStyled>
            <div className="chart-header">
                <h3>Monthly Summary</h3>
                <input
                    type="month"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                />
            </div>
            <Bar data={data} options={options} />
        </ChartStyled>
    );
}

const ChartStyled = styled.div`
    background: #FCF6F9;
    border: 2px solid #FFFFFF;
    box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
    padding: 1rem;
    border-radius: 20px;

    .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;

        h3 {
            margin: 0;
        }

        input {
            border: 1px solid rgba(0,0,0,0.1);
            padding: 0.4rem 0.8rem;
            border-radius: 8px;
        }
    }
`;

export default Chart;