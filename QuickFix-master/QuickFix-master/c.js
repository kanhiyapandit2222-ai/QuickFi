/*
 * QuickFix - Main JavaScript File (c.js)
 * Local Service Provider Website
 * Web Technology Lab - B.Tech Semester 2
 * Author: Aditya
 *
 * This file handles:
 *   - Loading and displaying provider cards
 *   - Search and filter (by service + city)
 *   - Contact popup with provider details
 *   - Toast notifications
 *   - Login state management
 */

// base URL for API calls
// if opened via file:// then server is at localhost:3000
var API_BASE = (window.location.protocol === 'file:')
    ? 'http://localhost:3000/api'
    : window.location.origin + '/api';

// fallback provider data - used when server is not running
var providers = [
    { id: 1, name: 'Rajesh Kumar', service: 'Plumber', rating: 4.8, reviews: 127, phone: '+91 98765 43210', exp: '10 years', city: 'Jaipur' },
    { id: 2, name: 'Amit Sharma', service: 'Carpenter', rating: 4.9, reviews: 98, phone: '+91 98765 43211', exp: '8 years', city: 'Jaipur' },
    { id: 3, name: 'Suresh Patel', service: 'Electrician', rating: 4.7, reviews: 156, phone: '+91 98765 43212', exp: '12 years', city: 'Jaipur' },
    { id: 4, name: 'Vikram Singh', service: 'Painter', rating: 4.6, reviews: 89, phone: '+91 98765 43213', exp: '7 years', city: 'Jaipur' },
    { id: 5, name: 'Deepak Verma', service: 'AC Technician', rating: 4.9, reviews: 142, phone: '+91 98765 43214', exp: '9 years', city: 'Jaipur' },
    { id: 6, name: 'Manish Gupta', service: 'Cleaner', rating: 4.5, reviews: 73, phone: '+91 98765 43215', exp: '5 years', city: 'Jaipur' },
    { id: 7, name: 'Ramesh Yadav', service: 'Gardener', rating: 4.7, reviews: 64, phone: '+91 98765 43216', exp: '6 years', city: 'Jaipur' },
    { id: 8, name: 'Anil Mehta', service: 'Mechanic', rating: 4.8, reviews: 118, phone: '+91 98765 43217', exp: '11 years', city: 'Jaipur' },
    { id: 9, name: 'Rohit Kapoor', service: 'Plumber', rating: 4.7, reviews: 210, phone: '+91 98100 11001', exp: '9 years', city: 'Delhi' },
    { id: 10, name: 'Sandeep Arora', service: 'Electrician', rating: 4.8, reviews: 185, phone: '+91 98100 11002', exp: '14 years', city: 'Delhi' },
    { id: 11, name: 'Pankaj Tiwari', service: 'Carpenter', rating: 4.6, reviews: 140, phone: '+91 98100 11003', exp: '10 years', city: 'Delhi' },
    { id: 12, name: 'Harish Joshi', service: 'AC Technician', rating: 4.9, reviews: 220, phone: '+91 98100 11004', exp: '12 years', city: 'Delhi' },
    { id: 13, name: 'Naresh Singh', service: 'Painter', rating: 4.5, reviews: 95, phone: '+91 98100 11005', exp: '6 years', city: 'Delhi' },
    { id: 14, name: 'Manoj Kumar', service: 'Cleaner', rating: 4.6, reviews: 80, phone: '+91 98100 11006', exp: '8 years', city: 'Delhi' },
    { id: 15, name: 'Ravi Shankar', service: 'Mechanic', rating: 4.7, reviews: 130, phone: '+91 98100 11007', exp: '11 years', city: 'Delhi' },
    { id: 16, name: 'Dinesh Goyal', service: 'Gardener', rating: 4.4, reviews: 55, phone: '+91 98100 11008', exp: '5 years', city: 'Delhi' },
    { id: 17, name: 'Rahul Patil', service: 'Plumber', rating: 4.8, reviews: 300, phone: '+91 98200 22001', exp: '13 years', city: 'Mumbai' },
    { id: 18, name: 'Sanjay Desai', service: 'Electrician', rating: 4.7, reviews: 260, phone: '+91 98200 22002', exp: '10 years', city: 'Mumbai' },
    { id: 19, name: 'Ganesh Mane', service: 'Carpenter', rating: 4.9, reviews: 175, phone: '+91 98200 22003', exp: '15 years', city: 'Mumbai' },
    { id: 20, name: 'Vijay More', service: 'Painter', rating: 4.6, reviews: 120, phone: '+91 98200 22004', exp: '8 years', city: 'Mumbai' },
    { id: 21, name: 'Pritam Shah', service: 'AC Technician', rating: 4.8, reviews: 195, phone: '+91 98200 22005', exp: '11 years', city: 'Mumbai' },
    { id: 22, name: 'Kiran Sawant', service: 'Cleaner', rating: 4.5, reviews: 90, phone: '+91 98200 22006', exp: '7 years', city: 'Mumbai' },
    { id: 23, name: 'Sunil Thakur', service: 'Mechanic', rating: 4.7, reviews: 145, phone: '+91 98200 22007', exp: '9 years', city: 'Mumbai' },
    { id: 24, name: 'Prashant Jadhav', service: 'Gardener', rating: 4.4, reviews: 60, phone: '+91 98200 22008', exp: '4 years', city: 'Mumbai' },
    { id: 25, name: 'Karthik Reddy', service: 'Electrician', rating: 4.9, reviews: 280, phone: '+91 98400 33001', exp: '12 years', city: 'Bangalore' },
    { id: 26, name: 'Manju Gowda', service: 'Plumber', rating: 4.7, reviews: 165, phone: '+91 98400 33002', exp: '8 years', city: 'Bangalore' },
    { id: 27, name: 'Ravi Kumar', service: 'Carpenter', rating: 4.8, reviews: 200, phone: '+91 98400 33003', exp: '10 years', city: 'Bangalore' },
    { id: 28, name: 'Suresh Swamy', service: 'AC Technician', rating: 4.9, reviews: 310, phone: '+91 98400 33004', exp: '14 years', city: 'Bangalore' },
    { id: 29, name: 'Vikram Nair', service: 'Painter', rating: 4.6, reviews: 100, phone: '+91 98400 33005', exp: '6 years', city: 'Bangalore' },
    { id: 30, name: 'Anand Shetty', service: 'Mechanic', rating: 4.8, reviews: 190, phone: '+91 98400 33006', exp: '11 years', city: 'Bangalore' },
    { id: 31, name: 'Ramesh Babu', service: 'Cleaner', rating: 4.5, reviews: 70, phone: '+91 98400 33007', exp: '5 years', city: 'Bangalore' },
    { id: 32, name: 'Gopal Krishna', service: 'Gardener', rating: 4.6, reviews: 85, phone: '+91 98400 33008', exp: '7 years', city: 'Bangalore' },
    { id: 33, name: 'Srinivas Rao', service: 'Electrician', rating: 4.8, reviews: 190, phone: '+91 98500 44001', exp: '11 years', city: 'Hyderabad' },
    { id: 34, name: 'Rajendra Prasad', service: 'Plumber', rating: 4.7, reviews: 145, phone: '+91 98500 44002', exp: '9 years', city: 'Hyderabad' },
    { id: 35, name: 'Venkat Reddy', service: 'AC Technician', rating: 4.9, reviews: 240, phone: '+91 98500 44003', exp: '13 years', city: 'Hyderabad' },
    { id: 36, name: 'Krishna Murthy', service: 'Painter', rating: 4.5, reviews: 88, phone: '+91 98500 44004', exp: '6 years', city: 'Hyderabad' },
    { id: 37, name: 'Balaji Sharma', service: 'Carpenter', rating: 4.7, reviews: 120, phone: '+91 98500 44005', exp: '8 years', city: 'Hyderabad' },
    { id: 38, name: 'Mahesh Kumar', service: 'Mechanic', rating: 4.6, reviews: 160, phone: '+91 98500 44006', exp: '10 years', city: 'Hyderabad' },
    { id: 39, name: 'Murugan Pillai', service: 'Plumber', rating: 4.7, reviews: 200, phone: '+91 98600 55001', exp: '12 years', city: 'Chennai' },
    { id: 40, name: 'Selvam Nathan', service: 'Electrician', rating: 4.8, reviews: 230, phone: '+91 98600 55002', exp: '10 years', city: 'Chennai' },
    { id: 41, name: 'Arun Kumar', service: 'Carpenter', rating: 4.9, reviews: 155, phone: '+91 98600 55003', exp: '14 years', city: 'Chennai' },
    { id: 42, name: 'Suresh Babu', service: 'AC Technician', rating: 4.8, reviews: 195, phone: '+91 98600 55004', exp: '9 years', city: 'Chennai' },
    { id: 43, name: 'Kannan Raj', service: 'Painter', rating: 4.6, reviews: 105, phone: '+91 98600 55005', exp: '7 years', city: 'Chennai' },
    { id: 44, name: 'Velu Swami', service: 'Mechanic', rating: 4.7, reviews: 175, phone: '+91 98600 55006', exp: '11 years', city: 'Chennai' },
    { id: 45, name: 'Subhash Ghosh', service: 'Plumber', rating: 4.6, reviews: 135, phone: '+91 98700 66001', exp: '9 years', city: 'Kolkata' },
    { id: 46, name: 'Amit Banerjee', service: 'Electrician', rating: 4.8, reviews: 175, phone: '+91 98700 66002', exp: '11 years', city: 'Kolkata' },
    { id: 47, name: 'Ratan Das', service: 'Carpenter', rating: 4.7, reviews: 115, phone: '+91 98700 66003', exp: '8 years', city: 'Kolkata' },
    { id: 48, name: 'Pradip Roy', service: 'AC Technician', rating: 4.9, reviews: 210, phone: '+91 98700 66004', exp: '13 years', city: 'Kolkata' },
    { id: 49, name: 'Sujit Mondal', service: 'Painter', rating: 4.5, reviews: 80, phone: '+91 98700 66005', exp: '6 years', city: 'Kolkata' },
    { id: 50, name: 'Biswajit Pal', service: 'Mechanic', rating: 4.7, reviews: 140, phone: '+91 98700 66006', exp: '10 years', city: 'Kolkata' },
    { id: 51, name: 'Sachin Kulkarni', service: 'Plumber', rating: 4.8, reviews: 160, phone: '+91 98800 77001', exp: '10 years', city: 'Pune' },
    { id: 52, name: 'Nitin Joshi', service: 'Electrician', rating: 4.7, reviews: 195, phone: '+91 98800 77002', exp: '12 years', city: 'Pune' },
    { id: 53, name: 'Pramod Bhosale', service: 'Carpenter', rating: 4.9, reviews: 130, phone: '+91 98800 77003', exp: '9 years', city: 'Pune' },
    { id: 54, name: 'Sandesh Deshpande', service: 'AC Technician', rating: 4.8, reviews: 220, phone: '+91 98800 77004', exp: '11 years', city: 'Pune' },
    { id: 55, name: 'Ajay Pawar', service: 'Painter', rating: 4.6, reviews: 95, phone: '+91 98800 77005', exp: '7 years', city: 'Pune' },
    { id: 56, name: 'Vishal Kamble', service: 'Mechanic', rating: 4.7, reviews: 155, phone: '+91 98800 77006', exp: '10 years', city: 'Pune' }
];

// quick lookup map: providerById[id] = provider object
var providerById = {};
for (var i = 0; i < providers.length; i++) {
    providerById[providers[i].id] = providers[i];
}

// remember last selected city and language from localStorage
var currentCity = localStorage.getItem('qf_city') || 'Jaipur';
var currentLang = localStorage.getItem('qf_lang') || 'en';

// all text strings for English and Hindi translations
var text = {
    en: {
        badge: '#1 Service Platform in',
        hero_find: 'Find', hero_trusted: 'Trusted', hero_local: 'Local',
        hero_service: 'Service Providers',
        hero_sub: 'Get help from skilled professionals — plumbers, electricians, carpenters & more — at your doorstep.',
        search_placeholder: 'Search for services (e.g. Plumber, AC...)',
        search_btn: 'Search',
        stat_providers: 'Providers', stat_clients: 'Happy Clients', stat_rating: 'Avg Rating',
        srv_tag: 'What We Offer', srv_our: 'Our', srv_services: 'Services',
        srv_sub: 'Click any service to instantly see available providers',
        prov_tag: 'Our Team', prov_heading: 'Available', prov_highlight: 'Providers',
        prov_sub: 'All verified & background-checked professionals',
        login_btn: 'Login / Sign Up',
        no_provider: 'No providers found. Try a different search.',
        contact_btn: 'Contact', call_btn: '📞 Call Now',
        toast_city: 'Showing providers in', toast_search: 'result(s) found',
        reviews: 'reviews', experience: 'experience',
        location_label: 'Location', phone_label: 'Phone',
        exp_label: 'Experience', rating_label: 'Reviews',
        logout_msg: 'Do you want to logout?',
        footer_text: 'Your trusted platform for local services in',
        feat_1: '100% Verified Professionals', feat_2: 'Transparent Pricing',
        feat_3: '24/7 Availability', feat_4: 'Instant Booking'
    },
    hi: {
        badge: 'का नंबर 1 सेवा मंच',
        hero_find: 'खोजें', hero_trusted: 'विश्वसनीय', hero_local: 'स्थानीय',
        hero_service: 'सेवा प्रदाता',
        hero_sub: 'कुशल पेशेवरों से मदद पाएं — प्लंबर, इलेक्ट्रीशियन, कारपेंटर और बहुत कुछ — आपके दरवाजे पर।',
        search_placeholder: 'सेवा खोजें (जैसे प्लंबर, AC...)',
        search_btn: 'खोजें',
        stat_providers: 'प्रदाता', stat_clients: 'खुश ग्राहक', stat_rating: 'औसत रेटिंग',
        srv_tag: 'हम क्या प्रदान करते हैं', srv_our: 'हमारी', srv_services: 'सेवाएं',
        srv_sub: 'किसी भी सेवा पर क्लिक करें और तुरंत प्रदाता देखें',
        prov_tag: 'हमारी टीम', prov_heading: 'उपलब्ध', prov_highlight: 'प्रदाता',
        prov_sub: 'सभी सत्यापित एवं पृष्ठभूमि-जांचे गए पेशेवर',
        login_btn: 'लॉगिन / साइन अप',
        no_provider: 'कोई प्रदाता नहीं मिला। अलग खोज करें।',
        contact_btn: 'संपर्क करें', call_btn: '📞 अभी कॉल करें',
        toast_city: 'प्रदाता दिखाए जा रहे हैं —', toast_search: 'परिणाम मिले',
        reviews: 'समीक्षाएं', experience: 'अनुभव',
        location_label: 'स्थान', phone_label: 'फोन',
        exp_label: 'अनुभव', rating_label: 'समीक्षाएं',
        logout_msg: 'क्या आप logout करना चाहते हैं?',
        footer_text: 'में स्थानीय सेवाओं का भरोसेमंद मंच',
        feat_1: '100% सत्यापित पेशेवर', feat_2: 'पारदर्शी मूल्य निर्धारण',
        feat_3: '24/7 उपलब्धता', feat_4: 'तुरंत बुकिंग'
    }
};

// shortcut to get current language strings
function str() { return text[currentLang] || text.en; }

function updateBadge() {
    var el = document.querySelector('[data-i18n="badge"]');
    if (!el) return;
    el.textContent = currentLang === 'hi'
        ? currentCity + ' ' + str().badge
        : str().badge + ' ' + currentCity;
}

function updateFooter() {
    var citySpan = document.getElementById('footerCity');
    var tagline = document.getElementById('footerTagline');
    if (citySpan) citySpan.textContent = currentCity;
    if (tagline) {
        tagline.textContent = currentLang === 'hi'
            ? currentCity + ' ' + str().footer_text
            : str().footer_text + ' ' + currentCity;
    }
}

// apply translations to all elements with data-i18n attribute
function applyTranslations(lang) {
    var s = text[lang];
    if (!s) return;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (key === 'badge') return; // badge handled separately in updateBadge()
        if (s[key]) el.textContent = s[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        var key = el.getAttribute('data-i18n-placeholder');
        if (s[key]) el.placeholder = s[key];
    });
    updateBadge();
    updateFooter();
    var langLabel = document.getElementById('selectedLang');
    if (langLabel) langLabel.textContent = lang === 'hi' ? 'HI' : 'EN';
    loadProviders({ city: currentCity });
}

function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('qf_lang', lang);
    applyTranslations(lang);
    closeDrop('langMenu');
    // highlight active item in dropdown
    document.querySelectorAll('#langMenu .drop-item').forEach(function (item) {
        var active = (lang === 'en' && item.textContent.includes('English'))
            || (lang === 'hi' && item.textContent.includes('हिंदी'));
        item.classList.toggle('active-item', active);
    });
    showToast(lang === 'hi' ? '🇮🇳 भाषा बदली — हिंदी' : '🇬🇧 Language changed — English');
}

function setCity(city) {
    currentCity = city;
    localStorage.setItem('qf_city', city);
    var cityLabel = document.getElementById('selectedCity');
    if (cityLabel) cityLabel.textContent = city;
    closeDrop('locationMenu');
    updateBadge();
    updateFooter();
    // highlight selected city in dropdown
    document.querySelectorAll('#locationMenu .drop-item').forEach(function (item) {
        item.classList.toggle('active-item', item.textContent.includes(city));
    });
    showToast('📍 ' + str().toast_city + ' ' + city);
    loadProviders({ city: city });
    var section = document.getElementById('providers');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
}

// dropdown toggle open/close
function toggleDrop(menuId) {
    ['locationMenu', 'langMenu'].forEach(function (id) {
        var parent = document.getElementById(id).parentElement;
        if (id === menuId) parent.classList.toggle('open');
        else parent.classList.remove('open');
    });
}

function closeDrop(menuId) {
    var el = document.getElementById(menuId);
    if (el) el.parentElement.classList.remove('open');
}

// close dropdown when clicking outside
document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-dropdown')) {
        document.querySelectorAll('.nav-dropdown').forEach(function (d) {
            d.classList.remove('open');
        });
    }
});

// filter providers from local data (used when server is offline)
function filterLocal(opts) {
    var result = [];
    var query_str = opts.q ? opts.q.toLowerCase() : '';

    for (var idx = 0; idx < providers.length; idx++) {
        var p = providers[idx];

        // skip if city doesn't match
        if (opts.city && p.city !== opts.city) continue;

        // skip if service doesn't match
        if (opts.service && p.service !== opts.service) continue;

        // check search query against name and service
        if (query_str) {
            var name_lower = p.name.toLowerCase();
            var svc_lower  = p.service.toLowerCase();
            if (!name_lower.includes(query_str) && !svc_lower.includes(query_str)) continue;
        }

        result.push(p);
    }
    return result;
}

// load providers from API, fall back to local data if server is down
function loadProviders(opts) {
    var container = document.getElementById('listProviders');
    if (!container) return;

    // build query string
    var params = [];
    if (opts.city) params.push('city=' + encodeURIComponent(opts.city));
    if (opts.service) params.push('service=' + encodeURIComponent(opts.service));
    if (opts.q) params.push('q=' + encodeURIComponent(opts.q));
    var url = API_BASE + '/providers' + (params.length ? '?' + params.join('&') : '');

    // abort if server takes too long
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 1500) : null;

    fetch(url, ctrl ? { signal: ctrl.signal } : {})
        .then(function (res) {
            if (timer) clearTimeout(timer);
            return res.json();
        })
        .then(function (data) {
            if (!data.success) throw new Error('bad response');
            providerById = {};
            data.providers.forEach(function (p) { providerById[p.id] = p; });
            renderCards(data.providers);
        })
        .catch(function () {
            // server not running — use local data silently
            if (timer) clearTimeout(timer);
            var list = filterLocal(opts);
            providerById = {};
            list.forEach(function (p) { providerById[p.id] = p; });
            renderCards(list);
        });
}

// build HTML cards for each provider and insert into the page
function renderCards(list) {
    var container = document.getElementById('listProviders');
    if (!container) return;

    // show message if no providers found
    if (!list || list.length === 0) {
        container.innerHTML = '<div style="text-align:center;padding:60px;color:var(--text-muted)">'
            + '<div style="font-size:50px;margin-bottom:15px">🔍</div>'
            + '<p style="font-size:18px">' + str().no_provider + '</p></div>';
        return;
    }

    var html = '';
    var total = list.length;

    for (var i = 0; i < total; i++) {
        var p     = list[i];
        var delay = (i * 0.06).toFixed(2);

        // build star rating display
        var filled = Math.floor(p.rating);
        var stars  = '';
        for (var s = 0; s < filled; s++)       stars += '★';
        for (var e = filled; e < 5; e++)       stars += '☆';

        html += '<div class="provider-box" style="animation:fadeInUp 0.4s ease ' + delay + 's both">';
        html += '<div class="avatar">' + p.name.charAt(0) + '</div>';
        html += '<div class="details">';
        html += '<h3>' + p.name + '</h3>';
        html += '<div class="job-title"><i class="fas fa-briefcase" style="font-size:11px"></i> ' + p.service + '</div>';
        html += '<div class="stars">' + stars + ' ' + p.rating
            + ' <span style="color:var(--text-muted)">(' + p.reviews + ' ' + str().reviews + ')</span></div>';
        html += '<div class="info">📍 ' + p.city + ' &nbsp;|&nbsp; 🎓 ' + p.exp + ' ' + str().experience + '</div>';
        html += '</div>';
        html += '<button class="btn-contact" onclick="showContact(' + p.id + ')">' + str().contact_btn + '</button>';
        html += '</div>';
    }

    container.innerHTML = html;
}

// when user clicks a service card, filter and show those providers
function showByService(type) {
    loadProviders({ city: currentCity, service: type });
    var sec = document.getElementById('providers');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    showToast(type + ' — ' + currentCity);
}

// search box handler - works on button click and Enter key
function doSearch() {
    var q = (document.getElementById('txtSearch').value || '').trim();

    if (q) {
        loadProviders({ city: currentCity, q: q });
    } else {
        loadProviders({ city: currentCity });
    }

    var sec = document.getElementById('providers');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    if (q) showToast(q + ' — ' + str().toast_search);
}

// show provider contact details in a popup
function showContact(id) {
    var p = providerById[id];
    if (!p) return;

    var popup = document.getElementById('popupContact');
    var body  = document.getElementById('popupContent');
    var s     = str();

    // build star rating
    var filled = Math.floor(p.rating);
    var stars  = '';
    for (var si = 0; si < filled; si++)  stars += '★';
    for (var ei = filled; ei < 5; ei++) stars += '☆';

    // build popup HTML
    var html = '<div style="text-align:center;margin-bottom:22px">';
    html += '<div class="avatar" style="margin:auto;width:80px;height:80px;font-size:32px;margin-bottom:12px">'
        + p.name.charAt(0) + '</div>';
    html += '<h3 style="color:#134E4A;font-size:22px;margin-bottom:5px">' + p.name + '</h3>';
    html += '<div style="color:var(--primary);font-weight:600;font-size:14px">' + p.service + '</div>';
    html += '<div style="color:var(--accent2);margin-top:8px;font-size:16px">' + stars + ' ' + p.rating + '</div>';
    html += '</div>';

    // provider details
    html += '<div class="info-block">';
    html += '<p><strong>' + s.phone_label + ':</strong>&nbsp; ' + p.phone + '</p>';
    html += '<p><strong>' + s.location_label + ':</strong>&nbsp; ' + p.city + '</p>';
    html += '<p><strong>' + s.exp_label + ':</strong>&nbsp; ' + p.exp + '</p>';
    html += '<p><strong>' + s.rating_label + ':</strong>&nbsp; ' + p.reviews + ' ' + s.reviews + '</p>';
    html += '</div>';

    // call button with tel: link
    var phoneNum = p.phone.replace(/\s/g, '');
    html += '<button class="btn-call" onclick="window.location.href=\'tel:' + phoneNum + '\'">'
        + s.call_btn + '</button>';

    body.innerHTML = html;
    popup.classList.add('show');
}


// alias for backward compatibility
var openPopup = showContact;

function hidePopup() {
    var popup = document.getElementById('popupContact');
    if (popup) popup.classList.remove('show');
}

// close popup when clicking outside the popup box
document.addEventListener('click', function (e) {
    var popup = document.getElementById('popupContact');
    if (popup && popup.classList.contains('show') && e.target === popup) {
        hidePopup();
    }
});

// show a small toast notification at the bottom
// auto-hides after 3 seconds
function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;

    el.textContent = msg;
    el.classList.add('show');

    // clear any existing timer
    clearTimeout(el._timer);

    // hide after 3 seconds
    el._timer = setTimeout(function () {
        el.classList.remove('show');
    }, 3000);
}

// alias
var toast = showToast;

// change header background on scroll
window.addEventListener('scroll', function () {
    var header = document.getElementById('mainHeader');
    if (!header) return;
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// trigger search on Enter key press
var searchInput = document.getElementById('txtSearch');
if (searchInput) {
    searchInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') doSearch();
    });
}

// check if user is already logged in when page loads
(function checkLoginState() {
    var saved = localStorage.getItem('qf_currentUser');
    if (!saved) return;

    try {
        var user = JSON.parse(saved);
        var btn  = document.getElementById('navLoginBtn');

        if (!btn || !user || !user.name) return;

        // show user's first name instead of login button
        btn.innerHTML = '<i class="fas fa-user-check"></i> <span>' + user.name.split(' ')[0] + '</span>';
        btn.href = '#';

        // clicking it shows logout confirmation
        btn.onclick = function (e) {
            e.preventDefault();
            if (confirm(str().logout_msg)) {
                localStorage.removeItem('qf_currentUser');
                localStorage.removeItem('qf_token');
                location.reload();
            }
        };

    } catch (e) {
        // corrupted data in localStorage, just clear it
        localStorage.removeItem('qf_currentUser');
    }
})();

// initialize page on load
(function init() {

    // set city label in navbar
    var cityLabel = document.getElementById('selectedCity');
    if (cityLabel) cityLabel.textContent = currentCity;

    // highlight saved city in location dropdown
    document.querySelectorAll('#locationMenu .drop-item').forEach(function (item) {
        var match = item.textContent.includes(currentCity);
        item.classList.toggle('active-item', match);
    });

    // highlight saved language in language dropdown
    document.querySelectorAll('#langMenu .drop-item').forEach(function (item) {
        var isActive = (currentLang === 'en' && item.textContent.includes('English'))
            || (currentLang === 'hi' && item.textContent.includes('हिंदी'));
        item.classList.toggle('active-item', isActive);
    });

    // apply translations and load providers
    applyTranslations(currentLang);

    // show welcome message if user just logged in
    var justLoggedIn = localStorage.getItem('qf_justLoggedIn');
    if (justLoggedIn === 'true') {
        localStorage.removeItem('qf_justLoggedIn');

        var savedUser = localStorage.getItem('qf_currentUser');
        if (savedUser) {
            try {
                var u       = JSON.parse(savedUser);
                var overlay = document.getElementById('welcomeOverlay');

                if (overlay && u.name) {
                    // fill in user details in the welcome card
                    document.getElementById('welcomeTitle').textContent = 'Welcome, ' + u.name + '! 🎉';
                    document.getElementById('welcomeSub').textContent   = 'You have successfully logged in. We are glad to have you with us. Explore our services and enjoy a smooth experience. – Team QuickFix';
                    document.getElementById('welcomeName').textContent  = u.name;
                    document.getElementById('welcomeEmail').textContent = u.email || '—';

                    // check WhatsApp notification status
                    var phone = (u.phone || '').replace(/[\s\-\(\)]/g, '');
                    if (phone && phone !== 'N/A') {
                        document.getElementById('welcomeWA').textContent = '✅ WhatsApp & SMS notification sent!';
                    } else {
                        document.getElementById('welcomeWA').textContent = 'Add phone number for notifications';
                    }

                    overlay.style.display = 'flex';

                    // auto close after 6 seconds
                    window._welcomeTimer = setTimeout(function () {
                        dismissWelcome();
                    }, 6000);
                }
            } catch (e) {
                // JSON parse error - ignore
            }
        }
    }

})();

// close the welcome overlay with fade animation
function dismissWelcome() {
    var overlay = document.getElementById('welcomeOverlay');
    if (overlay) {
        overlay.style.opacity    = '0';
        overlay.style.transition = 'opacity 0.3s ease';
        setTimeout(function () { overlay.style.display = 'none'; }, 300);
}
    if (window._welcomeTimer) clearTimeout(window._welcomeTimer);
}

// ===== CHATBOT WIDGET LOGIC =====
function toggleChat() {
    var widget = document.getElementById('chatWidget');
    if (widget) {
        widget.classList.toggle('open');
        if (widget.classList.contains('open')) {
            setTimeout(function() {
                document.getElementById('chatInput').focus();
            }, 300);
        }
    }
}

function handleChatKey(e) {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    var input = document.getElementById('chatInput');
    var text = input.value.trim();
    if (!text) return;

    // Add user message
    addChatMessage(text, 'user-msg');
    input.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Determine bot response
    setTimeout(function() {
        removeTypingIndicator();
        var reply = getBotResponse(text);
        addChatMessage(reply, 'bot-msg');
    }, 1000 + Math.random() * 1000); // 1-2 seconds delay for realism
}

function addChatMessage(text, className) {
    var body = document.getElementById('chatBody');
    var div = document.createElement('div');
    div.className = 'chat-msg ' + className;
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
}

function showTypingIndicator() {
    var body = document.getElementById('chatBody');
    var div = document.createElement('div');
    div.className = 'chat-typing';
    div.id = 'chatTyping';
    div.innerHTML = '<span></span><span></span><span></span>';
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
}

function removeTypingIndicator() {
    var el = document.getElementById('chatTyping');
    if (el) el.remove();
}

function getBotResponse(input) {
    var lower = input.toLowerCase();
    
    if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
        return "Hello! How can I help you with QuickFix today?";
    } else if (lower.includes('service') || lower.includes('book') || lower.includes('hire')) {
        return "You can find services by searching in the top bar, or scrolling down to the 'Our Services' section to see available providers.";
    } else if (lower.includes('contact') || lower.includes('call')) {
        return "You can contact any provider directly by clicking the 'Contact' button on their card in the Providers section.";
    } else if (lower.includes('price') || lower.includes('cost') || lower.includes('fee')) {
        return "Pricing varies by provider and service. You can call the provider directly from their profile to get an exact quote.";
    } else if (lower.includes('login') || lower.includes('sign up') || lower.includes('account')) {
        return "You can log in or sign up by clicking the 'Login / Sign Up' button in the top right corner of the navigation bar.";
    } else if (lower.includes('thank')) {
        return "You're welcome! Let me know if you need anything else.";
    } else {
        return "I'm a simple assistant. You can ask me how to find services, contact providers, or log in! For specific queries, try searching above.";
    }
}