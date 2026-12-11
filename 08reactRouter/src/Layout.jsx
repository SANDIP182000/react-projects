import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';


function Layout() {
    return ( 
    <>
        <Header/>
        <Outlet/>
        <Footer/>
    </>
    );
}

export default Layout;