/* ==========================================================================
   MK DIGITAL ADS — Storefront Logic & Telegram Bot Order Dispatch
   Developed by Mk Mahin Choudhory
   ========================================================================== */

// Optional fallback Telegram configuration.
// You can either enter your Bot Token & Chat ID inside the Admin Dashboard
// (admin.html -> Telegram Bot Settings) OR paste them directly below:
const DEFAULT_TELEGRAM_CONFIG = {
  botToken: '', // e.g. '1234567890:ABCdefGHIjklMNOpqrsTUVwxyz'
  chatId: ''    // e.g. '123456789' or '-1001234567890'
};

const DB_KEY = 'mk_digital_ads_db_v1';
const THEME_KEY = 'mk_digital_ads_theme';
const USER_SESSION_KEY = 'mk_digital_ads_session_user';

function getDefaultDatabase() {
  return {
    meta: {
      version: 1,
      nextOrderNum: 1001,
      nextTicketNum: 101
    },
    homepage: {
      brandName: 'MK Digital Ads',
      developerCredit: 'Developed by Mk Mahin Choudhory',
      heroBadge: 'Meta® & Facebook Advertising Specialist',
      heroTitle: 'Scale Your Brand with High-Converting Facebook Ads',
      heroSubtitle:
        'Transparent Ad Spend, Expert Campaign Setup, and Full-Service Facebook Page & Post Promotion — Built for Measurable ROI.',
      stats: {
        campaigns: '1,450+',
        clients: '680+',
        roas: '4.8x',
        satisfaction: '99%'
      },
      contact: {
        phone: '+880 1700-000000',
        whatsapp: '+880 1700-000000',
        email: 'contact@mkdigitalads.com',
        telegram: '@mkdigitalads',
        address: 'Dhaka, Bangladesh'
      },
      whyChooseUs: [
        {
          id: 'why-1',
          icon: '🎯',
          title: 'Laser-Targeted Audience Setup',
          desc: 'Detailed interest, demographic, and custom lookalike targeting tailored to your exact buyers.'
        },
        {
          id: 'why-2',
          icon: '💎',
          title: '100% Transparent Ad Spend',
          desc: 'Your Facebook ad budget and our service charge are always displayed and billed separately.'
        },
        {
          id: 'why-3',
          icon: '⚡',
          title: 'Fast Campaign Launch',
          desc: 'Quick setup and real-time order dispatch directly to our Telegram campaign desk.'
        },
        {
          id: 'why-4',
          icon: '📈',
          title: 'Pixel & Conversion Tracking',
          desc: 'Accurate Meta Pixel and event setup so every taka of ad spend is measurable.'
        },
        {
          id: 'why-5',
          icon: '🛡️',
          title: 'Policy-Compliant Creatives',
          desc: 'Ad account and campaign configurations designed to keep your assets safe and compliant.'
        },
        {
          id: 'why-6',
          icon: '🤝',
          title: 'Dedicated Client Portal',
          desc: 'Track order status, review payment history, and message support from your own dashboard.'
        }
      ],
      faqs: [
        {
          id: 'faq-1',
          q: 'Are Ad Spend and Service Charge separate?',
          a: 'Yes! Your Ad Spend goes directly toward running your Facebook ads, while the Service Charge covers setup, audience research, pixel configuration, and campaign optimization.'
        },
        {
          id: 'faq-2',
          q: 'How do I pay for my campaign order?',
          a: 'You can pay via bKash, Nagad, Rocket, or Bank Transfer. After sending the payment, submit your Transaction ID (TrxID) in the order checkout modal.'
        },
        {
          id: 'faq-3',
          q: 'How fast does my order reach your team?',
          a: 'As soon as you click Confirm & Send Order, the complete order document is saved to our dashboard and dispatched instantly to our Telegram order bot.'
        },
        {
          id: 'faq-4',
          q: 'Can I track my order status?',
          a: 'Yes! Use your Order ID (e.g., MK-1001) in Guest Order Tracking or log in to the Client Portal to view live Pending, Processing, or Completed updates.'
        },
        {
          id: 'faq-5',
          q: 'Do I need to share my Facebook password?',
          a: 'Never. We guide you to grant safe Page Advertiser / Business Manager access without ever needing your personal login password.'
        }
      ]
    },
    services: [
      // Facebook Advertising (10)
      {
        id: 'srv-1',
        name: 'Facebook Ad Account Setup',
        category: 'Facebook Advertising',
        price: 300,
        duration: 'One-Time Setup',
        description: 'Complete Meta Business Manager & Ad Account setup with billing readiness.',
        features: ['Business Manager Verification Guide', 'Ad Account Creation', 'Billing & Role Configuration'],
        enabled: true
      },
      {
        id: 'srv-2',
        name: 'Facebook Ads Campaign Setup',
        category: 'Facebook Advertising',
        price: 400,
        duration: 'Per Campaign',
        description: 'Full Ads Manager campaign architecture with targeted ad sets and placements.',
        features: ['Objective & Funnel Selection', 'Custom Audience Research', 'A/B Creative Setup'],
        enabled: true
      },
      {
        id: 'srv-3',
        name: 'Facebook Post Boosting',
        category: 'Facebook Advertising',
        price: 250,
        duration: 'Per Boost',
        description: 'High-reach post boosting optimized for engagement, messages, and conversions.',
        features: ['Audience Filtering', 'Location & Age Targeting', 'Budget Pacing'],
        enabled: true
      },
      {
        id: 'srv-4',
        name: 'Facebook Page Promotion',
        category: 'Facebook Advertising',
        price: 350,
        duration: 'Per Campaign',
        description: 'Grow real, niche-relevant page followers and increase brand credibility.',
        features: ['Follower Growth Campaign', 'Interest-Based Targeting', 'Cost-Per-Like Optimization'],
        enabled: true
      },
      {
        id: 'srv-5',
        name: 'Facebook Engagement Campaign',
        category: 'Facebook Advertising',
        price: 350,
        duration: 'Per Campaign',
        description: 'Drive quality reactions, comments, shares, and inbox inquiries on key posts.',
        features: ['Post Engagement Objective', 'Messenger CTA Setup', 'Engagement Filtering'],
        enabled: true
      },
      {
        id: 'srv-6',
        name: 'Facebook Traffic Campaign',
        category: 'Facebook Advertising',
        price: 400,
        duration: 'Per Campaign',
        description: 'Send high-intent visitors directly to your e-commerce store or landing page.',
        features: ['Landing Page View Optimization', 'UTM Tracking Setup', 'Link Click Bidding'],
        enabled: true
      },
      {
        id: 'srv-7',
        name: 'Facebook Lead Generation',
        category: 'Facebook Advertising',
        price: 600,
        duration: 'Per Campaign',
        description: 'Capture verified customer phone numbers and emails via Instant Forms.',
        features: ['Custom Instant Lead Form', 'High-Intent Questions', 'CSV / CRM Ready Leads'],
        enabled: true
      },
      {
        id: 'srv-8',
        name: 'Facebook Brand Awareness',
        category: 'Facebook Advertising',
        price: 350,
        duration: 'Per Campaign',
        description: 'Maximize reach and ad recall across your target city or nationwide audience.',
        features: ['Reach & Frequency Control', 'Multi-Placement Delivery', 'Brand Recall Focus'],
        enabled: true
      },
      {
        id: 'srv-9',
        name: 'Facebook Pixel Setup',
        category: 'Facebook Advertising',
        price: 500,
        duration: 'One-Time Setup',
        description: 'Install Meta Pixel & standard conversion events on your website for retargeting.',
        features: ['PageView & Purchase Events', 'Domain Verification Help', 'Event Testing & QA'],
        enabled: true
      },
      {
        id: 'srv-10',
        name: 'Facebook Ads Management',
        category: 'Facebook Advertising',
        price: 1200,
        duration: 'Monthly / Ongoing',
        description: 'End-to-end daily monitoring, bid optimization, scaling, and performance reporting.',
        features: ['Daily Optimization', 'Retargeting Funnel', 'Weekly ROI Report'],
        enabled: true
      },
      // Facebook Posting Services (6)
      {
        id: 'srv-11',
        name: 'Single Post Promotion',
        category: 'Facebook Posting Services',
        price: 200,
        duration: '1 Day (Single Post)',
        description: 'Quick single post promotion to test offers and generate instant reach.',
        features: ['1 Post Boost Setup', 'Target Audience Selection', 'Performance Summary'],
        enabled: true
      },
      {
        id: 'srv-12',
        name: '3 Days Post Promotion',
        category: 'Facebook Posting Services',
        price: 500,
        duration: '3 Days',
        description: 'Focused 3-day campaign management for flash sales and new arrivals.',
        features: ['3 Days Monitoring', 'Audience Refinement', 'Message/Reach Optimization'],
        enabled: true
      },
      {
        id: 'srv-13',
        name: '7 Days Post Promotion',
        category: 'Facebook Posting Services',
        price: 900,
        duration: '7 Days',
        description: 'Weekly promotion management for steady inquiries and e-commerce sales.',
        features: ['7 Days Active Management', 'Mid-Week Optimization', 'End-of-Week Report'],
        enabled: true
      },
      {
        id: 'srv-14',
        name: '15 Days Post Promotion',
        category: 'Facebook Posting Services',
        price: 1500,
        duration: '15 Days',
        description: 'Half-month campaign management with creative rotation and retargeting.',
        features: ['15 Days Management', 'Multi-Post Promotion', 'Retargeting Setup'],
        enabled: true
      },
      {
        id: 'srv-15',
        name: '30 Days Post Promotion',
        category: 'Facebook Posting Services',
        price: 2500,
        duration: '30 Days',
        description: 'Full monthly posting promotion and continuous optimization for growing brands.',
        features: ['30 Days Full Management', 'Scaling Winning Ads', 'Monthly ROI Analytics'],
        enabled: true
      },
      {
        id: 'srv-16',
        name: 'Custom Posting Package',
        category: 'Facebook Posting Services',
        price: 300,
        duration: 'Custom Duration',
        description: 'Flexible custom posting promotion built around your exact schedule and budget.',
        features: ['Custom Day Range', 'Flexible Ad Spend', 'Priority Consultation'],
        enabled: true
      }
    ],
    packages: [
      {
        id: 'pkg-1',
        name: 'Single Post Promotion Setup',
        category: 'Facebook Posting Services',
        duration: '1 Day (Single Post)',
        price: 200,
        recommendedSpend: '৳500+',
        description: 'Ideal for testing a single product post or announcement quickly.',
        features: ['Single Post Campaign Setup', 'Targeted Audience Filter', 'Separate Ad Spend Tracking'],
        popular: false,
        enabled: true
      },
      {
        id: 'pkg-2',
        name: 'Ad Account Setup',
        category: 'Facebook Advertising',
        duration: 'One-Time Setup',
        price: 300,
        recommendedSpend: 'Any Budget',
        description: 'Get a clean, structured Meta Ad Account ready for scalable campaigns.',
        features: ['Business Manager Setup', 'Ad Account & Currency Config', 'Role & Security Checklist'],
        popular: false,
        enabled: true
      },
      {
        id: 'pkg-3',
        name: '3 Days Campaign Management',
        category: 'Facebook Posting Services',
        duration: '3 Days',
        price: 500,
        recommendedSpend: '৳1,500+',
        description: 'Great for short-term promos, weekend offers, and event boosts.',
        features: ['3 Days Monitoring', 'Audience Optimization', 'Daily Spend Control'],
        popular: false,
        enabled: true
      },
      {
        id: 'pkg-4',
        name: '7 Days Campaign Management',
        category: 'Facebook Posting Services',
        duration: '7 Days',
        price: 900,
        recommendedSpend: '৳3,000+',
        description: 'Our most popular weekly package for consistent sales & inbox leads.',
        features: ['7 Days Full Management', 'Creative & Bid Tuning', 'Weekly Performance Report'],
        popular: true,
        enabled: true
      },
      {
        id: 'pkg-5',
        name: '15 Days Campaign Management',
        category: 'Facebook Posting Services',
        duration: '15 Days',
        price: 1500,
        recommendedSpend: '৳6,000+',
        description: 'Sustained growth package with retargeting and audience scaling.',
        features: ['15 Days Management', 'Retargeting Audience Setup', 'Conversion Tracking Check'],
        popular: false,
        enabled: true
      },
      {
        id: 'pkg-6',
        name: '30 Days Campaign Management',
        category: 'Facebook Advertising',
        duration: '30 Days',
        price: 2500,
        recommendedSpend: '৳12,000+',
        description: 'Complete monthly growth engine for serious online stores and brands.',
        features: ['30 Days Dedicated Management', 'Funnel & Lookalike Scaling', 'Detailed Monthly ROI Report'],
        popular: false,
        enabled: true
      }
    ],
    payments: {
      bkash: {
        id: 'bkash',
        name: 'bKash',
        number: '01700-000000',
        accountType: 'Personal (Send Money)',
        instructions: 'Send Money to this bKash number and submit your Transaction ID (TrxID).',
        enabled: true
      },
      nagad: {
        id: 'nagad',
        name: 'Nagad',
        number: '01800-000000',
        accountType: 'Personal (Send Money)',
        instructions: 'Send Money to this Nagad number and submit your Transaction ID (TrxID).',
        enabled: true
      },
      rocket: {
        id: 'rocket',
        name: 'Rocket',
        number: '01900-000000-0',
        accountType: 'Personal',
        instructions: 'Send Money to this Rocket account and enter your Transaction ID.',
        enabled: true
      },
      bank: {
        id: 'bank',
        name: 'Bank Transfer',
        number: 'A/C: 1234567890123 | Dutch-Bangla Bank (Dhaka)',
        accountType: 'Bank Account',
        instructions: 'Transfer to this bank account and provide the bank reference / TrxID.',
        enabled: true
      }
    },
    reviews: [
      {
        id: 'rev-1',
        name: 'Tanvir Ahmed',
        role: 'Owner, UrbanWear BD',
        rating: 5,
        comment: 'Our clothing page messages tripled within the 7-day package. Having Ad Spend and Service Charge separated gave us total clarity.',
        visible: true,
        date: '2026-11-18'
      },
      {
        id: 'rev-2',
        name: 'Nusrat Jahan',
        role: 'Founder, GlowCraft Cosmetics',
        rating: 5,
        comment: 'MK Digital Ads set up our Meta Pixel and Lead Gen campaign flawlessly. Super responsive and professional.',
        visible: true,
        date: '2026-12-01'
      },
      {
        id: 'rev-3',
        name: 'Rafiqul Islam',
        role: 'Managing Director, TechMart',
        rating: 5,
        comment: 'The 30-day campaign management delivered consistent ROAS without wasting budget. Highly recommended!',
        visible: true,
        date: '2026-12-10'
      }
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
    adminAuth: {
      username: 'admin',
      password: 'mkadmin2026'
    }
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
    const parsed = JSON.parse(raw);
    return parsed;
  } catch (err) {
    console.error('Failed to load DB, resetting:', err);
    const seed = getDefaultDatabase();
    localStorage.setItem(DB_KEY, JSON.stringify(seed));
    return seed;
  }
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function formatBDT(amount) {
  const num = Number(amount) || 0;
  return '৳' + num.toLocaleString('en-IN');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4200);
}

/* ==========================================================================
   Telegram Bot Integration
   ========================================================================== */
function getTelegramCredentials(db) {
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
    `PRICING BREAKDOWN (TRANSPARENT SPLIT)`,
    `Ad Spend Budget: ${formatBDT(order.adSpend)}`,
    `Service Charge : ${formatBDT(order.serviceCharge)}`,
    `Total Budget   : ${formatBDT(order.totalAmount)}`,
    `----------------------------------------`,
    `PAYMENT DETAILS`,
    `Payment Method : ${order.paymentMethod}`,
    `Transaction ID : ${order.transactionId || 'Pay on Confirmation'}`,
    `----------------------------------------`,
    `INSTRUCTIONS`,
    `${order.instructions || 'No special instructions provided.'}`,
    `========================================`,
    `Developed by Mk Mahin Choudhory`
  ].join('\n');
}

