import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import "./style.css"

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const navToggle = () => setIsOpen(open => !open);
    const active = isOpen ? 'menuActive menu' : 'menu';
    const togglerIcon = isOpen ? 'navToggler toggle' : 'navToggler';

    return (
        <div className="headWrapper z-[1]">
            <div className="header">
                <div className="logo">
                ₹ExpenCy
                </div>

                <div className={active} >
                    <ul>
                        <li onClick={navToggle}><NavLink to={'/'}>Home</NavLink></li>
                        <li onClick={navToggle}><NavLink to={'/history'}>History</NavLink></li>
                        <li onClick={navToggle}><NavLink to={'/borrow&lend'}>Borrow/lend</NavLink></li>
                        <li onClick={navToggle}><NavLink to={'/account'}>Account</NavLink></li>
                    </ul>
                </div>

                <div onClick={navToggle} className={togglerIcon}>
                    <div className="line1"></div>
                    <div className="line2"></div>
                    <div className="line3"></div>
                </div>

            </div>
        </div>
    )
}