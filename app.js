// 1. 高精度复刻店内方程式赛车+双交叉挥舞旗帜商标 SVG
const PIT_LANE_LOGO_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 120" width="82" height="45" style="border-radius:5px; border:1.5px solid #262626; background:#0b0a09; flex-shrink:0;">
    <defs>
        <clipPath id="leftFlagClip">
            <path d="M48 20 Q68 10 88 16 L100 40 Q80 34 64 45 Q54 34 48 20 Z"/>
        </clipPath>
        <clipPath id="rightFlagClip">
            <path d="M103 22 Q119 24 128 31 L132 48 Q119 42 106 39 Z"/>
        </clipPath>
    </defs>
    <rect width="220" height="120" fill="#0b0a09"/>
    <g clip-path="url(#leftFlagClip)">
        <rect x="45" y="8" width="60" height="42" fill="#f8fafc"/>
        <path d="M45 14 L105 14 M45 21 L105 21 M45 28 L105 28 M45 35 L105 35 M45 42 L105 42" stroke="#0b0a09" stroke-width="3.5" stroke-dasharray="6 6"/>
        <path d="M48 17.5 L108 17.5 M48 24.5 L108 24.5 M48 31.5 L108 31.5 M48 38.5 L108 38.5" stroke="#0b0a09" stroke-width="3.5" stroke-dasharray="6 6"/>
    </g>
    <path d="M48 20 Q68 10 88 16 L100 40 Q80 34 64 45 Q54 34 48 20 Z" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <g clip-path="url(#rightFlagClip)">
        <rect x="100" y="20" width="36" height="32" fill="#f8fafc"/>
        <path d="M98 26 L120 16 M100 32 L126 20 M102 38 L132 24 M105 44 L136 30 M110 49 L138 36" stroke="#0b0a09" stroke-width="2.6"/>
    </g>
    <path d="M103 22 Q119 24 128 31 L132 48 Q119 42 106 39 Z" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
    <line x1="88" y1="16" x2="115" y2="62" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="103" y1="22" x2="94" y2="57" stroke="#f8fafc" stroke-width="2.3" stroke-linecap="round"/>
    <line x1="103" y1="39" x2="92" y2="53" stroke="#cbd5e1" stroke-width="1.6"/>
    <ellipse cx="168" cy="76" rx="16" ry="16" fill="#0f0f0f" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M155 67 A16 15 0 0 1 181 70 L177 64 A15 14 0 0 0 157 63 Z" fill="#f8fafc"/>
    <path d="M35 53 L47 53 L47 70 L35 70 Z" fill="#b91c1c" stroke="#f8fafc" stroke-width="1.5"/>
    <path d="M47 55 L74 55 L72 60 L47 60 Z" fill="#991b1b" stroke="#f8fafc" stroke-width="1.3"/>
    <path d="M47 62 L68 62 L66 67 L47 67 Z" fill="#b91c1c" stroke="#f8fafc" stroke-width="1.2"/>
    <path d="M26 64 C19 64 19 95 26 95 L46 95 C52 95 52 64 46 64 Z" fill="#0f0f0f" stroke="#e2e8f0" stroke-width="1.6"/>
    <path d="M27 64 L46 64 C49 64 50 70 50 74 L35 74 C34 68 31 64 27 64 Z" fill="#f8fafc"/>
    <ellipse cx="27" cy="79.5" rx="7" ry="12.5" fill="#0f0f0f" stroke="#f8fafc" stroke-width="2.2"/>
    <ellipse cx="27" cy="79.5" rx="3" ry="5.5" fill="#f8fafc"/>
    <path d="M56 70 Q74 56 102 53 L112 63 L74 74 Z" fill="#b91c1c" stroke="#f8fafc" stroke-width="1.5"/>
    <text x="70" y="67" fill="#ffffff" font-family="Arial, sans-serif" font-weight="900" font-style="italic" font-size="7.2" letter-spacing="0.2">PIT LANE</text>
    <path d="M56 71 L69 71 L68 92 L54 91 Z" fill="#f8fafc" stroke="#f8fafc" stroke-width="1"/>
    <path d="M69 71 L95 70 L95 93 L68 92 Z" fill="#b91c1c" stroke="#f8fafc" stroke-width="1.5"/>
    <rect x="82" y="75" width="5.5" height="13" fill="#0b0a09" stroke="#f8fafc" stroke-width="1"/>
    <path d="M118 62 L137 56 L178 83 L165 85 L122 67 Z" fill="#f8fafc" stroke="#f8fafc" stroke-width="1"/>
    <path d="M122 67 L165 85 L154 90 L119 76 Z" fill="#b91c1c" stroke="#f8fafc" stroke-width="1.3"/>
    <path d="M128 76 L154 91 L154 96 L124 96 Z" fill="#b91c1c" stroke="#f8fafc" stroke-width="1.5"/>
    <path d="M180 67 L198 79 L201 93 L176 93 L176 83 Z" fill="#b91c1c" stroke="#f8fafc" stroke-width="1.5"/>
    <path d="M154 88 L180 88 L180 93 L154 93 Z" fill="#b91c1c" stroke="#f8fafc" stroke-width="1.3"/>
    <ellipse cx="109" cy="81" rx="18" ry="19.5" fill="#0f0f0f" stroke="#e2e8f0" stroke-width="1.6"/>
    <path d="M105 61.5 A18 19.5 0 0 1 126 75 L120 76 A13 14 0 0 0 102 65.5 Z" fill="#f8fafc"/>
    <ellipse cx="105" cy="82" rx="14" ry="15.5" fill="none" stroke="#f8fafc" stroke-width="1.2" stroke-dasharray="2.2 2.8"/>
    <ellipse cx="105" cy="82" rx="10.5" ry="12" fill="#1e293b" stroke="#f8fafc" stroke-width="2.4"/>
    <ellipse cx="105" cy="82" rx="6.5" ry="7.5" fill="#0f0f0f" stroke="#cbd5e1" stroke-width="1.6"/>
    <ellipse cx="105" cy="82" rx="2.8" ry="3.2" fill="#f8fafc"/>
