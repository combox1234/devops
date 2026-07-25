document.addEventListener('DOMContentLoaded', async () => {
    // Auth Check
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    if (!token || !user || user.role !== 'admin') {
        window.location.href = 'index.html';
        return;
    }

    // Logout
    document.getElementById('logoutAdmin').addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    });

    const statsGrid = document.getElementById('statsGrid');
    const cssChart = document.getElementById('cssChart');
    const tableBody = document.getElementById('tableBody');

    const loadDashboard = async () => {
        try {
            // 1. Fetch Stats
            const stats = await fetchAPI('/dashboard/stats');
            
            // 2. Fetch all appointments
            const allApts = await fetchAPI('/appointments/all');
            const pendingApts = allApts.filter(a => a.status === 'pending').length;

            renderStats(stats, pendingApts);
            renderChart(stats, pendingApts);
            renderTable(allApts);

        } catch (e) {
            MediBookUI.showToast('Failed to load dashboard data', 'error');
            console.error(e);
        }
    };

    const renderStats = (stats, pendingCount) => {
        statsGrid.innerHTML = `
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fa-solid fa-calendar"></i></div>
                <div class="stat-details">
                    <h3>${stats.totalAppointments}</h3>
                    <p>Total Appointments</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fa-solid fa-check"></i></div>
                <div class="stat-details">
                    <h3>${stats.confirmedAppointments}</h3>
                    <p>Confirmed</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fa-solid fa-xmark"></i></div>
                <div class="stat-details">
                    <h3>${stats.cancelledAppointments}</h3>
                    <p>Cancelled</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fa-solid fa-user-doctor"></i></div>
                <div class="stat-details">
                    <h3>${stats.totalDoctors}</h3>
                    <p>Active Doctors</p>
                </div>
            </div>
        `;
    };

    const renderChart = (stats, pendingCount) => {
        // Find max for scaling
        const max = Math.max(stats.totalAppointments, 1); // prevent / 0

        const calcHeight = (val) => `${(val / max) * 100}%`;

        cssChart.innerHTML = `
            <div class="bar-container">
                <div class="bar total" style="height: 0" data-target="${calcHeight(stats.totalAppointments)}">${stats.totalAppointments}</div>
                <div class="bar-label">Total</div>
            </div>
            <div class="bar-container">
                <div class="bar confirmed" style="height: 0" data-target="${calcHeight(stats.confirmedAppointments)}">${stats.confirmedAppointments}</div>
                <div class="bar-label">Confirmed</div>
            </div>
            <div class="bar-container">
                <div class="bar pending" style="height: 0" data-target="${calcHeight(pendingCount)}">${pendingCount}</div>
                <div class="bar-label">Pending</div>
            </div>
            <div class="bar-container">
                <div class="bar cancelled" style="height: 0" data-target="${calcHeight(stats.cancelledAppointments)}">${stats.cancelledAppointments}</div>
                <div class="bar-label">Cancelled</div>
            </div>
        `;

        // Animate bars
        setTimeout(() => {
            document.querySelectorAll('.bar').forEach(bar => {
                bar.style.height = bar.getAttribute('data-target');
            });
        }, 100);
    };

    const renderTable = (apts) => {
        if(apts.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center">No appointments found.</td></tr>';
            return;
        }

        tableBody.innerHTML = apts.map(apt => `
            <tr>
                <td>
                    <strong>${apt.patientId ? apt.patientId.name : 'Unknown'}</strong><br>
                    <span style="font-size:0.85rem; color:#666">${apt.patientId ? apt.patientId.email : ''}</span>
                </td>
                <td>
                    <strong>Dr. ${apt.doctorId.name}</strong><br>
                    <span style="font-size:0.85rem; color:#666">${apt.doctorId.department}</span>
                </td>
                <td>
                    <strong>${apt.date}</strong><br>
                    <span style="font-size:0.85rem">${apt.timeSlot}</span>
                </td>
                <td>
                    <span class="status-badge status-${apt.status.toLowerCase()}">${apt.status.toUpperCase()}</span>
                </td>
                <td>
                    <div style="display:flex; gap:8px">
                        ${apt.status !== 'confirmed' && apt.status !== 'cancelled' ? `<button class="btn btn-primary btn-sm confirm-btn" data-id="${apt._id}" style="padding:6px 12px; font-size:0.85rem">Confirm</button>` : ''}
                        ${apt.status !== 'cancelled' ? `<button class="btn btn-secondary btn-sm cancel-btn" data-id="${apt._id}" style="padding:6px 12px; font-size:0.85rem">Cancel</button>` : ''}
                    </div>
                </td>
            </tr>
        `).join('');

        // Attach events
        document.querySelectorAll('.confirm-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                try {
                    await fetchAPI(`/appointments/${id}/confirm`, { method: 'PUT' });
                    MediBookUI.showToast('Appointment Confirmed', 'success');
                    loadDashboard();
                } catch(err) {
                    MediBookUI.showToast(err.message, 'error');
                }
            });
        });

        document.querySelectorAll('.cancel-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.target.getAttribute('data-id');
                try {
                    await fetchAPI(`/appointments/${id}/cancel`, { method: 'PUT' });
                    MediBookUI.showToast('Appointment Cancelled', 'success');
                    loadDashboard();
                } catch(err) {
                    MediBookUI.showToast(err.message, 'error');
                }
            });
        });
    };

    loadDashboard();
});
