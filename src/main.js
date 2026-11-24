import './style.css';
import { siteConfig } from './config.js';

const fa = (value) => String(value).replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]);
document.querySelectorAll('.brand').forEach((node) => {
  const name = node.querySelector('span:last-child');
  if (name) name.firstChild.textContent = siteConfig.brand;
});
document.querySelectorAll('.contact-details a[href^="tel:"]').forEach((link) => {
  link.href = `tel:${siteConfig.phoneLink}`;
  link.querySelector('span').firstChild.textContent = siteConfig.phoneDisplay;
});
document.querySelectorAll('.contact-details a[href*="wa.me"]').forEach((link) => { link.href = siteConfig.whatsappLink; });

// Hash routes are kept simple and work on static hosting without a server rewrite.
const pages = [...document.querySelectorAll('[data-page]')];
function route() {
  const requested = location.hash.slice(1) || 'home';
  const id = pages.some((page) => page.id === requested) ? requested : 'home';
  pages.forEach((page) => page.classList.toggle('active', page.id === id));
  document.querySelectorAll('.main-nav a').forEach((link) => link.classList.toggle('current', link.hash === `#${id}`));
  document.querySelector('.main-nav').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}
addEventListener('hashchange', route);
route();

const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  const open = document.querySelector('.main-nav').classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
});

const iconItems = [
  ['👶', 'ثبت کودک و والدین', 'پرونده‌ی کامل کودک با مشخصات، عکس، شماره تماس والدین، حساسیت‌ها و توضیحات مهم.'],
  ['✿', 'هزینه‌ها و شهریه', 'شهریه‌ی ماهانه، لوازم‌التحریر، اردو، جشن و کلاس‌های فوق‌برنامه را جداگانه ثبت کنید.'],
  ['◉', 'مالی هر کودک', 'مانده و بدهی روشن، رسید و پیش‌فاکتور؛ با امکان ثبت نقد، کارت، پز، چک و اقساط.'],
  ['▤', 'دخل‌وخرج مهد', 'حساب‌های بانکی، دستگاه پز و قرض‌الحسنه را ثبت کنید و گزارش ماهانه و سالانه بگیرید.'],
  ['♡', 'اشتراک با والدین', 'وضعیت مالی را با لینک یا پیامک بفرستید؛ یادآور پرداخت و پرتال والدین هم در دسترس است.'],
  ['♧', 'پرسنل و حقوق', 'حقوق، بیمه، حضور و غیاب و فیش حقوقی اعضای دوست‌داشتنی تیم مهد.'],
  ['⌂', 'کلاس‌ها', 'کلاس با نام دلخواه، ظرفیت مشخص و مربی مسئول بسازید و مدیریت کنید.'],
];
const featureList = document.querySelector('#feature-list');
featureList.innerHTML = iconItems.map(([icon, title, description], index) => `
  <article class="feature-row"><div class="feature-icon feature-icon-${index + 1}" data-feature-icon="${index}"><span>${icon}</span></div>
    <div><span class="feature-number">${fa(String(index + 1).padStart(2, '0'))} / پرونده‌ی مرتب</span><h3>${title}</h3><p>${description}</p></div><span class="feature-arrow">↙</span></article>`).join('') + `
  <article class="feature-row"><div class="feature-icon feature-icon-8"><span>☼</span></div><div><span class="feature-number">تکمیلی / برای هر روز</span><h3>کارهای روزانه‌ی مهد</h3><p>حضور و غیاب کودکان، برنامه‌ی غذایی، گزارش و گالری روزانه، اعلان‌ها، تقویم شمسی، پشتیبان‌گیری، نقش‌های دسترسی و کار آفلاین.</p></div><span class="feature-arrow">↙</span></article>`;

const sample = {
  dashboard: `<div class="demo-greeting">سلام مدیر عزیز <span>☀</span><small>امروز در مهد چه خبر است؟</small></div><div class="demo-stats"><article>کودکان<strong>۴۸</strong></article><article>کلاس‌ها<strong>۶</strong></article><article>پرسنل<strong>۱۲</strong></article><article>درآمد ماه<strong>۱۲۴م</strong></article></div><div class="demo-chart"><b>وصول شهریه <strong>۶۸٪</strong></b><div class="bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><small>گزارش این ماه</small></div><div class="demo-event"><i>🎉</i><span>جشن پاییزی<small>پنج‌شنبه · ۱۰:۳۰</small></span><b>›</b></div><div class="demo-event"><i>🎨</i><span>کلاس نقاشی<small>امروز · ۱۱:۰۰</small></span><b>›</b></div>`,
  children: `<div class="demo-heading">کودکان <span>＋</span><small>۴۸ کودک · ۶ کلاس</small></div><div class="demo-search">⌕　جست‌وجوی نام کودک</div><div class="demo-person"><i>س</i><span>سارا احمدی<small>پروانه‌ها · حساسیت ندارد</small></span><b>تسویه</b></div><div class="demo-person"><i>آ</i><span>آرین کریمی<small>ستاره‌ها · حساسیت به بادام</small></span><b class="debt">بدهکار</b></div><div class="demo-person"><i>ن</i><span>نیلا رضایی<small>قاصدک‌ها · پرونده کامل</small></span><b>تسویه</b></div><div class="demo-person"><i>ا</i><span>امیر محمدی<small>ستاره‌ها · تماس ثبت شده</small></span><b class="debt">بدهکار</b></div>`,
  money: `<div class="demo-heading">خلاصه‌ی مالی <small>آبان ۱۴۰۵</small></div><div class="money-total"><small>مانده‌ی حساب‌های مهد</small><strong>۴۳,۲۰۰,۰۰۰ <small>تومان</small></strong><span>↑ ۱۲٪ نسبت به ماه قبل</span></div><div class="demo-money-row"><i>↙</i><span>شهریه‌ی دریافتی<small>۴۲ پرداخت این ماه</small></span><b>+۱۲۴م</b></div><div class="demo-money-row"><i>↗</i><span>هزینه‌های مهد<small>حقوق و خریدها</small></span><b class="cost">−۸۱م</b></div><div class="demo-money-row"><i>▣</i><span>رسیدهای آماده<small>برای اشتراک با والدین</small></span><b>۱۲</b></div>`,
  staff: `<div class="demo-heading">تیم مهد <span>＋</span><small>۱۲ همکار همراه</small></div><div class="staff-highlight"><i>♧</i><span><b>حضور امروز</b><small>۱۰ نفر حاضر · ۲ نفر مرخصی</small></span><strong>۸۳٪</strong></div><div class="demo-person"><i>ز</i><span>زهرا موسوی<small>مربی · پروانه‌ها</small></span><b>۱۲م</b></div><div class="demo-person"><i>ف</i><span>فاطمه نوری<small>مربی · ستاره‌ها</small></span><b>۱۱م</b></div><div class="demo-person"><i>م</i><span>مریم صادقی<small>آشپز · بیمه فعال</small></span><b>۸م</b></div><div class="payday">فیش حقوقی آبان آماده‌ی بررسی است <span>›</span></div>`,
};
const demoContent = document.querySelector('#demo-content');
function showDemo(tab) {
  demoContent.innerHTML = sample[tab] || sample.dashboard;
  document.querySelectorAll('.demo-tabs button').forEach((button) => {
    const selected = button.dataset.tab === tab;
    button.classList.toggle('selected', selected); button.setAttribute('aria-selected', String(selected));
  });
}
document.querySelector('.demo-tabs').addEventListener('click', (event) => {
  const tab = event.target.closest('button[data-tab]');
  if (tab) showDemo(tab.dataset.tab);
});
showDemo('dashboard');

document.querySelector('.contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const status = event.currentTarget.querySelector('.form-success');
  status.hidden = false;
  event.currentTarget.reset();
});

// Defer the Three.js bundle until the visual hero is close to the viewport.
let scenesStarted = false;
const heroCanvas = document.querySelector('#hero-canvas');
if (heroCanvas && 'IntersectionObserver' in window) {
  const sceneObserver = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting || scenesStarted) return;
    scenesStarted = true;
    sceneObserver.disconnect();
    const scenes = await import('./scene.js');
    scenes.initScenes();
  }, { rootMargin: '180px' });
  sceneObserver.observe(heroCanvas);
} else {
  import('./scene.js').then(({ initScenes }) => initScenes());
}
