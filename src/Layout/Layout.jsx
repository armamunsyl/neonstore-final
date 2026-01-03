import React from 'react'
import Navbar from '../Component/Navbar'
import { Outlet } from 'react-router'
import Footer from '../Component/Footer'
import { ToastContainer } from "react-toastify";

const Layout = () => {
  return (
    <div className="min-h-screen">
        <Navbar> </Navbar>
        <main className="pt-20">
          <Outlet></Outlet>
        </main>
        <Footer></Footer>
        <ToastContainer position="top-center" />
    </div>
  )
}

export default Layout
