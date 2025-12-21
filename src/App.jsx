import { useEffect, useMemo, useState } from 'react'

const API_URL = 'https://fakestoreapi.com/products?limit=6'

function useCourses() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    const load = async () => {
      try {
        setLoading(true)
        setError('')

        const res = await fetch(API_URL)
        if (!res.ok) throw new Error(`Request failed (${res.status})`)

        const data = await res.json()
        if (!cancelled) setItems(Array.isArray(data) ? data : [])
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Failed to load courses')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return { items, loading, error }
}

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    const onClick = (e) => {
      const target = e.target
      if (!(target instanceof Node)) return

      const toggle = document.getElementById('menu-btn')
      const links = document.getElementById('nav-links')
      if (!toggle || !links) return

      if (toggle.contains(target) || links.contains(target)) return
      setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('click', onClick)
    }
  }, [])

  const navLinksClass = useMemo(() => {
    return open ? 'nav__links is-open' : 'nav__links'
  }, [open])

  return (
    <header className="navbar" role="banner">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="container navbar__inner">
        <a className="logo" href="#home">
          LearnHub <span>Academy</span>
        </a>

        <nav className="nav" aria-label="Primary">
          <button
            id="menu-btn"
            className="nav__toggle"
            aria-controls="nav-links"
            aria-expanded={open}
            type="button"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav__toggle-icon" aria-hidden="true">
              ☰
            </span>
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>

          <ul id="nav-links" className={navLinksClass}>
            <li>
              <a className="nav__link" href="#home" onClick={() => setOpen(false)}>
                Home
              </a>
            </li>
            <li>
              <a className="nav__link" href="#courses" onClick={() => setOpen(false)}>
                Courses
              </a>
            </li>
            <li>
              <a className="nav__link" href="#enroll" onClick={() => setOpen(false)}>
                Enroll
              </a>
            </li>
            <li>
              <a className="nav__link" href="#about" onClick={() => setOpen(false)}>
                About
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="badge">Trusted by learners worldwide</p>
          <h1>Learn new skills. Build real projects. Level up your career.</h1>
          <p className="hero__subtitle">
            Expert-led courses in web development, marketing, and design—built for beginners and busy
            professionals.
          </p>

          <div className="hero__actions">
            <a href="#courses" className="btn btn--primary">
              Browse Courses
            </a>
            <a href="#enroll" className="btn btn--ghost">
              Enroll Now
            </a>
          </div>

          <dl className="hero__stats" aria-label="Highlights">
            <div className="stat">
              <dt>API</dt>
              <dd>Powered</dd>
            </div>
            <div className="stat">
              <dt>React</dt>
              <dd>Components</dd>
            </div>
            <div className="stat">
              <dt>100%</dt>
              <dd>Online</dd>
            </div>
          </dl>
        </div>

        <div className="hero__card" aria-hidden="true">
          <div className="hero__card-top">
            <span className="dot dot--red"></span>
            <span className="dot dot--yellow"></span>
            <span className="dot dot--green"></span>
          </div>
          <div className="hero__card-body">
            <p className="hero__card-title">Next cohort starts soon</p>
            <p className="hero__card-text">
              Enroll today to secure your spot and get learning resources instantly.
            </p>
            <div className="hero__card-progress">
              <span className="hero__card-progress-bar"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Courses() {
  const { items, loading, error } = useCourses()

  return (
    <section id="courses" className="section">
      <div className="container">
        <header className="section__header">
          <h2>Our Courses</h2>
          <p className="section__lead">
            This section is rendered from a live public API ({' '}
            <a className="inline-link" href="https://fakestoreapi.com" target="_blank" rel="noreferrer">
              fakestoreapi.com
            </a>
            ).
          </p>
        </header>

        {loading && <p className="muted">Loading courses…</p>}
        {error && <p className="error">Failed to load courses: {error}</p>}

        {!loading && !error && (
          <div className="course-container">
            {items.map((p) => (
              <article key={p.id} className="course-card">
                <div className="course-card__media">
                  <img className="course-card__img" src={p.image} alt={p.title} loading="lazy" />
                </div>
                <div className="course-card__body">
                  <h3 className="course-card__title">{p.title}</h3>
                  <p className="course-card__desc">{p.description}</p>
                  <div className="course-card__meta">
                    <span className="pill">{p.category}</span>
                    <span className="pill pill--price">${p.price}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function Enroll() {
  const [message, setMessage] = useState('')
  const [tone, setTone] = useState('neutral')

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget

    if (!form.checkValidity()) {
      setTone('error')
      setMessage('Please complete all fields correctly.')
      return
    }

    const course = form.elements.namedItem('course')?.value
    setTone('success')
    setMessage(
      course
        ? `Enrollment successful for ${course}! We will contact you soon.`
        : 'Enrollment successful! We will contact you soon.'
    )
    form.reset()
  }

  return (
    <section id="enroll" className="section">
      <div className="container">
        <header className="section__header">
          <h2>Enroll Now</h2>
          <p className="section__lead">Submit your details and we’ll reach out with next steps.</p>
        </header>

        <form id="enroll-form" className="card" noValidate onSubmit={onSubmit}>
          <div className="field">
            <label className="field__label" htmlFor="fullName">
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              required
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jane@example.com"
              required
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="course">
              Select Course
            </label>
            <select id="course" name="course" required defaultValue="">
              <option value="">Select Course</option>
              <option value="Web Development">Web Development</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="UI/UX Design">UI/UX Design</option>
            </select>
          </div>

          <button type="submit" className="btn btn--primary btn--full">
            Submit
          </button>

          <p className={`form-message form-message--${tone}`} role="status" aria-live="polite">
            {message}
          </p>
        </form>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <header className="section__header">
          <h2>About LearnHub Academy</h2>
          <p className="section__lead">
            We focus on clarity, practice, and outcomes—so you can learn faster and retain more.
          </p>
        </header>

        <div className="about">
          <div className="about__card card">
            <h3>Practical learning</h3>
            <p>Short lessons, real examples, and project-based practice to help you build confidence.</p>
          </div>
          <div className="about__card card">
            <h3>Beginner-friendly</h3>
            <p>Clear explanations and curated tracks designed for learners starting from zero.</p>
          </div>
          <div className="about__card card">
            <h3>Mobile-ready</h3>
            <p>A responsive experience that works smoothly across devices for learning on the go.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container footer__inner">
        <p>© 2025 LearnHub Academy. All rights reserved.</p>
        <a className="footer__link" href="#home">
          Back to top
        </a>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Courses />
        <Enroll />
        <About />
        <Footer />
      </main>
    </>
  )
}

export default App