</svg>`;

// 2. Supabase 云端连接配置（不再在前端存放任何明文密码）
const PL_SUPABASE_URL = 'https://ncfojphmbnpztlekblrd.supabase.co';
const PL_SUPABASE_KEY = 'sb_publishable_lZq-FY76iLeMOK-Drr0knA_rPf3913u';
const PL_ADMIN_EMAIL = 'pitlane8885@gmail.com';
let cachedStoreNotice = null;
let currentNoticeVersion = '';

function getPitLaneSupabaseClient() {
    return new Promise((resolve, reject) => {
        if (window.__plSupabaseClient) {
            resolve(window.__plSupabaseClient);
            return;
        }
        const createIt = () => {
            if (window.supabase && typeof window.supabase.createClient === 'function') {
                window.__plSupabaseClient = window.supabase.createClient(PL_SUPABASE_URL, PL_SUPABASE_KEY);
                resolve(window.__plSupabaseClient);
            } else {
                reject(new Error('Supabase SDK unavailable'));
            }
        };
        if (window.supabase && typeof window.supabase.createClient === 'function') {
            createIt();
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
        script.onload = createIt;
        script.onerror = () => reject(new Error('Failed to load Supabase SDK'));
        document.head.appendChild(script);
    });
}

async function getValidAdminSession() {
    try {
        const client = await getPitLaneSupabaseClient();
        const { data, error } = await client.auth.getSession();
        if (error || !data || !data.session || !data.session.user) {
            return null;
        }
        const session = data.session;
        const email = (session.user.email || '').toLowerCase();
        if (email !== PL_ADMIN_EMAIL) {
            await client.auth.signOut();
            return null;
        }

        const keepLoggedIn = localStorage.getItem('apex_keep_logged_in') === 'true';
        const tempActive = sessionStorage.getItem('apex_temp_session') === 'active';
        if (!keepLoggedIn && !tempActive) {
            await client.auth.signOut();
            return null;
        }
        return session;
    } catch (err) {
        console.warn('Admin session check skipped:', err);
        return null;
    }
}

function injectFavicon() {
    try {
        let link = document.querySelector("link[rel~='icon']");
        if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            link.type = 'image/png';
            link.href = 'favicon.png';
            document.head.appendChild(link);
        }
    } catch (e) {
        console.warn('Favicon injection skipped:', e);
    }
}

function isZh() {
    return localStorage.getItem('pl_lang') === 'zh';
}

async function initSharedLayout(activePage) {
    injectFavicon();

    const params = new URLSearchParams(window.location.search);
    const fromAdmin = document.referrer && document.referrer.includes('admin.html');
    if (activePage === 'home' && localStorage.getItem('apex_frontdesk_auto') === 'true' && !params.has('viewsite') && !fromAdmin) {
        const activeSession = await getValidAdminSession();
        if (activeSession) {
            window.location.href = 'admin.html';
            return;
        }
    }

    const navPlaceholder = document.getElementById('sharedNavbar');
    if (navPlaceholder) {
        navPlaceholder.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-dark navbar-custom sticky-top py-2">
            <div class="container-fluid px-lg-4">
                <a class="navbar-brand d-flex align-items-center gap-2 text-white" href="index.html?viewsite=1">
                    ${PIT_LANE_LOGO_SVG}
                    <div class="lh-1">
                        <div class="brand-title-red fs-4">PIT LANE</div>
                        <small class="text-white-50 fst-italic" style="font-size:0.75rem;" data-zh="纯手工精洗与汽车美容">Hand Car Wash & Detailing</small>
                    </div>
                </a>

                <div class="d-flex align-items-center gap-2 ms-auto d-lg-none notranslate">
                    <button class="btn btn-outline-primary btn-sm fw-bold px-3 py-1 text-white border-primary lang-toggle-btn" onclick="toggleLanguage()">
                        中文
                    </button>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                </div>

                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto align-items-center gap-2 mt-2 mt-lg-0">
                        <li class="nav-item">
                            <a class="nav-link-custom ${activePage === 'home' ? 'nav-active' : ''}" href="index.html?viewsite=1" data-zh="首页">Home</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link-custom ${activePage === 'services' ? 'nav-active' : ''}" href="services.html" data-zh="洗车与美容价目表">Wash & Detailing Pricing</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link-custom" href="services.html#passes-section" data-zh="无限次洗车套票">Car Wash Passes</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link-custom" href="services.html#booking-section" data-zh="预约项目">Book a Service</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link-custom" href="index.html?viewsite=1#location-section" data-zh="联系我们">Contact</a>
                        </li>
                        <li class="nav-item ms-lg-2 d-none d-lg-block notranslate">
                            <button class="btn btn-outline-primary btn-sm fw-bold px-3 py-1 text-white border-primary lang-toggle-btn" onclick="toggleLanguage()" id="langToggleBtn">
                                中文
                            </button>
                        </li>
                        <li class="nav-item ms-lg-1 notranslate" id="authNavArea"></li>
                    </ul>
                </div>
            </div>
        </nav>`;
    }

    if (activePage === 'home') {
        ensureHomepageNoticeBanner();
        loadStoreNotice();
    }

    const footerPlaceholder = document.getElementById('sharedFooter');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = `
        <footer class="py-4 mt-auto" style="background-color:#040609; border-top: 2px solid #1d4ed8;">
            <div class="container text-center">
                <div class="d-flex justify-content-center align-items-center gap-2 mb-2">
                    ${PIT_LANE_LOGO_SVG}
                    <span class="fw-bold fs-5 text-danger">PIT LANE</span>
                    <span class="text-white-50 fst-italic" data-zh="纯手工精洗与汽车美容">Hand Car Wash & Detailing</span>
                </div>
                <p class="small text-white-50 mb-1" data-zh="📍 地址：Unit 195 - 4551 No. 3 Road, Richmond, B.C. V6X 2C3 | 📞 电话：(604) 303-8885 | 📠 传真：(604) 303-8887">
                    📍 Unit 195 - 4551 No. 3 Road, Richmond, B.C. V6X 2C3 | 📞 Tel: (604) 303-8885 | 📠 Fax: (604) 303-8887
                </p>
                <p class="small text-secondary mb-0" data-zh="列治文专业纯手工精洗与汽车美容中心 · © 2026 PIT LANE Hand Car Wash & Detailing 版权所有">
                    Professional Hand Car Wash & Auto Detailing Center · © 2026 PIT LANE Hand Car Wash & Detailing. All Rights Reserved.
                </p>
            </div>
        </footer>`;
    }

    const modalsContainer = document.createElement('div');
    modalsContainer.innerHTML = `
    <!-- 经理与老板专用后台登录窗口 (支持中英文切换 + Supabase Auth 加密验证) -->
    <div class="modal fade notranslate" id="authModal" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content dark-panel border-danger shadow-lg">
                <div class="modal-header border-bottom border-secondary">
                    <h5 class="modal-title fw-bold text-white" data-zh="🔒 经理与老板后台登录">🔒 Admin Portal Login</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <p class="text-white-50 small text-center mb-3" data-zh="仅限门店经理与老板登录查看及修改每日/每周/每月预约日历与会员档案。">
                        Authorized access for Pit Lane Manager & Owner only to manage bookings and members.
                    </p>
                    <form onsubmit="handleAdminLogin(event)" novalidate>
                        <div class="mb-3">
                            <label class="form-label small fw-bold text-white" data-zh="管理员邮箱">Manager / Owner Email</label>
                            <input type="email" class="form-control form-control-dark" id="loginEmail" placeholder="PitLane8885@gmail.com" autocomplete="username" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label small fw-bold text-white" data-zh="登录密码">Password</label>
                            <input type="password" class="form-control form-control-dark" id="loginPassword" placeholder="••••••••" autocomplete="current-password" required>
                        </div>
                        <div class="form-check mb-2">
                            <input class="form-check-input" type="checkbox" id="keepLoggedInCheck" checked>
                            <label class="form-check-label small text-white" for="keepLoggedInCheck" data-zh="保持登录状态（电脑关机重启后仍自动登录）">
                                Keep me logged in even after PC shutdown/restart
                            </label>
                        </div>
                        <div class="form-check mb-3">
                            <input class="form-check-input" type="checkbox" id="frontDeskAutoOpenCheck">
                            <label class="form-check-label small text-warning" for="frontDeskAutoOpenCheck" data-zh="前台电脑模式：打开网站时直接进入预约日历后台">
                                Front Desk Mode: Auto-open Admin Calendar on startup
                            </label>
                        </div>
                        <button type="submit" id="adminLoginSubmitBtn" class="btn btn-danger w-100 fw-bold py-2" data-zh="进入预约管理后台">Enter Booking Calendar</button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <!-- Indeed 完整招工信息弹窗 -->
    <div class="modal fade" id="hiringModal" tabindex="-1">
        <div class="modal-dialog modal-lg modal-dialog-scrollable">
            <div class="modal-content dark-panel border-primary shadow-lg">
                <div class="modal-header border-bottom border-secondary">
                    <h5 class="modal-title fw-bold text-danger" data-zh="📢 诚聘洗车与汽美技师 (Car Wash Attendant)">📢 Now Hiring: Car Wash Attendant</h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <div class="d-flex flex-wrap gap-2 mb-3">
                        <span class="badge bg-danger fs-6" data-zh="时薪：$19.00 / 小时起">Pay: From $19.00 per hour</span>
                        <span class="badge bg-primary fs-6" data-zh="工作类型：全职 / 兼职">Job Types: Full-time, Part-time</span>
                        <span class="badge bg-secondary fs-6" data-zh="预计工时：每周 40.0 小时">Expected hours: 40.0 per week</span>
                        <span class="badge bg-success fs-6" data-zh="工作地点：列治文门店实地工作">Work Location: In person</span>
                    </div>

                    <h6 class="fw-bold text-uppercase text-info mt-3" data-zh="职位概述">Overview</h6>
                    <p class="text-white-50 small" data-zh="我们正在寻找一位友好且敬业的洗车技师（Car Wash Attendant）加入我们的团队。该职位负责提供卓越的客户服务，同时确保车辆按照最高标准得到彻底的清洁与维护。理想的候选人应注重细节、工作可靠，并热衷于为客户带来积极的体验。">
                        We are seeking a friendly and dedicated Car Wash Attendant to join our team. This role involves providing exceptional customer service while ensuring vehicles are thoroughly cleaned and maintained to the highest standards. The ideal candidate will be detail-oriented, reliable, and passionate about delivering a positive experience for our customers.
                    </p>

                    <h6 class="fw-bold text-uppercase text-info mt-3" data-zh="工作职责">Responsibilities</h6>
                    <ul class="small text-white-50 lh-lg">
                        <li data-zh="热情接待客户，并协助解决其车辆清洁需求">Greet customers warmly and assist with their vehicle cleaning needs</li>
                        <li data-zh="安全、高效地操作洗车及汽美设备">Operate car wash equipment safely and efficiently</li>
                        <li data-zh="执行车辆外部与内部清洁，包括手工精洗、吸尘及深度细节护理">Perform exterior and interior cleaning of vehicles, including washing, vacuuming, and detailing</li>
                        <li data-zh="保持工作区域与设备的整洁，确保施工环境安全">Maintain cleanliness of the work area and equipment to ensure a safe environment</li>
                        <li data-zh="及时解答客户疑问或关切，提供优质的客户服务">Provide excellent customer service by addressing questions or concerns promptly</li>
                        <li data-zh="在清洁过程中悉心呵护所有车辆，防止任何磕碰或损伤">Ensure all vehicles are handled with care to prevent damage during cleaning process</li>
                    </ul>

                    <h6 class="fw-bold text-uppercase text-info mt-3" data-zh="任职要求">Requirements</h6>
                    <ul class="small text-white-50 lh-lg">
                        <li data-zh="有清洁或客户服务经验者优先，但非硬性要求；店内提供完整带薪培训">Prior experience in cleaning or customer service is preferred but not required; training will be provided</li>
                        <li data-zh="能够在快节奏的环境中工作，同时保持对细节的专注">Ability to work in a fast-paced environment while maintaining attention to detail</li>
                        <li data-zh="具备良好的沟通能力与友善的服务态度">Strong communication skills and a friendly demeanor</li>
                        <li data-zh="能够长时间站立并完成弯腰、提举及移动设备等体力工作">Ability to stand for extended periods and perform physical tasks such as bending, lifting, and moving equipment</li>
                        <li data-zh="排班出勤必须具备可靠的交通方式并严格守时">Reliable transportation and punctuality are essential for scheduled shifts</li>
                        <li data-zh="态度积极，愿意学习新的汽车美容技能">A positive attitude and willingness to learn new skills</li>
                    </ul>

                    <h6 class="fw-bold text-uppercase text-info mt-3" data-zh="福利待遇">Benefits</h6>
                    <ul class="small text-white-50 mb-0">
                        <li data-zh="提供员工店内免费停车位">On-site parking</li>
                        <li data-zh="享受员工店内服务内部折扣">Store discount</li>
                    </ul>
                </div>
                <div class="modal-footer border-top border-secondary">
                    <div class="me-auto small text-white-50" data-zh="📍 应聘方式：请直接到店 (Unit 195 - 4551 No. 3 Rd) 或致电 (604) 303-8885 联系经理">
                        📍 Apply in person at Unit 195 - 4551 No. 3 Rd or call (604) 303-8885
                    </div>
                    <button type="button" class="btn btn-danger fw-bold" data-bs-dismiss="modal" data-zh="关闭">Close</button>
                </div>
            </div>
        </div>
    </div>`;
    document.body.appendChild(modalsContainer);

    await checkCurrentUser();
    applyCurrentLanguage();
}

// =========================================================================
// 首页门店公告横幅（自动挂载在导航栏下方、支持关闭与任意内容中英文互切）
// =========================================================================
function ensureHomepageNoticeBanner() {
    if (document.getElementById('storeNoticeBanner')) return;
    const navPlaceholder = document.getElementById('sharedNavbar');
    if (!navPlaceholder) return;

    const banner = document.createElement('div');
    banner.id = 'storeNoticeBanner';
    banner.className = 'notranslate';
    banner.style.cssText = 'display:none; background:linear-gradient(90deg, #b91c1c, #dc2626); color:#ffffff; padding:12px 20px; position:relative; z-index:990; border-bottom:1px solid rgba(255,255,255,0.22); box-shadow:0 4px 12px rgba(0,0,0,0.35);';
    banner.innerHTML = `
        <div style="max-width:1200px; margin:0 auto; display:flex; align-items:center; justify-content:center; gap:10px; padding-right:32px; text-align:center; font-size:0.95rem; font-weight:600; line-height:1.45;">
            <span style="flex-shrink:0;">📢</span>
            <span id="storeNoticeText"></span>
        </div>
        <button type="button" id="closeNoticeBtn" onclick="dismissStoreNotice()" aria-label="Close notice"
                style="position:absolute; right:14px; top:50%; transform:translateY(-50%); background:rgba(0,0,0,0.22); border:1px solid rgba(255,255,255,0.35); border-radius:50%; width:28px; height:28px; color:#ffffff; font-size:18px; line-height:1; cursor:pointer; display:flex; align-items:center; justify-content:center;">
            &times;
        </button>
    `;
    navPlaceholder.insertAdjacentElement('afterend', banner);
}

