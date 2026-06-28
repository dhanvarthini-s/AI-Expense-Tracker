import React from 'react';
import styled from 'styled-components';
import { signout } from '../../utils/Icons';
import { menuItems } from '../../utils/menuItems';

function Navigation({ active, setActive, setIsLoggedIn }) {

    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setIsLoggedIn(false);
    };

    return (
        <NavStyled>
            <div className="user-con">

                <div className="avatar">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                </div>

                <div className="text">
                    <h2>{user?.name || "User"}</h2>
                    <p>Expense Tracker</p>
                </div>

            </div>

            <ul className="menu-items">
                {menuItems.map((item) => (
                    <li
                        key={item.id}
                        onClick={() => setActive(item.id)}
                        className={active === item.id ? "active" : ""}
                    >
                        {item.icon}
                        <span>{item.title}</span>
                    </li>
                ))}
            </ul>

            <div className="bottom-nav">
                <li onClick={handleLogout}>
                    {signout}
                    <span>Sign Out</span>
                </li>
            </div>
        </NavStyled>
    );
}

const NavStyled = styled.nav`
    padding: 2.5rem 1.5rem;
    width: 320px;
    height: 100%;
    background: #ffffff;
    border-right: 1px solid rgba(0,0,0,0.05);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

    .user-con{
        display:flex;
        align-items:center;
        gap:1rem;
        margin-bottom:2rem;
    }

    .avatar{
        width:55px;
        height:55px;
        border-radius:50%;
        background:#4A52FF;
        color:#fff;
        display:flex;
        align-items:center;
        justify-content:center;
        font-size:1.5rem;
        font-weight:bold;
        box-shadow:0 4px 10px rgba(0,0,0,.15);
    }

    .text{
        h2{
            margin:0;
            font-size:1.1rem;
            color:#222260;
        }

        p{
            margin-top:4px;
            color:#777;
            font-size:.85rem;
        }
    }

    .menu-items{
        flex:1;
        display:flex;
        flex-direction:column;
        gap:.5rem;

        li{
            display:flex;
            align-items:center;
            gap:1rem;
            cursor:pointer;
            padding:.8rem 1rem;
            border-radius:12px;
            color:#6c757d;
            font-weight:600;
            transition:.2s;

            svg,
            i{
                font-size:1.2rem;
            }

            &:hover{
                background:#f8f9fa;
                color:#000;
            }
        }
    }

    .active{
        background:#1e1e38 !important;
        color:white !important;

        svg,
        i{
            color:white !important;
        }
    }

    .bottom-nav{
        border-top:1px solid rgba(0,0,0,.08);
        padding-top:1rem;

        li{
            display:flex;
            align-items:center;
            gap:1rem;
            cursor:pointer;
            color:#ec5b5b;
            padding:.8rem 1rem;
            border-radius:12px;
            font-weight:600;
            transition:.2s;

            &:hover{
                background:#fff5f5;
            }
        }
    }
`;

export default Navigation;