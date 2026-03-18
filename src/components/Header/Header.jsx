import React from 'react'

const Header = () => {
  return (
    <header style={{
      borderBottom: '1px solid #eee',
      padding: '20px 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#1e1e1e'
        }}>
          ROBO SCHOOL
        </div>
        
        <nav>
          <a href="#" style={{
            color: '#666',
            textDecoration: 'none',
            marginLeft: '30px',
            fontSize: '16px'
          }}>О школе</a>
          <a href="#" style={{
            color: '#666',
            textDecoration: 'none',
            marginLeft: '30px',
            fontSize: '16px'
          }}>Тренеры</a>
          <a href="#" style={{
            color: '#666',
            textDecoration: 'none',
            marginLeft: '30px',
            fontSize: '16px'
          }}>Стоимость</a>
        </nav>
        
        <a href="tel:+78000000000" style={{
          color: '#1e1e1e',
          textDecoration: 'none',
          fontSize: '18px',
          fontWeight: '500'
        }}>
          +7 800 000 00 00
        </a>
      </div>
    </header>
  )
}

export default Header