// ─────────────────────────────────────────
// Load bookings when page opens
// ─────────────────────────────────────────
window.onload = function() {
  loadBookings()
}

// ─────────────────────────────────────────
// SELECT PACKAGE — auto-fill destination
// dropdown when user clicks Book Now on a card
// ─────────────────────────────────────────
function selectPackage(destination) {
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })
  document.getElementById('destination').value = destination
}

// ─────────────────────────────────────────
// SUBMIT FORM — save booking to MongoDB
// ─────────────────────────────────────────
document.getElementById('bookingForm').addEventListener('submit', async function(e) {
  e.preventDefault()

  const msgEl = document.getElementById('formMsg')
  msgEl.textContent = 'Submitting...'
  msgEl.style.color = 'rgba(255,255,255,0.5)'

  const bookingData = {
    name:        document.getElementById('name').value,
    email:       document.getElementById('email').value,
    destination: document.getElementById('destination').value,
    date:        document.getElementById('date').value,
    people:      document.getElementById('people').value,
    phone:       document.getElementById('phone').value
  }

  try {
    const response = await fetch('/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData)
    })

    if (response.ok) {
      msgEl.textContent = '✅ Booking confirmed! We will contact you shortly.'
      msgEl.style.color = '#4caf50'
      document.getElementById('bookingForm').reset()
      loadBookings()
      // scroll to bookings after 1 second
      setTimeout(() => {
        document.getElementById('mybookings').scrollIntoView({ behavior: 'smooth' })
      }, 1000)
    } else {
      msgEl.textContent = '❌ Something went wrong. Please try again.'
      msgEl.style.color = '#e94560'
    }

  } catch (error) {
    msgEl.textContent = '❌ Cannot connect to server.'
    msgEl.style.color = '#e94560'
  }
})

// ─────────────────────────────────────────
// LOAD BOOKINGS — fetch all from MongoDB
// ─────────────────────────────────────────
async function loadBookings() {
  const listEl = document.getElementById('bookingsList')
  listEl.innerHTML = '<p class="no-bookings">Loading your bookings...</p>'

  try {
    const response = await fetch('/bookings')
    const bookings = await response.json()

    if (bookings.length === 0) {
      listEl.innerHTML = `
        <div class="no-bookings">
          <div style="font-size:2.5rem;margin-bottom:1rem;">✈️</div>
          <p style="font-weight:600;color:#888;margin-bottom:0.4rem;">No bookings yet!</p>
          <p style="font-size:0.82rem;">Browse our packages above and book your first trip.</p>
        </div>`
      return
    }

    listEl.innerHTML = bookings.map(booking => `
      <div class="booking-item">
        <div class="booking-info">
          <h4>✈ ${booking.destination}</h4>
          <p>
            <strong>👤 ${booking.name}</strong> &nbsp;·&nbsp;
            📧 ${booking.email}
          </p>
          <p>
            📅 ${booking.date} &nbsp;·&nbsp;
            👥 ${booking.people} ${booking.people == 1 ? 'person' : 'people'} &nbsp;·&nbsp;
            📞 ${booking.phone}
          </p>
        </div>
        <button class="cancel-btn" onclick="cancelBooking('${booking._id}')">
          Cancel
        </button>
      </div>
    `).join('')

  } catch (error) {
    listEl.innerHTML = '<p class="no-bookings">Could not load bookings. Make sure the server is running.</p>'
  }
}

// ─────────────────────────────────────────
// CANCEL BOOKING — custom modal
// ─────────────────────────────────────────
function cancelBooking(id) {
  const modal = document.getElementById('modal')
  modal.style.display = 'flex'

  document.getElementById('modalCancel').onclick = function() {
    modal.style.display = 'none'
  }

  document.getElementById('modalConfirm').onclick = async function() {
    modal.style.display = 'none'
    try {
      const response = await fetch(`/bookings/${id}`, { method: 'DELETE' })
      if (response.ok) {
        loadBookings()
      } else {
        alert('Error cancelling booking.')
      }
    } catch (error) {
      alert('Cannot connect to server.')
    }
  }

  modal.onclick = function(e) {
    if (e.target === modal) modal.style.display = 'none'
  }
}