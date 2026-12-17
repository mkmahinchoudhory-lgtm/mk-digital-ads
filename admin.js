/* ==========================================================================
   MK DIGITAL ADS — Admin Dashboard Logic
   Developed by Mk Mahin Choudhory
   ========================================================================== */

const DEFAULT_TELEGRAM_CONFIG = {
  botToken: '',
  chatId: ''
};

const DB_KEY = 'mk_digital_ads_db_v1';
const THEME_KEY = 'mk_digital_ads_theme';
const ADMIN_SESSION_KEY = 'mk_digital_ads_admin_session';

let currentOrderFilter = 'All';
let currentOrderSearch = '';

function getDefaultDatabase() {
  return {
    meta: { version: 1, nextOrderNum: 1001, nextTicketNum: 101 },
    homepage: {
      brandName: 'MK Digital Ads',
      developerCredit: 'Developed by Mk Mahin Choudhory',
      heroBadge: 'Meta® & Facebook Advertising Specialist',
      heroTitle: 'Scale Your Brand with High-Converting Facebook Ads',
      heroSubtitle:
        'Transparent Ad Spend, Expert Campaign Setup, and Full-Service Facebook Page & Post Promotion — Built for Measurable ROI.',
      stats: { campaigns: '1,450+', clients: '680+', roas: '4.8x', satisfaction: '99%' },
      contact: {
        phone: '+880 1700-000000',
        whatsapp: '+880 1700-000000',
        email: 'contact@mkdigitalads.com',
        telegram: '@mkdigitalads',
        address: 'Dhaka, Bangladesh'
      },
      whyChooseUs: [
        { id: 'why-1', icon: '🎯', title: 'Laser-Targeted Audience Setup', desc: 'Detailed interest, demographic, and custom lookalike targeting tailored to your exact buyers.' },
        { id: 'why-2', icon: '💎', title: '100% Transparent Ad Spend', desc: 'Your Facebook ad budget and our service charge are always displayed and billed separately.' },
        { id: 'why-3', icon: '⚡', title: 'Fast Campaign Launch', desc: 'Quick setup and real-time order dispatch directly to our Telegram campaign desk.' },
        { id: 'why-4', icon: '📈', title: 'Pixel & Conversion Tracking', desc: 'Accurate Meta Pixel and event setup so every taka of ad spend is measurable.' },
        { id: 'why-5', icon: '🛡️', title: 'Policy-Compliant Creatives', desc: 'Ad account and campaign configurations designed to keep your assets safe and compliant.' },
        { id: 'why-6', icon: '🤝', title: 'Dedicated Client Portal', desc: 'Track order status, review payment history, and message support from your own dashboard.' }
      ],
      faqs: [
        { id: 'faq-1', q: 'Are Ad Spend and Service Charge separate?', a: 'Yes! Your Ad Spend goes directly toward running your Facebook ads, while the Service Charge covers setup, audience research, pixel configuration, and campaign optimization.' },
        { id: 'faq-2', q: 'How do I pay for my campaign order?', a: 'You can pay via bKash, Nagad, Rocket, or Bank Transfer. After sending the payment, submit your Transaction ID (TrxID) in the order checkout modal.' },
        { id: 'faq-3', q: 'How fast does my order reach your team?', a: 'As soon as you click Confirm & Send Order, the complete order document is saved to our dashboard and dispatched instantly to our Telegram order bot.' },
        { id: 'faq-4', q: 'Can I track my order status?', a: 'Yes! Use your Order ID (e.g., MK-1001) in Guest Order Tracking or log in to the Client Portal to view live Pending, Processing, or Completed updates.' },
        { id: 'faq-5', q: 'Do I need to share my Facebook password?', a: 'Never. We guide you to grant safe Page Advertiser / Business Manager access without ever needing your personal login password.' }
      ]
    },
    services: [
      { id: 'srv-1', name: 'Facebook Ad Account Setup', category: 'Facebook Advertising', price: 300, duration: 'One-Time Setup', description: 'Complete Meta Business Manager & Ad Account setup with billing readiness.', features: ['Business Manager Verification Guide', 'Ad Account Creation', 'Billing & Role Configuration'], enabled: true },
      { id: 'srv-2', name: 'Facebook Ads Campaign Setup', category: 'Facebook Advertising', price: 400, duration: 'Per Campaign', description: 'Full Ads Manager campaign architecture with targeted ad sets and placements.', features: ['Objective & Funnel Selection', 'Custom Audience Research', 'A/B Creative Setup'], enabled: true },
      { id: 'srv-3', name: 'Facebook Post Boosting', category: 'Facebook Advertising', price: 250, duration: 'Per Boost', description: 'High-reach post boosting optimized for engagement, messages, and conversions.', features: ['Audience Filtering', 'Location & Age Targeting', 'Budget Pacing'], enabled: true },
      { id: 'srv-4', name: 'Facebook Page Promotion', category: 'Facebook Advertising', price: 350, duration: 'Per Campaign', description: 'Grow real, niche-relevant page followers and increase brand credibility.', features: ['Follower Growth Campaign', 'Interest-Based Targeting', 'Cost-Per-Like Optimization'], enabled: true },
      { id: 'srv-5', name: 'Facebook Engagement Campaign', category: 'Facebook Advertising', price: 350, duration: 'Per Campaign', description: 'Drive quality reactions, comments, shares, and inbox inquiries on key posts.', features: ['Post Engagement Objective', 'Messenger CTA Setup', 'Engagement Filtering'], enabled: true },
      { id: 'srv-6', name: 'Facebook Traffic Campaign', category: 'Facebook Advertising', price: 400, duration: 'Per Campaign', description: 'Send high-intent visitors directly to your e-commerce store or landing page.', features: ['Landing Page View Optimization', 'UTM Tracking Setup', 'Link Click Bidding'], enabled: true },
      { id: 'srv-7', name: 'Facebook Lead Generation', category: 'Facebook Advertising', price: 600, duration: 'Per Campaign', description: 'Capture verified customer phone numbers and emails via Instant Forms.', features: ['Custom Instant Lead Form', 'High-Intent Questions', 'CSV / CRM Ready Leads'], enabled: true },
      { id: 'srv-8', name: 'Facebook Brand Awareness', category: 'Facebook Advertising', price: 350, duration: 'Per Campaign', description: 'Maximize reach and ad recall across your target city or nationwide audience.', features: ['Reach & Frequency Control', 'Multi-Placement Delivery', 'Brand Recall Focus'], enabled: true },
      { id: 'srv-9', name: 'Facebook Pixel Setup', category: 'Facebook Advertising', price: 500, duration: 'One-Time Setup', description: 'Install Meta Pixel & standard conversion events on your website for retargeting.', features: ['PageView & Purchase Events', 'Domain Verification Help', 'Event Testing & QA'], enabled: true },
      { id: 'srv-10', name: 'Facebook Ads Management', category: 'Facebook Advertising', price: 1200, duration: 'Monthly / Ongoing', description: 'End-to-end daily monitoring, bid optimization, scaling, and performance reporting.', features: ['Daily Optimization', 'Retargeting Funnel', 'Weekly ROI Report'], enabled: true },
      { id: 'srv-11', name: 'Single Post Promotion', category: 'Facebook Posting Services', price: 200, duration: '1 Day (Single Post)', description: 'Quick single post promotion to test offers and generate instant reach.', features: ['1 Post Boost Setup', 'Target Audience Selection', 'Performance Summary'], enabled: true },
      { id: 'srv-12', name: '3 Days Post Promotion', category: 'Facebook Posting Services', price: 500, duration: '3 Days', description: 'Focused 3-day campaign management for flash sales and new arrivals.', features: ['3 Days Monitoring', 'Audience Refinement', 'Message/Reach Optimization'], enabled: true },
      { id: 'srv-13', name: '7 Days Post Promotion', category: 'Facebook Posting Services', price: 900, duration: '7 Days', description: 'Weekly promotion management for steady inquiries and e-commerce sales.', features: ['7 Days Active Management', 'Mid-Week Optimization', 'End-of-Week Report'], enabled: true },
      { id: 'srv-14', name: '15 Days Post Promotion', category: 'Facebook Posting Services', price: 1500, duration: '15 Days', description: 'Half-month campaign management with creative rotation and retargeting.', features: ['15 Days Management', 'Multi-Post Promotion', 'Retargeting Setup'], enabled: true },
      { id: 'srv-15', name: '30 Days Post Promotion', category: 'Facebook Posting Services', price: 2500, duration: '30 Days', description: 'Full monthly posting promotion and continuous optimization for growing brands.', features: ['30 Days Full Management', 'Scaling Winning Ads', 'Monthly ROI Analytics'], enabled: true },
      { id: 'srv-16', name: 'Custom Posting Package', category: 'Facebook Posting Services', price: 300, duration: 'Custom Duration', description: 'Flexible custom posting promotion built around your exact schedule and budget.', features: ['Custom Day Range', 'Flexible Ad Spend', 'Priority Consultation'], enabled: true }
    ],
    packages: [
      { id: 'pkg-1', name: 'Single Post Promotion Setup', category: 'Facebook Posting Services', duration: '1 Day (Single Post)', price: 200, recommendedSpend: '৳500+', description: 'Ideal for testing a single product post or announcement quickly.', features: ['Single Post Campaign Setup', 'Targeted Audience Filter', 'Separate Ad Spend Tracking'], popular: false, enabled: true },
      { id: 'pkg-2', name: 'Ad Account Setup', category: 'Facebook Advertising', duration: 'One-Time Setup', price: 300, recommendedSpend: 'Any Budget', description: 'Get a clean, structured Meta Ad Account ready for scalable campaigns.', features: ['Business Manager Setup', 'Ad Account & Currency Config', 'Role & Security Checklist'], popular: false, enabled: true },
      { id: 'pkg-3', name: '3 Days Campaign Management', category: 'Facebook Posting Services', duration: '3 Days', price: 500, recommendedSpend: '৳1,500+', description: 'Great for short-term promos, weekend offers, and event boosts.', features: ['3 Days Monitoring', 'Audience Optimization', 'Daily Spend Control'], popular: false, enabled: true },
      { id: 'pkg-4', name: '7 Days Campaign Management', category: 'Facebook Posting Services', duration: '7 Days', price: 900, recommendedSpend: '৳3,000+', description: 'Our most popular weekly package for consistent sales & inbox leads.', features: ['7 Days Full Management', 'Creative & Bid Tuning', 'Weekly Performance Report'], popular: true, enabled: true },
      { id: 'pkg-5', name: '15 Days Campaign Management', category: 'Facebook Posting Services', duration: '15 Days', price: 1500, recommendedSpend: '৳6,000+', description: 'Sustained growth package with retargeting and audience scaling.', features: ['15 Days Management', 'Retargeting Audience Setup', 'Conversion Tracking Check'], popular: false, enabled: true },
      { id: 'pkg-6', name: '30 Days Campaign Management', category: 'Facebook Advertising', duration: '30 Days', price: 2500, recommendedSpend: '৳12,000+', description: 'Complete monthly growth engine for serious online stores and brands.', features: ['30 Days Dedicated Management', 'Funnel & Lookalike Scaling', 'Detailed Monthly ROI Report'], popular: false, enabled: true }
    ],
    payments: {
      bkash: { id: 'bkash', name: 'bKash', number: '01700-000000', accountType: 'Personal (Send Money)', instructions: 'Send Money to this bKash number and submit your Transaction ID (TrxID).', enabled: true },
      nagad: { id: 'nagad', name: 'Nagad', number: '01800-000000', accountType: 'Personal (Send Money)', instructions: 'Send Money to this Nagad number and submit your Transaction ID (TrxID).', enabled: true },
      rocket: { id: 'rocket', name: 'Rocket', number: '01900-000000-0', accountType: 'Personal', instructions: 'Send Money to this Rocket account and enter your Transaction ID.', enabled: true },
      bank: { id: 'bank', name: 'Bank Transfer', number: 'A/C: 1234567890123 | Dutch-Bangla Bank (Dhaka)', accountType: 'Bank Account', instructions: 'Transfer to this bank account and provide the bank reference / TrxID.', enabled: true }
    },
    reviews: [
      { id: 'rev-1', name: 'Tanvir Ahmed', role: 'Owner, UrbanWear BD', rating: 5, comment: 'Our clothing page messages tripled within the 7-day package. Having Ad Spend and Service Charge separated gave us total clarity.', visible: true, date: '2026-11-18' },
      { id: 'rev-2', name: 'Nusrat Jahan', role: 'Founder, GlowCraft Cosmetics', rating: 5, comment: 'MK Digital Ads set up our Meta Pixel and Lead Gen campaign flawlessly. Super responsive and professional.', visible: true, date: '2026-12-01' },
      { id: 'rev-3', name: 'Rafiqul Islam', role: 'Managing Director, TechMart', rating: 5, comment: 'The 30-day campaign management delivered consistent ROAS without wasting budget. Highly recommended!', visible: true, date: '2026-12-10' }
    ],
    users: [],
    orders: [],
    tickets: [],
    telegram: {
      botToken: DEFAULT_TELEGRAM_CONFIG.botToken,
      chatId: DEFAULT_TELEGRAM_CONFIG.chatId,
      sendOnOrder: true,
      sendOnStatusChange: true,
      sendOnSupport: true,
      logs: []
    },
    adminAuth: { username: 'admin', password: 'mkadmin2026' }
  };
}

