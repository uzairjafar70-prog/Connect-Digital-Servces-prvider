import express from 'express'
import cors from 'cors'
import { providers } from './data/providers.js'

const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

let bookings = []
let messages = []
let reviews = []
const profile = {
  id: 1,
  name: 'Registered User',
  email: 'user@connect.com',
  phone: '+1-555-0000',
  bio: 'This is your profile. Edit it when you connect with service providers.',
  preferences: ['Plumbing', 'Electrical', 'HVAC']
}

app.get('/api/providers', (req, res) => {
  res.json(providers)
})

app.get('/api/providers/:id', (req, res) => {
  const provider = providers.find(p => p.id === parseInt(req.params.id, 10))
  if (!provider) {
    return res.status(404).json({ error: 'Provider not found' })
  }
  res.json(provider)
})

app.get('/api/profile', (_req, res) => {
  res.json(profile)
})

app.get('/api/bookings', (_req, res) => {
  res.json(bookings)
})

app.post('/api/bookings', (req, res) => {
  const booking = {
    id: bookings.length + 1,
    createdAt: new Date().toISOString(),
    status: 'pending',
    ...req.body
  }
  bookings.push(booking)
  res.status(201).json(booking)
})

app.get('/api/messages', (_req, res) => {
  res.json(messages)
})

app.post('/api/messages', (req, res) => {
  const message = {
    id: messages.length + 1,
    createdAt: new Date().toISOString(),
    ...req.body
  }
  messages.push(message)
  res.status(201).json(message)
})

app.post('/api/reviews', (req, res) => {
  const { providerId, rating, text, author } = req.body
  const provider = providers.find(p => p.id === parseInt(providerId, 10))
  if (!provider) {
    return res.status(404).json({ error: 'Provider not found for review' })
  }
  const review = {
    id: reviews.length + 1,
    providerId: provider.id,
    author: author || 'Guest User',
    rating: Number(rating) || 0,
    text: text || '',
    date: new Date().toISOString().slice(0, 10)
  }
  reviews.push(review)
  res.status(201).json(review)
})

app.use((_req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

app.listen(port, () => {
  console.log(`Connect-web backend running at http://localhost:${port}`)
})
