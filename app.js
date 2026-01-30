// Data Management
class DataManager {
    static init() {
        // Initialize default admin if not exists
        if (!localStorage.getItem('adminUsers')) {
            const defaultAdmin = {
                email: 'admin@portal.com',
                password: 'admin123',
                name: 'Administrator'
            };
            localStorage.setItem('adminUsers', JSON.stringify([defaultAdmin]));
        }

        // Initialize sample scholarships if none exist
        if (!localStorage.getItem('scholarships')) {
            const sampleScholarships = [
                {
                    id: '1',
                    title: 'Academic Excellence Scholarship',
                    description: 'Awarded to students with outstanding academic performance and leadership qualities.',
                    amount: 5000,
                    deadline: '2024-12-31',
                    eligibility: 'Minimum GPA: 3.5, Open to all programs, Full-time students only',
                    requirements: 'Transcript, Recommendation Letter, Essay (500 words)',
                    status: 'active',
                    campus: 'gt',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    title: 'Need-Based Financial Aid',
                    description: 'Supporting students with financial need to continue their education.',
                    amount: 3000,
                    deadline: '2024-11-30',
                    eligibility: 'Demonstrated financial need, Minimum GPA: 2.5',
                    requirements: 'Financial Statement, Transcript, Personal Statement',
                    status: 'active',
                    campus: 'sumacab',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '3',
                    title: 'STEM Innovation Grant',
                    description: 'Supporting students in Science, Technology, Engineering, and Mathematics fields.',
                    amount: 4000,
                    deadline: '2024-12-15',
                    eligibility: 'STEM majors only, Minimum GPA: 3.0, Innovation project required',
                    requirements: 'Project Proposal, Transcript, Letter of Recommendation',
                    status: 'active',
                    campus: 'gabaldon',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '4',
                    title: 'Community Service Scholarship',
                    description: 'Recognizing students who demonstrate exceptional commitment to community service and volunteer work.',
                    amount: 2500,
                    deadline: '2024-11-15',
                    eligibility: 'Minimum 100 hours community service, Minimum GPA: 2.8, Essay on service experience',
                    requirements: 'Service Verification Form, Transcript, Community Service Essay',
                    status: 'active',
                    campus: 'atate',
                    createdAt: new Date().toISOString()
                }
            ];
            localStorage.setItem('scholarships', JSON.stringify(sampleScholarships));
        }

        // Initialize other data structures if needed
        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify([]));
        }
        if (!localStorage.getItem('applications')) {
            localStorage.setItem('applications', JSON.stringify([]));
        }

        // Add sample applications if none exist
        if (!localStorage.getItem('sampleApplicationsAdded')) {
            const sampleApplications = [
                {
                    id: 'app1',
                    scholarshipId: '1',
                    studentName: 'Juan Dela Cruz',
                    studentId: '2021-001',
                    studentEmail: 'juan.delacruz@neust.edu.ph',
                    studentPhone: '+639123456789',
                    statementOfPurpose: 'I am a dedicated student with excellent academic performance and strong leadership skills. I believe this scholarship will help me achieve my educational goals.',
                    currentScholarship: 'no',
                    currentScholarshipDetails: '',
                    pwdMember: 'no',
                    pwdDetails: '',
                    status: 'pending',
                    submittedAt: new Date().toISOString()
                },
                {
                    id: 'app2',
                    scholarshipId: '2',
                    studentName: 'Maria Santos',
                    studentId: '2021-002',
                    studentEmail: 'maria.santos@neust.edu.ph',
                    studentPhone: '+639987654321',
                    statementOfPurpose: 'I come from a low-income family and this financial aid would greatly help me continue my studies without financial burden.',
                    currentScholarship: 'yes',
                    currentScholarshipDetails: 'Academic Achievement Grant - $1000',
                    pwdMember: 'no',
                    pwdDetails: '',
                    status: 'approved',
                    submittedAt: new Date(Date.now() - 86400000).toISOString()
                },
                {
                    id: 'app3',
                    scholarshipId: '3',
                    studentName: 'Jose Reyes',
                    studentId: '2020-003',
                    studentEmail: 'jose.reyes@neust.edu.ph',
                    studentPhone: '+639555555555',
                    statementOfPurpose: 'As a STEM student, I have developed an innovative project that addresses environmental sustainability. This grant would help me further my research.',
                    currentScholarship: 'no',
                    currentScholarshipDetails: '',
                    pwdMember: 'yes',
                    pwdDetails: 'Visual impairment - requires assistive technology',
                    status: 'rejected',
                    submittedAt: new Date(Date.now() - 172800000).toISOString()
                },
                {
                    id: 'app4',
                    scholarshipId: '4',
                    studentName: 'Ana Garcia',
                    studentId: '2022-004',
                    studentEmail: 'ana.garcia@neust.edu.ph',
                    studentPhone: '+639777777777',
                    statementOfPurpose: 'I have dedicated over 150 hours to community service programs, focusing on education outreach for underprivileged children.',
                    currentScholarship: 'no',
                    currentScholarshipDetails: '',
                    pwdMember: 'no',
                    pwdDetails: '',
                    status: 'pending',
                    submittedAt: new Date().toISOString()
                }
            ];
            
            const existingApplications = JSON.parse(localStorage.getItem('applications') || '[]');
            const allApplications = [...existingApplications, ...sampleApplications];
            localStorage.setItem('applications', JSON.stringify(allApplications));
            localStorage.setItem('sampleApplicationsAdded', 'true');
        }
    }

    static getUsers() {
        return JSON.parse(localStorage.getItem('users') || '[]');
    }

    static saveUser(user) {
        const users = this.getUsers();
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
    }

    static getUserByEmail(email) {
        const users = this.getUsers();
        return users.find(u => u.email === email);
    }

    static getScholarships() {
        return JSON.parse(localStorage.getItem('scholarships') || '[]');
    }

    static saveScholarship(scholarship) {
        const scholarships = this.getScholarships();
        if (scholarship.id) {
            const index = scholarships.findIndex(s => s.id === scholarship.id);
            if (index !== -1) {
                scholarships[index] = scholarship;
            }
        } else {
            scholarship.id = Date.now().toString();
            scholarship.createdAt = new Date().toISOString();
            scholarships.push(scholarship);
        }
        localStorage.setItem('scholarships', JSON.stringify(scholarships));
        return scholarship;
    }

    static deleteScholarship(id) {
        const scholarships = this.getScholarships();
        const filtered = scholarships.filter(s => s.id !== id);
        localStorage.setItem('scholarships', JSON.stringify(filtered));
    }

    static getApplications() {
        return JSON.parse(localStorage.getItem('applications') || '[]');
    }

    static saveApplication(application) {
        const applications = this.getApplications();
        application.id = application.id || Date.now().toString();
        application.submittedAt = application.submittedAt || new Date().toISOString();
        applications.push(application);
        localStorage.setItem('applications', JSON.stringify(applications));
        return application;
    }

    static updateApplication(id, updates) {
        const applications = this.getApplications();
        const index = applications.findIndex(a => a.id === id);
        if (index !== -1) {
            applications[index] = { ...applications[index], ...updates };
            localStorage.setItem('applications', JSON.stringify(applications));
            return applications[index];
        }
        return null;
    }

    static getAdminUsers() {
        return JSON.parse(localStorage.getItem('adminUsers') || '[]');
    }

    static getAdminByEmail(email) {
        const admins = this.getAdminUsers();
        return admins.find(a => a.email === email);
    }
}

// Authentication
class Auth {
    static getCurrentUser() {
        return JSON.parse(sessionStorage.getItem('currentUser') || 'null');
    }

    static setCurrentUser(user) {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
    }

    static getCurrentAdmin() {
        return JSON.parse(sessionStorage.getItem('currentAdmin') || 'null');
    }

    static setCurrentAdmin(admin) {
        sessionStorage.setItem('currentAdmin', JSON.stringify(admin));
    }

    static logout() {
        sessionStorage.removeItem('currentUser');
        sessionStorage.removeItem('currentAdmin');
        window.location.href = 'index.html';
    }

    static requireAuth() {
        const user = this.getCurrentUser();
        const admin = this.getCurrentAdmin();
        if (!user && !admin) {
            window.location.href = 'index.html';
        }
    }

    static requireStudent() {
        const user = this.getCurrentUser();
        if (!user) {
            window.location.href = 'index.html';
        }
    }

    static requireAdmin() {
        const admin = this.getCurrentAdmin();
        if (!admin) {
            window.location.href = 'index.html';
        }
    }
}

// Initialize data on page load
DataManager.init();