function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      const seed = getDefaultDatabase();
      localStorage.setItem(DB_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    const seed = getDefaultDatabase();
    localStorage.setItem(DB_KEY, JSON.stringify(seed));
    return seed;
  }
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function formatBDT(n) {
  return '৳' + (Number(n) || 0).toLocaleString('en-IN');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg, type = 'info') {
  const c = document.getElementById('admin-toast-container');
  if (!c) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

/* ==========================================================================
   Telegram API Helpers
   ========================================================================== */
function getTelegramCreds(db) {
  const tg = db.telegram || {};
  return {
    botToken: (tg.botToken || DEFAULT_TELEGRAM_CONFIG.botToken || '').trim(),
    chatId: (tg.chatId || DEFAULT_TELEGRAM_CONFIG.chatId || '').trim()
  };
}

function buildOrderDocumentText(order) {
  return [
    `MK DIGITAL ADS — COMPLETE ORDER DOCUMENT`,
    `========================================`,
    `Order ID       : ${order.id}`,
    `Order Date     : ${order.orderDate}`,
    `Order Status   : ${order.orderStatus}`,
    `Payment Status : ${order.paymentStatus}`,
    `----------------------------------------`,
    `CUSTOMER INFORMATION`,
    `Name           : ${order.customerName}`,
    `Phone          : ${order.customerPhone}`,
    `Email          : ${order.customerEmail || 'N/A'}`,
    `----------------------------------------`,
    `CAMPAIGN & SERVICE SELECTION`,
    `Category       : ${order.category}`,
    `Service        : ${order.serviceName}`,
    `Package        : ${order.packageName || 'Individual Service'}`,
    `Duration       : ${order.duration}`,
    `FB Page URL    : ${order.fbPageUrl}`,
    `FB Post URL    : ${order.postUrl || 'N/A'}`,
    `----------------------------------------`,
    `PRICING BREAKDOWN`,
    `Ad Spend Budget: ${formatBDT(order.adSpend)}`,
    `Service Charge : ${formatBDT(order.serviceCharge)}`,
    `Total Budget   : ${formatBDT(order.totalAmount)}`,
    `----------------------------------------`,
    `PAYMENT DETAILS`,
    `Payment Method : ${order.paymentMethod}`,
    `Transaction ID : ${order.transactionId}`,
    `----------------------------------------`,
    `INSTRUCTIONS`,
    `${order.instructions || 'None'}`,
    `========================================`,
    `Developed by Mk Mahin Choudhory`
  ].join('\n');
}

function buildTelegramOrderHTML(order, heading = '📦 ORDER DOCUMENT — MK DIGITAL ADS') {
  const e = escapeHtml;
  return [
    `<b>${e(heading)}</b>`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🆔 <b>Order ID:</b> <code>${e(order.id)}</code>`,
    `📅 <b>Date:</b> ${e(order.orderDate)}`,
    `📊 <b>Order Status:</b> ${e(order.orderStatus)}`,
    `💳 <b>Payment Status:</b> ${e(order.paymentStatus)}`,
    ``,
    `<b>👤 Customer</b>`,
    `• Name: ${e(order.customerName)}`,
    `• Phone: ${e(order.customerPhone)}`,
    `• Email: ${e(order.customerEmail || 'N/A')}`,
    ``,
    `<b>🎯 Service &amp; Links</b>`,
    `• Category: ${e(order.category)}`,
    `• Service: ${e(order.serviceName)}`,
    `• Package: ${e(order.packageName || 'Individual Service')}`,
    `• Duration: ${e(order.duration)}`,
    `• FB Page: ${e(order.fbPageUrl)}`,
    `• FB Post: ${e(order.postUrl || 'N/A')}`,
    ``,
    `<b>💰 Pricing Breakdown</b>`,
    `• Actual Ad Spend: ${e(formatBDT(order.adSpend))}`,
    `• Service Charge: ${e(formatBDT(order.serviceCharge))}`,
    `• Total: <b>${e(formatBDT(order.totalAmount))}</b>`,
    ``,
    `<b>🏦 Payment</b>`,
    `• Method: ${e(order.paymentMethod)}`,
    `• TrxID: <code>${e(order.transactionId)}</code>`,
    ``,
    `<b>📝 Instructions:</b> ${e(order.instructions || 'None')}`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `<i>Developed by Mk Mahin Choudhory</i>`
  ].join('\n');
}

async function dispatchTelegram(db, htmlText, meta = {}) {
  const { botToken, chatId } = getTelegramCreds(db);
  if (!botToken || !chatId) {
    return { ok: false, error: 'Bot Token or Chat ID is missing.' };
  }
  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      body: new URLSearchParams({
        chat_id: chatId,
        text: htmlText,
        parse_mode: 'HTML',
        disable_web_page_preview: 'true'
      })
    });
    const data = await res.json();
    db.telegram.logs = [
      {
        id: 'TGL-' + Date.now(),
        timestamp: new Date().toLocaleString(),
        type: meta.type || 'Admin Dispatch',
        orderId: meta.orderId || '—',
        status: data.ok ? 'Sent' : 'Failed',
        detail: data.ok ? 'Delivered successfully' : (data.description || 'API error')
      },
      ...(db.telegram.logs || [])
    ].slice(0, 30);
    saveDB(db);
    return data.ok ? { ok: true } : { ok: false, error: data.description || 'Telegram API error' };
  } catch (err) {
    db.telegram.logs = [
      {
        id: 'TGL-' + Date.now(),
        timestamp: new Date().toLocaleString(),
        type: meta.type || 'Admin Dispatch',
        orderId: meta.orderId || '—',
        status: 'Failed',
        detail: err.message || 'Network error'
      },
      ...(db.telegram.logs || [])
    ].slice(0, 30);
    saveDB(db);
    return { ok: false, error: err.message };
  }
}

/* ==========================================================================
   Theme & Auth
   ========================================================================== */
function applyTheme(t) {
  const val = t === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', val);
  localStorage.setItem(THEME_KEY, val);
}

function initAdminAuth() {
  const loginScreen = document.getElementById('admin-login-screen');
  const appScreen = document.getElementById('admin-app');

  const checkSession = () => {
    const ok = sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    loginScreen.classList.toggle('hidden', ok);
    appScreen.classList.toggle('hidden', !ok);
    if (ok) renderAllAdmin();
  };

  document.getElementById('admin-login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const db = loadDB();
    const u = document.getElementById('adm-username').value.trim();
    const p = document.getElementById('adm-password').value;
    if (u === db.adminAuth.username && p === db.adminAuth.password) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      showToast('Signed in to Admin Dashboard', 'success');
      checkSession();
    } else {
      showToast('Invalid admin username or password', 'error');
    }
  });

  document.getElementById('admin-logout-btn').addEventListener('click', () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    checkSession();
    showToast('Logged out', 'info');
  });

  checkSession();
}

/* ==========================================================================
   Navigation
   ========================================================================== */
function switchSection(sectionName) {
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-section') === sectionName);
  });
  document.querySelectorAll('.admin-section').forEach((sec) => {
    sec.classList.toggle('active', sec.id === 'sec-' + sectionName);
  });
  const activeBtn = document.querySelector(`.nav-item[data-section="${sectionName}"]`);
  document.getElementById('section-title').textContent = activeBtn ? activeBtn.textContent.replace(/\d+$/, '').trim() : 'Dashboard';
  document.getElementById('admin-sidebar').classList.remove('open');
}

function initNavigation() {
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchSection(btn.getAttribute('data-section')));
  });
  document.querySelectorAll('[data-jump-section]').forEach((btn) => {
    btn.addEventListener('click', () => switchSection(btn.getAttribute('data-jump-section')));
  });
  document.getElementById('mobile-sidebar-btn').addEventListener('click', () => {
    document.getElementById('admin-sidebar').classList.toggle('open');
  });
}

/* ==========================================================================
   Render Overview & Orders
   ========================================================================== */
function statusBadge(s) {
  if (s === 'Completed') return '<span class="badge badge-emerald">Completed</span>';
  if (s === 'Processing') return '<span class="badge badge-blue">Processing</span>';
  if (s === 'Rejected') return '<span class="badge badge-danger">Rejected</span>';
  return '<span class="badge badge-amber">Pending</span>';
}

function renderOverview(db) {
  const orders = db.orders || [];
  const pendingCount = orders.filter((o) => o.orderStatus === 'Pending').length;
  const serviceRev = orders
    .filter((o) => o.orderStatus !== 'Rejected')
    .reduce((acc, o) => acc + (Number(o.serviceCharge) || 0), 0);
  const adSpendTotal = orders
    .filter((o) => o.orderStatus !== 'Rejected')
    .reduce((acc, o) => acc + (Number(o.adSpend) || 0), 0);
  const activeServices = (db.services || []).filter((s) => s.enabled !== false).length;

  document.getElementById('nav-pending-count').textContent = pendingCount;

  const { botToken, chatId } = getTelegramCreds(db);
  const tgPill = document.getElementById('topbar-tg-status');
  if (botToken && chatId) {
    tgPill.textContent = 'Telegram: Connected';
    tgPill.className = 'tg-status-pill connected';
  } else {
    tgPill.textContent = 'Telegram: Token/ID Needed';
    tgPill.className = 'tg-status-pill missing';
  }

  document.getElementById('overview-stats').innerHTML = `
    <div class="stat-card glass"><small>Total Orders</small><strong>${orders.length}</strong><small>${pendingCount} Pending approval</small></div>
    <div class="stat-card glass"><small>Service Charge Revenue</small><strong>${formatBDT(serviceRev)}</strong><small>Non-rejected orders</small></div>
    <div class="stat-card glass"><small>Client Ad Spend Managed</small><strong>${formatBDT(adSpendTotal)}</strong><small>Separated from fee</small></div>
    <div class="stat-card glass"><small>Active Services</small><strong>${activeServices}</strong><small>${(db.packages || []).length} Pricing packages</small></div>
    <div class="stat-card glass"><small>Registered Customers</small><strong>${(db.users || []).length}</strong><small>${(db.tickets || []).filter((t) => t.status !== 'Resolved').length} Open tickets</small></div>
  `;

  const recentWrap = document.getElementById('overview-recent-orders');
  if (!orders.length) {
    recentWrap.innerHTML = '<p class="muted-text">No customer orders placed yet. Orders from index.html will appear here automatically.</p>';
    return;
  }

  recentWrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Order ID</th>
          <th>Customer</th>
          <th>Service</th>
          <th>Ad Spend / Fee</th>
          <th>Payment</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${orders
          .slice(0, 6)
          .map(
            (o) => `
          <tr>
            <td><strong>${escapeHtml(o.id)}</strong><br><small class="muted-text">${escapeHtml(o.orderDate)}</small></td>
            <td>${escapeHtml(o.customerName)}<br><small class="muted-text">${escapeHtml(o.customerPhone)}</small></td>
            <td>${escapeHtml(o.serviceName)}<br><small class="muted-text">${escapeHtml(o.packageName)}</small></td>
            <td>Ad: ${formatBDT(o.adSpend)}<br>Fee: <strong>${formatBDT(o.serviceCharge)}</strong></td>
            <td>${escapeHtml(o.paymentMethod)}<br><small class="muted-text">${escapeHtml(o.transactionId)}</small></td>
            <td>${statusBadge(o.orderStatus)}</td>
          </tr>`
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function renderOrdersTable(db) {
  const wrap = document.getElementById('orders-table-wrap');
  const q = currentOrderSearch.toLowerCase();
  const filtered = (db.orders || []).filter((o) => {
    const matchStatus = currentOrderFilter === 'All' || o.orderStatus === currentOrderFilter;
    const matchQuery =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerPhone.toLowerCase().includes(q) ||
      (o.transactionId || '').toLowerCase().includes(q) ||
      o.serviceName.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  if (!filtered.length) {
    wrap.innerHTML = '<p class="muted-text">No matching orders found.</p>';
    return;
  }

  wrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Order &amp; Date</th>
          <th>Customer &amp; Links</th>
          <th>Service &amp; Package</th>
          <th>Budget Split</th>
          <th>Payment</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${filtered
          .map(
            (o) => `
          <tr>
            <td>
              <strong>${escapeHtml(o.id)}</strong><br>
              <small class="muted-text">${escapeHtml(o.orderDate)}</small><br>
              <small class="${o.telegramSent ? 'badge badge-emerald' : 'badge badge-amber'}">${o.telegramSent ? 'TG Sent' : 'TG Pending'}</small>
            </td>
            <td>
              <strong>${escapeHtml(o.customerName)}</strong><br>
              <small>${escapeHtml(o.customerPhone)}</small><br>
              <a href="${escapeHtml(o.fbPageUrl)}" target="_blank" rel="noopener" style="color:var(--primary);font-size:0.78rem;">FB Page ↗</a>
              ${o.postUrl ? ` • <a href="${escapeHtml(o.postUrl)}" target="_blank" rel="noopener" style="color:var(--primary);font-size:0.78rem;">Post ↗</a>` : ''}
            </td>
            <td>
              <strong>${escapeHtml(o.serviceName)}</strong><br>
              <small class="muted-text">${escapeHtml(o.packageName)} (${escapeHtml(o.duration)})</small>
            </td>
            <td>
              Ad Spend: <strong>${formatBDT(o.adSpend)}</strong><br>
              Fee: <strong>${formatBDT(o.serviceCharge)}</strong>
            </td>
            <td>
              <strong>${escapeHtml(o.paymentMethod)}</strong><br>
              <small>Trx: <code>${escapeHtml(o.transactionId)}</code></small><br>
              <small class="muted-text">${escapeHtml(o.paymentStatus)}</small>
            </td>
            <td>${statusBadge(o.orderStatus)}</td>
            <td>
              <div class="action-row">
                <button type="button" class="btn btn-outline btn-sm" data-ord-act="view" data-id="${escapeHtml(o.id)}">View</button>
                <button type="button" class="btn btn-success btn-sm" data-ord-act="approve" data-id="${escapeHtml(o.id)}">Approve</button>
                <button type="button" class="btn btn-primary btn-sm" data-ord-act="complete" data-id="${escapeHtml(o.id)}">Complete</button>
                <button type="button" class="btn btn-amber btn-sm" data-ord-act="verifypay" data-id="${escapeHtml(o.id)}">Verify Pay</button>
                <button type="button" class="btn btn-outline btn-sm" data-ord-act="telegram" data-id="${escapeHtml(o.id)}">Send TG</button>
                <button type="button" class="btn btn-danger btn-sm" data-ord-act="reject" data-id="${escapeHtml(o.id)}">Reject</button>
                <button type="button" class="btn btn-ghost btn-sm" data-ord-act="delete" data-id="${escapeHtml(o.id)}">Delete</button>
              </div>
            </td>
          </tr>`
          )
          .join('')}
      </tbody>
    </table>
  `;

  wrap.querySelectorAll('[data-ord-act]').forEach((btn) => {
    btn.addEventListener('click', () => handleOrderAction(btn.getAttribute('data-ord-act'), btn.getAttribute('data-id')));
  });
}

async function handleOrderAction(action, orderId) {
  const db = loadDB();
  const idx = (db.orders || []).findIndex((o) => o.id === orderId);
  if (idx === -1) return;
  const order = db.orders[idx];

  if (action === 'view') {
    openOrderDocumentModal(order);
    return;
  }
  if (action === 'delete') {
    if (!confirm(`Delete order ${order.id}?`)) return;
    db.orders.splice(idx, 1);
    saveDB(db);
    renderAllAdmin();
    showToast(`Order ${orderId} deleted`, 'info');
    return;
  }
  if (action === 'telegram') {
    const res = await dispatchTelegram(db, buildTelegramOrderHTML(order, '✈️ ADMIN ORDER DISPATCH — MK DIGITAL ADS'), {
      type: 'Manual Send',
      orderId: order.id
    });
    if (res.ok) {
      order.telegramSent = true;
      order.telegramSentAt = new Date().toLocaleString();
      order.telegramError = null;
      saveDB(db);
      renderAllAdmin();
      showToast(`Order ${order.id} sent to Telegram!`, 'success');
    } else {
      showToast(`Telegram failed: ${res.error}`, 'error');
    }
    return;
  }

  let statusChanged = false;
  if (action === 'approve') {
    order.orderStatus = 'Processing';
    statusChanged = true;
  } else if (action === 'complete') {
    order.orderStatus = 'Completed';
    order.paymentStatus = 'Verified / Paid';
    statusChanged = true;
  } else if (action === 'reject') {
    order.orderStatus = 'Rejected';
    statusChanged = true;
  } else if (action === 'verifypay') {
    order.paymentStatus = 'Verified / Paid';
  }

  saveDB(db);
  renderAllAdmin();
  showToast(`Order ${order.id} updated (${order.orderStatus} • ${order.paymentStatus})`, 'success');

  if (statusChanged && db.telegram?.sendOnStatusChange) {
    await dispatchTelegram(
      db,
      buildTelegramOrderHTML(order, `🔔 ORDER STATUS UPDATED: ${order.orderStatus.toUpperCase()}`),
      { type: `Status: ${order.orderStatus}`, orderId: order.id }
    );
    renderTelegramLogs(loadDB());
  }
}

function openOrderDocumentModal(order) {
  document.getElementById('adm-order-modal-title').textContent = `Order ${order.id} — Full Document`;
  document.getElementById('adm-order-modal-sub').textContent = `${order.customerName} (${order.customerPhone}) • ${order.orderStatus}`;
  const docText = buildOrderDocumentText(order);
  document.getElementById('adm-order-doc').textContent = docText;

  const actionsWrap = document.getElementById('adm-order-modal-actions');
  actionsWrap.innerHTML = `
    <button type="button" class="btn btn-outline btn-sm" id="modal-copy-doc">Copy Document</button>
    <button type="button" class="btn btn-primary btn-sm" id="modal-send-tg">Send to Telegram</button>
  `;
  document.getElementById('modal-copy-doc').addEventListener('click', () => {
    navigator.clipboard?.writeText(docText);
    showToast('Order document copied!', 'success');
  });
  document.getElementById('modal-send-tg').addEventListener('click', () => handleOrderAction('telegram', order.id));
  document.getElementById('adm-order-modal').classList.add('open');
}

/* ==========================================================================
   Services CRUD
   ========================================================================== */
function renderServicesAdmin(db) {
  const list = db.services || [];
  document.getElementById('services-count-badge').textContent = list.length;
  const wrap = document.getElementById('admin-services-list');

  wrap.innerHTML = list
    .map(
      (s) => `
    <div class="item-box">
      <div class="item-box-head">
        <div>
          <strong>${escapeHtml(s.name)}</strong>
          <div class="muted-text">${escapeHtml(s.category)} • ${escapeHtml(s.duration)} • <strong>${formatBDT(s.price)}</strong></div>
        </div>
        <span class="badge ${s.enabled !== false ? 'badge-emerald' : 'badge-danger'}">${s.enabled !== false ? 'Active' : 'Disabled'}</span>
      </div>
      <p class="muted-text" style="margin:4px 0 10px;">${escapeHtml(s.description)}</p>
      <div class="action-row">
        <button type="button" class="btn btn-outline btn-sm" data-srv-act="edit" data-id="${escapeHtml(s.id)}">Edit</button>
        <button type="button" class="btn btn-amber btn-sm" data-srv-act="toggle" data-id="${escapeHtml(s.id)}">${s.enabled !== false ? 'Disable' : 'Enable'}</button>
        <button type="button" class="btn btn-danger btn-sm" data-srv-act="delete" data-id="${escapeHtml(s.id)}">Delete</button>
      </div>
    </div>`
    )
    .join('');

  wrap.querySelectorAll('[data-srv-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.getAttribute('data-srv-act');
      const id = btn.getAttribute('data-id');
      const d = loadDB();
      const idx = d.services.findIndex((x) => x.id === id);
      if (idx === -1) return;
      if (act === 'toggle') {
        d.services[idx].enabled = d.services[idx].enabled === false;
        saveDB(d);
        renderAllAdmin();
      } else if (act === 'delete') {
        if (!confirm(`Delete "${d.services[idx].name}"?`)) return;
        d.services.splice(idx, 1);
        saveDB(d);
        renderAllAdmin();
      } else if (act === 'edit') {
        const s = d.services[idx];
        document.getElementById('srv-edit-id').value = s.id;
        document.getElementById('srv-name').value = s.name;
        document.getElementById('srv-category').value = s.category;
        document.getElementById('srv-price').value = s.price;
        document.getElementById('srv-duration').value = s.duration;
        document.getElementById('srv-desc').value = s.description;
        document.getElementById('srv-features').value = (s.features || []).join(', ');
        document.getElementById('srv-enabled').checked = s.enabled !== false;
        document.getElementById('service-form-title').textContent = 'Edit Service';
        document.getElementById('srv-save-btn').textContent = 'Update Service';
        document.getElementById('srv-cancel-edit').classList.remove('hidden');
      }
    });
  });
}

