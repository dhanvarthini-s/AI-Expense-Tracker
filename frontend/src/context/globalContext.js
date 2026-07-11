import React, { useContext, useState } from "react";
import axios from "axios";

const BASE_URL = "https://ai-expense-tracker-backend-td79.onrender.com/api/v1/";

const GlobalContext = React.createContext();

export const GlobalProvider = ({ children }) => {

    const [incomes, setIncomes] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [error, setError] = useState(null);

    // Logged in user
    const user = JSON.parse(localStorage.getItem("user"));

    // ---------------- INCOME ----------------

    const addIncome = async (income) => {
        await axios
            .post(`${BASE_URL}add-income`, {
                ...income,
                userId: user.id,
            })
            .catch((err) => {
                setError(err.response?.data?.message);
            });

        getIncomes();
    };

    const getIncomes = async () => {
        const response = await axios.get(`${BASE_URL}get-incomes`);

        const filtered = response.data.filter(
            (item) => item.userId === user.id
        );

        setIncomes(filtered);
    };

    const deleteIncome = async (id) => {
        await axios.delete(`${BASE_URL}delete-income/${id}`);
        getIncomes();
    };

    const totalIncome = () => {
        let total = 0;

        incomes.forEach((income) => {
            total += Number(income.amount);
        });

        return total;
    };

    // ---------------- EXPENSE ----------------

    const addExpense = async (expense) => {
        await axios
            .post(`${BASE_URL}add-expense`, {
                ...expense,
                userId: user.id,
            })
            .catch((err) => {
                setError(err.response?.data?.message);
            });

        getExpenses();
    };

    const getExpenses = async () => {
        const response = await axios.get(`${BASE_URL}get-expenses`);

        const filtered = response.data.filter(
            (item) => item.userId === user.id
        );

        setExpenses(filtered);
    };

    const deleteExpense = async (id) => {
        await axios.delete(`${BASE_URL}delete-expense/${id}`);
        getExpenses();
    };

    const totalExpenses = () => {
        let total = 0;

        expenses.forEach((expense) => {
            total += Number(expense.amount);
        });

        return total;
    };

    // ---------------- BALANCE ----------------

    const totalBalance = () => {
        return totalIncome() - totalExpenses();
    };

    // ---------------- HISTORY ----------------

    const transactionHistory = () => {
        const history = [...incomes, ...expenses];

        history.sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt);
        });

        return history.slice(0, 3);
    };

    return (
        <GlobalContext.Provider
            value={{
                addIncome,
                getIncomes,
                incomes,
                deleteIncome,

                addExpense,
                getExpenses,
                expenses,
                deleteExpense,

                totalIncome,
                totalExpenses,
                totalBalance,
                transactionHistory,

                error,
                setError,
            }}
        >
            {children}
        </GlobalContext.Provider>
    );
};

export const useGlobalContext = () => {
    return useContext(GlobalContext);
};