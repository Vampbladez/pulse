
import './App.css'
import { useState } from 'react'

function Header() {
  return (
    <header className="header">
      <a className="logo" href="#">
        PULSE<span>.</span>
      </a>

      <nav className="navigation">
        <a href="#about">О нас</a>
        <a href="#classes">Направления</a>
        <a href="#schedule">Расписание</a>
      </nav>

      <a className="header-button" href="#schedule">
        Записаться
        <span>↗</span>
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">MOVEMENT IS A LIFESTYLE</p>

        <h1>
          Найди свой
          <br />
          <span>ритм.</span>
        </h1>

        <p className="hero-description">
          Пространство, где движение становится частью твоей жизни.
          Выбирай направление, открывай новые возможности и
          становись лучшей версией себя.
        </p>

        <a className="primary-button" href="#classes">
          Исследовать направления
          <span>↗</span>
        </a>
      </div>

      <div className="hero-image">
        <div className="image-label">
          <span>01 / 04</span>
          <span>FIND YOUR BALANCE</span>
        </div>
      </div>
    </section>
  )
}


const classes = [
  {
    number: '01',
    title: 'Йога',
    subtitle: 'Найди внутренний баланс',
    image: 'yoga',
  },
  {
    number: '02',
    title: 'Пилатес',
    subtitle: 'Контроль каждого движения',
    image: 'pilates',
  },
  {
    number: '03',
    title: 'Стретчинг',
    subtitle: 'Больше свободы в движении',
    image: 'stretching',
  },
]

function Classes() {
  return (
    <section className="classes" id="classes">
      <div className="section-heading">
        <div>
          <p className="eyebrow">MOVE WITH PURPOSE</p>
          <h2>Выбери своё <em>направление.</em></h2>
        </div>

        <p className="section-description">
          Разные практики — одна цель.
          Найти гармонию между телом и разумом.
        </p>
      </div>

      <div className="classes-grid">
        {classes.map((item) => (
          <article className="class-card" key={item.number}>
            <div className={`class-image ${item.image}`}>
              <span className="class-number">{item.number}</span>
              <span className="class-arrow">↗</span>
            </div>

            <div className="class-info">
              <div>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
              <span className="class-link">EXPLORE</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <p className="eyebrow">MORE THAN A STUDIO</p>

        <h2>
          Движение —
          <br />
          это <em>искусство.</em>
        </h2>

        <p className="about-description">
          PULSE — пространство для тех, кто выбирает осознанное
          движение, заботу о себе и гармонию тела и разума.
        </p>

        <p className="about-description">
          Мы объединили разные практики, чтобы каждый мог найти
          собственный ритм и получать удовольствие от процесса.
        </p>

        <a className="about-link" href="#schedule">
          ПОЗНАКОМИТЬСЯ С НАМИ ↗
        </a>
      </div>

      <div className="about-image">
        <span>EST. 2024</span>
      </div>
    </section>
  )
}

const schedule = [
  {
    id: 1,
    day: 'Понедельник',
    time: '09:00',
    title: 'Утренняя йога',
    coach: 'Анна Смирнова',
    type: 'Йога',
    spots: 4,
  },
  {
    id: 2,
    day: 'Понедельник',
    time: '12:00',
    title: 'Пилатес',
    coach: 'Мария Волкова',
    type: 'Пилатес',
    spots: 2,
  },
  {
    id: 3,
    day: 'Вторник',
    time: '10:00',
    title: 'Глубокий стретчинг',
    coach: 'Елена Орлова',
    type: 'Стретчинг',
    spots: 0,
  },
  {
    id: 4,
    day: 'Среда',
    time: '18:00',
    title: 'Вечерняя йога',
    coach: 'Анна Смирнова',
    type: 'Йога',
    spots: 3,
  },
  {
    id: 5,
    day: 'Четверг',
    time: '11:00',
    title: 'Пилатес',
    coach: 'Мария Волкова',
    type: 'Пилатес',
    spots: 5,
  },
  {
    id: 6,
    day: 'Пятница',
    time: '17:00',
    title: 'Стретчинг',
    coach: 'Елена Орлова',
    type: 'Стретчинг',
    spots: 1,
  },
]

function Schedule() {
  const [selectedDay, setSelectedDay] = useState('Понедельник')

  const days = [
    'Понедельник',
    'Вторник',
    'Среда',
    'Четверг',
    'Пятница',
  ]

  const filteredSchedule = schedule.filter(
    (item) => item.day === selectedDay
  )

  return (
    <section className="schedule" id="schedule">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR NEXT MOVE</p>
          <h2>
            Время для <em>себя.</em>
          </h2>
        </div>

        <p className="section-description">
          Выбирай удобное время и записывайся на занятие.
        </p>
      </div>

      <div className="schedule-days">
        {days.map((day) => (
          <button
            key={day}
            className={selectedDay === day ? 'day-button active' : 'day-button'}
            onClick={() => setSelectedDay(day)}
          >
            {day}
          </button>
        ))}
      </div>

      <div className="schedule-list">
        {filteredSchedule.map((item) => (
          <article className="schedule-item" key={item.id}>
            <span className="schedule-time">{item.time}</span>

            <div className="schedule-info">
              <h3>{item.title}</h3>
              <p>{item.coach} · {item.type}</p>
            </div>

            <span className="schedule-spots">
              {item.spots > 0
                ? `Мест: ${item.spots}`
                : 'Мест нет'}
            </span>

            <button
              className="schedule-book"
              disabled={item.spots === 0}
            >
              {item.spots > 0 ? 'Записаться ↗' : 'Занято'}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
         <Hero />
          <Classes />
          <About />
          <Schedule />
      </main>
    </>
  )
}

export default App
