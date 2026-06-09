const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api'

async function fetchJson(url, options) {
  const res = await fetch(url, options)
  if (!res.ok) {
    const error = new Error(`API request failed: ${res.status}`)
    error.status = res.status
    throw error
  }
  return res.json()
}

export async function fetchProviders() {
  return fetchJson(`${API_BASE_URL}/providers`)
}

export async function fetchProvider(id) {
  return fetchJson(`${API_BASE_URL}/providers/${id}`)
}

export async function sendBooking(booking) {
  return fetchJson(`${API_BASE_URL}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking)
  })
}

export async function sendMessage(message) {
  return fetchJson(`${API_BASE_URL}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message)
  })
}

export async function sendReview(providerId, review) {
  return fetchJson(`${API_BASE_URL}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ providerId, ...review })
  })
}

export async function fetchProfile() {
  return fetchJson(`${API_BASE_URL}/profile`)
}