function initServiceForm() {
  const resetForm = () => {
    document.getElementById('admin-service-form').reset();
    document.getElementById('srv-edit-id').value = '';
    document.getElementById('srv-enabled').checked = true;
    document.getElementById('service-form-title').textContent = 'Add New Service';
    document.getElementById('srv-save-btn').textContent = 'Add Service';
    document.getElementById('srv-cancel-edit').classList.add('hidden');
  };

  document.getElementById('srv-cancel-edit').addEventListener('click', resetForm);

  document.getElementById('admin-service-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const db = loadDB();
    const editId = document.getElementById('srv-edit-id').value;
    const payload = {
      id: editId || 'srv-' + Date.now(),
      name: document.getElementById('srv-name').value.trim(),
      category: document.getElementById('srv-category').value.trim(),
      price: Number(document.getElementById('srv-price').value) || 0,
      duration: document.getElementById('srv-duration').value.trim(),
      description: document.getElementById('srv-desc').value.trim(),
      features: document
        .getElementById('srv-features')
        .value.split(',')
        .map((x) => x.trim())
        .filter(Boolean),
      enabled: document.getElementById('srv-enabled').checked
    };

    if (editId) {
      const idx = db.services.findIndex((s) => s.id === editId);
      if (idx !== -1) db.services[idx] = payload;
      showToast('Service updated!', 'success');
    } else {
      db.services.push(payload);
      showToast('New service added!', 'success');
    }

    saveDB(db);
    resetForm();
    renderAllAdmin();
  });
}

