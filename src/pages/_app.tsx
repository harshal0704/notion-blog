import { useEffect } from 'react'
import '../styles/global.css'
import 'katex/dist/katex.css'
import Footer from '../components/footer'

export default function App({ Component, pageProps }) {
  useEffect(() => {
    // Fluid cursor effect
    const cursor = document.createElement('div')
    cursor.className = 'fluid-cursor'
    document.body.appendChild(cursor)

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const animateCursor = () => {
      const dx = mouseX - cursorX
      const dy = mouseY - cursorY
      cursorX += dx * 0.08
      cursorY += dy * 0.08
      cursor.style.left = `${cursorX}px`
      cursor.style.top = `${cursorY}px`
      requestAnimationFrame(animateCursor)
    }

    window.addEventListener('mousemove', handleMouseMove)
    animateCursor()

    // Scroll-triggered animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    // Observe all reveal elements
    const revealElements = document.querySelectorAll('.reveal')
    revealElements.forEach((el) => observer.observe(el))

    // Re-observe on route changes
    const handleRouteChange = () => {
      setTimeout(() => {
        const newRevealElements = document.querySelectorAll(
          '.reveal:not(.visible)'
        )
        newRevealElements.forEach((el) => observer.observe(el))
      }, 100)
    }

    window.addEventListener('popstate', handleRouteChange)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('popstate', handleRouteChange)
      cursor.remove()
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <Component {...pageProps} />
      <Footer />
    </>
  )
}
