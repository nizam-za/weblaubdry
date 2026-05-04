// Mobile menu toggle
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');

if (menuIcon) {
    menuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close navbar when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Active link highlight on scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Kalkulator laundry logic
const serviceSelect = document.getElementById('serviceType');
const weightInput = document.getElementById('weight');
const extraSelect = document.getElementById('extraPerfume');
const superExpress = document.getElementById('superExpress');
const totalDisplay = document.getElementById('totalDisplay');
const calcBtn = document.getElementById('calculateBtn');

function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', { 
        style: 'currency', 
        currency: 'IDR', 
        minimumFractionDigits: 0 
    }).format(angka);
}

function hitungTotal() {
    let pricePerKg = parseInt(serviceSelect.value);
    let weight = parseFloat(weightInput.value);
    if (isNaN(weight) || weight <= 0) weight = 0;
    let extra = parseInt(extraSelect.value);
    let superFee = parseInt(superExpress.value);
    
    let basePrice = pricePerKg * weight;
    let total = basePrice + extra + superFee;
    if (weight <= 0) total = 0;
    
    let expressText = "";
    if (serviceSelect.value === "12000") {
        expressText = "✨ Layanan Express 2 JAM ✨";
    } else if (serviceSelect.value === "10000") {
        expressText = "⏱️ Reguler (3-4 jam, bisa upgrade 2 jam via CS)";
    } else {
        expressText = "Siap dalam 2-3 jam sesuai permintaan";
    }
    
    totalDisplay.innerHTML = `Total: ${formatRupiah(total)} <span style="display:block; font-size:0.8rem; font-weight:500;">${expressText}</span>`;
    
    if (weight > 0 && weight < 4) {
        totalDisplay.innerHTML += `<span style="display:block; font-size:0.75rem; color:#e67e22;">🚚 Antar Jemput tersedia minimal 4kg (atau tambah Rp10rb)</span>`;
    } else if (weight >= 4) {
        totalDisplay.innerHTML += `<span style="display:block; font-size:0.75rem; color:#2e7d32;">✅ GRATIS antar jemput kilat! 2 jam langsung diantar</span>`;
    }
    
    if (superExpress.value === "15000") {
        totalDisplay.innerHTML += `<span style="display:block; font-size:0.8rem; background:#ffedd5; border-radius:50px; padding:5px; margin-top:8px;"><i class="fas fa-hourglass-start"></i> SUPER EXPRESS: SIAP 1 JAM!</span>`;
    }
}

// Event listeners for calculator
if (calcBtn) {
    calcBtn.addEventListener('click', hitungTotal);
}
if (weightInput) {
    weightInput.addEventListener('input', hitungTotal);
}
if (serviceSelect) {
    serviceSelect.addEventListener('change', hitungTotal);
}
if (extraSelect) {
    extraSelect.addEventListener('change', hitungTotal);
}
if (superExpress) {
    superExpress.addEventListener('change', hitungTotal);
}

// Initial calculation
hitungTotal();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === "#" || targetId === "") return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});