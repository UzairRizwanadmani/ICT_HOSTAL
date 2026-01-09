// ----------------- Variables -----------------
let students = JSON.parse(localStorage.getItem('students')) || [];
let rooms = JSON.parse(localStorage.getItem('rooms')) || [];
let payments = JSON.parse(localStorage.getItem('payments')) || [];
let complaints = JSON.parse(localStorage.getItem('complaints')) || [];
let staff = JSON.parse(localStorage.getItem('staff')) || [];

// ----------------- Save Function -----------------
function saveToLocalStorage() {
    localStorage.setItem('students', JSON.stringify(students));
    localStorage.setItem('rooms', JSON.stringify(rooms));
    localStorage.setItem('payments', JSON.stringify(payments));
    localStorage.setItem('complaints', JSON.stringify(complaints));
    localStorage.setItem('staff', JSON.stringify(staff));
}

// ----------------- Dashboard -----------------
function updateDashboard() {
    document.getElementById('total-students').textContent = students.length;
    document.getElementById('occupied-rooms').textContent = rooms.filter(r => r.occupied).length;
    document.getElementById('Pending-Payment').textContent = payments.filter(p => p.status === 'Pending').length;
    document.getElementById('active-complaints').textContent = complaints.filter(c => c.status !== 'Resolved').length;
}

// ----------------- Room Dropdown for Students -----------------
function updateRoomDropdowns() {
    const selects = [
        document.getElementById('student-room'),
        document.getElementById('edit-student-room')
    ];

    selects.forEach(select => {
        if (!select) return;
        select.innerHTML = '<option value="">Select Room</option>';
        rooms.forEach(r => {
            const opt = document.createElement('option');
            opt.value = r.number;
            opt.textContent = `${r.number} (${r.type})`;
            if (r.occupied) opt.disabled = true;
            select.appendChild(opt);
        });
    });
}

// ----------------- Render Tables -----------------
function renderStudentsTable() {
    const table = document.getElementById('students-table');
    if (!table) return;
    table.innerHTML = `
        <thead>
            <tr>
                <th>ID</th><th>Name</th><th>Room</th>
                <th>Phone</th><th>Status</th><th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${students.map(s => `
                <tr>
                    <td>${s.id}</td>
                    <td>${s.name}</td>
                    <td>${s.room}</td>
                    <td>${s.phone}</td>
                    <td>${s.status || 'Active'}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="editStudent(${s.id})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteStudent(${s.id})">Delete</button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
}

function renderRoomsTable() {
    const table = document.getElementById('rooms-table');
    if (!table) return;
    table.innerHTML = `
        <thead>
            <tr>
                <th>Room No</th><th>Type</th><th>Capacity</th>
                <th>Occupied</th><th>Status</th><th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${rooms.map(r => `
                <tr>
                    <td>${r.number}</td>
                    <td>${r.type}</td>
                    <td>${r.capacity}</td>
                    <td>${r.occupied ? 'Yes' : 'No'}</td>
                    <td>${r.status}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="editRoom('${r.number}')">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteRoom('${r.number}')">Delete</button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
}

function renderPaymentsTable() {
    const table = document.getElementById('payments-table');
    if (!table) return;
    table.innerHTML = `
        <thead>
            <tr>
                <th>ID</th><th>Student</th><th>Amount</th>
                <th>Date</th><th>Method</th><th>Status</th><th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${payments.map(p => `
                <tr>
                    <td>${p.id}</td>
                    <td>${p.student}</td>
                    <td>${p.amount}</td>
                    <td>${p.date}</td>
                    <td>${p.method}</td>
                    <td>${p.status}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="editPayment(${p.id})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deletePayment(${p.id})">Delete</button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
}

function renderComplaintsTable() {
    const table = document.getElementById('complaints-table');
    if (!table) return;
    table.innerHTML = `
        <thead>
            <tr>
                <th>ID</th><th>Student</th><th>Issue</th>
                <th>Date</th><th>Status</th><th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${complaints.map(c => `
                <tr>
                    <td>${c.id}</td>
                    <td>${c.student}</td>
                    <td>${c.issue}</td>
                    <td>${c.date}</td>
                    <td>${c.status}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="editComplaint(${c.id})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteComplaint(${c.id})">Delete</button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
}

function renderStaffTable() {
    const table = document.getElementById('staff-table');
    if (!table) return;
    table.innerHTML = `
        <thead>
            <tr>
                <th>ID</th><th>Name</th><th>Position</th>
                <th>Phone</th><th>Email</th><th>Shift</th><th>Salary</th><th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${staff.map(s => `
                <tr>
                    <td>${s.id}</td>
                    <td>${s.name}</td>
                    <td>${s.position}</td>
                    <td>${s.phone}</td>
                    <td>${s.email}</td>
                    <td>${s.shift}</td>
                    <td>${s.salary}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="editStaff(${s.id})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteStaff(${s.id})">Delete</button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
}

// ----------------- Delete Functions -----------------
function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        const student = students.find(s => s.id === id);
        if (student && student.room) {
            const room = rooms.find(r => r.number === student.room);
            if (room) room.occupied = false;
        }
        students = students.filter(s => s.id !== id);
        saveToLocalStorage();
        renderStudentsTable();
        updateRoomDropdowns();
        updateDashboard();
    }
}

function deleteRoom(roomNumber) {
    if (confirm('Are you sure you want to delete this room?')) {
        const room = rooms.find(r => r.number === roomNumber);
        if (room && room.occupied) {
            alert('Cannot delete an occupied room!');
            return;
        }
        rooms = rooms.filter(r => r.number !== roomNumber);
        saveToLocalStorage();
        renderRoomsTable();
        updateRoomDropdowns();
        updateDashboard();
    }
}

function deletePayment(id) {
    if (confirm('Are you sure you want to delete this payment?')) {
        payments = payments.filter(p => p.id !== id);
        saveToLocalStorage();
        renderPaymentsTable();
        updateDashboard();
    }
}

function deleteComplaint(id) {
    if (confirm('Are you sure you want to delete this complaint?')) {
        complaints = complaints.filter(c => c.id !== id);
        saveToLocalStorage();
        renderComplaintsTable();
        updateDashboard();
    }
}

function deleteStaff(id) {
    if (confirm('Are you sure you want to delete this staff member?')) {
        staff = staff.filter(s => s.id !== id);
        saveToLocalStorage();
        renderStaffTable();
    }
}

// ----------------- Edit Functions -----------------
function editStudent(id) {
    const student = students.find(s => s.id === id);
    if (!student) return;
    
    document.getElementById('student-name').value = student.name;
    document.getElementById('student-email').value = student.email;
    document.getElementById('student-phone').value = student.phone;
    document.getElementById('student-room').value = student.room;
    document.getElementById('student-dob').value = student.dob;
    document.getElementById('student-address').value = student.address || '';
    document.getElementById('student-gender').value = student.gender || '';
    
    const form = document.getElementById('add-student-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Update Student';
    form.dataset.editingId = id;
    
    document.getElementById('add-student-modal').classList.add('active');
}

function editRoom(roomNumber) {
    const room = rooms.find(r => r.number === roomNumber);
    if (!room) return;
    
    document.getElementById('room-number').value = room.number;
    document.getElementById('room-type').value = room.type;
    document.getElementById('room-capacity').value = room.capacity;
    document.getElementById('room-price').value = room.price || '';
    document.getElementById('room-status').value = room.status;
    
    const form = document.getElementById('add-room-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Update Room';
    form.dataset.editingRoom = roomNumber;
    
    document.getElementById('add-room-modal').classList.add('active');
}

function editPayment(id) {
    const payment = payments.find(p => p.id === id);
    if (!payment) return;
    
    document.getElementById('payment-student').value = payment.student;
    document.getElementById('payment-amount').value = payment.amount;
    document.getElementById('payment-date').value = payment.date;
    document.getElementById('payment-method').value = payment.method;
    document.getElementById('payment-status').value = payment.status;
    document.getElementById('payment-description').value = payment.description || '';
    
    const form = document.getElementById('add-payment-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Update Payment';
    form.dataset.editingId = id;
    
    document.getElementById('add-Payment-modal').classList.add('active');
}

function editComplaint(id) {
    const complaint = complaints.find(c => c.id === id);
    if (!complaint) return;
    
    document.getElementById('complaint-student').value = complaint.student;
    document.getElementById('complaint-issue').value = complaint.issue;
    document.getElementById('complaint-date').value = complaint.date;
    document.getElementById('complaint-status').value = complaint.status;
    
    const form = document.getElementById('add-complaint-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Update Complaint';
    form.dataset.editingId = id;
    
    document.getElementById('add-complaint-modal').classList.add('active');
}

function editStaff(id) {
    const staffMember = staff.find(s => s.id === id);
    if (!staffMember) return;
    
    document.getElementById('staff-name').value = staffMember.name;
    document.getElementById('staff-position').value = staffMember.position;
    document.getElementById('staff-phone').value = staffMember.phone;
    document.getElementById('staff-email').value = staffMember.email;
    document.getElementById('staff-shift').value = staffMember.shift || '';
    document.getElementById('staff-salary').value = staffMember.salary || '';
    
    const form = document.getElementById('add-staff-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Update Staff';
    form.dataset.editingId = id;
    
    document.getElementById('add-staff-modal').classList.add('active');
}

// ----------------- Initialize -----------------
document.addEventListener('DOMContentLoaded', () => {
    // Tab Variables
    const tabs = document.querySelectorAll('.sidebar nav ul li');
    const tabContents = document.querySelectorAll('.tab-content');

    // Tab Switching
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            tabContents.forEach(tc => tc.classList.remove('active'));
            tabContents[index].classList.add('active');
        });
    });

    // Modal Handling
    const openModal = modalId => {
        document.getElementById(modalId)?.classList.add('active');
    };

    const closeModal = modal => {
        modal?.classList.remove('active');
    };

    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', e => {
            closeModal(e.target.closest('.modal'));
        });
    });

    ['add-student-btn', 'add-room-btn', 'add-Payment-btn', 'add-complaint-btn', 'add-staff-btn'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', () => {
                openModal(id.replace('-btn', '-modal'));
            });
        }
    });

    // Student Form
    document.getElementById('add-student-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const form = e.target;
        const editingId = form.dataset.editingId;
        
        if (editingId) {
            const student = students.find(s => s.id == editingId);
            const oldRoom = student.room;
            
            student.name = document.getElementById('student-name').value;
            student.email = document.getElementById('student-email').value;
            student.phone = document.getElementById('student-phone').value;
            student.room = document.getElementById('student-room').value;
            student.dob = document.getElementById('student-dob').value;
            student.address = document.getElementById('student-address').value;
            student.gender = document.getElementById('student-gender').value;
            
            if (oldRoom !== student.room) {
                const oldRoomObj = rooms.find(r => r.number === oldRoom);
                if (oldRoomObj) oldRoomObj.occupied = false;
                const newRoomObj = rooms.find(r => r.number === student.room);
                if (newRoomObj) newRoomObj.occupied = true;
            }
            
            delete form.dataset.editingId;
            form.querySelector('button[type="submit"]').textContent = 'Add Student';
        } else {
            const student = {
                id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
                name: document.getElementById('student-name').value,
                email: document.getElementById('student-email').value,
                phone: document.getElementById('student-phone').value,
                room: document.getElementById('student-room').value,
                dob: document.getElementById('student-dob').value,
                address: document.getElementById('student-address').value,
                gender: document.getElementById('student-gender').value,
                status: 'Active'
            };
            
            students.push(student);
            const room = rooms.find(r => r.number === student.room);
            if (room) room.occupied = true;
        }
        
        saveToLocalStorage();
        renderStudentsTable();
        updateRoomDropdowns();
        updateDashboard();
        closeModal(document.getElementById('add-student-modal'));
        e.target.reset();
    });

    // Room Form
    document.getElementById('add-room-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const form = e.target;
        const editingRoom = form.dataset.editingRoom;
        
        if (editingRoom) {
            const room = rooms.find(r => r.number === editingRoom);
            room.number = document.getElementById('room-number').value;
            room.type = document.getElementById('room-type').value;
            room.capacity = document.getElementById('room-capacity').value;
            room.price = document.getElementById('room-price').value;
            room.status = document.getElementById('room-status').value;
            
            delete form.dataset.editingRoom;
            form.querySelector('button[type="submit"]').textContent = 'Add Room';
        } else {
            const room = {
                number: document.getElementById('room-number').value,
                type: document.getElementById('room-type').value,
                capacity: document.getElementById('room-capacity').value,
                price: document.getElementById('room-price').value,
                status: document.getElementById('room-status').value,
                occupied: false
            };
            rooms.push(room);
        }
        
        saveToLocalStorage();
        renderRoomsTable();
        updateRoomDropdowns();
        updateDashboard();
        closeModal(document.getElementById('add-room-modal'));
        e.target.reset();
    });

    // Payment Form
    document.getElementById('add-payment-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const form = e.target;
        const editingId = form.dataset.editingId;
        
        if (editingId) {
            const payment = payments.find(p => p.id == editingId);
            payment.student = document.getElementById('payment-student').value;
            payment.amount = document.getElementById('payment-amount').value;
            payment.date = document.getElementById('payment-date').value;
            payment.method = document.getElementById('payment-method').value;
            payment.description = document.getElementById('payment-description').value;
            payment.status = document.getElementById('payment-status').value;
            
            delete form.dataset.editingId;
            form.querySelector('button[type="submit"]').textContent = 'Add Payment';
        } else {
            const payment = {
                id: payments.length > 0 ? Math.max(...payments.map(p => p.id)) + 1 : 1,
                student: document.getElementById('payment-student').value,
                amount: document.getElementById('payment-amount').value,
                date: document.getElementById('payment-date').value,
                method: document.getElementById('payment-method').value,
                description: document.getElementById('payment-description').value,
                status: document.getElementById('payment-status').value
            };
            payments.push(payment);
        }
        
        saveToLocalStorage();
        renderPaymentsTable();
        updateDashboard();
        closeModal(document.getElementById('add-Payment-modal'));
        e.target.reset();
    });

    // Complaint Form
    document.getElementById('add-complaint-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const form = e.target;
        const editingId = form.dataset.editingId;
        
        if (editingId) {
            const complaint = complaints.find(c => c.id == editingId);
            complaint.student = document.getElementById('complaint-student').value;
            complaint.issue = document.getElementById('complaint-issue').value;
            complaint.date = document.getElementById('complaint-date').value;
            complaint.status = document.getElementById('complaint-status').value;
            
            delete form.dataset.editingId;
            form.querySelector('button[type="submit"]').textContent = 'Add Complaint';
        } else {
            const complaint = {
                id: complaints.length > 0 ? Math.max(...complaints.map(c => c.id)) + 1 : 1,
                student: document.getElementById('complaint-student').value,
                issue: document.getElementById('complaint-issue').value,
                date: document.getElementById('complaint-date').value,
                status: document.getElementById('complaint-status').value
            };
            complaints.push(complaint);
        }
        
        saveToLocalStorage();
        renderComplaintsTable();
        updateDashboard();
        closeModal(document.getElementById('add-complaint-modal'));
        e.target.reset();
    });

    // Staff Form
    document.getElementById('add-staff-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const form = e.target;
        const editingId = form.dataset.editingId;
        
        if (editingId) {
            const staffMember = staff.find(s => s.id == editingId);
            staffMember.name = document.getElementById('staff-name').value;
            staffMember.position = document.getElementById('staff-position').value;
            staffMember.phone = document.getElementById('staff-phone').value;
            staffMember.email = document.getElementById('staff-email').value;
            staffMember.shift = document.getElementById('staff-shift').value;
            staffMember.salary = document.getElementById('staff-salary').value;
            
            delete form.dataset.editingId;
            form.querySelector('button[type="submit"]').textContent = 'Add Staff';
        } else {
            const staffMember = {
                id: staff.length > 0 ? Math.max(...staff.map(s => s.id)) + 1 : 1,
                name: document.getElementById('staff-name').value,
                position: document.getElementById('staff-position').value,
                phone: document.getElementById('staff-phone').value,
                email: document.getElementById('staff-email').value,
                shift: document.getElementById('staff-shift').value,
                salary: document.getElementById('staff-salary').value
            };
            staff.push(staffMember);
        }
        
        saveToLocalStorage();
        renderStaffTable();
        closeModal(document.getElementById('add-staff-modal'));
        e.target.reset();
    });

    // Initial Render
    updateDashboard();
    updateRoomDropdowns();
    renderStudentsTable();
    renderRoomsTable();
    renderPaymentsTable();
    renderComplaintsTable();
    renderStaffTable();
});

// Logout
document.getElementById("logout-btn")?.addEventListener("click", () => {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "login.html";
});