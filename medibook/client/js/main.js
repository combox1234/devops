class MediBookUI {
    static initToast() {
        const container = document.createElement('div');
        container.className = 'toast-container';
        container.id = 'toastContainer';
        document.body.appendChild(container);
    }

    static showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let icon = '';
        if(type === 'success') icon = '<i class="fa-solid fa-circle-check" style="color:var(--success-color)"></i>';
        if(type === 'error') icon = '<i class="fa-solid fa-circle-xmark" style="color:var(--error-color)"></i>';
        if(type === 'warning') icon = '<i class="fa-solid fa-triangle-exclamation" style="color:var(--warning-color)"></i>';

        toast.innerHTML = `${icon} <span>${message}</span>`;
        
        container.appendChild(toast);
        
        // Trigger reflow
        void toast.offsetWidth;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }

    static setupNavbar() {
        // dynamic navbar logic based on auth
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user'));
        const navActions = document.getElementById('navActions');
        const navLinks = document.getElementById('navLinks');

        if(token && user) {
            let extraLinks = '';
            if (user.role === 'admin') {
                extraLinks = `<li><a href="dashboard.html">Dashboard</a></li>`;
            } else {
                extraLinks = `<li><a href="appointments.html">My Appointments</a></li>
                              <li><a href="profile.html">Profile</a></li>`;
            }

            navLinks.innerHTML = `
                <li><a href="index.html">Home</a></li>
                <li><a href="doctors.html">Find Doctors</a></li>
                ${extraLinks}
            `;
            
            navActions.innerHTML = `
                <button class="btn btn-secondary" id="logoutBtn">Logout</button>
            `;

            document.getElementById('logoutBtn').addEventListener('click', () => {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.href = 'login.html';
            });
        } else {
             navLinks.innerHTML = `
                <li><a href="index.html">Home</a></li>
                <li><a href="doctors.html">Find Doctors</a></li>
            `;
            navActions.innerHTML = `
                <a href="login.html" class="btn btn-secondary">Login</a>
                <a href="register.html" class="btn btn-primary">Register</a>
            `;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    MediBookUI.initToast();
    MediBookUI.setupNavbar();
});
