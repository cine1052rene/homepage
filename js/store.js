// ── 초기 데이터 ──────────────────────────────────────────
const SEED_CATEGORIES = [
  { id: 'jewelry', name_ko: '액세서리 · 주얼리', name_en: 'Accessories · Jewelry', icon: '💍' },
  { id: 'fabric',  name_ko: '패브릭 · 소품',     name_en: 'Fabric · Crafts',         icon: '🧵' },
  { id: 'art',     name_ko: '그림 · 일러스트',   name_en: 'Art · Illustration',       icon: '🎨' },
];

const SEED_USERS = [
  { id:'u0', name:'관리자',  email:'admin@handly.com',        pw:'admin123',  role:'admin',  status:'approved' },
  { id:'u1', name:'김민지',  email:'minjicraft@email.com',    pw:'seller123', role:'seller', status:'approved', bio:'비즈와 실로 만드는 작가입니다' },
  { id:'u2', name:'박서연',  email:'seoyeon.art@email.com',   pw:'seller123', role:'seller', status:'approved', bio:'일상의 아름다움을 그림으로 표현해요' },
  { id:'u3', name:'이하은',  email:'haeun.fabric@email.com',  pw:'seller123', role:'seller', status:'approved', bio:'따뜻한 패브릭 소품을 만들어요' },
  { id:'u4', name:'최지원',  email:'jiwon.hands@email.com',   pw:'seller123', role:'seller', status:'pending',  bio:'레진 공예 작가입니다' },
  { id:'u5', name:'정유나',  email:'yuna.make@email.com',     pw:'seller123', role:'seller', status:'pending',  bio:'자수와 뜨개질로 소품을 만들어요' },
  { id:'u6', name:'홍길동',  email:'buyer1@email.com',        pw:'buyer123',  role:'buyer',  status:'approved' },
  { id:'u7', name:'김영희',  email:'buyer2@email.com',        pw:'buyer123',  role:'buyer',  status:'approved' },
];

const SEED_PRODUCTS = [
  { id:'p1',  sellerId:'u1', title_ko:'달빛 비즈 귀걸이',   title_en:'Moonlight Bead Earrings',   price:18000, category:'jewelry', desc_ko:'부드러운 색감의 비즈로 만든 귀걸이. 데일리 착용에 딱이에요.', desc_en:'Handmade bead earrings in soft tones. Perfect for everyday wear.', image:'https://picsum.photos/seed/p1hand/500/500', createdAt:'2025-02-10' },
  { id:'p2',  sellerId:'u1', title_ko:'자개 꽃 목걸이',     title_en:'Mother of Pearl Necklace',  price:32000, category:'jewelry', desc_ko:'천연 자개를 세심하게 가공한 꽃 모양 목걸이입니다.', desc_en:'Delicate flower necklace crafted from natural mother of pearl.', image:'https://picsum.photos/seed/p2hand/500/500', createdAt:'2025-02-15' },
  { id:'p3',  sellerId:'u1', title_ko:'실버 와이어 반지',   title_en:'Silver Wire Ring',          price:14000, category:'jewelry', desc_ko:'은 실을 꼬아 만든 심플한 반지예요.', desc_en:'Simple ring twisted from fine silver wire.', image:'https://picsum.photos/seed/p3hand/500/500', createdAt:'2025-03-01' },
  { id:'p4',  sellerId:'u1', title_ko:'터키석 팔찌',        title_en:'Turquoise Bracelet',        price:22000, category:'jewelry', desc_ko:'천연 터키석으로 만든 여름 팔찌입니다.', desc_en:'Summer bracelet made with natural turquoise stones.', image:'https://picsum.photos/seed/p4hand/500/500', createdAt:'2025-03-10' },
  { id:'p5',  sellerId:'u3', title_ko:'리넨 미니 파우치',   title_en:'Linen Mini Pouch',          price:12000, category:'fabric',  desc_ko:'고급 리넨으로 만든 미니 파우치. 선물용으로도 좋아요.', desc_en:'Mini pouch made from premium linen. Great as a gift.', image:'https://picsum.photos/seed/p5hand/500/500', createdAt:'2025-02-20' },
  { id:'p6',  sellerId:'u3', title_ko:'코바늘 곰돌이 인형', title_en:'Crochet Bear Doll',         price:35000, category:'fabric',  desc_ko:'코바늘로 뜬 귀여운 곰돌이 인형이에요.', desc_en:'Cute hand-crocheted bear doll.', image:'https://picsum.photos/seed/p6hand/500/500', createdAt:'2025-02-28' },
  { id:'p7',  sellerId:'u3', title_ko:'자수 쿠션커버',      title_en:'Embroidered Cushion Cover', price:28000, category:'fabric',  desc_ko:'손자수로 꽃을 수놓은 쿠션 커버예요.', desc_en:'Cushion cover with hand-embroidered floral pattern.', image:'https://picsum.photos/seed/p7hand/500/500', createdAt:'2025-03-05' },
  { id:'p8',  sellerId:'u3', title_ko:'핸드페인팅 에코백',  title_en:'Hand-painted Eco Bag',      price:19000, category:'fabric',  desc_ko:'손으로 직접 그린 그림이 들어간 에코백입니다.', desc_en:'Eco bag with hand-painted illustrations.', image:'https://picsum.photos/seed/p8hand/500/500', createdAt:'2025-03-20' },
  { id:'p9',  sellerId:'u2', title_ko:'봄 풍경 아트 프린트',title_en:'Spring Landscape Print',   price:25000, category:'art',     desc_ko:'A4 봄 풍경 그림. 디지털 파일 포함.', desc_en:'A4 spring landscape print. Digital file included.', image:'https://picsum.photos/seed/p9hand/500/500', createdAt:'2025-02-05' },
  { id:'p10', sellerId:'u2', title_ko:'고양이 일러스트 프린트', title_en:'Cat Illustration Print',price:20000, category:'art',     desc_ko:'귀여운 고양이 일러스트 프린트예요.', desc_en:'Cute cat illustration print.', image:'https://picsum.photos/seed/p10hand/500/500', createdAt:'2025-03-02' },
  { id:'p11', sellerId:'u2', title_ko:'수채화 꽃다발',      title_en:'Watercolor Bouquet',        price:30000, category:'art',     desc_ko:'직접 그린 수채화 꽃다발 원화입니다.', desc_en:'Original watercolor bouquet painting.', image:'https://picsum.photos/seed/p11hand/500/500', createdAt:'2025-03-15' },
  { id:'p12', sellerId:'u2', title_ko:'미니 캔버스 추상화', title_en:'Mini Canvas Abstract',      price:45000, category:'art',     desc_ko:'10×10cm 미니 캔버스 추상 작품이에요.', desc_en:'Abstract painting on a 10×10cm mini canvas.', image:'https://picsum.photos/seed/p12hand/500/500', createdAt:'2025-04-01' },
];