/* ==========================================================================
   Packages CRUD
   ========================================================================== */
function renderPackagesAdmin(db) {
  const list = db.packages || [];
  document.getElementById('packages-count-badge').textContent = list.length;
  const wrap = document.getElementById('admin-packages-list');

  wrap.innerHTML = list
    .map(
      (p) => `
    <div class="item-box">
      <div class="item-box-head">
        <div>
          <strong>${escapeHtml(p.name)}</strong> ${p.popular ? '<span class="badge badge-blue">Popular</span>' : ''}
          <div class="muted-text">${escapeHtml(p.duration)} • Service Fee: <strong>${formatBDT(p.price)}</strong> • Rec. Spend: ${escapeHtml(p.recommendedSpend || 'Custom')}</div>
        </div>
        <span class="badge ${p.enabled !== false ? 'badge-emerald' : 'badge-danger'}">${p.enabled !== false ? 'Active' : 'Disabled'}</span>
      </div>
      <p class="muted-text" style="margin:4px 0 10px;">${escapeHtml(p.description)}</p>
      <div class="action-row">
        <button type="button" class="btn btn-outline btn-sm" data-pkg-act="edit" data-id="${escapeHtml(p.id)}">Edit Price / Details</button>
        <button type="button" class="btn btn-amber btn-sm" data-pkg-act="toggle" data-id="${escapeHtml(p.id)}">${p.enabled !== false ? 'Disable' : 'Enable'}</button>
        <button type="button" class="btn btn-danger btn-sm" data-pkg-act="delete" data-id="${escapeHtml(p.id)}">Delete</button>
      </div>
    </div>`
    )
    .join('');

  wrap.querySelectorAll('[data-pkg-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.getAttribute('data-pkg-act');
      const id = btn.getAttribute('data-id');
      const d = loadDB();
      const idx = d.packages.findIndex((x) => x.id === id);
      if (idx === -1) return;
      if (act === 'toggle') {
        d.packages[idx].enabled = d.packages[idx].enabled === false;
        saveDB(d);
        renderAllAdmin();
      } else if (act === 'delete') {
        if (!confirm(`Delete package "${d.packages[idx].name}"?`)) return;
        d.packages.splice(idx, 1);
        saveDB(d);
        renderAllAdmin();
      } else if (act === 'edit') {
        const p = d.packages[idx];
        document.getElementById('pkg-edit-id').value = p.id;
        document.getElementById('pkg-name').value = p.name;
        document.getElementById('pkg-category').value = p.category;
        document.getElementById('pkg-duration').value = p.duration;
        document.getElementById('pkg-price').value = p.price;
        document.getElementById('pkg-spend').value = p.recommendedSpend || '';
        document.getElementById('pkg-desc').value = p.description;
        document.getElementById('pkg-features').value = (p.features || []).join(', ');
        document.getElementById('pkg-popular').checked = !!p.popular;
        document.getElementById('pkg-enabled').checked = p.enabled !== false;
        document.getElementById('pkg-form-title').textContent = 'Edit Package';
        document.getElementById('pkg-save-btn').textContent = 'Update Package';
        document.getElementById('pkg-cancel-edit').classList.remove('hidden');
      }
    });
  });
}

