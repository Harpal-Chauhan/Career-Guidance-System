import React from 'react'
import {NavLink} from 'react-router-dom'

const Navigat = () => {
  return (
    <>
      <header>
        <ul>
            <li><NavLink to={'/'}></NavLink></li>
            <li><NavLink to={'/login'}>Login</NavLink></li>
            <li><NavLink to={'/register'}></NavLink></li>
        </ul>
      </header>
    </>
  )
}

export default Navigat
