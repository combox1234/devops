document.addEventListener('DOMContentLoaded', async () => {
    const appointmentsList = document.getElementById('appointmentsList');
    const cancelModal = document.getElementById('cancelModal');
    const keepAptBtn = document.getElementById('keepAptBtn');
    const confirmCancelBtn = document.getElementById('confirmCancelBtn');
    
    let appointmentToCancel = null;
    let cancelBtnRef = null;

    keepAptBtn.addEventListener('click', () => {
        cancelModal.classList.remove('active');
        appointmentToCancel = null;
        cancelBtnRef = null;
    });

    confirmCancelBtn.addEventListener('click', async () => {
        if(!appointmentToCancel) return;
        
        try {
            cancelBtnRef.textContent = 'Cancelling...';
            cancelBtnRef.disabled = true;
            confirmCancelBtn.disabled = true;
            confirmCancelBtn.textContent = 'Wait...';

            await fetchAPI(`/appointments/${appointmentToCancel}/cancel`, { method: 'PUT' });
            MediBookUI.showToast('Appointment cancelled', 'success');
            cancelModal.classList.remove('active');
            loadAppointments(); // reload list
        } catch (err) {
            cancelBtnRef.textContent = 'Cancel Appointment';
            cancelBtnRef.disabled = false;
            MediBookUI.showToast(err.message, 'error');
        } finally {
            confirmCancelBtn.disabled = false;
            confirmCancelBtn.textContent = 'Yes, Cancel';
            appointmentToCancel = null;
            cancelBtnRef = null;
        }
    });

    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const loadAppointments = async () => {
        try {
            const appointments = await fetchAPI('/appointments/my');
            
            if (appointments.length === 0) {
                appointmentsList.innerHTML = `
                    <div class="glass-card" style="padding: 40px; text-align: center;">
                        <i class="fa-regular fa-calendar-xmark" style="font-size: 3rem; color: #ccc; margin-bottom: 16px;"></i>
                        <h3>No appointments found</h3>
                        <p class="text-light">You haven't booked any appointments yet.</p>
                        <a href="doctors.html" class="btn btn-primary" style="margin-top:20px;">Book Now</a>
                    </div>
                `;
                return;
            }

            const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

            appointmentsList.innerHTML = appointments.map(apt => {
                const parts = apt.date.split('-');
                const jsDate = new Date(parts[0], parts[1]-1, parts[2]);
                const m = monthNames[jsDate.getMonth()];
                const d = parts[2];

                // Cancel logic check (2 hrs)
                const apptDateTime = new Date(`${apt.date} ${apt.timeSlot}`);
                const now = new Date();
                const diffHours = (apptDateTime - now) / (1000 * 60 * 60);
                
                let cancelBtn = '';
                if (apt.status !== 'cancelled') {
                    if (diffHours < 2) {
                        cancelBtn = `<button class="btn btn-secondary" disabled title="Cannot cancel within 2 hours">Too late to cancel</button>`;
                    } else {
                        cancelBtn = `<button class="btn btn-secondary cancel-btn" data-id="${apt._id}">Cancel Appointment</button>`;
                    }
                }

                return `
                <div class="appointment-card glass-card">
                    <div class="apt-info">
                        <div class="date-box">
                            <div class="month">${m}</div>
                            <div class="day">${d}</div>
                            <div class="time">${apt.timeSlot}</div>
                        </div>
                        <div class="doc-details">
                            <h3>${apt.doctorId.name}</h3>
                            <div class="dept"><i class="fa-solid fa-stethoscope"></i> ${apt.doctorId.department}</div>
                            ${apt.notes ? `<p style="font-size:0.85rem; color:var(--text-light)">Note: ${apt.notes}</p>` : ''}
                        </div>
                    </div>
                    <div class="apt-actions">
                        <span class="status-badge status-${apt.status.toLowerCase()}">${apt.status.toUpperCase()}</span>
                        ${cancelBtn}
                    </div>
                </div>
                `;
            }).join('');

            // Attach cancel events
            document.querySelectorAll('.cancel-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    appointmentToCancel = e.target.getAttribute('data-id');
                    cancelBtnRef = e.target;
                    cancelModal.classList.add('active');
                });
            });

        } catch (error) {
             appointmentsList.innerHTML = `<div class="loading" style="color:red">Failed to load appointments.</div>`;
        }
    };

    loadAppointments();
});