function initPackageForm() {
  const resetForm = () => {
    document.getElementById('admin-package-form').reset();
    document.getElementById('pkg-edit-id').value = '';
    document.getElementById('pkg-enabled').checked = true;
    document.getElementById('pkg-form-title').textContent = 'Add New Package';
    document.getElementById('pkg-save-btn').textContent = 'Add Package';
    document.getElementById('pkg-cancel-edit').classList.add('hidden');
  };

  document.getElementById('pkg-cancel-edit').addEventListener('click', resetForm);

  document.getElementById('admin-package-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const db = loadDB();
    const editId = document.getElementById('pkg-edit-id').value;
    const payload = {
      id: editId || 'pkg-' + Date.now(),
      name: document.getElementById('pkg-name').value.trim(),
      category: document.getElementById('pkg-category').value.trim(),
      duration: document.getElementById('pkg-duration').value.trim(),
      price: Number(document.getElementById('pkg-price').value) || 0,
      recommendedSpend: document.getElementById('pkg-spend').value.trim() || 'Custom',
      description: document.getElementById('pkg-desc').value.trim(),
      features: document
        .getElementById('pkg-features')
        .value.split(',')
        .map((x) => x.trim())
        .filter(Boolean),
      popular: document.getElementById('pkg-popular').checked,
      enabled: document.getElementById('pkg-enabled').checked
    };

    if (editId) {
      const idx = db.packages.findIndex((p) => p.id === editId);
      if (idx !== -1) db.packages[idx] = payload;
      showToast('Package updated!', 'success');
    } else {
      db.packages.push(payload);
      showToast('New package added!', 'success');
    }

    saveDB(db);
    resetForm();
    renderAllAdmin();
  });
}

/* ==========================================================================
   Customers & Support Tickets
   ========================================================================== */
function renderCustomersAndTickets(db) {
  const users = db.users || [];
  const orders = db.orders || [];

  // Combine registered users + unique guest order customers
  const map = new Map();
  users.forEach((u) => {
    map.set(u.phone, { name: u.name, phone: u.phone, email: u.email, type: 'Registered', orders: 0, spent: 0 });
  });
  orders.forEach((o) => {
    const existing = map.get(o.customerPhone) || {
      name: o.customerName,
      phone: o.customerPhone,
      email: o.customerEmail || '—',
      type: 'Guest Order',
      orders: 0,
      spent: 0
    };
    existing.orders += 1;
    existing.spent += Number(o.totalAmount) || 0;
    map.set(o.customerPhone, existing);
  });

  const customers = Array.from(map.values());
  document.getElementById('customers-count-badge').textContent = customers.length;
  document.getElementById('admin-customers-list').innerHTML = customers.length
    ? customers
        .map(
          (c) => `
      <div class="item-box">
        <div class="item-box-head">
          <strong>${escapeHtml(c.name)}</strong>
          <span class="badge badge-blue">${escapeHtml(c.type)}</span>
        </div>
        <div class="muted-text">Phone: ${escapeHtml(c.phone)} • Email: ${escapeHtml(c.email)}</div>
        <div class="muted-text">Orders: <strong>${c.orders}</strong> • Total Volume: <strong>${formatBDT(c.spent)}</strong></div>
      </div>`
        )
        .join('')
    : '<p class="muted-text">No customers yet.</p>';

  // Tickets
  const tickets = db.tickets || [];
  document.getElementById('tickets-count-badge').textContent = tickets.length;
  const ticketsWrap = document.getElementById('admin-tickets-list');
  ticketsWrap.innerHTML = tickets.length
    ? tickets
        .map(
          (t) => `
      <div class="item-box">
        <div class="item-box-head">
          <div>
            <strong>${escapeHtml(t.id)} — ${escapeHtml(t.subject)}</strong>
            <div class="muted-text">${escapeHtml(t.customerName)} (${escapeHtml(t.customerPhone)}) • Ref: ${escapeHtml(t.orderId)}</div>
          </div>
          <span class="badge ${t.status === 'Resolved' ? 'badge-emerald' : 'badge-amber'}">${escapeHtml(t.status)}</span>
        </div>
        <p style="margin:6px 0;font-size:0.86rem;">${escapeHtml(t.message)}</p>
        <div class="form-grid-2" style="margin-top:8px;">
          <input type="text" id="tck-reply-${escapeHtml(t.id)}" value="${escapeHtml(t.adminReply || '')}" placeholder="Write reply to customer..." class="search-input" style="max-width:none;" />
          <div class="action-row">
            <button type="button" class="btn btn-primary btn-sm" data-tck-reply="${escapeHtml(t.id)}">Save Reply</button>
            <button type="button" class="btn btn-success btn-sm" data-tck-resolve="${escapeHtml(t.id)}">Resolve</button>
          </div>
        </div>
      </div>`
        )
        .join('')
    : '<p class="muted-text">No support tickets or inquiries yet.</p>';

  ticketsWrap.querySelectorAll('[data-tck-reply]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tck-reply');
      const d = loadDB();
      const t = d.tickets.find((x) => x.id === id);
      if (!t) return;
      t.adminReply = document.getElementById('tck-reply-' + id).value.trim();
      t.status = 'In Progress';
      saveDB(d);
      renderCustomersAndTickets(d);
      showToast('Reply saved to customer portal!', 'success');
    });
  });

  ticketsWrap.querySelectorAll('[data-tck-resolve]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tck-resolve');
      const d = loadDB();
      const t = d.tickets.find((x) => x.id === id);
      if (!t) return;
      const replyVal = document.getElementById('tck-reply-' + id).value.trim();
      if (replyVal) t.adminReply = replyVal;
      t.status = 'Resolved';
      saveDB(d);
      renderCustomersAndTickets(d);
      showToast('Ticket marked as Resolved', 'success');
    });
  });
}

/* ==========================================================================
   Payment Methods Admin
   ========================================================================== */
function renderPaymentsAdmin(db) {
  const grid = document.getElementById('admin-payments-grid');
  const methods = Object.values(db.payments || {});

  grid.innerHTML = methods
    .map(
      (m) => `
    <form class="item-box payment-editor-form" data-pay-key="${escapeHtml(m.id)}">
      <div class="item-box-head">
        <strong>${escapeHtml(m.name)}</strong>
        <label class="checkbox-row">
          <input type="checkbox" class="pay-enabled" ${m.enabled !== false ? 'checked' : ''} />
          <span>Enabled</span>
        </label>
      </div>
      <div class="form-group">
        <label>Account Number / Bank Details</label>
        <input type="text" class="pay-number" value="${escapeHtml(m.number)}" required />
      </div>
      <div class="form-group">
        <label>Account Type</label>
        <input type="text" class="pay-type" value="${escapeHtml(m.accountType || '')}" />
      </div>
      <div class="form-group">
        <label>Instructions</label>
        <textarea rows="2" class="pay-inst">${escapeHtml(m.instructions || '')}</textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-sm btn-block">Save ${escapeHtml(m.name)}</button>
    </form>`
    )
    .join('');

  grid.querySelectorAll('.payment-editor-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const key = form.getAttribute('data-pay-key');
      const d = loadDB();
      d.payments[key].number = form.querySelector('.pay-number').value.trim();
      d.payments[key].accountType = form.querySelector('.pay-type').value.trim();
      d.payments[key].instructions = form.querySelector('.pay-inst').value.trim();
      d.payments[key].enabled = form.querySelector('.pay-enabled').checked;
      saveDB(d);
      showToast(`${d.payments[key].name} payment settings saved!`, 'success');
    });
  });
}

/* ==========================================================================
   Homepage & Reviews Admin
   ========================================================================== */
function renderHomepageAndReviewsAdmin(db) {
  const h = db.homepage;
  document.getElementById('hp-brand').value = h.brandName;
  document.getElementById('hp-badge').value = h.heroBadge;
  document.getElementById('hp-title').value = h.heroTitle;
  document.getElementById('hp-subtitle').value = h.heroSubtitle;
  document.getElementById('hp-stat-campaigns').value = h.stats.campaigns;
  document.getElementById('hp-stat-clients').value = h.stats.clients;
  document.getElementById('hp-stat-roas').value = h.stats.roas;
  document.getElementById('hp-stat-sat').value = h.stats.satisfaction;
  document.getElementById('hp-phone').value = h.contact.phone;
  document.getElementById('hp-whatsapp').value = h.contact.whatsapp;
  document.getElementById('hp-email').value = h.contact.email;
  document.getElementById('hp-telegram').value = h.contact.telegram;
  document.getElementById('hp-address').value = h.contact.address;

  const revList = document.getElementById('admin-reviews-list');
  revList.innerHTML = (db.reviews || [])
    .map(
      (r) => `
    <div class="item-box">
      <div class="item-box-head">
        <div>
          <strong>${escapeHtml(r.name)}</strong> <small class="muted-text">(${escapeHtml(r.role)})</small>
          <div>${'★'.repeat(Number(r.rating) || 5)}</div>
        </div>
        <span class="badge ${r.visible !== false ? 'badge-emerald' : 'badge-danger'}">${r.visible !== false ? 'Visible' : 'Hidden'}</span>
      </div>
      <p class="muted-text" style="margin:6px 0;">${escapeHtml(r.comment)}</p>
      <div class="action-row">
        <button type="button" class="btn btn-outline btn-sm" data-rev-act="edit" data-id="${escapeHtml(r.id)}">Edit</button>
        <button type="button" class="btn btn-amber btn-sm" data-rev-act="toggle" data-id="${escapeHtml(r.id)}">${r.visible !== false ? 'Hide' : 'Show'}</button>
        <button type="button" class="btn btn-danger btn-sm" data-rev-act="delete" data-id="${escapeHtml(r.id)}">Delete</button>
      </div>
    </div>`
    )
    .join('');

  revList.querySelectorAll('[data-rev-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.getAttribute('data-rev-act');
      const id = btn.getAttribute('data-id');
      const d = loadDB();
      const idx = d.reviews.findIndex((x) => x.id === id);
      if (idx === -1) return;
      if (act === 'toggle') {
        d.reviews[idx].visible = d.reviews[idx].visible === false;
        saveDB(d);
        renderHomepageAndReviewsAdmin(d);
      } else if (act === 'delete') {
        d.reviews.splice(idx, 1);
        saveDB(d);
        renderHomepageAndReviewsAdmin(d);
      } else if (act === 'edit') {
        const r = d.reviews[idx];
        document.getElementById('rev-edit-id').value = r.id;
        document.getElementById('rev-name').value = r.name;
        document.getElementById('rev-role').value = r.role;
        document.getElementById('rev-rating').value = r.rating;
        document.getElementById('rev-comment').value = r.comment;
        document.getElementById('rev-visible').checked = r.visible !== false;
        document.getElementById('rev-save-btn').textContent = 'Update Review';
        document.getElementById('rev-cancel-edit').classList.remove('hidden');
      }
    });
  });
}

function initHomepageAndReviewForms() {
  document.getElementById('admin-homepage-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const db = loadDB();
    db.homepage.brandName = document.getElementById('hp-brand').value.trim();
    db.homepage.heroBadge = document.getElementById('hp-badge').value.trim();
    db.homepage.heroTitle = document.getElementById('hp-title').value.trim();
    db.homepage.heroSubtitle = document.getElementById('hp-subtitle').value.trim();
    db.homepage.stats.campaigns = document.getElementById('hp-stat-campaigns').value.trim();
    db.homepage.stats.clients = document.getElementById('hp-stat-clients').value.trim();
    db.homepage.stats.roas = document.getElementById('hp-stat-roas').value.trim();
    db.homepage.stats.satisfaction = document.getElementById('hp-stat-sat').value.trim();
    db.homepage.contact.phone = document.getElementById('hp-phone').value.trim();
    db.homepage.contact.whatsapp = document.getElementById('hp-whatsapp').value.trim();
    db.homepage.contact.email = document.getElementById('hp-email').value.trim();
    db.homepage.contact.telegram = document.getElementById('hp-telegram').value.trim();
    db.homepage.contact.address = document.getElementById('hp-address').value.trim();
    saveDB(db);
    showToast('Homepage & contact info updated!', 'success');
  });

  const resetRev = () => {
    document.getElementById('admin-review-form').reset();
    document.getElementById('rev-edit-id').value = '';
    document.getElementById('rev-visible').checked = true;
    document.getElementById('rev-save-btn').textContent = 'Add Review';
    document.getElementById('rev-cancel-edit').classList.add('hidden');
  };
  document.getElementById('rev-cancel-edit').addEventListener('click', resetRev);

  document.getElementById('admin-review-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const db = loadDB();
    const editId = document.getElementById('rev-edit-id').value;
    const item = {
      id: editId || 'rev-' + Date.now(),
      name: document.getElementById('rev-name').value.trim(),
      role: document.getElementById('rev-role').value.trim(),
      rating: Number(document.getElementById('rev-rating').value) || 5,
      comment: document.getElementById('rev-comment').value.trim(),
      visible: document.getElementById('rev-visible').checked,
      date: new Date().toISOString().slice(0, 10)
    };
    if (editId) {
      const idx = db.reviews.findIndex((r) => r.id === editId);
      if (idx !== -1) db.reviews[idx] = item;
    } else {
      db.reviews.unshift(item);
    }
    saveDB(db);
    resetRev();
    renderHomepageAndReviewsAdmin(db);
    showToast('Customer review saved!', 'success');
  });
}

/* ==========================================================================
   Telegram Settings & Security
   ========================================================================== */
function renderTelegramSettings(db) {
  const tg = db.telegram || {};
  document.getElementById('tg-bot-token').value = tg.botToken || DEFAULT_TELEGRAM_CONFIG.botToken || '';
  document.getElementById('tg-chat-id').value = tg.chatId || DEFAULT_TELEGRAM_CONFIG.chatId || '';
  document.getElementById('tg-on-order').checked = tg.sendOnOrder !== false;
  document.getElementById('tg-on-status').checked = tg.sendOnStatusChange !== false;
  document.getElementById('tg-on-support').checked = tg.sendOnSupport !== false;
  renderTelegramLogs(db);
}

function renderTelegramLogs(db) {
  const logs = db.telegram?.logs || [];
  const wrap = document.getElementById('tg-logs-list');
  wrap.innerHTML = logs.length
    ? logs
        .map(
          (l) => `
      <div class="item-box">
        <div class="item-box-head">
          <strong>${escapeHtml(l.type)} (${escapeHtml(l.orderId)})</strong>
          <span class="badge ${l.status === 'Sent' ? 'badge-emerald' : 'badge-danger'}">${escapeHtml(l.status)}</span>
        </div>
        <div class="muted-text">${escapeHtml(l.timestamp)} • ${escapeHtml(l.detail)}</div>
      </div>`
        )
        .join('')
    : '<p class="muted-text">No Telegram dispatch logs yet.</p>';
}

function initTelegramAndSecurityForms() {
  document.getElementById('admin-telegram-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const db = loadDB();
    db.telegram.botToken = document.getElementById('tg-bot-token').value.trim();
    db.telegram.chatId = document.getElementById('tg-chat-id').value.trim();
    db.telegram.sendOnOrder = document.getElementById('tg-on-order').checked;
    db.telegram.sendOnStatusChange = document.getElementById('tg-on-status').checked;
    db.telegram.sendOnSupport = document.getElementById('tg-on-support').checked;
    saveDB(db);
    renderOverview(db);
    showToast('Telegram Bot Token & Chat ID saved!', 'success');
  });

  document.getElementById('tg-test-btn').addEventListener('click', async () => {
    const db = loadDB();
    db.telegram.botToken = document.getElementById('tg-bot-token').value.trim();
    db.telegram.chatId = document.getElementById('tg-chat-id').value.trim();
    saveDB(db);
    renderOverview(db);

    const res = await dispatchTelegram(
      db,
      `<b>✅ MK DIGITAL ADS — TELEGRAM TEST CONNECTED!</b>\nYour website order system is successfully connected to this Telegram chat.\n\n<i>Developed by Mk Mahin Choudhory</i>`,
      { type: 'Test Connection', orderId: 'TEST' }
    );
    renderTelegramLogs(loadDB());
    if (res.ok) {
      showToast('Test message delivered to your Telegram!', 'success');
    } else {
      showToast(`Telegram Test Failed: ${res.error}`, 'error');
    }
  });

  document.getElementById('clear-tg-logs-btn').addEventListener('click', () => {
    const db = loadDB();
    db.telegram.logs = [];
    saveDB(db);
    renderTelegramLogs(db);
  });

  // Security Credentials
  document.getElementById('admin-credentials-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const db = loadDB();
    db.adminAuth.username = document.getElementById('sec-username').value.trim();
    db.adminAuth.password = document.getElementById('sec-password').value;
    saveDB(db);
    showToast('Admin credentials updated!', 'success');
  });

  // Export JSON
  document.getElementById('export-db-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(loadDB(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `mk-digital-ads-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // Import JSON
  document.getElementById('import-db-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed.services || !parsed.packages) throw new Error('Invalid backup format');
        saveDB(parsed);
        renderAllAdmin();
        showToast('Backup restored successfully!', 'success');
      } catch (err) {
        showToast('Failed to import backup: ' + err.message, 'error');
      }
    };
    reader.readAsText(file);
  });

  // Reset Demo Data
  document.getElementById('reset-db-btn').addEventListener('click', () => {
    if (!confirm('Reset all services, packages, orders, and settings back to defaults?')) return;
    const fresh = getDefaultDatabase();
    saveDB(fresh);
    renderAllAdmin();
    showToast('Demo database reset!', 'info');
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
function renderAllAdmin() {
  const db = loadDB();
  renderOverview(db);
  renderOrdersTable(db);
  renderServicesAdmin(db);
  renderPackagesAdmin(db);
  renderCustomersAndTickets(db);
  renderPaymentsAdmin(db);
  renderHomepageAndReviewsAdmin(db);
  renderTelegramSettings(db);
  document.getElementById('sec-username').value = db.adminAuth?.username || 'admin';
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(localStorage.getItem(THEME_KEY) || 'dark');
  document.getElementById('admin-theme-toggle').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  initNavigation();
  initServiceForm();
  initPackageForm();
  initHomepageAndReviewForms();
  initTelegramAndSecurityForms();

  // Order filters & search
  document.querySelectorAll('[data-order-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentOrderFilter = btn.getAttribute('data-order-filter');
      document.querySelectorAll('[data-order-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderOrdersTable(loadDB());
    });
  });

  document.getElementById('order-search-input').addEventListener('input', (e) => {
    currentOrderSearch = e.target.value;
    renderOrdersTable(loadDB());
  });

  // Modal closer
  document.getElementById('adm-close-order-modal').addEventListener('click', () => {
    document.getElementById('adm-order-modal').classList.remove('open');
  });
  document.getElementById('adm-order-modal').addEventListener('click', (e) => {
    if (e.target.id === 'adm-order-modal') e.target.classList.remove('open');
  });

  initAdminAuth();

  // Cross-tab live updates when new orders arrive from index.html
  window.addEventListener('storage', (e) => {
    if (e.key === DB_KEY && sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true') {
      renderAllAdmin();
    }
    if (e.key === THEME_KEY) {
      applyTheme(e.newValue);
    }
  });
});
