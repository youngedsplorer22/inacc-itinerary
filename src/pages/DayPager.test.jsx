import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ItineraryPage from './ItineraryPage.jsx'
import { DAYS } from '../data/itinerary.js'

afterEach(() => cleanup())

function renderPage() {
  window.scrollTo = vi.fn()
  return render(
    <MemoryRouter>
      <ItineraryPage />
    </MemoryRouter>,
  )
}

describe('bottom day arrows', () => {
  it('renders the previous/next controls and day counter after the schedule', () => {
    const { container } = renderPage()
    const main = container.querySelector('main')
    expect(main.lastElementChild.getAttribute('aria-label')).toBe('Previous and next day')
    expect(screen.getByText('Day 1 of 5')).toBeTruthy()
  })

  it('moves between days and keeps the rocket selector in sync', () => {
    renderPage()
    const next = screen.getByRole('button', { name: 'Next day' })
    const prev = screen.getByRole('button', { name: 'Previous day' })
    expect(prev.disabled).toBe(true)

    fireEvent.click(next)
    expect(screen.getByText('Day 2 of 5')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(DAYS[1].stage)
    expect(screen.getByRole('button', { name: /Day 2,/ }).getAttribute('aria-pressed')).toBe('true')

    fireEvent.click(prev)
    expect(screen.getByText('Day 1 of 5')).toBeTruthy()
    expect(next.disabled).toBe(false)
    expect(prev.disabled).toBe(true)
  })

  it('disables next on the last day', () => {
    renderPage()
    for (let i = 1; i < DAYS.length; i++) {
      fireEvent.click(screen.getByRole('button', { name: 'Next day' }))
    }
    expect(screen.getByText('Day 5 of 5')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Next day' }).disabled).toBe(true)
  })
})
