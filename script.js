
    
    // ✅ Preloader Logic
window.addEventListener('load', function() {
  const preloader = document.getElementById('ifa-preloader');
  // 1-second delay for that premium feel
  setTimeout(() => {
    preloader.classList.add('hide');
  }, 1000); 
});
    
    
    
    
    
// ✅ GLOBAL MENU FUNCTIONS - Top ನಲ್ಲಿ ಇಡು
function openMobileMenu() {
  buildMobileMenu();
  const drawer = document.getElementById('mobileMenuDrawer');
  if (drawer) {
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}








function closeMobileMenu() {
  const drawer = document.getElementById('mobileMenuDrawer');
  if (drawer) {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }
}









function buildMobileMenu() {
  const list = document.getElementById('mobileMenuList');
  if (!list) return;

  list.innerHTML = '';

  const calcLi = document.createElement('li');
  calcLi.innerHTML = `<span class="text-xl">🔢</span><span>Price Calculator</span>`;
  calcLi.onclick = function() {
    closeMobileMenu();
    setTimeout(function() {
      const calcBox = document.getElementById('calculatorBox');
      const isMobile = window.innerWidth < 1024;
      if (isMobile && !calcBox.classList.contains('mobile-open')) {
        toggleCalculator();
      } else if(calcBox){
        calcBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },300);
  };
  list.appendChild(calcLi);

  const divider = document.createElement('div');
  divider.className = 'border-t border-gray-200 my-2';
  list.appendChild(divider);

  if (typeof rates !== 'undefined' && Object.keys(rates).length > 0) {
    Object.keys(rates).forEach(function(key) {
      const r = rates[key];
      const icon = serviceIcons[key] || '🎨';
      const li = document.createElement('li');

      let badge = '';
      if (key === 'namesticker') badge = '<span class="ml-auto bg-yellow-300 text-red-600 text-[10px] px-2 py-1 rounded font-bold">🔥 Trending Now</span>';
      if (key === 'weddingcard') badge = '<span class="ml-auto bg-yellow-300 text-red-600 text-[10px] px-2 py-1 rounded font-bold">⭐ Most Ordered</span>';
      if (key === 'flexprint') badge = '<span class="ml-auto bg-yellow-300 text-red-600 text-[10px] px-2 py-1 rounded font-bold">🖨️ Most Printed</span>';
      if (key === 'frameworka4') badge = '<span class="ml-auto bg-yellow-300 text-red-600 text-[10px] px-2 py-1 rounded font-bold">💍 Wedding Special</span>';
      li.innerHTML = `<span class="text-xl">${icon}</span><span>${r.name}</span>${badge}`;

      li.onclick = function() {
        closeMobileMenu();
        setTimeout(function() {
          openServiceModal(key);
        }, 300);
      };

      list.appendChild(li);
    });
  }
}

let rates = {};
let currentModalServiceKey = '';
let currentRatesString = '';
let currentPrice = 0;








const SHEET_ID = '1Bn7lxOxwotjnSMBwHRD8TcgBmWIfTrLGOc1HQwOLU00';
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Sheet1`;








const serviceIcons = {
  'namesticker': '🏷️',
  'weddingcard': '💌',
  'flexprint': '🖼️',
  'boardstarflex': '⭐',
  'vinylsticker': '✨',
  'visitingcard': '💼',
  'posterdesign': '🎨',
  'logodesign': '🎯',
  'memento': '🏆',
  'frameworka3': '🖼️',
  'frameworka4': '🖼️',
  'frameworka5': '🖼️',
  'aipromotionvideo': '🎬'
};




const serviceBadges = {
  namesticker: "🔥 Trending Now",
  weddingcard: "⭐ Most Ordered",
  flexprint: "🖨️ Most Printed",
  frameworka4: "💍 Wedding Special",
};

const serviceSearchAliases = {
  namesticker: 'name sticker sticker custom label',
  vinylsticker: 'vinyl sticker sticker custom label',
  flexprint: 'flex print banner flexprint',
  boardstarflex: 'star flex board star-flex',
  visitingcard: 'visiting card business card name card',
  weddingcard: 'wedding card invite marriage card',
  posterdesign: 'poster design print banner',
  logodesign: 'logo design branding identity',
  memento: 'memento gift souvenir keepsake',
  frameworka3: 'frame a3 framework',
  frameworka4: 'frame a4 framework',
  frameworka5: 'frame a5 framework',
  aipromotionvideo: 'ai promotion video marketing'
};




const reviews = [
  { name: 'Yogish Kayarga', role: 'Owner: Kolimane Chapalla', text: 'Outstanding shop board design and printing quality. Professional service and timely delivery. Highly recommended!', stars: 5 },
{ name: 'Haneef Belandoor.', role: 'Name Sticker Client', text: 'i-Fa Design delivered our name stickers for my daughter in just 10 minutes faster than expected. Quality was premium and every detail was perfect.', stars: 5 },
  { name: 'Safwan Savanoor', role: 'A4 Frame & Flex board Client', text: 'I have ordered A4 Frame many times. Very good design and print. I also have ordered a Flex board. The print quality was outstanding.', stars: 5 },
  { name: 'Hamza Nerol', role: 'Owner of Blossom Events', text: 'i-Fa Design always creates eye-catching posters that help promote our \'Blossom Events\' effectively. Thank you i-Fa Design!', stars: 5 },
  { name: 'Sadik Pallathar', role: 'Birthday Sticker Customer', text: 'Beautiful and creative stickers for my daughter\'s Cradle Ceremony. A Great experience working with i-Fa Design. and quick delivery from Savanoor. Highly recommended!', stars: 5 },




];
let currentReviewIndex = 0;
let reviewAutoRotate = null;




function getRandomReviewIndex(exclude = -1) {
  if (!reviews.length) return 0;
  if (reviews.length === 1) return 0;
  let next = exclude;
  while (next === exclude) {
    next = Math.floor(Math.random() * reviews.length);
  }
  return next;
}




let activeReviewPanel = 'A';




function showReview(index, animate = true) {
  if (!reviews[index]) return;
  currentReviewIndex = index;
  const review = reviews[index];
  const panelA = document.getElementById('reviewPanelA');
  const panelB = document.getElementById('reviewPanelB');
  const activePanel = activeReviewPanel === 'A' ? panelA : panelB;
  const nextPanel = activeReviewPanel === 'A' ? panelB : panelA;
  const activeIds = activeReviewPanel === 'A'
    ? ['reviewStarsA', 'reviewTextA', 'reviewerNameA', 'reviewerRoleA']
    : ['reviewStarsB', 'reviewTextB', 'reviewerNameB', 'reviewerRoleB'];
  const nextIds = activeReviewPanel === 'A'
    ? ['reviewStarsB', 'reviewTextB', 'reviewerNameB', 'reviewerRoleB']
    : ['reviewStarsA', 'reviewTextA', 'reviewerNameA', 'reviewerRoleA'];




  const activeStars = document.getElementById(activeIds[0]);
  const activeText = document.getElementById(activeIds[1]);
  const activeName = document.getElementById(activeIds[2]);
  const activeRole = document.getElementById(activeIds[3]);
  const nextStars = document.getElementById(nextIds[0]);
  const nextText = document.getElementById(nextIds[1]);
  const nextName = document.getElementById(nextIds[2]);
  const nextRole = document.getElementById(nextIds[3]);




  if (!activePanel || !nextPanel || !activeStars || !activeText || !activeName || !activeRole || !nextStars || !nextText || !nextName || !document.getElementById('reviewCard')) return;




  const setReviewContent = (starsEl, textEl, nameEl, roleEl) => {
    starsEl.innerText = '★'.repeat(review.stars) + '☆'.repeat(5 - review.stars);
    textEl.innerText = review.text;
    nameEl.innerText = review.name;
    roleEl.innerText = review.role;
  };




  if (!animate) {
    setReviewContent(activeStars, activeText, activeName, activeRole);
    renderReviewDots();
    return;
  }




  setReviewContent(nextStars, nextText, nextName, nextRole);
  nextPanel.classList.remove('review-out', 'review-active');
  nextPanel.classList.add('review-in');
  activePanel.classList.remove('review-in');
  activePanel.classList.add('review-out');




  requestAnimationFrame(() => {
    nextPanel.classList.add('review-active');
    activePanel.classList.remove('review-active');
  });




  setTimeout(() => {
    activePanel.classList.remove('review-out');
    nextPanel.classList.remove('review-in');
    activeReviewPanel = activeReviewPanel === 'A' ? 'B' : 'A';
    renderReviewDots();
  }, 450);
}




function renderReviewDots() {
  const dots = document.getElementById('reviewDots');
  if (!dots) return;
  dots.innerHTML = '';




  reviews.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `w-3 h-3 rounded-full transition-all ${index === currentReviewIndex ? 'bg-red-600 scale-110' : 'bg-gray-300 hover:bg-gray-400'}`;
    dot.onclick = () => {
      showReview(index);
      resetReviewAutoRotate();
    };
    dots.appendChild(dot);
  });
}




function changeReview(direction = 1) {
  let nextIndex = currentReviewIndex + direction;
  if (nextIndex < 0) nextIndex = reviews.length - 1;
  if (nextIndex >= reviews.length) nextIndex = 0;
  showReview(nextIndex);
}




function resetReviewAutoRotate() {
  if (reviewAutoRotate) clearInterval(reviewAutoRotate);
  reviewAutoRotate = setInterval(() => changeReview(1), 12000);
}




function initReviewSlider() {
  if (!reviews.length) return;
  showReview(getRandomReviewIndex(-1), false);
  resetReviewAutoRotate();
}




function clearServiceSearch() {
  const input = document.getElementById('serviceSearch');
  if (input) {
    input.value = '';
    filterServiceSearch();
    input.focus();
  }
}




function filterServiceSearch() {
  const query = (document.getElementById('serviceSearch')?.value || '').trim().toLowerCase();
  const cards = document.querySelectorAll('#servicesGrid .service-card');
  let matches = 0;




  cards.forEach(card => {
    const text = (card.dataset.searchText || '').toLowerCase();
    const isMatch = query === '' || text.includes(query);
    card.style.display = isMatch ? '' : 'none';
    card.classList.toggle('filtered-out', !isMatch);
    if (isMatch) {
      matches += 1;
      card.classList.add('visible');
    }
  });




  const noResult = document.getElementById('serviceSearchNoResult');
  if (noResult) {
    noResult.classList.toggle('hidden', matches > 0 || query === '');
  }
}








async function loadFromSheet() {
  try {
    const res = await fetch(SHEET_URL, { cache: 'no-store' });
    const text = await res.text();








    if (text === currentRatesString) return;
    currentRatesString = text;








    const lines = text.split('\n').filter(l => l.trim());
    if (lines.length < 2) return;








    let newRates = {};








    lines.forEach((line, i) => {
      if (i === 0) return;








      const row = line.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g)?.map(c => c.replace(/^"|"$/g, '').trim()) || [];
      if (!row[0] ||!row[1]) return;








      const name = row[0];
      const price = parseFloat(String(row[1]).replace(/₹/g, '')) || 0;
      const unit = (row[2] || 'qty').toLowerCase().trim();
      const min = parseFloat(row[3]) || 1;
      const imageUrl = row[4] || '';








      const key = name.toLowerCase().replace(/[^a-z0-9]/g, '');








      newRates[key] = {
        name: name,
        price: price,
        unit: unit,
        min: min,
        hasSize: unit === 'sqft',
        imageUrl: imageUrl,
        gallery: row.slice(5,13).filter(v => v && v.trim())
      };
    });








    if (Object.keys(newRates).length) {
      rates = newRates;
      buildDropdown();
    }
  } catch (e) {
    console.error('Sheet Error:', e);
  }
}








function buildDropdown() {
  const select = document.getElementById('serviceType');
  const dropdownOptions = document.getElementById('dropdownOptions');
  const dropdownSelected = document.getElementById('dropdownSelected');








  select.innerHTML = '';
  dropdownOptions.innerHTML = '';








  Object.keys(rates).forEach(key => {
    const r = rates[key];








    const opt = document.createElement('option');
    opt.value = key;
    opt.text = r.name;
    select.appendChild(opt);








    const icon = serviceIcons[key] || '🎨';
    const optionDiv = document.createElement('div');
    optionDiv.className = 'dropdown-option';
    optionDiv.dataset.value = key;
    optionDiv.innerHTML = `${icon} ${r.name}`;
    optionDiv.onclick = function() {
      select.value = key;
      dropdownSelected.innerHTML = `${icon} ${r.name}`;
      document.querySelectorAll('.dropdown-option').forEach(o => o.classList.remove('selected'));
      optionDiv.classList.add('selected');
      dropdownOptions.classList.remove('show');
      dropdownSelected.classList.remove('active');
      updateStickyServiceName();








      const service = rates[key];
      if (service.hasSize) {
        document.getElementById('widthInput').value = '';
        document.getElementById('heightInput').value = '';
      } else {
        document.getElementById('qtyInput').value = service.min;
      }








      updateCalculator();
      updateServiceHint(key);
    };
    dropdownOptions.appendChild(optionDiv);
  });








  if (Object.keys(rates).length > 0) {
    const firstKey = Object.keys(rates)[0];
    const firstService = rates[firstKey];
    const icon = serviceIcons[firstKey] || '🎨';
    dropdownSelected.innerHTML = `${icon} ${firstService.name}`;
    select.value = firstKey;
    document.querySelector('.dropdown-option')?.classList.add('selected');








    if (firstService.hasSize) {
      document.getElementById('widthInput').value = '';
      document.getElementById('heightInput').value = '';
    } else {
      document.getElementById('qtyInput').value = firstService.min;
    }
    updateServiceHint(firstKey);
  }








  buildCards();
  updateCalculator();
}








buildCards();
  updateCalculator();
  buildMobileMenu();








function updateServiceHint(serviceKey) {
  const hint = document.getElementById('serviceHint');
  if (!hint) return;








  if (serviceKey === 'vinylsticker') {
    hint.innerText = 'Enter Your Sticker size. ನಿಮ್ಮ ಸ್ಟಿಕ್ಕರ್ ಸೈಜ್ ನಮೂದಿಸಿ ದರ ಪರಿಶೀಲಿಸಿ';
    hint.classList.remove('hidden');
  } else if (serviceKey === 'boardstarflex') {
    hint.innerText = 'Enter Your Board size. ನಿಮ್ಮ ಬೋರ್ಡ್ ಸೈಜ್ ನಮೂದಿಸಿ ದರ ಪರಿಶೀಲಿಸಿ';
    hint.classList.remove('hidden');
  } else if (serviceKey === 'flexprint') {
    hint.innerText = 'Enter Your Flex size. ನಿಮ್ಮ ಫ್ಲೆಕ್ಸ್ ಸೈಜ್ ನಮೂದಿಸಿ ದರ ಪರಿಶೀಲಿಸಿ';
    hint.classList.remove('hidden');
  } else {
    hint.innerText = '';
    hint.classList.add('hidden');
  }
}








function buildCards() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = '';
  Object.entries(rates).forEach(([key, r], index) => {
    let priceText = '';
    if (r.unit === 'qty' && r.min > 1) {
      priceText = `₹${r.price}/${r.min} Qty`;
    } else {
      priceText = `₹${r.price}/${r.unit}`;
    }








    const imageHtml = r.imageUrl
  ? `<div class="relative w-full h-28 md:h-40 bg-gray-200 rounded-lg mb-2 overflow-hidden">
        <img src="${getOptimizedImage(r.imageUrl)}"
             alt="${r.name}"
             class="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
             loading="lazy"
             decoding="async"
             width="300"
             height="160"
             onerror="this.src='https://via.placeholder.com/300x160/E30613/FFFFFF?text=i-Fa+Design'">
      </div>`
      : `<div class="text-2xl md:text-4xl mb-2">🎨</div>`;




    const aliases = serviceSearchAliases[key] || '';
    const searchText = `${r.name} ${key} ${r.unit} ${aliases}`.toLowerCase();
    const safeSearchText = searchText.replace(/"/g, '&quot;');




    // buildCards() ಫಂಕ್ಷನ್‌ನಲ್ಲಿನ ಬದಲಾವಣೆ:
grid.innerHTML += `
  <div onclick="openServiceModal('${key}')"
       class="service-card bg-white p-2 md:p-6 rounded-lg md:rounded-xl shadow-md hover:shadow-2xl transition border-t-4 border-red-600 min-w-0 relative"
       data-service-key="${key}"
       data-search-text="${safeSearchText}"
       style="transition-delay: ${index * 0.05}s">
    
    ${index === 0 ? '<div class="badge">🔥 Trending Now</div>' : ''}
    ${index === 1 ? '<div class="badge">⭐ Most Ordered</div>' : ''}
    ${index === 2 ? '<div class="badge">🖨️ Most Printed</div>' : ''}
    ${index === 3 ? '<div class="badge">💍 Wedding Special</div>' : ''}

    ${imageHtml}
        <h3 class="font-bold text-xs md:text-xl mb-1 ifa-blue truncate">${r.name}</h3>
        <p class="text-xs md:text-sm text-gray-600 mb-1 md:mb-2 truncate">${priceText}</p>
        <div class="text-xs md:text-sm font-bold ifa-red-text hover:underline block">View Details →</div>
      </div>`;
  });








  setTimeout(observeElements, 100);
}








// ✅ Open Service Modal
function openServiceModal(serviceKey) {
  currentModalServiceKey = serviceKey;
  const service = rates[serviceKey];

const badgeText = serviceBadges[serviceKey] || '';
let modalBadge = badgeText ? `<span class="inline-block bg-yellow-300 text-red-600 px-3 py-1 rounded-lg text-xs font-bold mb-2">${badgeText}</span>` : '';

if (serviceKey === 'flexprint') {
  modalBadge = `<span class="inline-block bg-yellow-300 text-red-600 px-3 py-1 rounded-lg text-xs font-bold mb-2">⭐ Most Printed</span>`;
}
  if (!service) return;
 
  const modal = document.getElementById('serviceModal');
  const modalBody = document.getElementById('modalBody');
 
  if (!window.history.state || !window.history.state.modalOpen) {
    window.history.pushState({ modalOpen: true }, '', window.location.href);
  }
 
  // Price Text Calculate
  let priceText = '';
  let minOrderText = '';
 
  if (service.unit === 'qty') {
    priceText = `₹${service.price}`;
    minOrderText = `Minimum ${service.min} ${service.min > 1? 'Pieces' : 'Piece'}`;
  } else {
    priceText = `₹${service.price}/sqft`;
    minOrderText = `Minimum ${service.min} Sqft`;
  }
 
  // Modal Content Build
  modalBody.innerHTML = `
    <!-- Hero Image -->
    <div class="relative h-64 md:h-80 bg-gradient-to-br from-gray-100 to-gray-200">
      ${service.imageUrl
       ? `<img src="${getOptimizedImage(service.imageUrl)}" alt="${service.name}" class="w-full h-full object-cover">`
        : `<div class="w-full h-full flex items-center justify-center text-8xl">🎨</div>`
      }
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      <div class="absolute bottom-0 left-0 right-0 p-6 text-white">
        ${modalBadge}<h2 class="baloo text-3xl md:text-4xl font-bold mb-2">${service.name}</h2>
        <p class="text-lg opacity-90">${priceText}</p>
      </div>
    </div>
   
    <!-- Details -->
    <div class="p-6 md:p-8 space-y-6">
      <!-- Price Card -->
      <div class="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-2xl border-2 border-red-100">
        <div class="flex items-center justify-between mb-4">
          <div>
            <p class="text-sm text-gray-600 mb-1">Starting Price</p>
            <p class="text-4xl font-bold ifa-red-text">${priceText}</p>
          </div>
          <div class="text-right">
            <p class="text-sm text-gray-600 mb-1">Min Order</p>
            <p class="text-xl font-bold text-gray-900">${minOrderText}</p>
          </div>
        </div>
      </div>
     
      <!-- Features -->
      <div>
        <h3 class="font-bold text-xl mb-4 ifa-blue">✨ Features</h3>
        <div class="grid grid-cols-2 gap-3">
          <div class="flex items-center gap-2 text-sm">
            <span class="text-green-500">✓</span>
            <span>High Quality Print</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <span class="text-green-500">✓</span>
            <span>Fast Delivery</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <span class="text-green-500">✓</span>
            <span>Custom Design</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <span class="text-green-500">✓</span>
            <span>Best Price</span>
          </div>
        </div>
      </div>
     
      <!-- Description -->
      <div>
        <h3 class="font-bold text-xl mb-3 ifa-blue">📝 Description</h3>
        <p class="text-gray-600 leading-relaxed">
          Get premium quality ${service.name} with custom design.
        </p>
      </div>
     
      <!-- Gallery Button -->
      ${service.gallery && service.gallery.length ? `<button type="button" onclick="openGalleryModal('${serviceKey}')" class="block w-full px-6 py-3 bg-red-600 text-white font-bold rounded-xl text-center mb-4">👀 View More Designs</button>` : ''}

      <!-- WhatsApp Button -->
      <a href="https://wa.me/919148504661?text=Hi, I need ${encodeURIComponent(service.name)}. Price: ${encodeURIComponent(priceText)}"
         target="_blank"
         class="block w-full px-6 py-4 ifa-red ifa-red-hover text-white font-bold rounded-xl text-center text-lg transition-all hover:scale-105 shadow-lg inline-flex items-center justify-center gap-2 mb-4">
        <span class="inline-flex w-4 h-4 shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-full h-full">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.149-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.173.198-.297.298-.497.099-.198.05-.372-.025-.521-.075-.149-.67-1.611-.916-2.206-.242-.579-.487-.5-.67-.51-.173-.009-.372-.011-.57-.011-.198 0-.52.074-.792.372-.273.297-1.042 1.017-1.042 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.26.489 1.69.626.71.227 1.357.195 1.868.118.57-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.414-.075-.124-.273-.198-.57-.347z"/>
            <path d="M12.004 2C6.486 2 2 6.478 2 12.001c0 2.113.69 4.079 1.864 5.719L2 22l4.414-1.803C8.168 21.021 10.011 22 12.004 22 17.522 22 22 17.522 22 12.001S17.522 2 12.004 2zM12.004 20c-1.859 0-3.605-.564-5.086-1.538l-.363-.224-2.651 1.084.708-2.741-.236-.374C3.055 14.96 2.5 13.514 2.5 12.001 2.5 7.306 6.309 3.5 12.004 3.5S21.5 7.306 21.5 12.001 17.698 20 12.004 20z"/>
          </svg>
        </span>
        <span>Order on WhatsApp Now 🚀</span>
      </a>








      <div class="grid grid-cols-2 gap-3">
        <button type="button" onclick="openServiceCalculator(currentModalServiceKey)" class="px-6 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-center transition-all hover:scale-105 shadow-lg">
          Calculate Your Price
        </button>




        <button type="button" onclick="closeServiceModal(); window.scrollTo({ top: 0, behavior: 'smooth' });" class="px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center transition-all hover:scale-105 shadow-lg">
          Back to Home Page
        </button>
      </div>
    </div>
  `;
 
  // Show Modal with Animation
  modal.classList.add('show');
  document.body.style.overflow = 'hidden'; // Prevent Background Scroll
}








// ✅ Close Service Modal
function closeServiceModal(skipHistory = false) {
  const modal = document.getElementById('serviceModal');
  if (!modal.classList.contains('show')) return;








  modal.classList.remove('show');
  document.body.style.overflow = ''; // Enable Scroll








  if (!skipHistory && window.history.state && window.history.state.modalOpen) {
    window.history.back();
    return;
  }








  // Clear Content After Animation
  setTimeout(() => {
    document.getElementById('modalBody').innerHTML = '';
  }, 500);
}








// ✅ ESC Key Close
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeServiceModal();
  }
});








window.addEventListener('popstate', (event) => {
  const modal = document.getElementById('serviceModal');
  if (modal && modal.classList.contains('show')) {
    closeServiceModal(true);
  }
});








// ✅ NEW: Image Optimizer Function
function getOptimizedImage(url) {
  if (!url) return '';








  // Imgur Images Compress ಮಾಡು
  if (url.includes('imgur.com')) {
    return url.replace(/\.(jpg|jpeg|png)$/i, 'm.$1'); // m = Medium Thumbnail
  }








  // Unsplash Images Compress ಮಾಡು
  if (url.includes('unsplash.com')) {
    return url + '&w=300&q=80&auto=format'; // 300px Width, 80% Quality
  }








  // Google Drive Images Compress ಮಾಡು
  if (url.includes('drive.google.com')) {
    const id = url.match(/[-\w]{25,}/);
    return id ? `https://drive.google.com/thumbnail?id=${id[0]}&sz=w300` : url;
  }








  return url;
}








