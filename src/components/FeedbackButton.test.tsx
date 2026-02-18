import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import FeedbackButton from './FeedbackButton'

describe('FeedbackButton', () => {
  it('renders the "Give Feedback" button', () => {
    render(<FeedbackButton />)
    expect(screen.getByRole('button', { name: /give feedback/i })).toBeInTheDocument()
  })

  it('clicking the button shows the feedback form', async () => {
    render(<FeedbackButton />)
    await userEvent.click(screen.getByRole('button', { name: /give feedback/i }))
    expect(screen.getByLabelText(/your feedback/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument()
  })

  it('submit button is disabled when textarea is empty', async () => {
    render(<FeedbackButton />)
    await userEvent.click(screen.getByRole('button', { name: /give feedback/i }))
    expect(screen.getByRole('button', { name: /submit/i })).toBeDisabled()
  })

  it('submitting feedback shows a thank-you message', async () => {
    render(<FeedbackButton />)
    await userEvent.click(screen.getByRole('button', { name: /give feedback/i }))
    await userEvent.type(screen.getByLabelText(/your feedback/i), 'Great app!')
    await userEvent.click(screen.getByRole('button', { name: /submit/i }))
    expect(screen.getByText(/thank you for your feedback/i)).toBeInTheDocument()
  })
})