// Index Page (Login/Register)
if (document.getElementById('loginForm')) {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            btn.classList.add('active');
            const targetForm = document.getElementById(`${tab}-form`);
            if (targetForm) {
                targetForm.classList.add('active');
            }
            
            // Handle wide class for registration form
            const loginContainer = document.querySelector('.login-container');
            if (tab === 'register') {
                loginContainer.classList.add('register-wide');
            } else {
                loginContainer.classList.remove('register-wide');
            }
        });
    });

    // Show register form
    document.getElementById('registerLink')?.addEventListener('click', (e) => {
        e.preventDefault();
        // Hide both login forms and show only register form
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('admin-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'block';
        // Add wide class for registration form
        document.querySelector('.login-container').classList.add('register-wide');
    });

    // Back to login
    document.getElementById('backToLogin')?.addEventListener('click', (e) => {
        e.preventDefault();
        // Hide register form and admin form, show student login form
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('admin-form').style.display = 'none';
        document.getElementById('login-form').style.display = 'block';
        // Remove wide class when going back to login
        document.querySelector('.login-container').classList.remove('register-wide');
    });

    // Login form
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const messageEl = document.getElementById('loginMessage');

        // Try to find user by email or student ID
        const user = DataManager.getUserByEmail(username) || 
                     DataManager.getUsers().find(u => u.studentId === username);
        
        if (user && user.password === password) {
            Auth.setCurrentUser(user);
            window.location.href = 'student-dashboard.html';
        } else {
            messageEl.textContent = 'Invalid username or password';
            messageEl.className = 'message error';
        }
    });

    // Register form
    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const messageEl = document.getElementById('registerMessage');
        const email = document.getElementById('regEmail').value;

        if (DataManager.getUserByEmail(email)) {
            messageEl.textContent = 'Email already registered';
            messageEl.className = 'message error';
            return;
        }

        const user = {
            name: document.getElementById('regName').value,
            studentId: document.getElementById('regStudentId').value,
            email: email,
            password: document.getElementById('regPassword').value,
            phone: document.getElementById('regPhone').value,
            gpa: '',
            year: '',
            program: ''
        };

        DataManager.saveUser(user);
        messageEl.textContent = 'Registration successful! Please login.';
        messageEl.className = 'message success';
        setTimeout(() => {
            document.querySelector('[data-tab="login"]').click();
            document.getElementById('loginEmail').value = email;
        }, 1500);
    });

    // Admin login form
    document.getElementById('adminForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('adminEmail').value;
        const password = document.getElementById('adminPassword').value;
        const messageEl = document.getElementById('adminMessage');

        const admin = DataManager.getAdminByEmail(username);
        if (admin && admin.password === password) {
            Auth.setCurrentAdmin(admin);
            window.location.href = 'admin-dashboard.html';
        } else {
            messageEl.textContent = 'Invalid username or password';
            messageEl.className = 'message error';
        }
    });
}

