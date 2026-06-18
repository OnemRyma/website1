const services = [
  { icon:'🛰️', title:'GPS Tracking', short:'Real-time vehicle & fleet monitoring for your assets.',
    desc:'Monitor your vehicles in real time with our advanced GPS tracking systems. Get alerts, route history, and full visibility over your fleet.',
    features:['Live vehicle location','Geofence alerts','Trip history & reports','Speed monitoring','Mobile app access','Tamper notifications'] },
  { icon:'💡', title:'ICT Consultancy', short:'Strategic technology guidance for your business growth.',
    desc:'Make informed technology investments with guidance from our experienced ICT consultants who understand the Ugandan market.',
    features:['IT strategy planning','System assessments','Technology roadmaps','Vendor selection','Staff training','Risk analysis'] },
  { icon:'💻', title:'Software & Networking', short:'End-to-end network infrastructure and software solutions.',
    desc:'We design and install robust network infrastructure and custom software systems tailored to your business needs.',
    features:['Network design','LAN/WAN setup','Wi-Fi installation','Custom software development','System integration','Network security'] },
  { icon:'🔧', title:'Computer Repairs', short:'Fast, professional hardware & software repairs for all devices.',
    desc:'Hardware failures, software issues, virus removal — our technicians handle it all with speed and care.',
    features:['Hardware repairs','Software troubleshooting','Virus removal','Data recovery','OS installation','On-site support'] },
  { icon:'📶', title:'Hotspot Services', short:'Reliable internet hotspot solutions for your premises.',
    desc:'We design and install robust managed hotspot systems tailored to your home or business needs.',
    features:['Managed Wi-Fi','User authentication','Bandwidth control','Usage reporting','Secure access','Ongoing maintenance'] },
  { icon:'🌐', title:'Web Hosting & Development', short:'Professional websites built to impress and perform.',
    desc:'From landing pages to full enterprise web applications, we build fast, secure and beautiful digital experiences.',
    features:['Custom website design','E-commerce solutions','CMS integration','SSL & security','Domain registration','Reliable hosting'] },
  { icon:'🎨', title:'Graphics Designing', short:'Creative visuals that communicate your brand identity.',
    desc:'Strong visuals build strong brands. Our designers create compelling graphics that communicate your identity clearly.',
    features:['Logo design','Business branding','Print materials','Social media graphics','Presentations','Marketing collateral'] },
  { icon:'📱', title:'Digital Marketing', short:'Grow your brand\'s online presence and reach more customers.',
    desc:'Reach your customers where they are. We craft data-driven marketing strategies that deliver measurable results.',
    features:['Social media management','Google Ads','SEO optimisation','Email campaigns','Content creation','Analytics & reports'] },
  { icon:'🖥️', title:'Computer Hardware', short:'Quality hardware supply at competitive prices.',
    desc:'We supply high-quality computer hardware, laptops, and peripherals from leading global brands.',
    features:['Laptops & Desktops','Printers & Scanners','Networking gear','Accessories','Genuine parts','Warranty support'] },
  { icon:'🚛', title:'Fleet Management', short:'Complete control over your vehicle fleet operations.',
    desc:'Take full control of your fleet with our comprehensive management platform covering every operational aspect.',
    features:['Fuel usage tracking','Maintenance scheduling','Driver performance','Route optimisation','Vehicle health reports','Cost analytics'] },
  { icon:'🗄️', title:'Database Management', short:'Secure, scalable database solutions for your business data.',
    desc:'We design, build and maintain databases that power your business systems — secure, fast and always available.',
    features:['Database design','Performance tuning','Data backup & recovery','Cloud migration','Access control','Regular maintenance'] },
  { icon:'🪡', title:'Embroidery', short:'Custom branded apparel & merchandise for your team.',
    desc:'Professional embroidery services for corporate uniforms, branded apparel, and promotional merchandise.',
    features:['Logo embroidery','Uniform branding','Custom designs','Quality threads','Fast turnaround','Bulk orders'] },
];

const whyItems = [
  { icon:'🏆', title:'Trusted & Reliable', desc:'We deliver on our promises with enterprise-grade solutions that keep your systems running smoothly.' },
  { icon:'⚡', title:'Fast Turnaround', desc:'Efficient delivery without compromising quality. We value your time as much as you do.' },
  { icon:'💰', title:'Affordable Pricing', desc:'World-class technology at fair, transparent prices tailored to the Ugandan business environment.' },
  { icon:'🕐', title:'24/7 Support', desc:'Our support team is always available to ensure minimal downtime and maximum productivity.' },
  { icon:'🎓', title:'Expert Team', desc:'Qualified and experienced technology professionals passionate about delivering real value.' },
  { icon:'📍', title:'Locally Based', desc:'We understand the Ugandan market. On-site visits and face-to-face consultations always available.' },
];

const testimonials = [
  { stars:5, quote:'Philaotech set up GPS tracking for our entire fleet of 10 vehicles. The system is accurate, real-time, and the team was incredibly professional. Our fuel costs dropped significantly within the first month.', initials:'JM', name:'James Mugisha', role:'Operations Manager, Logistics Co.' },
  { stars:5, quote:'They built our company website from scratch and handled the hosting too. Clean design, fast loading, and they even trained our staff on basic updates. Excellent value for money.', initials:'SA', name:'Sarah Akello', role:'Director, Retail Business' },
  { stars:5, quote:'Our server crashed on a Friday evening. Philaotech responded within the hour, recovered all our data, and had us back up by Saturday morning. That is the kind of support you can count on.', initials:'PO', name:'Patrick Okello', role:'IT Admin, Financial Institution' },
  { stars:5, quote:'The digital marketing team grew our social media following significantly in three months and our online inquiries doubled. Highly recommend their services to any Ugandan business.', initials:'RN', name:'Ruth Namukasa', role:'CEO, E-commerce Store' },
];

// Render services
const grid = document.getElementById('servicesGrid');
let activeIndex = -1;
if (grid) {
  services.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'service-card reveal';
    card.innerHTML = `<div class="service-icon">${s.icon}</div><h3>${s.title}</h3><p>${s.short}</p><button class="learn-more">Learn more →</button>`;
    card.addEventListener('click', () => showDetail(i, card));
    grid.appendChild(card);
  });
}

function showDetail(i, card) {
  const detail = document.getElementById('serviceDetail');
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(c => c.classList.remove('active'));
  if (activeIndex === i) { detail.classList.remove('visible'); activeIndex = -1; return; }
  card.classList.add('active');
  activeIndex = i;
  const s = services[i];
  document.getElementById('detailTitle').textContent = s.icon + ' ' + s.title;
  document.getElementById('detailDesc').textContent = s.desc;
  document.getElementById('detailList').innerHTML = s.features.map(f => `<li>${f}</li>`).join('');
  detail.classList.add('visible');
  setTimeout(() => detail.scrollIntoView({behavior:'smooth', block:'nearest'}), 50);
}

// Render why
const whyGrid = document.getElementById('whyGrid');
if (whyGrid) {
  whyItems.forEach(w => {
    whyGrid.innerHTML += `<div class="why-card reveal"><div class="why-icon">${w.icon}</div><h3>${w.title}</h3><p>${w.desc}</p></div>`;
  });
}

// Render testimonials
const track = document.getElementById('testimonialsTrack');
const dots = document.getElementById('sliderDots');
let currentSlide = 0;
if (track && dots) {
  testimonials.forEach((t, i) => {
    track.innerHTML += `<div class="testimonial"><div class="stars">${'★'.repeat(t.stars)}</div><blockquote>"${t.quote}"</blockquote><div class="client-info"><div class="client-avatar">${t.initials}</div><div><div class="client-name">${t.name}</div><div class="client-role">${t.role}</div></div></div></div>`;
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dots.appendChild(dot);
  });
}

function goToSlide(n) {
  const track = document.getElementById('testimonialsTrack');
  if (!track) return;
  currentSlide = n;
  track.style.transform = `translateX(-${n * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === n));
}
setInterval(() => {
  if (testimonials.length > 0) {
    goToSlide((currentSlide + 1) % testimonials.length);
  }
}, 5000);

// Nav scroll
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
});

// Mobile menu
function toggleMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) {
    mobileMenu.classList.toggle('open');
  }
}

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Form submit
function submitForm() {
  const fname = document.getElementById('fname').value;
  const lname = document.getElementById('lname').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value;

  if (!fname || !email) { 
    alert('Please fill in your name and email.'); 
    return; 
  }

  // Build the WhatsApp message
  let whatsappMessage = `Hello Philaotech!%0A%0AI'd like to get in touch.%0A%0A`;
  whatsappMessage += `Name: ${fname} ${lname}%0A`;
  whatsappMessage += `Email: ${email}%0A`;
  if (phone) whatsappMessage += `Phone: ${phone}%0A`;
  if (service) whatsappMessage += `Service Interested In: ${service}%0A`;
  if (message) whatsappMessage += `%0AMessage:%0A${message}`;

  // Open WhatsApp with pre-filled message (using +256 700 000 000 as the business number)
  const whatsappUrl = `https://wa.me/256740563278?text=${whatsappMessage}`;
  window.open(whatsappUrl, '_blank');

  // Show success toast and clear form
  const toast = document.getElementById('toast');
  if (toast) {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }
  ['fname','lname','email','phone','service','message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}
