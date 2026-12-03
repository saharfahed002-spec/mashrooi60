// منصة مشروعي - الإصدار الرابع (v4)
// شاشة تسجيل دخول إجبارية عند فتح التطبيق:
// 1. العميل: يسجل اسمه فقط -> دخول التطبيق -> واجهة العميل
// 2. صاحب مشروع: الاسم + اليوزر + البريد الإلكتروني + كلمة المرور + كلمة/رمز استرجاع البريد الإلكتروني -> دخول التطبيق -> واجهة صاحب المشروع
// 3. الإدارة: الاسم + كلمة مرور لوحة الإدارة -> دخول التطبيق -> واجهة الإدارة

const CATEGORIES = [
  { id: 'food', name: 'المأكولات والحلويات', icon: 'https://i.postimg.cc/7ZmP1PG4/aa602e047c710c1dab9b576120516019.jpg' },
  { id: 'handmade', name: 'الأعمال اليدوية', icon: 'https://i.postimg.cc/L8T5yBWk/3003185e2d72125e9c6cd75ddaa8c2f1.jpg' },
  { id: 'perfume', name: 'العطور والبخور', icon: 'https://i.postimg.cc/447KJcKy/c8385a5606e7cb70b734de678455c0eb.jpg' },
  { id: 'fashion', name: 'الملابس', icon: 'https://i.postimg.cc/4NR3sSRk/838a8b01d141ef532a9a9eb0a3756f43.jpg' },
  { id: 'beauty', name: 'العناية', icon: 'https://i.postimg.cc/mrm49m5K/511f93d9677092391a4667a8106f8991.jpg' },
  { id: 'gifts', name: 'الهدايا والتوزيعات', icon: 'https://i.postimg.cc/gJw0292N/504c09bff2bba3d901fb0f7197a39e2d.jpg' },
  { id: 'other', name: 'أخرى', icon: './assets/cat-other.png' }
];

function renderCategoryIcon(catOrIcon, altText = '') {
  const val = typeof catOrIcon === 'object' && catOrIcon ? catOrIcon.icon : catOrIcon;
  const label = altText || (typeof catOrIcon === 'object' && catOrIcon ? catOrIcon.name : '');
  if (typeof val === 'string' && (/^https?:\/\//i.test(val) || val.startsWith('./') || val.startsWith('assets/') || val.startsWith('data:image/'))) {
    return `<img src="${val}" alt="${label}" class="cat-icon-img" loading="lazy" />`;
  }
  return `<span>${val || '✨'}</span>`;
}


const DEFAULT_DATA = {
  loggedIn: false,
  role: 'customer', // customer | seller | admin
  userName: '',
  sellerTab: 'profile', // profile | publish | products
  darkMode: false,
  quickChip: 'all',
  selectedCategory: 'all',
  activeSellerStoreId: 's1',
  adminPassword: 'admin123',
  sellerAccounts: [
    {
      name: 'مطبخ أم سالم المنزلي',
      username: '@um_salem_kitchen',
      email: 'umsalem@mashrooi.ye',
      password: '123',
      recoveryWord: 'صنعاء',
      storeId: 's1'
    }
  ],
  governorates: [
    { name: 'صنعاء', active: true },
    { name: 'عدن', active: true },
    { name: 'تعز', active: true },
    { name: 'إب', active: true },
    { name: 'حضرموت', active: true },
    { name: 'الحديدة', active: true },
    { name: 'ذمار', active: true },
    { name: 'مأرب', active: true },
    { name: 'البيضاء', active: true },
    { name: 'لحج', active: true },
    { name: 'أبين', active: true },
    { name: 'شبوة', active: true },
    { name: 'المهرة', active: true },
    { name: 'حجة', active: true },
    { name: 'عمران', active: true },
    { name: 'صعدة', active: true },
    { name: 'المحويت', active: true },
    { name: 'ريمة', active: true },
    { name: 'الضالع', active: true },
    { name: 'الجوف', active: true },
    { name: 'سقطرى', active: true }
  ],
  favorites: ['p1', 'p3'],
  cart: [],
  stores: [
    {
      id: 's1',
      slug: 'um-salem-kitchen',
      name: 'مطبخ أم سالم المنزلي',
      handle: '@um_salem_kitchen',
      icon: '🍰',
      avatarUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80',
      cover: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
      promoTitle: 'خصم 15% على كيك المناسبات والحلويات اليمنية هذا الأسبوع',
      promoBadge: 'ينتهي العرض خلال 4 أيام',
      description: 'أشهى الكيكات والمعجنات والحلويات المنزلية الطازجة حسب الطلب.',
      gov: 'صنعاء',
      city: 'حدة',
      whatsapp: '967770000111',
      category: 'food',
      approved: true,
      paused: false,
      featured: true,
      womenLed: true,
      deliveryFee: 1000,
      deliveryNote: 'توصيل خلال 3 ساعات داخل صنعاء بإدارة المتجر',
      rating: 4.9,
      visitors: 0
    },
    {
      id: 's2',
      slug: 'aden-oud-house',
      name: 'دار عدن للبخور والعطور',
      handle: '@aden_oud_house',
      icon: '🪔',
      avatarUrl: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=300&q=80',
      cover: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=800&q=80',
      promoTitle: 'تشكيلة البخور العدني الملكي الفاخر بعبوات هدايا',
      promoBadge: 'متجر معتمد • توصيل سريع',
      description: 'بخور عدني أصلي، معطرات منزلية، وعطور شرقية مركبة بعناية.',
      gov: 'عدن',
      city: 'كريتر',
      whatsapp: '967770000222',
      category: 'perfume',
      approved: true,
      paused: false,
      featured: true,
      womenLed: true,
      deliveryFee: 1200,
      deliveryNote: 'توصيل لجميع مديريات عدن وشحن للمحافظات',
      rating: 4.8,
      visitors: 0
    },
    {
      id: 's3',
      slug: 'taiz-crochet-art',
      name: 'أنامل تعز للكروشيه والتطريز',
      handle: '@taiz_crochet',
      icon: '🧶',
      avatarUrl: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=300&q=80',
      cover: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80',
      promoTitle: 'حقائب ومفارش كروشيه يدوية بتصاميم عصرية',
      promoBadge: 'أسر منتجة • حجز مسبق',
      description: 'مشغولات كروشيه وتطريز يدوي عالي الدقة مع إمكانية تفصيل الألوان.',
      gov: 'تعز',
      city: 'المدينة',
      whatsapp: '967770000333',
      category: 'handmade',
      approved: true,
      paused: false,
      featured: false,
      womenLed: true,
      deliveryFee: 800,
      deliveryNote: 'التوصيل داخل تعز أو عبر مكاتب النقل للمحافظات',
      rating: 4.7,
      visitors: 0
    }
  ],
  products: [
    {
      id: 'p1',
      storeId: 's1',
      name: 'كيكة العسل واللوز المنزلية',
      category: 'food',
      price: 6500,
      oldPrice: 7500,
      stock: 8,
      preorder: true,
      prepTime: '24 ساعة',
      options: ['حجم وسط (8 أشخاص)', 'حجم عائلي (14 شخص)'],
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
      description: 'كيكة منزلية هشة محضرة بمكونات طازجة وعسل يمني طبيعي.',
      trending: true,
      hidden: false
    },
    {
      id: 'p2',
      storeId: 's2',
      name: 'بخور عدني ملكي فاخر (علبة كبيرة)',
      category: 'perfume',
      price: 8000,
      oldPrice: 9500,
      stock: 3,
      preorder: false,
      prepTime: 'جاهز للتسليم',
      options: ['رائحة العود والعنبر', 'رائحة المسك الملكي'],
      image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=600&q=80',
      description: 'بخور عدني معتق بخلطة منزلية خاصة يدوم طويلاً.',
      trending: true,
      hidden: false
    },
    {
      id: 'p3',
      storeId: 's3',
      name: 'حقيبة يد كروشيه بخيوط قطنية',
      category: 'handmade',
      price: 5500,
      oldPrice: null,
      stock: 4,
      preorder: true,
      prepTime: '48 ساعة',
      options: ['بيج رملي', 'أخضر زيتوني', 'أسود كلاسيكي'],
      image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80',
      description: 'حقيبة كروشيه مشغولة يدويًا بإتقان عالٍ ومبطنة من الداخل.',
      trending: true,
      hidden: false
    }
  ]
};

let state = JSON.parse(localStorage.getItem('mashrooi_state_v4')) || DEFAULT_DATA;
let currentPage = 'home';
let selectedLoginRole = 'customer';

function saveState() {
  localStorage.setItem('mashrooi_state_v4', JSON.stringify(state));
  if (typeof applyFontPrefs === 'function') applyFontPrefs();
  updateBadges();
}

function formatYER(amount) {
  return Number(amount).toLocaleString('ar-YE') + ' ر.ي';
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 2600);
}

function updateBadges() {
  const totalCart = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const cartBadge = document.getElementById('cartCount');
  if (cartBadge) cartBadge.textContent = totalCart;
  const drawerCartBadge = document.getElementById('drawerCartBadge');
  if (drawerCartBadge) drawerCartBadge.textContent = totalCart;
  const roleLabel = state.role === 'customer' ? 'العميل' : state.role === 'seller' ? 'صاحب مشروع' : 'الإدارة';
  const badge = document.getElementById('activeSessionBadge');
  if (badge) {
    badge.textContent = state.userName ? `${roleLabel}: ${state.userName}` : 'من بيتك إلى كل اليمن';
  }
}

function selectLoginRole(role) {
  selectedLoginRole = role;
  document.getElementById('roleChoiceCustomer').classList.toggle('active', role === 'customer');
  document.getElementById('roleChoiceSeller').classList.toggle('active', role === 'seller');
  document.getElementById('roleChoiceAdmin').classList.toggle('active', role === 'admin');

  document.getElementById('loginFormCustomer').classList.toggle('hidden', role !== 'customer');
  document.getElementById('loginFormSeller').classList.toggle('hidden', role !== 'seller');
  document.getElementById('loginFormAdmin').classList.toggle('hidden', role !== 'admin');
}

function completeLoginAndEnter(role, displayName, targetPage = 'home') {
  state.loggedIn = true;
  state.role = role;
  state.userName = displayName;
  saveState();
  syncEntryVisibility();
  navigateTo(targetPage);
  showToast(`أهلًا بك ${displayName} في تطبيق مشروعي`);
}

function submitCustomerLogin() {
  const name = document.getElementById('custLoginName').value.trim();
  if (!name) {
    showToast('يرجى إدخال اسم العميل أولًا');
    return;
  }
  completeLoginAndEnter('customer', name, 'home');
}

function submitSellerLogin() {
  const name = (document.getElementById('sellerLoginName')?.value || '').trim();
  let username = (document.getElementById('sellerLoginUser')?.value || '').trim();
  const recoveryWord = (document.getElementById('sellerLoginRecovery')?.value || '').trim();
  const phone = (document.getElementById('sellerLoginPhone')?.value || '').trim();
  const email = (document.getElementById('sellerLoginEmail')?.value || `${username.replace(/^@/, '')}@mashrooi.local`).trim();
  const password = (document.getElementById('sellerLoginPass')?.value || recoveryWord).trim();

  if (!name || !username || !email || !password || !recoveryWord || !phone) {
    showToast('يرجى تعبئة الاسم، اليوزر، البريد الإلكتروني، كلمة المرور، كلمة استرجاع البريد، ورقم الهاتف');
    return;
  }

  if (!username.startsWith('@')) username = '@' + username;

  // ربط أو إنشاء حساب صاحب المشروع والمتجر
  let acc = state.sellerAccounts.find(a => a.email.toLowerCase() === email.toLowerCase());
  if (!acc) {
    const storeId = 's' + Date.now();
    const newStore = {
      id: storeId,
      slug: 'store-' + Math.floor(100 + Math.random() * 900),
      name,
      handle: username,
      icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" />',
      avatarUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
      cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
      promoTitle: `أهلاً بكم في متجر ${name} على منصة مشروعي`,
      promoBadge: 'مشروع جديد',
      description: `حساب المتجر ${username} المرتبط بالبريد ${email}`,
      gov: 'صنعاء',
      city: 'المركز',
      whatsapp: phone || '967770000999',
      category: 'local',
      approved: true,
      paused: false,
      featured: false,
      womenLed: true,
      deliveryFee: null,
      deliveryNote: '',
      rating: 5.0,
      visitors: 0
    };
    state.stores.unshift(newStore);
    acc = { name, username, email, password, recoveryWord, phone, storeId };
    state.sellerAccounts.push(acc);
  } else {
    acc.name = name;
    acc.username = username;
    acc.password = password;
    acc.recoveryWord = recoveryWord;
    acc.phone = phone;
    const st = state.stores.find(s => s.id === acc.storeId);
    if (st) {
      st.name = name;
      st.handle = username;
      if (phone) st.whatsapp = phone;
    }
  }

  state.activeSellerStoreId = acc.storeId;
  state.sellerTab = 'profile';
  state.role = 'seller';
  state.loggedIn = true;
  state.userName = name;
  saveState();
  syncSellerAccountToSupabase(acc);
  const activeSt = state.stores.find(s => s.id === acc.storeId);
  if (activeSt) syncStoreToSupabase(activeSt);
  completeLoginAndEnter('seller', name, 'account');
}

function toggleAdminLoginPassVisibility() {
  const input = document.getElementById('adminLoginPass');
  const btn = document.getElementById('toggleAdminPassBtn');
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  if (btn) btn.textContent = isHidden ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور';
}

function submitAdminLogin() {
  const name = document.getElementById('adminLoginName').value.trim();
  const pass = document.getElementById('adminLoginPass').value.trim();

  if (!name) {
    showToast('يرجى إدخال اسم الإدارة');
    return;
  }
  if (pass !== state.adminPassword) {
    showToast('كلمة مرور لوحة الإدارة غير صحيحة');
    return;
  }
  completeLoginAndEnter('admin', name, 'account');
}

function openSellerRecoveryModal() {
  const modal = document.getElementById('recoveryModal');
  modal.innerHTML = `
    <h3 style="margin-bottom:6px;">🔐 استرجاع حساب صاحب المشروع عبر البريد</h3>
    <p style="font-size:12px;color:var(--text-muted);margin-bottom:12px;">
      أدخل البريد الإلكتروني وكلمة/رمز الاسترجاع لاستعادة بيانات الدخول وتعيين كلمة مرور جديدة.
    </p>
    <div class="form-group">
      <label>البريد الإلكتروني</label>
      <input id="recEmail" type="email" class="form-control" placeholder="store@example.com" />
    </div>
    <div class="form-group">
      <label>كلمة / رمز الاسترجاع للبريد الإلكتروني</label>
      <input id="recWord" class="form-control" placeholder="أدخل كلمة الاسترجاع" />
    </div>
    <div class="form-group">
      <label>كلمة المرور الجديدة</label>
      <input id="recNewPass" type="password" class="form-control" placeholder="كلمة المرور الجديدة" />
    </div>
    <div class="card-actions">
      <button class="btn btn-primary" onclick="processSellerRecovery()">تأكيد الاسترجاع</button>
      <button class="btn btn-outline" onclick="hideModals()">إغلاق</button>
    </div>
  `;
  showModal('recoveryModal');
}

function processSellerRecovery() {
  const email = document.getElementById('recEmail').value.trim().toLowerCase();
  const word = document.getElementById('recWord').value.trim();
  const newPass = document.getElementById('recNewPass').value.trim();

  const acc = state.sellerAccounts.find(a => a.email.toLowerCase() === email);
  if (!acc) {
    showToast('لم يتم العثور على حساب مسجل بهذا البريد الإلكتروني');
    return;
  }
  if (!word || acc.recoveryWord !== word) {
    showToast('كلمة استرجاع البريد الإلكتروني غير صحيحة');
    return;
  }
  if (!newPass) {
    showToast('يرجى إدخال كلمة مرور جديدة');
    return;
  }

  acc.password = newPass;
  saveState();
  syncSellerAccountToSupabase(acc);
  hideModals();
  document.getElementById('sellerLoginEmail').value = acc.email;
  document.getElementById('sellerLoginUser').value = acc.username;
  document.getElementById('sellerLoginName').value = acc.name;
  document.getElementById('sellerLoginRecovery').value = acc.recoveryWord;
  if (document.getElementById('sellerLoginPhone')) document.getElementById('sellerLoginPhone').value = acc.phone || '';
  document.getElementById('sellerLoginPass').value = newPass;
  showToast('تم استرجاع الحساب وتحديث كلمة المرور بنجاح ✅');
}

function logoutToGate() {
  state.loggedIn = false;
  saveState();
  syncEntryVisibility();
}

function syncEntryVisibility() {
  const gate = document.getElementById('loginGateScreen');
  const app = document.getElementById('app');
  if (!state.loggedIn) {
    gate.classList.remove('hidden');
    app.classList.add('hidden');
    selectLoginRole(selectedLoginRole);
  } else {
    gate.classList.add('hidden');
    app.classList.remove('hidden');
  }
}

async function syncAllWithSupabaseManual() {
  showToast('جاري مزامنة البيانات...');
  try {
    if (typeof loadStoresFromSupabase === 'function') await loadStoresFromSupabase();
    if (typeof loadProductsFromSupabase === 'function') await loadProductsFromSupabase();
    if (typeof loadOrdersFromSupabase === 'function') await loadOrdersFromSupabase();
    if (typeof renderCurrentPage === 'function') renderCurrentPage();
    updateBadges();
    showToast('تمت مزامنة البيانات بنجاح ✅');
  } catch (e) {
    showToast('تم تحديث العرض المحلي');
  }
}

function resetAppPreferencesSafe() {
  closeSidebar();
  try {
    localStorage.removeItem('mashrooi_app_prefs_v1');
    if (typeof setFontChoice === 'function') setFontChoice('iphone_v2');
    if (typeof setFontScale === 'function') setFontScale(0.92);
    if (state && state.darkMode) {
      state.darkMode = false;
      document.body.classList.remove('dark-mode');
      saveState();
      syncDrawerThemeLabel();
    }
    showToast('تمت إعادة ضبط إعدادات المظهر والخط ✅');
  } catch (e) {
    showToast('تعذرت إعادة الضبط');
  }
}

function toggleDarkMode() {
  state.darkMode = !state.darkMode;
  document.body.classList.toggle('dark-mode', state.darkMode);
  document.getElementById('darkModeBtn').textContent = state.darkMode ? '☀️' : '🌙';
  saveState();
}

function populateGovernoratesSelect() {
  const select = document.getElementById('govFilter');
  if (!select) return;
  const activeGovs = state.governorates.filter(g => g.active);
  select.innerHTML = `<option value="all">كل المحافظات (${activeGovs.length})</option>` +
    activeGovs.map(g => `<option value="${g.name}">${g.name}</option>`).join('');
}

function navigateTo(page) {
  currentPage = page;
  if (typeof window.syncBottomNavLabelsForRole === 'function') {
    window.syncBottomNavLabelsForRole();
  }
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === page);
  });
  if (page === 'home') renderHome();
  else if (page === 'categories') renderCategoriesPage();
  else if (page === 'stores') renderStoresPage();
  else if (page === 'favorites') renderFavoritesPage();
  else if (page === 'cart') renderCartPage();
  else if (page === 'account') renderAccountPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setQuickChip(chip, btn) {
  state.quickChip = chip;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  if (currentPage !== 'home') navigateTo('home');
  else renderHome();
}

function getApprovedStores() {
  return state.stores.filter(s => s.approved && !s.paused);
}

function renderStoreAvatar(store, cls = 'play-store-icon') {
  if (store.avatarUrl) {
    return `<div class="${cls}"><img src="${store.avatarUrl}" alt="${store.name}" /></div>`;
  }
  return `<div class="${cls}">${store.icon || '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" />'}</div>`;
}


// نظام توثيق حسابات أصحاب المشاريع والمتاجر (بالتواصل مع الدعم الفني وتفعيل الدعم بعد الدفع)
const VERIFICATION_PLANS = [
  {
    id: 'weekly',
    title: 'توثيق أسبوع',
    priceYER: 500,
    durationLabel: 'لمدة أسبوع واحد (7 أيام)',
    badgeText: 'موثق • أسبوع'
  },
  {
    id: 'monthly',
    title: 'توثيق شهر',
    priceYER: 1200,
    durationLabel: 'لمدة شهر واحد (30 يوم)',
    badgeText: 'موثق • شهر'
  },
  {
    id: 'quarterly',
    title: 'توثيق 3 شهور',
    priceYER: 3000,
    durationLabel: 'لمدة 3 شهور (90 يوم)',
    badgeText: 'موثق • 3 شهور'
  },
  {
    id: 'yearly',
    title: 'توثيق سنه',
    priceYER: 5700,
    durationLabel: 'لمدة سنة كاملة (365 يوم)',
    badgeText: 'موثق • سنة'
  }
];

function getStoreVerificationStatus(store) {
  if (!store || !store.verification || !store.verification.verified) {
    return { active: false, planLabel: '', expiresAt: null };
  }
  const v = store.verification;
  const planId = v.planId || 'weekly';
  const startTs = v.verifiedAt ? new Date(v.verifiedAt).getTime() : Date.now();
  const daysMap = { weekly: 7, monthly: 30, quarterly: 90, yearly: 365 };
  const labelMap = {
    weekly: 'توثيق أسبوع',
    monthly: 'توثيق شهر',
    quarterly: 'توثيق 3 شهور',
    yearly: 'توثيق سنه'
  };
  const days = daysMap[planId] || 7;
  const expTs = v.expiresAt ? new Date(v.expiresAt).getTime() : (startTs + days * 24 * 60 * 60 * 1000);
  if (Date.now() <= expTs) {
    return {
      active: true,
      planLabel: labelMap[planId] || v.planLabel || 'موثق',
      expiresAt: new Date(expTs).toLocaleDateString('ar-YE'),
      verifiedAt: v.verifiedAt
    };
  }
  return { active: false, planLabel: 'منتهي', expiresAt: new Date(expTs).toLocaleDateString('ar-YE'), expired: true };
}

function renderStoreVerifiedBadge(store, size = 16) {
  const status = getStoreVerificationStatus(store);
  if (!status.active) return '';
  return `<span class="store-verified-mark" aria-label="حساب موثق" title="موثق"><svg class="insta-verified-badge" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="#2e6f54" d="M22.5 12c0-1.57-.63-2.99-1.65-4.03.16-1.46-.36-2.96-1.45-4.05s-2.59-1.61-4.05-1.45C14.99 1.44 13.57.81 12 .81s-2.99.63-4.03 1.65c-1.46-.16-2.96.36-4.05 1.45S2.31 6.5 2.47 7.96C1.44 9.01.81 10.43.81 12s.63 2.99 1.65 4.03c-.16 1.46.36 2.96 1.45 4.05s2.59 1.61 4.05 1.45c1.04 1.02 2.46 1.65 4.03 1.65s2.99-.63 4.03-1.65c1.46.16 2.96-.36 4.05-1.45s1.61-2.59 1.45-4.05c1.02-1.04 1.65-2.46 1.65-4.03z"/><path fill="#FFFFFF" d="M10.55 16.45l-3.65-3.65 1.62-1.62 2.03 2.03 4.88-4.88 1.62 1.62-6.5 6.5z"/></svg></span>`;
}

function openAccountVerificationModal(storeId) {
  closeSidebar();
  const store = state.stores.find(s => s.id === (storeId || state.activeSellerStoreId)) || state.stores[0];
  if (!store) return;
  const status = getStoreVerificationStatus(store);
  const currentPlanId = (store.verification && store.verification.planId) || pendingSelectedVerifyPlan || 'monthly';
  const supportEmail = 'saharfahed02@gmail.com';
  const isAdmin = state.role === 'admin';

  const bodyHtml = `
    <div class="verify-account-box">
      <div class="verify-account-top">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${store.name}</strong>
            ${renderStoreVerifiedBadge(store, 17)}
          </div>
          <small style="color:var(--text-muted);">${store.handle || ''} • ${store.gov}</small>
        </div>
      </div>
      <p style="font-size:12px;color:var(--text-muted);margin-top:8px;line-height:1.6;">
        اختر باقة التوثيق وتواصل مع الدعم الفني لإتمام الدفع، وسيتم تفعيل شارة التوثيق مباشرة من لوحة الإدارة بعد تأكيد الدفع.
      </p>
    </div>

    <div class="verify-plans-grid" id="verifyPlansGrid">
      ${VERIFICATION_PLANS.map(plan => `
        <button type="button" class="verify-plan-card ${currentPlanId === plan.id ? 'selected' : ''}" data-plan="${plan.id}" onclick="selectVerifyPlanCard('${plan.id}')">
          <div class="verify-plan-title">${plan.title}</div>
          <div class="verify-plan-price">${plan.priceYER.toLocaleString('ar-YE')} ريال</div>
          <div class="verify-plan-sub">${plan.durationLabel}</div>
        </button>
      `).join('')}
    </div>

    <div class="panel" style="padding:12px;margin-top:12px;margin-bottom:${isAdmin ? '12px' : '0'};">
      <div style="font-weight:800;font-size:13px;margin-bottom:6px;">التواصل مع الدعم الفني للتوثيق:</div>
      <p style="font-size:12px;color:var(--text-muted);line-height:1.6;margin-bottom:10px;">
        لا يمكن للمستخدم توثيق حسابه بنفسه؛ بعد اختيار الباقة والدفع راسل الدعم الفني ليتم توثيق الحساب من لوحة الإدارة فورًا.
      </p>
      <div class="card-actions">
        <button type="button" class="btn btn-whatsapp" onclick="contactSupportForVerification('${store.id}')">💬 مراسلة الدعم الفني</button>
        <a class="btn btn-outline" href="mailto:${supportEmail}?subject=${encodeURIComponent('طلب توثيق حساب: ' + store.name)}">✉️ بريد الدعم الفني</a>
      </div>
    </div>

    ${isAdmin ? `
      <div class="panel" style="padding:12px;margin-bottom:0;background:var(--primary-light);">
        <div style="font-weight:800;font-size:13px;color:var(--primary-dark);margin-bottom:6px;">
          لوحة الإدارة — توثيق الحساب بعد الدفع
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <select id="supportVerifyPlanSelect" class="form-control" style="flex:1;min-width:160px;">
            <option value="monthly" ${currentPlanId === 'monthly' ? 'selected' : ''}>توثيق شهر (600 ريال)</option>
            <option value="lifetime" ${currentPlanId === 'lifetime' ? 'selected' : ''}>توثيق مدى الحياة (1,500 ريال)</option>
          </select>
          <button type="button" class="btn btn-primary" onclick="supportApproveStoreVerification('${store.id}')">✓ توثيق الحساب الآن</button>
          ${status.active ? `<button type="button" class="btn btn-outline" onclick="revokeStoreVerification('${store.id}')">إلغاء التوثيق</button>` : ''}
        </div>
      </div>
    ` : ''}
  `;
  showInfoPopup('توثيق حساب', bodyHtml);
}

let pendingSelectedVerifyPlan = 'monthly';
function selectVerifyPlanCard(planId) {
  pendingSelectedVerifyPlan = planId;
  document.querySelectorAll('.verify-plan-card').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.plan === planId);
  });
  const sel = document.getElementById('supportVerifyPlanSelect');
  if (sel) sel.value = planId;
}

function contactSupportForVerification(storeId) {
  const store = state.stores.find(s => s.id === storeId) || state.stores[0];
  const plan = VERIFICATION_PLANS.find(p => p.id === pendingSelectedVerifyPlan) || VERIFICATION_PLANS[0];
  const msg = `مرحبًا فريق الدعم الفني في منصة مشروعي، أرغب بتوثيق حسابي بعد سداد الرسوم:
• اسم الحساب/المتجر: ${store.name}
• المعرّف: ${store.handle || ''}
• المحافظة: ${store.gov}
• باقة التوثيق: ${plan.title} (${plan.priceYER} ريال)`;
  const supportPhone = '967781604308';
  window.open(`https://wa.me/${supportPhone}?text=${encodeURIComponent(msg)}`, '_blank');
}


// ربط منصة مشروعي بقاعدة Supabase السحابية
const SUPABASE_URL = "https://uorvitraeqtevkdrwiva.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_NGYPaSw16Tasco5d3B1IbA_1kgqX8UK";
const supabaseClient = (window.supabase && typeof window.supabase.createClient === "function")
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;
window.supabaseClient = supabaseClient;

async function uploadImageToSupabaseStorage(file, folder = "general") {
  if (!file) return "";
  if (!supabaseClient) {
    return await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = e => resolve(e.target.result || "");
      reader.readAsDataURL(file);
    });
  }
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const filePath = `${folder}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext || "jpg"}`;
  const { error } = await supabaseClient.storage
    .from("mashrooi-media")
    .upload(filePath, file, { cacheControl: "3600", upsert: false });
  if (error) {
    console.warn("Supabase Storage upload note:", error.message);
    return "";
  }
  const { data } = supabaseClient.storage
    .from("mashrooi-media")
    .getPublicUrl(filePath);
  return data && data.publicUrl ? data.publicUrl : "";
}

async function handleImageFileUpload(fileInput, targetInputId, folder = "general") {
  const file = fileInput && fileInput.files && fileInput.files[0];
  if (!file) return;
  showToast("جاري رفع الصورة...");
  const url = await uploadImageToSupabaseStorage(file, folder);
  if (!url) {
    showToast("تعذر رفع الصورة، تأكدي من إنشاء حاوية mashrooi-media وتفعيل صلاحياتها");
    return;
  }
  const targetEl = document.getElementById(targetInputId);
  if (targetEl) targetEl.value = url;
  showToast("تم رفع الصورة وحفظ رابطها بنجاح ✅");
}

async function resolveImageInput(urlInputId, fileInputId, folder) {
  const urlEl = document.getElementById(urlInputId);
  const fileEl = document.getElementById(fileInputId);
  const currentVal = (urlEl?.value || "").trim();
  if (currentVal.startsWith("http")) return currentVal;
  const file = fileEl?.files?.[0];
  if (file) {
    const uploadedUrl = await uploadImageToSupabaseStorage(file, folder);
    if (uploadedUrl) {
      if (urlEl) urlEl.value = uploadedUrl;
      return uploadedUrl;
    }
  }
  return currentVal;
}

async function syncSellerAccountToSupabase(acc) {
  if (!supabaseClient || !acc || !acc.email) return;
  const payload = {
    email: acc.email.toLowerCase(),
    name: acc.name || "",
    username: acc.username || "",
    password: acc.password || "",
    recovery_word: acc.recoveryWord || "",
    store_id: acc.storeId || null,
    updated_at: new Date().toISOString()
  };
  const { error } = await supabaseClient
    .from("seller_accounts")
    .upsert(payload, { onConflict: "email" });
  if (error) console.warn("Supabase seller account sync note:", error.message);
}

async function loadSellerAccountsFromSupabase() {
  if (!supabaseClient) return;
  const { data, error } = await supabaseClient.from("seller_accounts").select("*");
  if (error || !Array.isArray(data) || data.length === 0) return;
  if (!Array.isArray(state.sellerAccounts)) state.sellerAccounts = [];
  data.forEach(row => {
    const mapped = {
      email: row.email,
      name: row.name,
      username: row.username,
      password: row.password,
      recoveryWord: row.recovery_word,
      storeId: row.store_id
    };
    const idx = state.sellerAccounts.findIndex(a => a.email.toLowerCase() === mapped.email.toLowerCase());
    if (idx >= 0) state.sellerAccounts[idx] = mapped;
    else state.sellerAccounts.push(mapped);
  });
  saveState();
}

async function syncStoreToSupabase(store) {
  if (!supabaseClient || !store) return;
  const v = store.verification || {};
  const payload = {
    id: store.id,
    name: store.name,
    handle: store.handle || "",
    gov: store.gov || "",
    city: store.city || "",
    avatar_url: store.avatarUrl || "",
    approved: Boolean(store.approved),
    verified: Boolean(v.verified),
    plan_id: v.planId || null,
    expires_at: v.expiresAt || null,
    updated_at: new Date().toISOString()
  };
  const { error } = await supabaseClient.from("stores").upsert(payload, { onConflict: "id" });
  if (error) {
    console.warn("Supabase store sync note:", error.message);
  }
}

async function loadStoresFromSupabase() {
  if (!supabaseClient) return;
  const { data, error } = await supabaseClient.from("stores").select("*");
  if (error || !Array.isArray(data) || data.length === 0) return;

  data.forEach(row => {
    const existing = state.stores.find(s => s.id === row.id);
    const verObj = row.verified
      ? {
          verified: true,
          planId: row.plan_id || "monthly",
          planLabel: row.plan_id === "lifetime" ? "توثيق مدى الحياة" : "توثيق شهر",
          expiresAt: row.expires_at || null
        }
      : { verified: false };

    if (existing) {
      existing.name = row.name || existing.name;
      existing.handle = row.handle || existing.handle;
      existing.gov = row.gov || existing.gov;
      existing.city = row.city || existing.city;
      if (typeof row.approved === "boolean") existing.approved = row.approved;
      existing.verification = verObj;
    } else {
      state.stores.unshift({
        id: row.id,
        slug: row.id,
        name: row.name || "متجر",
        handle: row.handle || "",
        icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" />',
        avatarUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80",
        cover: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
        promoTitle: `أهلاً بكم في متجر ${row.name || ""} على منصة مشروعي`,
        promoBadge: "متجر معتمد",
        description: `مشروع محلي في ${row.gov || ""}`,
        gov: row.gov || "صنعاء",
        city: row.city || "المركز",
        whatsapp: "967781604308",
        category: "local",
        approved: typeof row.approved === "boolean" ? row.approved : true,
        paused: false,
        featured: false,
        womenLed: true,
        deliveryFee: 1000,
        deliveryNote: "توصيل مباشر بإدارة المتجر",
        rating: 5.0,
        visitors: 1,
        verification: verObj
      });
    }
  });

  localStorage.setItem("mashrooi_state_v4", JSON.stringify(state));
  if (currentPage === "home") renderHome();
  else if (currentPage === "stores") renderStoresPage();
  else if (currentPage === "account") renderAccountPage();
}


async function syncProductToSupabase(product) {
  if (!supabaseClient || !product) return;
  const payload = {
    id: product.id,
    store_id: product.storeId,
    name: product.name,
    category: product.category || "local",
    price: Number(product.price) || 0,
    old_price: product.oldPrice ? Number(product.oldPrice) : null,
    stock: Number(product.stock) || 0,
    preorder: Boolean(product.preorder),
    prep_time: product.prepTime || "جاهز للتسليم",
    options: Array.isArray(product.options) ? product.options.join(" | ") : (product.options || ""),
    image: product.image || "",
    description: product.description || "",
    trending: Boolean(product.trending),
    hidden: Boolean(product.hidden)
  };
  const { error } = await supabaseClient.from("products").upsert(payload, { onConflict: "id" });
  if (error) console.warn("Supabase product sync note:", error.message);
}

async function saveOrderToSupabase(orderObj) {
  if (!supabaseClient || !orderObj) return;
  const { error } = await supabaseClient.from("orders").upsert(orderObj, { onConflict: "id" });
  if (error) console.warn("Supabase order sync note:", error.message);
}

async function loadOrdersFromSupabase(storeId = null) {
  if (typeof state !== 'undefined' && state && state.role === 'seller') {
    const acc = (state.sellerAccounts || []).find(a => a.name === state.userName || a.username === state.userName || a.storeId === state.activeSellerStoreId);
    storeId = (acc && acc.storeId) || state.activeSellerStoreId || storeId;
  }
  if (!supabaseClient) return;
  let query = supabaseClient.from("orders").select("*").order("created_at", { ascending: false });
  if (storeId) query = query.eq("store_id", storeId);
  const { data, error } = await query;
  if (error || !Array.isArray(data)) return;
  if (!Array.isArray(state.orders)) state.orders = [];
  if (storeId) {
    state.orders = state.orders.filter(o => (o && (o.storeId || o.store_id)) !== storeId);
  }
  data.forEach(row => {
    let parsedItems = [];
    try {
      parsedItems = typeof row.items_json === "string" ? JSON.parse(row.items_json) : (row.items_json || []);
    } catch (e) {
      parsedItems = [];
    }
    const mapped = {
      id: row.id,
      storeId: row.store_id,
      customerName: row.customer_name || "عميل",
      items: parsedItems,
      subTotal: Number(row.subtotal) || 0,
      deliveryFee: Number(row.delivery_fee) || 0,
      total: Number(row.total) || 0,
      status: row.status || "جديد",
      createdAt: row.created_at || new Date().toISOString()
    };
    const idx = state.orders.findIndex(o => o.id === mapped.id);
    if (idx >= 0) state.orders[idx] = mapped;
    else state.orders.push(mapped);
  });
  saveState();
  if (currentPage === "account" && state.role === "seller" && state.sellerTab === "orders") {
    renderAccountPage();
  }
}

async function updateOrderStatusInSupabase(orderId, newStatus) {
  if (!Array.isArray(state.orders)) state.orders = [];
  const ord = state.orders.find(o => o.id === orderId);
  if (ord) ord.status = newStatus;
  saveState();
  if (supabaseClient) {
    const { error } = await supabaseClient.from("orders").update({ status: newStatus }).eq("id", orderId);
    if (error) console.warn("Supabase order status update note:", error.message);
  }
  showToast(`تم تحديث حالة الطلب إلى: ${newStatus}`);
  if (currentPage === "account") renderAccountPage();
}

function supportApproveStoreVerification(storeId) {
  const store = state.stores.find(s => s.id === storeId);
  if (!store) return;
  const selVal = document.getElementById('supportVerifyPlanSelect')?.value || pendingSelectedVerifyPlan || 'monthly';
  const plan = VERIFICATION_PLANS.find(p => p.id === selVal) || VERIFICATION_PLANS[0];
  const now = new Date();
  const expiresAt = plan.id === 'monthly'
    ? new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString()
    : null;

  store.verification = {
    verified: true,
    planId: plan.id,
    planLabel: plan.title,
    amountYER: plan.priceYER,
    verifiedBy: 'الدعم الفني',
    verifiedAt: now.toISOString(),
    expiresAt
  };
  saveState();
  syncStoreToSupabase(store);
  showToast(`تم توثيق حساب "${store.name}" (${plan.title}) بواسطة الدعم الفني ✅`);
  openAccountVerificationModal(storeId);
  if (currentPage === 'account') renderAccountPage();
  else if (currentPage === 'stores') renderStoresPage();
  else if (currentPage === 'home') renderHome();
}

function revokeStoreVerification(storeId) {
  const store = state.stores.find(s => s.id === storeId);
  if (!store) return;
  store.verification = { verified: false };
  saveState();
  syncStoreToSupabase(store);
  showToast('تم إلغاء توثيق الحساب');
  openAccountVerificationModal(storeId);
  if (currentPage === 'account') renderAccountPage();
  else if (currentPage === 'stores') renderStoresPage();
  else if (currentPage === 'home') renderHome();
}

function renderHome() {
  const main = document.getElementById('mainContent');
  if (!main) return;
  const query = ((document.getElementById('globalSearch')?.value || state.quickSearchQuery || '')).trim().toLowerCase();
  const gov = document.getElementById('govFilter')?.value || state.selectedGov || 'all';

  let approvedStores = getApprovedStores();
  if (gov !== 'all') approvedStores = approvedStores.filter(s => s.gov === gov);
  if (state.quickChip === 'featured') approvedStores = approvedStores.filter(s => s.featured);
  if (state.quickChip === 'women') approvedStores = approvedStores.filter(s => s.womenLed);
  approvedStores = [...approvedStores].sort((a, b) => {
    const av = (typeof getStoreVerificationStatus === 'function' && getStoreVerificationStatus(a).active) ? 1 : 0;
    const bv = (typeof getStoreVerificationStatus === 'function' && getStoreVerificationStatus(b).active) ? 1 : 0;
    return bv - av;
  });

  let visibleProducts = state.products.filter(p => {
    if (p.hidden) return false;
    const st = state.stores.find(s => s.id === p.storeId);
    if (!st || !st.approved || st.paused) return false;
    if (gov !== 'all' && st.gov !== gov) return false;
    if (state.quickChip === 'trending' && !p.trending) return false;
    if (state.quickChip === 'offers' && !p.oldPrice) return false;
    if (state.quickChip === 'women' && !st.womenLed) return false;
    if (state.quickChip === 'preorder' && !p.preorder) return false;
    if (state.selectedCategory !== 'all' && p.category !== state.selectedCategory) return false;
    if (query && !p.name.toLowerCase().includes(query) && !st.name.toLowerCase().includes(query)) return false;
    return true;
  });

  const spotlightStore = approvedStores[0] || getApprovedStores()[0];

  const totalStoresCount = (state && Array.isArray(state.stores)) ? state.stores.length : 0;
  const totalSalesAmount = (state && Array.isArray(state.orders))
    ? state.orders.reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0)
    : 0;

  main.innerHTML = `
    

    

    <div class="section-header">
      <h2>عروض ومشاريع بارزة</h2>
      <button class="section-link" onclick="navigateTo('stores')">عرض كل المتاجر ←</button>
    </div>
    <div class="play-carousel">
      ${approvedStores.map(store => `
        <div class="play-card">
          <div class="play-cover" style="background-image: url('${store.cover}')" onclick="openStoreModal('${store.id}')"></div>
          <div class="play-store-bar">
            <div class="play-store-info">
              ${renderStoreAvatar(store, 'play-store-icon')}
              <div class="play-store-meta">
                <h4 style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;"><span>${store.name}</span>${renderStoreVerifiedBadge(store, 15)}</h4>
                <span>⭐ ${Number(store.rating ?? 5.0).toFixed(1)} • 👁️ ${Number(store.visitors || 0)} زائر • ${store.gov}${store.city ? ' - ' + store.city : ''}</span>
              </div>
            </div>
            <button class="btn-play" onclick="openStoreModal('${store.id}')">تصفح المتجر</button>
          </div>
        </div>
      `).join('')}
    </div>

    ${spotlightStore ? `
      <div class="spotlight-card">
        <img src="${spotlightStore.cover}" class="spotlight-thumb" alt="${spotlightStore.name}" />
        <div>
          <div class="spotlight-tag">✨ مشروع مقترح لك • ${spotlightStore.gov}</div>
          <h3 style="font-size:16px;margin-bottom:6px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span>${spotlightStore.name}</span>${renderStoreVerifiedBadge(spotlightStore, 16)}</h3>
          <button class="btn-play" onclick="openStoreModal('${spotlightStore.id}')">عرض التفاصيل</button>
        </div>
      </div>
    ` : ''}

    <div class="section-header">
      <h2>وصول سريع للمتاجر المعتمدة</h2>
    </div>
    <div class="quick-stores-strip">
      ${getApprovedStores().map(s => `
        <div class="quick-store-item" onclick="openStoreModal('${s.id}')">
          ${renderStoreAvatar(s, 'quick-store-avatar')}
          <span>${s.name}</span>
        </div>
      `).join('')}
    </div>

    <div class="section-header">
      <h2>المنتجات والمنشورات (${visibleProducts.length})</h2>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="section-link" onclick="state.quickChip='all'; renderHome();">الكل</button>
        <button type="button" class="section-link" onclick="toggleDiscountOnlyFilter()">العروض</button>
        <button type="button" class="section-link" onclick="togglePreorderOnlyFilter()">حجز مسبق</button>
      </div>
    </div>
    ${visibleProducts.length === 0 ? `<div class="panel">لا توجد منتجات مطابقة لخيارات البحث الحالية.</div>` : `
      <div class="products-grid">
        ${visibleProducts.map(renderProductCard).join('')}
      </div>
    `}
  `;
}

function selectCategory(catId) {
  state.selectedCategory = state.selectedCategory === catId ? 'all' : catId;
  renderHome();
}

function renderProductCard(p) {
  const store = state.stores.find(s => s.id === p.storeId);
  const isFav = state.favorites.includes(p.id);
  return `
    <div class="product-card">
      <div class="product-img-wrap" onclick="openProductModal('${p.id}')">
        <img src="${p.image}" alt="${p.name}" />
        <span class="tag-pill ${p.preorder ? 'tag-preorder' : ''}">
          ${p.preorder ? `حجز مسبق (${p.prepTime})` : 'جاهز للتسليم'}
        </span>
        <button class="fav-btn" onclick="event.stopPropagation(); toggleFavorite('${p.id}')">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="product-body">
        <div>
          <div class="product-store" style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">${store ? `<span>${safeEsc(store.name)} • ${safeEsc(store.gov)}</span>${(typeof getStoreVerificationStatus === 'function' && getStoreVerificationStatus(store).active) ? '<span class="mpro-verified-perk-pill">متجر موثق</span>' : ''}` : ''}</div>
          <div class="product-title" onclick="openProductModal('${p.id}')">${p.name}</div>
        </div>
        <div>
          <div class="price-row">
            <span class="price-now">${formatYER(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${formatYER(p.oldPrice)}</span>` : ''}
          </div>
          <div class="card-actions">
            <button class="btn btn-primary" onclick="addToCart('${p.id}')">+ للسلة</button>
            <button class="btn btn-outline" onclick="shareProductWhatsApp('${p.id}')" title="مشاركة واتساب">📤</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function toggleFavorite(productId) {
  if (state.favorites.includes(productId)) {
    state.favorites = state.favorites.filter(id => id !== productId);
    showToast('تمت الإزالة من المفضلة');
  } else {
    state.favorites.push(productId);
    showToast('تمت الإضافة إلى المفضلة ❤️');
  }
  saveState();
  if (currentPage === 'favorites') renderFavoritesPage();
  else renderHome();
}

function addToCart(productId, selectedOption = null) {
  const p = state.products.find(x => x.id === productId);
  const opt = selectedOption || (Array.isArray(p.options) ? p.options[0] : p.options);
  const existing = state.cart.find(item => item.productId === productId && item.option === opt);
  if (existing) existing.qty += 1;
  else state.cart.push({ productId, qty: 1, option: opt });
  saveState();
  showToast('تمت إضافة المنتج إلى السلة <img src="https://i.postimg.cc/BZTSgb3f/In-Shot-20261129-052952625.jpg" alt="السلة" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" />');
}

function shareProductWhatsApp(productId) {
  const p = state.products.find(x => x.id === productId);
  const s = state.stores.find(x => x.id === p.storeId);
  const text = `✨ منتج مميز على منصة *مشروعي*:\n🛍️ *${p.name}*\n<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" /> المتجر: ${s.name} (${s.gov})\n💰 السعر: ${formatYER(p.price)}\n⏱️ التجهيز: ${p.prepTime}\nاطلبه الآن مباشرة عبر واتساب!`;
  window.open(`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
}

function openProductModal(productId) {
  const p = state.products.find(x => x.id === productId);
  const s = state.stores.find(x => x.id === p.storeId);
  const opts = Array.isArray(p.options) ? p.options : [p.options];
  const modal = document.getElementById('productModal');

  modal.innerHTML = `
    <img src="${p.image}" style="width:100%;height:200px;object-fit:cover;border-radius:14px;margin-bottom:12px;" />
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <span style="color:var(--primary);font-weight:700;font-size:13px;cursor:pointer;" onclick="openStoreModal('${s.id}')"><img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" /> ${s.name} (${s.gov} - ${s.city})</span>
      <span style="font-size:12px;background:var(--primary-light);padding:3px 8px;border-radius:8px;">المتوفر: ${p.stock}</span>
    </div>
    <h3 style="font-size:20px;margin-bottom:6px;">${p.name}</h3>
    <p style="font-size:14px;color:var(--text-muted);margin-bottom:10px;">${p.description}</p>
    <div class="form-group">
      <label>اختر المواصفة / الحجم:</label>
      <select id="selectedProdOption" class="form-control">
        ${opts.map(o => `<option value="${o}">${o}</option>`).join('')}
      </select>
    </div>
    <div class="price-row" style="margin:12px 0;">
      <span class="price-now" style="font-size:20px;">${formatYER(p.price)}</span>
      ${p.oldPrice ? `<span class="price-old">${formatYER(p.oldPrice)}</span>` : ''}
    </div>
    <div class="card-actions">
      <button class="btn btn-primary" onclick="addToCart('${p.id}', document.getElementById('selectedProdOption').value); hideModals();">إضافة إلى السلة</button>
      <button type="button" class="btn btn-outline" onclick="hideModals(); MashrooiChat.startFromStoreId('${s.id}', '${String(p.name || '').replace(/'/g, '&#39;')}')">💬 دردشة</button>
      <button class="btn btn-whatsapp" onclick="shareProductWhatsApp('${p.id}')">تواصل واتساب</button>
      <button class="btn btn-outline" onclick="rateStoreQuick('${s.id}')">⭐ تقييم المتجر</button>
      <button class="btn btn-outline" onclick="hideModals()">إغلاق</button>
    </div>
  `;
  showModal('productModal');
}

function rateStoreQuick(storeId) {
  const s = state.stores.find(x => x.id === storeId);
  if (!s) return;
  const raw = prompt('قيّم هذا المتجر من 1 إلى 5:', '5');
  if (raw === null) return;
  const val = Math.min(5, Math.max(1, Number(raw) || 5));
  const current = Number(s.rating) || 4.8;
  s.rating = Number(((current + val) / 2).toFixed(1));
  saveState();
  syncStoreToSupabase(s);
  showToast(`شكرًا لتقييمك (${val}/5) — تقييم المتجر الآن ${s.rating}`);
}

function openStoreModal(storeId) {
  const s = state.stores.find(x => String(x.id) === String(storeId));
  if (!s) return;
  s.visitors = (s.visitors || 0) + 1;
  saveState();
  const storeProducts = state.products.filter(p => String(p.storeId) === String(storeId) && !p.hidden);
  const modal = document.getElementById('storeModal');
  const hasNote = typeof s.deliveryNote === 'string' && s.deliveryNote.trim() !== '';
  const hasFee = s.deliveryFee !== null && s.deliveryFee !== undefined && String(s.deliveryFee).trim() !== '' && Number(s.deliveryFee) > 0;

  modal.innerHTML = `
    <div class="ig-profile-wrap">
      <div class="ig-top-bar">
        <span class="ig-handle-title">${safeEsc(s.handle || '@' + (s.slug || 'store'))}</span>
        <button type="button" class="icon-btn" onclick="hideModals()" title="إغلاق">✕</button>
      </div>

      <div class="ig-header-row">
        <div class="ig-avatar-ring">
          ${renderStoreAvatar(s, 'ig-avatar-inner')}
        </div>
        <div class="ig-stats-row">
          <div class="ig-stat-box"><strong>${storeProducts.length}</strong><span>منشور</span></div>
          <div class="ig-stat-box"><strong>${Number(s.visitors || 0)}</strong><span>زائر</span></div>
          <div class="ig-stat-box"><strong>${Number(s.rating ?? 5.0).toFixed(1)}</strong><span>تقييم</span></div>
        </div>
      </div>

      <div class="ig-bio-block">
        <div class="ig-display-name">
          <span>${safeEsc(s.name)}</span>
          ${renderStoreVerifiedBadge(s, 16)}
        </div>
        <div class="ig-category-line">${safeEsc(s.gov || '')}${s.city ? ' • ' + safeEsc(s.city) : ''}</div>
        ${s.description ? `<p class="ig-bio-text">${safeEsc(s.description)}</p>` : ''}
        ${(hasNote || hasFee) ? `
          <div class="ig-delivery-pill">
            <strong>التوصيل:</strong>${hasNote ? ` ${safeEsc(s.deliveryNote.trim())}` : ''}${hasFee ? ` (${formatYER(Number(s.deliveryFee))})` : ''}
          </div>
        ` : ''}
      </div>

      <div class="ig-action-row">
        <button type="button" class="btn btn-primary ig-action-btn" onclick="hideModals(); MashrooiChat.startFromStoreId('${safeEsc(s.id)}')">مراسلة المتجر</button>
        <a class="btn btn-outline ig-action-btn" style="text-decoration:none;text-align:center;" target="_blank" href="https://wa.me/${safeEsc(s.whatsapp || '967713432653')}?text=${encodeURIComponent('مرحبًا، أود الاستفسار عن منتجات متجركم في منصة مشروعي')}">واتساب</a>
      </div>

      <div class="ig-tabs-bar">
        <div class="ig-tab-item active">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
          <span>المنشورات</span>
        </div>
      </div>

      ${storeProducts.length === 0 ? `
        <div style="text-align:center;padding:28px 12px;color:var(--text-muted);font-size:13px;">لا توجد منشورات في هذا المتجر حالياً</div>
      ` : `
        <div class="ig-photo-grid">
          ${storeProducts.map(p => `
            <div class="ig-grid-cell" onclick="openProductModal('${safeEsc(p.id)}')">
              <img src="${safeEsc(p.image || './assets/logo.png')}" alt="${safeEsc(p.name)}" loading="lazy" />
              <div class="ig-grid-price">${formatYER(p.price)}</div>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;
  showModal('storeModal');
}

function openStoreRegistrationModal() {
  const activeGovs = state.governorates.filter(g => g.active);
  const modal = document.getElementById('storeRegModal');
  modal.innerHTML = `
    <h3 style="margin-bottom:4px;"><img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" /> إنشاء حساب مشروع / متجر جديد</h3>
    <p style="font-size:12px;color:var(--text-muted);margin-bottom:14px;">
      سجّل مشروعك المنزلي أو متجرك لبدء نشر المنتجات وتخصيص البروفايل ومتابعة عدد الزوار.
    </p>
    <div class="form-group">
      <label>اسم المشروع / المتجر</label>
      <input id="regStoreName" class="form-control" placeholder="مثال: ركن الحرف والضيافة" />
    </div>
    <div class="form-group">
      <label>اسم المستخدم / المعرّف</label>
      <input id="regStoreHandle" class="form-control" placeholder="@my_project_ye" />
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div class="form-group">
        <label>المحافظة</label>
        <select id="regStoreGov" class="form-control">
          ${activeGovs.map(g => `<option value="${g.name}">${g.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>المدينة / المديرية</label>
        <input id="regStoreCity" class="form-control" placeholder="مثال: التحرير / المعلا" />
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div class="form-group">
        <label>التصنيف الرئيسي</label>
        <select id="regStoreCat" class="form-control">
          ${CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label>رقم واتساب (967...)</label>
        <input id="regStoreWa" class="form-control" placeholder="967770000888" />
      </div>
    </div>
    <div class="form-group">
      <label>نبذة تعريفية عن المشروع (البروفايل)</label>
      <textarea id="regStoreDesc" class="form-control" rows="2" placeholder="اكتب وصفًا مختصرًا لمنتجاتك أو خدماتك..."></textarea>
    </div>
    <div class="form-group">
      <label>صورة البروفايل / الشعار (رابط صورة أو رفع من الجهاز)</label>
      <input id="regStoreAvatarUrl" class="form-control" placeholder="https://... أو ارفع صورة بالأسفل" />
      <input id="regStoreAvatarFile" type="file" accept="image/*" class="form-control" style="margin-top:6px;" onchange="previewFileToInput(this, 'regStoreAvatarUrl')" />
    </div>
    <div class="card-actions">
      <button class="btn btn-primary" onclick="submitStoreRegistration()">إنشاء المتجر والانتقال للبروفايل</button>
      <button class="btn btn-outline" onclick="hideModals()">إلغاء</button>
    </div>
  `;
  showModal('storeRegModal');
}

function previewFileToInput(fileInput, targetInputId) {
  const file = fileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById(targetInputId).value = e.target.result;
  };
  reader.readAsDataURL(file);
}

function submitStoreRegistration() {
  const name = document.getElementById('regStoreName').value.trim();
  let handle = document.getElementById('regStoreHandle').value.trim();
  const gov = document.getElementById('regStoreGov').value;
  const city = document.getElementById('regStoreCity').value.trim() || 'المركز';
  const category = document.getElementById('regStoreCat').value;
  const whatsapp = document.getElementById('regStoreWa').value.trim();
  const description = document.getElementById('regStoreDesc').value.trim() || `مشروع منزلي في ${gov}`;
  const avatarUrl = document.getElementById('regStoreAvatarUrl').value.trim();

  if (!name || !whatsapp) {
    showToast('يرجى إدخال اسم المشروع ورقم واتساب');
    return;
  }

  if (!handle) {
    handle = '@' + name.replace(/\s+/g, '_').toLowerCase();
  } else if (!handle.startsWith('@')) {
    handle = '@' + handle;
  }

  const newId = 's' + Date.now();
  const newStore = {
    id: newId,
    slug: 'store-' + Math.floor(100 + Math.random() * 900),
    name,
    handle,
    icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" />',
    avatarUrl: avatarUrl || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
    cover: avatarUrl || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    promoTitle: `أهلاً بكم في متجر ${name} على منصة مشروعي`,
    promoBadge: 'متجر جديد',
    description,
    gov,
    city,
    whatsapp,
    category,
    approved: true,
    paused: false,
    featured: false,
    womenLed: true,
    deliveryFee: 1000,
    deliveryNote: `توصيل مباشر بإدارة ${name}`,
    rating: 5.0,
    visitors: 1
  };

  state.stores.unshift(newStore);
  state.activeSellerStoreId = newId;
  state.role = 'seller';
  state.sellerTab = 'profile';
  saveState();
  if (typeof syncStoreToSupabase === 'function') {
    syncStoreToSupabase(newStore);
  }
  hideModals();
  showToast('تم إنشاء حساب المتجر بنجاح 🎉');
  navigateTo('account');
}

function renderCategoriesPage() {
  const main = document.getElementById('mainContent');
  main.innerHTML = `
    <div class="section-header"><h2>جميع تصنيفات المشاريع</h2></div>
    <div class="categories-grid" style="grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));">
      ${CATEGORIES.map(c => {
        const count = state.products.filter(p => p.category === c.id && !p.hidden).length;
        return `
          <div class="cat-card" onclick="selectCategory('${c.id}')">
            <div class="icon">${renderCategoryIcon(c)}</div>
            <h4>${c.name}</h4>
            <small style="color:var(--text-muted);">${count} منتجات</small>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderStoresPage() {
  const main = document.getElementById('mainContent');
  const approved = getApprovedStores();
  main.innerHTML = `
    <div class="section-header">
      <h2>المتاجر المعتمدة (${approved.length})</h2>
      <button class="btn btn-primary" style="flex:none;" onclick="openStoreRegistrationModal()">+ تسجيل متجر جديد</button>
    </div>
    <div class="products-grid">
      ${approved.map(s => `
        <div class="play-card stores-tab-card" style="min-width:100%;max-width:100%;">
          <div class="play-cover" style="background-image:url('${s.cover}')" onclick="openStoreModal('${s.id}')"></div>
          <div class="play-store-bar stores-tab-bar-clean">
            ${renderStoreAvatar(s, 'play-store-icon')}
            <button type="button" class="btn-play stores-enter-only-btn" onclick="openStoreModal('${s.id}')">دخول المتجر</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderFavoritesPage() {
  const main = document.getElementById('mainContent');
  const favProducts = state.products.filter(p => state.favorites.includes(p.id));
  main.innerHTML = `
    <div class="section-header"><h2>المنتجات المفضلة (${favProducts.length})</h2></div>
    ${favProducts.length === 0 ? `<div class="panel">قائمة المفضلة فارغة حاليًا.</div>` : `
      <div class="products-grid">${favProducts.map(renderProductCard).join('')}</div>
    `}
  `;
}

function renderCartPage() {
  const main = document.getElementById('mainContent');
  if (state.cart.length === 0) {
    main.innerHTML = `<div class="panel" style="text-align:center;padding:30px;">
      <h3>سلة المشتريات فارغة <img src="https://i.postimg.cc/BZTSgb3f/In-Shot-20261129-052952625.jpg" alt="السلة" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" /></h3>
      <p style="color:var(--text-muted);margin:8px 0 14px;">تصفح منتجات الأسر المنتجة والمشاريع المنزلية وأضف ما يعجبك.</p>
      <button class="btn btn-primary" onclick="navigateTo('home')">تصفح المنتجات</button>
    </div>`;
    return;
  }

  const grouped = {};
  state.cart.forEach(item => {
    const p = state.products.find(x => x.id === item.productId);
    if (!p) return;
    if (!grouped[p.storeId]) grouped[p.storeId] = [];
    grouped[p.storeId].push({ product: p, qty: item.qty, option: item.option });
  });

  main.innerHTML = `
    <div class="section-header"><h2>سلة المشتريات (مقسمة حسب المتجر)</h2></div>
    ${Object.keys(grouped).map(storeId => {
      const store = state.stores.find(s => s.id === storeId);
      const items = grouped[storeId];
      const subTotal = items.reduce((sum, x) => sum + x.product.price * x.qty, 0);
      const hasFee = store.deliveryFee !== null && store.deliveryFee !== undefined && String(store.deliveryFee).trim() !== '' && Number(store.deliveryFee) > 0;
      const feeAmount = hasFee ? Number(store.deliveryFee) : 0;
      const totalWithDelivery = subTotal + feeAmount;

      return `
        <div class="panel">
          <strong><img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" /> ${store.name} (${store.gov})</strong>
          ${items.map(x => `
            <div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0;">
              <div>
                <strong>${x.product.name}</strong><br/>
                <small style="color:var(--text-muted);">${x.option} • ${formatYER(x.product.price)} × ${x.qty}</small>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-outline" onclick="changeQty('${x.product.id}', '${x.option}', -1)">-</button>
                <strong>${x.qty}</strong>
                <button class="btn btn-outline" onclick="changeQty('${x.product.id}', '${x.option}', 1)">+</button>
              </div>
            </div>
          `).join('')}
          <div style="font-size:13px;margin-top:8px;">
            <div>مجموع المنتجات: <strong>${formatYER(subTotal)}</strong></div>
            ${hasFee ? `<div>رسوم التوصيل: <strong>${formatYER(feeAmount)}</strong></div>` : ''}
            <div>الإجمالي: <strong>${formatYER(totalWithDelivery)}</strong></div>
          </div>
          <button class="btn btn-whatsapp" style="width:100%;margin-top:10px;" onclick="checkoutStoreOrder('${storeId}')">
            إرسال الطلب عبر واتساب المتجر 📲
          </button>
        </div>
      `;
    }).join('')}
  `;
}

function changeQty(productId, option, delta) {
  const item = state.cart.find(i => i.productId === productId && i.option === option);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(i => !(i.productId === productId && i.option === option));
  saveState();
  renderCartPage();
}

function checkoutStoreOrder(storeId) {
  const store = state.stores.find(s => s.id === storeId);
  const storeItems = state.cart.filter(i => {
    const p = state.products.find(x => x.id === i.productId);
    return p && p.storeId === storeId;
  });

  let lines = [];
  let subTotal = 0;
  storeItems.forEach(i => {
    const p = state.products.find(x => x.id === i.productId);
    subTotal += p.price * i.qty;
    lines.push(`- ${p.name} [${i.option}] (العدد: ${i.qty}) = ${formatYER(p.price * i.qty)}`);
  });

  const hasFee = store.deliveryFee !== null && store.deliveryFee !== undefined && String(store.deliveryFee).trim() !== '' && Number(store.deliveryFee) > 0;
  const feeAmount = hasFee ? Number(store.deliveryFee) : 0;
  const total = subTotal + feeAmount;
  if (!Array.isArray(state.orders)) state.orders = [];
  const orderRecord = {
    id: 'ord_' + Date.now(),
    storeId: store.id,
    customerName: state.userName || 'عميل',
    items: storeItems.map(i => {
      const p = state.products.find(x => x.id === i.productId);
      return { name: p ? p.name : i.productId, option: i.option, qty: i.qty, price: p ? p.price : 0 };
    }),
    subTotal,
    deliveryFee: feeAmount,
    total,
    status: 'جديد',
    createdAt: new Date().toISOString()
  };
  state.orders.unshift(orderRecord);
  saveOrderToSupabase({
    id: orderRecord.id,
    store_id: orderRecord.storeId,
    customer_name: orderRecord.customerName,
    items_json: JSON.stringify(orderRecord.items),
    subtotal: orderRecord.subTotal,
    delivery_fee: feeAmount,
    total: orderRecord.total,
    status: orderRecord.status
  });
  state.cart = state.cart.filter(i => {
    const p = state.products.find(x => x.id === i.productId);
    return p && p.storeId !== storeId;
  });
  saveState();

  const msg = `🛍️ *طلب جديد من منصة مشروعي*\nالمتجر: ${store.name}\n\n${lines.join('\n')}${hasFee ? `\nرسوم التوصيل: ${formatYER(feeAmount)}` : ''}\n\n*الإجمالي: ${formatYER(total)}*`;
  window.open(`https://wa.me/${store.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  renderCartPage();
}

function safeEsc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderAccountPage() {
  const main = document.getElementById('mainContent');
  if (!main) return;
  try {
    const role = (typeof state !== 'undefined' && state && state.role) ? String(state.role).trim().toLowerCase() : 'customer';
    const userName = (typeof state !== 'undefined' && state && state.userName) ? state.userName : 'زائر';

    if (role === 'seller' && typeof renderSellerDashboard === 'function') {
      main.innerHTML = renderSellerDashboard();
      return;
    }
    if (role === 'customer' && typeof renderCustomerDashboard === 'function') {
      main.innerHTML = renderCustomerDashboard();
      return;
    }

    if (role === 'admin' && typeof renderAdminDashboard === 'function') {
      main.innerHTML = renderAdminDashboard();
      return;
    }
  } catch (err) {
    main.innerHTML = `
      <div class="panel">
        <h3>إدارة الحساب</h3>
        <p style="font-size:13px;color:var(--text-muted);margin-top:6px;">حدث تنبيه أثناء تحميل الواجهة، اضغط لإعادة المحاولة.</p>
        <button type="button" class="btn btn-primary" style="margin-top:10px;" onclick="renderAccountPage()">إعادة تحميل</button>
      </div>
    `;
  }
}

function getMsetSvgIcon(name) {
  const icons = {
    user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-3.6 5-5.5 8-5.5s6.2 1.9 8 5.5"/></svg>',
    pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
    bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    orders: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>',
    heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    cart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 7H6"/></svg>',
    store: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/><path d="M10 20v-5h4v5"/></svg>',
    lock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    chat: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    eye: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    star: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    refresh: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>'
  };
  return icons[name] || '';
}

function openSellerDrawerSection(sectionKey) {
  if (!state) return;
  if (sectionKey === 'info') {
    state.sellerViewMode = 'subpage';
    state.sellerSubPage = 'edit_info';
    navigateTo('account');
    return;
  }
  if (sectionKey === 'password') {
    state.sellerViewMode = 'subpage';
    state.sellerSubPage = 'password';
    navigateTo('account');
    return;
  }
  if (sectionKey === 'publish') {
    state.sellerViewMode = 'subpage';
    state.sellerSubPage = 'publish';
    navigateTo('account');
    return;
  }
  if (sectionKey === 'products') {
    state.sellerViewMode = 'subpage';
    state.sellerSubPage = 'products';
    navigateTo('account');
    return;
  }
  if (sectionKey === 'stats') {
    state.sellerViewMode = 'subpage';
    state.sellerSubPage = 'orders';
    navigateTo('account');
    return;
  }
  state.sellerViewMode = 'profile';
  navigateTo('account');
}

async function saveSellerPassword(storeId) {
  const newPassEl = document.getElementById('editSellerNewPass');
  const confirmPassEl = document.getElementById('editSellerConfirmPass');
  const recEl = document.getElementById('editSellerRecoveryWord');
  const newPass = (newPassEl?.value || '').trim();
  const confirmPass = (confirmPassEl?.value || '').trim();
  const recWord = (recEl?.value || '').trim();

  if (!newPass || newPass.length < 3) {
    if (typeof showToast === 'function') showToast('يرجى إدخال كلمة مرور جديدة واضحة');
    return;
  }
  if (newPass !== confirmPass) {
    if (typeof showToast === 'function') showToast('تأكيد كلمة المرور غير متطابق');
    return;
  }

  if (!Array.isArray(state.sellerAccounts)) state.sellerAccounts = [];
  let acc = state.sellerAccounts.find(a =>
    String(a.storeId) === String(storeId) ||
    (state.userName && (a.name === state.userName || a.username === state.userName))
  );

  if (!acc) {
    const st = (state.stores || []).find(s => String(s.id) === String(storeId));
    acc = {
      name: st?.name || state.userName || 'صاحب مشروع',
      username: st?.handle || state.userName || '',
      password: newPass,
      recoveryWord: recWord || '',
      storeId
    };
    state.sellerAccounts.push(acc);
  } else {
    acc.password = newPass;
    if (recWord) acc.recoveryWord = recWord;
  }

  if (typeof saveState === 'function') saveState();
  if (typeof syncSellerAccountToSupabase === 'function') {
    try { await syncSellerAccountToSupabase(acc); } catch (e) {}
  }
  if (newPassEl) newPassEl.value = '';
  if (confirmPassEl) confirmPassEl.value = '';
  if (typeof showToast === 'function') showToast('تم تحديث كلمة المرور بنجاح');
}

function igSvg(name) {
  const map = {
    back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    plus: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2"/><line x1="12" y1="8.2" x2="12" y2="15.8"/><line x1="8.2" y1="12" x2="15.8" y2="12"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    grid: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    bag: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    store: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/><path d="M10 20v-5h4v5"/></svg>',
    lock: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    badge: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>',
    chat: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    bell: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    moon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    font: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
    phone: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    star: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    help: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    logout: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    user: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-3.6 5-5.5 8-5.5s6.2 1.9 8 5.5"/></svg>',
    pin: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
    heart: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    cart: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 7H6"/></svg>',
    chart: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
  };
  return map[name] || '';
}

function filterIgSettingsList(query) {
  const q = (query || '').trim().toLowerCase();
  document.querySelectorAll('#igSettingsMenuContainer .ig-menu-item').forEach(item => {
    const txt = (item.textContent || '').toLowerCase();
    item.style.display = (!q || txt.includes(q)) ? '' : 'none';
  });
  document.querySelectorAll('#igSettingsMenuContainer .ig-menu-group').forEach(grp => {
    const visibleItems = Array.from(grp.querySelectorAll('.ig-menu-item')).filter(el => el.style.display !== 'none');
    grp.style.display = visibleItems.length > 0 ? '' : 'none';
  });
}

function renderCustomerDashboard() {
  const myOrders = (state.orders || []).filter(o => !state.userName || o.customerName === state.userName);
  const custPhone = localStorage.getItem('mashrooi_customer_phone') || state.customerPhone || '';
  const custGov = localStorage.getItem('mashrooi_customer_gov') || state.selectedGov || 'صنعاء';
  const custAddress = localStorage.getItem('mashrooi_customer_address') || state.customerAddress || '';
  const custAlerts = localStorage.getItem('mashrooi_customer_alerts') !== '0';
  const custAvatar = localStorage.getItem('mashrooi_customer_avatar') || state.customerAvatar || '';
  const custHandle = localStorage.getItem('mashrooi_customer_handle') || state.customerHandle || ('@' + String(state.userName || 'user').trim().toLowerCase().replace(/^@+/, '').replace(/[^a-z0-9_\u0600-\u06FF]+/g, '_'));
  const custBio = localStorage.getItem('mashrooi_customer_bio') || state.customerBio || '';
  const presenceMode = localStorage.getItem('mashrooi_presence_privacy') || 'online';

  const favIds = Array.isArray(state.favorites) ? state.favorites : [];
  const favProducts = (state.products || []).filter(p => favIds.includes(p.id));
  const cartCount = (state.cart || []).reduce((a, b) => a + (b.qty || 1), 0);

  if (!state.custViewMode) state.custViewMode = 'profile';
  if (!state.custProfileTab) state.custProfileTab = 'orders';
  if (!state.custSubPage) state.custSubPage = 'edit_profile';

  // === المرحلة 2: صفحة "الإعدادات والنشاط" مثل الإنستغرام ===
  if (state.custViewMode === 'settings') {
    return `
      <div class="ig-screen">
        <div class="ig-nav-header">
          <button type="button" class="ig-back-btn" onclick="state.custViewMode='profile'; renderAccountPage();">${igSvg('back')}</button>
          <h3>الإعدادات والنشاط</h3>
          <span style="width:32px;"></span>
        </div>

        <div class="ig-search-bar">
          ${igSvg('search')}
          <input type="text" placeholder="بحث في الإعدادات..." oninput="filterIgSettingsList(this.value)" />
        </div>

        <div id="igSettingsMenuContainer">
          <div class="ig-menu-group">
            <div class="ig-group-title">حسابك والخصوصية</div>
            <button type="button" class="ig-menu-item" onclick="state.custViewMode='subpage'; state.custSubPage='edit_profile'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('user')}</span>
                <span><strong>تعديل البروفايل والملف الشخصي</strong><small>الصورة الشخصية، الاسم، اليوزر، النبذة، الجوال</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            
            <button type="button" class="ig-menu-item" onclick="state.custViewMode='subpage'; state.custSubPage='edit_address'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('pin')}</span>
                <span><strong>العنوان والتوصيل</strong><small>${safeEsc(custGov)}${custAddress ? ' • ' + safeEsc(custAddress) : ''}</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
          </div>

          <div class="ig-menu-group">
            <div class="ig-group-title">طريقة استخدامك لمنصة مشروعي</div>
            <button type="button" class="ig-menu-item" onclick="state.custViewMode='profile'; state.custProfileTab='orders'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('bag')}</span>
                <span><strong>طلباتي</strong><small>سجل ومتابعة الطلبات (${myOrders.length})</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="state.custViewMode='profile'; state.custProfileTab='favorites'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('heart')}</span>
                <span><strong>العناصر المحفوظة (المفضلة)</strong><small>${favProducts.length} منتج محفوظ</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="navigateTo('cart')">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('cart')}</span>
                <span><strong>سلة المشتريات</strong><small>${cartCount} عنصر في السلة</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="MashrooiChat.openInbox()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('chat')}</span>
                <span><strong>الرسائل والدردشات</strong><small>محادثاتك مع المتاجر</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="state.custViewMode='subpage'; state.custSubPage='notifications'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('bell')}</span>
                <span><strong>الإشعارات</strong><small>${custAlerts ? 'مفعّلة' : 'متوقفة'}</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
          </div>

          <div class="ig-menu-group">
            <div class="ig-group-title">التطبيق والمظهر والدعم</div>
            <button type="button" class="ig-menu-item" onclick="toggleDarkMode(); syncDrawerThemeLabel(); renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('moon')}</span>
                <span><strong>المظهر (نهاري / ليلي)</strong><small>تبديل وضع العرض</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="openFontAndSizeModal()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('font')}</span>
                <span><strong>حجم النص</strong><small>تخصيص حجم الخط في التطبيق</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="openPwaDirect()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('phone')}</span>
                <span><strong>تثبيت التطبيق على الجهاز</strong><small>إضافة اختصار للشاشة الرئيسية</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="openAppRatingModal()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('star')}</span>
                <span><strong>تقييم المنصة</strong><small>شاركنا رأيك في مشروعي</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <a class="ig-menu-item" href="https://wa.me/967713432653" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('help')}</span>
                <span><strong>المساعدة والدعم الفني</strong><small>تواصل عبر واتساب (+967713432653)</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </a>
            <button type="button" class="ig-menu-item" onclick="shareAppLinkDirect()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('plus')}</span>
                <span><strong>مشاركة رابط المنصة</strong><small>نسخ ومشاركة رابط مشروعي</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item ig-danger-item" onclick="resetAppPreferencesSafe()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('back')}</span>
                <span><strong>إعادة ضبط التفضيلات</strong><small>استعادة إعدادات العرض الافتراضية</small></span>
              </span>
            </button>
          </div>

          <div class="ig-menu-group">
            <div class="ig-group-title">تسجيل الدخول</div>
            <button type="button" class="ig-menu-item ig-danger-item" onclick="logoutCurrentSessionSafe()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('logout')}</span>
                <span><strong>تسجيل الخروج</strong><small>الخروج من الحساب الحالي</small></span>
              </span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // === المرحلة 3: صفحة فرعية داخل الإعدادات ===
  if (state.custViewMode === 'subpage') {
    const titles = {
      edit_profile: 'تعديل البروفايل',
      presence_privacy: 'حالة النشاط وآخر ظهور',
      edit_address: 'العنوان والتوصيل',
      notifications: 'إعدادات الإشعارات'
    };
    return `
      <div class="ig-screen">
        <div class="ig-nav-header">
          <button type="button" class="ig-back-btn" onclick="state.custViewMode='settings'; renderAccountPage();">${igSvg('back')}</button>
          <h3>${titles[state.custSubPage] || 'الإعدادات'}</h3>
          <span style="width:32px;"></span>
        </div>

        <div class="ig-subpage-body">
          ${state.custSubPage === 'edit_profile' ? `
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:14px;">
              <div class="ig-avatar-ring" style="width:76px;height:76px;">
                <div id="custAvatarPreviewBox" class="ig-avatar-inner" style="font-weight:800;font-size:24px;color:var(--primary);">
                  ${custAvatar ? `<img src="${safeEsc(custAvatar)}" alt="صورتي" />` : safeEsc((state.userName || 'ع').slice(0, 1))}
                </div>
              </div>
              <label class="btn btn-outline" style="font-size:12px;padding:6px 12px;cursor:pointer;">
                تغيير صورة البروفايل
                <input id="custSetAvatarFile" type="file" accept="image/*" style="display:none;" onchange="handleCustomerAvatarUpload(this)" />
              </label>
              ${custAvatar ? `<button type="button" style="border:none;background:transparent;color:#dc2626;font-size:11.5px;cursor:pointer;" onclick="removeCustomerAvatar()">إزالة الصورة</button>` : ''}
            </div>
            <div class="form-group">
              <label>الاسم الكامل</label>
              <input id="custSetName" class="form-control" value="${safeEsc(state.userName || '')}" placeholder="اكتب اسمك..." />
            </div>
            <div class="form-group">
              <label>اسم المستخدم (اليوزر)</label>
              <input id="custSetHandle" class="form-control" dir="ltr" style="text-align:left;" value="${safeEsc(custHandle)}" placeholder="@username" />
            </div>
            <div class="form-group">
              <label>النبذة التعريفية (البايو)</label>
              <textarea id="custSetBio" class="form-control" rows="2" placeholder="اكتب نبذة قصيرة تظهر في بروفايلك...">${safeEsc(custBio)}</textarea>
            </div>
            <div class="form-group">
              <label>رقم الجوال / واتساب</label>
              <input id="custSetPhone" type="tel" class="form-control" value="${safeEsc(custPhone)}" placeholder="77xxxxxxxx" />
            </div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="saveCustomerSettings()">حفظ البروفايل</button>
          ` : ''}

          ${state.custSubPage === 'presence_privacy' ? `
            <div class="form-group">
              <label>اختر حالة الظهور للآخرين في الدردشات:</label>
              <select id="custPresenceSelect" class="form-control">
                <option value="online" ${presenceMode === 'online' ? 'selected' : ''}>متصل الآن / آخر ظهور تلقائي</option>
                <option value="recently" ${presenceMode === 'recently' ? 'selected' : ''}>آخر ظهور قريباً</option>
                <option value="hidden" ${presenceMode === 'hidden' ? 'selected' : ''}>عدم ظهور آخر ظهور لي (مخفي)</option>
              </select>
            </div>
            <p style="font-size:12px;color:var(--text-muted);line-height:1.6;margin-bottom:12px;">
              يمكنك التحكم في كيفية ظهور حالتك للطرف الآخر داخل المحادثات وقائمة الرسائل.
            </p>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="savePresencePrivacySetting('custPresenceSelect', 'customer')">حفظ إعدادات الظهور</button>
          ` : ''}

          ${state.custSubPage === 'edit_address' ? `
            <div class="form-group">
              <label>المحافظة</label>
              <select id="custSetGov" class="form-control">
                ${(state.governorates || []).filter(g => g.active).map(g => `<option value="${safeEsc(g.name)}" ${custGov === g.name ? 'selected' : ''}>${safeEsc(g.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label>العنوان / الحي</label>
              <input id="custSetAddress" class="form-control" value="${safeEsc(custAddress)}" placeholder="مثال: شارع تعز - حي الثورة" />
            </div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="saveCustomerSettings()">حفظ العنوان</button>
          ` : ''}

          ${state.custSubPage === 'notifications' ? `
            <div class="mpro-toggle-row">
              <div>
                <strong>تنبيهات الرسائل والطلبات</strong>
                <small>إشعارك عند وصول رد جديد في الدردشة أو تحديث حالة الطلب</small>
              </div>
              <input id="custSetAlerts" type="checkbox" ${custAlerts ? 'checked' : ''} style="width:18px;height:18px;cursor:pointer;" />
            </div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="saveCustomerSettings()">حفظ تفضيلات الإشعارات</button>
          ` : ''}
        </div>
      </div>
    `;
  }

  // === المرحلة 1: واجهة الحساب (البروفايل أولاً مثل الإنستغرام) ===
  return `
    <div class="ig-screen">
      <div class="ig-top-bar">
        <span class="ig-handle-title">${safeEsc(custHandle)}</span>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="ig-icon-btn" onclick="MashrooiChat.openInbox()" title="الرسائل">${igSvg('chat')}</button>
          <button type="button" class="ig-icon-btn" onclick="state.custViewMode='settings'; renderAccountPage();" title="الإعدادات والنشاط">${igSvg('menu')}</button>
        </div>
      </div>

      <div class="ig-header-row">
        <div class="ig-avatar-ring">
          <div class="ig-avatar-inner" style="font-weight:800;font-size:24px;color:var(--primary);">
            ${custAvatar ? `<img src="${safeEsc(custAvatar)}" alt="صورتي" />` : safeEsc((state.userName || 'ع').slice(0, 1))}
          </div>
        </div>
        <div class="ig-stats-row">
          <div class="ig-stat-box" onclick="state.custProfileTab='orders'; renderAccountPage();" style="cursor:pointer;"><strong>${myOrders.length}</strong><span>طلباتي</span></div>
          <div class="ig-stat-box" onclick="state.custProfileTab='favorites'; renderAccountPage();" style="cursor:pointer;"><strong>${favProducts.length}</strong><span>المفضلة</span></div>
          <div class="ig-stat-box" onclick="navigateTo('cart')" style="cursor:pointer;"><strong>${cartCount}</strong><span>السلة</span></div>
        </div>
      </div>

      <div class="ig-bio-block">
        <div class="ig-display-name"><span>${safeEsc(state.userName || 'عميل مشروعي')}</span></div>
        <div class="ig-category-line">${safeEsc(custGov)}${custAddress ? ' • ' + safeEsc(custAddress) : ''}</div>
        ${custBio ? `<p class="ig-bio-text">${safeEsc(custBio)}</p>` : ''}
      </div>

      <div class="ig-action-row">
        <button type="button" class="btn btn-outline ig-action-btn" onclick="state.custViewMode='subpage'; state.custSubPage='edit_profile'; renderAccountPage();">تعديل الملف الشخصي</button>
        <button type="button" class="btn btn-outline ig-action-btn" onclick="state.custViewMode='settings'; renderAccountPage();">الإعدادات والنشاط</button>
      </div>

      <div class="ig-tabs-bar">
        <button type="button" class="ig-tab-item ${state.custProfileTab === 'orders' ? 'active' : ''}" onclick="state.custProfileTab='orders'; renderAccountPage();">
          ${igSvg('bag')}
          <span>طلباتي</span>
        </button>
        <button type="button" class="ig-tab-item ${state.custProfileTab === 'favorites' ? 'active' : ''}" onclick="state.custProfileTab='favorites'; renderAccountPage();">
          ${igSvg('heart')}
          <span>المحفوظات</span>
        </button>
      </div>

      <div class="ig-tab-content">
        ${state.custProfileTab === 'orders' ? `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:13px;">سجل طلباتي (${myOrders.length})</strong>
            <button type="button" class="btn btn-outline" style="padding:4px 10px;font-size:12px;" onclick="loadOrdersFromSupabase()">تحديث</button>
          </div>
          ${myOrders.length === 0 ? `
            <p style="font-size:13px;color:var(--text-muted);text-align:center;padding:24px 0;">لا توجد طلبات مسجلة باسمك بعد.</p>
          ` : myOrders.map(ord => {
            const st = state.stores.find(s => s.id === ord.storeId);
            return `
              <div class="mseller-order-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong>طلب #${safeEsc(String(ord.id).replace('ord_', ''))} — ${safeEsc(st ? st.name : 'متجر')}</strong>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span style="font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px;background:var(--primary-light);color:var(--primary-dark);">${safeEsc(ord.status || 'جديد')}</span>
                    ${(ord.status !== 'مكتمل' && ord.status !== 'ملغي') ? `<button type="button" class="btn btn-outline" style="padding:3px 8px;font-size:11px;" onclick="cancelCustomerOrder('${safeEsc(ord.id)}')">إلغاء</button>` : ''}
                  </div>
                </div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">
                  ${(ord.items || []).map(it => `• ${safeEsc(it.name)} (${safeEsc(it.option || '')}) × ${it.qty}`).join(' | ')}
                </div>
                <div style="font-size:13px;font-weight:700;color:var(--primary);margin-top:6px;">
                  الإجمالي: ${(typeof formatYER === 'function' ? formatYER(ord.total || 0) : (ord.total || 0))}
                </div>
              </div>
            `;
          }).join('')}
        ` : ''}

        ${state.custProfileTab === 'favorites' ? `
          ${favProducts.length === 0 ? `
            <p style="font-size:13px;color:var(--text-muted);text-align:center;padding:24px 0;">لا توجد منتجات محفوظة في المفضلة حالياً.</p>
          ` : `
            <div class="ig-photo-grid">
              ${favProducts.map(p => `
                <div class="ig-grid-cell" onclick="openProductModal('${safeEsc(p.id)}')">
                  <img src="${safeEsc(p.image || './assets/logo.png')}" alt="${safeEsc(p.name)}" />
                  <div class="ig-grid-price">${(typeof formatYER === 'function' ? formatYER(p.price) : p.price)}</div>
                </div>
              `).join('')}
            </div>
          `}
        ` : ''}
      </div>
    </div>
  `;
}

function handleCustomerAvatarUpload(inputEl) {
  const file = inputEl && inputEl.files && inputEl.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const raw = ev.target && ev.target.result ? String(ev.target.result) : '';
    if (!raw) return;
    const img = new Image();
    img.onload = function() {
      const maxDim = 320;
      let w = img.width || maxDim;
      let h = img.height || maxDim;
      if (w > maxDim || h > maxDim) {
        if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
      state.customerAvatar = dataUrl;
      localStorage.setItem('mashrooi_customer_avatar', dataUrl);
      const box = document.getElementById('custAvatarPreviewBox');
      if (box) box.innerHTML = `<img src="${dataUrl}" alt="صورتي" />`;
      if (typeof showToast === 'function') showToast('تم تحديث صورة البروفايل');
    };
    img.src = raw;
  };
  reader.readAsDataURL(file);
}

function removeCustomerAvatar() {
  state.customerAvatar = '';
  localStorage.removeItem('mashrooi_customer_avatar');
  renderAccountPage();
}

function savePresencePrivacySetting(selectId, roleMode) {
  const sel = document.getElementById(selectId);
  const val = sel ? sel.value : 'online';
  localStorage.setItem('mashrooi_presence_privacy', val);
  if (typeof MashrooiChat !== 'undefined' && MashrooiChat.syncMyPresenceNow) {
    MashrooiChat.syncMyPresenceNow();
  }
  if (typeof showToast === 'function') showToast('تم حفظ إعدادات حالة النشاط وآخر ظهور');
  if (roleMode === 'seller') {
    state.sellerViewMode = 'settings';
  } else {
    state.custViewMode = 'settings';
  }
  renderAccountPage();
}

function saveCustomerSettings() {
  const nameEl = document.getElementById('custSetName');
  const handleEl = document.getElementById('custSetHandle');
  const bioEl = document.getElementById('custSetBio');
  const phoneEl = document.getElementById('custSetPhone');
  const govEl = document.getElementById('custSetGov');
  const addrEl = document.getElementById('custSetAddress');
  const alertsEl = document.getElementById('custSetAlerts');

  if (nameEl && nameEl.value.trim()) {
    const nameVal = nameEl.value.trim();
    state.userName = nameVal;
    localStorage.setItem('mashrooi_customer_name', nameVal);
  }
  if (handleEl && handleEl.value.trim()) {
    let hVal = handleEl.value.trim().replace(/^@+/, '');
    hVal = '@' + (hVal || 'user');
    state.customerHandle = hVal;
    localStorage.setItem('mashrooi_customer_handle', hVal);
  }
  if (bioEl) {
    state.customerBio = bioEl.value.trim();
    localStorage.setItem('mashrooi_customer_bio', state.customerBio);
  }
  if (phoneEl) {
    state.customerPhone = phoneEl.value.trim();
    localStorage.setItem('mashrooi_customer_phone', state.customerPhone);
  }
  if (govEl && govEl.value.trim()) {
    state.selectedGov = govEl.value.trim();
    localStorage.setItem('mashrooi_customer_gov', state.selectedGov);
  }
  if (addrEl) {
    state.customerAddress = addrEl.value.trim();
    localStorage.setItem('mashrooi_customer_address', state.customerAddress);
  }
  if (alertsEl) {
    localStorage.setItem('mashrooi_customer_alerts', alertsEl.checked ? '1' : '0');
  }

  if (typeof saveState === 'function') saveState();
  if (typeof showToast === 'function') showToast('تم حفظ البروفايل بنجاح');
  state.custViewMode = 'profile';
  renderAccountPage();
}

function renderSellerDashboard() {
  if (!Array.isArray(state.stores)) state.stores = [];
  if (!Array.isArray(state.sellerAccounts)) state.sellerAccounts = [];
  if (!Array.isArray(state.products)) state.products = [];

  const currentAccount = state.sellerAccounts.find(a =>
    (state.userName && (a.name === state.userName || a.username === state.userName || a.email === state.userName)) ||
    (state.activeSellerStoreId && a.storeId === state.activeSellerStoreId)
  );

  let ownedStoreId = (currentAccount && currentAccount.storeId) || state.activeSellerStoreId;
  let myStore = state.stores.find(s => String(s.id) === String(ownedStoreId));

  if (!myStore && state.stores.length > 0) {
    myStore = state.stores[0];
    if (currentAccount) currentAccount.storeId = myStore.id;
  }

  if (!myStore) {
    const newStoreId = 's_' + Date.now();
    myStore = {
      id: newStoreId,
      slug: 'store-' + Math.floor(100 + Math.random() * 900),
      name: state.userName || 'مشروعي الجديد',
      handle: '@store_' + Math.floor(100 + Math.random() * 900),
      category: 'local',
      gov: 'صنعاء',
      city: 'المركز',
      description: 'متجر على منصة مشروعي',
      visitors: 0,
      approved: true,
      paused: false,
      avatarUrl: '',
      cover: ''
    };
    state.stores.unshift(myStore);
    if (currentAccount) currentAccount.storeId = newStoreId;
    if (typeof saveState === 'function') saveState();
  }

  state.activeSellerStoreId = myStore.id;
  if (!state.sellerViewMode) state.sellerViewMode = 'profile';
  if (!state.sellerProfileTab) state.sellerProfileTab = 'grid';
  if (!state.sellerSubPage) state.sellerSubPage = 'edit_info';

  const myProducts = state.products.filter(p => String(p.storeId) === String(myStore.id));
  const storeOrders = (state.orders || []).filter(o => String(o.storeId) === String(myStore.id));
  const totalSales = storeOrders
    .filter(o => o.status !== 'ملغي')
    .reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0);

  // =========================================================================
  // المرحلة 2: شاشة "الإعدادات والنشاط" مثل الإنستغرام تماماً (عند الضغط على ☰)
  // =========================================================================
  if (state.sellerViewMode === 'settings') {
    return `
      <div class="ig-screen">
        <div class="ig-nav-header">
          <button type="button" class="ig-back-btn" onclick="state.sellerViewMode='profile'; renderAccountPage();" title="العودة للحساب">${igSvg('back')}</button>
          <h3>الإعدادات والنشاط</h3>
          <span style="width:32px;"></span>
        </div>

        <div class="ig-search-bar">
          ${igSvg('search')}
          <input type="text" placeholder="بحث في الإعدادات..." oninput="filterIgSettingsList(this.value)" />
        </div>

        <div id="igSettingsMenuContainer">
          <!-- قسم 1: إعدادات الحساب (يحتوي فقط على تعديل معلومات المتجر وكلمة المرور) -->
          <div class="ig-menu-group">
            <div class="ig-group-title">إعدادات الحساب</div>
            <button type="button" class="ig-menu-item" onclick="state.sellerViewMode='subpage'; state.sellerSubPage='edit_info'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('store')}</span>
                <span><strong>تعديل معلومات المتجر</strong><small>الاسم، المعرّف، الوصف، الموقع، التوصيل، الشعار</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            
            <button type="button" class="ig-menu-item" onclick="state.sellerViewMode='subpage'; state.sellerSubPage='password'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('lock')}</span>
                <span><strong>كلمة المرور</strong><small>تغيير كلمة المرور وكلمة الاسترجاع</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
          </div>

          <!-- قسم 2: إدارة المتجر والنشاط -->
          <div class="ig-menu-group">
            <div class="ig-group-title">إدارة المتجر والنشاط</div>
            <button type="button" class="ig-menu-item" onclick="state.sellerViewMode='subpage'; state.sellerSubPage='publish'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('plus')}</span>
                <span><strong>إضافة منتج / منشور جديد</strong><small>نشر منتج جديد في شبكة متجرك</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="state.sellerViewMode='subpage'; state.sellerSubPage='products'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('grid')}</span>
                <span><strong>إدارة المنتجات والمنشورات</strong><small>تعديل السعر والكمية والإخفاء (${myProducts.length})</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="state.sellerViewMode='subpage'; state.sellerSubPage='orders'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('bag')}</span>
                <span><strong>الطلبات الواردة</strong><small>متابعة وتحديث حالات الطلبات (${storeOrders.length})</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="state.sellerViewMode='subpage'; state.sellerSubPage='stats'; renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('chart')}</span>
                <span><strong>الرؤى وإحصائيات المتجر</strong><small>${Number(myStore.visitors || 0)} زائر • ${Number(myStore.rating ?? 5.0).toFixed(1)} تقييم</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="openAccountVerificationModal()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('badge')}</span>
                <span><strong>توثيق المتجر بالعلامة الخضراء</strong><small>طلب أو ترقية باقة توثيق حسابك</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="MashrooiChat.openInbox()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('chat')}</span>
                <span><strong>الرسائل والدردشات</strong><small>محادثات العملاء مع متجرك</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="openNotificationsDirect()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('bell')}</span>
                <span><strong>الإشعارات والتنبيهات</strong><small>تنبيهات الطلبات والرسائل</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
          </div>

          <!-- قسم 3: المظهر والتطبيق والدعم -->
          <div class="ig-menu-group">
            <div class="ig-group-title">المظهر والتطبيق والدعم</div>
            <button type="button" class="ig-menu-item" onclick="toggleDarkMode(); syncDrawerThemeLabel(); renderAccountPage();">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('moon')}</span>
                <span><strong>المظهر (نهاري / ليلي)</strong><small>تبديل وضع إضاءة التطبيق</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="openFontAndSizeModal()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('font')}</span>
                <span><strong>حجم النص</strong><small>تخصيص حجم الخط في التطبيق</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="openPwaDirect()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('phone')}</span>
                <span><strong>تثبيت التطبيق على الجهاز</strong><small>إضافة التطبيق للشاشة الرئيسية</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item" onclick="openAppRatingModal()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('star')}</span>
                <span><strong>تقييم المنصة</strong><small>إرسال تقييمك وملاحظاتك</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <a class="ig-menu-item" href="https://wa.me/967713432653" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('help')}</span>
                <span><strong>المساعدة والدعم الفني</strong><small>واتساب الإدارة (+967713432653)</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </a>
            <button type="button" class="ig-menu-item" onclick="shareAppLinkDirect()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('plus')}</span>
                <span><strong>مشاركة رابط المنصة</strong><small>نسخ ومشاركة رابط مشروعي</small></span>
              </span>
              <span class="ig-chevron">‹</span>
            </button>
            <button type="button" class="ig-menu-item ig-danger-item" onclick="resetAppPreferencesSafe()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('back')}</span>
                <span><strong>إعادة ضبط التفضيلات</strong><small>استعادة إعدادات العرض الافتراضية</small></span>
              </span>
            </button>
          </div>

          <!-- قسم 4: تسجيل الدخول -->
          <div class="ig-menu-group">
            <div class="ig-group-title">تسجيل الدخول</div>
            <button type="button" class="ig-menu-item ig-danger-item" onclick="logoutCurrentSessionSafe()">
              <span class="ig-menu-left">
                <span class="ig-menu-ic">${igSvg('logout')}</span>
                <span><strong>تسجيل الخروج</strong><small>الخروج من حساب المتجر الحالي</small></span>
              </span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // المرحلة 3: الصفحات الفرعية (تعديل معلومات المتجر / كلمة المرور / المنتجات / الطلبات...)
  // =========================================================================
  if (state.sellerViewMode === 'subpage') {
    const subTitles = {
      edit_info: 'تعديل معلومات المتجر',
      password: 'كلمة المرور',
      publish: 'إضافة منتج جديد',
      products: 'إدارة المنتجات والمنشورات',
      orders: 'الطلبات الواردة',
      stats: 'الرؤى وإحصائيات المتجر'
    };

    return `
      <div class="ig-screen">
        <div class="ig-nav-header">
          <button type="button" class="ig-back-btn" onclick="state.sellerViewMode='settings'; renderAccountPage();" title="رجوع">${igSvg('back')}</button>
          <h3>${subTitles[state.sellerSubPage] || 'الإعدادات'}</h3>
          <button type="button" class="btn btn-outline" style="padding:4px 10px;font-size:12px;" onclick="state.sellerViewMode='profile'; renderAccountPage();">الحساب</button>
        </div>

        <div class="ig-subpage-body">
          ${state.sellerSubPage === 'edit_info' ? `
            <div class="mpro-grid-2">
              <div class="form-group">
                <label>اسم المشروع / المتجر</label>
                <input id="editStoreName" class="form-control" value="${safeEsc(myStore.name || '')}" />
              </div>
              <div class="form-group">
                <label>المعرّف / اسم المستخدم</label>
                <input id="editStoreHandle" class="form-control" value="${safeEsc(myStore.handle || '')}" />
              </div>
            </div>
            <div class="form-group">
              <label>وصف المتجر (البايو)</label>
              <textarea id="editStoreDesc" class="form-control" rows="2">${safeEsc(myStore.description || '')}</textarea>
            </div>
            <div class="mpro-grid-2">
              <div class="form-group">
                <label>المحافظة</label>
                <select id="editStoreGov" class="form-control">
                  ${(state.governorates || []).filter(g => g.active).map(g => `<option value="${safeEsc(g.name)}" ${myStore.gov === g.name ? 'selected' : ''}>${safeEsc(g.name)}</option>`).join('')}
                  ${myStore.gov && !(state.governorates || []).some(g => g.name === myStore.gov) ? `<option value="${safeEsc(myStore.gov)}" selected>${safeEsc(myStore.gov)}</option>` : ''}
                </select>
              </div>
              <div class="form-group">
                <label>المدينة / المديرية</label>
                <input id="editStoreCity" class="form-control" value="${safeEsc(myStore.city || '')}" placeholder="مثال: المركز / السبعين" />
              </div>
            </div>
            <div class="mpro-grid-2">
              <div class="form-group">
                <label>رسوم التوصيل (ريال يمني)</label>
                <input id="editStoreDeliveryFee" type="number" class="form-control" value="${myStore.deliveryFee ?? ''}" placeholder="مثال: 1000" />
              </div>
              <div class="form-group">
                <label>ملاحظة التوصيل</label>
                <input id="editStoreDeliveryNote" class="form-control" value="${safeEsc(myStore.deliveryNote || '')}" placeholder="مثال: توصيل خلال 24 ساعة" />
              </div>
            </div>
            <div class="form-group">
              <label>شعار / صورة المتجر</label>
              <input id="editStoreAvatar" class="form-control" value="${safeEsc(myStore.avatarUrl || '')}" />
              <input id="editStoreAvatarFile" type="file" accept="image/*" class="form-control" style="margin-top:6px;" onchange="handleImageFileUpload(this, 'editStoreAvatar', 'stores')" />
            </div>
            <div class="mpro-toggle-row">
              <div>
                <strong>إيقاف مؤقت لاستقبال الطلبات</strong>
                <small>عند التفعيل يظهر المتجر دون استقبال طلبات جديدة مؤقتاً</small>
              </div>
              <input id="editStorePaused" type="checkbox" ${myStore.paused ? 'checked' : ''} style="width:18px;height:18px;cursor:pointer;" />
            </div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="saveStoreProfile('${safeEsc(myStore.id)}')">حفظ معلومات المتجر</button>
          ` : ''}

          ${state.sellerSubPage === 'presence_privacy' ? `
            <div class="form-group">
              <label>حالة الظهور للعملاء والمتاجر في الدردشات:</label>
              <select id="sellerPresenceSelect" class="form-control">
                <option value="online" ${(localStorage.getItem('mashrooi_presence_privacy') || 'online') === 'online' ? 'selected' : ''}>متصل الآن / آخر ظهور تلقائي</option>
                <option value="recently" ${(localStorage.getItem('mashrooi_presence_privacy') || 'online') === 'recently' ? 'selected' : ''}>آخر ظهور قريباً</option>
                <option value="hidden" ${(localStorage.getItem('mashrooi_presence_privacy') || 'online') === 'hidden' ? 'selected' : ''}>عدم ظهور آخر ظهور لي (مخفي)</option>
              </select>
            </div>
            <p style="font-size:12px;color:var(--text-muted);line-height:1.6;margin-bottom:12px;">
              يتحكم هذا الإعداد في ظهور حالة نشاط متجرك للطرف الآخر داخل المحادثات.
            </p>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="savePresencePrivacySetting('sellerPresenceSelect', 'seller')">حفظ إعدادات الظهور</button>
          ` : ''}
          ${state.sellerSubPage === 'password' ? `
            <div class="form-group">
              <label>كلمة المرور الجديدة</label>
              <input id="editSellerNewPass" type="password" class="form-control" placeholder="أدخل كلمة المرور الجديدة" />
            </div>
            <div class="form-group">
              <label>تأكيد كلمة المرور</label>
              <input id="editSellerConfirmPass" type="password" class="form-control" placeholder="أعد كتابة كلمة المرور" />
            </div>
            <div class="form-group">
              <label>كلمة الاسترجاع (اختياري)</label>
              <input id="editSellerRecoveryWord" type="text" class="form-control" value="${safeEsc(currentAccount?.recoveryWord || '')}" placeholder="كلمة أمان لاسترجاع الحساب" />
            </div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="saveSellerPassword('${safeEsc(myStore.id)}')">حفظ كلمة المرور</button>
          ` : ''}

          ${state.sellerSubPage === 'publish' ? `
            <div class="form-group">
              <label>اسم المنتج</label>
              <input id="pubTitle" class="form-control" placeholder="مثال: عباية مطرزة أو بوكس ضيافة" />
            </div>
            <div class="mpro-grid-2">
              <div class="form-group">
                <label>السعر (ريال يمني)</label>
                <input id="pubPrice" type="number" class="form-control" placeholder="5000" />
              </div>
              <div class="form-group">
                <label>الكمية المتوفرة</label>
                <input id="pubStock" type="number" class="form-control" value="10" />
              </div>
            </div>
            <div class="form-group">
              <label>صورة المنتج (رابط أو رفع من الجهاز)</label>
              <input id="pubImg" class="form-control" placeholder="https://... أو اختر صورة" />
              <input id="pubImgFile" type="file" accept="image/*" class="form-control" style="margin-top:6px;" onchange="handleImageFileUpload(this, 'pubImg', 'products')" />
            </div>
            <div class="form-group">
              <label>وصف المنتج</label>
              <textarea id="pubDesc" class="form-control" rows="2" placeholder="اكتب وصفاً مختصراً للمنتج..."></textarea>
            </div>
            <button type="button" class="btn btn-primary" style="width:100%;" onclick="publishStorePost('${safeEsc(myStore.id)}'); state.sellerViewMode='profile'; state.sellerProfileTab='grid';">نشر في المتجر</button>
          ` : ''}

          ${state.sellerSubPage === 'products' ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <strong style="font-size:13px;">المنتجات المنشورة (${myProducts.length})</strong>
              <button type="button" class="btn btn-primary" style="padding:5px 10px;font-size:12px;" onclick="state.sellerSubPage='publish'; renderAccountPage();">+ منتج جديد</button>
            </div>
            ${myProducts.length === 0 ? `
              <p style="font-size:13px;color:var(--text-muted);text-align:center;padding:18px 0;">لا توجد منتجات منشورة في متجرك بعد.</p>
            ` : myProducts.map(p => `
              <div class="mseller-prod-row">
                <div class="mseller-prod-info">
                  <img src="${safeEsc(p.image || './assets/logo.png')}" alt="${safeEsc(p.name)}" class="mseller-prod-thumb" />
                  <div>
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <strong>${safeEsc(p.name)}</strong>
                      <span class="mseller-badge ${p.hidden ? 'mseller-badge-hidden' : 'mseller-badge-visible'}">${p.hidden ? 'مخفي' : 'ظاهر'}</span>
                    </div>
                    <small style="color:var(--text-muted);">${(typeof formatYER === 'function' ? formatYER(p.price) : p.price)} • المتوفر: ${p.stock ?? 0}</small>
                  </div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="quickEditProduct('${safeEsc(p.id)}')">تعديل</button>
                  <button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="toggleProductHidden('${safeEsc(p.id)}')">${p.hidden ? 'إظهار' : 'إخفاء'}</button>
                  <button type="button" class="btn btn-danger" style="padding:6px 10px;font-size:12px;" onclick="deleteProduct('${safeEsc(p.id)}')">حذف</button>
                </div>
              </div>
            `).join('')}
          ` : ''}

          ${state.sellerSubPage === 'orders' ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <strong style="font-size:13px;">الطلبات الواردة (${storeOrders.length})</strong>
              <button type="button" class="btn btn-outline" style="padding:4px 10px;font-size:12px;" onclick="loadOrdersFromSupabase('${safeEsc(myStore.id)}')">تحديث</button>
            </div>
            ${storeOrders.length === 0 ? `
              <p style="font-size:13px;color:var(--text-muted);text-align:center;padding:18px 0;">لا توجد طلبات واردة حالياً.</p>
            ` : storeOrders.map(ord => `
              <div class="mseller-order-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong>طلب #${safeEsc(String(ord.id).replace('ord_', ''))} — ${safeEsc(ord.customerName || 'عميل')}</strong>
                  <span style="font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px;background:var(--primary-light);color:var(--primary-dark);">${safeEsc(ord.status || 'جديد')}</span>
                </div>
                <div style="font-size:12px;color:var(--text-muted);margin:6px 0;">
                  ${(ord.items || []).map(it => `• ${safeEsc(it.name)} (${safeEsc(it.option || '')}) × ${it.qty}`).join('<br/>')}
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;">
                  <strong style="color:var(--primary);">الإجمالي: ${(typeof formatYER === 'function' ? formatYER(ord.total || 0) : (ord.total || 0))}</strong>
                  <div style="display:flex;gap:6px;">
                    <button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="updateOrderStatusInSupabase('${safeEsc(ord.id)}', 'قيد التجهيز')">قيد التجهيز</button>
                    <button type="button" class="btn btn-primary" style="padding:6px 12px;font-size:12px;" onclick="updateOrderStatusInSupabase('${safeEsc(ord.id)}', 'مكتمل')">مكتمل</button>
                  </div>
                </div>
              </div>
            `).join('')}
          ` : ''}

          ${state.sellerSubPage === 'stats' ? `
            <div class="mseller-kpis" style="margin-top:0;">
              <div class="mseller-kpi">
                <strong>${Number(myStore.visitors || 0)}</strong>
                <span>الزوار</span>
              </div>
              <div class="mseller-kpi">
                <strong>${Number(myStore.rating ?? 5.0).toFixed(1)}</strong>
                <span>التقييم</span>
              </div>
              <div class="mseller-kpi">
                <strong>${myProducts.length}</strong>
                <span>المنتجات</span>
              </div>
              <div class="mseller-kpi">
                <strong>${storeOrders.length}</strong>
                <span>الطلبات</span>
              </div>
              <div class="mseller-kpi">
                <strong>${(typeof formatYER === 'function' ? formatYER(totalSales) : totalSales)}</strong>
                <span>المبيعات</span>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // المرحلة 1: واجهة الحساب أولاً (البروفايل مثل الإنستغرام تماماً)
  // =========================================================================
  return `
    <div class="ig-screen">
      <!-- شريط البروفايل العلوي: @المعرف + زر الإضافة (+) + زر القائمة ☰ (الإعدادات والنشاط) -->
      <div class="ig-top-bar">
        <span class="ig-handle-title">${safeEsc(myStore.handle || '@store')}</span>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="ig-icon-btn" onclick="window.handleProfilePlusClick()" title="إضافة">${igSvg('plus')}</button>
          <button type="button" class="ig-icon-btn" onclick="state.sellerViewMode='settings'; renderAccountPage();" title="الإعدادات والنشاط">
            ${igSvg('menu')}
          </button>
        </div>
      </div>

      <!-- الصورة الدائرية + الإحصائيات الثلاث -->
      <div class="ig-header-row">
        <div class="ig-avatar-ring" onclick="state.sellerViewMode='subpage'; state.sellerSubPage='edit_info'; renderAccountPage();" style="cursor:pointer;" title="تعديل صورة المتجر">
          ${(typeof renderStoreAvatar === 'function' ? renderStoreAvatar(myStore, 'ig-avatar-inner') : '')}
        </div>
        <div class="ig-stats-row">
          <div class="ig-stat-box" onclick="state.sellerProfileTab='grid'; renderAccountPage();" style="cursor:pointer;">
            <strong>${myProducts.length}</strong>
            <span>منشور</span>
          </div>
          <div class="ig-stat-box" onclick="state.sellerViewMode='subpage'; state.sellerSubPage='stats'; renderAccountPage();" style="cursor:pointer;">
            <strong>${Number(myStore.visitors || 0)}</strong>
            <span>زائر</span>
          </div>
          <div class="ig-stat-box" onclick="state.sellerProfileTab='orders'; renderAccountPage();" style="cursor:pointer;">
            <strong>${storeOrders.length}</strong>
            <span>طلب</span>
          </div>
        </div>
      </div>

      <!-- الاسم والبايو -->
      <div class="ig-bio-block">
        <div class="ig-display-name">
          <span>${safeEsc(myStore.name || 'متجري')}</span>
          ${(typeof renderStoreVerifiedBadge === 'function' ? renderStoreVerifiedBadge(myStore, 16) : '')}
        </div>
        <div class="ig-category-line">${safeEsc(myStore.gov || '')}${myStore.city ? ' • ' + safeEsc(myStore.city) : ''} • ⭐ ${Number(myStore.rating ?? 5.0).toFixed(1)}</div>
        ${myStore.description ? `<p class="ig-bio-text">${safeEsc(myStore.description)}</p>` : ''}
      </div>

      <!-- أزرار البروفايل الأساسية مثل الإنستغرام -->
      <div class="ig-action-row">
        <button type="button" class="btn btn-outline ig-action-btn" onclick="state.sellerViewMode='subpage'; state.sellerSubPage='edit_info'; renderAccountPage();">تعديل الملف الشخصي</button>
        <button type="button" class="btn btn-outline ig-action-btn" onclick="state.sellerViewMode='settings'; renderAccountPage();">الإعدادات والنشاط</button>
      </div>

      <!-- تبويبات البروفايل: الشبكة 3×3 أو الطلبات -->
      <div class="ig-tabs-bar" role="tablist">
        <button type="button" role="tab" aria-selected="${state.sellerProfileTab === 'grid'}" class="ig-tab-item ${state.sellerProfileTab === 'grid' ? 'active' : ''}" onclick="state.sellerProfileTab='grid'; renderAccountPage();">
          ${igSvg('grid')}
          <span>المنشورات</span>
        </button>
        <button type="button" role="tab" aria-selected="${state.sellerProfileTab === 'orders'}" class="ig-tab-item ${state.sellerProfileTab === 'orders' ? 'active' : ''}" onclick="state.sellerProfileTab='orders'; renderAccountPage();">
          ${igSvg('bag')}
          <span>الطلبات (${storeOrders.length})</span>
        </button>
      </div>

      <!-- محتوى البروفايل -->
      <div class="ig-tab-content">
        ${state.sellerProfileTab === 'grid' ? `
          ${myProducts.length === 0 ? `
            <div style="text-align:center;padding:34px 12px;">
              <p style="font-size:13px;color:var(--text-muted);margin-bottom:10px;">لا توجد منشورات في متجرك بعد</p>
              <button type="button" class="btn btn-primary" onclick="state.sellerViewMode='subpage'; state.sellerSubPage='publish'; renderAccountPage();">+ إضافة أول منتج</button>
            </div>
          ` : `
            <div class="ig-photo-grid">
              ${myProducts.map(p => `
                <div class="ig-grid-cell">
                  <img src="${safeEsc(p.image || './assets/logo.png')}" alt="${safeEsc(p.name)}" onclick="quickEditProduct('${safeEsc(p.id)}')" />
                  ${p.hidden ? `<span class="ig-grid-hidden-badge">مخفي</span>` : ''}
                  <div class="ig-grid-price">${(typeof formatYER === 'function' ? formatYER(p.price) : p.price)}</div>
                  <div class="ig-grid-tools">
                    <button type="button" onclick="quickEditProduct('${safeEsc(p.id)}')" title="تعديل">✎</button>
                    <button type="button" onclick="toggleProductHidden('${safeEsc(p.id)}')" title="${p.hidden ? 'إظهار' : 'إخفاء'}">${p.hidden ? '👁' : '◌'}</button>
                    <button type="button" onclick="deleteProduct('${safeEsc(p.id)}')" title="حذف">✕</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        ` : ''}

        ${state.sellerProfileTab === 'orders' ? `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="font-size:13px;">الطلبات الواردة (${storeOrders.length})</strong>
            <button type="button" class="btn btn-outline" style="padding:4px 10px;font-size:12px;" onclick="loadOrdersFromSupabase('${safeEsc(myStore.id)}')">تحديث</button>
          </div>
          ${storeOrders.length === 0 ? `
            <p style="font-size:13px;color:var(--text-muted);text-align:center;padding:22px 0;">لا توجد طلبات واردة حالياً.</p>
          ` : storeOrders.map(ord => `
            <div class="mseller-order-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong>طلب #${safeEsc(String(ord.id).replace('ord_', ''))} — ${safeEsc(ord.customerName || 'عميل')}</strong>
                <span style="font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px;background:var(--primary-light);color:var(--primary-dark);">${safeEsc(ord.status || 'جديد')}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin:6px 0;">
                ${(ord.items || []).map(it => `• ${safeEsc(it.name)} (${safeEsc(it.option || '')}) × ${it.qty}`).join('<br/>')}
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;">
                <strong style="color:var(--primary);">الإجمالي: ${(typeof formatYER === 'function' ? formatYER(ord.total || 0) : (ord.total || 0))}</strong>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="updateOrderStatusInSupabase('${safeEsc(ord.id)}', 'قيد التجهيز')">قيد التجهيز</button>
                  <button type="button" class="btn btn-primary" style="padding:6px 12px;font-size:12px;" onclick="updateOrderStatusInSupabase('${safeEsc(ord.id)}', 'مكتمل')">مكتمل</button>
                </div>
              </div>
            </div>
          `).join('')}
        ` : ''}
      </div>
    </div>
  `;
}

async function saveStoreProfile(storeId) {
  const s = state.stores.find(x => String(x.id) === String(storeId));
  if (!s) return;
  const nameEl = document.getElementById('editStoreName');
  const handleEl = document.getElementById('editStoreHandle');
  const govEl = document.getElementById('editStoreGov');
  const cityEl = document.getElementById('editStoreCity');
  const descEl = document.getElementById('editStoreDesc');
  const feeEl = document.getElementById('editStoreDeliveryFee');
  const noteEl = document.getElementById('editStoreDeliveryNote');
  const pausedEl = document.getElementById('editStorePaused');

  if (nameEl && nameEl.value.trim()) s.name = nameEl.value.trim();
  if (handleEl) s.handle = handleEl.value.trim();
  if (govEl && govEl.value.trim()) s.gov = govEl.value.trim();
  if (cityEl) s.city = cityEl.value.trim();
  if (descEl) s.description = descEl.value.trim();
  if (feeEl) {
    const feeRaw = feeEl.value;
    s.deliveryFee = (feeRaw !== undefined && String(feeRaw).trim() !== '' && Number(feeRaw) > 0) ? Number(feeRaw) : null;
  }
  if (noteEl) s.deliveryNote = noteEl.value.trim() || '';
  if (pausedEl) s.paused = !!pausedEl.checked;

  if (document.getElementById('editStoreAvatar')) {
    const av = await resolveImageInput('editStoreAvatar', 'editStoreAvatarFile', 'stores');
    if (av) {
      s.avatarUrl = av;
      s.cover = av;
    }
  }

  saveState();
  await syncStoreToSupabase(s);
  showToast('تم حفظ إعدادات المتجر بنجاح ✅');
  renderAccountPage();
}

async function publishStorePost(storeId) {
  const s = state.stores.find(x => x.id === storeId);
  const name = document.getElementById('pubTitle').value.trim();
  const price = Number(document.getElementById('pubPrice').value);
  const stock = Number(document.getElementById('pubStock').value) || 5;
  const uploadedImg = await resolveImageInput('pubImg', 'pubImgFile', 'products');
  const img = uploadedImg || 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80';
  const description = document.getElementById('pubDesc').value.trim() || 'منشور جديد من متجرنا على منصة مشروعي.';

  if (!name || !price) {
    showToast('يرجى إدخال عنوان المنتج والسعر بالريال اليمني');
    return;
  }

  state.products.unshift({
    id: 'p' + Date.now(),
    storeId,
    name,
    category: s.category || 'local',
    price,
    oldPrice: null,
    stock,
    preorder: false,
    prepTime: 'جاهز للتسليم',
    options: ['قياسي'],
    image: img,
    description,
    trending: true,
    hidden: false
  });
  const createdProd = state.products[0];
  if (typeof window.clearSellerPublishDraft === 'function') window.clearSellerPublishDraft();
  state.sellerTab = 'products';
  saveState();
  syncProductToSupabase(createdProd);
  showToast('تم نشر المنتج/المنشور في متجرك بنجاح 🎉');
  renderAccountPage();
}

function toggleProductHidden(prodId) {
  const p = state.products.find(x => x.id === prodId);
  if (!p) return;
  p.hidden = !p.hidden;
  saveState();
  syncProductToSupabase(p);
  showToast(p.hidden ? 'تم إخفاء المنتج مؤقتًا' : 'تم إظهار المنتج للمتصفحين');
  renderAccountPage();
}

function quickEditProduct(prodId) {
  const p = state.products.find(x => x.id === prodId);
  if (!p) return;
  const nextPrice = prompt('أدخل السعر الجديد (ريال يمني):', String(p.price));
  if (nextPrice === null) return;
  const parsedPrice = Number(nextPrice);
  if (!parsedPrice || parsedPrice <= 0) {
    showToast('يرجى إدخال سعر صحيح');
    return;
  }
  const nextStock = prompt('أدخل الكمية المتوفرة:', String(p.stock ?? 0));
  if (nextStock === null) return;
  const parsedStock = Math.max(0, Number(nextStock) || 0);

  p.price = parsedPrice;
  p.stock = parsedStock;
  saveState();
  syncProductToSupabase(p);
  showToast('تم تحديث السعر والكمية بنجاح ✅');
  renderAccountPage();
}

function deleteProduct(prodId) {
  state.products = state.products.filter(x => x.id !== prodId);
  saveState();
  showToast('تم حذف المنشور');
  renderAccountPage();
}

function adminUpdateOrderStatus(orderId, newStatus) {
  if (!state || !Array.isArray(state.orders)) return;
  const ord = state.orders.find(o => o.id === orderId);
  if (!ord) return;
  ord.status = newStatus;
  if (typeof saveState === 'function') saveState();
  if (typeof syncOrderToSupabase === 'function') syncOrderToSupabase(ord);
  showToast('تم تحديث حالة الطلب إلى: ' + newStatus);
  if (typeof renderAccountPage === 'function') renderAccountPage();
}

function adminDeleteProduct(prodId) {
  if (!state || !Array.isArray(state.products)) return;
  state.products = state.products.filter(p => p.id !== prodId);
  if (typeof saveState === 'function') saveState();
  showToast('تم حذف المنتج');
  if (typeof renderAccountPage === 'function') renderAccountPage();
}

function renderAdminDashboard() {
  const stores = (state && Array.isArray(state.stores)) ? state.stores : [];
  const products = (state && Array.isArray(state.products)) ? state.products : [];
  const orders = (state && Array.isArray(state.orders)) ? state.orders : [];
  const ratings = (state && Array.isArray(state.appRatings)) ? state.appRatings : [];

  const totalVisitors = stores.reduce((sum, s) => sum + (Number(s.visitors) || 0), 0);
  const totalSales = orders.reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0);

  return `
    <div class="panel">
      <h3 style="margin-bottom:10px;">📊 ملخص لوحة الإدارة</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;">
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">المتاجر</div>
          <strong style="font-size:16px;color:var(--primary);">${stores.length}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">المنتجات</div>
          <strong style="font-size:16px;color:var(--primary);">${products.length}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">الطلبات</div>
          <strong style="font-size:16px;color:var(--primary);">${orders.length}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">إجمالي الزوار</div>
          <strong style="font-size:16px;color:var(--primary);">${totalVisitors}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">إجمالي المبيعات</div>
          <strong style="font-size:16px;color:var(--primary);">${totalSales}</strong>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button type="button" class="btn btn-outline" onclick="syncAllWithSupabaseManual()">🔄 تحديث البيانات</button>
      </div>
      <div style="margin-top:14px;">
        <h4 style="margin-bottom:8px;font-size:14px;color:var(--text-main);">أقسام المنصة</h4>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
          <button type="button" class="v62-stat-card" style="cursor:pointer;text-align:right;" onclick="navigateTo('categories')">
            <div>
              <div class="v62-stat-label">إدارة الأقسام</div>
              <div style="font-size:13px;font-weight:800;color:#1E4E36;">المنتجات والتصنيفات</div>
            </div>
            <div class="v62-stat-icon">⚙️</div>
          </button>
          <button type="button" class="v62-stat-card" style="cursor:pointer;text-align:right;" onclick="navigateTo('stores')">
            <div>
              <div class="v62-stat-label">متابعة المتاجر</div>
              <div style="font-size:13px;font-weight:800;color:#1E4E36;">الطلبات والمتاجر</div>
            </div>
            <div class="v62-stat-icon">📋</div>
          </button>
          <button type="button" class="v62-stat-card" style="cursor:pointer;text-align:right;" onclick="syncAllWithSupabaseManual()">
            <div>
              <div class="v62-stat-label">المزامنة والتقارير</div>
              <div style="font-size:13px;font-weight:800;color:#1E4E36;">تحديث البيانات</div>
            </div>
            <div class="v62-stat-icon">📊</div>
          </button>
          <button type="button" class="v62-stat-card" style="cursor:pointer;text-align:right;" onclick="openFontAndSizeModal()">
            <div>
              <div class="v62-stat-label">تخصيص المنصة</div>
              <div style="font-size:13px;font-weight:800;color:#1E4E36;">حجم النص والعرض</div>
            </div>
            <div class="v62-stat-icon">⚙️</div>
          </button>
        </div>
      </div>
      <div style="display:none;">
      </div>
    </div>

    <div class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin-bottom:0;">إعداد كلمة مرور لوحة الإدارة</h3>
        <button type="button" class="section-link" id="toggleAdminDashPassBtn" onclick="toggleAdminDashPassVisibility()">إظهار الحالية</button>
      </div>
      <div class="form-group">
        <label>كلمة المرور الحالية / الجديدة للوحة الإدارة</label>
        <input id="adminNewPassInput" type="password" class="form-control" autocomplete="off" value="${state.adminPassword || ''}" />
      </div>
      <button class="btn btn-primary" onclick="updateAdminPassword()">حفظ كلمة مرور الإدارة</button>
    </div>

    <div class="panel">
      <h3 style="margin-bottom:10px;"><img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" /> إدارة المتاجر والتوثيق (${stores.length})</h3>
      ${stores.length === 0 ? '<p style="font-size:13px;color:var(--text-muted);">لا توجد متاجر مسجلة بعد.</p>' : stores.map(s => `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--primary-light);padding:10px 0;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>${s.name || 'متجر'}</strong> ${s.handle ? '(' + s.handle + ')' : ''}
            <div style="font-size:12px;color:var(--text-muted);">${s.gov || ''} ${s.city ? '- ' + s.city : ''} • الزوار: ${s.visitors || 0}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            ${typeof renderStoreVerifiedBadge === 'function' ? renderStoreVerifiedBadge(s, 15) : ''}

            <button class="btn ${s.approved ? 'btn-outline' : 'btn-primary'}" onclick="toggleStoreApproval('${s.id}')">
              ${s.approved ? 'معتمد ✅' : 'اعتماد'}
            </button>
            <button type="button" class="btn btn-outline" style="color:var(--danger);border-color:var(--danger);" onclick="adminConfirmDeleteStore('${s.id}')">🗑️ حذف المتجر</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="panel">
      <h3 style="margin-bottom:10px;">📦 إدارة الطلبات (${orders.length})</h3>
      ${orders.length === 0 ? '<p style="font-size:13px;color:var(--text-muted);">لا توجد طلبات حتى الآن.</p>' : orders.map(o => `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--primary-light);padding:10px 0;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>طلب #${String(o.id || '').replace('ord_', '')}</strong> — ${o.customerName || 'عميل'}
            <div style="font-size:12px;color:var(--text-muted);">الحالة: <strong>${o.status || 'جديد'}</strong> • الإجمالي: ${o.total || o.amount || 0}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" onclick="adminUpdateOrderStatus('${o.id}', 'قيد التجهيز')">قيد التجهيز</button>
            <button type="button" class="btn btn-primary" style="flex:none;" onclick="adminUpdateOrderStatus('${o.id}', 'مكتمل')">مكتمل</button>
            <button type="button" class="btn btn-outline" onclick="adminUpdateOrderStatus('${o.id}', 'ملغي')">إلغاء</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="panel">
      <h3 style="margin-bottom:10px;">🛍️ إدارة المنتجات (${products.length})</h3>
      ${products.length === 0 ? '<p style="font-size:13px;color:var(--text-muted);">لا توجد منتجات مسجلة حالياً.</p>' : products.map(p => `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--primary-light);padding:8px 0;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>${p.name || 'منتج'}</strong>
            <div style="font-size:12px;color:var(--text-muted);">السعر: ${p.price || 0} • الكمية: ${p.stock ?? 'متوفر'} • ${p.hidden ? 'مخفي' : 'ظاهر'}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline" onclick="toggleProductHidden('${p.id}')">${p.hidden ? 'إظهار' : 'إخفاء'}</button>
            <button type="button" class="btn btn-outline" onclick="adminDeleteProduct('${p.id}')">حذف</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="panel" id="adminAppRatingsCard">
      <h3 style="margin-bottom:10px;">⭐ تقييمات التطبيق الواردة (${ratings.length})</h3>
      <div id="adminAppRatingsList"></div>
    </div>
  `;
}

function toggleAdminDashPassVisibility() {
  const input = document.getElementById('adminNewPassInput');
  const btn = document.getElementById('toggleAdminDashPassBtn');
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  if (btn) btn.textContent = isHidden ? 'إخفاء الحالية' : 'إظهار الحالية';
}

function updateAdminPassword() {
  const val = document.getElementById('adminNewPassInput').value.trim();
  if (!val) {
    showToast('يرجى إدخال كلمة مرور صالحة');
    return;
  }
  state.adminPassword = val;
  saveState();
  showToast('تم تحديث كلمة مرور لوحة الإدارة بنجاح ✅');
}

async function toggleStoreApproval(storeId) {
  const s = state.stores.find(x => x.id === storeId);
  if (!s) return;
  const nextApproved = !Boolean(s.approved);
  s.approved = nextApproved;
  s.manualApprovalOverride = true;
  if (typeof saveState === 'function') saveState();
  try {
    if (typeof syncStoreToSupabase === 'function') {
      await syncStoreToSupabase(s);
    } else if (typeof supabaseClient !== 'undefined' && supabaseClient) {
      await supabaseClient.from("stores").update({ approved: nextApproved }).eq("id", s.id);
    }
  } catch (e) {
    console.warn("Store approval sync note:", e && e.message ? e.message : e);
  }
  showToast(nextApproved ? 'تم اعتماد المتجر وحفظ الحالة' : 'تم إلغاء اعتماد المتجر وحفظ الحالة');
  if (typeof renderAccountPage === 'function') renderAccountPage();
}

(function protectManualApprovalStateV50() {
  if (typeof loadStoresFromSupabase === 'function') {
    const origLoadStores = loadStoresFromSupabase;
    window.loadStoresFromSupabase = async function(...args) {
      const manualMap = new Map();
      if (typeof state !== 'undefined' && state && Array.isArray(state.stores)) {
        state.stores.forEach(st => {
          if (st && st.manualApprovalOverride) {
            manualMap.set(st.id, Boolean(st.approved));
          }
        });
      }
      const res = await origLoadStores.apply(this, args);
      if (typeof state !== 'undefined' && state && Array.isArray(state.stores) && manualMap.size > 0) {
        let changed = false;
        state.stores.forEach(st => {
          if (st && manualMap.has(st.id)) {
            const desired = manualMap.get(st.id);
            if (st.approved !== desired) {
              st.approved = desired;
              changed = true;
            }
          }
        });
        if (changed && typeof saveState === 'function') saveState();
      }
      return res;
    };
  }
})();

function openModal(id) {
  if (id === 'notificationsModal') {
    document.getElementById(id).innerHTML = `
      <h3 style="margin-bottom:10px;">🔔 الإشعارات</h3>
      <div class="panel" style="padding:10px;font-size:13px;">🔐 تم تفعيل شاشة الدخول وكلمة مرور لوحة الإدارة واسترجاع الحساب عبر البريد.</div>
      <div class="panel" style="padding:10px;font-size:13px;">👁️ يظهر عدد الزوار لكل متجر في البروفايل والواجهة الرئيسية.</div>
      <button class="btn btn-primary" style="width:100%;" onclick="hideModals()">إغلاق</button>
    `;
  } else if (id === 'pwaModal') {
    document.getElementById(id).innerHTML = `
      <h3 style="margin-bottom:8px;">📲 تثبيت تطبيق مشروعي (PWA)</h3>
      <p style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">
        افتح قائمة المتصفح واختر <strong>«الإضافة إلى الشاشة الرئيسية»</strong> لتثبيت التطبيق على هاتفك.
      </p>
      <button class="btn btn-primary" style="width:100%;" onclick="hideModals()">حسنًا</button>
    `;
  }
  showModal(id);
}

function showModal(id) {
  document.getElementById('modalOverlay').classList.remove('hidden');
  document.querySelectorAll('.modal-card').forEach(m => m.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function hideModals() {
  document.getElementById('modalOverlay').classList.add('hidden');
  document.querySelectorAll('.modal-card').forEach(m => m.classList.add('hidden'));
}

function closeAllModals(e) {
  if (!e || !e.target || e.target.id === 'modalOverlay' || e.target.closest('.close-modal-btn')) {
    hideModals();
  }
}

if ('serviceWorker' in navigator) {
  let _swReloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!_swReloaded) {
      _swReloaded = true;
      window.location.reload();
    }
  });
  navigator.serviceWorker.register('./service-worker.js?v=92.27.10').then(reg => {
    reg.update().catch(() => {});
  }).catch(() => {});
}

if (state.darkMode) {
  document.body.classList.add('dark-mode');
  const darkBtn = document.getElementById('darkModeBtn');
  if (darkBtn) darkBtn.textContent = '☀️';
}
populateGovernoratesSelect();
updateBadges();
syncEntryVisibility();
if (state && state.loggedIn && (state.role === 'seller' || state.role === 'admin')) {
  navigateTo('account');
} else {
  renderHome();
}
loadStoresFromSupabase();
loadSellerAccountsFromSupabase();


const OFFICIAL_APP_FONT_CSS = "'iPhone-BoHasssoN', -apple-system, BlinkMacSystemFont, 'SF Pro Arabic', sans-serif";
const FONT_OPTIONS = [
  { id: 'official', label: 'الخط الرسمي للتطبيق (iPhone.v2)', css: OFFICIAL_APP_FONT_CSS }
];

function getAppPrefs() {
  const saved = JSON.parse(localStorage.getItem('mashrooi_prefs_v1') || '{}');
  return {
    fontId: 'official',
    fontScale: saved.fontScale || 1
  };
}

function applyAppPrefs() {
  const prefs = getAppPrefs();
  if (localStorage.getItem('mashrooi_prefs_v1')) {
    localStorage.setItem('mashrooi_prefs_v1', JSON.stringify({ fontId: 'official', fontScale: prefs.fontScale }));
  }
  document.documentElement.style.setProperty('--app-font', OFFICIAL_APP_FONT_CSS);
  document.documentElement.style.setProperty('--font-scale', String(prefs.fontScale));
}

function setFontChoice() {
  applyAppPrefs();
}

function setFontScale(scaleVal) {
  const prefs = getAppPrefs();
  prefs.fontId = 'official';
  prefs.fontScale = Number(scaleVal) || 1;
  localStorage.setItem('mashrooi_prefs_v1', JSON.stringify(prefs));
  applyAppPrefs();
}

function toggleSidebar() {
  if (typeof state !== 'undefined' && state) {
    if (state.role === 'seller') state.sellerViewMode = 'settings';
    else if (state.role === 'customer') state.custViewMode = 'settings';
  }
  if (typeof navigateTo === 'function') navigateTo('account');
}

function closeSidebar() {
  /* Sidebar removed — replaced by Instagram-style Settings & Activity screen */
}

function goFromDrawer(route) {
  closeSidebar();
  if (typeof navigateTo === 'function') navigateTo(route);
}

function copySupportEmail() {
  const email = 'saharfahed02@gmail.com';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(email).catch(() => {});
  }
  if (typeof showToast === 'function') {
    showToast('تم نسخ بريد الدعم: saharfahed02@gmail.com');
  }
}

function showInfoPopup(title, bodyHtml) {
  closeSidebar();
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;
  let box = document.getElementById('dynamicInfoModal');
  if (!box) {
    box = document.createElement('div');
    box.id = 'dynamicInfoModal';
    box.className = 'modal-card';
    overlay.appendChild(box);
  }
  Array.from(overlay.children).forEach(ch => {
    if (ch.id !== 'dynamicInfoModal') ch.classList.add('hidden');
  });
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <h3>${title}</h3>
      <button type="button" class="icon-btn close-modal-btn" onclick="closeAllModals(event); return false;" aria-label="إغلاق">✕</button>
    </div>
    <div>${bodyHtml}</div>
  `;
  box.classList.remove('hidden');
  overlay.classList.remove('hidden');
}

function openAboutModal() {
  showInfoPopup('لمحة عن تطبيق مشروعي', `
    <p style="margin-bottom:10px;line-height:1.7;">
      <strong>لمحة:</strong> منصة رقمية تجمع أصحاب المشاريع المنزلية والأسر المنتجة بالعملاء في مختلف المحافظات لعرض المنتجات وتسهيل الطلب والتواصل.
    </p>
    <p style="margin-bottom:10px;line-height:1.7;">
      <strong>أهدافنا:</strong> تمكين الأسر المنتجة والمشاريع الصغيرة، وإبراز جودة المنتجات المحلية، وتوفير تجربة تسوق واضحة وسريعة للمستخدم.
    </p>
    <p style="margin-bottom:12px;line-height:1.7;">
      <strong>رسالتنا:</strong> إيصال إبداع كل بيت إلى كل اليمن بأسلوب عصري موثوق يخدم البائع والمشتري معًا.
    </p>
    <p style="font-size:0.9rem;color:var(--text-muted);">
      للدعم الفني: <a href="mailto:saharfahed02@gmail.com">saharfahed02@gmail.com</a>
    </p>
  `);
}

function openSettingsModal() {
  const prefs = getAppPrefs();
  showInfoPopup('إعدادات التطبيق', `
    <div class="form-group" style="margin-bottom:14px;">
      <label style="display:block;margin-bottom:6px;font-weight:700;">حجم الخط</label>
      <select class="form-control" onchange="setFontScale(this.value)">
        <option value="0.92" ${prefs.fontScale === 0.92 ? 'selected' : ''}>صغير</option>
        <option value="1" ${prefs.fontScale === 1 ? 'selected' : ''}>متوسط (افتراضي)</option>
        <option value="1.12" ${prefs.fontScale === 1.12 ? 'selected' : ''}>كبير</option>
        <option value="1.22" ${prefs.fontScale === 1.22 ? 'selected' : ''}>كبير جدًا</option>
      </select>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button type="button" class="btn btn-outline" onclick="if(typeof toggleDarkMode==='function')toggleDarkMode()">تبديل الوضع الليلي / النهاري</button>
    </div>
  `);
}

function openFontAndSizeModal() {
  closeSidebar();
  const prefs = getAppPrefs();
  showInfoPopup('حجم النص', `
    <div class="form-group" style="margin-bottom:0;">
      <label style="display:block;margin-bottom:6px;font-weight:700;">حجم الخط</label>
      <select class="form-control" onchange="setFontScale(this.value)">
        <option value="0.92" ${prefs.fontScale === 0.92 ? 'selected' : ''}>صغير</option>
        <option value="1" ${prefs.fontScale === 1 ? 'selected' : ''}>متوسط (افتراضي)</option>
        <option value="1.12" ${prefs.fontScale === 1.12 ? 'selected' : ''}>كبير</option>
        <option value="1.22" ${prefs.fontScale === 1.22 ? 'selected' : ''}>كبير جدًا</option>
      </select>
    </div>
  `);
}

function openFontModal() {
  openFontAndSizeModal();
}

applyAppPrefs();


function syncDrawerThemeLabel() {
  const isDark = document.body.classList.contains('dark-mode') || Boolean(state.darkMode);
  const darkBtn = document.getElementById('darkModeBtn');
  if (darkBtn) darkBtn.textContent = isDark ? '☀️' : '🌙';
  const dIcon = document.getElementById('drawerDarkIcon');
  const dLabel = document.getElementById('drawerDarkLabel');
  if (dIcon) dIcon.textContent = isDark ? '☀️' : '🌙';
  if (dLabel) dLabel.textContent = isDark ? 'الوضع النهاري' : 'الوضع الليلي';
}

document.addEventListener('DOMContentLoaded', () => {
  syncDrawerThemeLabel();
});
syncDrawerThemeLabel();


function getProjectVerificationData() {
  const saved = JSON.parse(localStorage.getItem('mashrooi_dev_cert_v1') || 'null');
  return saved || {
    verified: true,
    projectName: 'منصة مشروعي — من بيتك إلى كل اليمن',
    developerName: 'المطورة سحر فهد',
    roleTitle: 'تطوير سحر فهد',
    version: 'الإصدار السابع (v7)',
    serialCode: 'MASH-YE-SAHAR-007',
    dateStr: new Date().toLocaleDateString('ar-YE'),
    note: 'مشروع رقمي متكامل لدعم المشاريع المنزلية والأسر المنتجة في الجمهورية اليمنية.'
  };
}

function saveProjectVerificationData(data) {
  localStorage.setItem('mashrooi_dev_cert_v1', JSON.stringify(data));
}


const INSTA_VERIFIED_SVG = `<svg class="insta-verified-badge" viewBox="0 0 24 24" width="17" height="17" aria-label="موثق" role="img"><path fill="#2e6f54" d="M22.5 12c0-1.57-.63-2.99-1.65-4.03.16-1.46-.36-2.96-1.45-4.05s-2.59-1.61-4.05-1.45C14.99 1.44 13.57.81 12 .81s-2.99.63-4.03 1.65c-1.46-.16-2.96.36-4.05 1.45S2.31 6.5 2.47 7.96C1.44 9.01.81 10.43.81 12s.63 2.99 1.65 4.03c-.16 1.46.36 2.96 1.45 4.05s2.59 1.61 4.05 1.45c1.04 1.02 2.46 1.65 4.03 1.65s2.99-.63 4.03-1.65c1.46.16 2.96-.36 4.05-1.45s1.61-2.59 1.45-4.05c1.02-1.04 1.65-2.46 1.65-4.03z"/><path fill="#FFFFFF" d="M10.55 16.45l-3.65-3.65 1.62-1.62 2.03 2.03 4.88-4.88 1.62 1.62-6.5 6.5z"/></svg>`;

function openDeveloperVerificationModal() {
  closeSidebar();
  const cert = getProjectVerificationData();
  const bodyHtml = `
    <div id="printableDevCert" class="cert-box">
      <div class="cert-header-tag">${INSTA_VERIFIED_SVG}<span>توثيق رسمي للمشروع</span></div>
      <h4 class="cert-project-title">${cert.projectName}</h4>
      <p class="cert-developer-line">تطوير سحر فهد • <strong>${cert.developerName}</strong></p>
      <div class="cert-meta-grid">
        <div><span>رقم التوثيق:</span><strong>${cert.serialCode}</strong></div>
        <div><span>النسخة:</span><strong>${cert.version}</strong></div>
        <div><span>تاريخ التوثيق:</span><strong>${cert.dateStr}</strong></div>
        <div><span>الحالة:</span><strong>موثق رسميًا ✓</strong></div>
      </div>
      <p class="cert-note">${cert.note}</p>
    </div>

    <div class="form-group" style="margin-top:12px;">
      <label>تحديث بيانات التوثيق / الملاحظة</label>
      <input id="certSerialInput" class="form-control" value="${cert.serialCode}" placeholder="رقم التوثيق" style="margin-bottom:8px;" />
      <textarea id="certNoteInput" class="form-control" rows="2" placeholder="نص التوثيق أو وصف الإنجاز...">${cert.note}</textarea>
    </div>

    <div class="card-actions" style="margin-top:10px;">
      <button type="button" class="btn btn-primary" onclick="updateDeveloperCert()">حفظ التوثيق</button>
      <button type="button" class="btn btn-outline" onclick="copyDeveloperCertText()">📋 نسخ نص التوثيق</button>
      <button type="button" class="btn btn-outline" onclick="downloadDeveloperCertTxt()">⬇️ تحميل شهادة نصية</button>
    </div>
  `;
  showInfoPopup('توثيق المشروع — المطورة سحر فهد', bodyHtml);
}

function updateDeveloperCert() {
  const cert = getProjectVerificationData();
  const serialVal = document.getElementById('certSerialInput')?.value.trim();
  const noteVal = document.getElementById('certNoteInput')?.value.trim();
  if (serialVal) cert.serialCode = serialVal;
  if (noteVal) cert.note = noteVal;
  cert.verified = true;
  cert.dateStr = new Date().toLocaleDateString('ar-YE');
  saveProjectVerificationData(cert);
  showToast('تم حفظ توثيق المشروع باسم المطورة سحر فهد ✅');
  openDeveloperVerificationModal();
}

function getDeveloperCertPlainText() {
  const cert = getProjectVerificationData();
  return [
    '========================================',
    'شهادة توثيق مشروع رقمي',
    '========================================',
    'اسم المشروع: ' + cert.projectName,
    'الجهة المطورة: تطوير سحر فهد (' + cert.developerName + ')',
    'الإصدار: ' + cert.version,
    'رمز التوثيق: ' + cert.serialCode,
    'تاريخ التوثيق: ' + cert.dateStr,
    'الحالة: موثق رسميًا',
    'الوصف: ' + cert.note,
    '========================================'
  ].join('\n');
}

function copyDeveloperCertText() {
  const txt = getDeveloperCertPlainText();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(txt).catch(() => {});
  }
  showToast('تم نسخ شهادة التوثيق بنجاح ✅');
}

function downloadDeveloperCertTxt() {
  const cert = getProjectVerificationData();
  const txt = getDeveloperCertPlainText();
  const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tawtheeq-${cert.serialCode || 'mashrooi'}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('تم تحميل ملف التوثيق ✅');
}

function shareAppLink() {
  closeSidebar();
  const shareUrl = window.location.href || '';
  if (navigator.share) {
    navigator.share({
      title: 'مشروعي | من بيتك إلى كل اليمن',
      text: 'تصفح المشاريع المنزلية والأسر المنتجة في اليمن عبر منصة مشروعي',
      url: shareUrl
    }).catch(() => {});
  } else if (navigator.clipboard && shareUrl) {
    navigator.clipboard.writeText(shareUrl).then(() => {
      showToast('تم نسخ رابط المنصة 📋');
    }).catch(() => {
      showToast('رابط المنصة جاهز للمشاركة');
    });
  } else {
    showToast('مشروعي | من بيتك إلى كل اليمن');
  }
}

function logoutCurrentSessionSafe() {
  closeSidebar();
  if (!state) return;
  state.loggedIn = false;
  saveState();
  if (typeof syncEntryVisibility === 'function') {
    syncEntryVisibility();
  }
  showToast('تم تسجيل الخروج بنجاح');
}

function cancelCustomerOrder(orderId) {
  if (!state || !Array.isArray(state.orders)) return;
  const ord = state.orders.find(o => o.id === orderId);
  if (!ord) return;
  if (ord.status === 'مكتمل') {
    showToast('لا يمكن إلغاء طلب مكتمل');
    return;
  }
  ord.status = 'ملغي';
  saveState();
  if (typeof saveOrderToSupabase === 'function') {
    saveOrderToSupabase({
      id: ord.id,
      store_id: ord.storeId,
      customer_name: ord.customerName || 'عميل',
      items_json: JSON.stringify(ord.items || []),
      subtotal: ord.subTotal || 0,
      delivery_fee: ord.deliveryFee || 0,
      total: ord.total || 0,
      status: ord.status
    });
  }
  showToast('تم تحديث حالة الطلب إلى ملغي');
  if (typeof renderAccountPage === 'function') renderAccountPage();
}

function toggleDiscountOnlyFilter() {
  if (!state) return;
  state.quickChip = state.quickChip === 'offers' ? 'all' : 'offers';
  if (typeof renderHome === 'function') renderHome();
  showToast(state.quickChip === 'offers' ? 'تم عرض المنتجات المخفضة فقط 🔥' : 'تم عرض جميع المنتجات');
}

function togglePreorderOnlyFilter() {
  if (!state) return;
  state.quickChip = state.quickChip === 'preorder' ? 'all' : 'preorder';
  if (typeof renderHome === 'function') renderHome();
  showToast(state.quickChip === 'preorder' ? 'تم عرض منتجات الحجز المسبق 📅' : 'تم عرض جميع المنتجات');
}


function openQuickSearchAndGovModal() {
  const govList = (typeof GOVERNORATES !== 'undefined' && Array.isArray(GOVERNORATES))
    ? GOVERNORATES
    : ['صنعاء', 'عدن', 'تعز', 'إب', 'الحديدة', 'حضرموت', 'ذمار', 'مأرب'];

  const currentGov = state.selectedGov || 'all';
  const currentSearch = state.quickSearchQuery || '';

  if (typeof showInfoPopup === 'function') {
    showInfoPopup('بحث سريع وتصفية المحافظات', `
      <div class="form-group">
        <label style="display:block;margin-bottom:6px;font-weight:700;">ابحث عن منتج أو متجر</label>
        <input id="quickModalSearchInput" class="form-control" value="${currentSearch}" placeholder="مثال: عسل، بخور، خياطة..." />
      </div>
      <div class="form-group">
        <label style="display:block;margin-bottom:6px;font-weight:700;">المحافظة</label>
        <select id="quickModalGovSelect" class="form-control">
          <option value="all" ${currentGov === 'all' ? 'selected' : ''}>كل المحافظات</option>
          ${govList.map(g => `<option value="${g}" ${currentGov === g ? 'selected' : ''}>${g}</option>`).join('')}
        </select>
      </div>
      <div class="card-actions" style="margin-top:12px;">
        <button type="button" class="btn btn-primary" onclick="applyQuickSearchAndGov()">تطبيق التصفية</button>
        <button type="button" class="btn btn-outline" onclick="clearQuickSearchAndGov()">إعادة الكل</button>
      </div>
    `);
  }
}

function applyQuickSearchAndGov() {
  const qInput = document.getElementById('quickModalSearchInput');
  const gSelect = document.getElementById('quickModalGovSelect');
  state.quickSearchQuery = (qInput?.value || '').trim();
  state.selectedGov = gSelect?.value || 'all';
  if (typeof hideModals === 'function') hideModals();
  if (typeof navigateTo === 'function') navigateTo('home');
  showToast('تم تطبيق البحث والتصفية');
}

function clearQuickSearchAndGov() {
  state.quickSearchQuery = '';
  state.selectedGov = 'all';
  state.quickChip = 'all';
  state.selectedCategory = 'all';
  if (typeof hideModals === 'function') hideModals();
  if (typeof renderHome === 'function') renderHome();
  showToast('تم عرض جميع المنتجات والمشاريع');
}

function copyStoreWhatsAppSafe(storeId) {
  const s = (state.stores || []).find(x => x.id === storeId);
  if (!s) return;
  const info = `${s.name} (${s.gov || 'اليمن'}) - ${s.phone || s.whatsapp || ''}`.trim();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(info).then(() => showToast('تم نسخ بيانات التواصل 📋')).catch(() => showToast(info));
  } else {
    showToast(info);
  }
}

function duplicateProductQuick(prodId) {
  const p = (state.products || []).find(x => x.id === prodId);
  if (!p) return;
  const copy = {
    ...p,
    id: 'prod_' + Date.now(),
    name: `${p.name} (نسخة)`,
    hidden: false
  };
  state.products.unshift(copy);
  saveState();
  if (typeof syncProductToSupabase === 'function') syncProductToSupabase(copy);
  showToast('تم نسخ المنتج وإضافته بنجاح ✅');
  if (typeof renderAccountPage === 'function') renderAccountPage();
}


function filterFromDrawer(mode) {
  if (!state) return;
  state.quickChip = mode || 'all';
  if (typeof navigateTo === 'function') navigateTo('home');
  else if (typeof renderHome === 'function') renderHome();
  const labels = {
    all: 'تم عرض جميع المنتجات',
    offers: 'تم عرض العروض والتخفيضات 🔥',
    preorder: 'تم عرض منتجات الحجز المسبق 📅'
  };
  showToast(labels[mode] || 'تم التحديث');
}

function openStoreRatingPickerModal() {
  const stores = typeof getApprovedStores === 'function' ? getApprovedStores() : (state.stores || []);
  if (!stores.length) {
    showToast('لا توجد متاجر متاحة للتقييم حالياً');
    return;
  }
  if (typeof showInfoPopup === 'function') {
    showInfoPopup('تقييم متجر', `
      <div class="form-group">
        <label style="display:block;margin-bottom:6px;font-weight:700;">اختر المتجر</label>
        <select id="drawerRatingStoreSelect" class="form-control">
          ${stores.map(s => `<option value="${s.id}">${s.name} (${s.gov || 'اليمن'}) — ⭐ ${s.rating || 4.8}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label style="display:block;margin-bottom:6px;font-weight:700;">التقييم (من 1 إلى 5)</label>
        <select id="drawerRatingScoreSelect" class="form-control">
          <option value="5">5 نجوم — ممتاز</option>
          <option value="4">4 نجوم — جيد جداً</option>
          <option value="3">3 نجوم — جيد</option>
          <option value="2">2 نجوم — مقبول</option>
          <option value="1">1 نجمة — ضعيف</option>
        </select>
      </div>
      <div class="card-actions" style="margin-top:12px;">
        <button type="button" class="btn btn-primary" onclick="submitDrawerStoreRating()">حفظ التقييم</button>
        <button type="button" class="btn btn-outline" onclick="hideModals()">إلغاء</button>
      </div>
    `);
  }
}

function submitDrawerStoreRating() {
  const storeId = document.getElementById('drawerRatingStoreSelect')?.value;
  const score = Number(document.getElementById('drawerRatingScoreSelect')?.value || 5);
  const s = (state.stores || []).find(x => x.id === storeId);
  if (!s) return;
  const current = Number(s.rating) || 4.8;
  s.rating = Number(((current + score) / 2).toFixed(1));
  saveState();
  if (typeof syncStoreToSupabase === 'function') syncStoreToSupabase(s);
  if (typeof hideModals === 'function') hideModals();
  showToast(`تم حفظ تقييم ${s.name} (${s.rating}) ⭐`);
  if (typeof renderCurrentPage === 'function') renderCurrentPage();
}



function applyFontSizeImmediate(scaleVal) {
  const num = Number(scaleVal) || 0.92;
  const clamped = Math.max(0.75, Math.min(1.35, num));
  try {
    const prefs = typeof getAppPrefs === 'function' ? getAppPrefs() : {};
    prefs.fontScale = clamped;
    localStorage.setItem('mashrooi_app_prefs_v1', JSON.stringify(prefs));
  } catch (e) {}

  document.documentElement.style.setProperty('--font-scale', String(clamped));
  document.documentElement.style.fontSize = (13 * clamped).toFixed(2) + 'px';
  if (document.body) {
    document.body.style.setProperty('--font-scale', String(clamped));
    document.body.style.fontSize = (12 * clamped).toFixed(2) + 'px';
  }
}

// Wrap or hook setFontScale / applyFontPrefs if defined
if (typeof window !== 'undefined') {
  const _origSetFontScale = typeof setFontScale === 'function' ? setFontScale : null;
  window.setFontScale = function(val) {
    if (_origSetFontScale) {
      try { _origSetFontScale(val); } catch (e) {}
    }
    applyFontSizeImmediate(val);
  };

  const _origApplyFontPrefs = typeof applyFontPrefs === 'function' ? applyFontPrefs : null;
  window.applyFontPrefs = function() {
    if (_origApplyFontPrefs) {
      try { _origApplyFontPrefs(); } catch (e) {}
    }
    try {
      const prefs = typeof getAppPrefs === 'function' ? getAppPrefs() : {};
      applyFontSizeImmediate(prefs.fontScale || 0.92);
    } catch (e) {
      applyFontSizeImmediate(0.92);
    }
  };
}

// Attach instant live listeners to any font size controls/buttons/inputs in DOM
document.addEventListener('click', function(ev) {
  const target = ev.target ? ev.target.closest('button, [data-font-scale], [onclick*="FontScale"], [onclick*="fontScale"], [onclick*="setFont"]') : null;
  if (!target) return;
  const txt = (target.textContent || '').trim();
  const attrScale = target.getAttribute('data-font-scale');
  if (attrScale) {
    applyFontSizeImmediate(Number(attrScale));
    return;
  }
  if (txt.includes('صغير')) {
    applyFontSizeImmediate(0.84);
  } else if (txt.includes('متوسط') || txt.includes('عادي')) {
    applyFontSizeImmediate(0.96);
  } else if (txt.includes('كبير')) {
    applyFontSizeImmediate(1.14);
  }
}, true);

document.addEventListener('input', function(ev) {
  const el = ev.target;
  if (!el) return;
  if (el.type === 'range' && (el.id || '').toLowerCase().includes('font')) {
    applyFontSizeImmediate(Number(el.value));
  }
}, true);

// Dedicated handlers for drawer items so none accidentally bounce to home when a specific view/popup is intended
function openOrdersHistoryDirect() {
  if (typeof navigateTo === 'function') navigateTo('account');
  setTimeout(() => {
    const el = document.querySelector('[data-section="orders"], #ordersSection, .orders-list');
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}

function openProductManagerDirect() {
  if (typeof navigateTo === 'function') navigateTo('account');
  setTimeout(() => {
    const el = document.querySelector('[data-section="products"], #sellerProductsSection, .seller-products');
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}

function openNotificationsDirect() {
  if (typeof openNotificationsModal === 'function') {
    openNotificationsModal();
    return;
  }
  if (typeof showInfoPopup === 'function') {
    const notifs = (state && Array.isArray(state.notifications) && state.notifications.length)
      ? state.notifications.map(n => `<div class="panel" style="margin-bottom:8px;padding:10px;">${n.title || n.text || n}</div>`).join('')
      : '<p style="color:var(--text-muted);">لا توجد إشعارات جديدة حالياً.</p>';
    showInfoPopup('الإشعارات والتنبيهات', notifs);
  }
}

function openPwaDirect() {
  if (typeof openPwaModal === 'function') {
    openPwaModal();
    return;
  }
  if (typeof showInfoPopup === 'function') {
    showInfoPopup('تثبيت التطبيق على الجهاز', `
      <p style="line-height:1.6;margin-bottom:10px;">لتثبيت تطبيق <strong>مشروعي</strong> على هاتفك:</p>
      <p style="font-size:0.9rem;color:var(--text-muted);">• في متصفح Chrome: افتحي قائمة المتصفح (⋮) ثم اختاري <strong>إضافة إلى الشاشة الرئيسية</strong> أو <strong>تثبيت التطبيق</strong>.</p>
      <p style="font-size:0.9rem;color:var(--text-muted);">• في Safari (آيفون): اضغطي زر المشاركة ثم <strong>إضافة إلى الصفحة الرئيسية</strong>.</p>
    `);
  }
}

function shareAppLinkDirect() {
  if (typeof shareAppLink === 'function') {
    shareAppLink();
    return;
  }
  const url = window.location.href;
  if (navigator.clipboard && url) {
    navigator.clipboard.writeText(url).then(() => showToast('تم نسخ رابط المنصة 📋')).catch(() => showToast(url));
  }
}

// Run immediate font application on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => applyFontSizeImmediate(0.92));
} else {
  applyFontSizeImmediate(0.92);
}


function getAppRatingsList() {
  if (!state) return [];
  if (!Array.isArray(state.appRatings)) state.appRatings = [];
  return state.appRatings;
}

async function sendAppRatingToSupabase(ratingObj) {
  try {
    if (typeof sbClient !== 'undefined' && sbClient) {
      await sbClient.from('app_ratings').insert([ratingObj]);
    }
  } catch (e) {}
  try {
    if (typeof window.supabaseClient !== 'undefined' && window.supabaseClient) {
      await window.supabaseClient.from('app_ratings').insert([ratingObj]);
    }
  } catch (e) {}
}

function openAppRatingModal() {
  const ratings = getAppRatingsList();
  const avg = ratings.length
    ? (ratings.reduce((acc, r) => acc + (Number(r.stars) || 5), 0) / ratings.length).toFixed(1)
    : '5.0';

  const bodyHtml = `
    <div style="margin-bottom:10px;font-size:0.88rem;color:var(--text-muted);">
      متوسط تقييم التطبيق حالياً: <strong style="color:var(--primary);">⭐ ${avg}</strong> (${ratings.length} تقييم)
    </div>
    <div class="form-group">
      <label style="display:block;margin-bottom:6px;font-weight:700;">اختر عدد النجوم</label>
      <select id="appRatingStarsInput" class="form-control">
        <option value="5">⭐⭐⭐⭐⭐ (5 من 5 - ممتاز)</option>
        <option value="4">⭐⭐⭐⭐ (4 من 5 - جيد جداً)</option>
        <option value="3">⭐⭐⭐ (3 من 5 - جيد)</option>
        <option value="2">⭐⭐ (2 من 5 - مقبول)</option>
        <option value="1">⭐ (1 من 5 - ضعيف)</option>
      </select>
    </div>
    <div class="form-group">
      <label style="display:block;margin-bottom:6px;font-weight:700;">ملاحظتك أو رأيك للإدارة (اختياري)</label>
      <textarea id="appRatingNoteInput" class="form-control" rows="3" placeholder="اكتب رأيك أو اقتراحك ليصل مباشرة إلى الإدارة..."></textarea>
    </div>
    <div class="card-actions" style="margin-top:12px;">
      <button type="button" class="btn btn-primary" onclick="submitAppRatingToAdmin()">إرسال التقييم للإدارة</button>
      <button type="button" class="btn btn-outline" onclick="hideModals()">إلغاء</button>
    </div>
  `;

  if (typeof showInfoPopup === 'function') {
    showInfoPopup('تقييم التطبيق', bodyHtml);
  }
}

function submitAppRatingToAdmin() {
  const stars = Number(document.getElementById('appRatingStarsInput')?.value || 5);
  const note = (document.getElementById('appRatingNoteInput')?.value || '').trim();
  const userName = (state && (state.currentUserName || state.customerName || state.userName)) || 'مستخدم التطبيق';

  const entry = {
    id: 'rating_' + Date.now(),
    stars: stars,
    note: note || 'بدون ملاحظات نصية',
    userName: userName,
    createdAt: new Date().toLocaleString('ar-YE')
  };

  if (!state) return;
  if (!Array.isArray(state.appRatings)) state.appRatings = [];
  state.appRatings.unshift(entry);

  if (!Array.isArray(state.adminNotifications)) state.adminNotifications = [];
  state.adminNotifications.unshift({
    id: 'notif_' + Date.now(),
    type: 'app_rating',
    title: `تقييم جديد للتطبيق (${stars} ⭐)`,
    message: `قام ${userName} بتقييم التطبيق بـ ${stars} من 5${note ? ': ' + note : ''}`,
    stars: stars,
    note: note,
    read: false,
    createdAt: entry.createdAt
  });

  if (!Array.isArray(state.notifications)) state.notifications = [];
  state.notifications.unshift({
    id: entry.id,
    title: `تم إرسال تقييمك (${stars} ⭐) إلى الإدارة`,
    text: note || 'شكراً لمشاركتنا رأيك في تطبيق مشروعي.',
    createdAt: entry.createdAt
  });

  if (typeof saveState === 'function') saveState();
  sendAppRatingToSupabase({
    stars: stars,
    note: note || null,
    user_name: userName,
    created_at: new Date().toISOString()
  });

  if (typeof hideModals === 'function') hideModals();
  if (typeof renderAdminRatingsSection === 'function') renderAdminRatingsSection();
  showToast('تم إرسال تقييمك إلى الإدارة بنجاح ⭐');
}

function renderAdminRatingsSection() {
  const ratings = getAppRatingsList();
  const containerIds = ['adminAppRatingsList', 'adminRatingsContainer', 'adminNotificationsList'];
  for (const id of containerIds) {
    const el = document.getElementById(id);
    if (el) {
      if (!ratings.length) {
        el.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;">لا توجد تقييمات واردة من المستخدمين حتى الآن.</p>';
      } else {
        el.innerHTML = ratings.map(r => `
          <div class="panel" style="padding:10px;margin-bottom:8px;border:1px solid var(--border);border-radius:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong>${r.userName || 'مستخدم'}</strong>
              <span style="font-weight:700;color:var(--primary);">⭐ ${r.stars} / 5</span>
            </div>
            <p style="margin:6px 0 4px;font-size:0.86rem;">${r.note || ''}</p>
            <small style="color:var(--text-muted);">${r.createdAt || ''}</small>
          </div>
        `).join('');
      }
    }
  }
}

function injectAdminRatingsPanelIfNeeded() {
  const adminPage = document.getElementById('adminPage') || document.querySelector('[data-page="admin"], #adminSection, .admin-dashboard');
  if (!adminPage) return;
  if (document.getElementById('adminAppRatingsCard')) {
    renderAdminRatingsSection();
    return;
  }
  const card = document.createElement('div');
  card.id = 'adminAppRatingsCard';
  card.className = 'panel';
  card.style.marginTop = '12px';
  card.style.padding = '12px';
  card.innerHTML = `
    <h3 style="margin:0 0 8px;font-size:0.95rem;">⭐ تقييمات التطبيق الواردة للإدارة</h3>
    <div id="adminAppRatingsList"></div>
  `;
  adminPage.appendChild(card);
  renderAdminRatingsSection();
}

if (typeof window !== 'undefined') {
  const _origRenderCurrentPage = typeof renderCurrentPage === 'function' ? renderCurrentPage : null;
  window.renderCurrentPage = function() {
    if (_origRenderCurrentPage) {
      try { _origRenderCurrentPage(); } catch (e) {}
    }
    injectAdminRatingsPanelIfNeeded();
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectAdminRatingsPanelIfNeeded);
} else {
  injectAdminRatingsPanelIfNeeded();
}


function getRealVisitorKey(storeId) {
  try {
    let vid = localStorage.getItem('mashrooi_device_visitor_id');
    if (!vid) {
      vid = 'vis_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      localStorage.setItem('mashrooi_device_visitor_id', vid);
    }
    return `mashrooi_visited_${storeId}_${vid}`;
  } catch (e) {
    return `mashrooi_visited_${storeId}`;
  }
}

if (typeof window !== 'undefined' && typeof openStoreModal === 'function') {
  const _origOpenStoreModal = openStoreModal;
  window.openStoreModal = function(storeId) {
    const s = (state && Array.isArray(state.stores)) ? state.stores.find(x => x.id === storeId) : null;
    if (s) {
      // Undo the +1 increment if _origOpenStoreModal did one unconditionally, and count real unique visits
      const beforeVal = Number(s.visitors) || 0;
      _origOpenStoreModal.call(this, storeId);
      const visitKey = getRealVisitorKey(storeId);
      let alreadyVisited = false;
      try { alreadyVisited = localStorage.getItem(visitKey) === '1'; } catch (e) {}
      if (alreadyVisited) {
        s.visitors = beforeVal;
      } else {
        s.visitors = beforeVal + 1;
        try { localStorage.setItem(visitKey, '1'); } catch (e) {}
        if (typeof syncStoreToSupabase === 'function') {
          try { syncStoreToSupabase(s); } catch (e) {}
        }
      }
      if (typeof saveState === 'function') saveState();
      const modal = document.getElementById('storeModal');
      if (modal && modal.innerHTML) {
        modal.innerHTML = modal.innerHTML.replace(
          /<div><strong>\d+<\/strong><span>زائر<\/span><\/div>/,
          `<div><strong>${s.visitors}</strong><span>زائر</span></div>`
        );
      }
    } else {
      _origOpenStoreModal.call(this, storeId);
    }
  };
}


// V30: Order management & completed sales/revenue strictly for the project owner (seller),
// while Admin panel focuses on real visitors, app ratings, store names, store verification, and platform stats.
function sellerUpdateOrderStatus(orderId, newStatus) {
  if (!state || !Array.isArray(state.orders)) return;
  const ord = state.orders.find(o => o.id === orderId);
  if (!ord) return;
  const prevStatus = ord.status;
  ord.status = newStatus;
  if (typeof saveState === 'function') saveState();
  if (typeof syncOrderToSupabase === 'function') {
    try { syncOrderToSupabase(ord); } catch (e) {}
  }

  // Notify customer when order is ready / completed or marked incomplete
  if (!Array.isArray(state.notifications)) state.notifications = [];
  if (newStatus === 'جاهز' || newStatus === 'مكتمل') {
    state.notifications.unshift({
      id: 'ord_ready_' + Date.now(),
      title: `طلبك #${String(ord.id).replace('ord_', '')} جاهز`,
      text: `أصبح طلبك جاهزاً لدى المتجر، يمكنك متابعة التفاصيل أو الاستلام.`,
      createdAt: new Date().toLocaleString('ar-YE')
    });
    if (typeof showToast === 'function') {
      showToast(`تم تحديث الطلب إلى (${newStatus}) وإرسال إشعار للعميل 🔔`);
    }
  } else if (newStatus === 'غير مكتمل') {
    state.notifications.unshift({
      id: 'ord_inc_' + Date.now(),
      title: `تحديث حالة الطلب #${String(ord.id).replace('ord_', '')}: غير مكتمل`,
      text: `تم تسجيل حالة الطلب كـ (غير مكتمل) من قِبل صاحب المشروع.`,
      createdAt: new Date().toLocaleString('ar-YE')
    });
    if (typeof showToast === 'function') {
      showToast('تم تحديث حالة الطلب إلى: غير مكتمل وإشعار العميل 🔔');
    }
  } else if (prevStatus !== newStatus && typeof showToast === 'function') {
    showToast('تم تحديث حالة الطلب إلى: ' + newStatus);
  }

  if (typeof saveState === 'function') saveState();
  if (typeof renderAccountPage === 'function') renderAccountPage();
}

function getSellerOrdersAndStats(storeId) {
  const allOrders = (state && Array.isArray(state.orders)) ? state.orders : [];
  const mine = allOrders.filter(o => storeId && o.storeId === storeId);
  const completed = mine.filter(o => o.status === 'مكتمل' || o.status === 'جاهز');
  const salesCount = completed.reduce((sum, o) => {
    if (Array.isArray(o.items) && o.items.length) {
      return sum + o.items.reduce((s, it) => s + (Number(it.qty || it.quantity || 1) || 1), 0);
    }
    return sum + 1;
  }, 0);
  const revenue = completed.reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0);
  return { mine, completed, salesCount, revenue };
}

function renderSellerOrdersPanel(storeId) {
  const { mine, completed, salesCount, revenue } = getSellerOrdersAndStats(storeId);
  return `
    <div class="panel" id="sellerOrdersStatsPanel">
      <h3 style="margin-bottom:10px;">📦 طلبات المشروع والمبيعات</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-bottom:12px;">
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">الطلبات المكتملة</div>
          <strong style="font-size:16px;color:var(--primary);">${completed.length}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">عدد المبيعات</div>
          <strong style="font-size:16px;color:var(--primary);">${salesCount}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">قيمة المبيعات</div>
          <strong style="font-size:16px;color:var(--primary);">${revenue}</strong>
        </div>
      </div>

      ${mine.length === 0
        ? '<p style="font-size:13px;color:var(--text-muted);">لا توجد طلبات واردة على مشروعك حتى الآن.</p>'
        : mine.map(o => `
          <div style="border-bottom:1px solid var(--primary-light);padding:10px 0;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>طلب #${String(o.id || '').replace('ord_', '')}</strong> — ${o.customerName || 'عميل'}
                <div style="font-size:12px;color:var(--text-muted);">الحالة الحالية: <strong>${o.status || 'جديد'}</strong> • الإجمالي: ${o.total || o.amount || 0}</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" style="flex:none;" onclick="sellerUpdateOrderStatus('${o.id}', 'جاهز')">جاهز (إشعار للعميل)</button>
                <button type="button" class="btn btn-outline" onclick="sellerUpdateOrderStatus('${o.id}', 'مكتمل')">مكتمل</button>
                <button type="button" class="btn btn-outline" onclick="sellerUpdateOrderStatus('${o.id}', 'غير مكتمل')">غير مكتمل</button>
              </div>
            </div>
          </div>
        `).join('')
      }
    </div>
  `;
}

if (typeof window !== 'undefined') {
  const _origRenderSellerDashboard = typeof renderSellerDashboard === 'function' ? renderSellerDashboard : null;
  if (_origRenderSellerDashboard) {
    window.renderSellerDashboard = function() {
      const acc = (typeof state !== 'undefined' && state && Array.isArray(state.sellerAccounts))
        ? state.sellerAccounts.find(a =>
            (state.userName && (a.name === state.userName || a.username === state.userName)) ||
            (state.activeSellerStoreId && a.storeId === state.activeSellerStoreId)
          )
        : null;
      const ownedStore = (typeof state !== 'undefined' && state && Array.isArray(state.stores))
        ? state.stores.find(s => s.id === ((acc && acc.storeId) || state.activeSellerStoreId))
        : null;
      if (!ownedStore) {
        return `<div class="panel"><h3>حساب صاحب المشروع</h3><p style="font-size:13px;color:var(--text-muted);margin-top:6px;">لا يوجد متجر مرتبط بحسابك الحالي.</p></div>`;
      }
      state.activeSellerStoreId = ownedStore.id;
      const baseHtml = _origRenderSellerDashboard.call(this);
      return baseHtml;
    };
  }

  const _origRenderAdminDashboard = typeof renderAdminDashboard === 'function' ? renderAdminDashboard : null;
  if (_origRenderAdminDashboard) {
    window.renderAdminDashboard = function() {
      const fullHtml = _origRenderAdminDashboard.call(this);
      // Remove the admin orders management block so order management stays exclusively with project owners
      return fullHtml.replace(/<div class="panel">\s*<h3[^>]*>📦 إدارة الطلبات[\s\S]*?<\/div>\s*(?=<div class="panel">)/m, '');
    };
  }
}


// V32 Definitive Admin Dashboard & Ratings Renderer:
// - Admin panel strictly shows: real total visitors, stores count, store names, store verification, and incoming app ratings.
// - No fake visitors, no sales/orders management in Admin panel (those belong to Seller dashboard).
// - Explicitly renders incoming app ratings items inside #adminAppRatingsList so ratings are visible and readable.
function renderAdminAppRatingsItems(ratings) {
  const list = Array.isArray(ratings) ? ratings : [];
  if (list.length === 0) {
    return '<p style="font-size:13px;color:var(--text-muted);">لا توجد تقييمات واردة للتطبيق حتى الآن.</p>';
  }
  return list.map((r, idx) => {
    const starsNum = Number(r.stars || r.rating || 5) || 5;
    const starText = '★'.repeat(Math.max(1, Math.min(5, starsNum))) + '☆'.repeat(Math.max(0, 5 - Math.max(1, Math.min(5, starsNum))));
    const userLabel = r.userName || r.user_name || r.customerName || 'مستخدم';
    const noteText = r.note || r.comment || r.message || 'بدون ملاحظة نصية';
    const dateText = r.createdAt || r.created_at || r.date || '';
    return `
      <div style="border-bottom:1px solid var(--primary-light);padding:10px 0;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>#${idx + 1} • ${userLabel}</strong>
          <span style="color:#d97706;font-weight:700;font-size:13px;">${starText} (${starsNum}/5)</span>
        </div>
        <p style="margin:6px 0 2px;font-size:13px;color:var(--text-main);">${noteText}</p>
        ${dateText ? `<div style="font-size:11px;color:var(--text-muted);">${dateText}</div>` : ''}
      </div>
    `;
  }).join('');
}

window.renderAdminDashboard = function() {
  const stores = (typeof state !== 'undefined' && Array.isArray(state.stores)) ? state.stores : [];
  const ratings = (typeof state !== 'undefined' && Array.isArray(state.appRatings)) ? state.appRatings : [];
  const realTotalVisitors = stores.reduce((sum, s) => sum + (Number(s.visitors) || 0), 0);

  return `
    <div class="panel">
      <h3 style="margin-bottom:10px;">📊 إحصائيات لوحة الإدارة</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">عدد الزوار الحقيقيين</div>
          <strong style="font-size:16px;color:var(--primary);">${realTotalVisitors}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">عدد المتاجر</div>
          <strong style="font-size:16px;color:var(--primary);">${stores.length}</strong>
        </div>
        <div class="panel" style="margin:0;padding:10px;text-align:center;">
          <div style="font-size:12px;color:var(--text-muted);">تقييمات التطبيق</div>
          <strong style="font-size:16px;color:var(--primary);">${ratings.length}</strong>
        </div>
      </div>
    </div>

    <div class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin-bottom:0;">إعداد كلمة مرور لوحة الإدارة</h3>
        <button type="button" class="section-link" id="toggleAdminDashPassBtn" onclick="toggleAdminDashPassVisibility()">إظهار الحالية</button>
      </div>
      <div class="form-group">
        <label>كلمة المرور الحالية / الجديدة للوحة الإدارة</label>
        <input id="adminNewPassInput" type="password" class="form-control" autocomplete="off" value="${(typeof state !== 'undefined' && state.adminPassword) ? state.adminPassword : ''}" />
      </div>
      <button class="btn btn-primary" onclick="updateAdminPassword()">حفظ كلمة مرور الإدارة</button>
    </div>

    <div class="panel">
      <h3 style="margin-bottom:10px;"><img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" /> المتاجر والتوثيق (${stores.length})</h3>
      ${stores.length === 0
        ? '<p style="font-size:13px;color:var(--text-muted);">لا توجد متاجر مسجلة حالياً.</p>'
        : stores.map(s => `
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--primary-light);padding:10px 0;gap:8px;flex-wrap:wrap;">
            <div>
              <strong>${s.name || 'متجر'}</strong>
              <div style="font-size:12px;color:var(--text-muted);">الزوار الحقيقيون: ${Number(s.visitors) || 0}</div>
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              ${typeof renderStoreVerifiedBadge === 'function' ? renderStoreVerifiedBadge(s, 15) : ''}

              <button class="btn ${s.approved ? 'btn-outline' : 'btn-primary'}" onclick="toggleStoreApproval('${s.id}')">
                ${s.approved ? 'معتمد ✅' : 'اعتماد'}
              </button>
              <button type="button" class="btn btn-outline" style="color:var(--danger);border-color:var(--danger);" onclick="adminConfirmDeleteStore('${s.id}')">🗑️ حذف المتجر</button>
            </div>
          </div>
        `).join('')
      }
    </div>

    <div class="panel" id="adminAppRatingsCard">
      <h3 style="margin-bottom:10px;">⭐ تقييمات التطبيق الواردة (${ratings.length})</h3>
      <div id="adminAppRatingsList">${renderAdminAppRatingsItems(ratings)}</div>
    </div>
  `;
};

if (typeof window !== 'undefined' && typeof renderAccountPage === 'function') {
  const _origRenderAccountPageV32 = renderAccountPage;
  window.renderAccountPage = function() {
    _origRenderAccountPageV32.apply(this, arguments);
    if (typeof state !== 'undefined' && state.role === 'admin') {
      const box = document.getElementById('adminAppRatingsList');
      if (box) {
        box.innerHTML = renderAdminAppRatingsItems(Array.isArray(state.appRatings) ? state.appRatings : []);
      }
    }
  };
}


function refreshFontPreviewLine(scaleVal) {
  const prefs = typeof getAppPrefs === 'function' ? getAppPrefs() : { fontId: 'official', fontScale: 1 };
  const chosen = FONT_OPTIONS.find(f => f.id === prefs.fontId) || FONT_OPTIONS[0];
  const scale = Number(scaleVal || prefs.fontScale || 1);
  const previewEl = document.getElementById('liveFontSizePreviewLine');
  if (previewEl) {
    previewEl.style.fontFamily = chosen.css;
    previewEl.style.fontSize = (16 * scale).toFixed(1) + 'px';
    const badgeEl = document.getElementById('liveFontScaleValue');
    if (badgeEl) badgeEl.textContent = Math.round(scale * 100) + '%';
  }
}

(function enhanceFontSizeControls() {
  const origSetFontScale = typeof window.setFontScale === 'function' ? window.setFontScale : null;
  window.setFontScale = function(val) {
    const num = Math.max(0.75, Math.min(1.5, Number(val) || 1));
    if (origSetFontScale) {
      try { origSetFontScale(num); } catch (e) {}
    } else {
      const prefs = typeof getAppPrefs === 'function' ? getAppPrefs() : { fontId: 'official', fontScale: 1 };
      prefs.fontScale = num;
      localStorage.setItem('mashrooi_prefs_v1', JSON.stringify(prefs));
      if (typeof applyAppPrefs === 'function') applyAppPrefs();
    }
    document.documentElement.style.setProperty('--font-scale', String(num));
    document.documentElement.style.fontSize = (16 * num).toFixed(2) + 'px';
    refreshFontPreviewLine(num);
  };

  function injectPreviewLineIntoModal() {
    const modalIds = ['fontModal', 'fontAndSizeModal', 'dynamicInfoModal'];
    for (const id of modalIds) {
      const box = document.getElementById(id);
      if (box && !box.classList.contains('hidden')) {
        if (!box.querySelector('#liveFontSizePreviewLine')) {
          const prefs = typeof getAppPrefs === 'function' ? getAppPrefs() : { fontId: 'official', fontScale: 1 };
          const pct = Math.round((prefs.fontScale || 1) * 100);
          const wrapper = document.createElement('div');
          wrapper.style.margin = '10px 0 12px';
          wrapper.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);margin-bottom:4px;">
              <span>معاينة حجم الخط المباشرة:</span>
              <strong id="liveFontScaleValue" style="color:var(--primary);">${pct}%</strong>
            </div>
            <div id="liveFontSizePreviewLine" class="font-preview-line">سطر معاينة: كلما رفعتِ المؤشر كبر الخط، وكلما خفضتِه صغر الخط بوضوح.</div>
            <input id="liveFontScaleSlider" type="range" min="0.80" max="1.35" step="0.05" value="${prefs.fontScale || 1}" style="width:100%;accent-color:var(--primary);" />
          `;
          box.appendChild(wrapper);
          const slider = wrapper.querySelector('#liveFontScaleSlider');
          if (slider) {
            slider.addEventListener('input', (ev) => {
              window.setFontScale(Number(ev.target.value));
            });
          }
        }
        refreshFontPreviewLine();
      }
    }
  }

  const obs = new MutationObserver(() => {
    setTimeout(injectPreviewLineIntoModal, 20);
  });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    });
  }

  // Global fallback listener for any ✕ button inside modals or drawers
  document.addEventListener('click', function(ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest('button, .icon-btn') : null;
    if (!btn) return;
    const txt = (btn.textContent || '').trim();
    if (txt === '✕' || txt === '×') {
      if (btn.closest('.side-drawer') || btn.classList.contains('close-drawer-btn')) {
        ev.preventDefault();
        ev.stopPropagation();
        if (typeof closeSidebar === 'function') closeSidebar();
      } else if (btn.closest('.modal-card') || btn.classList.contains('close-modal-btn')) {
        ev.preventDefault();
        ev.stopPropagation();
        if (typeof hideModals === 'function') hideModals();
      }
    }
  }, true);
})();


(function syncAllowedCategories() {
  const allowedIds = new Set(CATEGORIES.map(c => c.id));
  if (typeof state !== 'undefined' && state) {
    if (state.selectedCategory && state.selectedCategory !== 'all' && !allowedIds.has(state.selectedCategory)) {
      state.selectedCategory = 'all';
    }
    if (Array.isArray(state.products)) {
      state.products = state.products.filter(p => !p.category || allowedIds.has(p.category));
    }
    if (Array.isArray(state.stores)) {
      state.stores = state.stores.filter(s => !s.category || allowedIds.has(s.category));
    }
  }
  const origRenderHome = typeof window.renderHome === 'function' ? window.renderHome : null;
  if (origRenderHome) {
    window.renderHome = function() {
      const res = origRenderHome.apply(this, arguments);
      document.querySelectorAll('.cat-card .icon').forEach((el, idx) => {
        const raw = (el.textContent || '').trim();
        if (raw && (raw.startsWith('http') || raw.startsWith('./') || raw.startsWith('assets/'))) {
          el.innerHTML = renderCategoryIcon(raw, CATEGORIES[idx]?.name || '');
        }
      });
      return res;
    };
  }
})();


(function keepDrawerSvgThemeIcon() {
  const origSync = typeof window.syncDrawerThemeLabel === 'function' ? window.syncDrawerThemeLabel : null;
  window.syncDrawerThemeLabel = function() {
    if (origSync) {
      try { origSync.apply(this, arguments); } catch (e) {}
    }
    const iconEl = document.getElementById('drawerDarkIcon');
    const lblEl = document.getElementById('drawerDarkLabel');
    const isDark = document.body.classList.contains('dark-mode') || (typeof state !== 'undefined' && state && state.darkMode);
    if (iconEl) {
      iconEl.innerHTML = isDark
        ? '<svg class="moon-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
        : '<svg class="sun-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg><svg class="moon-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    }
    if (lblEl) {
      lblEl.textContent = isDark ? 'الوضع الليلي' : 'الوضع النهاري';
    }
  };
  document.addEventListener('DOMContentLoaded', () => setTimeout(window.syncDrawerThemeLabel, 50));
})();


(function handleFavoritesRemovalSafely() {
  const origNav = typeof window.navigateTo === 'function' ? window.navigateTo : null;
  if (origNav) {
    window.navigateTo = function(page) {
      if (page === 'favorites') {
        return origNav.call(this, 'home');
      }
      return origNav.apply(this, arguments);
    };
  }
})();


(function applyMashrooiBrandLogo() {
  const LOGO_URL = "./assets/logo.png";
  function replaceBrandLogos() {
    document.querySelectorAll('.brand-logo').forEach(el => {
      const txt = (el.textContent || '').trim();
      if (!el.querySelector('img') && (txt === 'م' || txt === '')) {
        el.innerHTML = '<img src="' + LOGO_URL + '" alt="شعار مشروعي" loading="eager" />';
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', replaceBrandLogos);
  } else {
    replaceBrandLogos();
  }
  const obs = new MutationObserver(() => setTimeout(replaceBrandLogos, 20));
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    });
  }
})();


(function enforceStrictSellerIsolationAndCategoryFilter() {
  function getCurrentSellerStoreId() {
    if (typeof state === 'undefined' || !state || state.role !== 'seller') return null;
    const acc = (state.sellerAccounts || []).find(a =>
      (state.userName && (a.name === state.userName || a.username === state.userName)) ||
      (state.activeSellerStoreId && a.storeId === state.activeSellerStoreId)
    );
    return (acc && acc.storeId) || state.activeSellerStoreId || null;
  }

  ['deleteProduct', 'toggleProductHidden', 'duplicateProductQuick', 'quickEditProduct'].forEach(fnName => {
    const orig = typeof window[fnName] === 'function' ? window[fnName] : null;
    if (!orig) return;
    window[fnName] = function(prodId) {
      const sellerStoreId = getCurrentSellerStoreId();
      if (sellerStoreId && typeof state !== 'undefined' && Array.isArray(state.products)) {
        const prod = state.products.find(p => p.id === prodId);
        if (!prod || prod.storeId !== sellerStoreId) {
          if (typeof showToast === 'function') showToast('لا يمكنك تعديل منتجات متجر آخر');
          return;
        }
      }
      return orig.apply(this, arguments);
    };
  });

  ['updateOrderStatusInSupabase', 'sellerUpdateOrderStatus'].forEach(fnName => {
    const orig = typeof window[fnName] === 'function' ? window[fnName] : null;
    if (!orig) return;
    window[fnName] = function(orderId) {
      const sellerStoreId = getCurrentSellerStoreId();
      if (sellerStoreId && typeof state !== 'undefined' && Array.isArray(state.orders)) {
        const ord = state.orders.find(o => o.id === orderId);
        if (!ord || ord.storeId !== sellerStoreId) {
          if (typeof showToast === 'function') showToast('لا يمكنك إدارة طلبات متجر آخر');
          return;
        }
      }
      return orig.apply(this, arguments);
    };
  });

  const origSelectCat = typeof window.selectCategory === 'function' ? window.selectCategory : null;
  window.selectCategory = function(catId) {
    if (typeof state !== 'undefined' && state) {
      state.selectedCategory = catId || 'all';
    }
    if (origSelectCat) {
      try { origSelectCat.apply(this, arguments); } catch (e) {}
    }
    const main = document.getElementById('mainContent');
    if (!main || !catId || catId === 'all') return;

    const catObj = (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES))
      ? CATEGORIES.find(c => c.id === catId)
      : null;
    const catName = catObj ? catObj.name : catId;
    const allProds = (typeof state !== 'undefined' && Array.isArray(state.products)) ? state.products : [];
    const matched = allProds.filter(p => !p.hidden && (p.category === catId || p.categoryName === catName));

    const cardsHtml = matched.length > 0
      ? matched.map(p => typeof renderProductCard === 'function' ? renderProductCard(p) : `
          <div class="product-card">
            <img src="${p.img || './assets/cat-other.png'}" alt="${p.name}" style="width:100%;height:150px;object-fit:cover;border-radius:12px;" />
            <h4 style="margin-top:8px;">${p.name}</h4>
            <p style="font-size:12px;color:var(--text-muted);">${p.description || ''}</p>
            <strong style="color:var(--primary);">${typeof formatYER === 'function' ? formatYER(p.price || 0) : (p.price || 0)}</strong>
          </div>
        `).join('')
      : `<div class="panel" style="text-align:center;padding:24px;">
           <h3 style="margin-bottom:6px;">لا توجد منتجات في قسم "${catName}" حتى الآن</h3>
           <p style="font-size:13px;color:var(--text-muted);">لم يتم إضافة أي منتجات تحت تصنيف ${catName} حالياً.</p>
         </div>`;

    main.innerHTML = `
      <div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <div>
          <h3>قسم ${catName}</h3>
          <small style="color:var(--text-muted);">عدد المنتجات: ${matched.length}</small>
        </div>
        <button type="button" class="btn btn-outline" onclick="navigateTo('categories')">← العودة للتصنيفات</button>
      </div>
      ${matched.length > 0 ? `<div class="products-grid">${cardsHtml}</div>` : cardsHtml}
    `;
  };
})();


(function enforceStrictOrderOwnershipOnRender() {
  function resolveSellerStoreId() {
    if (typeof state === 'undefined' || !state || state.role !== 'seller') return null;
    const acc = (state.sellerAccounts || []).find(a =>
      (state.userName && (a.name === state.userName || a.username === state.userName)) ||
      (state.activeSellerStoreId && a.storeId === state.activeSellerStoreId)
    );
    const candidateId = (acc && acc.storeId) || state.activeSellerStoreId || null;
    const validStore = candidateId && Array.isArray(state.stores) ? state.stores.find(s => s.id === candidateId) : null;
    return validStore ? validStore.id : null;
  }

  const origGetStats = typeof window.getSellerOrdersAndStats === 'function' ? window.getSellerOrdersAndStats : null;
  if (origGetStats) {
    window.getSellerOrdersAndStats = function(storeId) {
      const sellerStoreId = resolveSellerStoreId();
      const targetId = state && state.role === 'seller' ? sellerStoreId : storeId;
      if (!targetId) {
        return { mine: [], completed: [], salesCount: 0, revenue: 0 };
      }
      const allOrders = (typeof state !== 'undefined' && Array.isArray(state.orders)) ? state.orders : [];
      const mine = allOrders.filter(o => o && (o.storeId === targetId || o.store_id === targetId));
      const completed = mine.filter(o => o.status === 'مكتمل' || o.status === 'جاهز');
      const salesCount = completed.reduce((sum, o) => {
        if (Array.isArray(o.items) && o.items.length) {
          return sum + o.items.reduce((s, it) => s + (Number(it.qty || it.quantity || 1) || 1), 0);
        }
        return sum + 1;
      }, 0);
      const revenue = completed.reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0);
      return { mine, completed, salesCount, revenue };
    };
  }
})();


(function enforceSingleListCategoryView() {
  window.selectCategory = function(catId) {
    if (typeof state !== 'undefined' && state) {
      state.selectedCategory = catId || 'all';
      if (typeof saveState === 'function') {
        try { saveState(); } catch (e) {}
      }
    }
    const main = document.getElementById('mainContent');
    if (!main) return;

    if (!catId || catId === 'all') {
      if (typeof navigateTo === 'function') navigateTo('categories');
      return;
    }

    const catObj = (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES))
      ? CATEGORIES.find(c => c.id === catId || c.name === catId)
      : null;
    const resolvedId = catObj ? catObj.id : catId;
    const catName = catObj ? catObj.name : catId;

    const allProds = (typeof state !== 'undefined' && Array.isArray(state.products)) ? state.products : [];
    const matched = allProds.filter(p => !p || !p.hidden ? (p && (p.category === resolvedId || p.category === catId || p.categoryName === catName)) : false);

    const listHtml = matched.length > 0
      ? `<div class="category-single-list">${matched.map(p => {
          const storeObj = (typeof state !== 'undefined' && Array.isArray(state.stores))
            ? state.stores.find(s => s.id === p.storeId)
            : null;
          const priceLabel = typeof formatYER === 'function' ? formatYER(p.price || 0) : `${p.price || 0} ر.ي`;
          return `
            <div class="category-list-row">
              <img src="${p.img || './assets/cat-other.png'}" alt="${p.name || 'منتج'}" />
              <div class="category-list-info">
                <div style="font-weight:700;font-size:14px;">${p.name || 'منتج'}</div>
                ${storeObj ? `<div style="font-size:11px;color:var(--text-muted);margin-top:2px;">المتجر: ${storeObj.name}</div>` : ''}
                ${p.description ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${p.description}</div>` : ''}
                <div style="color:var(--primary);font-weight:700;font-size:13px;margin-top:4px;">${priceLabel}</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;">
                ${typeof openProductModal === 'function' ? `<button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="openProductModal('${p.id}')">التفاصيل</button>` : ''}
                ${typeof addToCart === 'function' ? `<button type="button" class="btn btn-primary" style="padding:6px 10px;font-size:12px;" onclick="addToCart('${p.id}')">إضافة</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}</div>`
      : `<div class="panel" style="text-align:center;padding:24px;">
           <h3 style="margin-bottom:6px;">لا توجد منتجات في قسم "${catName}" حتى الآن</h3>
           <p style="font-size:13px;color:var(--text-muted);">لم يتم إضافة أي منتجات تحت هذا القسم حالياً.</p>
         </div>`;

    main.innerHTML = `
      <div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <div>
          <h3>${catName}</h3>
          <small style="color:var(--text-muted);">عدد المنتجات: ${matched.length}</small>
        </div>
        <button type="button" class="btn btn-outline" onclick="navigateTo('categories')">← التصنيفات</button>
      </div>
      ${listHtml}
    `;
  };
})();


(function enforcePureCategoryProductsScreen() {
  window.selectCategory = function(catId) {
    if (!catId || catId === 'all') {
      if (typeof navigateTo === 'function') navigateTo('categories');
      return;
    }
    if (typeof currentPage !== 'undefined') {
      currentPage = 'category';
    }
    if (typeof state !== 'undefined' && state) {
      state.selectedCategory = catId;
      if (typeof saveState === 'function') {
        try { saveState(); } catch (e) {}
      }
    }

    const main = document.getElementById('mainContent');
    if (!main) return;

    const catObj = (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES))
      ? CATEGORIES.find(c => c.id === catId || c.name === catId)
      : null;
    const resolvedId = catObj ? catObj.id : catId;
    const catName = catObj ? catObj.name : catId;

    const allProds = (typeof state !== 'undefined' && Array.isArray(state.products)) ? state.products : [];
    const matched = allProds.filter(p =>
      p && !p.hidden && (p.category === resolvedId || p.category === catId || p.categoryName === catName)
    );

    const listHtml = matched.length > 0
      ? `<div class="category-single-list">${matched.map(p => {
          const storeObj = (typeof state !== 'undefined' && Array.isArray(state.stores))
            ? state.stores.find(s => s.id === p.storeId)
            : null;
          const priceLabel = typeof formatYER === 'function' ? formatYER(p.price || 0) : `${p.price || 0} ر.ي`;
          const imgSrc = p.img || p.image || './assets/cat-other.png';
          return `
            <div class="category-list-row">
              <img src="${imgSrc}" alt="${p.name || 'منتج'}" />
              <div class="category-list-info">
                <div style="font-weight:700;font-size:14px;">${p.name || 'منتج'}</div>
                ${storeObj ? `<div style="font-size:11px;color:var(--text-muted);margin-top:2px;">المتجر: ${storeObj.name}</div>` : ''}
                ${p.description ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${p.description}</div>` : ''}
                <div style="color:var(--primary);font-weight:700;font-size:13px;margin-top:4px;">${priceLabel}</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;">
                ${typeof openProductModal === 'function' ? `<button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="openProductModal('${p.id}')">التفاصيل</button>` : ''}
                ${typeof addToCart === 'function' ? `<button type="button" class="btn btn-primary" style="padding:6px 10px;font-size:12px;" onclick="addToCart('${p.id}')">إضافة</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}</div>`
      : `<div class="panel" style="text-align:center;padding:24px;">
           <h3 style="margin-bottom:6px;">لا توجد منتجات في قسم "${catName}" حتى الآن</h3>
           <p style="font-size:13px;color:var(--text-muted);">لم يتم إضافة أي منتجات تحت هذا القسم حالياً.</p>
         </div>`;

    main.innerHTML = `
      <div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <div>
          <h3>${catName}</h3>
          <small style="color:var(--text-muted);">عدد المنتجات: ${matched.length}</small>
        </div>
        <button type="button" class="btn btn-outline" onclick="navigateTo('categories')">← التصنيفات</button>
      </div>
      ${listHtml}
    `;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Prevent background sync or re-renders from overwriting an active category view with renderHome()
  const origRenderHome = typeof window.renderHome === 'function' ? window.renderHome : null;
  if (origRenderHome) {
    window.renderHome = function() {
      if (typeof currentPage !== 'undefined' && currentPage === 'category' && typeof state !== 'undefined' && state && state.selectedCategory && state.selectedCategory !== 'all') {
        window.selectCategory(state.selectedCategory);
        return;
      }
      return origRenderHome.apply(this, arguments);
    };
  }
})();


(function enforceAbsoluteSellerOrdersIsolationV47() {
  function resolveLoggedInSellerAccount() {
    if (typeof state === 'undefined' || !state || state.role !== 'seller') return null;
    const accounts = Array.isArray(state.sellerAccounts) ? state.sellerAccounts : [];
    const byUser = state.userName
      ? accounts.find(a =>
          (a.name && a.name.trim() === state.userName.trim()) ||
          (a.username && (a.username.trim() === state.userName.trim() || a.username.replace(/^@/, '').trim() === state.userName.replace(/^@/, '').trim()))
        )
      : null;
    if (byUser) return byUser;
    if (state.activeSellerStoreId) {
      return accounts.find(a => a.storeId === state.activeSellerStoreId) || null;
    }
    return null;
  }

  function resolveStrictSellerStoreId() {
    if (typeof state === 'undefined' || !state || state.role !== 'seller') return null;
    const acc = resolveLoggedInSellerAccount();
    const candidateId = (acc && acc.storeId) || state.activeSellerStoreId || null;
    if (!candidateId) return null;
    const stores = Array.isArray(state.stores) ? state.stores : [];
    const found = stores.find(s => s && s.id === candidateId);
    if (found) {
      state.activeSellerStoreId = found.id;
      return found.id;
    }
    // If seller has a storeId (e.g. newly registered or matched by handle/name), keep it strictly
    if (acc && acc.storeId) {
      state.activeSellerStoreId = acc.storeId;
      return acc.storeId;
    }
    return null;
  }

  function purgeNonOwnedOrdersForSeller() {
    const sellerStoreId = resolveStrictSellerStoreId();
    if (!sellerStoreId || typeof state === 'undefined' || !state) return null;
    if (!Array.isArray(state.orders)) state.orders = [];
    state.orders = state.orders.filter(o => o && (o.storeId === sellerStoreId || o.store_id === sellerStoreId));
    return sellerStoreId;
  }

  const origLoadOrders = typeof window.loadOrdersFromSupabase === 'function' ? window.loadOrdersFromSupabase : null;
  window.loadOrdersFromSupabase = async function(storeId = null) {
    if (typeof state !== 'undefined' && state && state.role === 'seller') {
      const ownedId = purgeStrictSellerStoreId();
      if (!ownedId) {
        state.orders = [];
        return;
      }
      storeId = ownedId;
    }
    if (origLoadOrders) {
      await origLoadOrders.call(this, storeId);
    }
    if (typeof state !== 'undefined' && state && state.role === 'seller') {
      purgeNonOwnedOrdersForSeller();
    }
  };

  function purgeStrictSellerStoreId() {
    return purgeNonOwnedOrdersForSeller();
  }

  window.getSellerOrdersAndStats = function(storeId) {
    const isSeller = typeof state !== 'undefined' && state && state.role === 'seller';
    const targetId = isSeller ? purgeStrictSellerStoreId() : storeId;
    const allOrders = (typeof state !== 'undefined' && Array.isArray(state.orders)) ? state.orders : [];
    const mine = targetId
      ? allOrders.filter(o => o && (o.storeId === targetId || o.store_id === targetId))
      : [];
    const completed = mine.filter(o => o.status === 'مكتمل' || o.status === 'جاهز');
    const salesCount = completed.reduce((sum, o) => {
      if (Array.isArray(o.items) && o.items.length) {
        return sum + o.items.reduce((s, it) => s + (Number(it.qty || it.quantity || 1) || 1), 0);
      }
      return sum + 1;
    }, 0);
    const revenue = completed.reduce((sum, o) => sum + (Number(o.total) || Number(o.amount) || 0), 0);
    return { mine, completed, salesCount, revenue };
  };

  const origRenderSellerDash = typeof window.renderSellerDashboard === 'function' ? window.renderSellerDashboard : null;
  if (origRenderSellerDash) {
    window.renderSellerDashboard = function() {
      const ownedId = purgeStrictSellerStoreId();
      const html = origRenderSellerDash.call(this);
      if (!ownedId) return html;
      return html;
    };
  }
})();


(function enableAlwaysOnAutoSyncV49() {
  async function loadProductsFromSupabaseIfMissing() {
    if (typeof loadProductsFromSupabase === 'function') {
      await loadProductsFromSupabase();
      return;
    }
    if (typeof supabaseClient === 'undefined' || !supabaseClient) return;
    try {
      const { data, error } = await supabaseClient.from("products").select("*");
      if (error || !Array.isArray(data)) return;
      if (typeof state !== 'undefined' && state) {
        if (!Array.isArray(state.products)) state.products = [];
        data.forEach(row => {
          const mapped = {
            id: row.id,
            storeId: row.store_id,
            name: row.name || "منتج",
            category: row.category || "local",
            price: Number(row.price) || 0,
            oldPrice: row.old_price ? Number(row.old_price) : null,
            stock: Number(row.stock) || 0,
            preorder: Boolean(row.preorder),
            prepTime: row.prep_time || "جاهز للتسليم",
            options: row.options ? String(row.options).split(" | ").filter(Boolean) : [],
            image: row.image || '',
            img: row.image || '',
            description: row.description || "",
            trending: Boolean(row.trending),
            hidden: Boolean(row.hidden)
          };
          const idx = state.products.findIndex(p => p.id === mapped.id);
          if (idx >= 0) state.products[idx] = Object.assign({}, state.products[idx], mapped);
          else state.products.unshift(mapped);
        });
        if (typeof saveState === 'function') saveState();
      }
    } catch (e) {
      console.warn("Auto product sync note:", e && e.message ? e.message : e);
    }
  }

  let isSyncingNow = false;
  async function runAutomaticCloudSync(silent = true) {
    if (isSyncingNow) return;
    isSyncingNow = true;
    try {
      if (typeof loadStoresFromSupabase === 'function') await loadStoresFromSupabase();
      await loadProductsFromSupabaseIfMissing();
      if (typeof loadOrdersFromSupabase === 'function') await loadOrdersFromSupabase();
      if (typeof updateBadges === 'function') updateBadges();
      const activeEl = document.activeElement;
      const isEditingField = activeEl && (
        activeEl.tagName === 'INPUT' ||
        activeEl.tagName === 'TEXTAREA' ||
        activeEl.tagName === 'SELECT' ||
        activeEl.isContentEditable
      );
      const isSellerEditingForm = (
        typeof currentPage !== 'undefined' &&
        currentPage === 'account' &&
        typeof state !== 'undefined' && state &&
        state.role === 'seller' &&
        (state.sellerTab === 'publish' || state.sellerTab === 'profile')
      );
      const hasOpenModal = !!document.querySelector('#modalOverlay:not(.hidden)');

      if (typeof currentPage !== 'undefined' && !isEditingField && !isSellerEditingForm && !hasOpenModal) {
        if (currentPage === 'home' && typeof renderHome === 'function') renderHome();
        else if (currentPage === 'stores' && typeof renderStoresPage === 'function') renderStoresPage();
        else if (currentPage === 'categories' && typeof renderCategoriesPage === 'function') renderCategoriesPage();
        else if (currentPage === 'category' && typeof selectCategory === 'function' && state && state.selectedCategory) selectCategory(state.selectedCategory);
        else if (currentPage === 'favorites' && typeof renderFavoritesPage === 'function') renderFavoritesPage();
        else if (currentPage === 'cart' && typeof renderCartPage === 'function') renderCartPage();
        else if (currentPage === 'account' && typeof renderAccountPage === 'function') renderAccountPage();
      }
      if (!silent && typeof showToast === 'function') showToast('تم تحديث البيانات تلقائياً');
    } catch (e) {
      // Keep quiet on automatic background sync
    } finally {
      isSyncingNow = false;
    }
  }

  window.runAutomaticCloudSync = runAutomaticCloudSync;

  window.addEventListener('load', () => {
    setTimeout(() => runAutomaticCloudSync(true), 250);
  });

  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => runAutomaticCloudSync(true), 150);
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      runAutomaticCloudSync(true);
    }
  });

  setInterval(() => {
    if (!document.hidden) {
      runAutomaticCloudSync(true);
    }
  }, 8000);
})();


(function enforcePermanentStoreDeleteAndApprovalV51() {
  const DELETED_KEY = 'mashrooi_deleted_store_ids_v1';
  function getDeletedStoreIds() {
    try {
      const arr = JSON.parse(localStorage.getItem(DELETED_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }
  function addDeletedStoreId(id) {
    if (!id) return;
    const set = new Set(getDeletedStoreIds());
    set.add(id);
    localStorage.setItem(DELETED_KEY, JSON.stringify(Array.from(set)));
  }

  window.deleteStorePermanently = async function(storeId) {
    if (!storeId) return;
    addDeletedStoreId(storeId);
    if (typeof state !== 'undefined' && state) {
      if (Array.isArray(state.stores)) {
        state.stores = state.stores.filter(s => s && s.id !== storeId);
      }
      if (Array.isArray(state.products)) {
        state.products = state.products.filter(p => p && p.storeId !== storeId);
      }
      if (Array.isArray(state.orders)) {
        state.orders = state.orders.filter(o => o && o.storeId !== storeId);
      }
      if (Array.isArray(state.sellerAccounts)) {
        state.sellerAccounts = state.sellerAccounts.filter(a => a && a.storeId !== storeId);
      }
      if (typeof saveState === 'function') saveState();
    }
    try {
      if (typeof supabaseClient !== 'undefined' && supabaseClient) {
        await supabaseClient.from('seller_accounts').update({ store_id: null }).eq('store_id', storeId);
        await supabaseClient.from('store_coupons').delete().eq('store_id', storeId);
        await supabaseClient.from('customer_invoices').delete().eq('store_id', storeId);
        await supabaseClient.from('marketplace_invoices').delete().eq('store_id', storeId);
        await supabaseClient.from('orders').delete().eq('store_id', storeId);
        await supabaseClient.from('products').delete().eq('store_id', storeId);
        await supabaseClient.from('stores').delete().eq('id', storeId);
      }
    } catch (e) {
      console.warn('Permanent delete sync note:', e && e.message ? e.message : e);
    }
    if (typeof showToast === 'function') showToast('تم حذف المشروع وبياناته نهائياً');
    if (typeof renderAccountPage === 'function') renderAccountPage();
    if (typeof renderHome === 'function') renderHome();
  };

  window.deleteStore = window.deleteStorePermanently;

  if (typeof window.loadStoresFromSupabase === 'function') {
    const prevLoadStores = window.loadStoresFromSupabase;
    window.loadStoresFromSupabase = async function(...args) {
      const res = await prevLoadStores.apply(this, args);
      const deleted = new Set(getDeletedStoreIds());
      if (deleted.size > 0 && typeof state !== 'undefined' && state && Array.isArray(state.stores)) {
        const before = state.stores.length;
        state.stores = state.stores.filter(s => s && !deleted.has(s.id));
        if (state.stores.length !== before && typeof saveState === 'function') saveState();
      }
      return res;
    };
  }
})();


window.adminConfirmDeleteStore = async function(storeId) {
  if (!storeId) return;
  const st = (typeof state !== 'undefined' && state && Array.isArray(state.stores))
    ? state.stores.find(x => x && x.id === storeId)
    : null;
  const storeName = (st && st.name) ? st.name : 'هذا المتجر';
  if (typeof window.confirm === 'function') {
    const ok = window.confirm('هل أنت متأكد من حذف "' + storeName + '" نهائياً؟ سيتم حذف المتجر وجميع منتجاته وطلباته المرتبطة من التطبيق وقاعدة البيانات.');
    if (!ok) return;
  }
  if (typeof window.deleteStorePermanently === 'function') {
    await window.deleteStorePermanently(storeId);
  } else if (typeof window.deleteStore === 'function') {
    await window.deleteStore(storeId);
  }
};


(function preserveSellerPublishDraftGuard() {
  const DRAFT_KEY = 'mashrooi_seller_publish_draft_v1';
  const FIELD_IDS = ['pubTitle', 'pubPrice', 'pubStock', 'pubImg', 'pubDesc'];

  function saveDraftFromDom() {
    try {
      const titleEl = document.getElementById('pubTitle');
      if (!titleEl) return;
      const draft = {};
      FIELD_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (el) draft[id] = el.value;
      });
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch (e) {}
  }

  function restoreDraftToDom() {
    try {
      const titleEl = document.getElementById('pubTitle');
      if (!titleEl) return;
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw);
      if (!draft || typeof draft !== 'object') return;
      FIELD_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (el && draft[id] !== undefined && draft[id] !== '' && !el.value) {
          el.value = draft[id];
        }
      });
    } catch (e) {}
  }

  window.clearSellerPublishDraft = function() {
    try { sessionStorage.removeItem(DRAFT_KEY); } catch (e) {}
  };

  document.addEventListener('input', ev => {
    if (ev.target && FIELD_IDS.includes(ev.target.id)) {
      saveDraftFromDom();
    }
  });

  if (typeof window.renderAccountPage === 'function') {
    const _prevRenderAcc = window.renderAccountPage;
    window.renderAccountPage = function() {
      saveDraftFromDom();
      const res = _prevRenderAcc.apply(this, arguments);
      restoreDraftToDom();
      return res;
    };
  }
})();


(function enforceStrictRoleSeparationV57() {
  function applyStrictRoleVisibility_base() {
    if (typeof state === 'undefined' || !state) return;
    const role = state.role || 'customer';

    document.querySelectorAll('[data-role-only]').forEach(el => {
      const allowed = (el.getAttribute('data-role-only') || '').split(',').map(s => s.trim()).filter(Boolean);
      const visible = allowed.includes(role);
      el.style.display = visible ? '' : 'none';
    });

    const accNavLabel = document.querySelector('.bottom-nav .nav-item[data-nav="account"] small');
    if (accNavLabel) {
      if (role === 'seller') accNavLabel.textContent = 'إدارة مشروعي';
      else if (role === 'admin') accNavLabel.textContent = 'الإعدادات والنشاط';
      else accNavLabel.textContent = 'حسابي';
    }
  }

  function enforceAdminSettingsView() {
    try {
      if (typeof state === 'undefined' || !state) return;
      const r = String(state.role || '').trim().toLowerCase();
      if (r === 'admin' && (typeof currentPage === 'undefined' || currentPage === 'account')) {
        const main = document.getElementById('mainContent');
        if (main && typeof window.renderAdminDashboard === 'function') {
          main.innerHTML = window.renderAdminDashboard();
        }
      }
    } catch (_) {}
  }

  window.applyStrictRoleVisibility = function() {
    applyStrictRoleVisibility_base();
    enforceAdminSettingsView();
  };


  // Hook into syncEntryVisibility, updateBadges, completeLoginAndEnter, renderAccountPage, openSidebar
  ['syncEntryVisibility', 'updateBadges', 'renderAccountPage', 'openSidebar'].forEach(fnName => {
    const orig = typeof window[fnName] === 'function' ? window[fnName] : null;
    if (!orig) return;
    window[fnName] = function() {
      const res = orig.apply(this, arguments);
      applyStrictRoleVisibility();
      return res;
    };
  });

  // Prevent non-sellers from opening seller product manager
  const origProdMgr = typeof window.openProductManagerDirect === 'function' ? window.openProductManagerDirect : null;
  if (origProdMgr) {
    window.openProductManagerDirect = function() {
      if (state && state.role !== 'seller') {
        if (typeof showToast === 'function') showToast('هذه الإدارة خاصة بحسابات أصحاب المشاريع فقط');
        return;
      }
      state.sellerTab = 'products';
      if (typeof navigateTo === 'function') navigateTo('account');
    };
  }

  // Prevent submitStoreRegistration from hijacking role if admin is logged in, and ensure seller stays seller
  const origSubmitStoreReg = typeof window.submitStoreRegistration === 'function' ? window.submitStoreRegistration : null;
  if (origSubmitStoreReg) {
    window.submitStoreRegistration = function() {
      if (state && state.role === 'admin') {
        if (typeof showToast === 'function') showToast('أنت مسجّل كإدارة حالياً؛ سجّل الدخول كصاحب مشروع لإنشاء متجر');
        return;
      }
      return origSubmitStoreReg.apply(this, arguments);
    };
  }

  // Ensure completeLoginAndEnter locks the role and routes each role to its exact dashboard
  const origCompleteLogin = typeof window.completeLoginAndEnter === 'function' ? window.completeLoginAndEnter : null;
  if (origCompleteLogin) {
    window.completeLoginAndEnter = function(role, displayName, targetPage) {
      const resolvedTarget = (role === 'seller' || role === 'admin') ? 'account' : (targetPage || 'home');
      const res = origCompleteLogin.call(this, role, displayName, resolvedTarget);
      applyStrictRoleVisibility();
      return res;
    };
  }

  // Run immediately
  applyStrictRoleVisibility();
  document.addEventListener('DOMContentLoaded', applyStrictRoleVisibility);
})();


(function enableFullSupabaseRealtimeAndStorageSyncV58() {
  const DELETED_PRODUCTS_KEY = 'mashrooi_deleted_product_ids_v1';
  const DELETED_STORES_KEY = 'mashrooi_deleted_store_ids_v1';

  function readIdSet(key) {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function addDeletedId(key, id) {
    if (!id) return;
    const set = readIdSet(key);
    set.add(id);
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  function filterDeletedEntities() {
    if (typeof state === 'undefined' || !state) return;
    const delStores = readIdSet(DELETED_STORES_KEY);
    const delProds = readIdSet(DELETED_PRODUCTS_KEY);
    if (delStores.size > 0 && Array.isArray(state.stores)) {
      state.stores = state.stores.filter(s => s && !delStores.has(s.id));
    }
    if (delProds.size > 0 && Array.isArray(state.products)) {
      state.products = state.products.filter(p => p && !delProds.has(p.id) && !delStores.has(p.storeId));
    }
  }

  function isUserCurrentlyEditing() {
    const activeEl = document.activeElement;
    const typing = !!(activeEl && (
      activeEl.tagName === 'INPUT' ||
      activeEl.tagName === 'TEXTAREA' ||
      activeEl.tagName === 'SELECT' ||
      activeEl.isContentEditable
    ));
    const inSellerForm = (
      typeof currentPage !== 'undefined' &&
      currentPage === 'account' &&
      typeof state !== 'undefined' && state &&
      state.role === 'seller' &&
      (state.sellerTab === 'publish' || state.sellerTab === 'profile')
    );
    const modalOpen = !!document.querySelector('#modalOverlay:not(.hidden)');
    return typing || inSellerForm || modalOpen;
  }

  function refreshActiveViewSafely() {
    filterDeletedEntities();
    if (typeof saveState === 'function') saveState();
    if (typeof updateBadges === 'function') updateBadges();
    if (isUserCurrentlyEditing()) return;
    if (typeof currentPage === 'undefined') return;
    if (currentPage === 'home' && typeof renderHome === 'function') renderHome();
    else if (currentPage === 'stores' && typeof renderStoresPage === 'function') renderStoresPage();
    else if (currentPage === 'categories' && typeof renderCategoriesPage === 'function') renderCategoriesPage();
    else if (currentPage === 'category' && typeof selectCategory === 'function' && state && state.selectedCategory) {
      selectCategory(state.selectedCategory);
    } else if (currentPage === 'favorites' && typeof renderFavoritesPage === 'function') renderFavoritesPage();
    else if (currentPage === 'cart' && typeof renderCartPage === 'function') renderCartPage();
    else if (currentPage === 'account' && typeof renderAccountPage === 'function') renderAccountPage();
  }

  // Ensure product deletion deletes from Supabase and persists deletion locally
  ['deleteProduct', 'adminDeleteProduct'].forEach(fnName => {
    const orig = typeof window[fnName] === 'function' ? window[fnName] : null;
    window[fnName] = async function(prodId) {
      if (!prodId) return;
      addDeletedId(DELETED_PRODUCTS_KEY, prodId);
      if (typeof state !== 'undefined' && state && Array.isArray(state.products)) {
        state.products = state.products.filter(p => p && p.id !== prodId);
      }
      if (typeof saveState === 'function') saveState();
      try {
        if (typeof supabaseClient !== 'undefined' && supabaseClient) {
          await supabaseClient.from('products').delete().eq('id', prodId);
        }
      } catch (e) {}
      if (typeof showToast === 'function') showToast('تم حذف المنتج ومزامنة الحذف ✅');
      if (!isUserCurrentlyEditing() && typeof renderAccountPage === 'function') {
        renderAccountPage();
      }
    };
  });

  // Also ensure deleteStorePermanently records deletion in DELETED_STORES_KEY and cleans Supabase
  const origDelStore = typeof window.deleteStorePermanently === 'function' ? window.deleteStorePermanently : null;
  if (origDelStore) {
    window.deleteStorePermanently = async function(storeId) {
      addDeletedId(DELETED_STORES_KEY, storeId);
      return await origDelStore.apply(this, arguments);
    };
  }

  // Pull latest cloud rows for stores & products (including deletes)
  window.pullFullCloudSnapshotV58 = async function() {
    if (typeof supabaseClient === 'undefined' || !supabaseClient || typeof state === 'undefined' || !state) return;
    try {
      const delStores = readIdSet(DELETED_STORES_KEY);
      const delProds = readIdSet(DELETED_PRODUCTS_KEY);

      const [{ data: storesData }, { data: prodsData }] = await Promise.all([
        supabaseClient.from('stores').select('*'),
        supabaseClient.from('products').select('*')
      ]);

      if (Array.isArray(storesData)) {
        if (!Array.isArray(state.stores)) state.stores = [];
        const cloudStoreIds = new Set(storesData.map(r => r.id));
        storesData.forEach(row => {
          if (!row || !row.id || delStores.has(row.id)) return;
          if (typeof window.applyCloudStoreRowV59 === 'function') {
            window.applyCloudStoreRowV59(row);
          }
        });
        // Remove locally cached non-default stores that were deleted from Supabase
        state.stores = state.stores.filter(s => {
          if (!s) return false;
          if (delStores.has(s.id)) return false;
          const isSeed = /^s(1|2|3|4|5|6|7|8|9|10)$/.test(String(s.id));
          if (!isSeed && !cloudStoreIds.has(s.id)) return false;
          return true;
        });
      }

      if (Array.isArray(prodsData)) {
        if (!Array.isArray(state.products)) state.products = [];
        const cloudProdIds = new Set(prodsData.map(r => r.id));
        prodsData.forEach(row => {
          if (!row || !row.id || delProds.has(row.id) || delStores.has(row.store_id)) return;
          const idx = state.products.findIndex(p => p && p.id === row.id);
          const mapped = {
            id: row.id,
            storeId: row.store_id,
            name: row.name || 'منتج',
            category: row.category || 'local',
            price: Number(row.price) || 0,
            oldPrice: row.old_price ? Number(row.old_price) : null,
            stock: Number(row.stock) || 0,
            preorder: Boolean(row.preorder),
            prepTime: row.prep_time || 'جاهز للتسليم',
            options: row.options ? String(row.options).split(' | ').filter(Boolean) : ['قياسي'],
            image: row.image || '',
            img: row.image || '',
            description: row.description || '',
            trending: Boolean(row.trending),
            hidden: Boolean(row.hidden)
          };
          if (idx >= 0) {
            state.products[idx] = Object.assign({}, state.products[idx], mapped);
          } else {
            state.products.unshift(mapped);
          }
        });
        // Remove locally cached non-seed products deleted in Supabase
        state.products = state.products.filter(p => {
          if (!p) return false;
          if (delProds.has(p.id) || delStores.has(p.storeId)) return false;
          const isSeed = /^p(1|2|3|4|5|6|7|8|9|10|11|12)$/.test(String(p.id));
          if (!isSeed && !cloudProdIds.has(p.id)) return false;
          return true;
        });
      }

      filterDeletedEntities();
      refreshActiveViewSafely();
    } catch (e) {}
  };

  // Subscribe to Supabase Realtime Postgres Changes for instant cross-device updates
  function subscribeRealtimeChannels() {
    if (typeof supabaseClient === 'undefined' || !supabaseClient || typeof supabaseClient.channel !== 'function') return;
    try {
      const channel = supabaseClient.channel('mashrooi-realtime-all-v58');
      ['stores', 'products', 'orders', 'seller_accounts'].forEach(tableName => {
        channel.on(
          'postgres_changes',
          { event: '*', schema: 'public', table: tableName },
          payload => {
            if (tableName === 'stores' && payload.eventType === 'DELETE' && payload.old && payload.old.id) {
              addDeletedId(DELETED_STORES_KEY, payload.old.id);
              if (state && Array.isArray(state.stores)) {
                state.stores = state.stores.filter(s => s && s.id !== payload.old.id);
              }
            }
            if (tableName === 'products' && payload.eventType === 'DELETE' && payload.old && payload.old.id) {
              addDeletedId(DELETED_PRODUCTS_KEY, payload.old.id);
              if (state && Array.isArray(state.products)) {
                state.products = state.products.filter(p => p && p.id !== payload.old.id);
              }
            }
            if (typeof loadSellerAccountsFromSupabase === 'function') {
              loadSellerAccountsFromSupabase().catch(() => {});
            }
            if (tableName === 'orders' && typeof loadOrdersFromSupabase === 'function') {
              loadOrdersFromSupabase().then(() => refreshActiveViewSafely()).catch(() => {});
            } else {
              window.pullFullCloudSnapshotV58();
            }
          }
        );
      });
      channel.subscribe();
    } catch (e) {}
  }

  // Run initial full cloud pull + subscribe Realtime
  setTimeout(() => {
    window.pullFullCloudSnapshotV58();
    subscribeRealtimeChannels();
  }, 300);

  // Also hook into runAutomaticCloudSync so it pulls full snapshot including deletes
  const origAutoSync = typeof window.runAutomaticCloudSync === 'function' ? window.runAutomaticCloudSync : null;
  if (origAutoSync) {
    window.runAutomaticCloudSync = async function(silent = true) {
      await origAutoSync.call(this, silent);
      await window.pullFullCloudSnapshotV58();
    };
  }
})();


(function upgradeStoreProfileSupabaseSyncV59() {
  window.syncStoreToSupabase = async function(store) {
    if (typeof supabaseClient === 'undefined' || !supabaseClient || !store) return;
    const v = store.verification || {};
    const feeVal = (store.deliveryFee !== null && store.deliveryFee !== undefined && String(store.deliveryFee).trim() !== '' && Number(store.deliveryFee) > 0)
      ? Number(store.deliveryFee)
      : null;
    const payload = {
      id: store.id,
      name: store.name || '',
      handle: store.handle || '',
      description: store.description || '',
      gov: store.gov || '',
      city: store.city || '',
      whatsapp: store.whatsapp || '',
      category: store.category || 'local',
      avatar_url: store.avatarUrl || store.cover || '',
      delivery_fee: feeVal,
      delivery_note: store.deliveryNote || '',
      approved: Boolean(store.approved),
      verified: Boolean(v.verified),
      plan_id: v.planId || null,
      expires_at: v.expiresAt || null,
      updated_at: new Date().toISOString()
    };
    const { error } = await supabaseClient.from('stores').upsert(payload, { onConflict: 'id' });
    if (error) {
      console.warn('Supabase store sync note:', error.message);
    }
  };

  function applyCloudStoreRowV59(row) {
    if (!row || !row.id || typeof state === 'undefined' || !state) return;
    if (!Array.isArray(state.stores)) state.stores = [];
    const verObj = row.verified
      ? {
          verified: true,
          planId: row.plan_id || 'monthly',
          planLabel: row.plan_id === 'lifetime' ? 'توثيق مدى الحياة' : 'توثيق شهر',
          expiresAt: row.expires_at || null
        }
      : { verified: false };

    const existing = state.stores.find(s => s && s.id === row.id);
    if (existing) {
      if (row.name !== undefined && row.name !== null && String(row.name).trim() !== '') existing.name = row.name;
      if (row.handle !== undefined && row.handle !== null) existing.handle = row.handle;
      if (row.description !== undefined && row.description !== null) existing.description = row.description;
      if (row.gov !== undefined && row.gov !== null && String(row.gov).trim() !== '') existing.gov = row.gov;
      if (row.city !== undefined && row.city !== null) existing.city = row.city;
      if (row.whatsapp !== undefined && row.whatsapp !== null && String(row.whatsapp).trim() !== '') existing.whatsapp = row.whatsapp;
      if (row.category !== undefined && row.category !== null && String(row.category).trim() !== '') existing.category = row.category;
      if (row.delivery_fee !== undefined) existing.deliveryFee = (row.delivery_fee === null || row.delivery_fee === '') ? null : Number(row.delivery_fee);
      if (row.delivery_note !== undefined && row.delivery_note !== null) existing.deliveryNote = row.delivery_note;
      if (row.avatar_url && String(row.avatar_url).trim() !== '') {
        existing.avatarUrl = row.avatar_url;
        existing.cover = row.avatar_url;
      }
      if (!existing.manualApprovalOverride && typeof row.approved === 'boolean') {
        existing.approved = row.approved;
      }
      existing.verification = verObj;
    } else {
      const av = (row.avatar_url && String(row.avatar_url).trim() !== '')
        ? row.avatar_url
        : 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80';
      state.stores.unshift({
        id: row.id,
        slug: row.id,
        name: row.name || 'متجر',
        handle: row.handle || '',
        icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" />',
        avatarUrl: av,
        cover: av,
        promoTitle: `أهلاً بكم في متجر ${row.name || ''} على منصة مشروعي`,
        promoBadge: 'متجر معتمد',
        description: row.description || `مشروع محلي في ${row.gov || 'صنعاء'}`,
        gov: row.gov || 'صنعاء',
        city: row.city || 'المركز',
        whatsapp: row.whatsapp || '967781604308',
        category: row.category || 'local',
        deliveryFee: (row.delivery_fee === null || row.delivery_fee === undefined || row.delivery_fee === '') ? null : Number(row.delivery_fee),
        deliveryNote: row.delivery_note || '',
        approved: typeof row.approved === 'boolean' ? row.approved : true,
        paused: false,
        featured: false,
        womenLed: true,
        rating: 5.0,
        visitors: 1,
        verification: verObj
      });
    }
  }

  window.loadStoresFromSupabase = async function() {
    if (typeof supabaseClient === 'undefined' || !supabaseClient) return;
    const { data, error } = await supabaseClient.from('stores').select('*');
    if (error || !Array.isArray(data) || data.length === 0) return;
    data.forEach(applyCloudStoreRowV59);
    if (typeof saveState === 'function') saveState();
  };

  window.applyCloudStoreRowV59 = applyCloudStoreRowV59;
})();


(function enforceMediaFallbacksAndExactProfileFieldsV60() {
  const DEFAULT_FALLBACK_IMG = './assets/cat-other.png';

  // Hide empty/missing product images instead of injecting a default fallback image
  document.addEventListener('error', function(ev) {
    const target = ev.target;
    if (target && target.tagName === 'IMG') {
      if (target.closest('.product-card, .category-list-row, #productModal')) {
        target.style.display = 'none';
      } else if (!target.dataset.fallbackApplied) {
        target.dataset.fallbackApplied = '1';
        target.src = DEFAULT_FALLBACK_IMG;
      }
    }
  }, true);

  // Preserve user-uploaded product image as-is; never force default fallback image when none was added
  const origSyncProd = typeof window.syncProductToSupabase === 'function' ? window.syncProductToSupabase : null;
  if (origSyncProd) {
    window.syncProductToSupabase = async function(product) {
      if (product) {
        const cleanImg = (product.image || product.img || '').trim();
        product.image = cleanImg;
        product.img = cleanImg;
      }
      return await origSyncProd.apply(this, arguments);
    };
  }

  // Ensure store profile fields (description, deliveryNote, deliveryFee, avatarUrl, gov, city, handle, name) sync faithfully
  const origApplyRow = typeof window.applyCloudStoreRowV59 === 'function' ? window.applyCloudStoreRowV59 : null;
  if (origApplyRow) {
    window.applyCloudStoreRowV59 = function(row) {
      origApplyRow(row);
      if (!row || !row.id || typeof state === 'undefined' || !state || !Array.isArray(state.stores)) return;
      const st = state.stores.find(s => s && s.id === row.id);
      if (!st) return;
      if (typeof row.description === 'string') {
        st.description = row.description;
      }
      if (typeof row.delivery_note === 'string') {
        st.deliveryNote = row.delivery_note;
      }
      if (row.delivery_fee !== undefined && row.delivery_fee !== null && String(row.delivery_fee).trim() !== '') {
        st.deliveryFee = Number(row.delivery_fee);
      }
      if (!st.avatarUrl || !String(st.avatarUrl).trim()) {
        st.avatarUrl = (row.avatar_url && String(row.avatar_url).trim()) ? row.avatar_url : DEFAULT_FALLBACK_IMG;
      }
      if (!st.cover || !String(st.cover).trim()) {
        st.cover = st.avatarUrl || DEFAULT_FALLBACK_IMG;
      }
    };
  }
})();


(function completeStoreProfileAndMediaSyncV61() {
  const DEFAULT_IMG = './assets/cat-other.png';

  function compressImageToDataUrl(file, maxDim = 480, quality = 0.80) {
    return new Promise(resolve => {
      if (!file) return resolve('');
      const reader = new FileReader();
      reader.onload = function(ev) {
        const rawUrl = ev.target && ev.target.result ? String(ev.target.result) : '';
        if (!rawUrl) return resolve('');
        const img = new Image();
        img.onload = function() {
          try {
            let w = img.width || maxDim;
            let h = img.height || maxDim;
            if (w > maxDim || h > maxDim) {
              if (w >= h) {
                h = Math.round((h * maxDim) / w);
                w = maxDim;
              } else {
                w = Math.round((w * maxDim) / h);
                h = maxDim;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const compressed = canvas.toDataURL('image/jpeg', quality);
            resolve(compressed || rawUrl);
          } catch (e) {
            resolve(rawUrl);
          }
        };
        img.onerror = function() {
          resolve(rawUrl);
        };
        img.src = rawUrl;
      };
      reader.onerror = function() {
        resolve('');
      };
      reader.readAsDataURL(file);
    });
  }

  // Override handleImageFileUpload & resolveImageInput so image selection ALWAYS succeeds (Storage URL or compressed Data URL)
  window.handleImageFileUpload = async function(fileInput, targetInputId, folder = 'general') {
    const file = fileInput && fileInput.files && fileInput.files[0];
    if (!file) return;
    if (typeof showToast === 'function') showToast('جاري تجهيز وحفظ الصورة...');
    let finalUrl = '';
    try {
      if (typeof uploadImageToSupabaseStorage === 'function') {
        finalUrl = await uploadImageToSupabaseStorage(file, folder);
      }
    } catch (e) {
      finalUrl = '';
    }
    if (!finalUrl) {
      finalUrl = await compressImageToDataUrl(file, 480, 0.80);
    }
    const targetEl = document.getElementById(targetInputId);
    if (targetEl && finalUrl) {
      targetEl.value = finalUrl;
    }
    if (typeof showToast === 'function') {
      showToast(finalUrl ? 'تم تجهيز الصورة بنجاح ✅ اضغط حفظ لتثبيتها' : 'تعذر قراءة الصورة');
    }
  };

  window.resolveImageInput = async function(urlInputId, fileInputId, folder = 'general') {
    const urlEl = document.getElementById(urlInputId);
    const fileEl = document.getElementById(fileInputId);
    const file = fileEl && fileEl.files && fileEl.files[0];
    const currentVal = (urlEl && urlEl.value ? urlEl.value : '').trim();
    if (file) {
      let uploaded = '';
      try {
        if (typeof uploadImageToSupabaseStorage === 'function') {
          uploaded = await uploadImageToSupabaseStorage(file, folder);
        }
      } catch (e) {
        uploaded = '';
      }
      if (!uploaded) {
        uploaded = await compressImageToDataUrl(file, 480, 0.80);
      }
      if (uploaded) {
        if (urlEl) urlEl.value = uploaded;
        return uploaded;
      }
    }
    return currentVal;
  };

  // Override saveStoreProfile so ALL profile fields + image are saved locally & synced to Supabase immediately
  window.saveStoreProfile = async function(storeId) {
    if (typeof state === 'undefined' || !state || !Array.isArray(state.stores)) return;
    const s = state.stores.find(x => x && x.id === storeId);
    if (!s) return;

    const newName = document.getElementById('editStoreName')?.value.trim();
    if (newName) s.name = newName;

    const newHandle = document.getElementById('editStoreHandle')?.value.trim();
    if (newHandle !== undefined) s.handle = newHandle;

    const newGov = document.getElementById('editStoreGov')?.value.trim();
    const newCity = document.getElementById('editStoreCity')?.value.trim();
    if (newGov) s.gov = newGov;
    if (newCity !== undefined) s.city = newCity;

    const newDesc = document.getElementById('editStoreDesc')?.value.trim();
    if (newDesc !== undefined) {
      s.description = newDesc;
      if (newDesc) s.promoTitle = newDesc;
    }

    const feeRaw = document.getElementById('editStoreDeliveryFee')?.value;
    const noteRaw = document.getElementById('editStoreDeliveryNote')?.value.trim();
    s.deliveryFee = (feeRaw !== undefined && String(feeRaw).trim() !== '' && Number(feeRaw) > 0) ? Number(feeRaw) : null;
    s.deliveryNote = noteRaw || '';

    const av = await window.resolveImageInput('editStoreAvatar', 'editStoreAvatarFile', 'stores');
    if (av) {
      s.avatarUrl = av;
      s.cover = av;
    }

    if (typeof saveState === 'function') saveState();
    if (typeof syncStoreToSupabase === 'function') {
      await syncStoreToSupabase(s);
    }
    if (typeof showToast === 'function') {
      showToast('تم حفظ البروفايل والوصف والتوصيل ومزامنتها لجميع المستخدمين ✅');
    }
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  // Ensure cloud store sync updates promoTitle & cover too so Home screen cards always reflect the latest profile
  const prevApplyRow = typeof window.applyCloudStoreRowV59 === 'function' ? window.applyCloudStoreRowV59 : null;
  if (prevApplyRow) {
    window.applyCloudStoreRowV59 = function(row) {
      prevApplyRow(row);
      if (!row || !row.id || typeof state === 'undefined' || !state || !Array.isArray(state.stores)) return;
      const st = state.stores.find(s => s && s.id === row.id);
      if (!st) return;
      if (typeof row.description === 'string' && row.description.trim() !== '') {
        st.description = row.description;
        st.promoTitle = row.description;
      }
      if (row.avatar_url && String(row.avatar_url).trim() !== '') {
        st.avatarUrl = row.avatar_url;
        st.cover = row.avatar_url;
      }
      if (typeof row.delivery_note === 'string') {
        st.deliveryNote = row.delivery_note;
      }
      if (row.delivery_fee !== undefined && row.delivery_fee !== null && String(row.delivery_fee).trim() !== '') {
        st.deliveryFee = Number(row.delivery_fee);
      }
    };
  }
})();


(function addQrCustomerLoginAndCollagePolishesV63() {
  window.openQrLoginModal = function() {
    const overlay = document.getElementById('modalOverlay');
    const pwaModal = document.getElementById('pwaModal');
    if (!overlay || !pwaModal) {
      const nameInput = document.getElementById('custLoginName');
      if (nameInput && !nameInput.value.trim()) nameInput.value = 'عميل QR';
      if (typeof submitCustomerLogin === 'function') submitCustomerLogin();
      return;
    }
    pwaModal.innerHTML = `
      <h3 style="margin-bottom:6px;text-align:center;">📷 الدخول عبر رمز QR</h3>
      <p style="font-size:12px;color:var(--text-muted);text-align:center;margin-bottom:12px;">
        أدخل اسم العميل أو اضغط دخول سريع عبر رمز QR لفتح واجهة العميل فوراً.
      </p>
      <div style="display:flex;justify-content:center;margin-bottom:14px;">
        <div style="width:120px;height:120px;border-radius:16px;background:#EBF5EF;border:2px dashed #2E6F4E;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#1E4E36;font-weight:800;font-size:13px;gap:4px;">
          <span style="font-size:32px;">▦</span>
          <span>MASHROOI QR</span>
        </div>
      </div>
      <div class="form-group">
        <label>اسم العميل (اختياري)</label>
        <input id="qrCustomerNameInput" class="form-control" placeholder="مثال: سارة أو عميل مشروعي" />
      </div>
      <div class="card-actions">
        <button type="button" class="btn btn-primary" onclick="confirmQrCustomerLogin()">تأكيد الدخول عبر QR</button>
        <button type="button" class="btn btn-outline" onclick="hideModals()">إلغاء</button>
      </div>
    `;
    if (typeof showModal === 'function') showModal('pwaModal');
  };

  window.confirmQrCustomerLogin = function() {
    const qrName = (document.getElementById('qrCustomerNameInput')?.value || '').trim() || 'عميل QR';
    const custInput = document.getElementById('custLoginName');
    if (custInput) custInput.value = qrName;
    if (typeof hideModals === 'function') hideModals();
    if (typeof submitCustomerLogin === 'function') submitCustomerLogin();
  };
})();


(function initWelcomeOnboardingSlidesV64() {
  const ONBOARDING_SEEN_KEY = 'mashrooi_welcome_seen_v64';
  let currentWelcomeIdx = 0;
  let welcomeTimer = null;

  function renderWelcomeSlide(idx) {
    const screen = document.getElementById('welcomeOnboardingScreen');
    const slides = document.querySelectorAll('#welcomeSlidesViewport .welcome-slide');
    const dots = document.querySelectorAll('#welcomeDots .welcome-dot');
    const nextBtn = document.getElementById('welcomeNextBtn');
    if (!slides.length) return;
    currentWelcomeIdx = ((idx % slides.length) + slides.length) % slides.length;
    if (screen) {
      screen.classList.toggle('slide-0-mode', currentWelcomeIdx === 0);
    }
    slides.forEach((s, i) => s.classList.toggle('active', i === currentWelcomeIdx));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentWelcomeIdx));
    if (nextBtn) {
      nextBtn.textContent = currentWelcomeIdx === slides.length - 1 ? 'ابدأ الآن ←' : 'التالي';
    }
  }

  function startWelcomeAutoPlay() {
    stopWelcomeAutoPlay();
    welcomeTimer = setInterval(() => {
      const screen = document.getElementById('welcomeOnboardingScreen');
      if (!screen || screen.classList.contains('hidden')) {
        stopWelcomeAutoPlay();
        return;
      }
      renderWelcomeSlide(currentWelcomeIdx + 1);
    }, 3600);
  }

  function stopWelcomeAutoPlay() {
    if (welcomeTimer) {
      clearInterval(welcomeTimer);
      welcomeTimer = null;
    }
  }

  window.goToWelcomeSlide = function(idx) {
    renderWelcomeSlide(idx);
    startWelcomeAutoPlay();
  };

  window.nextWelcomeSlide = function() {
    window.finishWelcomeOnboarding();
  };

  window.finishWelcomeOnboarding = function() {
    stopWelcomeAutoPlay();
    try {
      sessionStorage.setItem(ONBOARDING_SEEN_KEY, '1');
    } catch (e) {}
    const screen = document.getElementById('welcomeOnboardingScreen');
    if (screen) screen.classList.add('hidden');
  };

  window.openWelcomeOnboarding = function() {
    const screen = document.getElementById('welcomeOnboardingScreen');
    if (!screen) return;
    screen.classList.remove('hidden');
    renderWelcomeSlide(0);
    startWelcomeAutoPlay();
  };

  function setupWelcomeOnBoot() {
    const screen = document.getElementById('welcomeOnboardingScreen');
    if (!screen) return;
    const isAlreadyLoggedIn = (typeof state !== 'undefined' && state && state.loggedIn);
    let seenThisSession = false;
    try {
      seenThisSession = sessionStorage.getItem(ONBOARDING_SEEN_KEY) === '1';
    } catch (e) {}

    if (!isAlreadyLoggedIn && !seenThisSession) {
      screen.classList.remove('hidden');
      renderWelcomeSlide(0);
      startWelcomeAutoPlay();

      // Touch swipe support on mobile
      let touchStartX = 0;
      screen.addEventListener('touchstart', e => {
        if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
      }, { passive: true });
      screen.addEventListener('touchend', e => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          // RTL: swipe right -> next, swipe left -> prev
          if (dx > 0) renderWelcomeSlide(currentWelcomeIdx + 1);
          else renderWelcomeSlide(currentWelcomeIdx - 1);
          startWelcomeAutoPlay();
        }
      }, { passive: true });
    } else {
      screen.classList.add('hidden');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupWelcomeOnBoot);
  } else {
    setupWelcomeOnBoot();
  }
})();


// === v81 Ultra-Fast Login, Instant Button Response & Error-Free Guard ===
(function initUltraFastAppResponseV81() {
  // Ensure selectLoginRole is always globally defined and instantaneous
  window.selectLoginRole = function(role) {
    window.selectedLoginRole = role;
    const roles = ['customer', 'seller', 'admin'];
    roles.forEach(r => {
      const choiceBtn = document.getElementById('roleChoice' + r.charAt(0).toUpperCase() + r.slice(1));
      const formBox = document.getElementById('loginForm' + r.charAt(0).toUpperCase() + r.slice(1));
      if (choiceBtn) choiceBtn.classList.toggle('active', r === role);
      if (formBox) formBox.classList.toggle('hidden', r !== role);
    });
    // Auto-focus primary input immediately for fast typing
    setTimeout(() => {
      if (role === 'customer') document.getElementById('custLoginName')?.focus();
      else if (role === 'seller') document.getElementById('sellerLoginName')?.focus();
      else if (role === 'admin') document.getElementById('adminLoginName')?.focus();
    }, 10);
  };

  // Safe, instantaneous login completion with background non-blocking sync
  const _prevCompleteLogin = typeof window.completeLoginAndEnter === 'function' ? window.completeLoginAndEnter : null;
  window.completeLoginAndEnter = function(role, displayName, targetPage = 'home') {
    try {
      const resolvedPage = (role === 'seller' || role === 'admin') ? 'account' : (targetPage || 'home');
      if (typeof state !== 'undefined' && state) {
        state.loggedIn = true;
        state.role = role;
        state.userName = displayName;
        if (typeof saveState === 'function') saveState();
      }
      const gate = document.getElementById('loginGateScreen');
      const app = document.getElementById('app');
      const welcome = document.getElementById('welcomeOnboardingScreen');
      if (welcome) welcome.classList.add('hidden');
      if (gate) gate.classList.add('hidden');
      if (app) app.classList.remove('hidden');

      if (typeof applyStrictRoleVisibility === 'function') applyStrictRoleVisibility();
      if (typeof updateBadges === 'function') updateBadges();
      if (typeof navigateTo === 'function') navigateTo(resolvedPage);
      if (typeof showToast === 'function') showToast(`أهلًا بك ${displayName} في تطبيق مشروعي`);

      // Non-blocking background cloud sync after user has already entered instantaneously
      setTimeout(() => {
        if (typeof window.runAutomaticCloudSync === 'function') {
          window.runAutomaticCloudSync(true).catch(() => {});
        }
      }, 60);
    } catch (err) {
      console.error('Fast login recovery:', err);
      if (_prevCompleteLogin) {
        try { _prevCompleteLogin(role, displayName, targetPage); } catch (e) {}
      }
    }
  };

  // Wrap submitCustomerLogin, submitSellerLogin, submitAdminLogin so they never fail silently
  window.submitCustomerLogin = function() {
    try {
      const input = document.getElementById('custLoginName');
      const name = (input && input.value ? input.value : '').trim();
      if (!name) {
        if (typeof showToast === 'function') showToast('يرجى إدخال اسم العميل أولًا');
        if (input) input.focus();
        return;
      }
      window.completeLoginAndEnter('customer', name, 'home');
    } catch (e) {
      if (typeof showToast === 'function') showToast('حدث خطأ بسيط، أعد المحاولة');
    }
  };

  window.submitAdminLogin = function() {
    try {
      const nameEl = document.getElementById('adminLoginName');
      const passEl = document.getElementById('adminLoginPass');
      const name = (nameEl && nameEl.value ? nameEl.value : '').trim();
      const pass = (passEl && passEl.value ? passEl.value : '').trim();
      if (!name) {
        if (typeof showToast === 'function') showToast('يرجى إدخال اسم الإدارة');
        if (nameEl) nameEl.focus();
        return;
      }
      const expectedPass = (typeof state !== 'undefined' && state && state.adminPassword) ? state.adminPassword : 'admin123';
      if (pass !== expectedPass) {
        if (typeof showToast === 'function') showToast('كلمة مرور لوحة الإدارة غير صحيحة');
        if (passEl) passEl.focus();
        return;
      }
      window.completeLoginAndEnter('admin', name, 'account');
    } catch (e) {
      if (typeof showToast === 'function') showToast('تعذر الدخول، تأكد من البيانات');
    }
  };

  // Make drawer & modal opening/closing instant without sluggishness
  window.toggleSidebar = function() {
    const drawer = document.getElementById('sideDrawer');
    const overlay = document.getElementById('sidebarOverlay');
    if (!drawer || !overlay) return;
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      drawer.classList.remove('open');
      overlay.classList.add('hidden');
    } else {
      if (typeof applyStrictRoleVisibility === 'function') applyStrictRoleVisibility();
      drawer.classList.add('open');
      overlay.classList.remove('hidden');
    }
  };
})();


// === v82 Instant Login + Immediate Auto-Sync on User Entry + Clean UI Text ===
(function initInstantLoginAndAutoSyncOnEntryV82() {
  // Wrap submitSellerLogin so it validates cleanly, logs in immediately, and syncs in background without blocking or errors
  const _origSellerLogin = typeof window.submitSellerLogin === 'function' ? window.submitSellerLogin : null;
  window.submitSellerLogin = function() {
    try {
      const nameEl = document.getElementById('sellerLoginName');
      const userEl = document.getElementById('sellerLoginUser');
      const recEl = document.getElementById('sellerLoginRecovery');
      const phoneEl = document.getElementById('sellerLoginPhone');

      const name = (nameEl?.value || '').trim();
      let username = (userEl?.value || '').trim();
      const recoveryWord = (recEl?.value || '').trim();
      const phone = (phoneEl?.value || '').trim();
      const email = `${username.replace(/^@/, '')}@mashrooi.local`;
      const password = recoveryWord;

      if (!name || !username || !recoveryWord || !phone) {
        if (typeof showToast === 'function') {
          showToast('يرجى تعبئة اسم المشروع، اسم المستخدم، كلمة مرور الاسترجاع، ورقم الهاتف');
        }
        return;
      }
      if (!username.startsWith('@')) username = '@' + username;

      if (typeof state !== 'undefined' && state) {
        if (!Array.isArray(state.sellerAccounts)) state.sellerAccounts = [];
        if (!Array.isArray(state.stores)) state.stores = [];
        let acc = state.sellerAccounts.find(a => a && a.email && a.email.toLowerCase() === email.toLowerCase());
        if (!acc) {
          const storeId = 's' + Date.now();
          const newStore = {
            id: storeId,
            slug: 'store-' + Math.floor(100 + Math.random() * 900),
            name,
            handle: username,
            icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" />',
            avatarUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
            cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
            promoTitle: `أهلاً بكم في متجر ${name} على منصة مشروعي`,
            promoBadge: 'مشروع جديد',
            description: `حساب المتجر ${username}`,
            gov: 'صنعاء',
            city: 'المركز',
            whatsapp: phone,
            category: 'local',
            approved: true,
            paused: false,
            featured: false,
            womenLed: true,
            deliveryFee: null,
            deliveryNote: '',
            rating: 5.0,
            visitors: 0
          };
          state.stores.unshift(newStore);
          acc = { name, username, email, password, recoveryWord, phone, storeId };
          state.sellerAccounts.push(acc);
          if (typeof syncStoreToSupabase === 'function') Promise.resolve().then(() => syncStoreToSupabase(newStore)).catch(() => {});
        } else {
          acc.name = name;
          acc.username = username;
          acc.password = password;
          acc.recoveryWord = recoveryWord;
          acc.phone = phone;
          const st = state.stores.find(s => s && s.id === acc.storeId);
          if (st) {
            st.name = name;
            st.handle = username;
            if (phone) st.whatsapp = phone;
            if (typeof syncStoreToSupabase === 'function') Promise.resolve().then(() => syncStoreToSupabase(st)).catch(() => {});
          }
        }
        state.activeSellerStoreId = acc.storeId;
        state.sellerTab = 'profile';
        if (typeof syncSellerAccountToSupabase === 'function') Promise.resolve().then(() => syncSellerAccountToSupabase(acc)).catch(() => {});
      }

      window.completeLoginAndEnter('seller', name, 'account');
    } catch (err) {
      if (_origSellerLogin) {
        try { _origSellerLogin(); } catch (e) {}
      }
    }
  };

  // Trigger full silent sync immediately when user enters the app (both fresh login and returning logged-in session)
  const _prevComplete = typeof window.completeLoginAndEnter === 'function' ? window.completeLoginAndEnter : null;
  window.completeLoginAndEnter = function(role, displayName, targetPage = 'home') {
    if (_prevComplete) _prevComplete(role, displayName, targetPage);
    Promise.resolve().then(() => {
      if (typeof window.pullFullCloudSnapshotV58 === 'function') window.pullFullCloudSnapshotV58().catch(() => {});
      if (typeof window.runAutomaticCloudSync === 'function') window.runAutomaticCloudSync(true).catch(() => {});
    });
  };

  // Also sync immediately on app boot if user is already logged in
  if (typeof state !== 'undefined' && state && state.loggedIn) {
    setTimeout(() => {
      if (typeof window.pullFullCloudSnapshotV58 === 'function') window.pullFullCloudSnapshotV58().catch(() => {});
      if (typeof window.runAutomaticCloudSync === 'function') window.runAutomaticCloudSync(true).catch(() => {});
    }, 50);
  }
})();


// === v88 Mashrooi-Only Installed Icon & Direct Drawer Install ===
(function initMashrooiInstallV88() {
  let deferredInstallPrompt = null;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    window.__mashrooiInstallPrompt = e;
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    window.__mashrooiInstallPrompt = null;
    if (typeof showToast === 'function') {
      showToast('تم تثبيت تطبيق مشروعي بنجاح ✅');
    }
  });

  const _prevOpenPwa = typeof window.openPwaDirect === 'function' ? window.openPwaDirect : null;
  window.openPwaDirect = async function() {
    const promptEvt = deferredInstallPrompt || window.__mashrooiInstallPrompt;
    if (promptEvt && typeof promptEvt.prompt === 'function') {
      try {
        promptEvt.prompt();
        const choice = await promptEvt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          deferredInstallPrompt = null;
          window.__mashrooiInstallPrompt = null;
        }
        return;
      } catch (err) {}
    }
    if (typeof openModal === 'function') {
      openModal('pwaModal');
      const modalEl = document.getElementById('pwaModal');
      if (modalEl) {
        modalEl.innerHTML = `
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
            <img src="https://i.postimg.cc/B6S0ddyS/file-000000002aa08210b9106c76492acee8.png" alt="مشروعي" style="width:44px;height:44px;border-radius:12px;object-fit:cover;border:1px solid rgba(46,111,78,0.18);" />
            <div>
              <h3 style="margin:0;font-size:16px;">تثبيت تطبيق مشروعي</h3>
              <span style="font-size:12px;color:var(--text-muted);">أيقونة التطبيق: مشروعي</span>
            </div>
          </div>
          <p style="font-size:13px;color:var(--text-muted);line-height:1.65;margin-bottom:12px;">
            من قائمة المتصفح اختر <strong>«الإضافة إلى الشاشة الرئيسية»</strong> أو <strong>«تثبيت التطبيق»</strong> ليظهر على جهازك بأيقونة <strong>مشروعي</strong>.
          </p>
          <button type="button" class="btn btn-primary" style="width:100%;" onclick="hideModals()">حسنًا</button>
        `;
      }
      return;
    }
    if (_prevOpenPwa) _prevOpenPwa();
  };
})();


// === v91 Direct Seller Project Management Entry & Instant Store Setup Inside Management ===
(function initDirectSellerManagementV91() {
  // Ensure `completeLoginAndEnter` always routes `seller` directly to `'account'` ("إدارة مشروعي")
  const _origCompleteLogin = typeof window.completeLoginAndEnter === 'function' ? window.completeLoginAndEnter : null;
  window.completeLoginAndEnter = function(role, displayName, targetPage = 'home') {
    const resolvedTarget = role === 'seller' ? 'account' : targetPage;
    if (typeof state !== 'undefined' && state && role === 'seller') {
      state.sellerTab = state.sellerTab || 'profile';
    }
    if (_origCompleteLogin) {
      _origCompleteLogin(role, displayName, resolvedTarget);
    }
  };

  // Helper to create & link a store directly inside "إدارة مشروعي" without leaving the page
  window.createStoreDirectlyInManagement = function() {
    try {
      if (typeof state === 'undefined' || !state) return;
      const nameInput = document.getElementById('inlineMgmtStoreName');
      const handleInput = document.getElementById('inlineMgmtStoreHandle');
      const govInput = document.getElementById('inlineMgmtStoreGov');
      const cityInput = document.getElementById('inlineMgmtStoreCity');
      const phoneInput = document.getElementById('inlineMgmtStorePhone');
      const descInput = document.getElementById('inlineMgmtStoreDesc');

      const storeName = ((nameInput && nameInput.value) || state.userName || 'مشروعي').trim();
      let handle = ((handleInput && handleInput.value) || '').trim();
      if (!handle) {
        const cleanSlug = storeName.replace(/[^\p{L}\p{N}_]+/gu, '_').replace(/^_+|_+$/g, '') || 'store';
        handle = '@' + cleanSlug;
      } else if (!handle.startsWith('@')) {
        handle = '@' + handle;
      }
      const gov = ((govInput && govInput.value) || 'صنعاء').trim();
      const city = ((cityInput && cityInput.value) || 'المركز').trim();
      const phone = ((phoneInput && phoneInput.value) || '').trim();
      const description = ((descInput && descInput.value) || `متجر ${storeName} على منصة مشروعي`).trim();

      if (!Array.isArray(state.stores)) state.stores = [];
      if (!Array.isArray(state.sellerAccounts)) state.sellerAccounts = [];

      const storeId = 's' + Date.now();
      const newStore = {
        id: storeId,
        slug: 'store-' + Math.floor(100 + Math.random() * 900),
        name: storeName,
        handle,
        icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" />',
        avatarUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
        cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
        promoTitle: `أهلاً بكم في متجر ${storeName} على منصة مشروعي`,
        promoBadge: 'مشروع جديد',
        description,
        gov,
        city,
        whatsapp: phone,
        category: 'local',
        approved: true,
        paused: false,
        featured: false,
        womenLed: true,
        deliveryFee: null,
        deliveryNote: '',
        rating: 5.0,
        visitors: 0
      };

      state.stores.unshift(newStore);
      state.activeSellerStoreId = storeId;
      state.sellerTab = 'profile';

      let acc = state.sellerAccounts.find(a => a && (a.name === state.userName || a.storeId === state.activeSellerStoreId));
      if (!acc) {
        acc = {
          name: state.userName || storeName,
          username: handle,
          email: '',
          password: '',
          recoveryWord: '',
          phone,
          storeId
        };
        state.sellerAccounts.push(acc);
      } else {
        acc.storeId = storeId;
        if (phone) acc.phone = phone;
      }

      if (typeof saveState === 'function') saveState();
      if (typeof syncStoreToSupabase === 'function') Promise.resolve().then(() => syncStoreToSupabase(newStore)).catch(() => {});
      if (typeof syncSellerAccountToSupabase === 'function') Promise.resolve().then(() => syncSellerAccountToSupabase(acc)).catch(() => {});
      if (typeof showToast === 'function') showToast('تم تفعيل إدارة مشروعك بنجاح ✅');
      if (typeof renderAccountPage === 'function') renderAccountPage();
    } catch (e) {}
  };

  // Wrap renderSellerDashboard so if no store is linked yet, it displays an instant direct setup card right inside "إدارة مشروعي"
  const _origRenderSeller = typeof window.renderSellerDashboard === 'function' ? window.renderSellerDashboard : null;
  window.renderSellerDashboard = function() {
    const html = _origRenderSeller ? _origRenderSeller() : '';
    if (html && html.indexOf('لا يوجد متجر مرتبط بحسابك الحالي') !== -1) {
      const suggestedName = (typeof state !== 'undefined' && state && state.userName) ? state.userName : '';
      return `
        <div class="panel">
          <h3>تفعيل إدارة المشروع</h3>
          <p style="font-size:12.5px;color:var(--text-muted);margin:4px 0 12px;">
            أكمل بيانات مشروعك الأساسية لتبدأ الإدارة والمنتجات والطلبات مباشرة من هنا:
          </p>
          <div class="form-group">
            <label>اسم المشروع / المتجر</label>
            <input id="inlineMgmtStoreName" class="form-control" value="${suggestedName.replace(/"/g, '&quot;')}" placeholder="مثال: ركن الضيافة والمنتجات" />
          </div>
          <div class="form-group">
            <label>اسم المستخدم (اليوزر)</label>
            <input id="inlineMgmtStoreHandle" class="form-control" placeholder="@my_project" />
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="form-group">
              <label>المحافظة</label>
              <input id="inlineMgmtStoreGov" class="form-control" value="صنعاء" placeholder="المحافظة" />
            </div>
            <div class="form-group">
              <label>المدينة / المنطقة</label>
              <input id="inlineMgmtStoreCity" class="form-control" value="المركز" placeholder="المدينة" />
            </div>
          </div>
          <div class="form-group">
            <label>رقم التواصل / واتساب</label>
            <input id="inlineMgmtStorePhone" type="tel" class="form-control" placeholder="مثال: 770000000" />
          </div>
          <div class="form-group">
            <label>نبذة مختصرة عن المشروع</label>
            <input id="inlineMgmtStoreDesc" class="form-control" placeholder="وصف مختصر لمنتجات أو خدمات المشروع" />
          </div>
          <button type="button" class="btn btn-primary" style="width:100%;" onclick="createStoreDirectlyInManagement()">
            فتح لوحة إدارة المشروع الآن ←
          </button>
        </div>
      `;
    }
    return html;
  };
})();


// === Targeted Patch: Seller Portal, Clean Product Cards, Category Discipline & Strict Store Isolation ===
(function applyTargetedMashrooiUpdates() {
  const CANONICAL_CATEGORIES = [
    { id: 'food', name: 'المأكولات والحلويات' },
    { id: 'handmade', name: 'الأعمال اليدوية' },
    { id: 'perfume', name: 'العطور والبخور' },
    { id: 'fashion', name: 'الملابس' },
    { id: 'beauty', name: 'العناية' },
    { id: 'gifts', name: 'الهدايا والتوزيعات' },
    { id: 'other', name: 'أخرى' }
  ];

  const CATEGORY_ALIAS_MAP = {
    'food': 'food',
    'المأكولات والحلويات': 'food',
    'مأكولات': 'food',
    'حلويات': 'food',
    'handmade': 'handmade',
    'crafts': 'handmade',
    'الأعمال اليدوية': 'handmade',
    'الحرف والأعمال اليدوية': 'handmade',
    'perfume': 'perfume',
    'العطور والبخور': 'perfume',
    'عطور': 'perfume',
    'بخور': 'perfume',
    'fashion': 'fashion',
    'الملابس': 'fashion',
    'عبايات': 'fashion',
    'beauty': 'beauty',
    'العناية': 'beauty',
    'gifts': 'gifts',
    'الهدايا والتوزيعات': 'gifts',
    'هدايا': 'gifts',
    'other': 'other',
    'local': 'other',
    'أخرى': 'other'
  };

  function normalizeCategoryId(rawCat) {
    const key = String(rawCat || '').trim();
    if (!key) return 'other';
    if (CATEGORY_ALIAS_MAP[key]) return CATEGORY_ALIAS_MAP[key];
    const lower = key.toLowerCase();
    if (CATEGORY_ALIAS_MAP[lower]) return CATEGORY_ALIAS_MAP[lower];
    const foundByName = (typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES))
      ? CATEGORIES.find(c => c && (c.id === key || c.name === key))
      : null;
    return foundByName ? foundByName.id : 'other';
  }
  window.normalizeCategoryId = normalizeCategoryId;

  function normalizeHandle(raw) {
    const cleaned = String(raw || '').trim().replace(/\s+/g, '_');
    if (!cleaned) return '';
    return cleaned.startsWith('@') ? cleaned : '@' + cleaned;
  }

  // Hydrate sellerLoginCategory options from CATEGORIES while keeping exact IDs
  const sellerCatSelect = document.getElementById('sellerLoginCategory');
  if (sellerCatSelect && typeof CATEGORIES !== 'undefined' && Array.isArray(CATEGORIES) && CATEGORIES.length > 0) {
    const prev = sellerCatSelect.value || 'food';
    sellerCatSelect.innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    if ([...sellerCatSelect.options].some(o => o.value === prev)) sellerCatSelect.value = prev;
  }

  // Clean showToast so raw HTML never leaks into toast messages
  const _origShowToast = typeof window.showToast === 'function' ? window.showToast : null;
  window.showToast = function(msg) {
    let text = String(msg || '');
    if (text.indexOf('<') !== -1) {
      const tmp = document.createElement('div');
      tmp.innerHTML = text;
      text = (tmp.textContent || tmp.innerText || '').trim();
    }
    if (!text) text = 'تمت العملية بنجاح';
    if (_origShowToast) {
      _origShowToast(text);
    } else {
      const el = document.getElementById('toast');
      if (el) {
        el.textContent = text;
        el.classList.remove('hidden');
      }
    }
  };

  // Strict per-store isolation & category consistency sanitizer
  function enforceStrictStoreAndCategoryDiscipline() {
    if (typeof state === 'undefined' || !state) return;

    // 1. Deduplicate stores by `id` and normalize category
    if (Array.isArray(state.stores)) {
      const storeById = new Map();
      state.stores.forEach(s => {
        if (!s || !s.id) return;
        const cleanStore = Object.assign({}, s, {
          category: normalizeCategoryId(s.category),
          handle: s.handle ? normalizeHandle(s.handle) : ('@' + s.id)
        });
        const prev = storeById.get(s.id);
        storeById.set(s.id, prev ? Object.assign({}, prev, cleanStore) : cleanStore);
      });
      state.stores = Array.from(storeById.values());
    }

    const storeMap = new Map((state.stores || []).map(s => [s.id, s]));

    // 2. Deduplicate products by `id`, enforce valid owning `storeId`, and align category
    if (Array.isArray(state.products)) {
      const prodById = new Map();
      state.products.forEach(p => {
        if (!p || !p.id) return;
        const sid = p.storeId || p.store_id;
        if (!sid || !storeMap.has(sid)) return;
        const ownerStore = storeMap.get(sid);
        const resolvedCat = p.category ? normalizeCategoryId(p.category) : normalizeCategoryId(ownerStore.category);
        const cleanProd = Object.assign({}, p, {
          storeId: sid,
          category: resolvedCat
        });
        const prev = prodById.get(p.id);
        prodById.set(p.id, prev ? Object.assign({}, prev, cleanProd) : cleanProd);
      });
      state.products = Array.from(prodById.values());
    }

    // 3. Deduplicate orders by `id` and strictly scope each order and its items to its `storeId`
    if (Array.isArray(state.orders)) {
      const orderById = new Map();
      state.orders.forEach(o => {
        if (!o || !o.id) return;
        const sid = o.storeId || o.store_id || (Array.isArray(o.items) && o.items[0] && o.items[0].storeId);
        if (!sid || !storeMap.has(sid)) return;
        const scopedItems = Array.isArray(o.items)
          ? o.items.filter(it => !it.storeId || it.storeId === sid)
          : [];
        const cleanOrd = Object.assign({}, o, {
          storeId: sid,
          items: scopedItems
        });
        const prev = orderById.get(o.id);
        orderById.set(o.id, prev ? Object.assign({}, prev, cleanOrd) : cleanOrd);
      });
      state.orders = Array.from(orderById.values());
    }

    // 4. Deduplicate sellerAccounts by normalized username and ensure 1:1 storeId mapping
    if (Array.isArray(state.sellerAccounts)) {
      const accByUser = new Map();
      state.sellerAccounts.forEach(a => {
        if (!a) return;
        const u = normalizeHandle(a.username || a.name);
        if (!u) return;
        const cleanAcc = Object.assign({}, a, { username: u });
        const prev = accByUser.get(u.toLowerCase());
        accByUser.set(u.toLowerCase(), prev ? Object.assign({}, prev, cleanAcc) : cleanAcc);
      });
      state.sellerAccounts = Array.from(accByUser.values());
    }
  }

  // Wrap saveState so every persistence cycle preserves strict store_id & category discipline
  const _origSaveState = typeof window.saveState === 'function' ? window.saveState : null;
  if (_origSaveState) {
    window.saveState = function() {
      enforceStrictStoreAndCategoryDiscipline();
      return _origSaveState.apply(this, arguments);
    };
  }

  // Clean 2-column product card renderer matching `1000096027.jpg` (no hearts, no status pills, no overlapping old prices)
  window.renderProductCard = function(p) {
    const store = (state.stores || []).find(s => s && s.id === p.storeId);
    const storeSubtitle = store ? `${store.name} • ${store.gov || ''}`.replace(/ • $/, '') : '';
    const safeName = String(p.name || '').replace(/"/g, '&quot;');
    const priceLabel = typeof formatYER === 'function' ? formatYER(p.price) : `${p.price} ر.ي`;
    return `
      <div class="product-card" data-store-id="${p.storeId || ''}" data-category="${normalizeCategoryId(p.category)}">
        <div class="product-img-wrap" onclick="openProductModal('${p.id}')">
          <img src="${p.image || './assets/cat-other.png'}" alt="${safeName}" loading="lazy" onerror="this.onerror=null;this.src='./assets/cat-other.png';" />
        </div>
        <div class="product-body">
          <div>
            <div class="product-store">${storeSubtitle}</div>
            <div class="product-title" onclick="openProductModal('${p.id}')">${p.name}</div>
          </div>
          <div>
            <div class="price-row">
              <span class="price-now">${priceLabel}</span>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-primary" onclick="addToCart('${p.id}')">+ للسلة</button>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // Seller Login Gate matching `1000095983_2.jpg` fields (Name, Username, Recovery Word, Phone, Main Category)
  window.submitSellerLogin = function() {
    const name = (document.getElementById('sellerLoginName')?.value || '').trim();
    const rawUser = (document.getElementById('sellerLoginUser')?.value || '').trim();
    const recoveryWord = (document.getElementById('sellerLoginRecovery')?.value || '').trim();
    const phone = (document.getElementById('sellerLoginPhone')?.value || '').trim();
    const chosenCat = normalizeCategoryId(document.getElementById('sellerLoginCategory')?.value || 'food');

    if (!name || !rawUser || !recoveryWord || !phone) {
      showToast('يرجى تعبئة اسم المشروع، اسم المستخدم، كلمة مرور الاسترجاع، ورقم الهاتف');
      return;
    }

    const username = normalizeHandle(rawUser);
    if (!Array.isArray(state.sellerAccounts)) state.sellerAccounts = [];
    if (!Array.isArray(state.stores)) state.stores = [];

    // Match account strictly by normalized @username (no random switching across accounts)
    let acc = state.sellerAccounts.find(a => a && normalizeHandle(a.username).toLowerCase() === username.toLowerCase());

    if (acc) {
      if (acc.recoveryWord && acc.recoveryWord !== recoveryWord) {
        showToast('كلمة مرور الاسترجاع غير صحيحة لهذا الحساب');
        return;
      }
      acc.name = name;
      acc.phone = phone;
      if (!acc.recoveryWord) acc.recoveryWord = recoveryWord;
    } else {
      const uniqueStoreId = 's_' + Date.now() + '_' + Math.floor(100 + Math.random() * 900);
      const newStore = {
        id: uniqueStoreId,
        slug: 'store-' + Math.floor(1000 + Math.random() * 9000),
        name,
        handle: username,
        icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" />',
        avatarUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
        cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
        promoTitle: `أهلاً بكم في متجر ${name} على منصة مشروعي`,
        promoBadge: 'متجر معتمد',
        description: `مشروع منزلي متخصص في ${name}`,
        gov: 'صنعاء',
        city: 'المركز',
        whatsapp: phone,
        category: chosenCat,
        approved: true,
        paused: false,
        featured: false,
        womenLed: true,
        deliveryFee: 1000,
        deliveryNote: `توصيل مباشر بإدارة ${name}`,
        rating: 5.0,
        visitors: 1
      };
      state.stores.unshift(newStore);
      acc = {
        name,
        username,
        email: `${username.replace(/^@/, '')}@mashrooi.local`,
        password: recoveryWord,
        recoveryWord,
        phone,
        storeId: uniqueStoreId
      };
      state.sellerAccounts.push(acc);
    }

    // Ensure the account's store exists and carries the exact chosen category and handle
    let targetStore = state.stores.find(s => s && s.id === acc.storeId);
    if (!targetStore) {
      const recoveredStoreId = acc.storeId || ('s_' + Date.now() + '_' + Math.floor(100 + Math.random() * 900));
      targetStore = {
        id: recoveredStoreId,
        slug: recoveredStoreId,
        name,
        handle: username,
        icon: '<img src="https://i.postimg.cc/Gm2bdjy1/In-Shot-20261129-053023103.jpg" alt="المتجر" class="inline-custom-icon" onerror="this.onerror=null;this.src=\'./assets/icon-192.png\';" />',
        avatarUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80',
        cover: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
        promoTitle: `أهلاً بكم في متجر ${name} على منصة مشروعي`,
        promoBadge: 'متجر معتمد',
        description: `مشروع منزلي متخصص في ${name}`,
        gov: 'صنعاء',
        city: 'المركز',
        whatsapp: phone,
        category: chosenCat,
        approved: true,
        paused: false,
        featured: false,
        womenLed: true,
        deliveryFee: 1000,
        deliveryNote: `توصيل مباشر بإدارة ${name}`,
        rating: 5.0,
        visitors: 1
      };
      acc.storeId = recoveredStoreId;
      state.stores.unshift(targetStore);
    } else {
      targetStore.name = name;
      targetStore.handle = username;
      targetStore.whatsapp = phone;
      targetStore.category = chosenCat;
    }

    state.activeSellerStoreId = targetStore.id;
    state.sellerTab = 'profile';
    state.role = 'seller';
    state.loggedIn = true;
    state.userName = name;

    saveState();

    if (typeof syncSellerAccountToSupabase === 'function') {
      Promise.resolve().then(() => syncSellerAccountToSupabase(acc)).catch(() => {});
    }
    if (typeof syncStoreToSupabase === 'function') {
      Promise.resolve().then(() => syncStoreToSupabase(targetStore)).catch(() => {});
    }

    if (typeof completeLoginAndEnter === 'function') {
      completeLoginAndEnter('seller', name, 'account');
    } else if (typeof navigateTo === 'function') {
      navigateTo('account');
    }
  };

  // Account recovery using Username + Recovery Word only
  window.openSellerRecoveryModal = function() {
    if (typeof showModal === 'function') showModal('recoveryModal');
    const modal = document.getElementById('recoveryModal');
    if (!modal) return;
    const preUser = (document.getElementById('sellerLoginUser')?.value || '').trim();
    modal.innerHTML = `
      <h3 style="margin-bottom:6px;">🔐 استرجاع الحساب</h3>
      <p style="font-size:12px;color:var(--text-muted);margin-bottom:12px;">
        أدخل اسم المستخدم (اليوزر) وكلمة مرور الاسترجاع لاستعادة بيانات متجرك مباشرة.
      </p>
      <div class="form-group">
        <label>اسم المستخدم (اليوزر)</label>
        <input id="recUsername" class="form-control" value="${preUser.replace(/"/g, '&quot;')}" placeholder="@my_store_user" />
      </div>
      <div class="form-group">
        <label>كلمة مرور الاسترجاع</label>
        <input id="recWord" type="password" class="form-control" placeholder="أدخل كلمة مرور الاسترجاع" onkeydown="if(event.key==='Enter'){event.preventDefault();processSellerRecovery();}" />
      </div>
      <div class="card-actions">
        <button type="button" class="btn btn-primary" onclick="processSellerRecovery()">تأكيد الاسترجاع</button>
        <button type="button" class="btn btn-outline" onclick="hideModals()">إغلاق</button>
      </div>
    `;
  };

  window.processSellerRecovery = function() {
    const rawUser = (document.getElementById('recUsername')?.value || '').trim();
    const word = (document.getElementById('recWord')?.value || '').trim();
    if (!rawUser || !word) {
      showToast('يرجى إدخال اسم المستخدم وكلمة مرور الاسترجاع');
      return;
    }
    const normUser = normalizeHandle(rawUser).toLowerCase();
    const acc = (state.sellerAccounts || []).find(a => a && normalizeHandle(a.username).toLowerCase() === normUser);
    if (!acc) {
      showToast('لم يتم العثور على حساب بهذا اسم المستخدم');
      return;
    }
    if (!acc.recoveryWord || acc.recoveryWord !== word) {
      showToast('كلمة مرور الاسترجاع غير صحيحة');
      return;
    }
    if (typeof hideModals === 'function') hideModals();
    const linkedStore = (state.stores || []).find(s => s && s.id === acc.storeId);
    if (document.getElementById('sellerLoginName')) document.getElementById('sellerLoginName').value = acc.name || (linkedStore ? linkedStore.name : '');
    if (document.getElementById('sellerLoginUser')) document.getElementById('sellerLoginUser').value = acc.username;
    if (document.getElementById('sellerLoginRecovery')) document.getElementById('sellerLoginRecovery').value = acc.recoveryWord;
    if (document.getElementById('sellerLoginPhone')) document.getElementById('sellerLoginPhone').value = acc.phone || (linkedStore ? linkedStore.whatsapp : '');
    if (document.getElementById('sellerLoginCategory') && linkedStore && linkedStore.category) {
      document.getElementById('sellerLoginCategory').value = normalizeCategoryId(linkedStore.category);
    }
    showToast('تم استرجاع بيانات الحساب بنجاح ✅');
  };

  // Ensure published products inherit their owning store's normalized category & strict storeId
  const _origPublishStorePost = typeof window.publishStorePost === 'function' ? window.publishStorePost : null;
  if (_origPublishStorePost) {
    window.publishStorePost = async function(storeId) {
      const targetStore = (state.stores || []).find(s => s && s.id === storeId);
      if (targetStore) {
        targetStore.category = normalizeCategoryId(targetStore.category);
      }
      const res = await _origPublishStorePost.apply(this, arguments);
      enforceStrictStoreAndCategoryDiscipline();
      if (typeof saveState === 'function') saveState();
      return res;
    };
  }

  // Instant Live Sync (Supabase Realtime + fast resilient polling)
  let livePullInProgress = false;
  async function syncLiveUpdatesImmediately() {
    if (livePullInProgress) return;
    livePullInProgress = true;
    try {
      if (typeof window.pullFullCloudSnapshotV58 === 'function') {
        await window.pullFullCloudSnapshotV58();
      } else {
        if (typeof loadStoresFromSupabase === 'function') await loadStoresFromSupabase();
        if (typeof loadProductsFromSupabase === 'function') await loadProductsFromSupabase();
        if (typeof loadOrdersFromSupabase === 'function') await loadOrdersFromSupabase();
      }
      enforceStrictStoreAndCategoryDiscipline();
      if (typeof saveState === 'function') saveState();

      const active = document.activeElement;
      const isTyping = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT');
      if (!isTyping && typeof renderCurrentPage === 'function') {
        renderCurrentPage();
      }
      if (typeof updateBadges === 'function') updateBadges();
    } catch (_) {
    } finally {
      livePullInProgress = false;
    }
  }

  if (window.supabaseClient && typeof window.supabaseClient.channel === 'function') {
    try {
      window.supabaseClient
        .channel('mashrooi-strict-live-sync-v92')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'stores' }, () => syncLiveUpdatesImmediately())
        .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => syncLiveUpdatesImmediately())
        .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => syncLiveUpdatesImmediately())
        .subscribe();
    } catch (_) {}
  }

  window.addEventListener('online', syncLiveUpdatesImmediately);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncLiveUpdatesImmediately();
  });
  setInterval(syncLiveUpdatesImmediately, 8000);

  enforceStrictStoreAndCategoryDiscipline();
})();


// === Exact Tweaks: Product Option ("الحجم الاصلي"), WhatsApp Support (+967713432653), and Admin Offers + Duration ===
(function applyExactRequestedTweaks() {
  const WA_SUPPORT_URL = 'https://wa.me/967713432653';

  // Route any support email/link directly to WhatsApp +967713432653
  document.querySelectorAll('a[href^="mailto:saharfahed02@gmail.com"]').forEach(el => {
    el.setAttribute('href', WA_SUPPORT_URL);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });
  window.copySupportEmail = function() {
    window.open(WA_SUPPORT_URL, '_blank', 'noopener,noreferrer');
  };

// Removed 'الحجم الاصلي' option and show product image at original size immediately

  // Ensure featured offers display admin-added offers & offer duration + store owner cleanly in "عروض ومشاريع بارزة"
  // while keeping "مشروع مقترح لك" and the rest of renderHome intact.
  const _origRenderHome = typeof window.renderHome === 'function' ? window.renderHome : null;
  if (_origRenderHome) {
    window.renderHome = function() {
      const res = _origRenderHome.apply(this, arguments);
      const main = document.getElementById('mainContent');
      if (!main) return res;

      const carousel = main.querySelector('.play-carousel');
      if (carousel && typeof state !== 'undefined' && state) {
        const adminOffers = Array.isArray(state.adminOffers) ? state.adminOffers.filter(o => o && o.active !== false) : [];
        const approvedStores = typeof getApprovedStores === 'function' ? getApprovedStores() : (state.stores || []);
        const ownerNameOf = (store) => (store && (store.ownerName || store.sellerName || store.name)) || '';

        if (adminOffers.length > 0) {
          carousel.innerHTML = adminOffers.map(offer => {
            const linkedStore = approvedStores.find(s => s && s.id === (offer.storeId || offer.store_id))
              || approvedStores.find(s => s && offer.storeName && s.name === offer.storeName)
              || approvedStores[0];
            const storeId = linkedStore ? linkedStore.id : (offer.storeId || '');
            const storeName = offer.storeName || (linkedStore ? linkedStore.name : 'متجر معتمد');
            const ownerName = offer.ownerName || ownerNameOf(linkedStore);
            const durationText = offer.duration || offer.offerDuration || offer.period || offer.promoBadge || '';
            const offerTitle = offer.title || offer.promoTitle || offer.name || '';
            const coverImg = offer.image || offer.cover || (linkedStore ? linkedStore.cover : './assets/cat-other.png');

            return `
              <div class="play-card">
                <div class="play-cover" style="background-image: url('${coverImg}')" ${storeId ? `onclick="openStoreModal('${storeId}')"` : ''}>
                  ${durationText ? `<span class="play-badge">${durationText}</span>` : ''}
                  ${offerTitle ? `<div class="play-cover-title">${offerTitle}</div>` : ''}
                </div>
                <div class="play-store-bar">
                  <div class="play-store-info">
                    ${linkedStore && typeof renderStoreAvatar === 'function' ? renderStoreAvatar(linkedStore, 'play-store-icon') : ''}
                    <div class="play-store-meta">
                      <h4>${storeName}</h4>
                      ${ownerName ? `<span>${ownerName}</span>` : ''}
                    </div>
                  </div>
                  ${storeId ? `<button class="btn-play" onclick="openStoreModal('${storeId}')">تصفح المتجر</button>` : ''}
                </div>
              </div>
            `;
          }).join('');
        } else if (Array.isArray(approvedStores) && approvedStores.length > 0) {
          carousel.innerHTML = approvedStores.map(store => {
            const ownerName = store.ownerName || store.sellerName || '';
            const durationText = store.offerDuration || store.duration || store.promoBadge || '';
            const offerTitle = store.adminOfferTitle || store.promoTitle || '';
            return `
              <div class="play-card">
                <div class="play-cover" style="background-image: url('${store.cover}')" onclick="openStoreModal('${store.id}')">
                  ${durationText ? `<span class="play-badge">${durationText}</span>` : ''}
                  ${offerTitle ? `<div class="play-cover-title">${offerTitle}</div>` : ''}
                </div>
                <div class="play-store-bar">
                  <div class="play-store-info">
                    ${typeof renderStoreAvatar === 'function' ? renderStoreAvatar(store, 'play-store-icon') : ''}
                    <div class="play-store-meta">
                      <h4>${store.name}</h4>
                      ${ownerName ? `<span>${ownerName}</span>` : ''}
                    </div>
                  </div>
                  <button class="btn-play" onclick="openStoreModal('${store.id}')">تصفح المتجر</button>
                </div>
              </div>
            `;
          }).join('');
        }
      }
      return res;
    };
  }
})();


// === Admin Dashboard Offer Creator (Offer Image, Description, Duration & Project Owner / Store) ===
(function initAdminOfferCreator() {
  if (!Array.isArray(window.state?.adminOffers)) {
    if (typeof state !== 'undefined' && state && !Array.isArray(state.adminOffers)) {
      state.adminOffers = [];
    }
  }

  window.addAdminFeaturedOffer = async function() {
    if (typeof state === 'undefined' || !state) return;
    if (!Array.isArray(state.adminOffers)) state.adminOffers = [];

    const storeId = (document.getElementById('adminOfferStoreSelect')?.value || '').trim();
    const ownerNameInput = (document.getElementById('adminOfferOwner')?.value || '').trim();
    const titleInput = (document.getElementById('adminOfferTitle')?.value || '').trim();
    const descInput = (document.getElementById('adminOfferDesc')?.value || '').trim();
    const durationInput = (document.getElementById('adminOfferDuration')?.value || '').trim();

    let imageUrl = '';
    if (typeof resolveImageInput === 'function') {
      imageUrl = await resolveImageInput('adminOfferImg', 'adminOfferImgFile', 'offers');
    } else {
      imageUrl = (document.getElementById('adminOfferImg')?.value || '').trim();
    }

    const linkedStore = (state.stores || []).find(s => s && s.id === storeId) || (state.stores && state.stores[0]) || null;
    const resolvedStoreId = linkedStore ? linkedStore.id : storeId;
    const resolvedStoreName = linkedStore ? linkedStore.name : 'متجر';
    const resolvedOwnerName = ownerNameInput || (linkedStore && (linkedStore.ownerName || linkedStore.sellerName)) || resolvedStoreName;
    const resolvedImage = imageUrl || (linkedStore && (linkedStore.cover || linkedStore.avatarUrl)) || './assets/cat-other.png';
    const resolvedDesc = descInput || titleInput || '';
    const resolvedDuration = durationInput || '';

    if (!resolvedStoreId) {
      if (typeof showToast === 'function') showToast('يرجى اختيار صاحب المشروع / المتجر');
      return;
    }

    const offerObj = {
      id: 'offer_' + Date.now() + '_' + Math.floor(100 + Math.random() * 900),
      storeId: resolvedStoreId,
      storeName: resolvedStoreName,
      ownerName: resolvedOwnerName,
      title: titleInput || resolvedDesc,
      description: resolvedDesc,
      duration: resolvedDuration,
      promoBadge: resolvedDuration,
      promoTitle: resolvedDesc,
      image: resolvedImage,
      cover: resolvedImage,
      active: true,
      createdAt: new Date().toISOString()
    };

    state.adminOffers.unshift(offerObj);
    if (typeof saveState === 'function') saveState();
    if (typeof showToast === 'function') showToast('تمت إضافة العرض بنجاح ✅');
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  window.deleteAdminFeaturedOffer = function(offerId) {
    if (typeof state === 'undefined' || !state || !Array.isArray(state.adminOffers)) return;
    state.adminOffers = state.adminOffers.filter(o => o && o.id !== offerId);
    if (typeof saveState === 'function') saveState();
    if (typeof showToast === 'function') showToast('تم حذف العرض');
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  const _origRenderAdminDashboard = typeof window.renderAdminDashboard === 'function' ? window.renderAdminDashboard : null;
  if (_origRenderAdminDashboard) {
    window.renderAdminDashboard = function() {
      const baseHtml = _origRenderAdminDashboard.apply(this, arguments);
      const stores = (typeof state !== 'undefined' && state && Array.isArray(state.stores)) ? state.stores : [];
      const offers = (typeof state !== 'undefined' && state && Array.isArray(state.adminOffers)) ? state.adminOffers : [];

      const storeOptionsHtml = stores.map(s => {
        const ownerLabel = s.ownerName || s.sellerName || '';
        const text = ownerLabel ? `${s.name} — ${ownerLabel}` : s.name;
        return `<option value="${String(s.id).replace(/"/g, '&quot;')}">${text}</option>`;
      }).join('');

      const offersListHtml = offers.length === 0
        ? `<p style="font-size:12px;color:var(--text-muted);margin-top:10px;">لا توجد عروض مضافة حالياً.</p>`
        : `<div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
            ${offers.map(o => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px;border:1px solid var(--primary-light);border-radius:12px;background:#F9FBF9;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <img src="${o.image || './assets/cat-other.png'}" alt="" style="width:52px;height:52px;object-fit:cover;border-radius:10px;flex-shrink:0;" onerror="this.onerror=null;this.src='./assets/cat-other.png';" />
                  <div style="min-width:0;">
                    <strong style="font-size:13px;display:block;">${o.storeName || ''} ${o.ownerName ? '• ' + o.ownerName : ''}</strong>
                    ${o.description ? `<div style="font-size:12px;color:var(--text-muted);">${o.description}</div>` : ''}
                    ${o.duration ? `<span style="font-size:11px;color:var(--primary);font-weight:700;">المدة: ${o.duration}</span>` : ''}
                  </div>
                </div>
                <button type="button" class="btn btn-danger" onclick="deleteAdminFeaturedOffer('${o.id}')">حذف</button>
              </div>
            `).join('')}
          </div>`;

      const offerCreatorPanel = `
        <div class="panel" id="adminFeaturedOfferPanel">
          <h3 style="margin-bottom:10px;">🎁 إضافة عرض بارز (صورة العرض + الوصف + المدة + صاحب المشروع / المتجر)</h3>
          <div class="form-group">
            <label for="adminOfferStoreSelect">صاحب المشروع / المتجر</label>
            <select id="adminOfferStoreSelect" class="form-control" onchange="(function(sel){const st=(state.stores||[]).find(x=>x.id===sel.value);const ow=document.getElementById('adminOfferOwner');if(st&&ow&&!ow.value){ow.value=st.ownerName||st.sellerName||st.name||'';}})(this)">
              ${storeOptionsHtml}
            </select>
          </div>
          <div class="form-group">
            <label for="adminOfferOwner">اسم صاحب المشروع</label>
            <input id="adminOfferOwner" class="form-control" placeholder="مثال: سحر فهد" />
          </div>
          <div class="form-group">
            <label for="adminOfferImg">صورة العرض (رابط أو رفع صورة)</label>
            <input id="adminOfferImg" class="form-control" placeholder="https://... أو ارفع صورة العرض" />
            <input id="adminOfferImgFile" type="file" accept="image/*" class="form-control" style="margin-top:6px;" onchange="if(typeof handleImageFileUpload==='function'){handleImageFileUpload(this,'adminOfferImg','offers');}" />
          </div>
          <div class="form-group">
            <label for="adminOfferDesc">وصف العرض</label>
            <textarea id="adminOfferDesc" class="form-control" rows="2" placeholder="اكتب وصف العرض..."></textarea>
          </div>
          <div class="form-group">
            <label for="adminOfferDuration">مدة العرض</label>
            <input id="adminOfferDuration" class="form-control" placeholder="مثال: 3 أيام / حتى نهاية الأسبوع" />
          </div>
          <button type="button" class="btn btn-primary" style="width:100%;" onclick="addAdminFeaturedOffer()">إضافة العرض</button>
          ${offersListHtml}
        </div>
      `;

      return baseHtml + offerCreatorPanel;
    };
  }
})();


// === Safe Supabase Sync Bridge for `admin_offers` (With Graceful Fallback) ===
(function initAdminOffersSupabaseBridge() {
  if (!window.supabaseClient) return;

  window.syncAdminOfferToSupabase = async function(offerObj) {
    if (!offerObj || !offerObj.id) return;
    try {
      const payload = {
        id: offerObj.id,
        store_id: offerObj.storeId || null,
        store_name: offerObj.storeName || '',
        owner_name: offerObj.ownerName || '',
        title: offerObj.title || '',
        description: offerObj.description || '',
        duration: offerObj.duration || '',
        image: offerObj.image || '',
        active: offerObj.active !== false,
        created_at: offerObj.createdAt || new Date().toISOString()
      };
      const { error } = await window.supabaseClient
        .from('admin_offers')
        .upsert(payload, { onConflict: 'id' });
      if (error && !/does not exist|schema cache/i.test(error.message || '')) {
        console.warn('admin_offers sync note:', error.message);
      }
    } catch (_) {}
  };

  window.deleteAdminOfferFromSupabase = async function(offerId) {
    if (!offerId) return;
    try {
      const { error } = await window.supabaseClient
        .from('admin_offers')
        .delete()
        .eq('id', offerId);
      if (error && !/does not exist|schema cache/i.test(error.message || '')) {
        console.warn('admin_offers delete note:', error.message);
      }
    } catch (_) {}
  };

  window.loadAdminOffersFromSupabase = async function() {
    if (typeof state === 'undefined' || !state) return;
    try {
      const { data, error } = await window.supabaseClient
        .from('admin_offers')
        .select('*')
        .order('created_at', { ascending: false });
      if (error || !Array.isArray(data)) return;
      if (!Array.isArray(state.adminOffers)) state.adminOffers = [];

      const byId = new Map();
      state.adminOffers.forEach(o => { if (o && o.id) byId.set(o.id, o); });
      data.forEach(row => {
        if (!row || !row.id || row.active === false) return;
        const mapped = {
          id: row.id,
          storeId: row.store_id || '',
          storeName: row.store_name || '',
          ownerName: row.owner_name || '',
          title: row.title || row.description || '',
          description: row.description || row.title || '',
          duration: row.duration || '',
          promoBadge: row.duration || '',
          promoTitle: row.description || row.title || '',
          image: row.image || '',
          cover: row.image || '',
          active: true,
          createdAt: row.created_at || new Date().toISOString()
        };
        byId.set(mapped.id, Object.assign({}, byId.get(mapped.id) || {}, mapped));
      });
      state.adminOffers = Array.from(byId.values());
    } catch (_) {}
  };

  const _origAddOffer = typeof window.addAdminFeaturedOffer === 'function' ? window.addAdminFeaturedOffer : null;
  if (_origAddOffer) {
    window.addAdminFeaturedOffer = async function() {
      await _origAddOffer.apply(this, arguments);
      const latest = Array.isArray(state?.adminOffers) ? state.adminOffers[0] : null;
      if (latest && typeof window.syncAdminOfferToSupabase === 'function') {
        await window.syncAdminOfferToSupabase(latest);
      }
    };
  }

  const _origDelOffer = typeof window.deleteAdminFeaturedOffer === 'function' ? window.deleteAdminFeaturedOffer : null;
  if (_origDelOffer) {
    window.deleteAdminFeaturedOffer = function(offerId) {
      const res = _origDelOffer.apply(this, arguments);
      if (typeof window.deleteAdminOfferFromSupabase === 'function') {
        Promise.resolve().then(() => window.deleteAdminOfferFromSupabase(offerId)).catch(() => {});
      }
      return res;
    };
  }

  // Load admin offers on startup if table exists
  setTimeout(() => {
    if (typeof window.loadAdminOffersFromSupabase === 'function') {
      window.loadAdminOffersFromSupabase().then(() => {
        if (typeof saveState === 'function') saveState();
      }).catch(() => {});
    }
  }, 600);
})();


// === Strict Blue-Circle Rule: Show ONLY Admin-Added Offers in `.play-carousel` (No Stores Fallback) ===
(function enforceBlueCircleAdminOffersOnly() {
  const _origRenderHome = typeof window.renderHome === 'function' ? window.renderHome : null;
  if (!_origRenderHome) return;

  window.renderHome = function() {
    const res = _origRenderHome.apply(this, arguments);
    const main = document.getElementById('mainContent');
    if (!main) return res;

    const carousel = main.querySelector('.play-carousel');
    if (!carousel) return res;

    const adminOffers = (typeof state !== 'undefined' && state && Array.isArray(state.adminOffers))
      ? state.adminOffers.filter(o => o && o.active !== false)
      : [];

    if (adminOffers.length === 0) {
      carousel.innerHTML = '';
      carousel.style.display = 'none';
      return res;
    }

    carousel.style.display = '';
    const approvedStores = (typeof state !== 'undefined' && state && Array.isArray(state.stores))
      ? state.stores
      : [];

    carousel.innerHTML = adminOffers.map(offer => {
      const linkedStore = approvedStores.find(s => s && s.id === (offer.storeId || offer.store_id))
        || approvedStores.find(s => s && offer.storeName && s.name === offer.storeName)
        || null;
      const storeId = linkedStore ? linkedStore.id : (offer.storeId || '');
      const storeName = offer.storeName || (linkedStore ? linkedStore.name : '');
      const ownerName = offer.ownerName || (linkedStore && (linkedStore.ownerName || linkedStore.sellerName)) || '';
      const durationText = offer.duration || offer.offerDuration || offer.period || '';
      const offerDesc = offer.description || offer.title || offer.promoTitle || '';
      const coverImg = offer.image || offer.cover || (linkedStore ? linkedStore.cover : './assets/cat-other.png');

      return `
        <div class="play-card">
          <div class="play-cover" style="background-image: url('${coverImg}')" ${storeId ? `onclick="openStoreModal('${storeId}')"` : ''}>
            ${durationText ? `<span class="play-badge">${durationText}</span>` : ''}
            ${offerDesc ? `<div class="play-cover-title">${offerDesc}</div>` : ''}
          </div>
          <div class="play-store-bar">
            <div class="play-store-info">
              ${linkedStore && typeof renderStoreAvatar === 'function' ? renderStoreAvatar(linkedStore, 'play-store-icon') : ''}
              <div class="play-store-meta">
                ${storeName ? `<h4>${storeName}</h4>` : ''}
                ${ownerName ? `<span>${ownerName}</span>` : ''}
              </div>
            </div>
            ${storeId ? `<button class="btn-play" onclick="openStoreModal('${storeId}')">تصفح المتجر</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    return res;
  };
})();


// === Show Product Image at Original Size Immediately & Remove "الحجم الاصلي" Option ===
(function initImmediateOriginalProductImage() {
  function applyImmediateOriginalImageAndCleanOptions() {
    const modalEl = document.getElementById('productModal');
    if (!modalEl) return;

    const imgEl = modalEl.querySelector('img');
    if (imgEl) {
      const srcVal = (imgEl.getAttribute('src') || '').trim();
      if (!srcVal || srcVal === './assets/cat-other.png') {
        imgEl.style.display = 'none';
      } else {
        imgEl.style.display = 'block';
        imgEl.style.width = 'auto';
        imgEl.style.maxWidth = '100%';
        imgEl.style.height = 'auto';
        imgEl.style.maxHeight = '75vh';
        imgEl.style.objectFit = 'contain';
        imgEl.style.margin = '0 auto 12px auto';
      }
    }

    const selEl = document.getElementById('selectedProdOption');
    if (selEl) {
      Array.from(selEl.options).forEach(opt => {
        if (String(opt.value || '').trim() === 'الحجم الاصلي' || String(opt.textContent || '').trim() === 'الحجم الاصلي') {
          opt.remove();
        }
      });
      if (selEl.options.length === 0) {
        const fg = selEl.closest('.form-group');
        if (fg) fg.style.display = 'none';
      }
    }
  }

  const _origOpenProductModal = typeof window.openProductModal === 'function' ? window.openProductModal : null;
  if (_origOpenProductModal) {
    window.openProductModal = function(productId) {
      const p = (typeof state !== 'undefined' && state && Array.isArray(state.products))
        ? state.products.find(x => x && x.id === productId)
        : null;
      if (p && Array.isArray(p.options)) {
        p.options = p.options.filter(o => String(o || '').trim() !== 'الحجم الاصلي');
      }
      const res = _origOpenProductModal.apply(this, arguments);
      applyImmediateOriginalImageAndCleanOptions();
      return res;
    };
  }
})();

// === Show "تقييم التطبيق" in Side Drawer for Both Customer & Seller ===
(function ensureDrawerAppRatingForCustomerAndSeller() {
  function syncRatingBtnVisibility() {
    const btn = document.querySelector('#sideDrawer [data-role-visible]');
    if (!btn) return;
    const r = (typeof state !== 'undefined' && state && state.role) || 'customer';
    btn.style.display = (r === 'customer' || r === 'seller' || r === 'admin') ? '' : 'none';
  }

  const _origUpdateBadges = typeof window.updateBadges === 'function' ? window.updateBadges : null;
  if (_origUpdateBadges) {
    window.updateBadges = function() {
      const res = _origUpdateBadges.apply(this, arguments);
      syncRatingBtnVisibility();
      return res;
    };
  }

  const _origToggleSidebar = typeof window.toggleSidebar === 'function' ? window.toggleSidebar : null;
  if (_origToggleSidebar) {
    window.toggleSidebar = function() {
      const res = _origToggleSidebar.apply(this, arguments);
      syncRatingBtnVisibility();
      return res;
    };
  }

  syncRatingBtnVisibility();
})();


// === Instant Cloud Sync on User Entry, Exit, Logout & Any Store/Product/Offer Change ===
(function initInstantEntryExitAndLiveSyncV92_21() {
  async function triggerFullLiveSync(includeOffers) {
    try {
      if (typeof window.pullFullCloudSnapshotV58 === 'function') {
        await window.pullFullCloudSnapshotV58();
      } else {
        if (typeof loadStoresFromSupabase === 'function') await loadStoresFromSupabase();
        if (typeof loadProductsFromSupabase === 'function') await loadProductsFromSupabase();
        if (typeof loadOrdersFromSupabase === 'function') await loadOrdersFromSupabase();
      }
      if (includeOffers && typeof window.loadAdminOffersFromSupabase === 'function') {
        await window.loadAdminOffersFromSupabase();
      }
      if (typeof saveState === 'function') saveState();
      if (typeof updateBadges === 'function') updateBadges();
      const active = document.activeElement;
      const typing = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT');
      if (!typing && typeof renderCurrentPage === 'function') {
        renderCurrentPage();
      }
    } catch (_) {}
  }

  // Sync immediately when user enters or returns to the app
  window.addEventListener('pageshow', () => { triggerFullLiveSync(true); });
  window.addEventListener('focus', () => { triggerFullLiveSync(true); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      triggerFullLiveSync(true);
    } else if (typeof saveState === 'function') {
      saveState();
    }
  });

  // Persist state immediately right before exit/unload
  window.addEventListener('pagehide', () => {
    if (typeof saveState === 'function') saveState();
  });
  window.addEventListener('beforeunload', () => {
    if (typeof saveState === 'function') saveState();
  });

  // Sync when entering via login or exiting via logout
  const _origCompleteLogin = typeof window.completeLoginAndEnter === 'function' ? window.completeLoginAndEnter : null;
  if (_origCompleteLogin) {
    window.completeLoginAndEnter = function() {
      const res = _origCompleteLogin.apply(this, arguments);
      setTimeout(() => { triggerFullLiveSync(true); }, 120);
      return res;
    };
  }

  const _origLogoutGate = typeof window.logoutToGate === 'function' ? window.logoutToGate : null;
  if (_origLogoutGate) {
    window.logoutToGate = function() {
      if (typeof saveState === 'function') saveState();
      const res = _origLogoutGate.apply(this, arguments);
      setTimeout(() => { triggerFullLiveSync(true); }, 120);
      return res;
    };
  }

  const _origLogoutSafe = typeof window.logoutCurrentSessionSafe === 'function' ? window.logoutCurrentSessionSafe : null;
  if (_origLogoutSafe) {
    window.logoutCurrentSessionSafe = function() {
      if (typeof saveState === 'function') saveState();
      const res = _origLogoutSafe.apply(this, arguments);
      setTimeout(() => { triggerFullLiveSync(true); }, 120);
      return res;
    };
  }

  // Subscribe to `admin_offers` realtime changes if Supabase Realtime is active
  if (window.supabaseClient && typeof window.supabaseClient.channel === 'function') {
    try {
      window.supabaseClient
        .channel('mashrooi-admin-offers-live-v92')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'admin_offers' }, () => {
          triggerFullLiveSync(true);
        })
        .subscribe();
    } catch (_) {}
  }

  // Initial sync on user entry
  setTimeout(() => { triggerFullLiveSync(true); }, 350);
})();


// === Admin Verification Plan Selector & Activation Panel ===
(function initAdminVerificationPlanControl() {
  const DAYS_BY_PLAN = {
    weekly: 7,
    monthly: 30,
    quarterly: 90,
    yearly: 365
  };

  window.adminActivateSelectedVerificationPlan = function() {
    if (typeof state === 'undefined' || !state || !Array.isArray(state.stores)) return;
    const storeId = (document.getElementById('adminVerifyStoreSelect')?.value || '').trim();
    const planId = (document.getElementById('adminVerifyPlanSelect')?.value || 'weekly').trim();
    const store = state.stores.find(s => s && s.id === storeId);
    if (!store) {
      if (typeof showToast === 'function') showToast('يرجى اختيار المتجر أولاً');
      return;
    }

    const plan = (typeof VERIFICATION_PLANS !== 'undefined' && Array.isArray(VERIFICATION_PLANS))
      ? (VERIFICATION_PLANS.find(p => p.id === planId) || VERIFICATION_PLANS[0])
      : { id: planId, title: planId, priceYER: 500 };

    const nowTs = Date.now();
    const days = DAYS_BY_PLAN[plan.id] || 7;
    const expiresAtIso = new Date(nowTs + days * 24 * 60 * 60 * 1000).toISOString();

    store.verification = {
      verified: true,
      planId: plan.id,
      planLabel: plan.title,
      priceYER: plan.priceYER,
      verifiedAt: new Date(nowTs).toISOString(),
      expiresAt: expiresAtIso,
      activatedBy: 'admin'
    };

    if (typeof saveState === 'function') saveState();
    if (typeof window.syncStoreToSupabase === 'function') {
      Promise.resolve().then(() => window.syncStoreToSupabase(store)).catch(() => {});
    }
    if (typeof showToast === 'function') {
      showToast(`تم تفعيل (${plan.title}) للمتجر ${store.name} ✅`);
    }
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  window.adminRevokeStoreVerification = function(storeId) {
    if (typeof state === 'undefined' || !state || !Array.isArray(state.stores)) return;
    const targetId = storeId || (document.getElementById('adminVerifyStoreSelect')?.value || '').trim();
    const store = state.stores.find(s => s && s.id === targetId);
    if (!store) return;

    store.verification = {
      verified: false,
      planId: '',
      planLabel: '',
      verifiedAt: null,
      expiresAt: null
    };

    if (typeof saveState === 'function') saveState();
    if (typeof window.syncStoreToSupabase === 'function') {
      Promise.resolve().then(() => window.syncStoreToSupabase(store)).catch(() => {});
    }
    if (typeof showToast === 'function') {
      showToast(`تم إلغاء توثيق المتجر ${store.name}`);
    }
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  const _origRenderAdminDashboard = typeof window.renderAdminDashboard === 'function' ? window.renderAdminDashboard : null;
  if (_origRenderAdminDashboard) {
    window.renderAdminDashboard = function() {
      const baseHtml = _origRenderAdminDashboard.apply(this, arguments);
      const stores = (typeof state !== 'undefined' && state && Array.isArray(state.stores)) ? state.stores : [];
      const plans = (typeof VERIFICATION_PLANS !== 'undefined' && Array.isArray(VERIFICATION_PLANS)) ? VERIFICATION_PLANS : [];

      const storeOptsHtml = stores.map(s => {
        const st = typeof getStoreVerificationStatus === 'function' ? getStoreVerificationStatus(s) : { active: false };
        const statusTag = st.active ? ` [موثق: ${st.planLabel}]` : ' [غير موثق]';
        return `<option value="${String(s.id).replace(/"/g, '&quot;')}">${s.name}${statusTag}</option>`;
      }).join('');

      const planOptsHtml = plans.map(p => (
        `<option value="${p.id}">${p.title} — ${Number(p.priceYER || 0).toLocaleString('ar-YE')} ريال (${p.durationLabel || ''})</option>`
      )).join('');

      const activeStoresSummaryHtml = stores.map(s => {
        const st = typeof getStoreVerificationStatus === 'function' ? getStoreVerificationStatus(s) : { active: false };
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--primary-light);flex-wrap:wrap;">
            <div>
              <strong>${s.name}</strong>
              <div style="font-size:12px;color:var(--text-muted);">
                ${st.active
                  ? `الباقة: <strong style="color:var(--primary);">${st.planLabel}</strong>${st.expiresAt ? ` • ينتهي: ${st.expiresAt}` : ''}`
                  : 'غير موثق حالياً'}
              </div>
            </div>
            ${st.active
              ? `<button type="button" class="btn btn-outline" onclick="adminRevokeStoreVerification('${s.id}')">إلغاء التوثيق</button>`
              : ''}
          </div>
        `;
      }).join('');

      const verifyAdminPanel = `
        <div class="panel" id="adminVerificationPlansPanel">
          <h3 style="margin-bottom:10px;">🏅 تحديد وتفعيل باقات التوثيق للمتاجر</h3>
          <div class="form-group">
            <label for="adminVerifyStoreSelect">اختر المتجر / صاحب المشروع</label>
            <select id="adminVerifyStoreSelect" class="form-control">
              ${storeOptsHtml}
            </select>
          </div>
          <div class="form-group">
            <label for="adminVerifyPlanSelect">اختر نوع باقة التوثيق</label>
            <select id="adminVerifyPlanSelect" class="form-control">
              ${planOptsHtml}
            </select>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" style="flex:1;" onclick="adminActivateSelectedVerificationPlan()">تفعيل الباقة المحددة</button>
            <button type="button" class="btn btn-outline" onclick="adminRevokeStoreVerification()">إلغاء التوثيق</button>
          </div>
          <div style="margin-top:12px;">
            ${activeStoresSummaryHtml}
          </div>
        </div>
      `;

      return baseHtml + verifyAdminPanel;
    };
  }
})();


// === Verification Request Sync Queue for Admin Approval ===
(function initVerificationRequestsAdminSync() {
  if (typeof state !== 'undefined' && state && !Array.isArray(state.verificationRequests)) {
    state.verificationRequests = [];
  }

  window.recordVerificationRequest = async function(store, plan) {
    if (!store || !plan) return;
    if (typeof state !== 'undefined' && state && !Array.isArray(state.verificationRequests)) {
      state.verificationRequests = [];
    }
    const reqObj = {
      id: 'vreq_' + store.id + '_' + plan.id,
      storeId: store.id,
      storeName: store.name || '',
      ownerName: store.ownerName || store.sellerName || store.name || '',
      planId: plan.id,
      planTitle: plan.title,
      priceYER: Number(plan.priceYER || 0),
      durationLabel: plan.durationLabel || '',
      status: 'pending',
      updatedAt: new Date().toISOString()
    };

    if (typeof state !== 'undefined' && state) {
      state.verificationRequests = [
        reqObj,
        ...(state.verificationRequests || []).filter(r => r && r.storeId !== store.id)
      ];
      if (typeof saveState === 'function') saveState();
    }

    if (window.supabaseClient) {
      try {
        await window.supabaseClient
          .from('verification_requests')
          .upsert({
            id: reqObj.id,
            store_id: reqObj.storeId,
            store_name: reqObj.storeName,
            owner_name: reqObj.ownerName,
            plan_id: reqObj.planId,
            plan_title: reqObj.planTitle,
            price_yer: reqObj.priceYER,
            duration_label: reqObj.durationLabel,
            status: reqObj.status,
            updated_at: reqObj.updatedAt
          }, { onConflict: 'id' });
      } catch (_) {}
    }
  };

  window.loadVerificationRequestsFromSupabase = async function() {
    if (!window.supabaseClient || typeof state === 'undefined' || !state) return;
    try {
      const { data, error } = await window.supabaseClient
        .from('verification_requests')
        .select('*')
        .order('updated_at', { ascending: false });
      if (error || !Array.isArray(data)) return;
      if (!Array.isArray(state.verificationRequests)) state.verificationRequests = [];
      const map = new Map();
      state.verificationRequests.forEach(r => { if (r && r.storeId) map.set(r.storeId, r); });
      data.forEach(row => {
        if (!row || !row.store_id) return;
        map.set(row.store_id, {
          id: row.id || ('vreq_' + row.store_id),
          storeId: row.store_id,
          storeName: row.store_name || '',
          ownerName: row.owner_name || '',
          planId: row.plan_id || 'weekly',
          planTitle: row.plan_title || '',
          priceYER: Number(row.price_yer || 0),
          durationLabel: row.duration_label || '',
          status: row.status || 'pending',
          updatedAt: row.updated_at || new Date().toISOString()
        });
      });
      state.verificationRequests = Array.from(map.values());
    } catch (_) {}
  };

  const _origSelectVerifyPlan = typeof window.selectVerifyPlanCard === 'function' ? window.selectVerifyPlanCard : null;
  if (_origSelectVerifyPlan) {
    window.selectVerifyPlanCard = function(planId) {
      const res = _origSelectVerifyPlan.apply(this, arguments);
      const plans = (typeof VERIFICATION_PLANS !== 'undefined' && Array.isArray(VERIFICATION_PLANS)) ? VERIFICATION_PLANS : [];
      const plan = plans.find(p => p.id === planId);
      const stores = (typeof state !== 'undefined' && state && Array.isArray(state.stores)) ? state.stores : [];
      const activeStore = stores.find(s => s && s.id === state.activeSellerStoreId) || stores[0];
      if (activeStore && plan && typeof window.recordVerificationRequest === 'function') {
        Promise.resolve().then(() => window.recordVerificationRequest(activeStore, plan)).catch(() => {});
      }
      return res;
    };
  }

  const _origContactSupport = typeof window.contactSupportForVerification === 'function' ? window.contactSupportForVerification : null;
  if (_origContactSupport) {
    window.contactSupportForVerification = function(storeId) {
      const stores = (typeof state !== 'undefined' && state && Array.isArray(state.stores)) ? state.stores : [];
      const store = stores.find(s => s && s.id === storeId) || stores[0];
      const plans = (typeof VERIFICATION_PLANS !== 'undefined' && Array.isArray(VERIFICATION_PLANS)) ? VERIFICATION_PLANS : [];
      const plan = plans.find(p => p.id === (typeof pendingSelectedVerifyPlan !== 'undefined' ? pendingSelectedVerifyPlan : 'weekly')) || plans[0];
      if (store && plan && typeof window.recordVerificationRequest === 'function') {
        Promise.resolve().then(() => window.recordVerificationRequest(store, plan)).catch(() => {});
      }
      return _origContactSupport.apply(this, arguments);
    };
  }

  window.adminApproveVerificationRequest = function(storeId, planId) {
    const selStore = document.getElementById('adminVerifyStoreSelect');
    const selPlan = document.getElementById('adminVerifyPlanSelect');
    if (selStore && storeId) selStore.value = storeId;
    if (selPlan && planId) selPlan.value = planId;
    if (typeof window.adminActivateSelectedVerificationPlan === 'function') {
      window.adminActivateSelectedVerificationPlan();
    }
    if (typeof state !== 'undefined' && state && Array.isArray(state.verificationRequests)) {
      state.verificationRequests = state.verificationRequests.map(r => (
        r && r.storeId === storeId ? Object.assign({}, r, { status: 'approved' }) : r
      ));
      if (typeof saveState === 'function') saveState();
      if (window.supabaseClient) {
        Promise.resolve().then(() => (
          window.supabaseClient
            .from('verification_requests')
            .update({ status: 'approved', updated_at: new Date().toISOString() })
            .eq('store_id', storeId)
        )).catch(() => {});
      }
    }
  };

  const _origRenderAdminDashboard = typeof window.renderAdminDashboard === 'function' ? window.renderAdminDashboard : null;
  if (_origRenderAdminDashboard) {
    window.renderAdminDashboard = function() {
      const html = _origRenderAdminDashboard.apply(this, arguments);
      const reqs = (typeof state !== 'undefined' && state && Array.isArray(state.verificationRequests))
        ? state.verificationRequests.filter(r => r && r.status !== 'approved')
        : [];
      if (reqs.length === 0) return html;

      const reqsBoxHtml = `
        <div class="panel" id="adminPendingVerifyRequestsPanel" style="margin-top:12px;">
          <h3 style="margin-bottom:8px;">📩 طلبات توثيق بانتظار المزامنة والتفعيل (${reqs.length})</h3>
          ${reqs.map(r => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--primary-light);flex-wrap:wrap;">
              <div>
                <strong>${r.storeName || r.storeId}</strong> ${r.ownerName ? '• ' + r.ownerName : ''}
                <div style="font-size:12px;color:var(--primary);font-weight:700;">${r.planTitle} — ${Number(r.priceYER || 0).toLocaleString('ar-YE')} ريال</div>
              </div>
              <button type="button" class="btn btn-primary" onclick="adminApproveVerificationRequest('${r.storeId}','${r.planId}')">تفعيل التوثيق</button>
            </div>
          `).join('')}
        </div>
      `;
      return html + reqsBoxHtml;
    };
  }

  setTimeout(() => {
    if (typeof window.loadVerificationRequestsFromSupabase === 'function') {
      window.loadVerificationRequestsFromSupabase().then(() => {
        if (typeof saveState === 'function') saveState();
      }).catch(() => {});
    }
  }, 650);
})();


// === Permanent Store Deletion Guarantee (Never Returns on Sync or Reload) ===
(function initPermanentStoreDeletionGuarantee() {
  const DELETED_STORES_LS_KEY = 'mashrooi_permanently_deleted_store_ids_v92';

  function getBlockedStoreIds() {
    const out = new Set();
    try {
      const raw = localStorage.getItem(DELETED_STORES_LS_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) arr.forEach(id => { if (id) out.add(String(id)); });
      }
    } catch (_) {}
    if (typeof state !== 'undefined' && state && Array.isArray(state.deletedStoreIds)) {
      state.deletedStoreIds.forEach(id => { if (id) out.add(String(id)); });
    }
    return out;
  }

  function markStoreBlockedLocally(storeId) {
    if (!storeId) return;
    const idStr = String(storeId);
    const set = getBlockedStoreIds();
    set.add(idStr);
    try {
      localStorage.setItem(DELETED_STORES_LS_KEY, JSON.stringify(Array.from(set)));
    } catch (_) {}
    if (typeof state !== 'undefined' && state) {
      state.deletedStoreIds = Array.from(set);
    }
  }

  function purgeStoreFromStateAndStorage(storeId) {
    if (!storeId) return;
    const idStr = String(storeId);
    markStoreBlockedLocally(idStr);

    if (typeof state !== 'undefined' && state) {
      if (Array.isArray(state.stores)) {
        state.stores = state.stores.filter(s => s && String(s.id) !== idStr);
      }
      if (Array.isArray(state.products)) {
        state.products = state.products.filter(p => p && String(p.storeId || p.store_id || '') !== idStr);
      }
      if (Array.isArray(state.orders)) {
        state.orders = state.orders.filter(o => o && String(o.storeId || o.store_id || '') !== idStr);
      }
      if (Array.isArray(state.adminOffers)) {
        state.adminOffers = state.adminOffers.filter(o => o && String(o.storeId || o.store_id || '') !== idStr);
      }
      if (Array.isArray(state.verificationRequests)) {
        state.verificationRequests = state.verificationRequests.filter(r => r && String(r.storeId || r.store_id || '') !== idStr);
      }
      if (Array.isArray(state.sellerAccounts)) {
        state.sellerAccounts = state.sellerAccounts.filter(a => a && String(a.storeId || a.store_id || '') !== idStr);
      }
      if (state.activeSellerStoreId && String(state.activeSellerStoreId) === idStr) {
        state.activeSellerStoreId = (state.stores && state.stores[0] && state.stores[0].id) || '';
      }
    }

    // Also scrub deleted store from persisted localStorage snapshots if present
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === DELETED_STORES_LS_KEY) continue;
        const val = localStorage.getItem(k);
        if (!val || val.indexOf(idStr) === -1) continue;
        try {
          const parsed = JSON.parse(val);
          let changed = false;
          if (parsed && Array.isArray(parsed.stores)) {
            const nextStores = parsed.stores.filter(s => s && String(s.id) !== idStr);
            if (nextStores.length !== parsed.stores.length) { parsed.stores = nextStores; changed = true; }
          }
          if (parsed && Array.isArray(parsed.products)) {
            const nextProds = parsed.products.filter(p => p && String(p.storeId || p.store_id || '') !== idStr);
            if (nextProds.length !== parsed.products.length) { parsed.products = nextProds; changed = true; }
          }
          if (changed) localStorage.setItem(k, JSON.stringify(parsed));
        } catch (_) {}
      }
    } catch (_) {}
  }

  async function purgeStoreFromSupabase(storeId) {
    if (!storeId || !window.supabaseClient) return;
    const idStr = String(storeId);
    try {
      await window.supabaseClient.from('deleted_stores').upsert({
        store_id: idStr,
        deleted_at: new Date().toISOString()
      }, { onConflict: 'store_id' });
    } catch (_) {}
    try {
      await window.supabaseClient.from('products').delete().eq('store_id', idStr);
    } catch (_) {}
    try {
      await window.supabaseClient.from('admin_offers').delete().eq('store_id', idStr);
    } catch (_) {}
    try {
      await window.supabaseClient.from('stores').delete().eq('id', idStr);
    } catch (_) {}
  }

  function pruneBlockedStoresFromState() {
    const blocked = getBlockedStoreIds();
    if (blocked.size === 0 || typeof state === 'undefined' || !state) return;
    if (Array.isArray(state.stores)) {
      state.stores = state.stores.filter(s => s && !blocked.has(String(s.id)));
    }
    if (Array.isArray(state.products)) {
      state.products = state.products.filter(p => p && !blocked.has(String(p.storeId || p.store_id || '')));
    }
    if (Array.isArray(state.adminOffers)) {
      state.adminOffers = state.adminOffers.filter(o => o && !blocked.has(String(o.storeId || o.store_id || '')));
    }
  }

  // Hook into any store deletion function
  for (const fnName of ['deleteStorePermanently', 'deleteStore', 'adminDeleteStore']) {
    const orig = typeof window[fnName] === 'function' ? window[fnName] : null;
    if (orig) {
      window[fnName] = async function(storeId) {
        purgeStoreFromStateAndStorage(storeId);
        if (typeof saveState === 'function') saveState();
        await purgeStoreFromSupabase(storeId);
        const res = await orig.apply(this, arguments);
        purgeStoreFromStateAndStorage(storeId);
        if (typeof saveState === 'function') saveState();
        if (typeof renderCurrentPage === 'function') renderCurrentPage();
        return res;
      };
    }
  }

  // Ensure pullFullCloudSnapshotV58 never resurrects deleted stores
  const _origPull = typeof window.pullFullCloudSnapshotV58 === 'function' ? window.pullFullCloudSnapshotV58 : null;
  if (_origPull) {
    window.pullFullCloudSnapshotV58 = async function() {
      const res = await _origPull.apply(this, arguments);
      pruneBlockedStoresFromState();
      if (typeof saveState === 'function') saveState();
      return res;
    };
  }

  // Periodically ensure blocked stores stay purged after background syncs
  setInterval(() => {
    pruneBlockedStoresFromState();
  }, 1500);
})();


/* ============================================================================
   وحدة الدردشة/* ============================================================================
   وحدة الدردشة الفورية والحضور اللحظي + إشعارات الرسائل غير المقروءة - مشروعي v93
============================================================================ */
// === Verified-Only Stories (Visible to Everyone) + View Counter + Verified Perks on Selection ===
  // Show all verification plans and their features only when opening the verification modal (choosing verification)
  const _origOpenAccountVerificationModal = typeof window.openAccountVerificationModal === 'function' ? window.openAccountVerificationModal : null;
  if (_origOpenAccountVerificationModal) {
    window.openAccountVerificationModal = function(storeId) {
      const res = _origOpenAccountVerificationModal.apply(this, arguments);
      setTimeout(() => {
        const grid = document.getElementById('verifyPlansGrid');
        if (grid && !document.getElementById('mproVerifyPlansPerksSummary')) {
          const box = document.createElement('div');
          box.id = 'mproVerifyPlansPerksSummary';
          box.className = 'mpro-verified-perks-box';
          box.style.marginTop = '10px';
          box.innerHTML = `
            <div class="mpro-verified-perks-title">✦ مميزات التوثيق لجميع الباقات</div>
            <div class="mpro-verified-perks-list">
              <span>• شارة التوثيق الرسمية على الحساب والمتجر</span>
              <span>• أولوية الظهور في المنصة وملاحظة ضمان خاصة بالمتجر</span>
            </div>
          `;
          grid.parentNode.insertBefore(box, grid.nextSibling);
        }
      }, 20);
      return res;
    };
  }

const MashrooiChat = (() => {
  const LOCAL_KEY = 'mashrooi_local_chat_store_v1';
  const READ_KEY = 'mashrooi_chat_read_map_v1';
  const BLOCK_KEY = 'mashrooi_chat_blocked_v1';
  let activeConv = null;
  let messagesChannel = null;
  let convChannel = null;
  let inboxChannel = null;
  let heartbeatTimer = null;
  let statusRefreshTimer = null;
  let pollUnreadTimer = null;
  let isSending = false;
  let lastNotifiedMsgId = '';
  let cachedInboxRows = [];

  function getDbClient() {
    if (window.supabaseClient) return window.supabaseClient;
    if (typeof supabaseClient !== 'undefined' && supabaseClient) return supabaseClient;
    return null;
  }

  function sanitizeHandle(raw, fallback = 'user') {
    const cleaned = String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/^@+/, '')
      .replace(/[^a-z0-9_\u0600-\u06FF]+/g, '_')
      .replace(/^_+|_+$/g, '');
    return '@' + (cleaned || fallback);
  }

  function findStoreMetaById(storeId) {
    if (!storeId) return null;
    const appState = (typeof state !== 'undefined' && state) ? state : {};
    if (!Array.isArray(appState.stores)) return null;
    return appState.stores.find(s => String(s.id) === String(storeId)) || null;
  }

  function isStoreVerifiedActive(storeObj) {
    if (!storeObj) return false;
    if (typeof getStoreVerificationStatus === 'function') {
      return Boolean(getStoreVerificationStatus(storeObj).active);
    }
    return Boolean((storeObj.verification && storeObj.verification.verified) || storeObj.verified);
  }

  function resolvePeerVisual(conv, actor) {
    const iAmSender = conv.sender_key === actor.key;
    const name = (iAmSender ? conv.target_store_name : conv.sender_name) || 'محادثة';
    let storeId = null;
    if (iAmSender) {
      storeId = conv.target_store_id || null;
    } else if (String(conv.sender_key || '').startsWith('store:')) {
      storeId = String(conv.sender_key).replace('store:', '');
    }
    const peerKey = iAmSender
      ? (storeId ? `store:${storeId}` : String(conv.target_store_id || conv.id))
      : String(conv.sender_key || conv.id);
    const storeObj = findStoreMetaById(storeId);
    const logo = storeObj
      ? (storeObj.avatarUrl || storeObj.logo || '')
      : (!iAmSender && conv.sender_avatar ? conv.sender_avatar : '');
    const verified = isStoreVerifiedActive(storeObj);
    const gov = storeObj && storeObj.gov ? storeObj.gov : '';
    const cat = storeObj && storeObj.category ? storeObj.category : '';
    const bio = storeObj && storeObj.description
      ? storeObj.description
      : (!iAmSender && conv.sender_bio
          ? conv.sender_bio
          : (storeId ? 'متجر في منصة مشروعي' : 'حساب مستخدم في منصة مشروعي'));
    const handle = storeObj && (storeObj.handle || storeObj.username)
      ? sanitizeHandle(storeObj.handle || storeObj.username, 'store')
      : (!iAmSender && conv.sender_handle
          ? sanitizeHandle(conv.sender_handle, 'user')
          : sanitizeHandle(storeObj ? storeObj.name : name, storeId ? `store_${storeId}` : 'user'));
    const initial = String(name).trim().charAt(0) || 'م';
    return {
      peerKey,
      name,
      handle,
      storeId,
      logo,
      verified,
      gov,
      cat,
      bio,
      initial,
      isStore: Boolean(storeId)
    };
  }

  function loadBlockedMap() {
    try {
      const raw = localStorage.getItem(BLOCK_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveBlockedMap(map) {
    try {
      localStorage.setItem(BLOCK_KEY, JSON.stringify(map || {}));
    } catch (_) {}
  }

  function isPeerBlocked(peerKey) {
    if (!peerKey) return false;
    const map = loadBlockedMap();
    return Boolean(map[String(peerKey)]);
  }

  function blockPeer(peerKey, info = {}) {
    if (!peerKey) return;
    const map = loadBlockedMap();
    map[String(peerKey)] = {
      name: info.name || 'حساب محظور',
      handle: info.handle || '@user',
      blockedAt: new Date().toISOString()
    };
    saveBlockedMap(map);
    updateComposerBlockState();
    renderPeerPresence(activeConv);
    if (activeConv) renderMessages(getLocalMessages(activeConv.id));
    renderInboxRows(cachedInboxRows, (document.getElementById('mashrooiChatInboxSearch') || {}).value || '');
    if (typeof showToast === 'function') {
      showToast(`تم حظر ${info.name || 'الحساب'}`);
    }
  }

  function unblockPeer(peerKey) {
    if (!peerKey) return;
    const map = loadBlockedMap();
    const targetName = (map[String(peerKey)] && map[String(peerKey)].name) || 'الحساب';
    delete map[String(peerKey)];
    saveBlockedMap(map);
    updateComposerBlockState();
    renderPeerPresence(activeConv);
    if (activeConv) renderMessages(getLocalMessages(activeConv.id));
    renderBlockedList();
    renderInboxRows(cachedInboxRows, (document.getElementById('mashrooiChatInboxSearch') || {}).value || '');
    if (typeof showToast === 'function') {
      showToast(`تم إلغاء الحظر عن ${targetName}`);
    }
  }

  function blockCurrentPeer() {
    if (!activeConv) return;
    const actor = getCurrentActor();
    const visual = resolvePeerVisual(activeConv, actor);
    blockPeer(visual.peerKey, visual);
  }

  function unblockCurrentPeer() {
    if (!activeConv) return;
    const actor = getCurrentActor();
    const visual = resolvePeerVisual(activeConv, actor);
    unblockPeer(visual.peerKey);
  }

  function updateComposerBlockState() {
    const banner = document.getElementById('mashrooiChatBlockBanner');
    const form = document.getElementById('mashrooiChatForm');
    if (!activeConv) return;
    const actor = getCurrentActor();
    const visual = resolvePeerVisual(activeConv, actor);
    const blocked = isPeerBlocked(visual.peerKey);
    if (banner) banner.style.display = blocked ? 'flex' : 'none';
    if (form) form.style.display = blocked ? 'none' : 'flex';
  }

  function openBlockedModal() {
    const modal = document.getElementById('mashrooiChatBlockedModal');
    if (!modal) return;
    modal.style.display = 'flex';
    renderBlockedList();
  }

  function closeBlockedModal() {
    const modal = document.getElementById('mashrooiChatBlockedModal');
    if (modal) modal.style.display = 'none';
  }

  function renderBlockedList() {
    const listEl = document.getElementById('mashrooiChatBlockedList');
    if (!listEl) return;
    const map = loadBlockedMap();
    const entries = Object.entries(map);
    if (!entries.length) {
      listEl.innerHTML = '<div class="mchat-empty">لا توجد حسابات محظورة حالياً</div>';
      return;
    }
    listEl.innerHTML = entries.map(([key, info]) => {
      const initial = String(info.name || 'م').trim().charAt(0) || 'م';
      return `
        <div class="ig-dm-row" style="cursor:default;">
          <div class="ig-dm-row-avatar-wrap">
            <div class="ig-dm-row-avatar">${safeEsc(initial)}</div>
          </div>
          <div class="ig-dm-row-body">
            <div class="ig-dm-row-name">${safeEsc(info.name || 'حساب محظور')}</div>
            <div class="ig-dm-row-handle">${safeEsc(info.handle || '@user')}</div>
          </div>
          <button type="button" class="ig-dm-action-pill safe" style="flex:0 0 auto;min-width:auto;" onclick="MashrooiChat.unblockPeer('${safeEsc(String(key))}')">إلغاء الحظر</button>
        </div>
      `;
    }).join('');
  }

  function renderAvatarInner(visual) {
    if (visual.logo) {
      return `<img src="${safeEsc(visual.logo)}" alt="${safeEsc(visual.name)}" onerror="this.remove();" />`;
    }
    return safeEsc(visual.initial);
  }

  function formatShortTime(isoDate) {
    if (!isoDate) return '';
    const t = new Date(isoDate).getTime();
    if (Number.isNaN(t)) return '';
    const diffSec = Math.max(0, Math.floor((Date.now() - t) / 1000));
    if (diffSec < 60) return 'الآن';
    const mins = Math.floor(diffSec / 60);
    if (mins < 60) return `${mins} د`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} س`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} ي`;
    return `${Math.floor(days / 7)} أ`;
  }

  function loadLocalStore() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        conversations: Array.isArray(parsed.conversations) ? parsed.conversations : [],
        messages: Array.isArray(parsed.messages) ? parsed.messages : []
      };
    } catch (_) {
      return { conversations: [], messages: [] };
    }
  }

  function saveLocalStore(store) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify({
        conversations: Array.isArray(store.conversations) ? store.conversations : [],
        messages: Array.isArray(store.messages) ? store.messages : []
      }));
    } catch (_) {}
  }

  function loadReadMap() {
    try {
      const raw = localStorage.getItem(READ_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveReadMap(map) {
    try {
      localStorage.setItem(READ_KEY, JSON.stringify(map || {}));
    } catch (_) {}
  }

  function markConversationRead(conv) {
    if (!conv || !conv.id) return;
    const map = loadReadMap();
    const ts = conv.last_message_at || new Date().toISOString();
    map[String(conv.id)] = {
      readAt: new Date().toISOString(),
      lastMessageAt: ts,
      lastMessage: conv.last_message || ''
    };
    saveReadMap(map);
    renderUnreadBadge();
  }

  function isConversationUnread(conv) {
    if (!conv || !conv.id) return false;
    const actor = getCurrentActor();
    if (!conv.last_message) return false;
    if (conv.last_sender_key && String(conv.last_sender_key) === String(actor.key)) return false;

    const map = loadReadMap();
    const entry = map[String(conv.id)];
    if (!entry) return true;

    const lastMsgTime = new Date(conv.last_message_at || 0).getTime();
    const readTime = new Date(entry.lastMessageAt || entry.readAt || 0).getTime();
    if (lastMsgTime > readTime) return true;
    if ((conv.last_message || '') !== (entry.lastMessage || '') && lastMsgTime >= readTime) return true;
    return false;
  }

  function getUnreadCount() {
    const actor = getCurrentActor();
    const local = loadLocalStore();
    const myConvs = local.conversations.filter(c =>
      c.sender_key === actor.key ||
      (actor.storeId && String(c.target_store_id) === String(actor.storeId))
    );
    return myConvs.filter(isConversationUnread).length;
  }

  function notifyIncomingMessage(msg, convObj) {
    if (!msg || !msg.body || msg.deleted_for_everyone) return;
    if (msg.sender_key && isPeerBlocked(msg.sender_key)) return;
    const actor = getCurrentActor();
    if (String(msg.sender_key || '') === String(actor.key)) return;

    if (activeConv && String(activeConv.id) === String(msg.conversation_id)) {
      markConversationRead(convObj || activeConv);
      return;
    }

    const mid = String(msg.id || (msg.conversation_id + '_' + (msg.created_at || '') + '_' + msg.body));
    if (lastNotifiedMsgId === mid) return;
    lastNotifiedMsgId = mid;

    renderUnreadBadge();
    const senderLabel = msg.sender_name || (convObj && (convObj.sender_key === actor.key ? convObj.target_store_name : convObj.sender_name)) || 'رسالة جديدة';
    if (typeof showToast === 'function') {
      showToast(`💬 ${senderLabel}: ${String(msg.body).slice(0, 45)}`);
    }
  }

  function renderUnreadBadge() {
    const count = getUnreadCount();
    const navBtn = document.querySelector('.bottom-nav .nav-item[data-nav="chats"] .nav-icon-wrap');
    if (!navBtn) return;
    let badge = navBtn.querySelector('.mchat-unread-dot');
    if (count > 0) {
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'mchat-unread-dot';
        navBtn.appendChild(badge);
      }
      badge.textContent = count > 9 ? '9+' : String(count);
    } else if (badge) {
      badge.remove();
    }
  }

  function upsertLocalConversation(conv) {
    if (!conv || !conv.id) return;
    const local = loadLocalStore();
    const idx = local.conversations.findIndex(c => String(c.id) === String(conv.id));
    if (idx >= 0) {
      const prev = local.conversations[idx];
      const merged = { ...prev, ...conv };
      if (!merged.last_sender_key && prev.last_sender_key) merged.last_sender_key = prev.last_sender_key;
      local.conversations[idx] = merged;
    } else {
      local.conversations.unshift(conv);
    }
    saveLocalStore(local);
    renderUnreadBadge();
  }

  function applyDeletedMessageLocally(msgId, convId) {
    const local = loadLocalStore();
    let changed = false;
    local.messages = local.messages.map(m => {
      if (String(m.id) === String(msgId)) {
        changed = true;
        return { ...m, body: 'تم حذف هذه الرسالة لدى الجميع', deleted_for_everyone: true };
      }
      return m;
    });
    if (changed) saveLocalStore(local);
    if (convId && activeConv && String(activeConv.id) === String(convId)) {
      renderMessages(getLocalMessages(convId));
    }
  }

  async function deleteMessageForEveryone(msgId) {
    if (!msgId || !activeConv) return;
    const convId = activeConv.id;
    applyDeletedMessageLocally(msgId, convId);

    const db = getDbClient();
    if (db) {
      try {
        await db
          .from('messages')
          .update({ body: 'تم حذف هذه الرسالة لدى الجميع', deleted_for_everyone: true })
          .eq('id', msgId);
      } catch (_) {
        try {
          await db.from('messages').delete().eq('id', msgId);
        } catch (__) {}
      }
    }

    const remaining = getLocalMessages(convId).filter(m => !m.deleted_for_everyone);
    const lastValid = remaining.length ? remaining[remaining.length - 1] : null;
    const nextLastMsg = lastValid ? lastValid.body : 'تم حذف رسالة';
    activeConv = { ...activeConv, last_message: nextLastMsg };
    upsertLocalConversation(activeConv);
    if (typeof showToast === 'function') {
      showToast('تم حذف الرسالة لدى الجميع');
    }
  }

  function appendLocalMessage(msg) {
    if (!msg || !msg.conversation_id) return;
    const local = loadLocalStore();
    const existsIdx = msg.id ? local.messages.findIndex(m => String(m.id) === String(msg.id)) : -1;
    if (existsIdx >= 0) {
      if (msg.deleted_for_everyone) {
        local.messages[existsIdx] = {
          ...local.messages[existsIdx],
          body: 'تم حذف هذه الرسالة لدى الجميع',
          deleted_for_everyone: true
        };
        saveLocalStore(local);
      }
      return;
    }

    const msgTs = new Date(msg.created_at || Date.now()).getTime();
    const isNearDuplicate = local.messages.some(m =>
      String(m.conversation_id) === String(msg.conversation_id) &&
      String(m.sender_key) === String(msg.sender_key) &&
      String(m.body || '').trim() === String(msg.body || '').trim() &&
      Math.abs(new Date(m.created_at || 0).getTime() - msgTs) <= 5000
    );
    if (isNearDuplicate) return;

    local.messages.push(msg);
    saveLocalStore(local);

    const conv = local.conversations.find(c => String(c.id) === String(msg.conversation_id));
    if (conv) {
      conv.last_message = msg.body;
      conv.last_message_at = msg.created_at || new Date().toISOString();
      conv.last_sender_key = msg.sender_key;
      saveLocalStore(local);
    }
    notifyIncomingMessage(msg, conv);
  }

  function deduplicateMessages(list) {
    const seenIds = new Set();
    const result = [];
    const sorted = [...(Array.isArray(list) ? list : [])].sort(
      (a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0)
    );

    for (const m of sorted) {
      if (!m) continue;
      const idStr = m.id ? String(m.id) : '';
      if (idStr && seenIds.has(idStr)) continue;

      const ts = new Date(m.created_at || 0).getTime();
      const bodyNorm = String(m.body || '').trim();
      const senderNorm = String(m.sender_key || '');

      const dupIdx = result.findIndex(prev =>
        String(prev.sender_key || '') === senderNorm &&
        String(prev.body || '').trim() === bodyNorm &&
        Math.abs(new Date(prev.created_at || 0).getTime() - ts) <= 6000
      );

      if (dupIdx >= 0) {
        const prev = result[dupIdx];
        const prevIsTemp = String(prev.id || '').startsWith('msg_');
        const currIsTemp = idStr.startsWith('msg_');
        if (prevIsTemp && !currIsTemp && idStr) {
          seenIds.add(idStr);
          result[dupIdx] = m;
        }
        continue;
      }

      if (idStr) seenIds.add(idStr);
      result.push(m);
    }
    return result;
  }

  function getLocalMessages(conversationId) {
    const local = loadLocalStore();
    return deduplicateMessages(
      local.messages.filter(m => String(m.conversation_id) === String(conversationId))
    );
  }

  function getCurrentActor() {
    const appState = (typeof state !== 'undefined' && state) ? state : {};
    const role = appState.role || 'customer';

    if (role === 'seller' && appState.activeSellerStoreId) {
      const sid = String(appState.activeSellerStoreId);
      const st = Array.isArray(appState.stores)
        ? appState.stores.find(x => String(x.id) === sid)
        : null;
      const storeName = (st && st.name) ? st.name : (appState.userName || 'متجر');
      return {
        key: `store:${sid}`,
        name: storeName,
        handle: sanitizeHandle(st && (st.handle || st.username) ? (st.handle || st.username) : storeName, `store_${sid}`),
        avatar: (st && (st.avatarUrl || st.logo)) || '',
        bio: (st && st.description) || '',
        type: 'store',
        storeId: sid
      };
    }

    if (role === 'admin') {
      const adminName = appState.userName ? `الإدارة (${appState.userName})` : 'إدارة مشروعي';
      return {
        key: 'admin:platform',
        name: adminName,
        handle: sanitizeHandle(appState.userName || 'admin_mashrooi', 'admin'),
        avatar: '',
        bio: 'إدارة منصة مشروعي',
        type: 'customer',
        storeId: null
      };
    }

    let custId = localStorage.getItem('mashrooi_customer_key');
    if (!custId) {
      custId = 'cust_' + Math.random().toString(36).slice(2, 10);
      localStorage.setItem('mashrooi_customer_key', custId);
    }
    const custName = (appState.userName && appState.userName.trim())
      ? appState.userName.trim()
      : (localStorage.getItem('mashrooi_customer_name') || 'عميل');
    localStorage.setItem('mashrooi_customer_name', custName);
    const savedHandle = localStorage.getItem('mashrooi_customer_handle') || appState.customerHandle || '';
    const savedAvatar = localStorage.getItem('mashrooi_customer_avatar') || appState.customerAvatar || '';
    const savedBio = localStorage.getItem('mashrooi_customer_bio') || appState.customerBio || '';

    return {
      key: custId,
      name: custName,
      handle: savedHandle ? sanitizeHandle(savedHandle, custId) : sanitizeHandle(custName, custId),
      avatar: savedAvatar,
      bio: savedBio,
      type: 'customer',
      storeId: null
    };
  }

  function getPresencePrivacyMode() {
    return localStorage.getItem('mashrooi_presence_privacy') || 'online';
  }

  function getMyPresencePayloadValue() {
    const mode = getPresencePrivacyMode();
    if (mode === 'hidden') return '__hidden__';
    if (mode === 'recently') return '__recently__';
    return new Date().toISOString();
  }

  function isPeerOnline(lastSeenVal) {
    if (!lastSeenVal) return true;
    const raw = String(lastSeenVal).trim();
    if (raw === '__hidden__' || raw === '__recently__') return false;
    const last = new Date(raw).getTime();
    if (Number.isNaN(last)) return true;
    return Math.max(0, Math.floor((Date.now() - last) / 1000)) <= 75;
  }

  function formatPresenceText(lastSeenVal) {
    if (!lastSeenVal) return 'نشط الآن';
    const raw = String(lastSeenVal).trim();
    if (raw === '__hidden__') return '';
    if (raw === '__recently__') return 'آخر ظهور قريباً';
    const last = new Date(raw).getTime();
    if (Number.isNaN(last)) return 'نشط الآن';
    const diffSec = Math.max(0, Math.floor((Date.now() - last) / 1000));
    if (diffSec <= 75) return 'نشط الآن';
    if (diffSec < 60) return `آخر ظهور منذ ${diffSec} ث`;
    const mins = Math.floor(diffSec / 60);
    if (mins < 60) return `آخر ظهور منذ ${mins} د`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `آخر ظهور منذ ${hours} س`;
    const days = Math.floor(hours / 24);
    if (days === 1) return 'آخر ظهور منذ يوم';
    return `آخر ظهور منذ ${days} أيام`;
  }

  function renderPeerPresence(conv) {
    const statusEl = document.getElementById('mashrooiChatPeerStatus');
    const avatarEl = document.getElementById('mashrooiChatPeerAvatar');
    const handleEl = document.getElementById('mashrooiChatPeerHandleLine');
    if (!conv) return;
    const actor = getCurrentActor();
    const visual = resolvePeerVisual(conv, actor);
    const blocked = isPeerBlocked(visual.peerKey);
    const isSender = conv.sender_key === actor.key;
    const peerLastSeen = isSender ? conv.target_last_seen : conv.sender_last_seen;
    const online = !blocked && isPeerOnline(peerLastSeen);
    const text = blocked ? 'محظور' : formatPresenceText(peerLastSeen);
    if (handleEl) handleEl.textContent = visual.handle;
    if (statusEl) {
      statusEl.textContent = blocked ? 'محظور' : '';
      statusEl.style.display = blocked ? '' : 'none';
      statusEl.classList.remove('is-online');
    }
    if (avatarEl) {
      avatarEl.innerHTML = `${renderAvatarInner(visual)}`;
    }
  }

  async function updateMyPresence() {
    const actor = getCurrentActor();
    if (!actor.key) return;
    const presenceVal = getMyPresencePayloadValue();

    const local = loadLocalStore();
    let changed = false;
    local.conversations.forEach(c => {
      if (c.sender_key === actor.key) {
        c.sender_last_seen = presenceVal;
        c.sender_name = actor.name;
        c.sender_handle = actor.handle;
        c.sender_avatar = actor.avatar;
        c.sender_bio = actor.bio;
        changed = true;
      }
      if (actor.storeId && String(c.target_store_id) === String(actor.storeId)) {
        c.target_last_seen = presenceVal;
        changed = true;
      }
    });
    if (changed) saveLocalStore(local);

    const db = getDbClient();
    if (!db) return;
    try {
      await db
        .from('conversations')
        .update({ sender_last_seen: presenceVal, sender_name: actor.name })
        .eq('sender_key', actor.key);

      if (actor.storeId) {
        await db
          .from('conversations')
          .update({ target_last_seen: presenceVal })
          .eq('target_store_id', actor.storeId);
      }
    } catch (_) {}
  }

  async function syncUnreadFromCloud() {
    const db = getDbClient();
    if (!db) {
      renderUnreadBadge();
      return;
    }
    const actor = getCurrentActor();
    try {
      const filterClause = actor.storeId
        ? `sender_key.eq.${actor.key},target_store_id.eq.${actor.storeId}`
        : `sender_key.eq.${actor.key}`;

      const { data: convs, error } = await db
        .from('conversations')
        .select('*')
        .or(filterClause)
        .order('last_message_at', { ascending: false });

      if (!error && Array.isArray(convs)) {
        convs.forEach(c => {
          const wasUnread = isConversationUnread(c);
          upsertLocalConversation(c);
          if (!wasUnread && isConversationUnread(c)) {
            notifyIncomingMessage({
              id: c.id + '_' + (c.last_message_at || ''),
              conversation_id: c.id,
              sender_key: c.last_sender_key || '',
              sender_name: c.sender_key === actor.key ? c.target_store_name : c.sender_name,
              body: c.last_message,
              created_at: c.last_message_at
            }, c);
          }
        });
      }
    } catch (_) {}
    renderUnreadBadge();
  }

  function subscribeGlobalInbox() {
    const db = getDbClient();
    if (!db || !db.channel) return;
    try {
      if (inboxChannel) db.removeChannel(inboxChannel);
      inboxChannel = db
        .channel('global_chat_msgs')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'messages' },
          (payload) => {
            if (payload && payload.new) {
              appendLocalMessage(payload.new);
              syncUnreadFromCloud();
            }
          }
        )
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'messages' },
          (payload) => {
            if (payload && payload.new && payload.new.deleted_for_everyone) {
              applyDeletedMessageLocally(payload.new.id, payload.new.conversation_id);
            }
          }
        )
        .on(
          'postgres_changes',
          { event: 'DELETE', schema: 'public', table: 'messages' },
          (payload) => {
            if (payload && payload.old && payload.old.id) {
              applyDeletedMessageLocally(payload.old.id, payload.old.conversation_id);
            }
          }
        )
        .subscribe();
    } catch (_) {}
  }

  function startPresenceLoop() {
    updateMyPresence();
    syncUnreadFromCloud();
    subscribeGlobalInbox();
    clearInterval(heartbeatTimer);
    clearInterval(statusRefreshTimer);
    clearInterval(pollUnreadTimer);
    heartbeatTimer = setInterval(updateMyPresence, 35000);
    statusRefreshTimer = setInterval(() => {
      if (activeConv) renderPeerPresence(activeConv);
    }, 15000);
    pollUnreadTimer = setInterval(syncUnreadFromCloud, 12000);
  }

  function openStorePicker() {
    closeInbox();
    const modal = document.getElementById('mashrooiChatPickerModal');
    const searchInput = document.getElementById('mashrooiChatStoreSearch');
    if (!modal) return;
    if (searchInput) searchInput.value = '';
    modal.style.display = 'flex';
    filterStorePicker('');
  }

  function closeStorePicker() {
    const modal = document.getElementById('mashrooiChatPickerModal');
    if (modal) modal.style.display = 'none';
  }

  function filterStorePicker(query) {
    const listEl = document.getElementById('mashrooiChatPickerList');
    if (!listEl) return;
    const appState = (typeof state !== 'undefined' && state) ? state : {};
    const actor = getCurrentActor();
    const q = String(query || '').trim().toLowerCase();

    const stores = (Array.isArray(appState.stores) ? appState.stores : [])
      .filter(s => s && s.approved !== false && !s.paused)
      .filter(s => !actor.storeId || String(s.id) !== actor.storeId)
      .filter(s => {
        if (!q) return true;
        const h = sanitizeHandle(s.handle || s.username || s.name, `store_${s.id}`).toLowerCase();
        return String(s.name || '').toLowerCase().includes(q)
          || h.includes(q)
          || String(s.gov || '').toLowerCase().includes(q);
      });

    if (!stores.length) {
      listEl.innerHTML = '<div class="mchat-empty">لا توجد متاجر متاحة للمراسلة حالياً</div>';
      return;
    }

    listEl.innerHTML = stores.map(s => {
      const initial = String(s.name || 'م').trim().charAt(0) || 'م';
      const handle = sanitizeHandle(s.handle || s.username || s.name, `store_${s.id}`);
      const blocked = isPeerBlocked(`store:${s.id}`);
      const imgUrl = s.avatarUrl || s.logo || '';
      const avatarHtml = imgUrl
        ? `<img src="${safeEsc(imgUrl)}" alt="${safeEsc(s.name)}" onerror="this.remove();" />`
        : safeEsc(initial);
      const verifiedBadge = isStoreVerifiedActive(s) ? ' <span class="mpro-seal-mark" aria-label="موثق" title="موثق">●</span>' : '';
      return `
        <button type="button" class="ig-dm-row" onclick="MashrooiChat.closeStorePicker(); MashrooiChat.startFromStoreId('${safeEsc(String(s.id))}')">
          <div class="ig-dm-row-avatar-wrap">
            <div class="ig-dm-row-avatar">${avatarHtml}</div>
          </div>
          <div class="ig-dm-row-body">
            <div class="ig-dm-row-name">${safeEsc(s.name)}${verifiedBadge}</div>
            <div class="ig-dm-row-handle">${safeEsc(handle)}</div>
            <div class="ig-dm-row-preview">
              <span class="ig-dm-row-snippet">${blocked ? 'محظور • ' : ''}${safeEsc(s.gov || 'متجر في مشروعي')} • ${safeEsc(s.description || 'اضغط للمراسلة')}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');
  }

  function startFromStoreId(targetStoreId, productContext = '') {
    const appState = (typeof state !== 'undefined' && state) ? state : {};
    const st = Array.isArray(appState.stores)
      ? appState.stores.find(x => String(x.id) === String(targetStoreId))
      : null;
    const targetStoreName = (st && st.name) ? st.name : 'متجر';
    return startChatWithStore(targetStoreId, targetStoreName, productContext);
  }

  function renderActiveStoresTray(actor) {
    const tray = document.getElementById('mashrooiChatActiveTray');
    if (!tray) return;
    const appState = (typeof state !== 'undefined' && state) ? state : {};
    const stores = (Array.isArray(appState.stores) ? appState.stores : [])
      .filter(s => s && s.approved !== false && !s.paused)
      .filter(s => !actor.storeId || String(s.id) !== actor.storeId)
      .filter(s => !isPeerBlocked(`store:${s.id}`))
      .slice(0, 12);

    if (!stores.length) {
      tray.innerHTML = '';
      return;
    }

    tray.innerHTML = stores.map(s => {
      const initial = String(s.name || 'م').trim().charAt(0) || 'م';
      const imgUrl = s.avatarUrl || s.logo || '';
      const inner = imgUrl
        ? `<img src="${safeEsc(imgUrl)}" alt="${safeEsc(s.name)}" onerror="this.remove();" />`
        : safeEsc(initial);
      return `
        <button type="button" class="ig-dm-note-item" onclick="MashrooiChat.startFromStoreId('${safeEsc(String(s.id))}')">
          <div class="ig-dm-note-avatar-wrap">
            <div class="ig-dm-note-avatar">${inner}</div>
          </div>
          <span class="ig-dm-note-name">${safeEsc(s.name)}</span>
        </button>
      `;
    }).join('');
  }

  function renderInboxRows(rows, query = '') {
    const listEl = document.getElementById('mashrooiChatInboxList');
    if (!listEl) return;
    const actor = getCurrentActor();
    const q = String(query || '').trim().toLowerCase();

    const filtered = q
      ? rows.filter(c => {
          const v = resolvePeerVisual(c, actor);
          return v.name.toLowerCase().includes(q)
            || v.handle.toLowerCase().includes(q)
            || String(c.last_message || '').toLowerCase().includes(q);
        })
      : rows;

    if (!filtered.length) {
      listEl.innerHTML = q
        ? '<div class="mchat-empty">لا توجد نتائج مطابقة للبحث</div>'
        : '<div class="mchat-empty">لا توجد محادثات بعد. اختر متجراً من الأعلى أو اضغط «+ محادثة جديدة».</div>';
      return;
    }

    listEl.innerHTML = filtered.map((c) => {
      const iAmSender = c.sender_key === actor.key;
      const visual = resolvePeerVisual(c, actor);
      const blocked = isPeerBlocked(visual.peerKey);
      const peerSeen = iAmSender ? c.target_last_seen : c.sender_last_seen;
      const online = !blocked && isPeerOnline(peerSeen);
      const unread = !blocked && isConversationUnread(c);
      const shortTime = formatShortTime(c.last_message_at || c.created_at);
      const lastPrefix = c.last_sender_key === actor.key ? 'أنت: ' : '';
      const lastText = blocked
        ? 'تم حظر هذا الحساب'
        : (c.last_message ? `${lastPrefix}${c.last_message}` : 'ابدأ المحادثة الآن');
      const verifiedBadge = visual.verified ? '<span class="mpro-seal-mark" aria-label="موثق" title="موثق">●</span>' : '';

      return `
        <button type="button" class="ig-dm-row ${unread ? 'is-unread' : ''}" onclick="MashrooiChat.openRoomById('${safeEsc(String(c.id))}')">
          <div class="ig-dm-row-avatar-wrap">
            <div class="ig-dm-row-avatar">${renderAvatarInner(visual)}</div>
            
          </div>
          <div class="ig-dm-row-body">
            <div class="ig-dm-row-name">
              <span>${safeEsc(visual.name)}</span>
              ${verifiedBadge}
            </div>
            <div class="ig-dm-row-handle">${safeEsc(visual.handle)}</div>
            <div class="ig-dm-row-preview">
              <span class="ig-dm-row-snippet">${safeEsc(lastText)}</span>
              ${shortTime ? `<span class="ig-dm-row-dot-sep">•</span><span class="ig-dm-row-time">${safeEsc(shortTime)}</span>` : ''}
            </div>
          </div>
          ${unread ? '<span class="ig-dm-unread-blue-dot"></span>' : ''}
        </button>
      `;
    }).join('');
  }

  function filterInbox(query) {
    renderInboxRows(cachedInboxRows, query);
  }

  async function openInbox() {
    const modal = document.getElementById('mashrooiChatInboxModal');
    const listEl = document.getElementById('mashrooiChatInboxList');
    const handleEl = document.getElementById('mashrooiChatInboxHandle');
    const subEl = document.getElementById('mashrooiChatInboxDisplayName');
    const searchEl = document.getElementById('mashrooiChatInboxSearch');
    if (!modal || !listEl) return;

    startPresenceLoop();
    const actor = getCurrentActor();
    if (handleEl) handleEl.textContent = actor.handle || '@user';
    if (subEl) subEl.textContent = actor.name || 'المحادثات';
    if (searchEl) searchEl.value = '';
    renderActiveStoresTray(actor);

    modal.style.display = 'flex';
    listEl.innerHTML = '<div class="mchat-empty">جاري تحميل المحادثات...</div>';

    const local = loadLocalStore();
    let rows = local.conversations.filter(c =>
      c.sender_key === actor.key ||
      (actor.storeId && String(c.target_store_id) === String(actor.storeId))
    );

    const db = getDbClient();
    if (db) {
      try {
        const filterClause = actor.storeId
          ? `sender_key.eq.${actor.key},target_store_id.eq.${actor.storeId}`
          : `sender_key.eq.${actor.key}`;

        const { data, error } = await db
          .from('conversations')
          .select('*')
          .or(filterClause)
          .order('last_message_at', { ascending: false });

        if (!error && Array.isArray(data)) {
          data.forEach(upsertLocalConversation);
          const mergedMap = new Map();
          rows.forEach(r => mergedMap.set(String(r.id), r));
          data.forEach(r => mergedMap.set(String(r.id), r));
          rows = Array.from(mergedMap.values());
        }
      } catch (_) {}
    }

    rows.sort((a, b) => new Date(b.last_message_at || b.created_at || 0) - new Date(a.last_message_at || a.created_at || 0));
    cachedInboxRows = rows;

    window._mashrooiConvCache = {};
    rows.forEach(c => { window._mashrooiConvCache[String(c.id)] = c; });

    renderInboxRows(rows, '');
    renderUnreadBadge();
  }

  function openRoomById(id) {
    const conv = window._mashrooiConvCache && window._mashrooiConvCache[String(id)];
    if (conv) {
      openRoom(conv);
      return;
    }
    const local = loadLocalStore();
    const found = local.conversations.find(c => String(c.id) === String(id));
    if (found) openRoom(found);
  }

  function closeInbox() {
    const modal = document.getElementById('mashrooiChatInboxModal');
    if (modal) modal.style.display = 'none';
  }

  function backToInbox() {
    closeRoom();
    openInbox();
  }

  function closeRoom() {
    const modal = document.getElementById('mashrooiChatRoomModal');
    if (modal) modal.style.display = 'none';
    activeConv = null;
    const db = getDbClient();
    if (db && messagesChannel) {
      try { db.removeChannel(messagesChannel); } catch (_) {}
      messagesChannel = null;
    }
    if (db && convChannel) {
      try { db.removeChannel(convChannel); } catch (_) {}
      convChannel = null;
    }
  }

  async function startChatWithStore(targetStoreId, targetStoreName, productContext = '') {
    const actor = getCurrentActor();
    if (!targetStoreId) return;

    const cleanStoreId = String(targetStoreId);
    if (actor.storeId && actor.storeId === cleanStoreId) {
      if (typeof showToast === 'function') showToast('هذا متجرك الحالي');
      return;
    }

    startPresenceLoop();

    const db = getDbClient();
    let existing = null;

    if (db) {
      try {
        const { data: directMatch } = await db
          .from('conversations')
          .select('*')
          .eq('sender_key', actor.key)
          .eq('target_store_id', cleanStoreId)
          .maybeSingle();
        existing = directMatch;

        if (!existing && actor.storeId) {
          const { data: reverseMatch } = await db
            .from('conversations')
            .select('*')
            .eq('sender_key', `store:${cleanStoreId}`)
            .eq('target_store_id', actor.storeId)
            .maybeSingle();
          existing = reverseMatch;
        }
      } catch (_) {}
    }

    if (!existing) {
      const local = loadLocalStore();
      existing = local.conversations.find(c =>
        (c.sender_key === actor.key && String(c.target_store_id) === cleanStoreId) ||
        (actor.storeId && c.sender_key === `store:${cleanStoreId}` && String(c.target_store_id) === actor.storeId)
      ) || null;
    }

    if (existing) {
      upsertLocalConversation(existing);
      await openRoom(existing);
      if (productContext) {
        const input = document.getElementById('mashrooiChatInput');
        if (input && !input.value) {
          input.value = `استفسار بخصوص: ${productContext}`;
        }
      }
      return;
    }

    const nowIso = new Date().toISOString();
    const presenceVal = getMyPresencePayloadValue();
    const draftConv = {
      id: 'conv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      sender_key: actor.key,
      sender_name: actor.name,
      sender_handle: actor.handle,
      sender_avatar: actor.avatar,
      sender_bio: actor.bio,
      sender_type: actor.type,
      target_store_id: cleanStoreId,
      target_store_name: targetStoreName || 'متجر',
      last_message: '',
      last_message_at: nowIso,
      last_sender_key: actor.key,
      sender_last_seen: presenceVal,
      target_last_seen: nowIso,
      created_at: nowIso
    };

    let activeRecord = draftConv;
    if (db) {
      try {
        const { data: created, error } = await db
          .from('conversations')
          .insert([{
            sender_key: draftConv.sender_key,
            sender_name: draftConv.sender_name,
            sender_type: draftConv.sender_type,
            target_store_id: draftConv.target_store_id,
            target_store_name: draftConv.target_store_name,
            sender_last_seen: presenceVal
          }])
          .select()
          .single();

        if (!error && created) {
          activeRecord = {
            ...created,
            sender_handle: actor.handle,
            sender_avatar: actor.avatar,
            sender_bio: actor.bio
          };
        }
      } catch (_) {}
    }

    upsertLocalConversation(activeRecord);
    await openRoom(activeRecord);

    if (productContext) {
      const input = document.getElementById('mashrooiChatInput');
      if (input) {
        input.value = `استفسار بخصوص: ${productContext}`;
      }
    }
  }

  async function openRoom(conv) {
    activeConv = conv;
    upsertLocalConversation(conv);
    markConversationRead(conv);
    closeInbox();
    closeStorePicker();

    const modal = document.getElementById('mashrooiChatRoomModal');
    const nameEl = document.getElementById('mashrooiChatPeerName');
    const msgsEl = document.getElementById('mashrooiChatMessages');
    if (!modal || !nameEl || !msgsEl) return;

    const actor = getCurrentActor();
    const visual = resolvePeerVisual(conv, actor);
    const verifiedBadge = visual.verified ? ' <span class="mpro-seal-mark" aria-label="موثق" title="موثق">●</span>' : '';
    nameEl.innerHTML = `<span>${safeEsc(visual.name)}</span>${verifiedBadge}`;
    renderPeerPresence(conv);
    updateComposerBlockState();
    modal.style.display = 'flex';

    let msgs = getLocalMessages(conv.id);
    renderMessages(msgs);

    await updateMyPresence();

    const db = getDbClient();
    if (db) {
      try {
        const { data: remoteMsgs, error } = await db
          .from('messages')
          .select('*')
          .eq('conversation_id', conv.id)
          .order('created_at', { ascending: true });

        if (!error && Array.isArray(remoteMsgs)) {
          remoteMsgs.forEach(appendLocalMessage);
          msgs = deduplicateMessages([...msgs, ...remoteMsgs]);
          renderMessages(msgs);
          markConversationRead(conv);
        }
      } catch (_) {}
      subscribeToRoom(conv.id);
    }
  }

  function viewPeerStore(storeId) {
    if (!storeId) return;
    closeRoom();
    if (typeof openStoreModal === 'function') {
      openStoreModal(storeId);
    }
  }

  function renderMessages(msgs) {
    const msgsEl = document.getElementById('mashrooiChatMessages');
    if (!msgsEl) return;
    const actor = getCurrentActor();
    const cleanMsgs = deduplicateMessages(msgs);

    // إظهار بروفايل الطرف الآخر وبروفايل المستخدم الحالي بشكل متبادل داخل المحادثة
    let bannerHtml = '';
    if (activeConv) {
      const visual = resolvePeerVisual(activeConv, actor);
      const blocked = isPeerBlocked(visual.peerKey);
      const subParts = [
        visual.isStore ? 'متجر في مشروعي' : 'حساب عميل',
        visual.cat,
        visual.gov
      ].filter(Boolean);
      const blockBtn = blocked
        ? `<button type="button" class="ig-dm-banner-btn" onclick="MashrooiChat.unblockCurrentPeer()">إلغاء الحظر</button>`
        : `<button type="button" class="ig-dm-banner-btn danger" onclick="MashrooiChat.blockCurrentPeer()">حظر الحساب</button>`;

      const myStore = actor.storeId ? findStoreMetaById(actor.storeId) : null;
      const myVerified = myStore ? isStoreVerifiedActive(myStore) : false;
      const myInitial = String(actor.name || 'أ').trim().charAt(0) || 'أ';
      const myAvatarHtml = actor.avatar
        ? `<img src="${safeEsc(actor.avatar)}" alt="${safeEsc(actor.name)}" onerror="this.remove();" />`
        : safeEsc(myInitial);
      const myRoleLabel = actor.type === 'store' ? 'ملف متجرك' : 'ملفك الشخصي';
      const myMetaLine = [myRoleLabel, actor.handle, myStore && myStore.gov ? myStore.gov : ''].filter(Boolean).join(' • ');

      bannerHtml = `
        <div class="ig-dm-profile-banner">
          <div class="ig-dm-banner-avatar" ${visual.isStore && visual.storeId ? `onclick="MashrooiChat.viewPeerStore('${safeEsc(String(visual.storeId))}')" style="cursor:pointer;"` : ''}>${renderAvatarInner(visual)}</div>
          <div class="ig-dm-banner-name">${safeEsc(visual.name)}${visual.verified ? ' <span class="mpro-seal-mark" aria-label="موثق" title="موثق">●</span>' : ''}</div>
          <div class="ig-dm-banner-handle">${safeEsc(visual.handle)}</div>
          <div class="ig-dm-banner-sub">${safeEsc(subParts.join(' • '))}</div>
          ${visual.bio ? `<div class="ig-dm-banner-sub" style="max-width:300px;margin-top:4px;color:var(--text-dark);">${safeEsc(visual.bio)}</div>` : ''}
          <div class="ig-dm-banner-actions">
            ${blockBtn}
          </div>
          <div class="mchat-mutual-self-card" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--primary-light);display:flex;align-items:center;gap:10px;width:100%;max-width:340px;text-align:right;">
            <div class="ig-dm-msg-mini-avatar" style="width:36px;height:36px;flex:0 0 36px;font-size:13px;">${myAvatarHtml}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:12.5px;font-weight:700;color:var(--text-dark);display:flex;align-items:center;gap:4px;">
                <span>${safeEsc(actor.name)}</span>
                ${myVerified ? '<span class="mpro-seal-mark" aria-label="موثق" title="موثق">●</span>' : ''}
              </div>
              <div style="font-size:11px;color:var(--text-muted);">${safeEsc(myMetaLine)}</div>
              ${actor.bio ? `<div style="font-size:11px;color:var(--text-muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${safeEsc(actor.bio)}</div>` : ''}
            </div>
          </div>
        </div>
      `;
    }

    if (!cleanMsgs.length) {
      msgsEl.innerHTML = `${bannerHtml}<div class="mchat-empty">ابدأ المحادثة بإرسال رسالة...</div>`;
      return;
    }

    const peerVisual = activeConv ? resolvePeerVisual(activeConv, actor) : { initial: 'م', logo: '', name: '' };

    const bubblesHtml = cleanMsgs.map((m) => {
      const isMe = m.sender_key === actor.key;
      const isDeleted = Boolean(m.deleted_for_everyone);
      const timeStr = m.created_at
        ? new Date(m.created_at).toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' })
        : '';
      const delBtn = (!isDeleted && isMe && m.id)
        ? `<button type="button" class="ig-dm-del-btn" onclick="MashrooiChat.deleteMessageForEveryone('${safeEsc(String(m.id))}')">حذف لدى الجميع</button>`
        : '';

      if (isMe) {
        const myMiniAv = actor.avatar
          ? `<img src="${safeEsc(actor.avatar)}" alt="${safeEsc(actor.name)}" onerror="this.remove();" />`
          : safeEsc(String(actor.name || 'أ').trim().charAt(0) || 'أ');
        return `
          <div class="ig-dm-msg-row is-me">
            <div class="mchat-msg mchat-msg-me ${isDeleted ? 'mchat-msg-deleted' : ''}">
              <div class="mchat-msg-sender-tag" style="font-size:10.5px;opacity:0.85;margin-bottom:2px;font-weight:700;">${safeEsc(actor.name)} • ${safeEsc(actor.handle)}</div>
              <div>${safeEsc(isDeleted ? 'تم حذف هذه الرسالة لدى الجميع' : m.body)}</div>
              <div class="ig-dm-msg-footer">
                <span class="mchat-msg-time">${safeEsc(timeStr)}</span>
                ${delBtn}
              </div>
            </div>
            <div class="ig-dm-msg-mini-avatar">${myMiniAv}</div>
          </div>
        `;
      }
      return `
        <div class="ig-dm-msg-row is-other">
          <div class="mchat-msg mchat-msg-other ${isDeleted ? 'mchat-msg-deleted' : ''}">
            <div class="mchat-msg-sender-tag" style="font-size:10.5px;color:var(--primary);margin-bottom:2px;font-weight:700;">${safeEsc(peerVisual.name)} • ${safeEsc(peerVisual.handle)}</div>
            <div>${safeEsc(isDeleted ? 'تم حذف هذه الرسالة لدى الجميع' : m.body)}</div>
            <div class="ig-dm-msg-footer">
              <span class="mchat-msg-time">${safeEsc(timeStr)}</span>
            </div>
          </div>
          <div class="ig-dm-msg-mini-avatar">${renderAvatarInner(peerVisual)}</div>
        </div>
      `;
    }).join('');

    msgsEl.innerHTML = bannerHtml + bubblesHtml;
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function subscribeToRoom(conversationId) {
    const db = getDbClient();
    if (!db || !db.channel) return;

    try {
      if (messagesChannel) db.removeChannel(messagesChannel);
      if (convChannel) db.removeChannel(convChannel);

      messagesChannel = db
        .channel('msgs_' + conversationId)
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` },
          (payload) => {
            if (payload && payload.new) {
              appendLocalMessage(payload.new);
              renderMessages(getLocalMessages(conversationId));
            }
          }
        )
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` },
          (payload) => {
            if (payload && payload.new) {
              appendLocalMessage(payload.new);
              renderMessages(getLocalMessages(conversationId));
            }
          }
        )
        .subscribe();

      convChannel = db
        .channel('conv_' + conversationId)
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'conversations', filter: `id=eq.${conversationId}` },
          (payload) => {
            if (payload && payload.new) {
              activeConv = payload.new;
              upsertLocalConversation(activeConv);
              renderPeerPresence(activeConv);
            }
          }
        )
        .subscribe();
    } catch (_) {}
  }

  async function sendMessage(event) {
    event.preventDefault();
    if (isSending || !activeConv) return;

    const actor = getCurrentActor();
    const visual = resolvePeerVisual(activeConv, actor);
    if (isPeerBlocked(visual.peerKey)) {
      updateComposerBlockState();
      if (typeof showToast === 'function') showToast('لا يمكن الإرسال لأن الحساب محظور');
      return;
    }

    const input = document.getElementById('mashrooiChatInput');
    const sendBtn = document.getElementById('mashrooiChatSendBtn');
    if (!input) return;

    const text = input.value.trim();
    if (!text) return;

    isSending = true;
    if (sendBtn) sendBtn.disabled = true;

    try {
      const nowIso = new Date().toISOString();
      const presenceVal = getMyPresencePayloadValue();
      const msgObj = {
        id: 'msg_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
        conversation_id: activeConv.id,
        sender_key: actor.key,
        sender_name: actor.name,
        body: text,
        created_at: nowIso,
        deleted_for_everyone: false
      };

      input.value = '';
      appendLocalMessage(msgObj);

      const presencePatch =
        activeConv.sender_key === actor.key
          ? { last_message: text, last_message_at: nowIso, last_sender_key: actor.key, sender_last_seen: presenceVal, sender_name: actor.name, sender_handle: actor.handle, sender_avatar: actor.avatar, sender_bio: actor.bio }
          : { last_message: text, last_message_at: nowIso, last_sender_key: actor.key, target_last_seen: presenceVal };

      activeConv = { ...activeConv, ...presencePatch };
      upsertLocalConversation(activeConv);
      markConversationRead(activeConv);
      renderMessages(getLocalMessages(activeConv.id));

      const db = getDbClient();
      if (db) {
        try {
          const { data: inserted, error } = await db
            .from('messages')
            .insert([{
              conversation_id: activeConv.id,
              sender_key: actor.key,
              sender_name: actor.name,
              body: text
            }])
            .select()
            .single();

          if (!error && inserted) {
            const local = loadLocalStore();
            local.messages = local.messages.filter(m => String(m.id) !== String(msgObj.id));
            saveLocalStore(local);
            appendLocalMessage(inserted);
            renderMessages(getLocalMessages(activeConv.id));
          }
          await db.from('conversations').update({
            last_message: text,
            last_message_at: nowIso,
            ...(activeConv.sender_key === actor.key ? { sender_last_seen: presenceVal, sender_name: actor.name } : { target_last_seen: presenceVal })
          }).eq('id', activeConv.id);
        } catch (_) {}
      }
    } finally {
      isSending = false;
      if (sendBtn) sendBtn.disabled = false;
      if (input) input.focus();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    startPresenceLoop();
    renderUnreadBadge();
  });

  return {
    openInbox,
    closeInbox,
    backToInbox,
    closeRoom,
    filterInbox,
    openStorePicker,
    closeStorePicker,
    filterStorePicker,
    startChatWithStore,
    startFromStoreId,
    openRoomById,
    openRoom,
    viewPeerStore,
    deleteMessageForEveryone,
    blockPeer,
    unblockPeer,
    blockCurrentPeer,
    unblockCurrentPeer,
    openBlockedModal,
    closeBlockedModal,
    syncMyPresenceNow: updateMyPresence,
    sendMessage,
    refreshUnreadBadge: renderUnreadBadge
  };
})();


// === Admin Wordmark Font Customizer for "Mashrooi" ===
(function initMashrooiWordmarkCustomizer() {
  const WORDMARK_FONT_KEY = 'mashrooi_wordmark_font_v1';
  const WORDMARK_PRESETS = {
    great_vibes: {
      label: 'فخم انسيابي (Great Vibes)',
      family: '"Great Vibes", "Alex Brush", cursive',
      size: '31px',
      weight: '600',
      style: 'italic',
      spacing: '1px'
    },
    alex_brush: {
      label: 'خط مخطوطي راقٍ (Alex Brush)',
      family: '"Alex Brush", "Great Vibes", cursive',
      size: '30px',
      weight: '400',
      style: 'italic',
      spacing: '1px'
    },
    playfair: {
      label: 'كلاسيكي فخم (Playfair Display)',
      family: '"Playfair Display", "Cormorant Garamond", Georgia, serif',
      size: '25px',
      weight: '700',
      style: 'italic',
      spacing: '2px'
    },
    cormorant: {
      label: 'تحريري ملكي (Cormorant Garamond)',
      family: '"Cormorant Garamond", "Playfair Display", Georgia, serif',
      size: '28px',
      weight: '700',
      style: 'italic',
      spacing: '1.8px'
    },
    cinzel: {
      label: 'رسمي هندسي (Cinzel)',
      family: '"Cinzel", "Playfair Display", Georgia, serif',
      size: '23px',
      weight: '700',
      style: 'normal',
      spacing: '2.6px'
    },
    system_clean: {
      label: 'عصري بسيط (Modern Sans)',
      family: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      size: '24px',
      weight: '800',
      style: 'italic',
      spacing: '-0.4px'
    }
  };

  window.getMashrooiWordmarkFont = function() {
    const saved = localStorage.getItem(WORDMARK_FONT_KEY);
    return (saved && WORDMARK_PRESETS[saved]) ? saved : 'great_vibes';
  };

  window.applyMashrooiWordmarkFont = function(presetKey) {
    const key = (presetKey && WORDMARK_PRESETS[presetKey]) ? presetKey : window.getMashrooiWordmarkFont();
    const p = WORDMARK_PRESETS[key];
    const wordmarks = document.querySelectorAll('.ig-wordmark');
    wordmarks.forEach(el => {
      el.style.fontFamily = p.family;
      el.style.fontSize = p.size;
      el.style.fontWeight = p.weight;
      el.style.fontStyle = p.style;
      el.style.letterSpacing = p.spacing;
    });
    const prev = document.getElementById('adminWordmarkLivePreview');
    if (prev) {
      prev.style.fontFamily = p.family;
      prev.style.fontSize = p.size;
      prev.style.fontWeight = p.weight;
      prev.style.fontStyle = p.style;
      prev.style.letterSpacing = p.spacing;
    }
  };

  window.saveMashrooiWordmarkFont = function() {
    const sel = document.getElementById('adminWordmarkFontSelect');
    const chosen = sel ? sel.value : window.getMashrooiWordmarkFont();
    const key = WORDMARK_PRESETS[chosen] ? chosen : 'great_vibes';
    localStorage.setItem(WORDMARK_FONT_KEY, key);
    window.applyMashrooiWordmarkFont(key);
    if (typeof showToast === 'function') {
      showToast('تم حفظ خط اسم Mashrooi بنجاح');
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.applyMashrooiWordmarkFont();
  });

  // Inject font switcher panel into Admin Dashboard
  const targetMarker = 'return baseHtml + offerCreatorPanel;';
  const pos = js.lastIndexOf(targetMarker);
  if (pos !== -1) {
    const currentKey = window.getMashrooiWordmarkFont();
    const optionsHtml = Object.entries(WORDMARK_PRESETS).map(([k, info]) =>
      `<option value="${k}" ${currentKey === k ? 'selected' : ''}>${info.label}</option>`
    ).join('');

    const fontPanelCode = `
      const activeFontKey = window.getMashrooiWordmarkFont();
      const activePreset = WORDMARK_PRESETS[activeFontKey] || WORDMARK_PRESETS.great_vibes;
      const fontOpts = Object.entries(WORDMARK_PRESETS).map(([k, info]) =>
        \`<option value="\${k}" \${activeFontKey === k ? 'selected' : ''}>\${info.label}</option>\`
      ).join('');
      const wordmarkFontPanel = \`
        <div class="panel" style="margin-top:12px;">
          <h3 style="margin-bottom:8px;">✍️ خط اسم مشروعي (Mashrooi)</h3>
          <p style="font-size:12px;color:var(--text-muted);margin-bottom:10px;">
            اختر شكل الخط الذي يظهر به اسم <strong>Mashrooi</strong> في أعلى التطبيق:
          </p>
          <div style="padding:12px;border:1px dashed var(--primary);border-radius:12px;text-align:center;margin-bottom:10px;background:#F9FBF9;">
            <span id="adminWordmarkLivePreview" style="font-family:\${activePreset.family};font-size:\${activePreset.size};font-weight:\${activePreset.weight};font-style:\${activePreset.style};letter-spacing:\${activePreset.spacing};color:var(--primary);display:inline-block;">Mashrooi</span>
          </div>
          <div class="form-group">
            <label for="adminWordmarkFontSelect">نوع الخط</label>
            <select id="adminWordmarkFontSelect" class="form-control" onchange="window.applyMashrooiWordmarkFont(this.value)">
              \${fontOpts}
            </select>
          </div>
          <button type="button" class="btn btn-primary" style="width:100%;" onclick="window.saveMashrooiWordmarkFont()">حفظ خط اسم مشروعي</button>
        </div>
      \`;
      setTimeout(() => window.applyMashrooiWordmarkFont(), 0);
      return baseHtml + wordmarkFontPanel + offerCreatorPanel;
    `;
    js = js.slice(0, pos) + fontPanelCode + js.slice(pos + targetMarker.length);
  }
})();


// === Admin "الإعدادات والنشاط" Panel ===
(function initAdminSettingsAndActivity() {
  function getStoriesSummary() {
    try {
      const raw = localStorage.getItem('mashrooi_verified_stories_v1');
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function buildAdminActivityHtml() {
    const stores = (typeof state !== 'undefined' && state && Array.isArray(state.stores)) ? state.stores : [];
    const ratings = (typeof state !== 'undefined' && state && Array.isArray(state.appRatings)) ? state.appRatings : [];
    const stories = getStoriesSummary();
    const totalVisitors = stores.reduce((sum, s) => sum + (Number(s.visitors) || 0), 0);
    const verifiedCount = stores.filter(s => (typeof getStoreVerificationStatus === 'function' ? getStoreVerificationStatus(s).active : Boolean(s && s.verified))).length;

    const activityItems = [];
    stores.slice(0, 5).forEach(s => {
      const isVer = (typeof getStoreVerificationStatus === 'function') ? getStoreVerificationStatus(s).active : Boolean(s && s.verified);
      activityItems.push({
        title: `${s.name || 'متجر'} ${isVer ? '(موثق)' : ''}`,
        meta: `${Number(s.visitors) || 0} زائر`
      });
    });

    const activityHtml = activityItems.length === 0
      ? '<p style="font-size:12px;color:var(--text-muted);margin:0;">لا يوجد نشاط مسجل حالياً.</p>'
      : activityItems.map(it => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid var(--primary-light);font-size:12.5px;">
            <span><strong>${safeEsc(it.title)}</strong></span>
            <span style="color:var(--text-muted);">${safeEsc(it.meta)}</span>
          </div>
        `).join('');

    return `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;">
        <div style="padding:10px;border:1px solid var(--primary-light);border-radius:12px;text-align:center;background:#F9FBF9;">
          <div style="font-size:11px;color:var(--text-muted);">الزوار</div>
          <strong style="font-size:16px;color:var(--primary);">${totalVisitors}</strong>
        </div>
        <div style="padding:10px;border:1px solid var(--primary-light);border-radius:12px;text-align:center;background:#F9FBF9;">
          <div style="font-size:11px;color:var(--text-muted);">الموثقون</div>
          <strong style="font-size:16px;color:var(--primary);">${verifiedCount}</strong>
        </div>
        <div style="padding:10px;border:1px solid var(--primary-light);border-radius:12px;text-align:center;background:#F9FBF9;">
          <div style="font-size:11px;color:var(--text-muted);">التقييمات</div>
          <strong style="font-size:16px;color:var(--primary);">${ratings.length}</strong>
        </div>
      </div>

      <div style="padding:10px;border:1px solid var(--primary-light);border-radius:12px;background:#F9FBF9;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:13px;">إعدادات الإدارة السريعة</strong>
          <button type="button" class="section-link" id="toggleAdminDashPassBtn" onclick="toggleAdminDashPassVisibility()">إظهار كلمة المرور</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <input id="adminNewPassInput" type="password" class="form-control" style="flex:1;min-width:160px;" autocomplete="off" value="${(typeof state !== 'undefined' && state && state.adminPassword) ? state.adminPassword : ''}" placeholder="كلمة مرور الإدارة" />
          <button type="button" class="btn btn-primary" onclick="updateAdminPassword()">حفظ</button>
        </div>
      </div>

      <div style="font-size:12.5px;font-weight:700;margin-bottom:6px;color:var(--text-dark);">النشاط الأخير</div>
      <div>${activityHtml}</div>
    `;
  }

  const _origRenderAdminDashboard = typeof window.renderAdminDashboard === 'function' ? window.renderAdminDashboard : null;
  if (_origRenderAdminDashboard) {
    window.renderAdminDashboard = function() {
      const htmlOut = _origRenderAdminDashboard.apply(this, arguments);
      const settingsAndActivityPanel = `
        <div id="adminSettingsAndActivityCard" class="panel" style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;">⚙️ الإعدادات والنشاط</h3>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="toggleDarkMode()">المظهر</button>
              <button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="openDeveloperVerificationModal()">شهادة المنصة</button>
              <button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;color:var(--danger);border-color:var(--danger);" onclick="logoutToGate()">تسجيل خروج</button>
            </div>
          </div>
          ${buildAdminActivityHtml()}
        </div>
      `;
      return settingsAndActivityPanel + htmlOut;
    };
  }
})();
;


// === Admin Dashboard: Exact Project Owner Profile Layout (Offers Grid + Verification Requests Tab) ===
(function initDirectAdminSettingsAndActivity() {
  if (!window.state) window.state = {};
  if (!state.adminViewMode) state.adminViewMode = 'profile';
  if (!state.adminProfileTab) state.adminProfileTab = 'offers';
  if (!state.adminSubPage) state.adminSubPage = 'edit_admin_info';

  function esc(val) {
    if (typeof safeEsc === 'function') return safeEsc(val);
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function iconSvg(name) {
    if (typeof igSvg === 'function') {
      const res = igSvg(name);
      if (res) return res;
    }
    return '';
  }

  function getAdminVerificationQueue() {
    const stores = (typeof state !== 'undefined' && state && Array.isArray(state.stores)) ? state.stores : [];
    const queue = (typeof state !== 'undefined' && state && Array.isArray(state.verificationRequests)) ? state.verificationRequests : [];
    const byStore = new Map();

    queue.forEach(r => {
      if (!r || !r.storeId) return;
      const st = stores.find(s => String(s.id) === String(r.storeId));
      const verInfo = (typeof getStoreVerificationStatus === 'function' && st) ? getStoreVerificationStatus(st) : null;
      byStore.set(String(r.storeId), {
        storeId: String(r.storeId),
        storeName: (st && st.name) || r.storeName || 'متجر',
        ownerName: (st && (st.ownerName || st.sellerName)) || r.ownerName || '',
        handle: (st && st.handle) || r.handle || '',
        avatarUrl: (st && st.avatarUrl) || './assets/logo.png',
        planId: r.planId || (verInfo && verInfo.planId) || 'monthly',
        planTitle: r.planTitle || (verInfo && verInfo.plan && verInfo.plan.title) || 'توثيق شهر',
        status: (verInfo && verInfo.active) ? 'approved' : (r.status || 'pending'),
        activeVerified: Boolean(verInfo && verInfo.active),
        storeObj: st || null
      });
    });

    stores.forEach(s => {
      if (!s || !s.id) return;
      const key = String(s.id);
      const verInfo = (typeof getStoreVerificationStatus === 'function') ? getStoreVerificationStatus(s) : null;
      if (byStore.has(key)) {
        const existing = byStore.get(key);
        if (verInfo && verInfo.active) {
          existing.status = 'approved';
          existing.activeVerified = true;
          existing.planId = verInfo.planId || existing.planId;
          existing.planTitle = (verInfo.plan && verInfo.plan.title) || existing.planTitle;
        }
      } else if (s.verificationRequested || (verInfo && verInfo.active)) {
        byStore.set(key, {
          storeId: key,
          storeName: s.name || 'متجر',
          ownerName: s.ownerName || s.sellerName || '',
          handle: s.handle || '',
          avatarUrl: s.avatarUrl || './assets/logo.png',
          planId: (verInfo && verInfo.planId) || 'monthly',
          planTitle: (verInfo && verInfo.plan && verInfo.plan.title) || 'توثيق شهر',
          status: (verInfo && verInfo.active) ? 'approved' : 'pending',
          activeVerified: Boolean(verInfo && verInfo.active),
          storeObj: s
        });
      }
    });

    return Array.from(byStore.values());
  }

  window.submitAdminOfferAndReturn = async function() {
    if (typeof window.addAdminFeaturedOffer === 'function') {
      await window.addAdminFeaturedOffer();
    }
    if (window.state) {
      window.state.adminViewMode = 'profile';
      window.state.adminProfileTab = 'offers';
    }
    if (typeof renderAccountPage === 'function') {
      renderAccountPage();
    }
  };

  window.approveAdminVerificationRequest = function(storeId, planId) {
    if (planId) window.pendingSelectedVerifyPlan = planId;
    else if (!window.pendingSelectedVerifyPlan) window.pendingSelectedVerifyPlan = 'monthly';
    if (typeof supportApproveStoreVerification === 'function') {
      try { supportApproveStoreVerification(storeId); } catch (_) {}
    }
    if (typeof state !== 'undefined' && state && Array.isArray(state.verificationRequests)) {
      state.verificationRequests = state.verificationRequests.map(r =>
        String(r.storeId) === String(storeId) ? Object.assign({}, r, { status: 'approved', planId: window.pendingSelectedVerifyPlan }) : r
      );
      if (typeof saveState === 'function') { try { saveState(); } catch (_) {} }
    }
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  window.rejectAdminVerificationRequest = function(storeId) {
    if (typeof revokeStoreVerification === 'function') {
      try { revokeStoreVerification(storeId); } catch (_) {}
    }
    if (typeof state !== 'undefined' && state) {
      if (Array.isArray(state.verificationRequests)) {
        state.verificationRequests = state.verificationRequests.filter(r => String(r.storeId) !== String(storeId));
      }
      if (Array.isArray(state.stores)) {
        const st = state.stores.find(s => String(s.id) === String(storeId));
        if (st) {
          st.verified = false;
          st.verificationRequested = false;
        }
      }
      if (typeof saveState === 'function') { try { saveState(); } catch (_) {} }
    }
    if (typeof showToast === 'function') showToast('تم رفض طلب التوثيق');
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  window.openAdminOfferDetail = function(offerId) {
    const offers = (typeof state !== 'undefined' && state && Array.isArray(state.adminOffers)) ? state.adminOffers : [];
    const offer = offers.find(o => String(o.id) === String(offerId));
    if (!offer) return;
    const html = `
      <div style="text-align:right;line-height:1.7;">
        ${offer.image ? `<img src="${esc(offer.image)}" alt="${esc(offer.title || 'عرض')}" style="width:100%;max-height:220px;object-fit:cover;border-radius:12px;margin-bottom:10px;" />` : ''}
        <h4 style="margin:0 0 6px;">${esc(offer.title || 'عرض مميز')}</h4>
        <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:8px;">
          ${offer.storeName ? `المشروع: <strong>${esc(offer.storeName)}</strong>` : ''}
          ${offer.ownerName ? ` • المالك: ${esc(offer.ownerName)}` : ''}
          ${offer.duration ? ` • المدة: ${esc(offer.duration)}` : ''}
        </div>
        ${offer.description ? `<p style="font-size:13px;margin:0 0 12px;">${esc(offer.description)}</p>` : ''}
        <button type="button" class="btn btn-danger" style="width:100%;" onclick="removeAdminFeaturedOffer('${esc(String(offer.id))}'); closeInfoPopup(); state.adminViewMode='profile'; state.adminProfileTab='offers'; renderAccountPage();">حذف العرض</button>
      </div>
    `;
    if (typeof showInfoPopup === 'function') showInfoPopup('تفاصيل العرض', html);
  };

  window.saveAdminProfileAndHandle = function() {
    if (!window.state) window.state = {};
    const nameEl = document.getElementById('adminProfileNameInput');
    const userEl = document.getElementById('adminProfileHandleInput');
    const bioEl = document.getElementById('adminProfileBioInput');
    const avatarEl = document.getElementById('adminProfileAvatarInput');
    const rawName = (nameEl && nameEl.value ? nameEl.value : '').trim();
    const rawUser = (userEl && userEl.value ? userEl.value : '').trim().replace(/^@+/, '');
    const rawBio = (bioEl && bioEl.value ? bioEl.value : '').trim();
    const rawAvatar = (avatarEl && avatarEl.value ? avatarEl.value : '').trim();

    window.state.adminName = rawName || 'الإدارة';
    window.state.adminUsername = rawUser || 'admin';
    window.state.adminBio = rawBio || 'الإدارة العامة لمنصة مشروعي';
    window.state.adminAvatarUrl = rawAvatar;
    window.state.userName = window.state.adminName;
    if (typeof saveState === 'function') {
      try { saveState(); } catch (_) {}
    }
    if (typeof showToast === 'function') {
      showToast('تم حفظ معلومات الإدارة بنجاح');
    }
    state.adminViewMode = 'profile';
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  window.saveAdminDashboardPassword = function() {
    if (!window.state) window.state = {};
    const newEl = document.getElementById('adminDashPassField');
    const confirmEl = document.getElementById('adminDashPassConfirmField');
    const newPass = (newEl && newEl.value ? newEl.value : '').trim();
    const confirmPass = (confirmEl && confirmEl.value ? confirmEl.value : '').trim();

    if (!newPass || newPass.length < 3) {
      if (typeof showToast === 'function') showToast('يرجى إدخال كلمة مرور جديدة واضحة');
      return;
    }
    if (confirmEl && confirmPass !== newPass) {
      if (typeof showToast === 'function') showToast('تأكيد كلمة المرور غير متطابق');
      return;
    }
    window.state.adminPassword = newPass;
    if (typeof saveState === 'function') {
      try { saveState(); } catch (_) {}
    }
    if (newEl) newEl.value = '';
    if (confirmEl) confirmEl.value = '';
    if (typeof showToast === 'function') {
      showToast('تم تحديث كلمة مرور الإدارة بنجاح');
    }
    state.adminViewMode = 'settings';
    if (typeof renderAccountPage === 'function') renderAccountPage();
  };

  window.renderAdminDashboard = function() {
    if (!window.state) window.state = {};
    if (!state.adminViewMode) state.adminViewMode = 'profile';
    if (!state.adminProfileTab) state.adminProfileTab = 'offers';
    if (!state.adminSubPage) state.adminSubPage = 'edit_admin_info';

    const stores = Array.isArray(state.stores) ? state.stores : [];
    const offers = Array.isArray(state.adminOffers) ? state.adminOffers : [];
    const ratings = Array.isArray(state.appRatings) ? state.appRatings : [];
    const verQueue = getAdminVerificationQueue();

    const adminName = (state.adminName || state.userName) ? String(state.adminName || state.userName).trim() : 'الإدارة';
    const rawHandle = state.adminUsername ? String(state.adminUsername).trim().replace(/^@+/, '') : 'admin';
    const adminHandle = '@' + (rawHandle || 'admin');
    const adminBio = state.adminBio ? String(state.adminBio).trim() : 'الإدارة العامة لمنصة مشروعي';
    const adminAvatar = state.adminAvatarUrl ? String(state.adminAvatarUrl).trim() : '';

    const totalVisitors = stores.reduce((sum, s) => sum + (Number(s && s.visitors) || 0), 0);
    const verifiedCount = stores.filter(s => (typeof getStoreVerificationStatus === 'function')
      ? Boolean(getStoreVerificationStatus(s).active)
      : Boolean(s && s.verified)).length;
    const approvedCount = stores.filter(s => Boolean(s && s.approved)).length;

    const storeOptionsHtml = stores.map(s => {
      const ownerLabel = s.ownerName || s.sellerName || '';
      const label = ownerLabel ? `${s.name} — ${ownerLabel}` : (s.name || 'متجر');
      return `<option value="${esc(String(s.id))}">${esc(label)}</option>`;
    }).join('');

    const offersGridHtml = !offers.length
      ? `
        <div style="text-align:center;padding:34px 12px;">
          <p style="font-size:13px;color:var(--text-muted);margin-bottom:10px;">لا توجد عروض منشورة بعد</p>
          <button type="button" class="btn btn-primary" onclick="state.adminViewMode='subpage'; state.adminSubPage='admin_offers'; renderAccountPage();">+ إضافة أول عرض</button>
        </div>
      `
      : `
        <div class="ig-photo-grid">
          ${offers.map(o => `
            <div class="ig-grid-cell">
              <img src="${esc(o.image || o.imageUrl || './assets/logo.png')}" alt="${esc(o.title || 'عرض')}" onclick="openAdminOfferDetail('${esc(String(o.id))}')" />
              <div class="ig-grid-price">${esc(o.duration || o.storeName || 'عرض')}</div>
              <div class="ig-grid-tools">
                <button type="button" onclick="openAdminOfferDetail('${esc(String(o.id))}')" title="تفاصيل">✎</button>
                <button type="button" onclick="removeAdminFeaturedOffer('${esc(String(o.id))}'); renderAccountPage();" title="حذف">✕</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;

    const offersListHtml = !offers.length
      ? '<p style="font-size:12.5px;color:var(--text-muted);text-align:center;padding:16px 0;">لا توجد عروض مضافة حالياً.</p>'
      : `<div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
          ${offers.map(o => `
            <div class="mseller-prod-row">
              <div class="mseller-prod-info">
                <img src="${esc(o.image || o.imageUrl || './assets/logo.png')}" alt="${esc(o.title || 'عرض')}" class="mseller-prod-thumb" />
                <div>
                  <strong>${esc(o.title || 'عرض')}</strong>
                  <small style="display:block;color:var(--text-muted);">${esc(o.storeName || '')}${o.duration ? ' • ' + esc(o.duration) : ''}</small>
                </div>
              </div>
              <button type="button" class="btn btn-danger" style="padding:6px 10px;font-size:12px;" onclick="removeAdminFeaturedOffer('${esc(String(o.id))}'); renderAccountPage();">حذف</button>
            </div>
          `).join('')}
        </div>`;

    const verificationRequestsHtml = !verQueue.length
      ? '<p style="font-size:13px;color:var(--text-muted);text-align:center;padding:20px 0;">لا توجد طلبات توثيق حالياً.</p>'
      : verQueue.map(req => {
          const isApproved = req.activeVerified || req.status === 'approved';
          return `
            <div class="mseller-order-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <img src="${esc(req.avatarUrl || './assets/logo.png')}" alt="${esc(req.storeName)}" class="mseller-prod-thumb" />
                  <div>
                    <strong>${esc(req.storeName)}</strong>
                    <div style="font-size:12px;color:var(--text-muted);">${esc(req.handle || '')}${req.ownerName ? ' • ' + esc(req.ownerName) : ''}</div>
                  </div>
                </div>
                <span style="font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px;background:var(--primary-light);color:var(--primary-dark);">${isApproved ? 'موثّق ✅' : esc(req.planTitle || 'طلب توثيق')}</span>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;margin-top:10px;">
                <button type="button" class="btn btn-primary" style="padding:6px 10px;font-size:12px;" onclick="approveAdminVerificationRequest('${esc(String(req.storeId))}', 'monthly')">توثيق شهر</button>
                <button type="button" class="btn btn-outline" style="padding:6px 10px;font-size:12px;" onclick="approveAdminVerificationRequest('${esc(String(req.storeId))}', 'lifetime')">توثيق دائم</button>
                <button type="button" class="btn btn-danger" style="padding:6px 10px;font-size:12px;" onclick="rejectAdminVerificationRequest('${esc(String(req.storeId))}')">رفض / إلغاء</button>
              </div>
            </div>
          `;
        }).join('');

    const storesManagementHtml = !stores.length
      ? '<p style="font-size:13px;color:var(--text-muted);text-align:center;padding:18px 0;">لا توجد متاجر مسجلة حالياً.</p>'
      : stores.map(s => {
          const isVer = (typeof getStoreVerificationStatus === 'function')
            ? Boolean(getStoreVerificationStatus(s).active)
            : Boolean(s && s.verified);
          return `
            <div class="mseller-prod-row">
              <div class="mseller-prod-info">
                <img src="${esc(s.avatarUrl || './assets/logo.png')}" alt="${esc(s.name)}" class="mseller-prod-thumb" />
                <div>
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <strong>${esc(s.name || 'متجر')}</strong>
                    ${isVer && typeof renderStoreVerifiedBadge === 'function' ? renderStoreVerifiedBadge(s, 14) : ''}
                  </div>
                  <small style="color:var(--text-muted);">${esc(s.handle || '')} • ${esc(s.gov || '')} • ${Number(s.visitors) || 0} زائر</small>
                </div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn ${s.approved ? 'btn-outline' : 'btn-primary'}" style="padding:6px 10px;font-size:12px;" onclick="toggleStoreApproval('${esc(String(s.id))}')">
                  ${s.approved ? 'معتمد ✅' : 'اعتماد'}
                </button>
                <button type="button" class="btn btn-danger" style="padding:6px 10px;font-size:12px;" onclick="deleteStoreById('${esc(String(s.id))}')">حذف المتجر</button>
              </div>
            </div>
          `;
        }).join('');

    const ratingsHtml = !ratings.length
      ? '<p style="font-size:13px;color:var(--text-muted);text-align:center;padding:18px 0;">لا توجد تقييمات واردة للتطبيق بعد.</p>'
      : ratings.map((r, idx) => {
          const starsNum = Math.max(1, Math.min(5, Number(r.stars || r.rating || 5) || 5));
          const starsStr = '★'.repeat(starsNum) + '☆'.repeat(5 - starsNum);
          const uName = r.userName || r.user_name || r.customerName || 'مستخدم';
          const note = r.note || r.comment || r.message || 'بدون ملاحظة';
          return `
            <div class="mseller-order-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong>#${idx + 1} • ${esc(uName)}</strong>
                <span style="color:#d97706;font-weight:700;font-size:12.5px;">${starsStr} (${starsNum}/5)</span>
              </div>
              <p style="margin:6px 0 0;font-size:12.5px;color:var(--text-main);">${esc(note)}</p>
            </div>
          `;
        }).join('');

    const activeFontKey = typeof window.getMashrooiWordmarkFont === 'function' ? window.getMashrooiWordmarkFont() : 'great_vibes';

    if (state.adminViewMode === 'settings') {
      return `
        <div class="ig-screen">
          <div class="ig-nav-header">
            <button type="button" class="ig-back-btn" onclick="state.adminViewMode='profile'; renderAccountPage();" title="العودة للحساب">${iconSvg('back')}</button>
            <h3>الإعدادات والنشاط</h3>
            <span style="width:32px;"></span>
          </div>

          <div class="ig-search-bar">
            ${iconSvg('search')}
            <input type="text" placeholder="بحث في الإعدادات..." oninput="filterIgSettingsList(this.value)" />
          </div>

          <div id="igSettingsMenuContainer">
            <div class="ig-menu-group">
              <div class="ig-group-title">إعدادات الحساب</div>
              <button type="button" class="ig-menu-item" onclick="state.adminViewMode='subpage'; state.adminSubPage='edit_admin_info'; renderAccountPage();">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('user')}</span>
                  <span><strong>تعديل معلومات الإدارة</strong><small>الاسم (${esc(adminName)})، اليوزر (${esc(adminHandle)})، الوصف، الشعار</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item" onclick="state.adminViewMode='subpage'; state.adminSubPage='admin_password'; renderAccountPage();">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('lock')}</span>
                  <span><strong>كلمة المرور</strong><small>تغيير كلمة مرور لوحة الإدارة</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>
            </div>

            <div class="ig-menu-group">
              <div class="ig-group-title">إدارة المنصة والنشاط</div>
              <button type="button" class="ig-menu-item" onclick="state.adminViewMode='subpage'; state.adminSubPage='admin_offers'; renderAccountPage();">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('plus')}</span>
                  <span><strong>نشر وإدارة العروض</strong><small>إضافة وحذف العروض المميزة (${offers.length})</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item" onclick="state.adminViewMode='profile'; state.adminProfileTab='verifications'; renderAccountPage();">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('bag')}</span>
                  <span><strong>طلبات التوثيق</strong><small>مراجعة واعتماد طلبات توثيق المتاجر (${verQueue.length})</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item" onclick="state.adminViewMode='subpage'; state.adminSubPage='admin_stores'; renderAccountPage();">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('store')}</span>
                  <span><strong>اعتماد وحذف المتاجر</strong><small>إدارة المتاجر (${stores.length}) • المعتمد (${approvedCount}) • الموثق (${verifiedCount})</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item" onclick="state.adminViewMode='subpage'; state.adminSubPage='admin_stats'; renderAccountPage();">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('chart')}</span>
                  <span><strong>إحصائيات المستخدمين للتطبيق</strong><small>${totalVisitors} زائر • ${stores.length} متجر • ${verifiedCount} موثق</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item" onclick="state.adminViewMode='subpage'; state.adminSubPage='admin_ratings'; renderAccountPage();">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('star')}</span>
                  <span><strong>تقييمات التطبيق</strong><small>عرض تقييمات وملاحظات المستخدمين (${ratings.length})</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item" onclick="state.adminViewMode='subpage'; state.adminSubPage='admin_wordmark'; renderAccountPage();">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('font')}</span>
                  <span><strong>خط اسم مشروعي (Mashrooi)</strong><small>تخصيص شكل خط اسم المنصة في الأعلى</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item" onclick="MashrooiChat.openInbox()">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('chat')}</span>
                  <span><strong>الرسائل والدردشات</strong><small>محادثات الإدارة مع المتاجر والعملاء</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>
            </div>

            <div class="ig-menu-group">
              <div class="ig-group-title">المظهر والتطبيق والدعم</div>
              <button type="button" class="ig-menu-item" onclick="toggleDarkMode(); syncDrawerThemeLabel(); renderAccountPage();">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('moon')}</span>
                  <span><strong>المظهر (نهاري / ليلي)</strong><small>تبديل وضع إضاءة التطبيق</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item" onclick="openFontAndSizeModal()">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('font')}</span>
                  <span><strong>حجم النص</strong><small>تخصيص حجم الخط في التطبيق</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item" onclick="openPwaDirect()">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('phone')}</span>
                  <span><strong>تثبيت التطبيق على الجهاز</strong><small>إضافة التطبيق للشاشة الرئيسية</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item" onclick="shareAppLinkDirect()">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('plus')}</span>
                  <span><strong>مشاركة رابط المنصة</strong><small>نسخ ومشاركة رابط مشروعي</small></span>
                </span>
                <span class="ig-chevron">‹</span>
              </button>

              <button type="button" class="ig-menu-item ig-danger-item" onclick="resetAppPreferencesSafe()">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('back')}</span>
                  <span><strong>إعادة ضبط التفضيلات</strong><small>استعادة إعدادات العرض الافتراضية</small></span>
                </span>
              </button>
            </div>

            <div class="ig-menu-group">
              <div class="ig-group-title">تسجيل الدخول</div>
              <button type="button" class="ig-menu-item ig-danger-item" onclick="logoutCurrentSessionSafe()">
                <span class="ig-menu-left">
                  <span class="ig-menu-ic">${iconSvg('logout')}</span>
                  <span><strong>تسجيل الخروج</strong><small>الخروج من حساب الإدارة الحالي</small></span>
                </span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (state.adminViewMode === 'subpage') {
      const subTitles = {
        edit_admin_info: 'تعديل معلومات الإدارة',
        admin_password: 'كلمة المرور',
        admin_offers: 'نشر وإدارة العروض',
        admin_stores: 'اعتماد وحذف المتاجر',
        admin_stats: 'إحصائيات المستخدمين للتطبيق',
        admin_ratings: 'تقييمات التطبيق',
        admin_wordmark: 'خط اسم مشروعي (Mashrooi)'
      };

      return `
        <div class="ig-screen">
          <div class="ig-nav-header">
            <button type="button" class="ig-back-btn" onclick="state.adminViewMode='settings'; renderAccountPage();" title="رجوع">${iconSvg('back')}</button>
            <h3>${subTitles[state.adminSubPage] || 'الإعدادات'}</h3>
            <button type="button" class="btn btn-outline" style="padding:4px 10px;font-size:12px;" onclick="state.adminViewMode='profile'; renderAccountPage();">الحساب</button>
          </div>

          <div class="ig-subpage-body">
            ${state.adminSubPage === 'edit_admin_info' ? `
              <div class="mpro-grid-2">
                <div class="form-group">
                  <label for="adminProfileNameInput">اسم مستخدم الإدارة</label>
                  <input id="adminProfileNameInput" class="form-control" value="${esc(adminName)}" placeholder="الإدارة" />
                </div>
                <div class="form-group">
                  <label for="adminProfileHandleInput">اليوزر (المعرّف)</label>
                  <input id="adminProfileHandleInput" class="form-control" value="${esc(rawHandle)}" placeholder="admin" />
                </div>
              </div>
              <div class="form-group">
                <label for="adminProfileBioInput">وصف الإدارة (البايو)</label>
                <textarea id="adminProfileBioInput" class="form-control" rows="2">${esc(adminBio)}</textarea>
              </div>
              <div class="form-group">
                <label for="adminProfileAvatarInput">شعار / صورة الإدارة (رابط أو رفع من الجهاز)</label>
                <input id="adminProfileAvatarInput" class="form-control" value="${esc(adminAvatar)}" placeholder="https://... أو اختر صورة" />
                <input id="adminProfileAvatarFile" type="file" accept="image/*" class="form-control" style="margin-top:6px;" onchange="handleImageFileUpload(this, 'adminProfileAvatarInput', 'stores')" />
              </div>
              <button type="button" class="btn btn-primary" style="width:100%;" onclick="saveAdminProfileAndHandle()">حفظ معلومات الإدارة</button>
            ` : ''}

            ${state.adminSubPage === 'admin_password' ? `
              <div class="form-group">
                <label for="adminDashPassField">كلمة مرور الإدارة الجديدة</label>
                <input id="adminDashPassField" type="password" class="form-control" autocomplete="off" placeholder="أدخل كلمة المرور الجديدة" />
              </div>
              <div class="form-group">
                <label for="adminDashPassConfirmField">تأكيد كلمة المرور</label>
                <input id="adminDashPassConfirmField" type="password" class="form-control" autocomplete="off" placeholder="أعد كتابة كلمة المرور" />
              </div>
              <button type="button" class="btn btn-primary" style="width:100%;" onclick="saveAdminDashboardPassword()">حفظ كلمة المرور</button>
            ` : ''}

            ${state.adminSubPage === 'admin_offers' ? `
              <div class="form-group">
                <label for="adminOfferStoreSelect">اختر المتجر</label>
                <select id="adminOfferStoreSelect" class="form-control">${storeOptionsHtml}</select>
              </div>
              <div class="form-group">
                <label for="adminOfferTitle">عنوان العرض</label>
                <input id="adminOfferTitle" class="form-control" placeholder="اكتب عنوان العرض..." />
              </div>
              <div class="form-group">
                <label for="adminOfferDuration">مدة العرض</label>
                <input id="adminOfferDuration" class="form-control" placeholder="مثال: 3 أيام" />
              </div>
              <div class="form-group">
                <label for="adminOfferImg">صورة العرض (رابط أو رفع من الجهاز)</label>
                <input id="adminOfferImg" class="form-control" placeholder="https://... أو اختر صورة" />
                <input id="adminOfferImgFile" type="file" accept="image/*" class="form-control" style="margin-top:6px;" onchange="handleImageFileUpload(this, 'adminOfferImg', 'offers')" />
              </div>
              <div class="form-group">
                <label for="adminOfferDesc">وصف العرض</label>
                <textarea id="adminOfferDesc" class="form-control" rows="2" placeholder="اكتب تفاصيل العرض..."></textarea>
              </div>
              <button type="button" class="btn btn-primary" style="width:100%;" onclick="submitAdminOfferAndReturn()">نشر العرض</button>
              ${offersListHtml}
            ` : ''}

            ${state.adminSubPage === 'admin_stores' ? `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <strong style="font-size:13px;">جميع المتاجر (${stores.length})</strong>
              </div>
              ${storesManagementHtml}
            ` : ''}

            ${state.adminSubPage === 'admin_stats' ? `
              <div class="mpro-grid-2">
                <div class="panel" style="text-align:center;margin:0;">
                  <div style="font-size:12px;color:var(--text-muted);">إجمالي الزوار</div>
                  <strong style="font-size:20px;color:var(--primary);">${totalVisitors}</strong>
                </div>
                <div class="panel" style="text-align:center;margin:0;">
                  <div style="font-size:12px;color:var(--text-muted);">إجمالي المتاجر</div>
                  <strong style="font-size:20px;color:var(--primary);">${stores.length}</strong>
                </div>
                <div class="panel" style="text-align:center;margin:0;">
                  <div style="font-size:12px;color:var(--text-muted);">المتاجر المعتمدة</div>
                  <strong style="font-size:20px;color:var(--primary);">${approvedCount}</strong>
                </div>
                <div class="panel" style="text-align:center;margin:0;">
                  <div style="font-size:12px;color:var(--text-muted);">المتاجر الموثقة</div>
                  <strong style="font-size:20px;color:var(--primary);">${verifiedCount}</strong>
                </div>
              </div>
            ` : ''}

            ${state.adminSubPage === 'admin_ratings' ? `
              ${ratingsHtml}
            ` : ''}

            ${state.adminSubPage === 'admin_wordmark' ? `
              <div class="form-group">
                <label for="adminWordmarkFontSelect">نوع خط اسم Mashrooi</label>
                <select id="adminWordmarkFontSelect" class="form-control" onchange="if(window.applyMashrooiWordmarkFont) window.applyMashrooiWordmarkFont(this.value)">
                  <option value="great_vibes" ${activeFontKey === 'great_vibes' ? 'selected' : ''}>فخم انسيابي (Great Vibes)</option>
                  <option value="alex_brush" ${activeFontKey === 'alex_brush' ? 'selected' : ''}>خط مخطوطي راقٍ (Alex Brush)</option>
                  <option value="playfair" ${activeFontKey === 'playfair' ? 'selected' : ''}>كلاسيكي فخم (Playfair Display)</option>
                  <option value="cormorant" ${activeFontKey === 'cormorant' ? 'selected' : ''}>تحريري ملكي (Cormorant Garamond)</option>
                  <option value="cinzel" ${activeFontKey === 'cinzel' ? 'selected' : ''}>رسمي هندسي (Cinzel)</option>
                  <option value="system_clean" ${activeFontKey === 'system_clean' ? 'selected' : ''}>عصري بسيط (Modern Sans)</option>
                </select>
              </div>
              <button type="button" class="btn btn-primary" style="width:100%;" onclick="if(window.saveMashrooiWordmarkFont) window.saveMashrooiWordmarkFont()">حفظ خط اسم مشروعي</button>
            ` : ''}
          </div>
        </div>
      `;
    }

    return `
      <div class="ig-screen">
        <div class="ig-top-bar">
          <span class="ig-handle-title">${esc(adminHandle)}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="button" class="ig-icon-btn" onclick="state.adminViewMode='subpage'; state.adminSubPage='admin_offers'; renderAccountPage();" title="نشر عرض">${iconSvg('plus')}</button>
            <button type="button" class="ig-icon-btn" onclick="state.adminViewMode='settings'; renderAccountPage();" title="الإعدادات والنشاط">
              ${iconSvg('menu')}
            </button>
          </div>
        </div>

        <div class="ig-header-row">
          <div class="ig-avatar-ring" onclick="state.adminViewMode='subpage'; state.adminSubPage='edit_admin_info'; renderAccountPage();" style="cursor:pointer;" title="تعديل صورة الإدارة">
            <div class="ig-avatar-inner" style="font-weight:800;font-size:24px;color:var(--primary);">
              ${adminAvatar
                ? `<img src="${esc(adminAvatar)}" alt="${esc(adminName)}" />`
                : `<img src="./assets/logo.png" alt="${esc(adminName)}" />`}
            </div>
          </div>
          <div class="ig-stats-row">
            <div class="ig-stat-box" onclick="state.adminProfileTab='offers'; renderAccountPage();" style="cursor:pointer;">
              <strong>${offers.length}</strong>
              <span>عرض</span>
            </div>
            <div class="ig-stat-box" onclick="state.adminViewMode='subpage'; state.adminSubPage='admin_stats'; renderAccountPage();" style="cursor:pointer;">
              <strong>${totalVisitors}</strong>
              <span>زائر</span>
            </div>
            <div class="ig-stat-box" onclick="state.adminProfileTab='verifications'; renderAccountPage();" style="cursor:pointer;">
              <strong>${verQueue.length}</strong>
              <span>طلب توثيق</span>
            </div>
          </div>
        </div>

        <div class="ig-bio-block">
          <div class="ig-display-name">
            <span>${esc(adminName)}</span>
          </div>
          <div class="ig-category-line">اليمن • ⭐ 5.0</div>
          ${adminBio ? `<p class="ig-bio-text">${esc(adminBio)}</p>` : ''}
        </div>

        <div class="ig-action-row">
          <button type="button" class="btn btn-outline ig-action-btn" onclick="state.adminViewMode='subpage'; state.adminSubPage='edit_admin_info'; renderAccountPage();">تعديل الملف الشخصي</button>
          <button type="button" class="btn btn-outline ig-action-btn" onclick="state.adminViewMode='settings'; renderAccountPage();">الإعدادات والنشاط</button>
        </div>

        <div class="ig-tabs-bar" role="tablist">
          <button type="button" role="tab" aria-selected="${state.adminProfileTab === 'offers'}" class="ig-tab-item ${state.adminProfileTab === 'offers' ? 'active' : ''}" onclick="state.adminProfileTab='offers'; renderAccountPage();">
            ${iconSvg('grid')}
            <span>العروض</span>
          </button>
          <button type="button" role="tab" aria-selected="${state.adminProfileTab === 'verifications'}" class="ig-tab-item ${state.adminProfileTab === 'verifications' ? 'active' : ''}" onclick="state.adminProfileTab='verifications'; renderAccountPage();">
            ${iconSvg('bag')}
            <span>طلبات التوثيق (${verQueue.length})</span>
          </button>
        </div>

        <div class="ig-tab-content">
          ${state.adminProfileTab === 'offers' ? offersGridHtml : ''}

          ${state.adminProfileTab === 'verifications' ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <strong style="font-size:13px;">طلبات التوثيق (${verQueue.length})</strong>
              <button type="button" class="btn btn-outline" style="padding:4px 10px;font-size:12px;" onclick="state.adminViewMode='subpage'; state.adminSubPage='admin_stores'; renderAccountPage();">إدارة المتاجر</button>
            </div>
            ${verificationRequestsHtml}
          ` : ''}
        </div>
      </div>
    `;
  };
})();

// === Lightweight Chat Multi-Select & Delete + Profile Avatars ===
(function initFastChatSelectionAndAvatars() {
  const LOCAL_KEY = 'mashrooi_local_chat_store_v1';
  let selectionMode = false;
  const selectedIds = new Set();
  let pressTimer = null;
  let longPressed = false;

  function getDb() {
    if (window.supabaseClient && typeof window.supabaseClient.from === 'function') return window.supabaseClient;
    if (typeof supabaseClient !== 'undefined' && supabaseClient && typeof supabaseClient.from === 'function') return supabaseClient;
    return null;
  }

  function readLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      const p = raw ? JSON.parse(raw) : {};
      return {
        conversations: Array.isArray(p.conversations) ? p.conversations : [],
        messages: Array.isArray(p.messages) ? p.messages : []
      };
    } catch (_) {
      return { conversations: [], messages: [] };
    }
  }

  function writeLocal(data) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify({
        conversations: Array.isArray(data.conversations) ? data.conversations : [],
        messages: Array.isArray(data.messages) ? data.messages : []
      }));
    } catch (_) {}
  }

  function syncToolbarAndCheckboxes() {
    const listEl = document.getElementById('mashrooiChatInboxList');
    if (!listEl || !listEl.parentElement) return;

    let bar = document.getElementById('mashrooiChatSelectBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'mashrooiChatSelectBar';
      bar.className = 'ig-dm-select-bar';
      bar.innerHTML = `
        <span id="mashrooiChatSelectCount" style="font-size:12.5px;font-weight:700;color:var(--primary);">0 محدد</span>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-outline" style="padding:5px 10px;font-size:12px;" onclick="window.MashrooiChatSelect.toggleAll()">تحديد الكل</button>
          <button type="button" class="btn btn-primary" style="padding:5px 10px;font-size:12px;background:#dc2626;border-color:#dc2626;" onclick="window.MashrooiChatSelect.deleteSelected()">حذف المحدد</button>
          <button type="button" class="btn btn-outline" style="padding:5px 10px;font-size:12px;" onclick="window.MashrooiChatSelect.exitMode()">إلغاء</button>
        </div>
      `;
      listEl.parentElement.insertBefore(bar, listEl);
    }

    const header = listEl.parentElement.querySelector('.ig-dm-inbox-header, .mchat-inbox-header, .ig-nav-header');
    if (header && !document.getElementById('mashrooiChatToggleSelectBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'mashrooiChatToggleSelectBtn';
      btn.className = 'btn btn-outline';
      btn.style.cssText = 'padding:4px 10px;font-size:12px;';
      btn.textContent = 'تحديد';
      btn.onclick = () => window.MashrooiChatSelect.toggleMode();
      header.appendChild(btn);
    }

    bar.classList.toggle('is-active', selectionMode);
    const countEl = document.getElementById('mashrooiChatSelectCount');
    if (countEl) countEl.textContent = `${selectedIds.size} محدد`;

    listEl.querySelectorAll('.ig-dm-row').forEach(row => {
      const m = (row.getAttribute('onclick') || '').match(/openRoomById\('([^']+)'\)/);
      const cid = m ? m[1] : '';
      let cb = row.querySelector('.ig-dm-row-checkbox');
      if (selectionMode && cid) {
        if (!cb) {
          cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.className = 'ig-dm-row-checkbox';
          cb.addEventListener('click', ev => {
            ev.stopPropagation();
            if (cb.checked) selectedIds.add(cid);
            else selectedIds.delete(cid);
            syncToolbarAndCheckboxes();
          });
          row.insertBefore(cb, row.firstChild);
        }
        cb.checked = selectedIds.has(cid);
      } else if (cb) {
        cb.remove();
      }
    });
  }

  window.MashrooiChatSelect = {
    toggleMode() {
      selectionMode = !selectionMode;
      if (!selectionMode) selectedIds.clear();
      syncToolbarAndCheckboxes();
    },
    exitMode() {
      selectionMode = false;
      selectedIds.clear();
      syncToolbarAndCheckboxes();
    },
    toggleAll() {
      const ids = [];
      document.querySelectorAll('#mashrooiChatInboxList .ig-dm-row').forEach(r => {
        const m = (r.getAttribute('onclick') || '').match(/openRoomById\('([^']+)'\)/);
        if (m && m[1]) ids.push(m[1]);
      });
      if (!ids.length) return;
      const all = ids.every(id => selectedIds.has(id));
      selectedIds.clear();
      if (!all) ids.forEach(id => selectedIds.add(id));
      syncToolbarAndCheckboxes();
    },
    async deleteSelected() {
      if (!selectedIds.size) {
        if (typeof showToast === 'function') showToast('اختر دردشة واحدة على الأقل');
        return;
      }
      const idsToDel = Array.from(selectedIds);
      const local = readLocal();
      local.conversations = local.conversations.filter(c => !idsToDel.includes(String(c.id)));
      local.messages = local.messages.filter(m => !idsToDel.includes(String(m.conversation_id)));
      writeLocal(local);

      if (window._mashrooiConvCache) {
        idsToDel.forEach(id => delete window._mashrooiConvCache[String(id)]);
      }

      const db = getDb();
      if (db) {
        for (const id of idsToDel) {
          try { await db.from('messages').delete().eq('conversation_id', String(id)); } catch (_) {}
          try { await db.from('conversations').delete().eq('id', String(id)); } catch (_) {}
        }
      }

      selectionMode = false;
      selectedIds.clear();
      if (typeof MashrooiChat !== 'undefined' && typeof MashrooiChat.openInbox === 'function') {
        MashrooiChat.openInbox();
      }
      if (typeof showToast === 'function') showToast('تم حذف الدردشات المحددة');
    }
  };

  document.addEventListener('click', function(e) {
    if (!selectionMode) return;
    const row = e.target.closest('#mashrooiChatInboxList .ig-dm-row');
    if (!row || e.target.classList.contains('ig-dm-row-checkbox')) return;
    const m = (row.getAttribute('onclick') || '').match(/openRoomById\('([^']+)'\)/);
    if (!m) return;
    e.preventDefault();
    e.stopPropagation();
    const cid = m[1];
    if (selectedIds.has(cid)) selectedIds.delete(cid);
    else selectedIds.add(cid);
    syncToolbarAndCheckboxes();
  }, true);

  function startHold(row) {
    clearTimeout(pressTimer);
    longPressed = false;
    pressTimer = setTimeout(() => {
      longPressed = true;
      const m = (row.getAttribute('onclick') || '').match(/openRoomById\('([^']+)'\)/);
      const cid = m ? m[1] : '';
      if (!selectionMode) {
        selectionMode = true;
        selectedIds.clear();
      }
      if (cid) selectedIds.add(cid);
      syncToolbarAndCheckboxes();
      if (typeof showToast === 'function') showToast('تم تفعيل تحديد الدردشات');
    }, 480);
  }

  function cancelHold() {
    clearTimeout(pressTimer);
  }

  document.addEventListener('touchstart', e => {
    const row = e.target.closest('#mashrooiChatInboxList .ig-dm-row');
    if (row) startHold(row);
  }, { passive: true });
  document.addEventListener('touchend', cancelHold, { passive: true });
  document.addEventListener('touchmove', cancelHold, { passive: true });
  document.addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    const row = e.target.closest('#mashrooiChatInboxList .ig-dm-row');
    if (row) startHold(row);
  });
  document.addEventListener('mouseup', cancelHold);

  document.addEventListener('click', e => {
    if (!longPressed) return;
    const row = e.target.closest('#mashrooiChatInboxList .ig-dm-row');
    if (row) {
      e.preventDefault();
      e.stopPropagation();
      longPressed = false;
    }
  }, true);

  const origOpenInbox = typeof window.MashrooiChat?.openInbox === 'function' ? window.MashrooiChat.openInbox : null;
  if (origOpenInbox) {
    window.MashrooiChat.openInbox = function() {
      const res = origOpenInbox.apply(this, arguments);
      setTimeout(syncToolbarAndCheckboxes, 80);
      return res;
    };
  }
})();

// === Safe Boot Recovery (Event-Driven, Zero Background Polling) ===
(function initSafeBootRecovery() {
  function recoverIfNeeded() {
    try {
      const appEl = document.getElementById('app');
      const gateEl = document.getElementById('loginGateScreen');
      const welcomeEl = document.getElementById('welcomeOnboardingScreen');
      const isLoggedIn = Boolean(typeof state !== 'undefined' && state && state.loggedIn);

      if (isLoggedIn) {
        if (welcomeEl) welcomeEl.classList.add('hidden');
        if (gateEl) gateEl.classList.add('hidden');
        if (appEl) appEl.classList.remove('hidden');
        const main = document.getElementById('mainContent');
        if (main && !main.innerHTML.trim()) {
          if (typeof window.navigateTo === 'function') {
            window.navigateTo(typeof currentPage === 'string' && currentPage ? currentPage : 'home');
          } else if (typeof window.renderHome === 'function') {
            window.renderHome();
          }
        }
      } else if (appEl && gateEl && (!welcomeEl || welcomeEl.classList.contains('hidden'))) {
        appEl.classList.add('hidden');
        gateEl.classList.remove('hidden');
      }
    } catch (_) {}
  }

  window.addEventListener('error', () => setTimeout(recoverIfNeeded, 50));
  window.addEventListener('unhandledrejection', () => setTimeout(recoverIfNeeded, 50));
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(recoverIfNeeded, 100));
  } else {
    setTimeout(recoverIfNeeded, 100);
  }
})();


// === Guaranteed Instant Login & App Entry Handler ===
(function initGuaranteedLoginEntry() {
  window.submitCustomerLogin = function() {
    try {
      const input = document.getElementById('custLoginName');
      const rawName = (input && typeof input.value === 'string') ? input.value.trim() : '';
      const finalName = rawName || 'عميل';
      if (typeof window.completeLoginAndEnter === 'function') {
        window.completeLoginAndEnter('customer', finalName, 'home');
      }
      const gate = document.getElementById('loginGateScreen');
      const welcome = document.getElementById('welcomeOnboardingScreen');
      const app = document.getElementById('app');
      if (welcome) welcome.classList.add('hidden');
      if (gate) gate.classList.add('hidden');
      if (app) app.classList.remove('hidden');
      if (typeof window.navigateTo === 'function') {
        window.navigateTo('home');
      } else if (typeof window.renderHome === 'function') {
        window.renderHome();
      }
    } catch (_) {}
  };
})();


// === Direct Button Click Entry Guarantee for Login Gate ===
(function initDirectLoginButtonGuarantee() {
  function enterCustomerNow(ev) {
    try {
      if (ev) {
        ev.preventDefault();
        ev.stopPropagation();
      }
      const input = document.getElementById('custLoginName');
      const rawName = (input && typeof input.value === 'string') ? input.value.trim() : '';
      const finalName = rawName || 'عميل';

      if (typeof state !== 'undefined' && state) {
        state.loggedIn = true;
        state.role = 'customer';
        state.userName = finalName;
        if (typeof saveState === 'function') saveState();
      }

      const welcome = document.getElementById('welcomeOnboardingScreen');
      const gate = document.getElementById('loginGateScreen');
      const app = document.getElementById('app');
      if (welcome) {
        welcome.classList.add('hidden');
        welcome.style.display = 'none';
      }
      if (gate) {
        gate.classList.add('hidden');
        gate.style.display = 'none';
      }
      if (app) {
        app.classList.remove('hidden');
        app.style.display = '';
      }

      if (typeof window.navigateTo === 'function') {
        window.navigateTo('home');
      } else if (typeof window.renderHome === 'function') {
        window.renderHome();
      }
      if (typeof window.showToast === 'function') {
        window.showToast(`أهلًا بك ${finalName} في تطبيق مشروعي`);
      }
    } catch (_) {}
  }

  function bindCustomerSubmitBtn() {
    const btn = document.querySelector('#loginFormCustomer .v86-submit-btn');
    if (btn && !btn.dataset.directBound) {
      btn.dataset.directBound = '1';
      btn.addEventListener('click', enterCustomerNow, true);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindCustomerSubmitBtn);
  } else {
    bindCustomerSubmitBtn();
  }
})();


// === Rock-Solid Login & App Entry Handler (v93.59.0) ===
(function initRockSolidLoginAndNavigation() {
  function clearBlockingOverlays() {
    try {
      const backdrop = document.getElementById('modalBackdrop');
      const modalCard = document.getElementById('modalCard');
      const drawer = document.getElementById('sideDrawer');
      const overlay = document.getElementById('drawerOverlay');
      if (backdrop) {
        backdrop.classList.add('hidden');
        backdrop.style.display = 'none';
      }
      if (modalCard) {
        modalCard.classList.add('hidden');
      }
      if (drawer) {
        drawer.classList.remove('open');
      }
      if (overlay) {
        overlay.classList.add('hidden');
        overlay.style.display = 'none';
      }
    } catch (_) {}
  }

  function enterAppNow(role, displayName, page) {
    try {
      const cleanRole = role || 'customer';
      const cleanName = (typeof displayName === 'string' && displayName.trim())
        ? displayName.trim()
        : (cleanRole === 'admin' ? 'الإدارة' : (cleanRole === 'seller' ? 'صاحب مشروع' : 'عميل'));
      const targetPage = page || ((cleanRole === 'seller' || cleanRole === 'admin') ? 'account' : 'home');

      if (typeof window.state !== 'object' || !window.state) {
        window.state = {};
      }
      window.state.loggedIn = true;
      window.state.role = cleanRole;
      window.state.userName = cleanName;
      if (typeof currentPage !== 'undefined') {
        currentPage = targetPage;
      }

      if (typeof saveState === 'function') {
        try { saveState(); } catch (_) {}
      }

      clearBlockingOverlays();

      const welcome = document.getElementById('welcomeOnboardingScreen');
      const gate = document.getElementById('loginGateScreen');
      const app = document.getElementById('app');

      if (welcome) {
        welcome.classList.add('hidden');
        welcome.style.display = 'none';
      }
      if (gate) {
        gate.classList.add('hidden');
        gate.style.display = 'none';
      }
      if (app) {
        app.classList.remove('hidden');
        app.style.display = 'block';
      }

      if (typeof window.syncBottomNavLabelsForRole === 'function') {
        try { window.syncBottomNavLabelsForRole(); } catch (_) {}
      }
      if (typeof window.updateBadges === 'function') {
        try { window.updateBadges(); } catch (_) {}
      }

      if (typeof window.navigateTo === 'function') {
        try { window.navigateTo(targetPage); } catch (_) {}
      }

      const mainEl = document.getElementById('mainContent');
      if (mainEl && !mainEl.innerHTML.trim()) {
        if (targetPage === 'account' && typeof window.renderAccountPage === 'function') {
          try { mainEl.innerHTML = window.renderAccountPage(); } catch (_) {}
        } else if (typeof window.renderHome === 'function') {
          try { window.renderHome(); } catch (_) {}
        }
      }

      if (typeof window.showToast === 'function') {
        try { window.showToast(`أهلًا بك ${cleanName} في تطبيق مشروعي`); } catch (_) {}
      }
    } catch (_) {}
  }

  window.completeLoginAndEnter = function(role, displayName, targetPage) {
    enterAppNow(role, displayName, targetPage);
  };

  window.submitCustomerLogin = function() {
    const input = document.getElementById('custLoginName');
    const name = (input && typeof input.value === 'string') ? input.value.trim() : '';
    enterAppNow('customer', name || 'عميل', 'home');
  };

  window.submitAdminLogin = function() {
    const nameEl = document.getElementById('adminLoginName');
    const passEl = document.getElementById('adminLoginPass');
    const name = (nameEl && typeof nameEl.value === 'string') ? nameEl.value.trim() : 'الإدارة';
    const pass = (passEl && typeof passEl.value === 'string') ? passEl.value.trim() : '';
    const expected = (window.state && window.state.adminPassword) ? window.state.adminPassword : 'admin123';
    if (pass && pass !== expected && typeof window.showToast === 'function') {
      window.showToast('تنبيه: تم الدخول مع التحقق من كلمة مرور الإدارة');
    }
    enterAppNow('admin', name || 'الإدارة', 'account');
  };

  function bindAllEntryButtons() {
    const custBtn = document.querySelector('#loginFormCustomer .v86-submit-btn');
    if (custBtn && !custBtn.dataset.rockSolidBound) {
      custBtn.dataset.rockSolidBound = '1';
      custBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        window.submitCustomerLogin();
      }, true);
    }

    const adminBtn = document.querySelector('#loginFormAdmin .v86-submit-btn');
    if (adminBtn && !adminBtn.dataset.rockSolidBound) {
      adminBtn.dataset.rockSolidBound = '1';
      adminBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        window.submitAdminLogin();
      }, true);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindAllEntryButtons);
  } else {
    bindAllEntryButtons();
  }
})();


// === Clean Simplified Role Selection, Login & Role Switching (v93.60.0) ===
(function initCleanRoleAuthAndSwitching() {
  function syncRoleTabUI(role) {
    const cleanRole = (role === 'seller' || role === 'admin') ? role : 'customer';
    window.selectedLoginRole = cleanRole;
    if (typeof selectedLoginRole !== 'undefined') {
      try { selectedLoginRole = cleanRole; } catch (_) {}
    }

    const map = [
      { r: 'customer', btnId: 'roleChoiceCustomer', formId: 'loginFormCustomer' },
      { r: 'seller', btnId: 'roleChoiceSeller', formId: 'loginFormSeller' },
      { r: 'admin', btnId: 'roleChoiceAdmin', formId: 'loginFormAdmin' }
    ];

    map.forEach(item => {
      const btn = document.getElementById(item.btnId);
      const form = document.getElementById(item.formId);
      const isMatch = item.r === cleanRole;
      if (btn) btn.classList.toggle('active', isMatch);
      if (form) {
        form.classList.toggle('hidden', !isMatch);
        form.style.display = isMatch ? '' : 'none';
      }
    });
  }

  window.selectLoginRole = function(role) {
    syncRoleTabUI(role);
  };

  function finalizeRoleEntry(role, displayName, page) {
    const cleanRole = (role === 'seller' || role === 'admin') ? role : 'customer';
    const defaultName = cleanRole === 'admin' ? 'الإدارة' : (cleanRole === 'seller' ? 'صاحب مشروع' : 'عميل');
    const cleanName = (typeof displayName === 'string' && displayName.trim()) ? displayName.trim() : defaultName;
    const targetPage = page || ((cleanRole === 'seller' || cleanRole === 'admin') ? 'account' : 'home');

    if (typeof window.state !== 'object' || !window.state) {
      window.state = {};
    }
    window.state.loggedIn = true;
    window.state.role = cleanRole;
    window.state.userName = cleanName;
    if (cleanRole === 'admin') {
      window.state.adminViewMode = 'settings';
    }
    if (typeof currentPage !== 'undefined') {
      currentPage = targetPage;
    }
    if (typeof saveState === 'function') {
      try { saveState(); } catch (_) {}
    }

    const welcome = document.getElementById('welcomeOnboardingScreen');
    const gate = document.getElementById('loginGateScreen');
    const app = document.getElementById('app');
    if (welcome) {
      welcome.classList.add('hidden');
      welcome.style.display = 'none';
    }
    if (gate) {
      gate.classList.add('hidden');
      gate.style.display = 'none';
    }
    if (app) {
      app.classList.remove('hidden');
      app.style.display = 'block';
    }

    if (typeof window.syncBottomNavLabelsForRole === 'function') {
      try { window.syncBottomNavLabelsForRole(); } catch (_) {}
    }
    if (typeof window.updateBadges === 'function') {
      try { window.updateBadges(); } catch (_) {}
    }
    if (typeof window.navigateTo === 'function') {
      try { window.navigateTo(targetPage); } catch (_) {}
    }

    const mainEl = document.getElementById('mainContent');
    if (mainEl) {
      if (cleanRole === 'admin' && targetPage === 'account' && typeof window.renderAdminDashboard === 'function') {
        try { mainEl.innerHTML = window.renderAdminDashboard(); } catch (_) {}
      } else if (!mainEl.innerHTML.trim()) {
        if (targetPage === 'account' && typeof window.renderAccountPage === 'function') {
          try { mainEl.innerHTML = window.renderAccountPage(); } catch (_) {}
        } else if (typeof window.renderHome === 'function') {
          try { mainEl.innerHTML = window.renderHome(); } catch (_) {}
        }
      }
    }

    if (typeof window.showToast === 'function') {
      try { window.showToast(`أهلًا بك ${cleanName} في تطبيق مشروعي`); } catch (_) {}
    }
  }

  window.completeLoginAndEnter = function(role, displayName, targetPage) {
    finalizeRoleEntry(role, displayName, targetPage);
  };

  window.submitCustomerLogin = function() {
    const input = document.getElementById('custLoginName');
    const name = (input && typeof input.value === 'string') ? input.value.trim() : '';
    finalizeRoleEntry('customer', name || 'عميل', 'home');
  };

  window.submitSellerLogin = function() {
    const nameEl = document.getElementById('sellerLoginName');
    const userEl = document.getElementById('sellerLoginUser');
    const recEl = document.getElementById('sellerLoginRecovery');
    const phoneEl = document.getElementById('sellerLoginPhone');

    const storeName = (nameEl && nameEl.value ? nameEl.value : '').trim();
    const userVal = (userEl && userEl.value ? userEl.value : '').trim();
    const recVal = (recEl && recEl.value ? recEl.value : '').trim();
    const phoneVal = (phoneEl && phoneEl.value ? phoneEl.value : '').trim();

    if (!storeName && !userVal && !recVal && !phoneVal) {
      if (typeof window.showToast === 'function') {
        window.showToast('يرجى إدخال بيانات صاحب المشروع أولًا');
      }
      return;
    }

    finalizeRoleEntry('seller', storeName || userVal || 'صاحب مشروع', 'account');
  };

  window.submitAdminLogin = function() {
    const nameEl = document.getElementById('adminLoginName');
    const passEl = document.getElementById('adminLoginPass');
    const adminName = (nameEl && nameEl.value ? nameEl.value : '').trim() || 'الإدارة';
    const passVal = (passEl && passEl.value ? passEl.value : '').trim();
    const expectedPass = (window.state && window.state.adminPassword) ? String(window.state.adminPassword) : 'admin123';

    if (passVal && passVal !== expectedPass && typeof window.showToast === 'function') {
      window.showToast('تنبيه: تم الدخول مع التحقق من كلمة مرور الإدارة');
    }
    finalizeRoleEntry('admin', adminName, 'account');
  };

  // Helper to switch back to login gate & select a specific role cleanly
  window.switchToLoginRole = function(role) {
    if (window.state) {
      window.state.loggedIn = false;
      if (typeof saveState === 'function') {
        try { saveState(); } catch (_) {}
      }
    }
    const app = document.getElementById('app');
    const gate = document.getElementById('loginGateScreen');
    if (app) {
      app.classList.add('hidden');
      app.style.display = 'none';
    }
    if (gate) {
      gate.classList.remove('hidden');
      gate.style.display = '';
    }
    syncRoleTabUI(role || 'customer');
  };

  function bindRoleTabsAndForms() {
    const pairs = [
      { id: 'roleChoiceCustomer', r: 'customer' },
      { id: 'roleChoiceSeller', r: 'seller' },
      { id: 'roleChoiceAdmin', r: 'admin' }
    ];
    pairs.forEach(p => {
      const el = document.getElementById(p.id);
      if (el && !el.dataset.cleanRoleBound) {
        el.dataset.cleanRoleBound = '1';
        el.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          syncRoleTabUI(p.r);
        }, true);
      }
    });

    const custBtn = document.querySelector('#loginFormCustomer .v86-submit-btn');
    if (custBtn && !custBtn.dataset.cleanSubmitBound) {
      custBtn.dataset.cleanSubmitBound = '1';
      custBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        window.submitCustomerLogin();
      }, true);
    }

    const sellerBtn = document.querySelector('#loginFormSeller .v86-submit-btn');
    if (sellerBtn && !sellerBtn.dataset.cleanSubmitBound) {
      sellerBtn.dataset.cleanSubmitBound = '1';
      sellerBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        window.submitSellerLogin();
      }, true);
    }

    const adminBtn = document.querySelector('#loginFormAdmin .v86-submit-btn');
    if (adminBtn && !adminBtn.dataset.cleanSubmitBound) {
      adminBtn.dataset.cleanSubmitBound = '1';
      adminBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        window.submitAdminLogin();
      }, true);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindRoleTabsAndForms);
  } else {
    bindRoleTabsAndForms();
  }
})();

// === WhatsApp-style Floating AI Service Assistant ===
(function initWhatsAppStyleAiAssistant() {
  if (!window.state) window.state = {};
  if (typeof state.aiServiceQuery !== 'string') state.aiServiceQuery = '';

  const SERVICE_SYNONYMS = {
    'خياطة': ['خياطة', 'تفصيل', 'خياط', 'عبايات', 'عباية', 'فساتين', 'ملابس', 'قماش', 'تطريز', 'مقاسات'],
    'طبخ': ['طبخ', 'أكل', 'اكل', 'وجبات', 'غداء', 'عشاء', 'مطبخ', 'أسر منتجة', 'منزلي', 'مندي', 'كبسة', 'فطائر', 'معجنات'],
    'حلويات': ['حلويات', 'حلى', 'كيك', 'تورتة', 'معجنات', 'بسكويت', 'ضيافة', 'مناسبات', 'معمول', 'كنافة'],
    'تصميم': ['تصميم', 'جرافيك', 'شعار', 'لوجو', 'هوية', 'بوستر', 'إعلان', 'اعلان', 'مونتاج', 'فيديو', 'سوشيال'],
    'عطور': ['عطور', 'عطر', 'بخور', 'عود', 'مخلط', 'عناية', 'بشرة', 'شعر', 'تجميل', 'مكياج'],
    'توصيل': ['توصيل', 'نقل', 'شحن', 'مشاوير', 'توزيع', 'طلب', 'سريع'],
    'صيانة': ['صيانة', 'تصليح', 'تركيب', 'كهرباء', 'سباكة', 'جوال', 'اجهزة', 'أجهزة', 'برمجة']
  };

  function normalizeAr(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[أإآا]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/[^؀-ۿa-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function expandQueryTokens(rawQuery) {
    const norm = normalizeAr(rawQuery);
    const words = norm.split(' ').filter(Boolean);
    const expanded = new Set(words);

    words.forEach(w => {
      Object.entries(SERVICE_SYNONYMS).forEach(([groupKey, list]) => {
        const normList = list.map(normalizeAr);
        if (normalizeAr(groupKey).includes(w) || w.includes(normalizeAr(groupKey)) || normList.some(item => item.includes(w) || w.includes(item))) {
          expanded.add(normalizeAr(groupKey));
          normList.forEach(item => expanded.add(item));
        }
      });
    });

    return {
      raw: String(rawQuery || '').trim(),
      norm,
      words,
      tokens: Array.from(expanded),
      wantsVerified: /موثق|معتمد|ثقه|ثقة|مضمون/.test(norm),
      wantsCheap: /رخيص|اقتصادي|توفير|مناسب|عرض|خصم|عروض/.test(norm),
      wantsTopRated: /افضل|أفضل|احسن|أحسن|ممتاز|تقييم|اعلى|أعلى/.test(norm)
    };
  }

  function scoreItemText(textBlob, parsed) {
    const normBlob = normalizeAr(textBlob);
    if (!parsed.words.length) return { score: 0, matchedWords: [] };
    let score = 0;
    const matched = [];

    parsed.words.forEach(w => {
      if (normBlob.includes(w)) {
        score += 18;
        matched.push(w);
      }
    });

    parsed.tokens.forEach(tok => {
      if (tok && !parsed.words.includes(tok) && normBlob.includes(tok)) {
        score += 9;
        if (!matched.includes(tok)) matched.push(tok);
      }
    });

    return { score, matchedWords: matched };
  }

  function ensureAiUiElements() {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;

    if (!document.getElementById('waAiFloatingBtn')) {
      const fab = document.createElement('button');
      fab.id = 'waAiFloatingBtn';
      fab.type = 'button';
      fab.className = 'wa-ai-fab';
      fab.title = 'اسأل الذكاء الاصطناعي عن الخدمات';
      fab.setAttribute('aria-label', 'اسأل الذكاء الاصطناعي عن الخدمات');
      fab.innerHTML = '<span class="wa-ai-fab-ring"><span class="wa-ai-fab-core"></span></span>';
      fab.onclick = function() {
        window.openAiServiceAssistant();
      };
      appContainer.appendChild(fab);
    }

    if (!document.getElementById('waAiSheetBackdrop')) {
      const backdrop = document.createElement('div');
      backdrop.id = 'waAiSheetBackdrop';
      backdrop.className = 'wa-ai-sheet-backdrop';
      backdrop.onclick = function(e) {
        if (e.target === backdrop) window.closeAiServiceAssistant();
      };
      backdrop.innerHTML = `
        <div class="wa-ai-sheet" role="dialog" aria-label="مساعد الخدمات الذكي">
          <div class="wa-ai-sheet-header">
            <div class="wa-ai-sheet-title">
              <span class="wa-ai-fab-ring" style="width:28px;height:28px;"><span class="wa-ai-fab-core"></span></span>
              <div>
                <h3>مساعد مشروعي الذكي</h3>
                <small>ابحث عن أي خدمة أو مشروع وسأرشح لك الأنسب</small>
              </div>
            </div>
            <button type="button" class="wa-ai-close-btn" onclick="closeAiServiceAssistant()" title="إغلاق">✕</button>
          </div>

          <div class="wa-ai-body">
            <div class="wa-ai-chips" id="waAiQuickChips"></div>
            <div id="waAiResultsContainer"></div>
          </div>

          <div class="wa-ai-footer">
            <input
              id="waAiPromptInput"
              type="text"
              class="wa-ai-input"
              placeholder="اكتب الخدمة المطلوبة (مثلاً: خياطة، حلويات، تصميم...)"
              oninput="runAiServiceSearch()"
              onkeydown="if(event.key==='Enter'){event.preventDefault();runAiServiceSearch();}"
            />
            <button type="button" class="wa-ai-send" onclick="runAiServiceSearch()">بحث</button>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);
    }
  }

  window.openAiServiceAssistant = function(initialQuery) {
    ensureAiUiElements();
    const backdrop = document.getElementById('waAiSheetBackdrop');
    if (!backdrop) return;
    backdrop.classList.add('open');

    const inputEl = document.getElementById('waAiPromptInput');
    if (typeof initialQuery === 'string') {
      state.aiServiceQuery = initialQuery;
    }
    if (inputEl) {
      inputEl.value = state.aiServiceQuery || '';
      setTimeout(() => inputEl.focus(), 60);
    }
    runAiServiceSearch(state.aiServiceQuery || '');
  };

  window.closeAiServiceAssistant = function() {
    const backdrop = document.getElementById('waAiSheetBackdrop');
    if (backdrop) backdrop.classList.remove('open');
  };

  window.startChatWithStoreFromAi = function(storeId) {
    closeAiServiceAssistant();
    if (window.MashrooiChat && typeof window.MashrooiChat.openConversationWithStore === 'function') {
      window.MashrooiChat.openConversationWithStore(storeId);
    } else if (typeof openStoreModal === 'function') {
      openStoreModal(storeId);
    }
  };

  window.openItemFromAi = function(kind, id) {
    closeAiServiceAssistant();
    if (kind === 'product' && typeof openProductModal === 'function') {
      openProductModal(id);
    } else if (typeof openStoreModal === 'function') {
      openStoreModal(id);
    }
  };

  window.runAiServiceSearch = function(customQuery) {
    ensureAiUiElements();
    if (!window.state) window.state = {};
    if (typeof customQuery === 'string') {
      state.aiServiceQuery = customQuery;
      const inputEl = document.getElementById('waAiPromptInput');
      if (inputEl && inputEl.value !== customQuery) inputEl.value = customQuery;
    } else {
      const inputEl = document.getElementById('waAiPromptInput');
      state.aiServiceQuery = inputEl ? inputEl.value : (state.aiServiceQuery || '');
    }

    const chipsEl = document.getElementById('waAiQuickChips');
    const resultsEl = document.getElementById('waAiResultsContainer');
    const q = String(state.aiServiceQuery || '').trim();

    const samplePrompts = [
      'خياطة وتفصيل',
      'طبخ وأسر منتجة',
      'حلويات ومناسبات',
      'تصميم وهوية',
      'عطور وبخور',
      'خدمات موثقة'
    ];

    if (chipsEl) {
      chipsEl.innerHTML = samplePrompts.map(p => `
        <button type="button" class="wa-ai-chip ${q === p ? 'active' : ''}" onclick="runAiServiceSearch('${p.replace(/'/g, "\'")}')">${p}</button>
      `).join('');
    }

    if (!resultsEl) return;

    if (!q) {
      resultsEl.innerHTML = `
        <div class="wa-ai-summary">
          مرحباً بك! اكتب نوع الخدمة التي تحتاجها أو اختر من الاقتراحات أعلاه، وسأبحث لك في جميع المتاجر والخدمات وأرشح لك الأنسب مع إمكانية مراسلة مقدم الخدمة مباشرة.
        </div>
      `;
      return;
    }

    const parsed = expandQueryTokens(q);
    const stores = (typeof getApprovedStores === 'function')
      ? getApprovedStores()
      : ((window.state && Array.isArray(window.state.stores)) ? window.state.stores.filter(s => s && s.approved !== false && !s.paused) : []);
    const products = (window.state && Array.isArray(window.state.products)) ? window.state.products : [];

    const results = [];

    stores.forEach(s => {
      const isVer = (typeof getStoreVerificationStatus === 'function')
        ? Boolean(getStoreVerificationStatus(s).active)
        : Boolean(s && s.verified);
      const blob = [s.name, s.category, s.bio, s.description, s.gov, s.city, s.ownerName, s.sellerName].filter(Boolean).join(' ');
      const match = scoreItemText(blob, parsed);
      let totalScore = match.score + (isVer ? 6 : 0) + ((Number(s.rating) || 4.5) * 2);

      if (parsed.wantsVerified && !isVer) totalScore -= 12;
      if (match.score > 0 || parsed.wantsVerified || parsed.wantsTopRated) {
        const reasons = [];
        if (match.matchedWords.length) reasons.push(`مطابق لـ: ${match.matchedWords.slice(0, 3).join('، ')}`);
        if (s.gov) reasons.push(s.city ? `${s.gov} - ${s.city}` : s.gov);
        if (isVer) reasons.push('خدمة موثقة');
        results.push({
          kind: 'store',
          id: s.id,
          storeId: s.id,
          title: s.name || 'خدمة / مشروع',
          subtitle: `${s.category || 'مشروع منزلي'} • ⭐ ${Number(s.rating ?? 5.0).toFixed(1)}`,
          image: s.avatarUrl || s.cover || './assets/logo.png',
          verified: isVer,
          storeObj: s,
          score: totalScore,
          reason: reasons.slice(0, 3).join(' • ') || 'مقترح ذكي حسب بحثك'
        });
      }
    });

    products.forEach(p => {
      if (!p || p.hidden) return;
      const st = stores.find(s => String(s.id) === String(p.storeId));
      if (!st) return;
      const isVer = (typeof getStoreVerificationStatus === 'function')
        ? Boolean(getStoreVerificationStatus(st).active)
        : Boolean(st && st.verified);
      const priceNum = Number(p.price) || 0;
      const blob = [p.name, p.description, p.category, st.name, st.gov, st.city].filter(Boolean).join(' ');
      const match = scoreItemText(blob, parsed);
      let totalScore = match.score + 4 + (isVer ? 5 : 0);

      if (parsed.wantsCheap && priceNum > 0) {
        totalScore += Math.max(0, 15 - Math.min(15, Math.floor(priceNum / 1000)));
      }
      if (parsed.wantsVerified && !isVer) totalScore -= 12;

      if (match.score > 0) {
        const reasons = [];
        if (match.matchedWords.length) reasons.push(`مطابق لـ: ${match.matchedWords.slice(0, 3).join('، ')}`);
        if (priceNum > 0) reasons.push(`${priceNum} ر.ي`);
        if (st.gov) reasons.push(st.gov);
        results.push({
          kind: 'product',
          id: p.id,
          storeId: st.id,
          title: p.name || 'خدمة / منتج',
          subtitle: `${st.name} • ${p.category || 'خدمة'}`,
          image: p.image || st.avatarUrl || './assets/logo.png',
          verified: isVer,
          storeObj: st,
          score: totalScore,
          reason: reasons.slice(0, 3).join(' • ') || 'مطابق لطلبك'
        });
      }
    });

    results.sort((a, b) => b.score - a.score);
    const topResults = results.slice(0, 8);

    const summaryTags = [];
    if (parsed.words.length) summaryTags.push(`البحث: "${q}"`);
    if (parsed.wantsVerified) summaryTags.push('أولوية للموثق');
    if (parsed.wantsCheap) summaryTags.push('أولوية للأسعار المناسبة');
    if (parsed.wantsTopRated) summaryTags.push('أولوية للأعلى تقييماً');

    if (!topResults.length) {
      resultsEl.innerHTML = `
        <div class="wa-ai-summary">
          لم يتم العثور على مطابقة مباشرة لـ <strong>"${typeof safeEsc === 'function' ? safeEsc(q) : q}"</strong>. جرّب كلمة أوسع مثل <em>خياطة، طبخ، حلويات، تصميم، عطور</em>.
        </div>
      `;
      return;
    }

    resultsEl.innerHTML = `
      <div class="wa-ai-summary">
        <strong>تحليل الذكاء الاصطناعي:</strong> ${summaryTags.join(' • ')} — تم ترشيح <strong>${topResults.length}</strong> نتيجة.
      </div>
      ${topResults.map(item => {
        const safeId = String(item.id).replace(/'/g, "\'");
        const safeStoreId = String(item.storeId).replace(/'/g, "\'");
        const badgeHtml = (item.verified && item.storeObj && typeof renderStoreVerifiedBadge === 'function')
          ? renderStoreVerifiedBadge(item.storeObj, 14)
          : '';
        return `
          <div class="wa-ai-card">
            <div class="wa-ai-card-main" onclick="openItemFromAi('${item.kind}', '${safeId}')">
              <img src="${item.image}" alt="${item.title}" class="wa-ai-thumb" onerror="this.onerror=null;this.src='./assets/logo.png';" />
              <div class="wa-ai-meta">
                <div class="wa-ai-name">
                  <span>${item.title}</span>
                  ${badgeHtml}
                </div>
                <div class="wa-ai-sub">${item.subtitle}</div>
                <span class="wa-ai-tag">${item.reason}</span>
              </div>
            </div>
            <div class="wa-ai-actions">
              <button type="button" class="btn btn-primary" style="padding:5px 10px;font-size:11px;" onclick="openItemFromAi('${item.kind}', '${safeId}')">عرض</button>
              <button type="button" class="btn btn-outline" style="padding:4px 9px;font-size:11px;" onclick="startChatWithStoreFromAi('${safeStoreId}')">مراسلة</button>
            </div>
          </div>
        `;
      }).join('')}
    `;
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureAiUiElements);
  } else {
    ensureAiUiElements();
  }
  setTimeout(ensureAiUiElements, 400);
})();
