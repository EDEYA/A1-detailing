async function fetchData() {
  const response = await fetch('./data.json');
  return response.json();
}

function renderHome(data) {
  // Hero section
  let html = `<section class="hero">
    EASY CAR CARE, PRO RESULTS.<br>
    <span style="font-size:1.1rem;font-weight:normal;">Trusted by thousands of car care enthusiasts and professionals. Our user-friendly products deliver lasting protection, restoration and shine.</span>
    <div><button class="hero-cta" onclick="window.location.hash='#products'">Shop Car Care Kits</button></div>
  </section>`;
  // Video grid
  const videos = data.videos || [];
  html += `<h2 style="margin-top:2rem;">Latest Tutorials</h2>`;
  html += `<div class="video-grid">`;
  videos.forEach(video => {
    html += `
      <div class="video-card" onclick="window.location.hash='#watch-${video.id}'">
        <img src="${video.thumbnail}" alt="${video.title}" class="video-thumb">
        <div class="video-info">
          <div class="video-title">${video.title}</div>
          <div class="video-meta">${video.duration} • ${video.views} views</div>
          <div class="video-meta">${video.channel}</div>
        </div>
      </div>
    `;
  });
  html += `</div>`;
  document.getElementById('main-content').innerHTML = html;
}

function renderAbout(data) {
  let html = `<h1>About Us</h1><p>${data.siteMeta.description}</p>`;
  html += `<h2>Our Team</h2><ul>`;
  html += `<li>Detailing Experts, Professional Staff</li>`;
  html += `<li>Customer Service Representatives</li>`;
  html += `</ul>`;
  document.getElementById('main-content').innerHTML = html;
}

function renderServices(data) {
  let html = `<h1>Our Detailing Services</h1><ul>`;
  html += `<li>Exterior Wash & Wax</li>`;
  html += `<li>Paint Correction</li>`;
  html += `<li>Interior Cleaning & Vacuuming</li>`;
  html += `<li>Leather Care & Conditioning</li>`;
  html += `<li>Ceramic Coating</li>`;
  html += `<li>Engine Bay Detailing</li>`;
  html += `</ul>`;
  document.getElementById('main-content').innerHTML = html;
}

function renderProducts(data) {
  // Example products, can be replaced with dynamic data
  const products = [
    {title: 'APC - All Purpose Cleaner', price: '₵45', img: 'assets/placeholder.svg'},
    {title: 'Super Foam Car Shampoo', price: '₵60', img: 'assets/placeholder.svg'},
    {title: 'Scratch Remover', price: '₵130', img: 'assets/placeholder.svg'},
    {title: 'Tire Foam Cleaner', price: '₵135', img: 'assets/placeholder.svg'},
    {title: 'Premium Micro-Fibre Cloths', price: '₵35', img: 'assets/placeholder.svg'},
    {title: 'Micro-fibre Washmitt', price: '₵42', img: 'assets/placeholder.svg'},
    {title: 'Premium Wool Pads', price: '₵120', img: 'assets/placeholder.svg'},
    {title: 'Green Heavy Duty Bucket', price: '₵50', img: 'assets/placeholder.svg'},
    {title: 'Quick Short Gun', price: '₵400', img: 'assets/placeholder.svg'},
    {title: 'Easy Reach -Wheel Brush', price: '₵70', img: 'assets/placeholder.svg'}
  ];
  let html = `<h1>Shop Car Care Products</h1><div class="product-grid">`;
  products.forEach(p => {
    html += `<div class="product-card">
      <img src="${p.img}" alt="${p.title}" class="product-thumb">
      <div class="product-title">${p.title}</div>
      <div class="product-meta">${p.price}</div>
      <button class="add-cart-btn">Add to cart</button>
    </div>`;
  });
  html += `</div>`;
  document.getElementById('main-content').innerHTML = html;
}

function renderFAQ(data) {
  let html = `<h1>Frequently Asked Questions</h1><ul>`;
  html += `<li><strong>How long does a full detail take?</strong> Usually 2-4 hours depending on vehicle size.</li>`;
  html += `<li><strong>Do you use eco-friendly products?</strong> Yes, we use safe and sustainable products.</li>`;
  html += `<li><strong>Can I book online?</strong> Yes, contact us for appointments.</li>`;
  html += `<li><strong>Do you offer mobile detailing?</strong> Yes, within our service area.</li>`;
  html += `</ul>`;
  // Contact form
  html += `<h2>Ask a Question</h2>
    <form class="contact-form" onsubmit="event.preventDefault();alert('Thank you for your message!');">
      <input type="text" placeholder="Name" required>
      <input type="tel" placeholder="Phone" required>
      <input type="email" placeholder="Email" required>
      <textarea rows="3" placeholder="Message" required></textarea>
      <button type="submit">Send</button>
    </form>`;
  document.getElementById('main-content').innerHTML = html;
}

function renderVideoDetail(data, videoId) {
  const video = (data.videos || []).find(v => v.id === videoId);
  if (!video) {
    document.getElementById('main-content').innerHTML = '<h2>Video not found.</h2>';
    return;
  }
  let html = `<h1>${video.title}</h1>`;
  html += `<img src="${video.thumbnail}" alt="${video.title}" style="width:100%;max-width:600px;border-radius:8px;">`;
  html += `<p>${video.description}</p>`;
  html += `<div><strong>Duration:</strong> ${video.duration}</div>`;
  html += `<div><strong>Channel:</strong> ${video.channel}</div>`;
  html += `<div><strong>Views:</strong> ${video.views}</div>`;
  document.getElementById('main-content').innerHTML = html;
}

function handleHashChange(data) {
  const hash = window.location.hash.replace('#', '');
  if (hash.startsWith('watch-')) {
    const videoId = hash.replace('watch-', '');
    renderVideoDetail(data, videoId);
  } else {
    switch (hash) {
      case 'about':
        renderAbout(data); break;
      case 'services':
        renderServices(data); break;
      case 'products':
        renderProducts(data); break;
      case 'faq':
        renderFAQ(data); break;
      case 'home':
      case '':
      default:
        renderHome(data); break;
    }
  }
}

window.addEventListener('DOMContentLoaded', async () => {
  const data = await fetchData();
  window.addEventListener('hashchange', () => { pauseAllVideos(); handleHashChange(data); });
  handleHashChange(data);
});

// Pause all HTML5 video elements on the page (used when starting a new one)
function pauseAllVideos(){
  const vids = document.querySelectorAll('video');
  vids.forEach(v=>{
    try{ if(!v.paused) v.pause(); }catch(e){}
  });
}
