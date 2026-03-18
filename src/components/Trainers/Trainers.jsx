import React from 'react'

const Trainers = () => {
  const trainers = [
    {
      name: 'Ирина Лайм',
      photo: '[Фото]',
      description: 'преподаватель по робототехнике'
    },
    {
      name: 'Марина Орлова',
      photo: '[Фото]',
      description: 'преподаватель по робототехнике'
    },
    {
      name: 'Максим Петров',
      photo: '[Фото]',
      description: 'преподаватель по робототехнике'
    },
    {
      name: 'Константин Назаров',
      photo: '[Фото]',
      description: 'преподаватель по робототехнике'
    },
    {
      name: 'Лиза Весенняя',
      photo: '[Фото]',
      description: 'преподаватель по робототехнике'
    }
  ]

  return (
    <section style={{
      padding: '80px 0'
    }}>
      <div className="container">
        <h2 style={{
          fontSize: '36px',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '60px',
          color: '#1e1e1e'
        }}>
          Профессиональные тренеры
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '20px'
        }}>
          {trainers.map((trainer, index) => (
            <div key={index} style={{
              textAlign: 'center'
            }}>
              <div style={{
                width: '150px',
                height: '150px',
                background: '#e9ecef',
                borderRadius: '50%',
                margin: '0 auto 15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#999',
                fontSize: '14px'
              }}>
                {trainer.photo}
              </div>
              <h3 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                marginBottom: '5px',
                color: '#1e1e1e'
              }}>
                {trainer.name}
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#666'
              }}>
                {trainer.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Trainers