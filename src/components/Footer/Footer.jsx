import React from 'react'

const Footer = () => {
  return (
    <footer style={{
      background: '#1e1e1e',
      color: 'white',
      padding: '40px 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{
          fontSize: '20px',
          fontWeight: 'bold'
        }}>
          ROBO SCHOOL
        </div>
        
        <div style={{
          fontSize: '14px',
          color: '#999'
        }}>
          © 2024 Все права защищены
        </div>
        
        <a href="tel:+78000000000" style={{
          color: 'white',
          textDecoration: 'none',
          fontSize: '18px',
          fontWeight: '500'
        }}>
          +7 800 000 00 00
        </a>
      </div>
    </footer>
  )
}

export default Footer