// ── localStorage 키 ──────────────────────────────────────
const KEYS = { users:'handly_users', products:'handly_products', categories:'handly_cats', cart:'handly_cart' };

function seed() {
  if (!localStorage.getItem(KEYS.users))      localStorage.setItem(KEYS.users,      JSON.stringify(SEED_USERS));
  if (!localStorage.getItem(KEYS.products))   localStorage.setItem(KEYS.products,   JSON.stringify(SEED_PRODUCTS));
  if (!localStorage.getItem(KEYS.categories)) localStorage.setItem(KEYS.categories, JSON.stringify(SEED_CATEGORIES));
  if (!localStorage.getItem(KEYS.cart))       localStorage.setItem(KEYS.cart,       JSON.stringify([]));
}

// ── CRUD helpers ─────────────────────────────────────────
const Store = {
  // 카테고리
  getCategories() { return JSON.parse(localStorage.getItem(KEYS.categories)) || []; },
  saveCategories(arr) { localStorage.setItem(KEYS.categories, JSON.stringify(arr)); },
  addCategory(cat) { const a = Store.getCategories(); a.push(cat); Store.saveCategories(a); },
  deleteCategory(id) { Store.saveCategories(Store.getCategories().filter(c => c.id !== id)); },

  // 유저
  getUsers()  { return JSON.parse(localStorage.getItem(KEYS.users)) || []; },
  saveUsers(arr) { localStorage.setItem(KEYS.users, JSON.stringify(arr)); },
  getUserById(id) { return Store.getUsers().find(u => u.id === id); },
  updateUser(id, data) {
    const users = Store.getUsers();
    const i = users.findIndex(u => u.id === id);
    if (i >= 0) { users[i] = { ...users[i], ...data }; Store.saveUsers(users); }
  },
  addUser(user) { const u = Store.getUsers(); u.push(user); Store.saveUsers(u); },
  getPendingSellers() { return Store.getUsers().filter(u => u.role === 'seller' && u.status === 'pending'); },
  getApprovedSellers(){ return Store.getUsers().filter(u => u.role === 'seller' && u.status === 'approved'); },

  // 상품
  getProducts()  { return JSON.parse(localStorage.getItem(KEYS.products)) || []; },
  saveProducts(arr) { localStorage.setItem(KEYS.products, JSON.stringify(arr)); },
  getProductById(id) { return Store.getProducts().find(p => p.id === id); },
  getProductsBySeller(sid) { return Store.getProducts().filter(p => p.sellerId === sid); },
  getProductsByCategory(cat) { return Store.getProducts().filter(p => p.category === cat); },
  addProduct(p)  { const arr = Store.getProducts(); arr.push(p); Store.saveProducts(arr); },
  updateProduct(id, data) {
    const arr = Store.getProducts();
    const i = arr.findIndex(p => p.id === id);
    if (i >= 0) { arr[i] = { ...arr[i], ...data }; Store.saveProducts(arr); }
  },
  deleteProduct(id) { Store.saveProducts(Store.getProducts().filter(p => p.id !== id)); },

  // 장바구니
  getCart()  { return JSON.parse(localStorage.getItem(KEYS.cart)) || []; },
  saveCart(arr) { localStorage.setItem(KEYS.cart, JSON.stringify(arr)); },
  addToCart(productId) {
    const cart = Store.getCart();
    const item = cart.find(i => i.productId === productId);
    if (item) item.qty++;
    else cart.push({ productId, qty: 1 });
    Store.saveCart(cart);
  },
  removeFromCart(productId) { Store.saveCart(Store.getCart().filter(i => i.productId !== productId)); },
  clearCart() { Store.saveCart([]); },
  getCartCount() { return Store.getCart().reduce((s, i) => s + i.qty, 0); },

  // 유틸
  newId(prefix) { return prefix + Date.now(); },
  formatPrice(n) { return '₩' + Number(n).toLocaleString(); },
};

seed();
