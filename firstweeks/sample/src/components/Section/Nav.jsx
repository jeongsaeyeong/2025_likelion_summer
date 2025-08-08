import React from 'react'
import Home from '../../assets/img/nav/button_home.svg'
import Pro from '../../assets/img/nav/button_protect.svg'
import Trans from '../../assets/img/nav/button_tran.svg'
import Account from '../../assets/img/nav/button_account.svg'
import { Link } from 'react-router-dom'

const Nav = () => {
    return (
        <div className='Nav_wrap'>
            <Link to='/'><img src={Home} alt="" /><p>Home</p></Link>
            <Link to='/'><img src={Pro} alt="" /><p>Product</p></Link>
            <Link to='/'><img src={Trans} alt="" /><p>Transaction</p></Link>
            <Link to='/'><img src={Account} alt="" /><p className='click'>Account</p></Link>
        </div>
    )
}

export default Nav