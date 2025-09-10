import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'

const HomeWrapper = ({ children }: any) => {
    return (
        <>
            <Navbar></Navbar>
            {children}
            <Footer />
        </>
    )
}

export default HomeWrapper