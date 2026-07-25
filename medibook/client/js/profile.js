document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!token || !user) {
        window.location.href = 'login.html';
        return;
    }

    // Populate user details
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('userAvatar').textContent = user.name.split(' ').map(n=>n[0]).join('').substring(0,2);

    const timelineList = document.getElementById('timelineList');

    try {
        const appointments = await fetchAPI('/appointments/my');
        
        let total = appointments.length;
        let upcoming = 0;
        let cancelled = 0;

        const now = new Date();

        const timelineHtml = appointments.map(apt => {
            const aptDate = new Date(`${apt.date} ${apt.timeSlot}`);
            
            if (apt.status === 'cancelled') cancelled++;
            else if (aptDate > now) upcoming++;

            return `
                <div class="timeline-item ${apt.status.toLowerCase()}">
                    <div class="timeline-date">${new Date(apt.date).toDateString()} at ${apt.timeSlot}</div>
                    <div class="timeline-content">
                        <h3>Dr. ${apt.doctorId.name}</h3>
                        <p class="text-light"><i class="fa-solid fa-stethoscope"></i> ${apt.doctorId.department}</p>
                        <span class="status-badge status-${apt.status.toLowerCase()}" style="margin-top:8px; display:inline-block">${apt.status.toUpperCase()}</span>
                    </div>
                </div>
            `;
        }).join('');

        document.getElementById('statTotal').textContent = total;
        document.getElementById('statUpcoming').textContent = upcoming;
        document.getElementById('statCancelled').textContent = cancelled;

        if (total === 0) {
            timelineList.innerHTML = '<p class="text-light">No appointment history found.</p>';
        } else {
            timelineList.innerHTML = timelineHtml;
        }

    } catch (e) {
        timelineList.innerHTML = `<div class="text-light" style="color:var(--error-color)">Failed to load timeline</div>`;
    }
});
