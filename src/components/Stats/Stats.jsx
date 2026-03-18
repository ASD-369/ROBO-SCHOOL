import React from 'react'

const Stats = () => {
  const stats = [
    { number: '10', label: 'УЧИ: по различным направлениям по робототехнике' },
    { number: '20', label: 'Школа, в которых запущена робототехника' },
    { number: '100', label: 'Подвижная продукция курса повышения квалификации' },
    { number: '10 000', label: 'Обучение для на базе собственных центров' }
  ]

  return (
    <section style={{
      padding: '80px 0'
    }}>
      <div className="container">
        <div style={{
          textAlign: 'center',
          maxWidth: '800px',
          margin: '0 auto 60px'
        }}>
          <p style={{
            fontSize: '18px',
            color: '#666',
            lineHeight: '1.6'
          }}>
            <strong>Robo School</strong> — учреждение для формирования кадрового 
            педагогического резерва в сфере робототехники и программирования
          </p>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '30px'
        }}>
          {stats.map((stat, index) => (
            <div key={index} style={{
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '48px',
                fontWeight: 'bold',
                color: '#d4a373',
                marginBottom: '10px'
              }}>
                {stat.number}
              </div>
              <div style={{
                fontSize: '14px',
                color: '#666',
                lineHeight: '1.4'
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats