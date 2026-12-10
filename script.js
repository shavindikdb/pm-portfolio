/* ==========================================================================
   K.D.B. Shavindi — IT Project Management Portfolio Interactions
   ========================================================================== */

const CASE_STUDIES = {
    servicesync: {
        badge: 'AGILE SCRUM • GROUP PROJECT IIT-19',
        title: 'ServiceSync — Smart Job & Inventory Management System',
        role: 'Agile Team Contributor & Core Module Owner (UWU/IIT/22/025)',
        overview:
            'Phone repair shops traditionally rely on fragmented paper records, causing delays in locating spare parts, frequent customer follow-up calls, and unmonitored electronic waste from unclaimed devices. ServiceSync digitized the complete end-to-end repair lifecycle for Administrators, Technicians, and Customers.',
        governance: [
            'Executed via Agile Scrum across 4 structured sprints mapped to a 16-week Gantt chart.',
            'Conducted regular Sprint Planning, Backlog Refinement, Sprint Reviews, and Supervisor Check-ins.',
            'Modeled system architecture upfront using Entity-Relationship (11 relational PostgreSQL tables), Class, and Use-Case diagrams.',
            'Standardized team development early with Docker & Docker Compose to prevent environment drift.'
        ],
        ownership: [
            'User Authentication & Role-Based Access Control (Admin / Technician / Customer workflows)',
            'Job Registration & Management module with standardized fault categorization & cryptographic Job IDs',
            'Smart Reuse Compatibility Logic cross-referencing donor phones with active repair jobs',
            'Smart Spare Parts Suggestion engine & Technician Management panel'
        ],
        sprintPlan: [
            'Sprint 01: Requirement Analysis, SRS, PostgreSQL Schema, Docker Setup & RBAC',
            'Sprint 02: Core Job Registration, Spare-Part Inventory & Smart Reuse Logic',
            'Sprint 03: Live Customer Tracking, Unclaimed Device Market Valuation, SMS & LANKAQR',
            'Sprint 04: Predictive Inventory Forecasting, Salvage ROI Engine, UAT & Deployment'
        ],
        outcomes: [
            'Replaced manual repair logs with real-time status tracking and automated SMS/QR payment notifications.',
            'Introduced an automated "Refurbish vs. Strip" salvage profitability engine backed by ROI calculations.',
            'Verified reliability via structured Unit, Integration, and User Acceptance Testing (UAT).'
        ]
    },
    stcidss: {
        badge: 'PRODUCT & SDLC LEAD • CONSERVATION DSS',
        title: 'STCIDSS — Integrated Sea Turtle Conservation & Decision Support System',
        role: 'End-to-End Project Lead, Systems Architect & Solo PM',
        overview:
            'Built to support Sri Lanka coastal conservation stakeholders (Department of Wildlife Conservation officers, field rangers, marine patrols, and eco-tourists) across 11 sanctuaries and 5 protected sea turtle species. Combines geospatial GIS tracking, AI morphology scanning, and automated relocation decision support.',
        governance: [
            'Led full iterative SDLC from domain research and persona definition to containerized multi-service deployment.',
            'Designed a Risk-First architecture addressing offline coastal fieldwork and GPS poaching exposure.',
            'Delivered REST API testing suites, database seed automation, and Docker Compose orchestration.'
        ],
        ownership: [
            'Product Scope & 4-Role RBAC Matrix (Admin, Officer, Marine Patrol Fisherman, Public Tourist)',
            'Dual-Sync Persistence Strategy (PostgreSQL 16 server + client IndexedDB offline fallback)',
            'Automated DSS Engine evaluating tidal risk, predation index, and hatchery capacity',
            'Enterprise Security Layer (PBKDF2-HMAC-SHA256 10,000-iteration hashing, rate limiting & audit trails)'
        ],
        sprintPlan: [
            'Phase 1: Stakeholder Personas, Conservation Taxonomy & PostgreSQL DDL Schema Design',
            'Phase 2: Interactive Leaflet GIS Coastline Map, GPS Masking & Sanctuary Zonation',
            'Phase 3: AI Morphology Scanner Workflow & Automated DSS Relocation Matrix',
            'Phase 4: PBKDF2 Security Hardening, Audit Logging, Dockerization & API Verification'
        ],
        outcomes: [
            'Protected sensitive nesting coordinates via automatic GPS masking for public Tourist roles.',
            'Enabled uninterrupted field logging in low-connectivity beach zones via IndexedDB sync.',
            'Packaged as a turnkey Docker Compose stack with automated PostgreSQL healthchecks.'
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initScrollSpy();
    initProjectFilters();
    initArtifactTabs();
    initPhotoPreview();
    initContactForm();
});

function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('nav-links');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => nav.classList.remove('open'));
    });
}

function initScrollSpy() {
    const sections = document.querySelectorAll('header[id], section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 140;
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

function initProjectFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            cards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function initArtifactTabs() {
    const tabs = document.querySelectorAll('.artifact-tab');
    const panels = document.querySelectorAll('.artifact-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            const target = document.getElementById(`tab-${tab.dataset.tab}`);
            if (target) target.classList.add('active');
        });
    });
}

function initPhotoPreview() {
    const input = document.getElementById('photo-file-input');
    const img = document.getElementById('hero-profile-img');
    const monogram = document.getElementById('profile-monogram');
    if (!input || !img) return;

    input.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            img.src = ev.target.result;
            img.style.display = 'block';
            if (monogram) monogram.style.display = 'none';
            showToast('Portrait preview updated! Save your image as profile.jpg in this folder for permanent display.');
        };
        reader.readAsDataURL(file);
    });
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('c-name').value.trim();
        const email = document.getElementById('c-email').value.trim();
        const msg = document.getElementById('c-msg').value.trim();

        const subject = encodeURIComponent(`Project Management Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
        window.location.href = `mailto:kdbshavindi1@gmail.com?subject=${subject}&body=${body}`;
        showToast('Opening your email client with the pre-filled inquiry...');
    });
}

function openCaseStudy(key) {
    const data = CASE_STUDIES[key];
    if (!data) return;

    document.getElementById('modal-badge').textContent = data.badge;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-role').textContent = data.role;

    const listHtml = (items) => items.map(i => `<li>${i}</li>`).join('');

    document.getElementById('modal-body').innerHTML = `
        <p style="color: #cbd5e1; font-size: 0.95rem; margin-bottom: 18px;">${data.overview}</p>
        <div class="cs-grid">
            <div class="cs-box">
                <h4><i class="fas fa-sitemap"></i> PM Governance &amp; Approach</h4>
                <ul>${listHtml(data.governance)}</ul>
            </div>
            <div class="cs-box">
                <h4><i class="fas fa-user-check"></i> Direct Module Ownership</h4>
                <ul>${listHtml(data.ownership)}</ul>
            </div>
            <div class="cs-box">
                <h4><i class="fas fa-calendar-check"></i> Sprint / Delivery Phases</h4>
                <ul>${listHtml(data.sprintPlan)}</ul>
            </div>
            <div class="cs-box">
                <h4><i class="fas fa-chart-line"></i> Measurable Business Impact</h4>
                <ul>${listHtml(data.outcomes)}</ul>
            </div>
        </div>
    `;

    const modal = document.getElementById('case-study-modal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeCaseStudy() {
    const modal = document.getElementById('case-study-modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

window.addEventListener('click', (e) => {
    const modal = document.getElementById('case-study-modal');
    if (e.target === modal) closeCaseStudy();
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCaseStudy();
});

function copyText(text, message) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => showToast(message));
    } else {
        showToast(message);
    }
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
}