function buildTelegramOrderHTML(order) {
  const e = escapeHtml;
  return [
    `<b>📢 NEW ORDER — MK DIGITAL ADS</b>`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🆔 <b>Order ID:</b> <code>${e(order.id)}</code>`,
    `📅 <b>Date:</b> ${e(order.orderDate)}`,
    `📊 <b>Status:</b> ${e(order.orderStatus)} | 💳 <b>Payment:</b> ${e(order.paymentStatus)}`,
    ``,
    `<b>👤 Customer Details</b>`,
    `• <b>Name:</b> ${e(order.customerName)}`,
    `• <b>Phone:</b> ${e(order.customerPhone)}`,
    `• <b>Email:</b> ${e(order.customerEmail || 'N/A')}`,
    ``,
    `<b>🎯 Selected Service &amp; Links</b>`,
    `• <b>Category:</b> ${e(order.category)}`,
    `• <b>Service:</b> ${e(order.serviceName)}`,
    `• <b>Package:</b> ${e(order.packageName || 'Individual Service')}`,
    `• <b>Duration:</b> ${e(order.duration)}`,
    `• <b>FB Page:</b> ${e(order.fbPageUrl)}`,
    `• <b>FB Post:</b> ${e(order.postUrl || 'N/A')}`,
    ``,
    `<b>💰 Transparent Pricing Breakdown</b>`,
    `• <b>Actual Ad Spend:</b> ${e(formatBDT(order.adSpend))}`,
    `• <b>Service Charge:</b> ${e(formatBDT(order.serviceCharge))}`,
    `• <b>Total Amount:</b> <b>${e(formatBDT(order.totalAmount))}</b>`,
    ``,
    `<b>🏦 Payment Submission</b>`,
    `• <b>Method:</b> ${e(order.paymentMethod)}`,
    `• <b>TrxID:</b> <code>${e(order.transactionId || 'Pay on Confirmation')}</code>`,
    ``,
    `<b>📝 Instructions:</b>`,
    `${e(order.instructions || 'None')}`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `<i>Developed by Mk Mahin Choudhory</i>`
  ].join('\n');
}

async function sendTelegramMessage(db, htmlText, meta = {}) {
  const { botToken, chatId } = getTelegramCredentials(db);
  if (!botToken || !chatId) {
    return {
      ok: false,
      error: 'Telegram Bot Token or Chat ID is not configured yet in Admin Panel.'
    };
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      body: new URLSearchParams({
        chat_id: chatId,
        text: htmlText,
        parse_mode: 'HTML',
        disable_web_page_preview: 'true'
      })
    });
    const data = await response.json();
    const logEntry = {
      id: 'TGL-' + Date.now(),
      timestamp: new Date().toLocaleString(),
      type: meta.type || 'Notification',
      orderId: meta.orderId || '—',
      status: data.ok ? 'Sent' : 'Failed',
      detail: data.ok ? 'Delivered to Telegram' : (data.description || 'Telegram API error')
    };
    db.telegram.logs = [logEntry, ...(db.telegram.logs || [])].slice(0, 30);
    saveDB(db);

    if (!data.ok) {
      return { ok: false, error: data.description || 'Telegram rejected the request.' };
    }
    return { ok: true };
  } catch (err) {
    const logEntry = {
      id: 'TGL-' + Date.now(),
      timestamp: new Date().toLocaleString(),
      type: meta.type || 'Notification',
      orderId: meta.orderId || '—',
      status: 'Failed',
      detail: err.message || 'Network error'
    };
    db.telegram.logs = [logEntry, ...(db.telegram.logs || [])].slice(0, 30);
    saveDB(db);
    return { ok: false, error: err.message || 'Network error contacting Telegram.' };
  }
}

/* ==========================================================================
   Theme & Navigation
   ========================================================================== */
function applyTheme(theme) {
  const resolved = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', resolved);
  localStorage.setItem(THEME_KEY, resolved);
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(saved);
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   Modal Helpers
   ========================================================================== */
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal-backdrop.open')) {
    document.body.style.overflow = '';
  }
}

function initModalClosers() {
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });
}

/* ==========================================================================
   Storefront State & Rendering
   ========================================================================== */
let activeServiceCategory = 'all';
let selectedPaymentMethodKey = 'bkash';
let latestOrderReceiptText = '';

function renderHomepageContent(db) {
  const h = db.homepage;
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText('nav-brand-name', h.brandName);
  setText('footer-brand', h.brandName);
  setText('hero-badge-text', h.heroBadge);
  setText('hero-title', h.heroTitle);
  setText('hero-subtitle', h.heroSubtitle);
  setText('stat-campaigns', h.stats.campaigns);
  setText('stat-clients', h.stats.clients);
  setText('stat-roas', h.stats.roas);
  setText('stat-satisfaction', h.stats.satisfaction);
  setText('contact-phone', h.contact.phone);
  setText('contact-whatsapp', h.contact.whatsapp);
  setText('contact-email', h.contact.email);
  setText('contact-telegram', h.contact.telegram);
  setText('contact-address', h.contact.address);
  setText('developer-credit', h.developerCredit);

  // Why Choose Us
  const whyGrid = document.getElementById('why-us-grid');
  if (whyGrid) {
    whyGrid.innerHTML = (h.whyChooseUs || [])
      .map(
        (item) => `
      <article class="feature-card glass">
        <div class="feature-icon" aria-hidden="true">${escapeHtml(item.icon)}</div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.desc)}</p>
      </article>`
      )
      .join('');
  }

  // FAQs
  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.innerHTML = (h.faqs || [])
      .map(
        (faq, idx) => `
      <div class="faq-item glass ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-question">
          <span>${escapeHtml(faq.q)}</span>
          <span class="faq-toggle-icon">+</span>
        </button>
        <div class="faq-answer">${escapeHtml(faq.a)}</div>
      </div>`
      )
      .join('');

    faqList.querySelectorAll('.faq-question').forEach((qBtn) => {
      qBtn.addEventListener('click', () => {
        const parent = qBtn.closest('.faq-item');
        parent.classList.toggle('open');
      });
    });
  }
}

function renderServiceCategoryTabs(db) {
  const tabsWrap = document.getElementById('service-category-tabs');
  if (!tabsWrap) return;
  const activeServices = (db.services || []).filter((s) => s.enabled !== false);
  const categories = Array.from(new Set(activeServices.map((s) => s.category)));

  tabsWrap.innerHTML = [
    `<button type="button" class="tab-btn ${activeServiceCategory === 'all' ? 'active' : ''}" data-category="all">All Services (${activeServices.length})</button>`,
    ...categories.map(
      (cat) =>
        `<button type="button" class="tab-btn ${activeServiceCategory === cat ? 'active' : ''}" data-category="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
    )
  ].join('');

  tabsWrap.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeServiceCategory = btn.getAttribute('data-category');
      renderServiceCategoryTabs(db);
      renderServices(db);
    });
  });
}

function renderServices(db) {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  const list = (db.services || []).filter(
    (s) => s.enabled !== false && (activeServiceCategory === 'all' || s.category === activeServiceCategory)
  );

  if (!list.length) {
    grid.innerHTML = `<div class="list-card">No services available in this category right now.</div>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (s) => `
    <article class="service-card glass">
      <div>
        <div class="service-card-top">
          <span class="service-cat-pill">${escapeHtml(s.category)}</span>
          <strong class="service-price">${formatBDT(s.price)}</strong>
        </div>
        <h3>${escapeHtml(s.name)}</h3>
        <p>${escapeHtml(s.description)}</p>
        <ul class="service-features">
          ${(s.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
        </ul>
      </div>
      <button type="button" class="btn btn-outline btn-sm btn-block select-service-btn" data-service-id="${escapeHtml(s.id)}">
        Select Service →
      </button>
    </article>`
    )
    .join('');

  grid.querySelectorAll('.select-service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectServiceInConfigurator(btn.getAttribute('data-service-id'));
    });
  });
}

function renderPackages(db) {
  const grid = document.getElementById('packages-grid');
  if (!grid) return;
  const activePkgs = (db.packages || []).filter((p) => p.enabled !== false);

  grid.innerHTML = activePkgs
    .map(
      (pkg) => `
    <article class="pricing-card glass ${pkg.popular ? 'popular' : ''}">
      ${pkg.popular ? '<span class="popular-ribbon">Most Popular</span>' : ''}
      <div>
        <span class="service-cat-pill">${escapeHtml(pkg.duration)}</span>
        <h3 style="margin:12px 0 6px;">${escapeHtml(pkg.name)}</h3>
        <p style="margin:0;color:var(--text-muted);font-size:0.88rem;">${escapeHtml(pkg.description)}</p>
        <div class="pricing-price">
          <strong>${formatBDT(pkg.price)}</strong>
          <span>Service Charge</span>
        </div>
        <div class="pricing-ad-note">+ Separate Ad Spend (Rec: ${escapeHtml(pkg.recommendedSpend || 'Custom')})</div>
        <ul class="service-features" style="margin-bottom:20px;">
          ${(pkg.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
        </ul>
      </div>
      <button type="button" class="btn ${pkg.popular ? 'btn-primary' : 'btn-outline'} btn-block select-pkg-btn" data-pkg-id="${escapeHtml(pkg.id)}">
        Choose Package
      </button>
    </article>`
    )
    .join('');

  grid.querySelectorAll('.select-pkg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectPackageInConfigurator(btn.getAttribute('data-pkg-id'));
    });
  });
}

function renderReviews(db) {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;
  const visible = (db.reviews || []).filter((r) => r.visible !== false);

  grid.innerHTML = visible
    .map(
      (r) => `
    <article class="review-card glass">
      <div class="review-stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(Math.max(1, Math.min(5, Number(r.rating) || 5)))}</div>
      <p class="review-comment">“${escapeHtml(r.comment)}”</p>
      <div class="review-author">
        <strong>${escapeHtml(r.name)}</strong>
        <small>${escapeHtml(r.role)}</small>
      </div>
    </article>`
    )
    .join('');
}

/* ==========================================================================
   Custom Service Selection & Live Summary
   ========================================================================== */
function populateConfigurator(db, preserveSelection = true) {
  const catSel = document.getElementById('cfg-category');
  const srvSel = document.getElementById('cfg-service');
  const pkgSel = document.getElementById('cfg-package');
  if (!catSel || !srvSel || !pkgSel) return;

  const prevCat = preserveSelection ? catSel.value : '';
  const prevSrv = preserveSelection ? srvSel.value : '';
  const prevPkg = preserveSelection ? pkgSel.value : '';

  const enabledServices = (db.services || []).filter((s) => s.enabled !== false);
  const categories = Array.from(new Set(enabledServices.map((s) => s.category)));

  catSel.innerHTML = categories
    .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
    .join('');
  if (prevCat && categories.includes(prevCat)) catSel.value = prevCat;

  populateServiceDropdown(db, prevSrv);

  const enabledPkgs = (db.packages || []).filter((p) => p.enabled !== false);
  pkgSel.innerHTML = [
    `<option value="">No Bundle (Use Individual Service Price)</option>`,
    ...enabledPkgs.map(
      (p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} — ${formatBDT(p.price)} (${escapeHtml(p.duration)})</option>`
    )
  ].join('');
  if (prevPkg && enabledPkgs.some((p) => p.id === prevPkg)) pkgSel.value = prevPkg;

  updateLiveSummary();
}

function populateServiceDropdown(db, preferredServiceId = '') {
  const catSel = document.getElementById('cfg-category');
  const srvSel = document.getElementById('cfg-service');
  if (!catSel || !srvSel) return;

  const filtered = (db.services || []).filter(
    (s) => s.enabled !== false && s.category === catSel.value
  );
  srvSel.innerHTML = filtered
    .map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} — ${formatBDT(s.price)}</option>`)
    .join('');

  if (preferredServiceId && filtered.some((s) => s.id === preferredServiceId)) {
    srvSel.value = preferredServiceId;
  }
}

function getConfiguratorSelection() {
  const db = loadDB();
  const catSel = document.getElementById('cfg-category');
  const srvSel = document.getElementById('cfg-service');
  const pkgSel = document.getElementById('cfg-package');
  const durSel = document.getElementById('cfg-duration');
  const fbInput = document.getElementById('cfg-fb-page');
  const postInput = document.getElementById('cfg-post-link');
  const budgetInput = document.getElementById('cfg-budget');
  const sourceSel = document.getElementById('cfg-charge-source');
  const notesInput = document.getElementById('cfg-instructions');

  const service = (db.services || []).find((s) => s.id === srvSel.value);
  const pkg = (db.packages || []).find((p) => p.id === pkgSel.value);
  const adSpend = Math.max(0, Number(budgetInput.value) || 0);

  let serviceCharge = service ? Number(service.price) : 0;
  if (sourceSel.value === 'package' && pkg) {
    serviceCharge = Number(pkg.price);
  } else if (!pkg && sourceSel.value === 'package') {
    serviceCharge = service ? Number(service.price) : 0;
  }

  return {
    category: catSel.value || (service ? service.category : ''),
    service,
    pkg,
    duration: durSel.value,
    fbPageUrl: fbInput.value.trim(),
    postUrl: postInput.value.trim(),
    adSpend,
    serviceCharge,
    totalAmount: adSpend + serviceCharge,
    instructions: notesInput.value.trim()
  };
}

function updateLiveSummary() {
  const sel = getConfiguratorSelection();
  document.getElementById('sum-category').textContent = sel.category || '—';
  document.getElementById('sum-service').textContent = sel.service ? sel.service.name : '—';
  document.getElementById('sum-package').textContent = sel.pkg ? sel.pkg.name : 'Individual Service';
  document.getElementById('sum-duration').textContent = sel.duration || '—';
  document.getElementById('sum-ad-spend').textContent = formatBDT(sel.adSpend);
  document.getElementById('sum-service-charge').textContent = formatBDT(sel.serviceCharge);
  document.getElementById('sum-total').textContent = formatBDT(sel.totalAmount);
}

function selectServiceInConfigurator(serviceId) {
  const db = loadDB();
  const srv = (db.services || []).find((s) => s.id === serviceId);
  if (!srv) return;
  document.getElementById('cfg-category').value = srv.category;
  populateServiceDropdown(db, srv.id);
  document.getElementById('cfg-charge-source').value = 'service';
  // Match duration if present in select
  const durSel = document.getElementById('cfg-duration');
  for (const opt of durSel.options) {
    if (opt.value.toLowerCase() === (srv.duration || '').toLowerCase()) {
      durSel.value = opt.value;
      break;
    }
  }
  updateLiveSummary();
  document.getElementById('configurator').scrollIntoView({ behavior: 'smooth' });
  showToast(`Selected "${srv.name}" in configurator`, 'info');
}

function selectPackageInConfigurator(pkgId) {
  const db = loadDB();
  const pkg = (db.packages || []).find((p) => p.id === pkgId);
  if (!pkg) return;
  const catSel = document.getElementById('cfg-category');
  if (Array.from(catSel.options).some((o) => o.value === pkg.category)) {
    catSel.value = pkg.category;
    populateServiceDropdown(db);
  }
  document.getElementById('cfg-package').value = pkg.id;
  document.getElementById('cfg-charge-source').value = 'package';
  const durSel = document.getElementById('cfg-duration');
  for (const opt of durSel.options) {
    if (opt.value.toLowerCase() === (pkg.duration || '').toLowerCase()) {
      durSel.value = opt.value;
      break;
    }
  }
  updateLiveSummary();
  document.getElementById('configurator').scrollIntoView({ behavior: 'smooth' });
  showToast(`Loaded "${pkg.name}" package`, 'info');
}

function initConfigurator() {
  const db = loadDB();
  populateConfigurator(db, false);

  document.getElementById('cfg-category').addEventListener('change', () => {
    populateServiceDropdown(loadDB());
    updateLiveSummary();
  });

  ['cfg-service', 'cfg-package', 'cfg-duration', 'cfg-budget', 'cfg-charge-source'].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener('change', updateLiveSummary);
    el.addEventListener('input', updateLiveSummary);
  });

  document.getElementById('cfg-package').addEventListener('change', (e) => {
    if (e.target.value) {
      document.getElementById('cfg-charge-source').value = 'package';
    } else {
      document.getElementById('cfg-charge-source').value = 'service';
    }
    updateLiveSummary();
  });

  document.getElementById('order-config-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const sel = getConfiguratorSelection();
    if (!sel.service) {
      showToast('Please select a service first.', 'error');
      return;
    }
    if (!sel.fbPageUrl) {
      showToast('Please enter your Facebook Page Link.', 'error');
      document.getElementById('cfg-fb-page').focus();
      return;
    }
    if (sel.adSpend < 100) {
      showToast('Please enter an Ad Spend budget of at least ৳100.', 'error');
      document.getElementById('cfg-budget').focus();
      return;
    }
    openCheckoutModal(sel);
  });
}

/* ==========================================================================
   Checkout Modal & Order Placement
   ========================================================================== */
function openCheckoutModal(sel) {
  const db = loadDB();
  document.getElementById('co-service').textContent = sel.service.name;
  document.getElementById('co-package').textContent = `${sel.pkg ? sel.pkg.name : 'Individual'} (${sel.duration})`;
  document.getElementById('co-ad-spend').textContent = formatBDT(sel.adSpend);
  document.getElementById('co-service-charge').textContent = formatBDT(sel.serviceCharge);
  document.getElementById('co-total').textContent = formatBDT(sel.totalAmount);

  // Pre-fill logged-in user details if available
  const user = getLoggedInUser(db);
  if (user) {
    document.getElementById('co-name').value = user.name || '';
    document.getElementById('co-phone').value = user.phone || '';
    document.getElementById('co-email').value = user.email || '';
  }

  renderCheckoutPaymentMethods(db);
  openModal('order-modal');
}

function renderCheckoutPaymentMethods(db) {
  const container = document.getElementById('co-payment-methods');
  const infoBox = document.getElementById('co-payment-info');
  const methods = Object.values(db.payments || {}).filter((m) => m.enabled !== false);

  if (!methods.length) {
    container.innerHTML = '<p>No payment methods enabled.</p>';
    infoBox.innerHTML = '';
    return;
  }

  if (!methods.some((m) => m.id === selectedPaymentMethodKey)) {
    selectedPaymentMethodKey = methods[0].id;
  }

  container.innerHTML = methods
    .map(
      (m) => `
    <button type="button" class="pay-method-btn ${m.id === selectedPaymentMethodKey ? 'active' : ''}" data-pay-id="${escapeHtml(m.id)}">
      ${escapeHtml(m.name)}
    </button>`
    )
    .join('');

  const activeMethod = methods.find((m) => m.id === selectedPaymentMethodKey) || methods[0];
  infoBox.innerHTML = `
    <div><strong>${escapeHtml(activeMethod.name)}</strong> — <small>${escapeHtml(activeMethod.accountType || '')}</small></div>
    <div class="payment-number-row">
      <strong id="copy-pay-num">${escapeHtml(activeMethod.number)}</strong>
      <button type="button" class="btn btn-outline btn-sm" id="copy-pay-btn">Copy</button>
    </div>
    <div style="color:var(--text-muted);font-size:0.82rem;">${escapeHtml(activeMethod.instructions)}</div>
  `;

  document.getElementById('copy-pay-btn').addEventListener('click', () => {
    navigator.clipboard?.writeText(activeMethod.number);
    showToast(`${activeMethod.name} details copied!`, 'success');
  });

  container.querySelectorAll('.pay-method-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPaymentMethodKey = btn.getAttribute('data-pay-id');
      renderCheckoutPaymentMethods(db);
    });
  });
}

function initCheckoutForm() {
  const payModeSel = document.getElementById('co-pay-mode');
  const trxInput = document.getElementById('co-trx-id');

  payModeSel.addEventListener('change', () => {
    if (payModeSel.value === 'Pending') {
      trxInput.required = false;
      trxInput.placeholder = 'Optional if paying on confirmation';
    } else {
      trxInput.required = true;
      trxInput.placeholder = 'e.g., BKD9X482LM';
    }
  });

  document.getElementById('checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const db = loadDB();
    const sel = getConfiguratorSelection();
    const name = document.getElementById('co-name').value.trim();
    const phone = document.getElementById('co-phone').value.trim();
    const email = document.getElementById('co-email').value.trim();
    const trxId = trxInput.value.trim();
    const payMode = payModeSel.value;

    if (!name || !phone) {
      showToast('Please enter your name and phone number.', 'error');
      return;
    }
    if (payMode === 'Submitted' && !trxId) {
      showToast('Please enter your Transaction ID (TrxID).', 'error');
      trxInput.focus();
      return;
    }

    const submitBtn = document.getElementById('submit-order-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Order...';

    const user = getLoggedInUser(db);
    const activePayment = (db.payments || {})[selectedPaymentMethodKey] || { name: selectedPaymentMethodKey };
    const orderId = 'MK-' + db.meta.nextOrderNum++;
    const order = {
      id: orderId,
      userId: user ? user.id : null,
      customerName: name,
      customerPhone: phone,
      customerEmail: email,
      category: sel.category,
      serviceId: sel.service.id,
      serviceName: sel.service.name,
      packageId: sel.pkg ? sel.pkg.id : null,
      packageName: sel.pkg ? sel.pkg.name : 'Individual Service',
      duration: sel.duration,
      fbPageUrl: sel.fbPageUrl,
      postUrl: sel.postUrl,
      adSpend: sel.adSpend,
      serviceCharge: sel.serviceCharge,
      totalAmount: sel.totalAmount,
      instructions: sel.instructions,
      paymentMethod: activePayment.name,
      transactionId: trxId || 'Pay on Confirmation',
      paymentStatus: payMode === 'Submitted' ? 'Paid (Pending Verification)' : 'Unpaid / Pending',
      orderStatus: 'Pending',
      orderDate: new Date().toLocaleString(),
      telegramSent: false,
      telegramSentAt: null,
      telegramError: null
    };

    db.orders.unshift(order);
    saveDB(db);

    let tgStatusMsg = 'Order saved! Telegram auto-dispatch is disabled in settings.';
    if (db.telegram?.sendOnOrder !== false) {
      const tgResult = await sendTelegramMessage(db, buildTelegramOrderHTML(order), {
        type: 'New Order',
        orderId: order.id
      });
      const latestDb = loadDB();
      const target = latestDb.orders.find((o) => o.id === order.id);
      if (target) {
        target.telegramSent = tgResult.ok;
        target.telegramSentAt = tgResult.ok ? new Date().toLocaleString() : null;
        target.telegramError = tgResult.ok ? null : tgResult.error;
        saveDB(latestDb);
      }
      if (tgResult.ok) {
        tgStatusMsg = 'Order saved & complete document sent to Telegram Bot!';
      } else {
        tgStatusMsg = `Order saved! Telegram note: ${tgResult.error}`;
      }
    }

    submitBtn.disabled = false;
    submitBtn.textContent = 'Confirm & Send Order';
    closeModal('order-modal');

    latestOrderReceiptText = buildOrderDocumentText(order);
    document.getElementById('order-receipt-content').textContent = latestOrderReceiptText;
    document.getElementById('success-telegram-status').textContent = tgStatusMsg;
    openModal('order-success-modal');
    showToast(`Order ${order.id} placed successfully!`, 'success');
    refreshUserDashboardIfOpen();
  });

  document.getElementById('copy-receipt-btn').addEventListener('click', () => {
    navigator.clipboard?.writeText(latestOrderReceiptText);
    showToast('Complete order document copied!', 'success');
  });
}

/* ==========================================================================
   User Authentication & Client Dashboard
   ========================================================================== */
function getLoggedInUser(db) {
  const uid = localStorage.getItem(USER_SESSION_KEY);
  if (!uid) return null;
  return (db.users || []).find((u) => u.id === uid) || null;
}

function updateNavbarUserButton() {
  const db = loadDB();
  const user = getLoggedInUser(db);
  const label = document.getElementById('user-portal-label');
  if (label) {
    label.textContent = user ? user.name.split(' ')[0] : 'Client Login';
  }
}

function getOrderBadgeClass(status) {
  switch (status) {
    case 'Completed': return 'badge-emerald';
    case 'Processing': return 'badge-blue';
    case 'Rejected': return 'badge-danger';
    default: return 'badge-amber';
  }
}

function renderOrderTrackingCard(order) {
  if (!order) {
    return `<div class="list-card">No order found with that Order ID. Check the ID (e.g., MK-1001) and try again.</div>`;
  }
  const s = order.orderStatus;
  const isRejected = s === 'Rejected';
  const step1 = true;
  const step2 = s === 'Processing' || s === 'Completed';
  const step3 = s === 'Completed';

  return `
    <div class="list-card">
      <div class="list-card-head">
        <strong>${escapeHtml(order.id)} — ${escapeHtml(order.serviceName)}</strong>
        <span class="badge ${getOrderBadgeClass(s)}">${escapeHtml(s)}</span>
      </div>
      <div class="list-card-meta">
        <span>Customer: ${escapeHtml(order.customerName)}</span>
        <span>Ad Spend: ${formatBDT(order.adSpend)}</span>
        <span>Service Charge: ${formatBDT(order.serviceCharge)}</span>
        <span>Payment: ${escapeHtml(order.paymentStatus)}</span>
      </div>
      <div class="track-steps">
        <div class="track-step ${step1 ? 'done' : ''}">1. Pending</div>
        <div class="track-step ${isRejected ? 'rejected' : step2 ? 'done' : ''}">${isRejected ? '2. Rejected' : '2. Processing'}</div>
        <div class="track-step ${step3 ? 'done' : ''}">3. Completed</div>
      </div>
    </div>
  `;
}

function renderUserDashboard() {
  const db = loadDB();
  const user = getLoggedInUser(db);
  const authView = document.getElementById('user-auth-view');
  const dashView = document.getElementById('user-dashboard-view');

  if (!user) {
    authView.classList.remove('hidden');
    dashView.classList.add('hidden');
    document.getElementById('user-modal-title').textContent = 'Client Portal';
    return;
  }

  authView.classList.add('hidden');
  dashView.classList.remove('hidden');
  document.getElementById('user-modal-title').textContent = `Welcome, ${user.name}`;
  document.getElementById('dash-user-greeting').textContent = user.name;
  document.getElementById('dash-user-meta').textContent = `${user.phone} • ${user.email}`;

  // User Orders
  const myOrders = (db.orders || []).filter(
    (o) => o.userId === user.id || o.customerPhone === user.phone || (user.email && o.customerEmail === user.email)
  );

  const ordersList = document.getElementById('user-orders-list');
  ordersList.innerHTML = myOrders.length
    ? myOrders
        .map(
          (o) => `
      <div class="list-card">
        <div class="list-card-head">
          <strong>${escapeHtml(o.id)} — ${escapeHtml(o.serviceName)}</strong>
          <span class="badge ${getOrderBadgeClass(o.orderStatus)}">${escapeHtml(o.orderStatus)}</span>
        </div>
        <div class="list-card-meta">
          <span>Package: ${escapeHtml(o.packageName)}</span>
          <span>Duration: ${escapeHtml(o.duration)}</span>
          <span>Ad Spend: ${formatBDT(o.adSpend)}</span>
          <span>Service Charge: ${formatBDT(o.serviceCharge)}</span>
          <span>Date: ${escapeHtml(o.orderDate)}</span>
        </div>
      </div>`
        )
        .join('')
    : '<div class="list-card">You have not placed any orders yet.</div>';

  // Payment History
  const paymentsList = document.getElementById('user-payments-list');
  paymentsList.innerHTML = myOrders.length
    ? myOrders
        .map(
          (o) => `
      <div class="list-card">
        <div class="list-card-head">
          <strong>${escapeHtml(o.id)} • ${escapeHtml(o.paymentMethod)}</strong>
          <span class="badge badge-blue">${escapeHtml(o.paymentStatus)}</span>
        </div>
        <div class="list-card-meta">
          <span>TrxID: ${escapeHtml(o.transactionId)}</span>
          <span>Total Budget: ${formatBDT(o.totalAmount)}</span>
          <span>Date: ${escapeHtml(o.orderDate)}</span>
        </div>
      </div>`
        )
        .join('')
    : '<div class="list-card">No payment history recorded yet.</div>';

  // Support Order Select & Tickets
  const tickOrderSel = document.getElementById('utick-order');
  tickOrderSel.innerHTML = [
    '<option value="">General Inquiry</option>',
    ...myOrders.map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.id)} — ${escapeHtml(o.serviceName)}</option>`)
  ].join('');

  const myTickets = (db.tickets || []).filter((t) => t.userId === user.id || t.customerPhone === user.phone);
  const ticketsList = document.getElementById('user-tickets-list');
  ticketsList.innerHTML = myTickets.length
    ? myTickets
        .map(
          (t) => `
      <div class="list-card">
        <div class="list-card-head">
          <strong>${escapeHtml(t.id)} — ${escapeHtml(t.subject)}</strong>
          <span class="badge ${t.status === 'Resolved' ? 'badge-emerald' : 'badge-amber'}">${escapeHtml(t.status)}</span>
        </div>
        <p style="margin:6px 0;font-size:0.86rem;">${escapeHtml(t.message)}</p>
        ${t.adminReply ? `<div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:rgba(16,185,129,0.12);font-size:0.83rem;"><strong>Admin Reply:</strong> ${escapeHtml(t.adminReply)}</div>` : ''}
      </div>`
        )
        .join('')
    : '<div class="list-card">No support requests submitted yet.</div>';

  // Profile fields
  document.getElementById('prof-name').value = user.name || '';
  document.getElementById('prof-phone').value = user.phone || '';
  document.getElementById('prof-email').value = user.email || '';
  document.getElementById('prof-fb').value = user.fbPage || '';
  document.getElementById('prof-pass').value = '';
}

function refreshUserDashboardIfOpen() {
  updateNavbarUserButton();
  if (document.getElementById('user-modal').classList.contains('open')) {
    renderUserDashboard();
  }
}

function initUserPortal() {
  updateNavbarUserButton();

  document.getElementById('user-portal-btn').addEventListener('click', () => {
    renderUserDashboard();
    openModal('user-modal');
  });

  document.getElementById('hero-track-btn').addEventListener('click', () => {
    renderUserDashboard();
    const db = loadDB();
    const user = getLoggedInUser(db);
    if (!user) {
      switchAuthTab('track');
    } else {
      switchUserDashTab('tracking');
    }
    openModal('user-modal');
  });

  // Auth Tabs
  document.querySelectorAll('[data-auth-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchAuthTab(btn.getAttribute('data-auth-tab')));
  });

  // Dashboard Tabs
  document.querySelectorAll('[data-udash-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchUserDashTab(btn.getAttribute('data-udash-tab')));
  });

  // Login
  document.getElementById('user-login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const idf = document.getElementById('login-identifier').value.trim().toLowerCase();
    const pass = document.getElementById('login-password').value;
    const db = loadDB();
    const user = (db.users || []).find(
      (u) => (u.phone.toLowerCase() === idf || u.email.toLowerCase() === idf) && u.password === pass
    );
    if (!user) {
      showToast('Invalid phone/email or password.', 'error');
      return;
    }
    localStorage.setItem(USER_SESSION_KEY, user.id);
    updateNavbarUserButton();
    renderUserDashboard();
    showToast(`Welcome back, ${user.name}!`, 'success');
  });

  // Register
  document.getElementById('user-register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const db = loadDB();
    const name = document.getElementById('reg-name').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const fbPage = document.getElementById('reg-fb-page').value.trim();

    if ((db.users || []).some((u) => u.phone === phone || u.email.toLowerCase() === email.toLowerCase())) {
      showToast('An account with this phone or email already exists.', 'error');
      return;
    }

    const newUser = {
      id: 'USR-' + Date.now(),
      name,
      phone,
      email,
      password,
      fbPage,
      createdAt: new Date().toLocaleString()
    };
    db.users.push(newUser);
    saveDB(db);
    localStorage.setItem(USER_SESSION_KEY, newUser.id);
    if (fbPage && !document.getElementById('cfg-fb-page').value) {
      document.getElementById('cfg-fb-page').value = fbPage;
    }
    updateNavbarUserButton();
    renderUserDashboard();
    showToast('Account created successfully!', 'success');
  });

  // Logout
  document.getElementById('user-logout-btn').addEventListener('click', () => {
    localStorage.removeItem(USER_SESSION_KEY);
    updateNavbarUserButton();
    renderUserDashboard();
    showToast('Logged out.', 'info');
  });

  // New Order shortcut
  document.getElementById('dash-new-order-btn').addEventListener('click', () => {
    closeModal('user-modal');
    const user = getLoggedInUser(loadDB());
    if (user?.fbPage && !document.getElementById('cfg-fb-page').value) {
      document.getElementById('cfg-fb-page').value = user.fbPage;
    }
    document.getElementById('configurator').scrollIntoView({ behavior: 'smooth' });
  });

  // Guest Order Tracking
  document.getElementById('guest-track-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('guest-track-id').value.trim().toUpperCase();
    const order = (loadDB().orders || []).find((o) => o.id.toUpperCase() === id);
    document.getElementById('guest-track-result').innerHTML = renderOrderTrackingCard(order);
  });

  // Logged-In Order Tracking
  document.getElementById('user-track-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('user-track-input').value.trim().toUpperCase();
    const order = (loadDB().orders || []).find((o) => o.id.toUpperCase() === id);
    document.getElementById('user-track-result').innerHTML = renderOrderTrackingCard(order);
  });

  // Profile Update
  document.getElementById('user-profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const db = loadDB();
    const user = getLoggedInUser(db);
    if (!user) return;
    user.name = document.getElementById('prof-name').value.trim();
    user.phone = document.getElementById('prof-phone').value.trim();
    user.email = document.getElementById('prof-email').value.trim();
    user.fbPage = document.getElementById('prof-fb').value.trim();
    const newPass = document.getElementById('prof-pass').value;
    if (newPass) user.password = newPass;
    saveDB(db);
    updateNavbarUserButton();
    renderUserDashboard();
    showToast('Profile updated!', 'success');
  });

  // User Dashboard Support Ticket
  document.getElementById('user-support-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const db = loadDB();
    const user = getLoggedInUser(db);
    if (!user) return;
    const ticket = {
      id: 'TCK-' + db.meta.nextTicketNum++,
      userId: user.id,
      customerName: user.name,
      customerPhone: user.phone,
      orderId: document.getElementById('utick-order').value || 'General',
      subject: document.getElementById('utick-subject').value.trim(),
      message: document.getElementById('utick-message').value.trim(),
      status: 'Open',
      adminReply: '',
      createdAt: new Date().toLocaleString()
    };
    db.tickets.unshift(ticket);
    saveDB(db);

    if (db.telegram?.sendOnSupport) {
      await sendTelegramMessage(
        db,
        `<b>🆘 SUPPORT REQUEST (${escapeHtml(ticket.id)})</b>\n<b>From:</b> ${escapeHtml(ticket.customerName)} (${escapeHtml(ticket.customerPhone)})\n<b>Order:</b> ${escapeHtml(ticket.orderId)}\n<b>Subject:</b> ${escapeHtml(ticket.subject)}\n<b>Message:</b> ${escapeHtml(ticket.message)}`,
        { type: 'Support Ticket', orderId: ticket.id }
      );
    }

    e.target.reset();
    renderUserDashboard();
    showToast('Support request submitted!', 'success');
  });
}

function switchAuthTab(tabName) {
  document.querySelectorAll('[data-auth-tab]').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-auth-tab') === tabName);
  });
  document.getElementById('user-login-form').classList.toggle('active', tabName === 'login');
  document.getElementById('user-register-form').classList.toggle('active', tabName === 'register');
  document.getElementById('guest-track-panel').classList.toggle('active', tabName === 'track');
}

function switchUserDashTab(tabName) {
  document.querySelectorAll('[data-udash-tab]').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-udash-tab') === tabName);
  });
  ['orders', 'payments', 'tracking', 'support', 'profile'].forEach((t) => {
    document.getElementById('udash-' + t).classList.toggle('active', t === tabName);
  });
}

/* ==========================================================================
   Quick Contact / Support Inquiry Form
   ========================================================================== */
function initQuickSupportForm() {
  const form = document.getElementById('quick-support-form');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const db = loadDB();
    const user = getLoggedInUser(db);
    const ticket = {
      id: 'TCK-' + db.meta.nextTicketNum++,
      userId: user ? user.id : null,
      customerName: document.getElementById('sup-name').value.trim(),
      customerPhone: document.getElementById('sup-phone').value.trim(),
      orderId: 'Website Inquiry',
      subject: document.getElementById('sup-subject').value.trim(),
      message: document.getElementById('sup-message').value.trim(),
      status: 'Open',
      adminReply: '',
      createdAt: new Date().toLocaleString()
    };
    db.tickets.unshift(ticket);
    saveDB(db);

    if (db.telegram?.sendOnSupport) {
      await sendTelegramMessage(
        db,
        `<b>📩 WEBSITE INQUIRY (${escapeHtml(ticket.id)})</b>\n<b>Name:</b> ${escapeHtml(ticket.customerName)}\n<b>Phone:</b> ${escapeHtml(ticket.customerPhone)}\n<b>Subject:</b> ${escapeHtml(ticket.subject)}\n<b>Message:</b> ${escapeHtml(ticket.message)}`,
        { type: 'Inquiry', orderId: ticket.id }
      );
    }

    form.reset();
    showToast(`Inquiry ${ticket.id} sent! Our team will contact you shortly.`, 'success');
  });
}

/* ==========================================================================
   Bootstrap & Cross-Tab Sync
   ========================================================================== */
function renderAllStorefront() {
  const db = loadDB();
  renderHomepageContent(db);
  renderServiceCategoryTabs(db);
  renderServices(db);
  renderPackages(db);
  renderReviews(db);
  populateConfigurator(db, true);
  updateNavbarUserButton();
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initModalClosers();
  renderAllStorefront();
  initConfigurator();
  initCheckoutForm();
  initUserPortal();
  initQuickSupportForm();

  // Live sync if Admin Panel modifies services, prices, payments, or order statuses in another tab
  window.addEventListener('storage', (e) => {
    if (e.key === DB_KEY) {
      renderAllStorefront();
      refreshUserDashboardIfOpen();
    }
    if (e.key === THEME_KEY) {
      applyTheme(e.newValue);
    }
  });
});
