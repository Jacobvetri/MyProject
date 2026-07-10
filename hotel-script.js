/**
 * Grand Azure Residency — Interactive Features
 */

(function () {
  'use strict';

  // ─── Preloader ───
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('preloader')?.classList.add('hidden');
    }, 1200);
  });

  // ─── Navbar scroll & active links ───
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);

    const backTop = document.getElementById('backToTop');
    backTop?.classList.toggle('visible', window.scrollY > 500);

    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id') || '';
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });

  // ─── Mobile menu ───
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu?.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      navMenu?.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  });

  // ─── Back to top ───
  document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── Scroll reveal ───
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // ─── Counter animation ───
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current + suffix;
        }, 30);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  // ─── Room filters ───
  const filterBtns = document.querySelectorAll('.filter-btn');
  const roomCards = document.querySelectorAll('.room-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      roomCards.forEach((card) => {
        const category = card.dataset.category;
        card.classList.toggle('hidden', filter !== 'all' && category !== filter);
      });
    });
  });

  // ─── Room detail modal ───
  const roomModal = document.getElementById('roomModal');
  const modalClose = document.querySelector('.modal-close');

  document.querySelectorAll('[data-room]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const roomId = btn.dataset.room;
      const data = ROOMS_DATA[roomId];
      if (!data || !roomModal) return;

      document.getElementById('modalImg').src = data.image;
      document.getElementById('modalTitle').textContent = data.name;
      document.getElementById('modalDesc').textContent = data.description;
      document.getElementById('modalPrice').textContent = data.price;
      document.getElementById('modalSize').textContent = data.size;
      document.getElementById('modalGuests').textContent = data.guests;
      document.getElementById('modalBed').textContent = data.bed;

      const amenitiesEl = document.getElementById('modalAmenities');
      amenitiesEl.innerHTML = data.amenities
        .map((a) => `<span><i class="fas fa-check"></i> ${a}</span>`)
        .join('');

      roomModal.classList.add('active');
      document.body.classList.add('no-scroll');
    });
  });

  function closeModal() {
    roomModal?.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }

  modalClose?.addEventListener('click', closeModal);
  roomModal?.addEventListener('click', (e) => {
    if (e.target === roomModal) closeModal();
  });

  // ─── Gallery lightbox ───
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
        document.body.classList.add('no-scroll');
      }
    });
  });

  document.querySelector('.lightbox-close')?.addEventListener('click', () => {
    lightbox?.classList.remove('active');
    document.body.classList.remove('no-scroll');
  });

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
      document.body.classList.remove('no-scroll');
    }
  });

  // ─── Testimonial slider ───
  const slides = document.querySelector('.testimonial-slides');
  const dots = document.querySelectorAll('.slider-dot');
  let currentSlide = 0;
  const totalSlides = dots.length;

  function goToSlide(index) {
    currentSlide = index;
    if (slides) {
      slides.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => goToSlide(i));
  });

  document.querySelector('.slider-arrow.prev')?.addEventListener('click', () => {
    goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
  });

  document.querySelector('.slider-arrow.next')?.addEventListener('click', () => {
    goToSlide((currentSlide + 1) % totalSlides);
  });

  setInterval(() => {
    if (totalSlides > 1) goToSlide((currentSlide + 1) % totalSlides);
  }, 6000);

  // ─── FAQ accordion ───
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach((faq) => {
        faq.classList.remove('active');
        faq.querySelector('.faq-answer').style.maxHeight = '0';
      });

      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ─── Date validation helpers ───
  const today = new Date().toISOString().split('T')[0];

  function setMinDates() {
    document.querySelectorAll('input[type="date"]').forEach((input) => {
      if (!input.min) input.min = today;
    });
  }
  setMinDates();

  function validateDates(checkIn, checkOut) {
    if (!checkIn || !checkOut) return 'Please select check-in and check-out dates.';
    if (checkIn < today) return 'Check-in date cannot be in the past.';
    if (checkOut <= checkIn) return 'Check-out must be after check-in.';
    return null;
  }

  // ─── Toast notification ───
  function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      toast.innerHTML = '<i class="fas fa-check-circle"></i><span></span>';
      document.body.appendChild(toast);
    }
    toast.querySelector('span').textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  // ─── Booking widget form ───
  document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const checkIn = document.getElementById('heroCheckIn').value;
    const checkOut = document.getElementById('heroCheckOut').value;
    const error = validateDates(checkIn, checkOut);
    if (error) {
      alert(error);
      return;
    }
    const guests = document.getElementById('heroGuests').value;
    const room = document.getElementById('heroRoom').value;
    showToast(`Searching availability: ${room} for ${guests} guest(s), ${checkIn} to ${checkOut}`);
    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
  });

  // ─── Reservation form ───
  document.getElementById('reservationForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const checkIn = document.getElementById('resCheckIn').value;
    const checkOut = document.getElementById('resCheckOut').value;
    const error = validateDates(checkIn, checkOut);
    if (error) {
      alert(error);
      return;
    }

    const booking = {
      name: document.getElementById('resName').value,
      email: document.getElementById('resEmail').value,
      phone: document.getElementById('resPhone').value,
      room: document.getElementById('resRoom').value,
      checkIn,
      checkOut,
      guests: document.getElementById('resGuests').value,
      notes: document.getElementById('resNotes').value,
      submittedAt: new Date().toISOString(),
    };

    const bookings = JSON.parse(localStorage.getItem('hotelBookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('hotelBookings', JSON.stringify(bookings));

    showToast('Reservation request submitted! We will confirm within 24 hours.');
    e.target.reset();
    setMinDates();
  });

  // ─── Newsletter ───
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    if (email) {
      showToast('Thank you for subscribing to Grand Azure Residency!');
      e.target.reset();
    }
  });

  // ─── Sync check-out min when check-in changes ───
  function linkDateInputs(checkInId, checkOutId) {
    const checkIn = document.getElementById(checkInId);
    const checkOut = document.getElementById(checkOutId);
    if (!checkIn || !checkOut) return;

    checkIn.addEventListener('change', () => {
      const nextDay = new Date(checkIn.value);
      nextDay.setDate(nextDay.getDate() + 1);
      checkOut.min = nextDay.toISOString().split('T')[0];
      if (checkOut.value && checkOut.value <= checkIn.value) {
        checkOut.value = checkOut.min;
      }
    });
  }

  linkDateInputs('heroCheckIn', 'heroCheckOut');
  linkDateInputs('resCheckIn', 'resCheckOut');

  // ─── Escape key closes overlays ───
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeModal();
    lightbox?.classList.remove('active');
    document.body.classList.remove('no-scroll');
    hamburger?.classList.remove('active');
    navMenu?.classList.remove('active');
  });

  // ─── Room data for modals ───
  window.ROOMS_DATA = {
    deluxe: {
      name: 'Deluxe King Room',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
      price: '$189 / night',
      size: '38 m²',
      guests: '2 Guests',
      bed: '1 King Bed',
      description:
        'Elegant room with city views, premium bedding, marble bathroom, and smart room controls. Perfect for couples and business travelers seeking comfort and style.',
      amenities: ['King Bed', 'City View', 'Rain Shower', 'Mini Bar', 'Smart TV', 'Work Desk', 'Coffee Machine'],
    },
    executive: {
      name: 'Executive Suite',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
      price: '$329 / night',
      size: '55 m²',
      guests: '2 Guests',
      bed: '1 King Bed + Sofa',
      description:
        'Spacious suite with separate living area, executive lounge access, and panoramic views. Includes complimentary breakfast and evening cocktails.',
      amenities: ['Living Room', 'Lounge Access', 'Bathtub', 'Nespresso', 'Bathrobe', 'Premium WiFi', 'Butler Service'],
    },
    presidential: {
      name: 'Presidential Suite',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
      price: '$599 / night',
      size: '95 m²',
      guests: '4 Guests',
      bed: '2 King Beds',
      description:
        'Our finest accommodation featuring two bedrooms, private dining room, jacuzzi, and 360° terrace views. Ideal for families and VIP guests.',
      amenities: ['2 Bedrooms', 'Private Terrace', 'Jacuzzi', 'Dining Room', 'Personal Chef', 'Limousine', 'Spa Credits'],
    },
    ocean: {
      name: 'Ocean View Room',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
      price: '$249 / night',
      size: '42 m²',
      guests: '2 Guests',
      bed: '1 Queen Bed',
      description:
        'Wake up to breathtaking ocean panoramas from your private balcony. Features coastal-inspired décor and premium amenities.',
      amenities: ['Ocean View', 'Balcony', 'Queen Bed', 'Bluetooth Speaker', 'Safe', 'Ironing Set', 'Room Service'],
    },
    family: {
      name: 'Family Suite',
      image: 'https://images.unsplash.com/photo-1611892440504-42a784e15d58?w=800&q=80',
      price: '$399 / night',
      size: '68 m²',
      guests: '4 Guests',
      bed: '1 King + 2 Twin',
      description:
        'Connecting rooms designed for families with kids\' amenities, gaming console, and complimentary children\'s breakfast.',
      amenities: ['Connecting Rooms', 'Kids Amenities', 'Gaming Console', '2 Bathrooms', 'Sofa Bed', 'Crib Available', 'Family Menu'],
    },
    penthouse: {
      name: 'Skyline Penthouse',
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
      price: '$899 / night',
      size: '120 m²',
      guests: '6 Guests',
      bed: '3 King Beds',
      description:
        'Top-floor penthouse with infinity pool, private elevator, wine cellar, and dedicated concierge. The ultimate luxury experience.',
      amenities: ['Private Pool', 'Wine Cellar', 'Private Elevator', '3 Bedrooms', 'Cinema Room', 'Chef Kitchen', 'Helipad Access'],
    },
  };
})();
