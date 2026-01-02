import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='header'>
      <div className="logo">
        <i className="fa-solid fa-chart-diagram"></i>
        <h2>Kalıtsal Hastalık ve Kan Grubu Analizi</h2>
      </div>
      <div className="links">
        <Link className='link' to="/">Kan Grubu Analizi</Link>
        <Link className='link' to="/kalitsal-hastalik">Kalıtsal Hastalık Analizi</Link>
      </div>
    </div>
  )
}

export default Header