// Student Dashboard
if (document.getElementById('scholarshipsList')) {
    Auth.requireStudent();
    const currentUser = Auth.getCurrentUser();

    // Update sidebar user name
    if (document.getElementById('sidebarUserName')) {
        document.getElementById('sidebarUserName').textContent = currentUser.name || 'Anonymous';
    }

    // Set initial active states - consistent between desktop and mobile
    const scholarshipsToggle = document.querySelector('.dropdown-toggle');
    const availableSubItem = document.querySelector('[data-subsection="available"]');
    
    // Always keep Scholarships main item active
    if (scholarshipsToggle) {
        scholarshipsToggle.classList.add('active');
    }
    
    // Set Available as active initially (but will change based on clicks)
    if (availableSubItem) {
        availableSubItem.classList.add('active');
    }

    // Scholarships dropdown hover functionality
    const scholarshipsDropdown = document.querySelector('.sidebar-dropdown');
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    
    if (scholarshipsDropdown && dropdownToggle) {
        // Show dropdown on hover over the toggle button
        dropdownToggle.addEventListener('mouseenter', () => {
            scholarshipsDropdown.classList.add('open');
        });
        
        // Hide dropdown when leaving the dropdown area
        scholarshipsDropdown.addEventListener('mouseleave', () => {
            scholarshipsDropdown.classList.remove('open');
        });
        
        // Keep dropdown open when hovering over dropdown menu
        const dropdownMenu = document.getElementById('scholarshipsDropdown');
        if (dropdownMenu) {
            dropdownMenu.addEventListener('mouseenter', () => {
                scholarshipsDropdown.classList.add('open');
            });
            
            dropdownMenu.addEventListener('mouseleave', () => {
                scholarshipsDropdown.classList.remove('open');
            });
        }
    }

    // Scholarships sub-item navigation
    document.querySelectorAll('.sub-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const subsection = e.currentTarget.dataset.subsection;
            
            // Remove active class from all sidebar items including main toggle
            document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked sub-item only
            e.currentTarget.classList.add('active');
            
            // Sync with desktop tabs - update tab buttons to match
            const desktopTab = document.querySelector(`.sub-nav-btn[data-subsection="${subsection}"]`);
            if (desktopTab) {
                document.querySelectorAll('.sub-nav-btn').forEach(btn => btn.classList.remove('active'));
                desktopTab.classList.add('active');
            }
            
            // Hide the dropdown after selection on mobile
            if (window.innerWidth <= 768) {
                const scholarshipsDropdown = document.querySelector('.sidebar-dropdown');
                if (scholarshipsDropdown) {
                    scholarshipsDropdown.classList.remove('open');
                }
            }
            
            // Show scholarships section
            showSection('scholarships');
            
            // Show specific subsection
            showSubsection(subsection);
            
            // Handle specific subsection content
            document.querySelectorAll('#scholarships-section .subsection-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${subsection}-subsection`).classList.add('active');
            
            // Load appropriate content based on subsection
            if (subsection === 'available') {
                loadScholarships();
            } else if (subsection === 'approved' || subsection === 'rejected' || subsection === 'history') {
                loadApplications();
            }
            
            // Close mobile sidebar after selection
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    });

    // Show section function
    function showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show the target section
        const targetSection = document.getElementById(`${sectionId}-section`);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }

    // Show subsection function
    function showSubsection(subsectionId) {
        // Remove active class from all sub-nav buttons
        document.querySelectorAll('.sub-nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Add active class to clicked button
        document.querySelector(`[data-subsection="${subsectionId}"]`)?.classList.add('active');
    }

    // Financial Assistance Form Functions
    window.openFinancialAssistanceModal = function() {
        const modal = document.getElementById('financialAssistanceModal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            // Reset to step 1
            showFAStep(1);
        }
    };

    window.closeFinancialAssistanceModal = function() {
        const modal = document.getElementById('financialAssistanceModal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            // Reset form
            document.getElementById('financialAssistanceForm').reset();
            // Reset to step 1
            showFAStep(1);
        }
    };

    // Multi-step form navigation for Financial Assistance
    let currentFAStep = 1;
    const totalFASteps = 6;

    function showFAStep(step) {
        // Hide all steps
        document.querySelectorAll('.form-step').forEach(stepElement => {
            stepElement.classList.remove('active');
        });
        
        // Show current step
        document.getElementById(`fa-step-${step}`).classList.add('active');
        
        // Update progress indicators
        document.getElementById('currentStepFA').textContent = step;
        document.querySelectorAll('.dot').forEach(dot => {
            dot.classList.remove('active');
            if (parseInt(dot.dataset.step) <= step) {
                dot.classList.add('active');
            }
        });
        
        // Update navigation buttons
        const prevBtn = document.getElementById('fa-prevBtn');
        const nextBtn = document.getElementById('fa-nextBtn');
        const submitBtn = document.getElementById('fa-submitBtn');
        
        if (step === 1) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'inline-block';
            submitBtn.style.display = 'none';
        } else if (step === totalFASteps) {
            prevBtn.style.display = 'inline-block';
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-block';
        } else {
            prevBtn.style.display = 'inline-block';
            nextBtn.style.display = 'inline-block';
            submitBtn.style.display = 'none';
        }
        
        currentFAStep = step;
    }

    // Financial Assistance form navigation
    document.getElementById('fa-nextBtn')?.addEventListener('click', () => {
        if (currentFAStep < totalFASteps) {
            // Validate current step before proceeding
            if (validateFAStep(currentFAStep)) {
                showFAStep(currentFAStep + 1);
            }
        }
    });

    document.getElementById('fa-prevBtn')?.addEventListener('click', () => {
        if (currentFAStep > 1) {
            showFAStep(currentFAStep - 1);
        }
    });

    // Validate current step
    function validateFAStep(step) {
        const currentStepElement = document.getElementById(`fa-step-${step}`);
        const requiredFields = currentStepElement.querySelectorAll('[required]');
        
        for (let field of requiredFields) {
            if (!field.value.trim()) {
                showMessage(`Please fill in all required fields in Step ${step}`, 'error');
                field.focus();
                return false;
            }
        }
        
        // Special validation for file uploads
        if (step === 1) {
            const profilePicture = document.getElementById('profilePicture');
            if (!profilePicture.files || profilePicture.files.length === 0) {
                showMessage('Please upload your 1x1 picture', 'error');
                profilePicture.focus();
                return false;
            }
        }
        
        return true;
    }

    // PWD Status Change Handler
    document.getElementById('pwdStatus')?.addEventListener('change', (e) => {
        const pwdIdGroup = document.getElementById('pwdIdGroup');
        const pwdPhotoGroup = document.getElementById('pwdPhotoGroup');
        
        if (e.target.value === 'yes') {
            pwdIdGroup.style.display = 'block';
            pwdPhotoGroup.style.display = 'block';
        } else {
            pwdIdGroup.style.display = 'none';
            pwdPhotoGroup.style.display = 'none';
        }
    });

    // Current Scholarship Change Handler
    document.getElementById('hasCurrentScholarship')?.addEventListener('change', (e) => {
        const currentScholarshipDetailsGroup = document.getElementById('currentScholarshipDetailsGroup');
        
        if (e.target.value === 'yes') {
            currentScholarshipDetailsGroup.style.display = 'block';
        } else {
            currentScholarshipDetailsGroup.style.display = 'none';
        }
    });

    // Financial Assistance Form Submit Handler
    document.getElementById('financialAssistanceForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validate all steps before submission
        for (let i = 1; i <= totalFASteps; i++) {
            if (!validateFAStep(i)) {
                showFAStep(i);
                return;
            }
        }
        
        // Collect form data
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        
        // Add current user information
        const currentUser = Auth.getCurrentUser();
        data.studentEmail = currentUser.email;
        data.submittedAt = new Date().toISOString();
        
        // Save the financial assistance application
        const financialApplications = JSON.parse(localStorage.getItem('financialApplications') || '[]');
        const newApplication = {
            id: 'fa_' + Date.now(),
            ...data,
            status: 'pending',
            type: 'financial_assistance'
        };
        
        financialApplications.push(newApplication);
        localStorage.setItem('financialApplications', JSON.stringify(financialApplications));
        
        // Show success message
        showMessage('Financial assistance application submitted successfully!', 'success');
        
        // Close modal and reset form
        closeFinancialAssistanceModal();
        
        // Refresh applications list if needed
        loadApplications();
    });

    // Close modal when clicking outside
    document.getElementById('financialAssistanceModal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            closeFinancialAssistanceModal();
        }
    });

    // Close modal with close button
    document.querySelector('#financialAssistanceModal .close')?.addEventListener('click', closeFinancialAssistanceModal);

    // Navigation - Sidebar items
    document.querySelectorAll('.sidebar-item[data-section]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
            document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
            item.classList.add('active');
            const targetSection = document.getElementById(`${section}-section`);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            if (section === 'scholarships') {
                loadScholarships();
                // Also load applications in the scholarships section
                setTimeout(() => loadApplications(), 100);
            }
        });
    });

    // Logout
    document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        Auth.logout();
    });

    // Mobile sidebar toggle
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const sidebarClose = document.getElementById('sidebarClose');

    function openSidebar() {
        if (sidebar) sidebar.classList.add('active');
        if (sidebarOverlay) sidebarOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        // Hide the mobile menu toggle button when sidebar is open
        if (mobileMenuToggle) mobileMenuToggle.style.display = 'none';
    }

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove('active');
        if (sidebarOverlay) sidebarOverlay.classList.remove('active');
        document.body.style.overflow = '';
        // Show the mobile menu toggle button when sidebar is closed
        if (mobileMenuToggle) mobileMenuToggle.style.display = 'block';
    }

    mobileMenuToggle?.addEventListener('click', openSidebar);
    sidebarClose?.addEventListener('click', closeSidebar);
    sidebarOverlay?.addEventListener('click', closeSidebar);

    // Close sidebar when clicking on a menu item (mobile only)
    document.querySelectorAll('.sidebar-item[data-section]').forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                setTimeout(closeSidebar, 300);
            }
        });
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeSidebar();
        }
    });

    // Load initial data
    loadScholarships();
    
    // Load applications for different sections
    loadApplications();
    loadApprovedApplications();
    loadRejectedApplications();
    loadHistoryApplications();
    
    function loadScholarships() {
        const scholarships = DataManager.getScholarships().filter(s => s.status === 'active');
        const container = document.getElementById('scholarshipsList');
        if (!container) return;
        
        container.innerHTML = '';

        if (scholarships.length === 0) {
            container.innerHTML = '<p>No scholarships available at this time.</p>';
            loadApplications();
            return;
        }

        scholarships.forEach(scholarship => {
            const card = document.createElement('div');
            card.className = 'scholarship-card';
            card.innerHTML = `
                <h3>${scholarship.title}</h3>
                ${scholarship.amount ? `<div class="amount">$${scholarship.amount.toLocaleString()}</div>` : ''}
                <p style="color: var(--text-secondary); font-size: 0.9375rem; line-height: 1.6; margin: 1rem 0;">${scholarship.description}</p>
                <div class="deadline">Deadline: ${new Date(scholarship.deadline).toLocaleDateString()}</div>
                <div class="scholarship-actions">
                    <button class="btn btn-primary btn-small" onclick="openFinancialAssistanceModal()">Apply Now</button>
                </div>
            `;
            container.appendChild(card);
        });
        
        // Also load applications when scholarships are loaded
        loadApplications();
    }

    function loadApplications() {
        const applications = DataManager.getApplications().filter(a => a.studentEmail === currentUser.email);
        const container = document.getElementById('applicationsList');
        if (!container) return;
        
        container.innerHTML = '';

        if (applications.length === 0) {
            container.innerHTML = '<p>You have not submitted any applications yet.</p>';
            return;
        }

        const scholarships = DataManager.getScholarships();
        applications.forEach(application => {
            const scholarship = scholarships.find(s => s.id === application.scholarshipId);
            if (!scholarship) return;

            const card = document.createElement('div');
            card.className = 'application-card';
            card.innerHTML = `
                <div class="application-info">
                    <h3>${scholarship.title}</h3>
                    <p>Submitted: ${new Date(application.submittedAt).toLocaleDateString()}</p>
                    <p>Essay: ${application.essay.substring(0, 100)}...</p>
                </div>
                <div class="application-status">
                    <span class="status-badge ${application.status}">${application.status.replace('-', ' ').toUpperCase()}</span>
                </div>
            `;
            container.appendChild(card);
        });
    }

    function loadApprovedApplications() {
        const applications = DataManager.getApplications().filter(a => a.studentId === currentUser.id && a.status === 'approved');
        const scholarships = DataManager.getScholarships();
        const container = document.getElementById('approvedApplicationsList');
        if (!container) return;

        container.innerHTML = '';

        if (applications.length === 0) {
            container.innerHTML = '<p>No approved applications yet.</p>';
            return;
        }

        applications.forEach(application => {
            const scholarship = scholarships.find(s => s.id === application.scholarshipId);
            if (!scholarship) return;

            const card = document.createElement('div');
            card.className = 'application-card';
            card.innerHTML = `
                <div class="application-info">
                    <h3>${scholarship.title}</h3>
                    <p style="color: var(--text-secondary); font-size: 0.8125rem; margin: 0.25rem 0;"><strong>Amount:</strong> $${scholarship.amount ? scholarship.amount.toLocaleString() : '0'}</p>
                    <p style="color: var(--text-secondary); font-size: 0.8125rem; margin: 0.25rem 0;"><strong>Submitted:</strong> ${new Date(application.submittedAt).toLocaleDateString()}</p>
                    <p style="color: var(--text-secondary); font-size: 0.8125rem; margin: 0.25rem 0;"><strong>Approved:</strong> ${new Date(application.updatedAt || application.submittedAt).toLocaleDateString()}</p>
                </div>
                <div class="application-status">
                    <span class="status-badge approved">APPROVED</span>
                </div>
            `;
            container.appendChild(card);
        });
    }

    function loadRejectedApplications() {
        const applications = DataManager.getApplications().filter(a => a.studentId === currentUser.id && a.status === 'rejected');
        const scholarships = DataManager.getScholarships();
        const container = document.getElementById('rejectedApplicationsList');
        if (!container) return;

        container.innerHTML = '';

        if (applications.length === 0) {
            container.innerHTML = '<p>No rejected applications.</p>';
            return;
        }

        applications.forEach(application => {
            const scholarship = scholarships.find(s => s.id === application.scholarshipId);
            if (!scholarship) return;

            const card = document.createElement('div');
            card.className = 'application-card';
            card.innerHTML = `
                <div class="application-info">
                    <h3>${scholarship.title}</h3>
                    <p style="color: var(--text-secondary); font-size: 0.8125rem; margin: 0.25rem 0;"><strong>Amount:</strong> $${scholarship.amount ? scholarship.amount.toLocaleString() : '0'}</p>
                    <p style="color: var(--text-secondary); font-size: 0.8125rem; margin: 0.25rem 0;"><strong>Submitted:</strong> ${new Date(application.submittedAt).toLocaleDateString()}</p>
                    <p style="color: var(--text-secondary); font-size: 0.8125rem; margin: 0.25rem 0;"><strong>Rejected:</strong> ${new Date(application.updatedAt || application.submittedAt).toLocaleDateString()}</p>
                </div>
                <div class="application-status">
                    <span class="status-badge rejected">REJECTED</span>
                </div>
            `;
            container.appendChild(card);
        });
    }

    function loadHistoryApplications() {
        const applications = DataManager.getApplications().filter(a => a.studentId === currentUser.id);
        const scholarships = DataManager.getScholarships();
        const container = document.getElementById('historyApplicationsList');
        if (!container) return;

        container.innerHTML = '';

        if (applications.length === 0) {
            container.innerHTML = '<p>No application history available.</p>';
            return;
        }

        // Sort by date (newest first)
        applications.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));

        applications.forEach(application => {
            const scholarship = scholarships.find(s => s.id === application.scholarshipId);
            if (!scholarship) return;

            const card = document.createElement('div');
            card.className = 'application-card';
            card.innerHTML = `
                <div class="application-info">
                    <h3>${scholarship.title}</h3>
                    <p style="color: var(--text-secondary); font-size: 0.8125rem; margin: 0.25rem 0;"><strong>Amount:</strong> $${scholarship.amount ? scholarship.amount.toLocaleString() : '0'}</p>
                    <p style="color: var(--text-secondary); font-size: 0.8125rem; margin: 0.25rem 0;"><strong>Submitted:</strong> ${new Date(application.submittedAt).toLocaleDateString()}</p>
                    <p style="color: var(--text-secondary); font-size: 0.8125rem; margin: 0.25rem 0;"><strong>Last Updated:</strong> ${new Date(application.updatedAt || application.submittedAt).toLocaleDateString()}</p>
                </div>
                <div class="application-status">
                    <span class="status-badge ${application.status}">${application.status.replace('-', ' ').toUpperCase()}</span>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // Search and filter
    document.getElementById('searchInput')?.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('#scholarshipsList .scholarship-card');
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(searchTerm) ? 'block' : 'none';
        });
    });

    // Sub navigation tabs for scholarships
    document.querySelectorAll('.sub-nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const subsection = btn.getAttribute('data-subsection');
            
            // Update active button
            document.querySelectorAll('.sub-nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Show corresponding subsection
            document.querySelectorAll('.subsection-content').forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(`${subsection}-subsection`)?.classList.add('active');
        });
    });

    // Application form
    let uploadedFiles = [];

    document.getElementById('applicationDocuments')?.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        uploadedFiles = [...uploadedFiles, ...files];
        displayUploadedFiles();
    });

    function displayUploadedFiles() {
        const container = document.getElementById('uploadedFiles');
        container.innerHTML = '';
        uploadedFiles.forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <span>${file.name} (${(file.size / 1024).toFixed(2)} KB)</span>
                <button type="button" onclick="removeFile(${index})">Remove</button>
            `;
            container.appendChild(fileItem);
        });
    }

    window.removeFile = function(index) {
        uploadedFiles.splice(index, 1);
        displayUploadedFiles();
    };

    document.getElementById('applicationForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const scholarshipId = document.getElementById('applicationScholarshipId').value;
        const essay = document.getElementById('applicationEssay').value;
        const messageEl = document.getElementById('applicationMessage');

        // Check if already applied
        const existing = DataManager.getApplications().find(
            a => a.scholarshipId === scholarshipId && a.studentEmail === currentUser.email
        );

        if (existing) {
            messageEl.textContent = 'You have already applied for this scholarship';
            messageEl.className = 'message error';
            return;
        }

        const application = {
            scholarshipId: scholarshipId,
            studentEmail: currentUser.email,
            studentName: currentUser.name,
            studentId: currentUser.studentId,
            essay: essay,
            documents: uploadedFiles.map(f => ({ name: f.name, size: f.size })),
            status: 'pending'
        };

        DataManager.saveApplication(application);
        messageEl.textContent = 'Application submitted successfully!';
        messageEl.className = 'message success';
        uploadedFiles = [];
        
        setTimeout(() => {
            closeModal('applicationModal');
            loadApplications();
        }, 1500);
    });
}