async function translateNoticeFallback(text, fromLang, toLang) {
    if (!text) return '';
    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang}|${toLang}`;
        const res = await fetch(url);
        const json = await res.json();
        const translated = json && json.responseData && json.responseData.translatedText;
        if (translated && !translated.toUpperCase().includes('MYMEMORY WARNING')) {
            return translated;
        }
    } catch (err) {
        console.warn('Notice fallback translation skipped:', err);
    }
    return '';
}

async function renderStoreNotice() {
    const banner = document.getElementById('storeNoticeBanner');
    const textEl = document.getElementById('storeNoticeText');
    if (!banner || !textEl) return;

    if (!cachedStoreNotice || !cachedStoreNotice.is_active) {
        banner.style.display = 'none';
        return;
    }

    if (currentNoticeVersion && sessionStorage.getItem('dismissed_pitlane_notice') === currentNoticeVersion) {
        banner.style.display = 'none';
        return;
    }

    const wantZh = isZh();
    let zhText = (cachedStoreNotice.message_zh || '').trim();
    let enText = (cachedStoreNotice.message_en || '').trim();

    if (wantZh && !zhText && enText) {
        const autoZh = await translateNoticeFallback(enText, 'en', 'zh-CN');
        zhText = autoZh || enText;
        cachedStoreNotice.message_zh = zhText;
    } else if (!wantZh && !enText && zhText) {
        const autoEn = await translateNoticeFallback(zhText, 'zh-CN', 'en');
        enText = autoEn || zhText;
        cachedStoreNotice.message_en = enText;
    }

    const displayText = wantZh ? (zhText || enText) : (enText || zhText);
    if (displayText) {
        textEl.textContent = displayText;
        banner.style.display = 'block';
    } else {
        banner.style.display = 'none';
    }
}

async function loadStoreNotice() {
    const banner = document.getElementById('storeNoticeBanner');
    if (!banner) return;

    try {
        const client = await getPitLaneSupabaseClient();
        const { data, error } = await client
            .from('site_notices')
            .select('*')
            .eq('id', 1)
            .maybeSingle();

        if (error || !data || !data.is_active) {
            cachedStoreNotice = null;
            banner.style.display = 'none';
            return;
        }

        cachedStoreNotice = data;
        currentNoticeVersion = data.updated_at || 'v1';
        await renderStoreNotice();
    } catch (err) {
        console.error('加载门店公告失败:', err);
    }
}

function dismissStoreNotice() {
    const banner = document.getElementById('storeNoticeBanner');
    if (banner) banner.style.display = 'none';
    if (currentNoticeVersion) {
        sessionStorage.setItem('dismissed_pitlane_notice', currentNoticeVersion);
    }
}

function toggleLanguage() {
    const nextLang = isZh() ? 'en' : 'zh';
    localStorage.setItem('pl_lang', nextLang);
    applyCurrentLanguage();
}

function applyCurrentLanguage() {
    const zhMode = isZh();
    document.documentElement.lang = zhMode ? 'zh-CN' : 'en';

    // 同步切换浏览器标签页标题
    const titleEl = document.querySelector('title[data-zh]');
    if (titleEl) {
        if (!titleEl.dataset.en) {
            titleEl.dataset.en = document.title;
        }
        document.title = zhMode ? titleEl.dataset.zh : titleEl.dataset.en;
    }

    document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
        btn.innerText = zhMode ? 'EN' : '中文';
    });

    document.querySelectorAll('[data-zh]').forEach(el => {
        if (el.tagName === 'TITLE') return;
        if (!el.dataset.en) {
            el.dataset.en = el.innerText.trim();
        }
        el.innerText = zhMode ? el.dataset.zh : el.dataset.en;
    });

    document.querySelectorAll('[data-ph-zh]').forEach(input => {
        if (!input.dataset.phEn) {
            input.dataset.phEn = input.placeholder;
        }
        input.placeholder = zhMode ? input.dataset.phZh : input.dataset.phEn;
    });

    const closeBtn = document.getElementById('closeNoticeBtn');
    if (closeBtn) {
        closeBtn.title = zhMode ? '关闭通知' : 'Close notice';
    }

    renderStoreNotice();
}

async function checkCurrentUser() {
    const authArea = document.getElementById('authNavArea');
    if (!authArea) return;

    const session = await getValidAdminSession();
    if (session) {
        authArea.innerHTML = `
            <div class="d-flex align-items-center gap-2">
                <a href="admin.html" class="btn btn-danger btn-sm fw-bold px-3" data-zh="📅 预约后台">📅 Admin Portal</a>
                <button class="btn btn-outline-secondary btn-sm text-white" onclick="handleLogout()" data-zh="退出">Logout</button>
            </div>
        `;
    } else {
        authArea.innerHTML = `
            <button class="btn btn-danger btn-sm fw-bold px-3 py-1 text-white shadow-sm" data-bs-toggle="modal" data-bs-target="#authModal" data-zh="🔒 管理员登录">
                🔒 Admin Login
            </button>
        `;
    }
}

async function handleAdminLogin(event) {
    event.preventDefault();
    const emailEl = document.getElementById('loginEmail');
    const pwdEl = document.getElementById('loginPassword');
    const email = emailEl.value.trim().toLowerCase();
    const pwd = pwdEl.value;
    const keepLoggedIn = document.getElementById('keepLoggedInCheck').checked;
    const frontDeskAuto = document.getElementById('frontDeskAutoOpenCheck').checked;
    const submitBtn = document.getElementById('adminLoginSubmitBtn');

    if (!email || !pwd) {
        alert(isZh() ? '⚠️ 请输入管理员邮箱和密码！' : '⚠️ Please enter both admin email and password!');
        return;
    }

    if (email !== PL_ADMIN_EMAIL) {
        alert(isZh() ? '⚠️ 管理员邮箱或密码错误！' : '⚠️ Invalid Manager/Owner credentials!');
        return;
    }

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = isZh() ? '正在验证身份...' : 'Verifying...';
    }

    try {
        const client = await getPitLaneSupabaseClient();
        const { data, error } = await client.auth.signInWithPassword({
            email: email,
            password: pwd
        });

        if (error || !data || !data.session) {
            alert(isZh() ? '⚠️ 管理员邮箱或密码错误！' : '⚠️ Invalid Manager/Owner credentials!');
            return;
        }

        if (keepLoggedIn) {
            localStorage.setItem('apex_keep_logged_in', 'true');
            sessionStorage.removeItem('apex_temp_session');
        } else {
            localStorage.removeItem('apex_keep_logged_in');
            sessionStorage.setItem('apex_temp_session', 'active');
        }

        if (frontDeskAuto) {
            localStorage.setItem('apex_frontdesk_auto', 'true');
        } else {
            localStorage.removeItem('apex_frontdesk_auto');
        }

        localStorage.removeItem('apex_user');
        localStorage.removeItem('apex_persistent_admin');

        window.location.href = 'admin.html';
    } catch (err) {
        alert(isZh()
            ? `❌ 登录连接失败，请检查网络后重试！\n错误信息：${err.message}`
            : `❌ Login connection failed. Please check your network and try again.\nError: ${err.message}`
        );
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerText = isZh() ? '进入预约管理后台' : 'Enter Booking Calendar';
        }
    }
}

async function handleLogout() {
    try {
        const client = await getPitLaneSupabaseClient();
        await client.auth.signOut();
    } catch (err) {
        console.warn('Sign out notice:', err);
    }
    localStorage.removeItem('apex_user');
    localStorage.removeItem('apex_persistent_admin');
    localStorage.removeItem('apex_keep_logged_in');
    localStorage.removeItem('apex_frontdesk_auto');
    sessionStorage.removeItem('apex_temp_session');
    window.location.href = 'index.html?viewsite=1';
}