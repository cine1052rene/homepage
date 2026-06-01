const Auth = {
  getCurrentUser() {
    const id = sessionStorage.getItem('handly_uid');
    return id ? Store.getUserById(id) : null;
  },
  login(email, pw) {
    const user = Store.getUsers().find(u => u.email === email && u.pw === pw);
    if (!user) return { ok: false, msg: '이메일 또는 비밀번호가 틀렸어요' };
    sessionStorage.setItem('handly_uid', user.id);
    return { ok: true, user };
  },
  register(name, email, pw, role) {
    if (Store.getUsers().find(u => u.email === email)) return { ok: false, msg: '이미 사용 중인 이메일이에요' };
    const user = {
      id: Store.newId('u'),
      name, email, pw, role,
      status: role === 'seller' ? 'pending' : 'approved',
      bio: '',
    };
    Store.addUser(user);
    sessionStorage.setItem('handly_uid', user.id);
    return { ok: true, user };
  },
  logout() {
    sessionStorage.removeItem('handly_uid');
    location.href = 'index.html';
  },
  requireLogin() {
    if (!Auth.getCurrentUser()) {
      alert(t('msg.login_required'));
      location.href = 'auth.html';
      return false;
    }
    return true;
  },
  requireAdmin() {
    const u = Auth.getCurrentUser();
    if (!u || u.role !== 'admin') { location.href = 'index.html'; return false; }
    return true;
  },
  requireApprovedSeller() {
    const u = Auth.getCurrentUser();
    if (!u || u.role !== 'seller' || u.status !== 'approved') return false;
    return true;
  },
};
