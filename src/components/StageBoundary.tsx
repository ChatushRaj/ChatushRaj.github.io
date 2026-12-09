import { Component, type ReactNode } from 'react'

/**
 * If anything in the 3D stage fails (WebGL missing or lost, model error, out of memory
 * on a phone), drop the stage and keep the rest of the page working.
 */
export default class StageBoundary extends Component<{ children: ReactNode; onFail?: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.warn('[stage] 3D disabled after an error:', error)
    this.props.onFail?.()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
