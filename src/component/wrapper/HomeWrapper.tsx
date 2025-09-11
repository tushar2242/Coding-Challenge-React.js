import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'

const HomeWrapper = ({ children }: any) => {
    return (
        <>
            <Navbar></Navbar>
            <div className="home-wrapper">

                {children}
            </div>
            <Footer />
        </>
    )
}

export default HomeWrapper