// Admin Dashboard
if (document.getElementById('adminScholarshipsList')) {
    Auth.requireAdmin();
    const currentAdmin = Auth.getCurrentAdmin();

    // Update sidebar user name
    if (document.getElementById('adminUserName')) {
        document.getElementById('adminUserName').textContent = currentAdmin?.name || 'Administrator';
    }

    // Desktop sub-nav tabs functionality - sync with sidebar
    document.querySelectorAll('.sub-nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const subsection = e.currentTarget.dataset.subsection;
            
            // Remove active class from all sub-nav buttons
            document.querySelectorAll('.sub-nav-btn').forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            e.currentTarget.classList.add('active');
            
            // Sync with sidebar - update sidebar sub-items to match
            const sidebarSubItem = document.querySelector(`.sub-item[data-subsection="${subsection}"]`);
            if (sidebarSubItem) {
                document.querySelectorAll('.sub-item').forEach(i => i.classList.remove('active'));
                sidebarSubItem.classList.add('active');
            }
            
            // Handle specific subsection content
            document.querySelectorAll('#scholarships-section .subsection-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${subsection}-subsection`).classList.add('active');
            
            // Load appropriate content based on subsection
            if (subsection === 'available') {
                loadScholarships();
            } else if (subsection === 'approved' || subsection === 'rejected' || subsection === 'history') {
                loadApplications();
            }
        });
    });

    // Show section function
    function showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show the target section
        const targetSection = document.getElementById(`${sectionId}-section`);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }

    // Services dropdown specific functionality (separated from other dropdowns)
    const servicesDropdownContainer = document.getElementById('servicesDropdownContainer');
    const servicesDropdownToggle = document.querySelector('#servicesDropdownContainer .dropdown-toggle');
    
    if (servicesDropdownContainer && servicesDropdownToggle) {
        // Show dropdown on hover (services-specific behavior)
        servicesDropdownContainer.addEventListener('mouseenter', () => {
            servicesDropdownContainer.classList.add('open');
        });
        
        // Hide dropdown when leaving the services dropdown area
        servicesDropdownContainer.addEventListener('mouseleave', () => {
            servicesDropdownContainer.classList.remove('open');
        });
        
        // Keep dropdown open when hovering over dropdown menu
        const servicesDropdownMenu = document.getElementById('servicesDropdown');
        if (servicesDropdownMenu) {
            servicesDropdownMenu.addEventListener('mouseenter', () => {
                servicesDropdownContainer.classList.add('open');
            });
            
            servicesDropdownMenu.addEventListener('mouseleave', () => {
                servicesDropdownContainer.classList.remove('open');
            });
        }
    }

    
    // Services sub-item navigation
    document.querySelectorAll('.sub-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const subsection = e.currentTarget.dataset.subsection;
            
            // Remove active class from all sidebar items
            document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked sub-item
            e.currentTarget.classList.add('active');
            
            // Show services section with blank content
            showSection('services');
            
            // Clear all subsection content to show blank page
            document.querySelectorAll('#services-section .subsection-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Create a blank content area
            const servicesSection = document.getElementById('services-section');
            const existingBlank = document.getElementById('blank-content');
            
            if (!existingBlank) {
                const blankContent = document.createElement('div');
                blankContent.id = 'blank-content';
                blankContent.className = 'subsection-content active';
                blankContent.innerHTML = `
                    <div class="subsection-header">
                        <div>
                            <h2>${subsection.charAt(0).toUpperCase() + subsection.slice(1).replace('-', ' ')}</h2>
                            <p style="color: var(--text-secondary); font-size: 0.8125rem; margin-top: 0.25rem;">Content will be available soon</p>
                        </div>
                    </div>
                    <div class="blank-page-placeholder">
                        <div class="placeholder-icon">
                            <ion-icon name="construct-outline"></ion-icon>
                        </div>
                        <h3>Under Construction</h3>
                        <p>This section is currently being developed. Check back later for updates.</p>
                    </div>
                `;
                servicesSection.appendChild(blankContent);
            } else {
                // Update existing blank content
                existingBlank.classList.add('active');
                existingBlank.querySelector('h2').textContent = subsection.charAt(0).toUpperCase() + subsection.slice(1).replace('-', ' ');
            }
        });
    });

    // Navigation - Sidebar items
    document.querySelectorAll('.sidebar-item[data-section]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            
            // Close services dropdown when navigating to other sections
            if (section !== 'services') {
                document.querySelector('.sidebar-dropdown')?.classList.remove('open');
            }
            
            document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
            document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
            item.classList.add('active');
            const targetSection = document.getElementById(`${section}-section`);
            if (targetSection) {
                targetSection.classList.add('active');
            }

            if (section === 'dashboard') {
                loadDashboard();
            } else if (section === 'pending') {
                loadPendingApplications();
            } else if (section === 'scholarships') {
                // Show manage scholarships by default
                showSubsection('manage');
                loadAdminScholarships();
            }
        });
    });

    // Sub-navigation tabs within Scholarships section
    document.querySelectorAll('.sub-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const subsection = btn.dataset.subsection;
            showSubsection(subsection);

            if (subsection === 'manage') {
                loadAdminScholarships();
            } else if (subsection === 'applications') {
                loadAdminApplications();
            } else if (subsection === 'approved') {
                loadApprovedApplications();
            } else if (subsection === 'rejected') {
                loadRejectedApplications();
            }
        });
    });

    function showSubsection(subsection) {
        document.querySelectorAll('.sub-nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.subsection-content').forEach(s => s.classList.remove('active'));
        const btn = document.querySelector(`[data-subsection="${subsection}"]`);
        const content = document.getElementById(`${subsection}-subsection`);
        if (btn) btn.classList.add('active');
        if (content) content.classList.add('active');
    }

    // Dashboard tabs
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Logout
    document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        Auth.logout();
    });

    // Mobile sidebar toggle
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const sidebarClose = document.getElementById('sidebarClose');

    function openSidebar() {
        if (sidebar) sidebar.classList.add('active');
        if (sidebarOverlay) sidebarOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        // Hide the mobile menu toggle button when sidebar is open
        if (mobileMenuToggle) mobileMenuToggle.style.display = 'none';
    }

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove('active');
        if (sidebarOverlay) sidebarOverlay.classList.remove('active');
        document.body.style.overflow = '';
        // Show the mobile menu toggle button when sidebar is closed
        if (mobileMenuToggle) mobileMenuToggle.style.display = 'block';
    }

    mobileMenuToggle?.addEventListener('click', openSidebar);
    sidebarClose?.addEventListener('click', closeSidebar);
    sidebarOverlay?.addEventListener('click', closeSidebar);

    // Close sidebar when clicking on a menu item (mobile only)
    document.querySelectorAll('.sidebar-item[data-section]').forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                setTimeout(closeSidebar, 300);
            }
        });
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeSidebar();
        }
    });

    // Load initial data
    loadDashboard();
    updatePendingBadge();

    function loadDashboard() {
        const applications = DataManager.getApplications();
        const scholarships = DataManager.getScholarships();
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const todayApps = applications.filter(a => {
            const appDate = new Date(a.submittedAt);
            appDate.setHours(0, 0, 0, 0);
            return appDate.getTime() === today.getTime();
        });

        const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
        const monthApps = applications.filter(a => new Date(a.submittedAt) >= monthStart);

        const yearStart = new Date(today.getFullYear(), 0, 1);
        const yearApps = applications.filter(a => new Date(a.submittedAt) >= yearStart);

        document.getElementById('todayStat').textContent = todayApps.length.toLocaleString();
        document.getElementById('monthStat').textContent = monthApps.length.toLocaleString();
        document.getElementById('yearStat').textContent = yearApps.length.toLocaleString();

        // Calculate percentages (simplified)
        const prevToday = Math.max(0, todayApps.length - 1);
        const todayPercent = todayApps.length > 0 ? ((todayApps.length - prevToday) / prevToday * 100).toFixed(0) : 0;
        document.getElementById('todayPercent').textContent = todayPercent > 0 ? `+${todayPercent}%` : `${todayPercent}%`;
        document.getElementById('todayPercent').className = todayPercent > 0 ? 'stat-percentage positive' : 'stat-percentage';

        const prevMonth = Math.max(0, monthApps.length - 5);
        const monthPercent = monthApps.length > 0 ? ((monthApps.length - prevMonth) / prevMonth * 100).toFixed(0) : 0;
        document.getElementById('monthPercent').textContent = monthPercent > 0 ? `+${monthPercent}%` : `${monthPercent}%`;
        document.getElementById('monthPercent').className = monthPercent > 0 ? 'stat-percentage positive' : 'stat-percentage';

        const prevYear = Math.max(0, yearApps.length - 10);
        const yearPercent = yearApps.length > 0 ? ((yearApps.length - prevYear) / prevYear * 100).toFixed(0) : 0;
        document.getElementById('yearPercent').textContent = yearPercent > 0 ? `+${yearPercent}%` : `${yearPercent}%`;
        document.getElementById('yearPercent').className = yearPercent > 0 ? 'stat-percentage positive' : 'stat-percentage';

        // Load pending table
        loadPendingTable();
    }

    function loadPendingTable() {
        const applications = DataManager.getApplications().filter(a => a.status === 'pending');
        const scholarships = DataManager.getScholarships();
        const tbody = document.getElementById('pendingTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';

        if (applications.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-secondary);">No pending applications</td></tr>';
            return;
        }

        // Get campus filter value
        const campusFilter = document.getElementById('campusFilter')?.value || 'all';
        
        // Get student status filter values
        const pwdStatusFilter = document.getElementById('pwdStatusFilter')?.value || 'all';
        const scholarshipStatusFilter = document.getElementById('scholarshipStatusFilter')?.value || 'all';
        
        // Get date range filter values
        const dateFrom = document.getElementById('pendingDateFrom')?.value;
        const dateTo = document.getElementById('pendingDateTo')?.value;
        
        // Filter applications by campus first
        let filteredApplications = campusFilter === 'all' 
            ? applications 
            : applications.filter(app => {
                const scholarship = scholarships.find(s => s.id === app.scholarshipId);
                return scholarship && scholarship.campus === campusFilter;
            });

        // Apply student status filters (dropdown-based)
        const hasAnyStudentFilter = pwdStatusFilter !== 'all' || scholarshipStatusFilter !== 'all';
        if (hasAnyStudentFilter) {
            filteredApplications = filteredApplications.filter(app => {
                const student = students.find(s => s.id === app.studentId);
                if (!student) return false;

                // Check PWD status filter (dropdown)
                if (pwdStatusFilter !== 'all') {
                    switch (pwdStatusFilter) {
                        case 'pwd':
                            if (student.isPwd !== true) return false;
                            break;
                        case 'not-pwd':
                            if (student.isPwd === true) return false;
                            break;
                        default:
                            break;
                    }
                }
                
                // Check scholarship status filter (dropdown)
                if (scholarshipStatusFilter !== 'all') {
                    switch (scholarshipStatusFilter) {
                        case 'has-scholarship':
                            return student.hasActiveScholarship === true;
                        case 'no-scholarship-ever':
                            return !student.hasHadScholarship;
                        default:
                            return true;
                    }
                }
                
                return true;
            });
        }

        // Apply date range filter
        if (dateFrom || dateTo) {
            filteredApplications = filteredApplications.filter(app => {
                const appDate = new Date(app.submittedAt);
                appDate.setHours(0, 0, 0, 0); // Set to start of day for comparison
                
                if (dateFrom) {
                    const fromDate = new Date(dateFrom);
                    fromDate.setHours(0, 0, 0, 0);
                    if (appDate < fromDate) return false;
                }
                
                if (dateTo) {
                    const toDate = new Date(dateTo);
                    toDate.setHours(23, 59, 59, 999); // Set to end of day for comparison
                    if (appDate > toDate) return false;
                }
                
                return true;
            });
        }

        filteredApplications.forEach(application => {
            const scholarship = scholarships.find(s => s.id === application.scholarshipId);
            if (!scholarship) return;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${new Date(application.submittedAt).toLocaleDateString()}</td>
                <td>${application.studentName}</td>
                <td>${scholarship.title}</td>
                <td>${application.studentId}</td>
                <td>$${scholarship.amount ? scholarship.amount.toLocaleString() : '0'}</td>
                <td>
                    <button class="table-action-btn" onclick="reviewApplication('${application.id}')" title="Review">
                        ✓
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    function loadPendingApplications() {
        const applications = DataManager.getApplications().filter(a => a.status === 'pending');
        const scholarships = DataManager.getScholarships();
        const tbody = document.getElementById('pendingApplicationsTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';

        if (applications.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-secondary);">No pending applications</td></tr>';
            return;
        }

        applications.forEach(application => {
            const scholarship = scholarships.find(s => s.id === application.scholarshipId);
            if (!scholarship) return;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${new Date(application.submittedAt).toLocaleDateString()}</td>
                <td>${application.studentName}</td>
                <td>${scholarship.title}</td>
                <td>${application.studentId}</td>
                <td>$${scholarship.amount ? scholarship.amount.toLocaleString() : '0'}</td>
                <td>
                    <button class="table-action-btn" onclick="reviewApplication('${application.id}')" title="Review">
                        ✓
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    function loadApprovedApplications() {
        const applications = DataManager.getApplications().filter(a => a.status === 'approved');
        const scholarships = DataManager.getScholarships();
        const tbody = document.getElementById('approvedApplicationsTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (applications.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No approved applications yet.</td></tr>';
            return;
        }

        // Get campus filter value
        const campusFilter = document.getElementById('approvedCampusFilter')?.value || 'all';
        
        // Filter applications by campus
        const filteredApplications = campusFilter === 'all' 
            ? applications 
            : applications.filter(app => {
                const scholarship = scholarships.find(s => s.id === app.scholarshipId);
                return scholarship && scholarship.campus === campusFilter;
            });

        filteredApplications.forEach(application => {
            const scholarship = scholarships.find(s => s.id === application.scholarshipId);
            if (!scholarship) return;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div style="font-weight: 600; color: var(--text-primary);">${application.studentName}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">${application.studentId}</div>
                </td>
                <td>
                    <div style="font-weight: 500;">${scholarship.title}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">${scholarship.amount ? '$' + scholarship.amount.toLocaleString() : 'N/A'}</div>
                </td>
                <td>${new Date(application.submittedAt).toLocaleDateString()}</td>
                <td>
                    <span class="status-badge approved">APPROVED</span>
                </td>
                <td>${scholarship.campus || 'Main Campus'}</td>
                <td>
                    <div style="display: flex; gap: 0.25rem;">
                        <button class="table-action-btn print-btn" onclick="printApplication('${application.id}')" title="Print Application">
                            <ion-icon name="print-outline"></ion-icon>
                        </button>
                        <button class="table-action-btn view-btn" onclick="reviewApplication('${application.id}')" title="Review Application">
                            <ion-icon name="eye-outline"></ion-icon>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    function loadRejectedApplications() {
        const applications = DataManager.getApplications().filter(a => a.status === 'rejected');
        const scholarships = DataManager.getScholarships();
        const tbody = document.getElementById('rejectedApplicationsTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (applications.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No rejected applications yet.</td></tr>';
            return;
        }

        // Get campus filter value
        const campusFilter = document.getElementById('rejectedCampusFilter')?.value || 'all';
        
        // Filter applications by campus
        const filteredApplications = campusFilter === 'all' 
            ? applications 
            : applications.filter(app => {
                const scholarship = scholarships.find(s => s.id === app.scholarshipId);
                return scholarship && scholarship.campus === campusFilter;
            });

        filteredApplications.forEach(application => {
            const scholarship = scholarships.find(s => s.id === application.scholarshipId);
            if (!scholarship) return;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div style="font-weight: 600; color: var(--text-primary);">${application.studentName}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">${application.studentId}</div>
                </td>
                <td>
                    <div style="font-weight: 500;">${scholarship.title}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">${scholarship.amount ? '$' + scholarship.amount.toLocaleString() : 'N/A'}</div>
                </td>
                <td>${new Date(application.submittedAt).toLocaleDateString()}</td>
                <td>
                    <span class="status-badge rejected">REJECTED</span>
                </td>
                <td>${scholarship.campus || 'GT Campus'}</td>
                <td>
                    <div style="display: flex; gap: 0.25rem;">
                        <button class="table-action-btn print-btn" onclick="printApplication('${application.id}')" title="Print Application">
                            <ion-icon name="print-outline"></ion-icon>
                        </button>
                        <button class="table-action-btn view-btn" onclick="reviewApplication('${application.id}')" title="Review Application">
                            <ion-icon name="eye-outline"></ion-icon>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    function updatePendingBadge() {
        const pendingCount = DataManager.getApplications().filter(a => a.status === 'pending').length;
        const badge = document.getElementById('pendingBadge');
        if (badge) {
            badge.textContent = pendingCount;
            if (pendingCount === 0) {
                badge.style.display = 'none';
            } else {
                badge.style.display = 'inline-flex';
            }
        }
    }

    // Search and filter for pending
    document.getElementById('pendingSearch')?.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#pendingTableBody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });

    // Campus filter for pending
    document.getElementById('campusFilter')?.addEventListener('change', (e) => {
        loadPendingTable();
    });

    // Student status filters for pending (dropdown-based)
    document.getElementById('pwdStatusFilter')?.addEventListener('change', (e) => {
        loadPendingTable();
    });

    document.getElementById('scholarshipStatusFilter')?.addEventListener('change', (e) => {
        loadPendingTable();
    });

    // Date range filters for pending
    document.getElementById('pendingDateFrom')?.addEventListener('change', (e) => {
        loadPendingTable();
    });

    document.getElementById('pendingDateTo')?.addEventListener('change', (e) => {
        loadPendingTable();
    });

    // Campus filter for all applications
    document.getElementById('appCampusFilter')?.addEventListener('change', (e) => {
        loadAdminApplications();
    });

    // Student status filters for all applications (dropdown-based)
    document.getElementById('appPwdStatusFilter')?.addEventListener('change', (e) => {
        loadAdminApplications();
    });

    document.getElementById('appScholarshipStatusFilter')?.addEventListener('change', (e) => {
        loadAdminApplications();
    });

    document.getElementById('pendingSearchFilter')?.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#pendingApplicationsTableBody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });

    function loadAdminScholarships() {
        const scholarships = DataManager.getScholarships();
        const container = document.getElementById('adminScholarshipsList');
        container.innerHTML = '';

        if (scholarships.length === 0) {
            container.innerHTML = '<p>No scholarships created yet.</p>';
            return;
        }

        scholarships.forEach(scholarship => {
            const card = document.createElement('div');
            card.className = 'scholarship-card';
            card.innerHTML = `
                <h3>${scholarship.title}</h3>
                ${scholarship.amount ? `<div class="amount">$${scholarship.amount.toLocaleString()}</div>` : ''}
                <p style="color: var(--text-secondary); font-size: 0.875rem; line-height: 1.6; margin: 0.75rem 0;">${scholarship.description}</p>
                <div class="deadline">Deadline: ${new Date(scholarship.deadline).toLocaleDateString()}</div>
                <span class="status-badge ${scholarship.status}">${scholarship.status}</span>
                <div class="scholarship-actions">
                    <button class="btn btn-primary btn-small" onclick="
                        document.getElementById('scholarshipFormTitle').textContent='Edit Scholarship';
                        document.getElementById('scholarshipTitle').value='${scholarship.title}';
                        document.getElementById('scholarshipDescription').value='${scholarship.description.replace(/'/g, "\\'")}';
                        document.getElementById('scholarshipAmount').value='${scholarship.amount || ''}';
                        document.getElementById('scholarshipDeadline').value='${scholarship.deadline}';
                        document.getElementById('scholarshipEligibility').value='${scholarship.eligibility ? scholarship.eligibility.replace(/'/g, "\\'") : ''}';
                        document.getElementById('scholarshipRequirements').value='${scholarship.requirements ? scholarship.requirements.replace(/'/g, "\\'") : ''}';
                        document.getElementById('scholarshipStatus').value='${scholarship.status}';
                        document.getElementById('scholarshipFormModal').classList.add('active');
                    ">Edit</button>
                    <button class="btn btn-danger btn-small" onclick="
                        if(confirm('Are you sure you want to delete this scholarship?')) { 
                            const card = this.closest('.scholarship-card');
                            card.style.transition = 'all 0.3s ease';
                            card.style.opacity = '0';
                            card.style.transform = 'scale(0.8)';
                            setTimeout(() => card.remove(), 300);
                        }
                    ">Delete</button>
                </div>
            `;
            container.appendChild(card);
        });
    }

    function loadAdminApplications() {
        const applications = DataManager.getApplications();
        const scholarships = DataManager.getScholarships();
        const tbody = document.getElementById('adminApplicationsTableBody');
        tbody.innerHTML = '';

        if (applications.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No applications submitted yet.</td></tr>';
            return;
        }

        // Get campus filter value
        const campusFilter = document.getElementById('appCampusFilter')?.value || 'all';
        
        // Get student status filter values
        const appPwdStatusFilter = document.getElementById('appPwdStatusFilter')?.value || 'all';
        const appScholarshipStatusFilter = document.getElementById('appScholarshipStatusFilter')?.value || 'all';
        
        // Filter applications by campus first
        let filteredApplications = campusFilter === 'all' 
            ? applications 
            : applications.filter(app => {
                const scholarship = scholarships.find(s => s.id === app.scholarshipId);
                return scholarship && scholarship.campus === campusFilter;
            });

        // Apply student status filters (dropdown-based)
        const hasAnyStudentFilter = appPwdStatusFilter !== 'all' || appScholarshipStatusFilter !== 'all';
        if (hasAnyStudentFilter) {
            filteredApplications = filteredApplications.filter(app => {
                const student = students.find(s => s.id === app.studentId);
                if (!student) return false;

                // Check PWD status filter (dropdown)
                if (appPwdStatusFilter !== 'all') {
                    switch (appPwdStatusFilter) {
                        case 'pwd':
                            if (student.isPwd !== true) return false;
                            break;
                        case 'not-pwd':
                            if (student.isPwd === true) return false;
                            break;
                        default:
                            break;
                    }
                }
                
                // Check scholarship status filter (dropdown)
                if (appScholarshipStatusFilter !== 'all') {
                    switch (appScholarshipStatusFilter) {
                        case 'has-scholarship':
                            return student.hasActiveScholarship === true;
                        case 'no-scholarship-ever':
                            return !student.hasHadScholarship;
                        default:
                            return true;
                    }
                }
                
                return true;
            });
        }

        filteredApplications.forEach(application => {
            const scholarship = scholarships.find(s => s.id === application.scholarshipId);
            if (!scholarship) return;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div style="font-weight: 600; color: var(--text-primary);">${application.studentName}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">${application.studentId}</div>
                </td>
                <td>
                    <div style="font-weight: 500;">${scholarship.title}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">${scholarship.amount ? '$' + scholarship.amount.toLocaleString() : 'N/A'}</div>
                </td>
                <td>${new Date(application.submittedAt).toLocaleDateString()}</td>
                <td>
                    <span class="status-badge ${application.status}">${application.status.replace('-', ' ').toUpperCase()}</span>
                </td>
                <td>${scholarship.campus || 'GT Campus'}</td>
                <td>
                    <div style="display: flex; gap: 0.25rem;">
                        <button class="table-action-btn print-btn" onclick="printApplication('${application.id}')" title="Print Application">
                            <ion-icon name="print-outline"></ion-icon>
                        </button>
                        <button class="table-action-btn view-btn" onclick="reviewApplication('${application.id}')" title="Review Application">
                            <ion-icon name="eye-outline"></ion-icon>
                        </button>
                        ${application.status === 'pending' ? `
                            <button class="table-action-btn reject-btn" onclick="rejectApplication('${application.id}')" title="Reject Application">
                                <ion-icon name="close-outline"></ion-icon>
                            </button>
                        ` : ''}
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // Add scholarship
    document.getElementById('addScholarshipBtn')?.addEventListener('click', () => {
        document.getElementById('scholarshipFormTitle').textContent = 'Add New Scholarship';
        document.getElementById('scholarshipForm').reset();
        document.getElementById('scholarshipFormId').value = '';
        openModal('scholarshipFormModal');
    });

    // Scholarship form
    document.getElementById('scholarshipForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('scholarshipFormId').value;
        const scholarship = {
            id: id || undefined,
            title: document.getElementById('scholarshipTitle').value,
            description: document.getElementById('scholarshipDescription').value,
            amount: parseFloat(document.getElementById('scholarshipAmount').value) || 0,
            deadline: document.getElementById('scholarshipDeadline').value,
            eligibility: document.getElementById('scholarshipEligibility').value,
            requirements: document.getElementById('scholarshipRequirements').value,
            status: document.getElementById('scholarshipStatus').value
        };

        DataManager.saveScholarship(scholarship);
        document.getElementById('scholarshipFormMessage').textContent = 'Scholarship saved successfully!';
        document.getElementById('scholarshipFormMessage').className = 'message success';
        setTimeout(() => {
            closeModal('scholarshipFormModal');
            loadAdminScholarships();
        }, 1500);
    });

    // Edit scholarship
    window.editScholarship = function(id) {
        const scholarship = DataManager.getScholarships().find(s => s.id === id);
        if (!scholarship) return;

        document.getElementById('scholarshipFormTitle').textContent = 'Edit Scholarship';
        document.getElementById('scholarshipFormId').value = scholarship.id;
        document.getElementById('scholarshipTitle').value = scholarship.title;
        document.getElementById('scholarshipDescription').value = scholarship.description;
        document.getElementById('scholarshipAmount').value = scholarship.amount || '';
        document.getElementById('scholarshipDeadline').value = scholarship.deadline;
        document.getElementById('scholarshipEligibility').value = scholarship.eligibility;
        document.getElementById('scholarshipRequirements').value = scholarship.requirements || '';
        document.getElementById('scholarshipStatus').value = scholarship.status;
        openModal('scholarshipFormModal');
    };

    // Delete scholarship
    window.deleteScholarship = function(id) {
        if (confirm('Are you sure you want to delete this scholarship?')) {
            DataManager.deleteScholarship(id);
            loadAdminScholarships();
        }
    };

    // Review application
    window.reviewApplication = function(id) {
        const application = DataManager.getApplications().find(a => a.id === id);
        if (!application) return;

        const scholarship = DataManager.getScholarships().find(s => s.id === application.scholarshipId);
        const container = document.getElementById('applicationReviewContent');
        container.innerHTML = `
            <h2>Application Review</h2>
            <div class="review-section">
                <h3>Scholarship</h3>
                <p><strong>${scholarship.title}</strong></p>
            </div>
            <div class="review-section">
                <h3>Student Information</h3>
                <p><strong>Name:</strong> ${application.studentName}</p>
                <p><strong>Student ID:</strong> ${application.studentId}</p>
                <p><strong>Email:</strong> ${application.studentEmail}</p>
                <p><strong>Submitted:</strong> ${new Date(application.submittedAt).toLocaleDateString()}</p>
            </div>
            <div class="review-section">
                <h3>Statement of Purpose</h3>
                <p>${application.essay}</p>
            </div>
            <div class="review-section">
                <h3>Documents</h3>
                ${application.documents && application.documents.length > 0 
                    ? application.documents.map(d => `<p>📄 ${d.name} (${(d.size / 1024).toFixed(2)} KB)</p>`).join('')
                    : '<p>No documents uploaded</p>'}
            </div>
            <div class="review-section">
                <h3>Current Status</h3>
                <span class="status-badge ${application.status}">${application.status.replace('-', ' ').toUpperCase()}</span>
            </div>
            <div class="review-actions">
                <button class="btn btn-success" onclick="updateApplicationStatus('${id}', 'approved')">Approve</button>
                <button class="btn btn-warning" onclick="updateApplicationStatus('${id}', 'under-review')">Mark Under Review</button>
                <button class="btn btn-danger" onclick="updateApplicationStatus('${id}', 'rejected')">Reject</button>
            </div>
        `;
        openModal('applicationReviewModal');
    };

    // Update application status
    window.updateApplicationStatus = function(id, status) {
        DataManager.updateApplication(id, { status: status });
        closeModal('applicationReviewModal');
        loadAdminApplications();
        loadDashboard();
        loadPendingApplications();
        loadApprovedApplications();
        loadRejectedApplications();
        updatePendingBadge();
    };

    // Print application function
    window.printApplication = function(applicationId) {
        const application = DataManager.getApplications().find(app => app.id === applicationId);
        const scholarship = DataManager.getScholarships().find(s => s.id === application.scholarshipId);
        
        if (!application || !scholarship) {
            showMessage('Application not found', 'error');
            return;
        }

        // Create print content
        const printContent = `
            <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto;">
                <div style="text-align: center; margin-bottom: 30px;">
                    <h1 style="color: #3b82f6; margin-bottom: 10px;">Scholarship Application</h1>
                    <h2 style="color: #1f2937; margin-bottom: 5px;">${scholarship.title}</h2>
                    <p style="color: #6b7280; font-size: 14px;">Application ID: ${application.id}</p>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
                    <div>
                        <h3 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px;">Student Information</h3>
                        <p><strong>Name:</strong> ${application.studentName}</p>
                        <p><strong>Student ID:</strong> ${application.studentId}</p>
                        <p><strong>Email:</strong> ${application.studentEmail}</p>
                        <p><strong>Phone:</strong> ${application.studentPhone || 'N/A'}</p>
                    </div>
                    <div>
                        <h3 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px;">Application Details</h3>
                        <p><strong>Scholarship:</strong> ${scholarship.title}</p>
                        <p><strong>Amount:</strong> ${scholarship.amount ? '$' + scholarship.amount.toLocaleString() : 'N/A'}</p>
                        <p><strong>Submitted:</strong> ${new Date(application.submittedAt).toLocaleDateString()}</p>
                        <p><strong>Status:</strong> ${application.status.replace('-', ' ').toUpperCase()}</p>
                    </div>
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h3 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px;">Statement of Purpose</h3>
                    <p style="line-height: 1.6; color: #4b5563;">${application.statementOfPurpose || 'N/A'}</p>
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h3 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px;">Additional Information</h3>
                    <p><strong>Current Scholarship:</strong> ${application.currentScholarship || 'No'}</p>
                    ${application.currentScholarshipDetails ? `<p><strong>Current Scholarship Details:</strong> ${application.currentScholarshipDetails}</p>` : ''}
                    <p><strong>PWD Member:</strong> ${application.pwdMember || 'No'}</p>
                    ${application.pwdDetails ? `<p><strong>PWD Details:</strong> ${application.pwdDetails}</p>` : ''}
                </div>
                
                <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                    <p style="color: #6b7280; font-size: 12px;">Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
                </div>
            </div>
        `;

        // Create print window
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Application - ${application.studentName}</title>
                <style>
                    @media print {
                        body { margin: 0; }
                        .no-print { display: none; }
                    }
                </style>
            </head>
            <body>
                ${printContent}
                <script>
                    window.onload = function() {
                        window.print();
                        window.close();
                    }
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    };

    // Campus filter for approved applications
    document.getElementById('approvedCampusFilter')?.addEventListener('change', () => {
        loadApprovedApplications();
    });

    // Search for approved applications
    document.getElementById('approvedSearchInput')?.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#approvedApplicationsTableBody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });

    // Campus filter for rejected applications
    document.getElementById('rejectedCampusFilter')?.addEventListener('change', () => {
        loadRejectedApplications();
    });

    // Search for rejected applications
    document.getElementById('rejectedSearchInput')?.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#rejectedApplicationsTableBody tr');
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });  // Cancel button
    document.getElementById('cancelScholarshipBtn')?.addEventListener('click', () => {
        closeModal('scholarshipFormModal');
    });
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Close modals on X click
document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
        const modal = closeBtn.closest('.modal');
        if (modal) {
            modal.classList.remove('active');
        }
    });
});

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modals on outside click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal.id);
        }
    });
});

// Close buttons
document.querySelectorAll('.close').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const modal = btn.closest('.modal');
        if (modal) {
            closeModal(modal.id);
        }
    });
});

