import { useEffect, useMemo, useState } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

const ParticleBackground = () => {
  const [init, setInit] = useState(false)

  useEffect(() => {
    // Respect users who have reduced motion turned on
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => setInit(true))
  }, [])

  const options = useMemo(() => {
    const isMobile = window.innerWidth < 700
    return {
      fullScreen: { enable: false },
      fpsLimit: 60,
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      interactivity: {
        events: {
          onHover: { enable: !isMobile, mode: 'grab' },
          onClick: { enable: false },
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.8, color: '#a5b4fc' } },
        },
      },
      particles: {
        color: { value: '#60a5fa' },
        links: {
          color: '#4C5FE0',
          distance: 150,
          enable: true,
          opacity: 0.45,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1.2,
          direction: 'none',
          outModes: { default: 'out' },
        },
        number: { density: { enable: true }, value: isMobile ? 35 : 80 },
        opacity: { value: 0.5 },
        shape: { type: 'circle' },
        size: { value: { min: 1, max: 3 } },
      },
      detectRetina: true,
    }
  }, [])

  if (!init) return null

  return (
    <div className="hero-particles" aria-hidden="true">
      <Particles id="hero-particles-canvas" options={options} />
    </div>
  )
}

export default ParticleBackground