const LANGS = {
  ko: {
    'nav.home':'홈','nav.shop':'쇼핑','nav.cart':'장바구니','nav.login':'로그인',
    'nav.register':'회원가입','nav.dashboard':'대시보드','nav.admin':'관리자','nav.logout':'로그아웃',
    'lang.toggle':'EN',
    'hero.badge':'✦ 검증된 핸드메이드 마켓',
    'hero.title':'손으로 만든\n특별한 이야기',
    'hero.sub':'입점 심사를 통과한 작가들의\n진짜 핸드메이드 작품을 만나보세요',
    'hero.cta_shop':'상품 둘러보기','hero.cta_sell':'작가로 입점하기',
    'section.categories':'카테고리','section.featured':'주목할 작품','section.why':'Handly를 선택하는 이유',
    'why.verified.title':'검증된 작가','why.verified.desc':'모든 작가는 입점 심사를 거쳐 검증됩니다',
    'why.direct.title':'직거래','why.direct.desc':'작가와 구매자가 직접 연결됩니다',
    'why.unique.title':'세상에 하나뿐','why.unique.desc':'어디에도 없는 유니크한 핸드메이드 작품',
    'products.all':'전체 상품','products.search':'상품 검색...',
    'products.sort.latest':'최신순','products.sort.low':'낮은 가격순','products.sort.high':'높은 가격순',
    'products.none':'상품이 없어요','products.add_cart':'담기',
    'detail.sold_by':'판매 작가','detail.add_cart':'장바구니 담기','detail.buy':'바로 구매','detail.desc':'상품 설명',
    'auth.tab.login':'로그인','auth.tab.register':'회원가입',
    'auth.name':'이름','auth.email':'이메일','auth.password':'비밀번호',
    'auth.as_buyer':'구매자로 가입','auth.as_seller':'작가로 입점 신청',
    'auth.seller_note':'⚠️ 작가 입점은 관리자 승인 후 활성화됩니다.',
    'auth.login_btn':'로그인','auth.register_btn':'가입하기',
    'auth.switch_register':'계정이 없으신가요? 회원가입 →',
    'auth.switch_login':'이미 계정이 있으신가요? 로그인 →',
    'seller.pending_title':'입점 승인 대기 중 ⏳',
    'seller.pending_desc':'관리자가 신청서를 검토 중이에요. 승인 후 상품을 등록할 수 있어요.',
    'seller.my_products':'내 상품 목록','seller.add':'+ 상품 등록',
    'seller.edit':'수정','seller.delete':'삭제',
    'seller.form.name':'상품명','seller.form.price':'가격 (₩)','seller.form.category':'카테고리',
    'seller.form.desc':'상품 설명','seller.form.image':'이미지 URL',
    'seller.form.save':'저장','seller.form.cancel':'취소',
    'admin.title':'관리자 패널',
    'admin.pending_sellers':'입점 대기 작가','admin.no_pending':'대기 중인 작가가 없어요',
    'admin.approve':'승인','admin.reject':'거절',
    'admin.categories':'카테고리 관리','admin.cat.add':'+ 카테고리 추가',
    'admin.cat.name_ko':'한국어 이름','admin.cat.name_en':'영어 이름','admin.cat.icon':'아이콘',
    'admin.cat.save':'추가','admin.cat.delete':'삭제',
    'admin.all_products':'전체 상품 관리','admin.product_delete':'삭제',
    'cart.title':'장바구니','cart.empty':'장바구니가 비었어요 🛒',
    'cart.remove':'삭제','cart.total':'합계','cart.checkout':'주문하기',
    'cart.done':'주문 완료! 감사합니다 🎉',
    'footer.copy':'© 2025 Handly. 손으로 만든 이야기.',
    'badge.pending':'승인 대기','badge.approved':'입점 완료',
    'msg.login_required':'로그인이 필요해요','msg.added_cart':'장바구니에 담겼어요!',
    'msg.deleted':'삭제됐어요','msg.saved':'저장됐어요',
  },
  en: {
    'nav.home':'Home','nav.shop':'Shop','nav.cart':'Cart','nav.login':'Login',
    'nav.register':'Sign Up','nav.dashboard':'Dashboard','nav.admin':'Admin','nav.logout':'Logout',
    'lang.toggle':'한',
    'hero.badge':'✦ Verified Handmade Market',
    'hero.title':'Handmade\nwith Soul',
    'hero.sub':'Discover authentic handmade works\nfrom verified artisans',
    'hero.cta_shop':'Explore Shop','hero.cta_sell':'Sell on Handly',
    'section.categories':'Categories','section.featured':'Featured Works','section.why':'Why Handly?',
    'why.verified.title':'Verified Artisans','why.verified.desc':'Every seller passes our artisan verification',
    'why.direct.title':'Direct Trade','why.direct.desc':'Connect directly with the makers',
    'why.unique.title':'One of a Kind','why.unique.desc':'Unique pieces you won\'t find anywhere else',
    'products.all':'All Products','products.search':'Search products...',
    'products.sort.latest':'Latest','products.sort.low':'Price: Low to High','products.sort.high':'Price: High to Low',
    'products.none':'No products found','products.add_cart':'Add',
    'detail.sold_by':'Sold by','detail.add_cart':'Add to Cart','detail.buy':'Buy Now','detail.desc':'Description',
    'auth.tab.login':'Login','auth.tab.register':'Sign Up',
    'auth.name':'Name','auth.email':'Email','auth.password':'Password',
    'auth.as_buyer':'Join as Buyer','auth.as_seller':'Apply as Artisan',
    'auth.seller_note':'⚠️ Artisan accounts require admin approval.',
    'auth.login_btn':'Login','auth.register_btn':'Sign Up',
    'auth.switch_register':"Don't have an account? Sign Up →",
    'auth.switch_login':'Already have an account? Login →',
    'seller.pending_title':'Pending Approval ⏳',
    'seller.pending_desc':'An admin is reviewing your application. You can list products after approval.',
    'seller.my_products':'My Products','seller.add':'+ Add Product',
    'seller.edit':'Edit','seller.delete':'Delete',
    'seller.form.name':'Product Name','seller.form.price':'Price (₩)','seller.form.category':'Category',
    'seller.form.desc':'Description','seller.form.image':'Image URL',
    'seller.form.save':'Save','seller.form.cancel':'Cancel',
    'admin.title':'Admin Panel',
    'admin.pending_sellers':'Pending Artisans','admin.no_pending':'No pending applications',
    'admin.approve':'Approve','admin.reject':'Reject',
    'admin.categories':'Category Management','admin.cat.add':'+ Add Category',
    'admin.cat.name_ko':'Korean Name','admin.cat.name_en':'English Name','admin.cat.icon':'Icon',
    'admin.cat.save':'Add','admin.cat.delete':'Delete',
    'admin.all_products':'All Products','admin.product_delete':'Delete',
    'cart.title':'Shopping Cart','cart.empty':'Your cart is empty 🛒',
    'cart.remove':'Remove','cart.total':'Total','cart.checkout':'Checkout',
    'cart.done':'Order placed! Thank you 🎉',
    'footer.copy':'© 2025 Handly. Made with love.',
    'badge.pending':'Pending','badge.approved':'Approved',
    'msg.login_required':'Please login first','msg.added_cart':'Added to cart!',
    'msg.deleted':'Deleted','msg.saved':'Saved',
  }
};

let currentLang = localStorage.getItem('handly_lang') || 'ko';

function t(key) {
  return (LANGS[currentLang] && LANGS[currentLang][key]) || (LANGS.ko && LANGS.ko[key]) || key;
}
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('handly_lang', lang);
  applyI18n();
  if (typeof onLangChange === 'function') onLangChange();
}
function toggleLang() { setLang(currentLang === 'ko' ? 'en' : 'ko'); }
function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  const btn = document.getElementById('langBtn');
  if (btn) btn.textContent = t('lang.toggle');
}
function catName(cat) {
  return currentLang === 'en' ? (cat.name_en || cat.name_ko) : cat.name_ko;
}
function productTitle(p) { return currentLang === 'en' ? (p.title_en || p.title_ko) : p.title_ko; }
function productDesc(p)  { return currentLang === 'en' ? (p.desc_en  || p.desc_ko)  : p.desc_ko;  }