// Open application modal directly (Student)
window.openApplicationModal = function(id) {
    console.log('Opening application modal for scholarship:', id);
    const scholarship = DataManager.getScholarships().find(s => s.id === id);
    if (!scholarship) {
        console.log('Scholarship not found:', id);
        return;
    }

    // Set scholarship ID and show scholarship info in step 1
    document.getElementById('applicationScholarshipId').value = id;
    
    // Update form header with scholarship title
    const formHeader = document.querySelector('.form-header h2');
    if (formHeader) {
        formHeader.textContent = `Apply for ${scholarship.title}`;
    }

    // Add scholarship info to first step
    const firstStep = document.getElementById('step-1');
    const scholarshipInfo = document.createElement('div');
    scholarshipInfo.className = 'scholarship-info-card';
    scholarshipInfo.innerHTML = `
        <div class="scholarship-summary">
            <h4>${scholarship.title}</h4>
            ${scholarship.amount ? `<div class="amount">$${scholarship.amount.toLocaleString()}</div>` : ''}
            <div class="deadline-info">
                <strong>Deadline:</strong> ${new Date(scholarship.deadline).toLocaleDateString()}
            </div>
            <div class="description">
                ${scholarship.description}
            </div>
        </div>
    `;
    
    // Insert scholarship info at the beginning of the first step
    const formSection = firstStep.querySelector('.form-section');
    if (formSection && !firstStep.querySelector('.scholarship-info-card')) {
        formSection.insertBefore(scholarshipInfo, formSection.querySelector('.google-form'));
    }

    // Reset to first step
    showStep(1);
    openModal('applicationModal');
};

// View scholarship details (Student) - Updated to show details then apply
window.viewScholarshipDetails = function(id) {
    const scholarship = DataManager.getScholarships().find(s => s.id === id);
    if (!scholarship) return;

    const container = document.getElementById('scholarshipDetails');
    container.innerHTML = `
        <h2>${scholarship.title}</h2>
        ${scholarship.amount ? `<div class="amount" style="font-size: 1.5rem; margin: 1rem 0;">$${scholarship.amount.toLocaleString()}</div>` : ''}
        <div class="review-section">
            <h3>Description</h3>
            <p>${scholarship.description}</p>
        </div>
        <div class="review-section">
            <h3>Eligibility Criteria</h3>
            <p>${scholarship.eligibility}</p>
        </div>
        <div class="review-section">
            <h3>Required Documents</h3>
            <p>${scholarship.requirements || 'No specific documents required'}</p>
        </div>
        <div class="review-section">
            <h3>Application Deadline</h3>
            <p><strong>${new Date(scholarship.deadline).toLocaleDateString()}</strong></p>
        </div>
        <div class="review-actions">
            <button class="btn btn-primary" onclick="openFinancialAssistanceModal()">Apply Now</button>
        </div>
    `;
    openModal('scholarshipModal');
};

// Multi-step form navigation
let currentStep = 1;
const totalSteps = 4;

