import React from 'react'

const Hero = () => {
  return (
    <section style={{
      padding: '60px 0',
      background: '#f8f9fa'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '40px',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            lineHeight: '1.2',
            marginBottom: '20px',
            color: '#1e1e1e'
          }}>
            ROBO SCHOOL
          </h1>
          
          <p style={{
            fontSize: '18px',
            color: '#666',
            marginBottom: '30px',
            maxWidth: '500px'
          }}>
            Курсы повышения квалификации по робототехнике<br />
            для подготовки новичков школы
          </p>
          
          <button style={{
            background: '#d4a373',
            color: 'white',
            border: 'none',
            padding: '15px 40px',
            fontSize: '16px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: '500'
          }}>
            Записаться на курс
          </button>
        </div>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center'
        }}>
          <div style={{
            width: '300px',
            height: '300px',
            background: '#e9ecef',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#999',
            fontSize: '18px'
          }}>
            [Фото]
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero