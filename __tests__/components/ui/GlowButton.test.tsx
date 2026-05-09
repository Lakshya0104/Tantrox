import { render, screen, fireEvent } from '@testing-library/react'
import { GlowButton } from '@/components/ui/GlowButton'

describe('GlowButton', () => {
  it('renders children text', () => {
    render(<GlowButton>Start Your Dive</GlowButton>)
    expect(screen.getByText('Start Your Dive')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn()
    render(<GlowButton onClick={handleClick}>Click me</GlowButton>)
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('renders as an anchor when href is provided', () => {
    render(<GlowButton href="/test">Link Button</GlowButton>)
    const el = screen.getByRole('link')
    expect(el).toHaveAttribute('href', '/test')
  })

  it('is disabled when loading prop is true', () => {
    render(<GlowButton loading>Loading</GlowButton>)
    const btn = screen.getByRole('button')
    expect(btn).toBeDisabled()
  })
})