function showStep(step) {
    currentStep = step;
    
    // Hide all steps
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    
    // Show current step
    document.getElementById(`step-${step}`).classList.add('active');
    
    // Update progress dots
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index < step - 1) {
            dot.classList.add('completed');
        } else if (index === step - 1) {
            dot.classList.add('active');
        }
    });
    
    // Update progress text
    document.getElementById('currentStep').textContent = step;
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    prevBtn.style.display = step === 1 ? 'none' : 'block';
    nextBtn.style.display = step === totalSteps ? 'none' : 'block';
    submitBtn.style.display = step === totalSteps ? 'block' : 'none';
}

// Next button functionality
document.getElementById('nextBtn')?.addEventListener('click', () => {
    if (currentStep < totalSteps) {
        showStep(currentStep + 1);
    }
});

// Previous button functionality
document.getElementById('prevBtn')?.addEventListener('click', () => {
    if (currentStep > 1) {
        showStep(currentStep - 1);
    }
});

// Submit button functionality
document.getElementById('submitBtn')?.addEventListener('click', () => {
    submitApplication();
});

// Character counter for essay
document.getElementById('applicationEssay')?.addEventListener('input', (e) => {
    const charCount = e.target.value.length;
    const charCountElement = document.getElementById('charCount');
    if (charCountElement) {
        charCountElement.textContent = charCount;
    }
});