function updateCalculator() {
  const serviceKey = document.getElementById('serviceType').value;
  const service = rates[serviceKey];








  const qtyGroup = document.getElementById('qtyGroup');
  const sqftGroup = document.getElementById('sqftGroup');
  const canvasBox = document.getElementById('canvasBox');
  const minQtyText = document.getElementById('minQtyText');








  let total = 0;
  let msg = '';








  if (!service) {
    animatePrice(0);
    minQtyText.innerText = '';
    return;
  }








  if (service.hasSize) {
    qtyGroup.style.display = 'none';
    sqftGroup.style.display = 'block';
    canvasBox.classList.remove('hidden');
    minQtyText.innerText = '';








    const width = parseFloat(document.getElementById('widthInput').value) || 0;
    const height = parseFloat(document.getElementById('heightInput').value) || 0;
    const sqft = width * height;
    document.getElementById('unitRateSqft').innerText = `Rate: ₹${service.price}/sqft`;




    if (width <= 0 || height <= 0) {
      total = 0;
      document.getElementById('sqftDisplay').innerText = 'Enter width and height to see area';
      msg = `Hi i-Fa, I need ${service.name}. Please add size details.`;
      drawCanvas(0, 0);
    } else {
      total = Math.ceil(service.price * sqft);
      document.getElementById('sqftDisplay').innerText = `Total: ${sqft.toFixed(1)} Sqft`;
      msg = `Hi i-Fa, I need ${service.name} - ${width}ft × ${height}ft (${sqft.toFixed(1)} sqft). Price: ₹${total}`;
      drawCanvas(width, height);
    }








  } else {
    qtyGroup.style.display = 'block';
    sqftGroup.style.display = 'none';
    canvasBox.classList.add('hidden');








    const qtyInput = document.getElementById('qtyInput');
    qtyInput.min = service.min;




    const qty = parseFloat(qtyInput.value) || 0;




    minQtyText.innerText = `Minimum: ${service.min} ${service.unit === 'qty'? 'Qty' : service.unit}`;




    if (qty > 0 && qty < service.min) {
      minQtyText.innerHTML = `⚠️ Minimum Quantity ${service.min} Required`;
      minQtyText.style.color = '#dc2626';
      minQtyText.style.fontWeight = '700';
      qtyInput.style.borderColor = '#dc2626';
      qtyInput.style.animation = 'pulse 0.6s 2';
      animatePrice(0);
      return;
    } else {
      minQtyText.style.color = '#16a34a';
      qtyInput.style.borderColor = '';
    }




    if (service.min > 1) {
      total = Math.ceil((qty / service.min) * service.price);
      document.getElementById('unitRate').innerText = `Rate: ₹${service.price}/${service.min} Qty`;
      msg = `Hi i-Fa, I need ${qty} ${service.name}. Rate: ₹${service.price} for ${service.min} Qty. Total: ₹${total}`;
    } else {
      total = Math.ceil(qty * service.price);
      document.getElementById('unitRate').innerText = `Rate: ₹${service.price}/Qty`;
      msg = `Hi i-Fa, I need ${qty} ${service.name}. Price: ₹${total}`;
    }
  }








  animatePrice(total);
  document.getElementById('orderLink').href = `https://wa.me/919148504661?text=${encodeURIComponent(msg)}`;
}




function resetCalculator() {
  const serviceKey = document.getElementById('serviceType')?.value;
  const service = rates[serviceKey];






  if (service.hasSize) {
    document.getElementById('widthInput').value = '';
    document.getElementById('heightInput').value = '';
  } else {
    document.getElementById('qtyInput').value = service.min || 1;
  }




  updateCalculator();
}








// ✅ ULTRA SMOOTH Canvas Animation
let animationFrame;
let currentW = 0, currentH = 0;
function drawCanvas(w, h) {
  if (animationFrame) cancelAnimationFrame(animationFrame);








  const canvas = document.getElementById('canvasPreview');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const maxW = 180, maxH = 80;
  const targetW = w, targetH = h;








  function animate() {
    // Spring animation - faster and smoother
    const spring = 0.15;
    const damping = 0.8;








    const dw = targetW - currentW;
    const dh = targetH - currentH;








    currentW += dw * spring;
    currentH += dh * spring;








    if (Math.abs(dw) < 0.01 && Math.abs(dh) < 0.01) {
      currentW = targetW;
      currentH = targetH;
    }








    const ratio = Math.min(maxW / Math.max(currentW, 0.1), maxH / Math.max(currentH, 0.1));
    const drawW = currentW * ratio, drawH = currentH * ratio;
    const x = (200 - drawW) / 2, y = (100 - drawH) / 2;








    ctx.clearRect(0, 0, 200, 100);
    ctx.fillStyle = '#2B5748';
    ctx.fillRect(x, y, drawW, drawH);








    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Poppins';
    ctx.textAlign = 'center';
    ctx.fillText(`${currentW.toFixed(1)}' × ${currentH.toFixed(1)}'`, 100, 55);








    if (currentW!== targetW || currentH!== targetH) {
      animationFrame = requestAnimationFrame(animate);
    }
  }
  animate();
}








// ✅ Smooth Price Counter Animation
function animatePrice(newPrice) {
  const priceEl = document.getElementById('priceOutput');
  const startPrice = currentPrice;
  const duration = 400;
  const startTime = performance.now();








  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);








    // Easing function
    const easeOut = 1 - Math.pow(1 - progress, 3);








    currentPrice = Math.floor(startPrice + (newPrice - startPrice) * easeOut);
    priceEl.innerText = '₹' + currentPrice;








    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      currentPrice = newPrice;
      priceEl.innerText = '₹' + newPrice;
      updateStickyPrice();
      updateStickyServiceName();
    }
  }








  requestAnimationFrame(update);
}








document.getElementById('dropdownSelected').addEventListener('click', function() {
  document.getElementById('dropdownOptions').classList.toggle('show');
  this.classList.toggle('active');
});








document.addEventListener('click', function(e) {
  const dropdown = document.querySelector('.custom-dropdown');
  if (!dropdown.contains(e.target)) {
    document.getElementById('dropdownOptions').classList.remove('show');
    document.getElementById('dropdownSelected').classList.remove('active');
  }
});








// ✅ Scroll Animations
function observeElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible', 'is-visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });








  document.querySelectorAll('.service-card,.fade-in-section').forEach(el => {
    observer.observe(el);
  });
}








// ✅ Scroll To Top Button
window.onscroll = function() {
  const btn = document.getElementById('scrollTopBtn');
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    btn.classList.add('show');
  } else {
    btn.classList.remove('show');
  }
};








function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}








loadFromSheet();
setInterval(loadFromSheet, 60000);








// ✅ Optimized Toggle - No Lag
let isAnimating = false;








function toggleCalculator() {
  if (isAnimating) return; 
  isAnimating = true;
 
  const calc = document.getElementById('calculatorBox');
  const btn = document.getElementById('toggleText');
  const btnIcon = document.getElementById('toggleIcon');
  const button = document.getElementById('toggleCalcBtn');
  const isMobile = window.matchMedia('(max-width: 1023px)').matches;
 
  requestAnimationFrame(() => {
    button.style.transform = 'scale(0.95)';
   
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 100);
   
    if (isMobile) {
      const isOpen = calc.classList.contains('mobile-open');
      if (!isOpen) {
        // SHOW
        calc.style.display = 'block';
        requestAnimationFrame(() => {
          calc.classList.add('mobile-open');
          btn.innerText = 'Hide Price';
          if (btnIcon) btnIcon.innerText = '⬆️';
          setTimeout(() => {
            calc.scrollIntoView({ behavior: 'smooth', block: 'center' });
            isAnimating = false;
          }, 300);
        });
      } else {
        // HIDE
        btn.innerText = 'Check Price';
        if (btnIcon) btnIcon.innerText = '🔢';
        calc.classList.remove('mobile-open');

        // ✅ Sticky Bar ಕೂಡ ಹೈಡ್ ಮಾಡು & ಟ್ರ್ಯಾಕರ್ ರಿಸೆಟ್ ಮಾಡು
        window.userTouchedCalc = false;
        document.getElementById('stickyPriceBar').classList.remove('show');

        setTimeout(() => { isAnimating = false; }, 450);
      }
    } else {
      // Desktop Logic
      const isHidden = calc.classList.contains('calculator-hidden') || window.getComputedStyle(calc).display === 'none';
      if (isHidden) {
        // SHOW
        calc.style.display = 'block';
        calc.style.transform = 'translateZ(0)';
        requestAnimationFrame(() => {
          calc.classList.remove('calculator-hidden');
          btn.innerText = 'Hide Calculator';
          if(btnIcon) btnIcon.innerText = '👆';
          setTimeout(() => {
            calc.scrollIntoView({ behavior: 'smooth', block: 'center' });
            isAnimating = false;
          }, 300);
        });
      } else {
        // HIDE
        btn.innerText = 'Check Price';
        if(btnIcon) btnIcon.innerText = '🔢';
        calc.classList.add('calculator-hidden');
        
        // ✅ Desktop ನಲ್ಲೂ Sticky Bar ಹೈಡ್ ಮಾಡು 
        window.userTouchedCalc = false;
        document.getElementById('stickyPriceBar').classList.remove('show');

        setTimeout(() => {
          calc.style.display = 'none';
          isAnimating = false;
        }, 500); 
      }
    }
  });
}












function openServiceCalculator(serviceKey) {




  closeServiceModal();




  setTimeout(() => {




    const serviceSelect = document.getElementById('serviceType');




    if (serviceSelect && rates[serviceKey]) {




      serviceSelect.value = serviceKey;




      const service = rates[serviceKey];


      const icon = serviceIcons[serviceKey] || '🎨';




      document.getElementById('dropdownSelected').innerHTML =
        `${icon} ${service.name}`;




      if (service.hasSize) {
        document.getElementById('widthInput').value = '';
        document.getElementById('heightInput').value = '';
      } else {
        document.getElementById('qtyInput').value = service.min || 1;
      }




      updateServiceHint(serviceKey);
      updateCalculator();
    }




    const calcBox = document.getElementById('calculatorBox');




    if (window.innerWidth < 1024) {




      if (!calcBox.classList.contains('mobile-open')) {
        toggleCalculator();
      }




    } else {




      calcBox.style.display = 'block';
      calcBox.classList.remove('calculator-hidden');




    }




    calcBox.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });




  }, 300);
}








function blinkToggleButtonOnce() {
  const button = document.getElementById('toggleCalcBtn');
  if (!button) return;
  if (window.innerWidth > 1023) return;
  if (localStorage.getItem('ifaCalcBlinkDone')) return;








  const originalBg = '#FFEB3B';
  const blinkBg = '#FECACA';
  let count = 0;
  const maxCount = 6;








  button.style.backgroundColor = originalBg;
  button.style.borderColor = originalBg;
  button.style.color = '#1B3A6B';








  const interval = setInterval(() => {
    button.style.backgroundColor = count % 2 === 0 ? blinkBg : originalBg;
    button.style.borderColor = button.style.backgroundColor;
    count += 1;
    if (count >= maxCount) {
      clearInterval(interval);
      button.style.backgroundColor = originalBg;
      button.style.borderColor = originalBg;
      button.style.color = '#1B3A6B';
      localStorage.setItem('ifaCalcBlinkDone', '1');
    }
  }, 500);
}








// ✅ Sticky Price Bar Logic
let scrollForStickyBar = false;




function updateStickyServiceName() {
  const serviceSelect = document.getElementById('serviceType');
  const stickyServiceName = document.getElementById('stickyServiceName');
  
  if (!serviceSelect || !stickyServiceName) return;
  
  const selectedKey = serviceSelect.value;
  if (selectedKey && rates[selectedKey]) {
    const serviceName = rates[selectedKey].name;
    stickyServiceName.innerText = serviceName;
  } else {
    stickyServiceName.innerText = 'Select Service';
  }
}




// ✅ 1. ಯೂಸರ್ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಮುಟ್ಟಿದ್ದಾರಾ ಅಂತ ಟ್ರ್ಯಾಕ್ ಮಾಡಲು
window.userTouchedCalc = false;

// ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಒಳಗೆ ಟೈಪ್ ಮಾಡಿದಾಗ ಅಥವಾ ಕ್ಲಿಕ್ ಮಾಡಿದಾಗ ಮಾತ್ರ ಟ್ರೂ ಆಗುತ್ತೆ
document.getElementById('calculatorBox').addEventListener('input', () => { window.userTouchedCalc = true; });
document.getElementById('calculatorBox').addEventListener('click', () => { window.userTouchedCalc = true; });

// ✅ 2. ಅಪ್‌ಡೇಟ್ ಆದ Sticky Price ಲಾಜಿಕ್
function updateStickyPrice() {
  const priceOutput = document.getElementById('priceOutput');
  const stickyPriceValue = document.getElementById('stickyPriceValue');
  const stickyBar = document.getElementById('stickyPriceBar');
  
  if (!priceOutput || !stickyPriceValue || !stickyBar) return;

  const priceText = priceOutput.innerText || '₹0';
  const priceNum = parseInt(priceText.replace(/₹|,/g, '')) || 0;
  
  stickyPriceValue.innerText = priceText;

  // ಬೆಲೆ 0 ಇದ್ರೆ, ಅಥವಾ ಯೂಸರ್ ಇನ್ನು ಏನೂ ಟೈಪ್/ಸೆಲೆಕ್ಟ್ ಮಾಡಿಲ್ಲ ಅಂದ್ರೆ ಹೈಡ್ ಮಾಡು!
  if (priceNum === 0 || !window.userTouchedCalc) {
    stickyBar.classList.remove('show');
  } else {
    stickyBar.classList.add('show');
  }
}




function handleStickyBarScroll() {
  const scrollPos = window.scrollY || document.documentElement.scrollTop;
  scrollForStickyBar = scrollPos >= 300;
  updateStickyPrice();
}




window.addEventListener('scroll', handleStickyBarScroll, { passive: true });
window.addEventListener('load', () => {
  blinkToggleButtonOnce();
  initReviewSlider();
  updateStickyPrice();
  handleStickyBarScroll();
});


// Service Modal Open ಆದ್ರೆ Menu Close ಮಾಡು
const originalOpenServiceModal = openServiceModal;
openServiceModal = function(key) {
  closeMobileMenu();
  originalOpenServiceModal(key);
};








// ✅ WhatsApp Pop-up Logic & Interceptor
let pendingWaMessage = "";

// 1. ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರೋ ಎಲ್ಲಾ ವಾಟ್ಸಾಪ್ ಕ್ಲಿಕ್‌ಗಳನ್ನು ಹಿಡಿಯುವ ಮ್ಯಾಜಿಕ್
document.addEventListener('click', function(e) {
  const waLink = e.target.closest('a[href*="wa.me"]');
  if (waLink) {
    e.preventDefault(); // ಲಿಂಕ್ ಓಪನ್ ಆಗೋದನ್ನ ತಡೆದು ನಿಲ್ಲಿಸು
    
    // ಲಿಂಕ್‌ನಲ್ಲಿರೋ ಮೆಸೇಜ್ (text) ಕಾಪಿ ಮಾಡಿಕೋ
    let textMsg = "your services";
    try {
       const url = new URL(waLink.href);
       textMsg = url.searchParams.get('text') || "your services";
    } catch(err) {
       const match = waLink.href.match(/text=([^&]*)/);
       if(match) textMsg = decodeURIComponent(match[1]);
    }
    
    openWaModal(textMsg);
  }
});

// 2. Pop-up ಓಪನ್ ಮಾಡುವ ಫಂಕ್ಷನ್
function openWaModal(baseMessage) {
  pendingWaMessage = baseMessage;
  const modal = document.getElementById('waModal');
  modal.classList.add('show');
  document.body.style.overflow = 'hidden'; // ಬ್ಯಾಕ್‌ಗ್ರೌಂಡ್ ಸ್ಕ್ರೋಲ್ ಆಫ್ ಮಾಡು
}

// 3. Pop-up ಕ್ಲೋಸ್ ಮಾಡುವ ಫಂಕ್ಷನ್
function closeWaModal() {
  const modal = document.getElementById('waModal');
  modal.classList.remove('show');
  document.body.style.overflow = '';
}

// 4. ಫೈನಲ್ ವಾಟ್ಸಾಪ್ ಮೆಸೇಜ್ ಕಳಿಸುವ ಫಂಕ್ಷನ್
function submitWaOrder() {
  const nameInput = document.getElementById('waName').value.trim();
  const placeInput = document.getElementById('waPlace').value.trim();
  
  // ಯೂಸರ್ ಏನೂ ಟೈಪ್ ಮಾಡಿಲ್ಲ ಅಂದ್ರೆ ಡೀಫಾಲ್ಟ್ ವ್ಯಾಲ್ಯೂ
  if (!nameInput) { showAlert("⚠️ Please enter your name"); return; }
  if (!placeInput) { showAlert("📍 Please enter your place"); return; }
  const name = nameInput;
  const place = placeInput;
  
  // ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನಿಂದ ಬಂದಿರೋ ಹಳೇ ಮೆಸೇಜ್ ಕ್ಲೀನ್ ಮಾಡು (Hi i-Fa, I need... ತೆಗೆದುಹಾಕು)
  let details = pendingWaMessage;
  details = details.replace(/^Hi i-Fa,? /i, '').trim();
  details = details.replace(/^Hi,? /i, '').trim();
  details = details.replace(/^I need /i, '').trim();
  
  // ✅ ನೀನು ಕೇಳಿದ ಪಕ್ಕಾ ಫಾರ್ಮ್ಯಾಟ್
  const finalMsg = `Hi i-Fa, Iam ${name} From ${place} I need ${details}`;
  
  const waUrl = `https://wa.me/919148504661?text=${encodeURIComponent(finalMsg)}`;
  window.open(waUrl, '_blank'); // ವಾಟ್ಸಾಪ್ ಓಪನ್ ಮಾಡು
  
  closeWaModal(); // ಪಾಪ್-ಅಪ್ ಕ್ಲೋಸ್ ಮಾಡು
  
  // ಯೂಸರ್ ಟೈಪ್ ಮಾಡಿರೋದನ್ನ ಕ್ಲಿಯರ್ ಮಾಡು
  document.getElementById('waName').value = '';
  document.getElementById('waPlace').value = '';
}


function triggerStickyOrder() {
  const price = document.getElementById('priceOutput')?.innerText || '₹0';
  const service = document.getElementById('dropdownSelected')?.innerText || 'Service';

  const msg =
`Hi i-Fa Design,

Service: ${service}
Price: ${price}

I would like to place an order.`;

  openWaModal(msg);
}


function showAlert(message) {
  const alertBox = document.getElementById("customAlert");

  alertBox.innerText = message;
  alertBox.classList.remove("hidden");

  setTimeout(() => {
    alertBox.classList.add("hidden");
  }, 2500);
}




if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js")
    .then(() => console.log("PWA Ready"))
    .catch(err => console.log(err));
}


let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;

  const btn = document.getElementById('installBtn');
  btn.style.display = 'block';

  btn.onclick = async () => {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    btn.style.display = 'none';
  };
});






function openGalleryModal(serviceKey){
 const service=rates[serviceKey];
 if(!service || !service.gallery || !service.gallery.length) return;

 let html=`\n <div id="galleryOverlay" style="position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:99999;padding:15px;overflow:auto;opacity:0;transition:opacity .35s ease">
  <div id="galleryBox" style="max-width:1100px;margin:20px auto;background:#fff;border-radius:20px;padding:20px;transform:translateY(40px) scale(.95);opacity:0;transition:all .4s ease">
   <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px">
    <h2 style="font-size:28px;font-weight:bold">${service.name} Designs</h2>
    <button onclick="closeGalleryModal()" style="background:#e30613;color:#fff;border:none;padding:10px 16px;border-radius:10px">✕ Close</button>
   </div>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px">
 `;

 service.gallery.forEach((img,i)=>{
   html+=`
   <div style="background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 4px 15px rgba(0,0,0,.12);animation:fadeIn .4s ease ${i*0.08}s both">
    <img src="${img}" style="width:100%;height:220px;object-fit:cover">
    <div style="padding:12px">
      <button onclick="orderGalleryDesign('${service.name}','Design ${i+1}')" style="width:100%;background:#25D366;color:#fff;border:none;padding:10px;border-radius:10px;font-weight:bold">
      Order on WhatsApp
      </button>
    </div>
   </div>`;
 });

 html+=`</div></div></div>`;
 document.body.insertAdjacentHTML('beforeend',html);
 setTimeout(()=>{
   const ov=document.getElementById('galleryOverlay');
   const bx=document.getElementById('galleryBox');
   if(ov) ov.style.opacity='1';
   if(bx){bx.style.opacity='1';bx.style.transform='translateY(0) scale(1)';}
 },20);
}

function closeGalleryModal(){
 const g=document.getElementById('galleryOverlay');
 const b=document.getElementById('galleryBox');
 if(!g) return;
 g.style.opacity='0';
 if(b){b.style.opacity='0';b.style.transform='translateY(40px) scale(.95)';}
 setTimeout(()=>g.remove(),350);
}

function orderGalleryDesign(serviceName,designName){
 if(typeof openWaModal==='function'){
   openWaModal(serviceName + ' - ' + designName);
 }
}

function openGalleryPage(serviceKey){
 const service=rates[serviceKey];
 if(!service) return;
 localStorage.setItem('ifaGallery', JSON.stringify({name:service.name,gallery:service.gallery||[]}));
 window.location.href='#gallery-modal';
}


window.addEventListener('load', function() {
  const pendingOrder = localStorage.getItem('ifaPendingOrder');
  if (pendingOrder) {
    localStorage.removeItem('ifaPendingOrder');
    setTimeout(() => {
      if (typeof openWaModal === 'function') {
        openWaModal(pendingOrder);
      }
    }, 1200);
  }
});

window.addEventListener('load',()=>{
 const svc=localStorage.getItem('ifaReopenService');
 if(svc){
   localStorage.removeItem('ifaReopenService');
   setTimeout(()=>{ if(typeof openServiceModal==='function') openServiceModal(svc); },1200);
 }
});
 
// ✅ AI Chat Logic
let aiChatHistory = [];
let aiChatOpen = false;

function openAIChat() {
  aiChatOpen = true;
  const modal = document.getElementById('aiChatModal');
  const content = document.getElementById('aiChatContent');
  modal.classList.remove('pointer-events-none', 'opacity-0');
  content.classList.remove('translate-y-full', 'md:translate-y-10', 'scale-95');
  // Desktop sidebar: keep page scrollable; mobile sheet: lock scroll as before
  document.body.style.overflow = window.innerWidth >= 1024 ? '' : 'hidden';
}

function closeAIChat() {
  aiChatOpen = false;
  const modal = document.getElementById('aiChatModal');
  const content = document.getElementById('aiChatContent');
  content.classList.add('translate-y-full', 'md:translate-y-10', 'scale-95');
  modal.classList.add('opacity-0', 'pointer-events-none');
  document.body.style.overflow = '';
}

function autoGrowAIInput(element) {
  element.style.height = '44px';
  element.style.height = (element.scrollHeight) + 'px';
}

function handleAIInput(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendAIInput();
  }
}

async function sendAIInput() {
  const input = document.getElementById('aiChatInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  autoGrowAIInput(input);
  await sendAIMessage(text);
}

function appendAIMessage(role, text) {
  const container = document.getElementById('aiChatMessages');
  const msgDiv = document.createElement('div');
  msgDiv.className = role === 'user' ? 'flex items-start justify-end gap-2 max-w-[85%] ml-auto' : 'flex items-start gap-2 max-w-[85%]';
  
  if (role === 'user') {
    msgDiv.innerHTML = `
      <div class="bg-red-600 p-3 rounded-2xl rounded-tr-none shadow-sm text-sm text-white break-words">
        ${text.replace(/\n/g, '<br>')}
      </div>
      <div class="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-gray-600 text-xs shadow-sm">👤</div>
    `;
  } else {
    msgDiv.innerHTML = `
      <div class="w-8 h-8 rounded-full bg-white flex-shrink-0 flex items-center justify-center shadow-sm overflow-hidden border border-gray-200 p-0.5"><img src="logo.png" alt="AI" class="w-full h-full object-contain"></div>
      <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-gray-800 border border-gray-100 break-words ai-response-content">
        ${formatAIResponse(text)}
      </div>
    `;
  }
  
  container.appendChild(msgDiv);
  container.scrollTop = container.scrollHeight;
}

function formatAIResponse(text) {
  // Convert basic markdown to HTML safely
  let html = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(/\n/g, '<br>');
  return html;
}

async function sendAIMessage(text) {
  const btn = document.getElementById('aiSendBtn');
  const input = document.getElementById('aiChatInput');
  const emptyState = document.getElementById('aiEmptyState');
  if (emptyState) emptyState.remove();
  
  appendAIMessage('user', text);
  aiChatHistory.push({ role: 'user', content: text });
  
  btn.disabled = true;
  input.disabled = true;
  
  // Show typing indicator
  const container = document.getElementById('aiChatMessages');
  const typingDiv = document.createElement('div');
  typingDiv.id = 'aiTypingIndicator';
  typingDiv.className = 'flex items-start gap-2 max-w-[85%]';
  typingDiv.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-white flex-shrink-0 flex items-center justify-center shadow-sm overflow-hidden border border-gray-200 p-0.5"><img src="logo.png" alt="AI" class="w-full h-full object-contain"></div>
    <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-gray-800 border border-gray-100 flex items-center gap-1">
      <div class="w-2 h-2 bg-red-400 rounded-full animate-bounce" style="animation-delay: 0s"></div>
      <div class="w-2 h-2 bg-red-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
      <div class="w-2 h-2 bg-red-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
    </div>
  `;
  container.appendChild(typingDiv);
  container.scrollTop = container.scrollHeight;

  try {
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: aiChatHistory })
    });
    
    if (!response.ok) throw new Error('Network error');
    
    const data = await response.json();
    document.getElementById('aiTypingIndicator').remove();
    
    if (data.error) {
      appendAIMessage('model', "I'm sorry, I encountered an error. Please try again.");
    } else {
      aiChatHistory.push({ role: 'model', content: data.text });
      appendAIMessage('model', data.text);
    }
    
  } catch (err) {
    document.getElementById('aiTypingIndicator')?.remove();
    appendAIMessage('model', "I'm sorry, I couldn't reach the server right now. Please try again later.");
  } finally {
    btn.disabled = false;
    input.disabled = false;
    input.focus();
    container.scrollTop = container.scrollHeight;
  }
}

