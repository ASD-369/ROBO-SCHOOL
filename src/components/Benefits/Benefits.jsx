import React from 'react'

const Benefits = () => {
  const benefits = [
    {
      title: 'Удостоверение',
      description: 'Данные права принадлежать работодателю для целей 12 и более образовательных учреждений.'
    },
    {
      title: 'Знания',
      description: 'По самым разным учебным предметам, методических материалов и программного обеспечения.'
    },
    {
      title: 'Практику',
      description: 'Восстановить уровень знаний по программам РЕО LAB (в офисной части онлайн форума).'
    }
  ]

  return (
    <section style={{
      padding: '80px 0',
      background: '#f8f9fa'
    }}>
      <div className="container">
        <h2 style={{
          fontSize: '36px',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '60px',
          color: '#1e1e1e'
        }}>
          Что вы получите после курса
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '40px'
        }}>
          {benefits.map((benefit, index) => (
            <div key={index} style={{
              background: 'white',
              padding: '30px',
              borderRadius: '10px',
              boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
            }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                marginBottom: '15px',
                color: '#1e1e1e'
              }}>
                {benefit.title}
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#666',
                lineHeight: '1.6'
              }}>
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits