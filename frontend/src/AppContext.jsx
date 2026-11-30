import { useState } from 'react'
import axios from 'axios'
import { AppContext } from './AppContext.js'

export const AppProvider = ({ children }) => {
  const [count, setCount] = useState(0)
  const [showCount, setShowCount] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [submittedName, setSubmittedName] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    setSubmittedName('')
    setSubmitError('')
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')

    if (!form.name.trim() || !form.email.trim() || form.password.length < 8) {
      setSubmitError('Enter a name, valid email and a password of at least 8 characters.')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await axios.post('/api/users', form)
      setSubmittedName(response.data.name)
      setForm({ name: '', email: '', password: '' })
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
        (error instanceof Error ? error.message : 'Could not submit the form.')
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const increaseCount = () => {
    setCount((current) => current + 1)
  }

  const resetCount = () => {
    setCount(0)
  }

  const toggleCount = () => {
    setShowCount((current) => !current)
  }

  const value = {
    count,
    showCount,
    form,
    submittedName,
    handleChange,
    handleSubmit,
    submitError,
    isSubmitting,
    increaseCount,
    resetCount,
    toggleCount,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
