import { Component } from 'react'

class ParticleErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error('Particle background failed to load:', error)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default ParticleErrorBoundary