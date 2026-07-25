document.addEventListener('DOMContentLoaded', async () => {
    // 1. Get Doctor ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const doctorId = urlParams.get('id');

    if (!doctorId) {
        window.location.href = 'doctors.html';
        return;
    }

    // 2. DOM Elements
    const doctorProfile = document.getElementById('doctorProfile');
    const calendarGrid = document.getElementById('calendarGrid');
    const monthYearText = document.getElementById('monthYear');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const slotsGrid = document.getElementById('slotsGrid');
    const selectedDateText = document.getElementById('selectedDateText');
    const bookingForm = document.getElementById('bookingForm');
    const confirmBtn = document.getElementById('confirmBtn');
    const notesInput = document.getElementById('notes');

    // 3. State
    let doctorData = null;
    let currentDate = new Date();
    let selectedDate = null; // YYYY-MM-DD
    let selectedSlot = null; // HH:MM AM/PM

    // 4. Load Doctor Info
    try {
        const doctors = await fetchAPI('/doctors');
        doctorData = doctors.find(d => d._id === doctorId);
        
        if (!doctorData) throw new Error('Doctor not found');

        doctorProfile.innerHTML = `
            <div class="avatar">${doctorData.name.split(' ').map(n=>n[0]).join('').substring(0,2)}</div>
            <h2>${doctorData.name}</h2>
            <div class="spec">${doctorData.specialization}</div>
            <div class="dept"><i class="fa-solid fa-stethoscope"></i> ${doctorData.department}</div>
            
            <div class="info-row">
                <span>Experience</span>
                <strong>${doctorData.experience} Years</strong>
            </div>
            <div class="info-row">
                <span>Rating</span>
                <strong><i class="fa-solid fa-star" style="color:#f5b041"></i> ${doctorData.rating}/5.0</strong>
            </div>
        `;
    } catch (e) {
        console.error(e);
        MediBookUI.showToast('Could not load doctor information', 'error');
        return;
    }

    // 5. Calendar Logic
    const renderCalendar = () => {
        calendarGrid.innerHTML = '';
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const monthNames = ["January", "February", "March", "April", "May", "June",
                            "July", "August", "September", "October", "November", "December"];
        
        monthYearText.textContent = `${monthNames[month]} ${year}`;

        // Empty cells
        for (let i = 0; i < firstDay; i++) {
            const cell = document.createElement('div');
            cell.className = 'cal-cell disabled';
            calendarGrid.appendChild(cell);
        }

        // Days
        const today = new Date();
        today.setHours(0,0,0,0);

        for (let i = 1; i <= daysInMonth; i++) {
            const cellDate = new Date(year, month, i);
            const cell = document.createElement('div');
            cell.className = 'cal-cell';
            cell.textContent = i;

            // padding 0s
            const ms = (month + 1).toString().padStart(2, '0');
            const ds = i.toString().padStart(2, '0');
            const dateString = `${year}-${ms}-${ds}`;

            if (cellDate < today) {
                cell.classList.add('disabled');
            } else {
                if (selectedDate === dateString) {
                    cell.classList.add('selected');
                }
                cell.addEventListener('click', () => selectDate(dateString));
            }

            calendarGrid.appendChild(cell);
        }
    };

    const selectDate = async (dateStr) => {
        selectedDate = dateStr;
        selectedSlot = null; // reset slot
        bookingForm.style.display = 'none';
        renderCalendar(); // re-render to show selected styled class
        
        selectedDateText.textContent = `Slots for ${new Date(dateStr).toDateString()}`;
        slotsGrid.innerHTML = '<div class="text-light">Loading slots...</div>';

        try {
            const slots = await fetchAPI(`/doctors/${doctorId}/slots?date=${dateStr}`);
            renderSlots(slots);
        } catch (e) {
            slotsGrid.innerHTML = '<div class="text-light" style="color:red">Failed to load slots</div>';
        }
    };

    const renderSlots = (slots) => {
        if(slots.length === 0) {
            slotsGrid.innerHTML = '<div class="text-light">No slots available for this date.</div>';
            return;
        }

        slotsGrid.innerHTML = slots.map(s => {
            if (s.booked) {
                return `<div class="slot-pill booked">${s.time}</div>`;
            } else {
                const isSel = selectedSlot === s.time ? 'selected' : '';
                return `<div class="slot-pill ${isSel}" data-time="${s.time}">${s.time}</div>`;
            }
        }).join('');

        // attach events
        document.querySelectorAll('.slot-pill:not(.booked)').forEach(pill => {
            pill.addEventListener('click', (e) => {
                selectedSlot = e.target.getAttribute('data-time');
                
                // update ui classes
                document.querySelectorAll('.slot-pill').forEach(p => p.classList.remove('selected'));
                e.target.classList.add('selected');

                bookingForm.style.display = 'block';
            });
        });
    };

    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    renderCalendar();

    // 6. Confirm Booking
    confirmBtn.addEventListener('click', async () => {
        if (!selectedDate || !selectedSlot) {
            MediBookUI.showToast('Please select a date and time slot', 'error');
            return;
        }

        // Verify logged in
        const token = localStorage.getItem('token');
        if (!token) {
            MediBookUI.showToast('Please login to book an appointment', 'warning');
            setTimeout(() => window.location.href = `login.html?redirect=doctor-detail.html?id=${doctorId}`, 2000);
            return;
        }

        const btnOriginalText = confirmBtn.textContent;
        confirmBtn.textContent = 'Booking...';
        confirmBtn.disabled = true;

        try {
            await fetchAPI('/appointments', {
                method: 'POST',
                body: JSON.stringify({
                    doctorId,
                    date: selectedDate,
                    timeSlot: selectedSlot,
                    notes: notesInput.value
                })
            });

            MediBookUI.showToast('Appointment booked successfully!', 'success');
            
            setTimeout(() => {
                window.location.href = 'appointments.html';
            }, 1500);
        } catch (e) {
            MediBookUI.showToast(e.message, 'error');
            confirmBtn.textContent = btnOriginalText;
            confirmBtn.disabled = false;
        }
    });
});
