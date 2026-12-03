/* ==========================================================================
   SADHI CAR RENTAL - Interactive Logic & Fleet Data
   Owner: JAYESH ITODA | Contact: 9313875563
   Address: UMA BHAVAN, ANAND BORSAD CHOKID, KRISHNA PLATINUM
   ========================================================================== */

const BUSINESS_INFO = {
  name: 'SADHI CAR RENTAL',
  owner: 'JAYESH ITODA',
  phone: '9313875563',
  phoneFormatted: '+91 93138 75563',
  address: 'UMA BHAVAN, ANAND BORSAD CHOKID, KRISHNA PLATINUM',
};

const ROYAL_FLEET = [
  {
    id: 'bmw',
    number: '01',
    name: 'BMW',
    fullName: 'BMW Luxury Sedan',
    category: 'Luxury',
    dailyRate: 9500,
    perKm: 85,
    seats: '5 Seater',
    transmission: 'Automatic',
    fuel: 'Petrol / Diesel',
    image: 'images/bmw.jpg',
    badge: 'Royal Flagship',
    description:
      'Command prestige at weddings, VIP transfers, and corporate arrivals with our signature BMW executive luxury sedan.',
  },
  {
    id: 'thar',
    number: '02',
    name: 'THAR',
    fullName: 'Mahindra Thar 4x4',
    category: 'SUV',
    dailyRate: 4500,
    perKm: 32,
    seats: '4 Seater',
    transmission: '4x4 Manual / AT',
    fuel: 'Diesel',
    image: 'images/thar.jpg',
    badge: 'Adventure Icon',
    description:
      'Bold, rugged, and unmistakable road presence for highway cruises, weekend escapes, and grand entries.',
  },
  {
    id: 'scorpio',
    number: '03',
    name: 'SCORPIO',
    fullName: 'Mahindra Scorpio',
    category: 'SUV',
    dailyRate: 3800,
    perKm: 26,
    seats: '7 Seater',
    transmission: 'Manual / AT',
    fuel: 'Diesel',
    image: 'images/scorpio.jpg',
    badge: 'Commanding SUV',
    description:
      'Powerful stance, spacious 7-seat cabin, and effortless highway torque built for confident group travel.',
  },
  {
    id: 'swift',
    number: '04',
    name: 'SWIFT',
    fullName: 'Maruti Suzuki Swift',
    category: 'Hatchback',
    dailyRate: 1800,
    perKm: 14,
    seats: '5 Seater',
    transmission: 'Manual / AMT',
    fuel: 'Petrol',
    image: 'images/swift.jpg',
    badge: 'Smart Value',
    description:
      'Nimble, fuel-efficient, and comfortable for city errands in Anand and smooth daily commutes.',
  },
  {
    id: 'baleno',
    number: '05',
    name: 'BALENO',
    fullName: 'Maruti Suzuki Baleno',
    category: 'Hatchback',
    dailyRate: 2100,
    perKm: 16,
    seats: '5 Seater',
    transmission: 'Manual / AMT',
    fuel: 'Petrol',
    image: 'images/baleno.jpg',
    badge: 'Premium Hatch',
    description:
      'Plush cabin space, refined styling, and silent cruising ideal for business visitors and small families.',
  },
  {
    id: 'innova',
    number: '06',
    name: 'INNOVA',
    fullName: 'Toyota Innova',
    category: 'MPV',
    dailyRate: 3500,
    perKm: 24,
    seats: '7 Seater',
    transmission: 'Manual / AT',
    fuel: 'Diesel',
    image: 'images/innova.jpg',
    badge: 'Touring Legend',
    description:
      'First-class family comfort, generous luggage room, and unmatched long-distance reliability across Gujarat.',
  },
  {
    id: 'fortuner',
    number: '07',
    name: 'FORTUNER',
    fullName: 'Toyota Fortuner',
    category: 'SUV',
    dailyRate: 6500,
    perKm: 48,
    seats: '7 Seater',
    transmission: '4x4 Automatic',
    fuel: 'Diesel',
    image: 'images/fortuner.jpg',
    badge: 'Imperial SUV',
    description:
      'Unrivaled royal stature and executive comfort for VIP delegations, weddings, and luxury outstation tours.',
  },
  {
    id: 'creta',
    number: '08',
    name: 'CRETA',
    fullName: 'Hyundai Creta',
    category: 'SUV',
    dailyRate: 3000,
    perKm: 22,
    seats: '5 Seater',
    transmission: 'Automatic / MT',
    fuel: 'Petrol / Diesel',
    image: 'images/creta.jpg',
    badge: 'Most Requested',
    description:
      'Refined modern SUV combining panoramic comfort, plush ride quality, and standout presence.',
  },
  {
    id: 'venue',
    number: '09',
    name: 'VENUE',
    fullName: 'Hyundai Venue',
    category: 'SUV',
    dailyRate: 2500,
    perKm: 18,
    seats: '5 Seater',
    transmission: 'Manual / DCT',
    fuel: 'Petrol',
    image: 'images/venue.jpg',
    badge: 'Urban SUV',
    description:
      'Compact crossover agility paired with elevated seating and crisp modern features for city & highway drives.',
  },
  {
    id: 'verna',
    number: '10',
    name: 'VERNA',
    fullName: 'Hyundai Verna',
    category: 'Sedan',
    dailyRate: 2800,
    perKm: 20,
    seats: '5 Seater',
    transmission: 'Automatic / MT',
    fuel: 'Petrol',
    image: 'images/verna.jpg',
    badge: 'Executive Sedan',
    description:
      'Sleek fastback elegance with whisper-quiet cabin comfort tailored for executive travel and special occasions.',
  },
];

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/91${BUSINESS_INFO.phone}?text=${encodeURIComponent(message)}`;
}

/* Navbar & Mobile Menu */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 24);
    });
  }

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* Build Single Car Card HTML */
function createCarCardHTML(car) {
  return `
    <article class="car-card" data-car-id="${car.id}">
      <div class="car-img-wrap">
        <img src="${car.image}" alt="${car.fullName} - Sadhi Car Rental" loading="lazy" />
        <span class="car-category-badge">${car.category}</span>
        <span class="car-number-badge">#${car.number}</span>
      </div>
      <div class="car-body">
        <div class="car-header">
          <div>
            <h3 class="car-title">${car.name}</h3>
            <p class="car-subtitle">${car.fullName}</p>
          </div>
          <div class="car-rate">
            <span class="amount">${formatINR(car.dailyRate)}</span>
            <span class="unit">per day</span>
          </div>
        </div>
        <div class="car-specs">
          <span><strong>Seats</strong>${car.seats}</span>
          <span><strong>Gear</strong>${car.transmission}</span>
          <span><strong>Fuel</strong>${car.fuel}</span>
        </div>
        <p class="car-extra-rate">Outstation Rate: <strong class="gold-text">${formatINR(car.perKm)} / km</strong> &bull; ${car.badge}</p>
        <div class="car-actions">
          <a href="booking.html?car=${car.id}" class="btn btn-gold btn-sm">Book ${car.name}</a>
          <button type="button" class="btn btn-outline-gold btn-sm quick-view-btn" data-car-id="${car.id}">Details</button>
        </div>
      </div>
    </article>
  `;
}

/* Home Page Showcase & Featured Fleet */
function initHomePage() {
  const heroMainImg = document.getElementById('heroCarImg');
  const heroCarTitle = document.getElementById('heroCarTitle');
  const heroCarRate = document.getElementById('heroCarRate');
  const heroCarBadge = document.getElementById('heroCarBadge');
  const heroBookLink = document.getElementById('heroBookLink');
  const thumbButtons = document.querySelectorAll('.hero-mini-thumb');

  if (heroMainImg && thumbButtons.length > 0) {
    const updateHeroCar = (carId) => {
      const car = ROYAL_FLEET.find((c) => c.id === carId);
      if (!car) return;
      heroMainImg.src = car.image;
      heroMainImg.alt = `${car.fullName} - Sadhi Car Rental`;
      if (heroCarTitle) heroCarTitle.textContent = car.fullName;
      if (heroCarRate) heroCarRate.textContent = `${formatINR(car.dailyRate)} / day • ${formatINR(car.perKm)}/km`;
      if (heroCarBadge) heroCarBadge.textContent = car.badge;
      if (heroBookLink) heroBookLink.href = `booking.html?car=${car.id}`;

      thumbButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.car === carId);
      });
    };

    thumbButtons.forEach((btn) => {
      btn.addEventListener('click', () => updateHeroCar(btn.dataset.car));
    });
  }

  const homeFleetGrid = document.getElementById('homeFleetGrid');
  if (homeFleetGrid) {
    homeFleetGrid.innerHTML = ROYAL_FLEET.map(createCarCardHTML).join('');
    bindQuickViewButtons(homeFleetGrid);
  }
}

/* Fleet Page Filter, Search, Sort & Tariff Table */
function initFleetPage() {
  const fleetGrid = document.getElementById('fleetGrid');
  const tariffBody = document.getElementById('tariffTableBody');
  const filterPills = document.querySelectorAll('.filter-pill');
  const searchInput = document.getElementById('fleetSearch');
  const sortSelect = document.getElementById('fleetSort');
  const countLabel = document.getElementById('fleetCountLabel');

  if (tariffBody) {
    tariffBody.innerHTML = ROYAL_FLEET.map(
      (car) => `
        <tr>
          <td>#${car.number}</td>
          <td><strong>${car.name}</strong> <span style="color:var(--text-muted);font-size:0.84rem;">(${car.fullName})</span></td>
          <td>${car.category}</td>
          <td>${car.seats}</td>
          <td>${car.transmission}</td>
          <td><strong class="gold-text">${formatINR(car.dailyRate)}</strong> / day</td>
          <td>${formatINR(car.perKm)} / km</td>
          <td><a href="booking.html?car=${car.id}" class="btn btn-outline-gold btn-sm">Reserve</a></td>
        </tr>
      `
    ).join('');
  }

  if (!fleetGrid) return;

  let activeCategory = 'All';

  const renderFleet = () => {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const sortVal = sortSelect ? sortSelect.value : 'default';

    let list = ROYAL_FLEET.filter((car) => {
      const catMatch = activeCategory === 'All' || car.category === activeCategory;
      const textMatch =
        !query ||
        car.name.toLowerCase().includes(query) ||
        car.fullName.toLowerCase().includes(query) ||
        car.category.toLowerCase().includes(query);
      return catMatch && textMatch;
    });

    if (sortVal === 'price-asc') {
      list = [...list].sort((a, b) => a.dailyRate - b.dailyRate);
    } else if (sortVal === 'price-desc') {
      list = [...list].sort((a, b) => b.dailyRate - a.dailyRate);
    }

    if (countLabel) {
      countLabel.textContent = `Showing ${list.length} of ${ROYAL_FLEET.length} Royal Vehicles`;
    }

    if (list.length === 0) {
      fleetGrid.innerHTML = `
        <div class="royal-card" style="grid-column:1/-1;text-align:center;">
          <h3>No Matching Vehicles</h3>
          <p>Try clearing your search or selecting "All" to view all 10 royal vehicles.</p>
        </div>
      `;
      return;
    }

    fleetGrid.innerHTML = list.map(createCarCardHTML).join('');
    bindQuickViewButtons(fleetGrid);
  };

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.category || 'All';
      renderFleet();
    });
  });

  if (searchInput) searchInput.addEventListener('input', renderFleet);
  if (sortSelect) sortSelect.addEventListener('change', renderFleet);

  renderFleet();
}

/* Quick View Modal */
function bindQuickViewButtons(scope = document) {
  const modal = document.getElementById('carModal');
  if (!modal) return;

  const modalImg = document.getElementById('modalCarImg');
  const modalTitle = document.getElementById('modalCarTitle');
  const modalSub = document.getElementById('modalCarSub');
  const modalRate = document.getElementById('modalCarRate');
  const modalDesc = document.getElementById('modalCarDesc');
  const modalSpecs = document.getElementById('modalCarSpecs');
  const modalBookBtn = document.getElementById('modalBookBtn');
  const modalWaBtn = document.getElementById('modalWaBtn');

  scope.querySelectorAll('.quick-view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const car = ROYAL_FLEET.find((c) => c.id === btn.dataset.carId);
      if (!car) return;

      if (modalImg) {
        modalImg.src = car.image;
        modalImg.alt = car.fullName;
      }
      if (modalTitle) modalTitle.textContent = `${car.name} — ${car.fullName}`;
      if (modalSub) modalSub.textContent = `${car.category} • ${car.badge}`;
      if (modalRate) modalRate.textContent = `${formatINR(car.dailyRate)} / day (${formatINR(car.perKm)}/km)`;
      if (modalDesc) modalDesc.textContent = car.description;
      if (modalSpecs) {
        modalSpecs.innerHTML = `
          <span><strong>Seats</strong>${car.seats}</span>
          <span><strong>Transmission</strong>${car.transmission}</span>
          <span><strong>Fuel</strong>${car.fuel}</span>
        `;
      }
      if (modalBookBtn) modalBookBtn.href = `booking.html?car=${car.id}`;
      if (modalWaBtn) {
        modalWaBtn.href = buildWhatsAppUrl(
          `Hello Jayesh Itoda (Sadhi Car Rental), I want to inquire about booking the ${car.fullName} (${formatINR(car.dailyRate)}/day).`
        );
      }

      modal.classList.add('open');
    });
  });
}

function initModal() {
  const modal = document.getElementById('carModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  if (!modal) return;

  const closeModal = () => modal.classList.remove('open');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* Booking Page Calculator & Form */
function initBookingPage() {
  const form = document.getElementById('bookingForm');
  const carSelect = document.getElementById('bookingCar');
  if (!form || !carSelect) return;

  carSelect.innerHTML = ROYAL_FLEET.map(
    (car) => `<option value="${car.id}">${car.name} — ${car.fullName} (${formatINR(car.dailyRate)}/day)</option>`
  ).join('');

  const params = new URLSearchParams(window.location.search);
  const preselected = params.get('car');
  if (preselected && ROYAL_FLEET.some((c) => c.id === preselected)) {
    carSelect.value = preselected;
  }

  const pickupInput = document.getElementById('pickupDate');
  const returnInput = document.getElementById('returnDate');
  const driveModeSelect = document.getElementById('driveMode');

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const fmtDate = (d) => d.toISOString().split('T')[0];

  if (pickupInput && !pickupInput.value) pickupInput.value = fmtDate(today);
  if (returnInput && !returnInput.value) returnInput.value = fmtDate(tomorrow);

  const previewImg = document.getElementById('quoteCarImg');
  const previewName = document.getElementById('quoteCarName');
  const quoteDaily = document.getElementById('quoteDailyRate');
  const quoteDays = document.getElementById('quoteDays');
  const quoteDriver = document.getElementById('quoteDriverFee');
  const quoteTotal = document.getElementById('quoteTotal');
  const quotePerKm = document.getElementById('quotePerKm');
  const confirmationBox = document.getElementById('bookingConfirmation');

  const computeQuote = () => {
    const car = ROYAL_FLEET.find((c) => c.id === carSelect.value) || ROYAL_FLEET[0];
    const start = pickupInput && pickupInput.value ? new Date(pickupInput.value) : today;
    const end = returnInput && returnInput.value ? new Date(returnInput.value) : tomorrow;
    const diffMs = end.getTime() - start.getTime();
    const days = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
    const isChauffeur = driveModeSelect && driveModeSelect.value === 'Chauffeur Driven';
    const driverFee = isChauffeur ? 600 * days : 0;
    const total = car.dailyRate * days + driverFee;

    if (previewImg) {
      previewImg.src = car.image;
      previewImg.alt = car.fullName;
    }
    if (previewName) previewName.textContent = `${car.name} — ${car.fullName}`;
    if (quoteDaily) quoteDaily.textContent = formatINR(car.dailyRate);
    if (quoteDays) quoteDays.textContent = `${days} Day${days > 1 ? 's' : ''}`;
    if (quoteDriver) quoteDriver.textContent = isChauffeur ? formatINR(driverFee) : '₹0 (Self-Drive)';
    if (quoteTotal) quoteTotal.textContent = formatINR(total);
    if (quotePerKm) quotePerKm.textContent = `${formatINR(car.perKm)} / km`;

    return { car, days, driverFee, total, mode: driveModeSelect ? driveModeSelect.value : 'Self-Drive' };
  };

  [carSelect, pickupInput, returnInput, driveModeSelect].forEach((el) => {
    if (el) el.addEventListener('change', computeQuote);
  });

  computeQuote();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { car, days, total, mode } = computeQuote();
    const customerName = document.getElementById('customerName').value.trim();
    const customerPhone = document.getElementById('customerPhone').value.trim();
    const pickupLocation = document.getElementById('pickupLocation').value.trim();
    const notes = document.getElementById('bookingNotes').value.trim();
    const pickupDate = pickupInput.value;
    const returnDate = returnInput.value;

    const waText =
      `*ROYAL BOOKING REQUEST - ${BUSINESS_INFO.name}*\n` +
      `Vehicle: ${car.fullName} (${car.name})\n` +
      `Service Mode: ${mode}\n` +
      `Pickup Date: ${pickupDate}\n` +
      `Return Date: ${returnDate} (${days} day(s))\n` +
      `Pickup Location: ${pickupLocation}\n` +
      `Estimated Tariff: ${formatINR(total)}\n` +
      `Customer: ${customerName} (${customerPhone})\n` +
      (notes ? `Notes: ${notes}` : '');

    if (confirmationBox) {
      confirmationBox.innerHTML = `
        <strong>Royal Reservation Summary Ready!</strong><br/>
        Thank you, <strong>${customerName}</strong>. Your booking estimate for <strong>${car.fullName}</strong> (${days} day${days > 1 ? 's' : ''}, ${mode}) is <strong>${formatINR(total)}</strong>.<br/>
        <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:10px;">
          <a href="${buildWhatsAppUrl(waText)}" target="_blank" rel="noopener" class="btn btn-gold btn-sm">Confirm on WhatsApp (${BUSINESS_INFO.phone})</a>
          <a href="tel:+91${BUSINESS_INFO.phone}" class="btn btn-outline-gold btn-sm">Call ${BUSINESS_INFO.owner}</a>
        </div>
      `;
      confirmationBox.classList.add('show');
    }
  });
}

/* Contact Page Inquiry Form */
function initContactPage() {
  const contactForm = document.getElementById('contactForm');
  const alertBox = document.getElementById('contactConfirmation');
  if (!contactForm || !alertBox) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    const waText =
      `*INQUIRY - ${BUSINESS_INFO.name}*\n` +
      `From: ${name} (${phone})\n` +
      `Subject: ${subject}\n` +
      `Message: ${message}`;

    alertBox.innerHTML = `
      <strong>Message Prepared for ${BUSINESS_INFO.owner}!</strong><br/>
      Thank you, <strong>${name}</strong>. Click below to send this directly via WhatsApp or call us immediately.<br/>
      <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:10px;">
        <a href="${buildWhatsAppUrl(waText)}" target="_blank" rel="noopener" class="btn btn-gold btn-sm">Send via WhatsApp</a>
        <a href="tel:+91${BUSINESS_INFO.phone}" class="btn btn-outline-gold btn-sm">Call ${BUSINESS_INFO.phone}</a>
      </div>
    `;
    alertBox.classList.add('show');
    contactForm.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initModal();
  initHomePage();
  initFleetPage();
  initBookingPage();
  initContactPage();
});
