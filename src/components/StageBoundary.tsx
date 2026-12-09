import { Component, type ReactNode } from 'react'

/**
 * If anything in the 3D stage fails (WebGL missing or lost, model error, out of memory
 * on a phone), drop the stage and keep the rest of the page working.
 */
export default class StageBoundary extends Component<{ children: ReactNode; onFail?: (message: string) => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.warn('[stage] 3D disabled after an error:', error)
    this.props.onFail?.(error instanceof Error ? error.message.slice(0, 80) : String(error).slice(0, 80))
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