// Handle scholarship radio buttons
document.querySelectorAll('input[name="currentScholarship"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        const detailsField = document.getElementById('currentScholarshipDetails');
        if (e.target.value === 'yes') {
            detailsField.style.display = 'block';
            detailsField.required = true;
        } else {
            detailsField.style.display = 'none';
            detailsField.required = false;
            detailsField.value = '';
        }
    });
});

// Handle PWD radio buttons
document.querySelectorAll('input[name="pwdMember"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        const detailsField = document.getElementById('pwdDetails');
        if (e.target.value === 'yes') {
            detailsField.style.display = 'block';
            detailsField.required = true;
        } else {
            detailsField.style.display = 'none';
            detailsField.required = false;
            detailsField.value = '';
        }
    });
});

// File upload area click handler
document.getElementById('fileUploadArea')?.addEventListener('click', () => {
    document.getElementById('applicationDocuments')?.click();
});

// File upload drag and drop
const fileUploadArea = document.getElementById('fileUploadArea');
if (fileUploadArea) {
    fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.style.borderColor = '#1a73e8';
        fileUploadArea.style.background = '#f0f7ff';
    });
    
    fileUploadArea.addEventListener('dragleave', (e) => {
        e.preventDefault();
        fileUploadArea.style.borderColor = '#dadce0';
        fileUploadArea.style.background = '#f8f9fa';
    });
    
    fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileUploadArea.style.borderColor = '#dadce0';
        fileUploadArea.style.background = '#f8f9fa';
        
        const files = Array.from(e.dataTransfer.files);
        handleFileUpload(files);
    });
}

// File upload handler
function handleFileUpload(files) {
    const uploadedFiles = [];
    const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
    
    files.forEach(file => {
        if (validTypes.includes(file.type) && file.size <= 10 * 1024 * 1024) {
            uploadedFiles.push(file);
        }
    });
    
    displayUploadedFiles(uploadedFiles);
}

// Display uploaded files
function displayUploadedFiles(files) {
    const container = document.getElementById('uploadedFiles');
    if (!container) return;
    
    container.innerHTML = '';
    
    files.forEach((file, index) => {
        const fileItem = document.createElement('div');
        fileItem.className = 'uploaded-file-item';
        fileItem.innerHTML = `
            <ion-icon name="document-outline"></ion-icon>
            <span>${file.name}</span>
            <button type="button" onclick="removeFile(${index})">
                <ion-icon name="close-outline"></ion-icon>
            </button>
        `;
        container.appendChild(fileItem);
    });
}

// Remove uploaded file
window.removeFile = function(index) {
    const input = document.getElementById('applicationDocuments');
    if (input && input.files) {
        const dt = new DataTransfer();
        const files = Array.from(input.files);
        files.forEach((file, i) => {
            if (i !== index) {
                dt.items.add(file);
            }
        });
        input.files = dt.files;
        displayUploadedFiles(Array.from(input.files));
    }
};

// Submit application
function submitApplication() {
    const currentUser = Auth.getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    const scholarshipId = document.getElementById('applicationScholarshipId').value;
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('studentEmail').value;
    const phone = document.getElementById('studentPhone').value;
    const address = document.getElementById('studentAddress').value;
    const essay = document.getElementById('applicationEssay').value;
    const academicGoals = document.getElementById('academicGoals').value;
    const termsCheckbox = document.getElementById('termsCheckbox').checked;

    // Get scholarship status
    const currentScholarship = document.querySelector('input[name="currentScholarship"]:checked')?.value;
    const currentScholarshipDetails = document.getElementById('currentScholarshipDetails').value;

    // Get PWD status
    const pwdMember = document.querySelector('input[name="pwdMember"]:checked')?.value;
    const pwdDetails = document.getElementById('pwdDetails').value;

    // Validation
    if (!firstName || !lastName || !email || !phone || !address || !essay || !academicGoals || !termsCheckbox) {
        showMessage('Please fill in all required fields and accept the terms.', 'error');
        return;
    }

    if (!currentScholarship || !pwdMember) {
        showMessage('Please answer all questions about scholarship and PWD status.', 'error');
        return;
    }

    if (currentScholarship === 'yes' && !currentScholarshipDetails) {
        showMessage('Please specify your current scholarship(s).', 'error');
        return;
    }

    if (pwdMember === 'yes' && !pwdDetails) {
        showMessage('Please specify your PWD details.', 'error');
        return;
    }

    const files = document.getElementById('applicationDocuments')?.files || [];
    
    const application = {
        id: Date.now().toString(),
        scholarshipId: scholarshipId,
        studentId: currentUser.id,
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: phone,
        address: address,
        currentScholarship: currentScholarship,
        currentScholarshipDetails: currentScholarshipDetails,
        pwdMember: pwdMember,
        pwdDetails: pwdDetails,
        essay: essay,
        academicGoals: academicGoals,
        documents: Array.from(files).map(f => ({ name: f.name, size: f.size })),
        status: 'pending',
        submittedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    DataManager.saveApplication(application);
    
    const messageEl = document.getElementById('applicationMessage');
    messageEl.textContent = 'Application submitted successfully!';
    messageEl.className = 'message success';
    
    setTimeout(() => {
        closeModal('applicationModal');
        loadApplications();
        loadApprovedApplications();
        loadRejectedApplications();
        loadHistoryApplications();
    }, 2000);
}

// Show message
function showMessage(message, type) {
    const messageEl = document.getElementById('applicationMessage');
    if (messageEl) {
        messageEl.textContent = message;
        messageEl.className = `message ${type}`;
    }
}

// Apply for scholarship
window.applyForScholarship = function(id) {
    const currentUser = Auth.getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    // Check if already applied
    const existing = DataManager.getApplications().find(
        a => a.scholarshipId === id && a.studentEmail === currentUser.email
    );

    if (existing) {
        alert('You have already applied for this scholarship.');
        return;
    }

    document.getElementById('applicationScholarshipId').value = id;
    document.getElementById('applicationEssay').value = '';
    document.getElementById('applicationDocuments').value = '';
    document.getElementById('uploadedFiles').innerHTML = '';
    document.getElementById('applicationMessage').textContent = '';
    document.getElementById('applicationMessage').className = 'message';
    closeModal('scholarshipModal');
    openModal('applicationModal');
};

// Mobile Menu Functions
function toggleMobileMenu() {
    const sidebar = document.getElementById('mobileMenuSidebar');
    const overlay = document.getElementById('mobileMenuOverlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

function mobileMenuAction(action) {
    // Handle mobile menu actions
    switch(action) {
        case 'home':
            window.location.href = '#home';
            break;
        case 'services':
            window.location.href = '#features';
            break;
        case 'register':
            showRegisterDirectly();
            break;
        case 'studentLogin':
            showLoginPage();
            // Show student form
            setTimeout(() => {
                // Hide admin form and register form, show student form
                document.getElementById('admin-form').style.display = 'none';
                document.getElementById('register-form').style.display = 'none';
                document.getElementById('login-form').style.display = 'block';
            }, 100);
            break;
        case 'adminLogin':
            showLoginPage();
            // Show admin form
            setTimeout(() => {
                // Hide student form and register form, show admin form
                document.getElementById('login-form').style.display = 'none';
                document.getElementById('register-form').style.display = 'none';
                document.getElementById('admin-form').style.display = 'block';
            }, 100);
            break;
        default:
            console.log('Unknown action:', action);
    }
    
    // Close mobile menu after action
    toggleMobileMenu();
}

// Export Applications Function for Admin Dashboard
function exportApplications(type) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        alert('Please log in to export applications');
        return;
    }

    const allApplications = JSON.parse(localStorage.getItem('applications') || '[]');
    
    let filteredApplications = [];
    let filename = '';
    
    switch(type) {
        case 'pending':
            filteredApplications = allApplications.filter(app => app.status === 'pending');
            filename = 'pending_applications.csv';
            break;
        case 'approved':
            filteredApplications = allApplications.filter(app => app.status === 'approved');
            filename = 'approved_applications.csv';
            break;
        case 'rejected':
            filteredApplications = allApplications.filter(app => app.status === 'rejected');
            filename = 'rejected_applications.csv';
            break;
        case 'all':
        default:
            filteredApplications = allApplications;
            filename = 'all_applications.csv';
            break;
    }

    if (filteredApplications.length === 0) {
        alert(`No ${type} applications found to export`);
        return;
    }

    // Create CSV content
    const headers = ['Application ID', 'Scholarship Title', 'Student Name', 'Email', 'Status', 'Application Date', 'Amount', 'Campus'];
    const csvContent = [
        headers.join(','),
        ...filteredApplications.map(app => [
            app.id || '',
            `"${app.scholarshipTitle || ''}"`,
            `"${app.firstName || ''} ${app.lastName || ''}"`,
            `"${app.studentEmail || ''}"`,
            app.status || '',
            app.applicationDate || new Date().toISOString().split('T')[0],
            app.scholarshipAmount || '',
            app.campus || ''
        ].join(','))
    ].join('\n');

    // Create and download the CSV file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success message
    const message = `Successfully exported ${filteredApplications.length} ${type} application(s)`;
    showNotification(message, 'success');
}

// Helper function to show notifications
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #3182ce, #2c5282)'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        font-size: 0.875rem;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}
