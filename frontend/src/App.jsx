import { useState } from 'react'
import axios from 'axios'

function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await axios.post('http://18.208.114.209:5000/api/inquiry', form)
      alert('Inquiry Submitted Successfully')

      setForm({
        name: '',
        email: '',
        phone: '',
        message: ''
      })
    } catch (error) {
      console.log(error)
      alert('Error submitting form')
    }
  }

  return (
    <div className="container">
      <div className="overlay">
        <div className="card">
          <h1>Dream Home Real Estate</h1>
          <p>Luxury Villas • Apartments • Commercial Spaces</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Property Requirement"
              value={form.message}
              onChange={handleChange}
            />

            <button type="submit">Submit Inquiry</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default App
