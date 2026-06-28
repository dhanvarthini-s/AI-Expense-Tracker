import React from 'react';
import { Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';
import { useGlobalContext } from '../../context/globalContext';

ChartJS.register(ArcElement, Tooltip, Legend);

function ExpensePieChart() {
    const { expenses } = useGlobalContext();

    const categoryTotals = {};

    expenses.forEach((expense) => {
        const category = expense.category || 'Other';

        categoryTotals[category] =
            (categoryTotals[category] || 0) + expense.amount;
    });

    const data = {
        labels: Object.keys(categoryTotals),
        datasets: [
            {
                data: Object.values(categoryTotals),
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF',
                    '#FF9F40'
                ]
            }
        ]
    };

    return (
        <div
            style={{
                width: '300px',
                height: '300px',
                margin: '20px auto'
            }}
        >
            <h2>Expenses by Category</h2>

            <Pie
                data={data}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }}
            />
        </div>
    );
}

export default ExpensePieChart;