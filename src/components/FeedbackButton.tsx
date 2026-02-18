import { useState } from 'react'

export default function FeedbackButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    setSubmitted(true)
    setIsOpen(false)
    setFeedback('')
  }

  if (submitted) {
    return <p>Thank you for your feedback!</p>
  }

  if (isOpen) {
    return (
      <div>
        <label htmlFor="feedback-input">Your feedback</label>
        <textarea
          id="feedback-input"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Enter your feedback..."
        />
        <button onClick={handleSubmit} disabled={feedback.trim() === ''}>
          Submit
        </button>
        <button onClick={() => setIsOpen(false)}>Cancel</button>
      </div>
    )
  }

  return <button onClick={() => setIsOpen(true)}>Give Feedback</button>
}
