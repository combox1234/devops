document.addEventListener('DOMContentLoaded', () => {
    const doctorsContainer = document.getElementById('doctorsContainer');
    const searchInput = document.getElementById('searchInput');
    const pills = document.querySelectorAll('.pill');

    let allDoctors = [];
    let activeDepartment = '';

    // Parse URL params
    const urlParams = new URLSearchParams(window.location.search);
    const initialDept = urlParams.get('department');
    if (initialDept) {
        activeDepartment = initialDept;
        pills.forEach(p => {
            if (p.getAttribute('data-value') === initialDept) {
                p.classList.add('active');
            } else {
                p.classList.remove('active');
            }
        });
    }

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            pills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeDepartment = pill.getAttribute('data-value');
            renderDoctors();
        });
    });

    const loadDoctors = async () => {
        try {
            doctorsContainer.innerHTML = '<div class="loading">Loading doctors...</div>';
            
            // fetch all, or we could pass params. Let's fetch all and filter client side for smooth UX.
            allDoctors = await fetchAPI('/doctors');
            renderDoctors();
        } catch (error) {
            doctorsContainer.innerHTML = `<div class="loading" style="color:var(--error-color)">Failed to load doctors</div>`;
            MediBookUI.showToast('Error loading doctors', 'error');
        }
    };

    const renderDoctors = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedDept = activeDepartment;

        const filtered = allDoctors.filter(doc => {
            const matchesSearch = doc.name.toLowerCase().includes(searchTerm) || doc.specialization.toLowerCase().includes(searchTerm);
            const matchesDept = selectedDept === '' || doc.department === selectedDept;
            return matchesSearch && matchesDept;
        });

        if (filtered.length === 0) {
            doctorsContainer.innerHTML = '<div class="loading">No doctors found matching filters.</div>';
            return;
        }

        doctorsContainer.innerHTML = filtered.map(doc => `
            <div class="doctor-card glass-card">
                <div class="avatar">${doc.name.split(' ').map(n=>n[0]).join('').substring(0,2)}</div>
                <div class="doctor-info">
                    <h3>${doc.name}</h3>
                    <p class="spec">${doc.specialization}</p>
                    <p class="dept"><i class="fa-solid fa-stethoscope"></i> ${doc.department}</p>
                    <div class="rating"><i class="fa-solid fa-star"></i> ${doc.rating} (${doc.experience} Yrs Exp)</div>
                </div>
                <div class="actions">
                    <a href="doctor-detail.html?id=${doc._id}" class="btn btn-primary" style="width: 100%">Book Appointment</a>
                </div>
            </div>
        `).join('');
    };

    // Event listeners for filtering
    searchInput.addEventListener('input', renderDoctors);

    // Initial load
    loadDoctors();
});
