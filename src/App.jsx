import React, { useState, useEffect, useRef } from 'react';
import OrynLogo from './components/OrynLogo';
import './index.css';

// --------------------------------------------------------
// BİLEŞENLER
// --------------------------------------------------------

// KİMLİK DOĞRULAMA MODAL'I (GİRİŞ YAP / KAYIT OL)
const AuthModal = ({ mode, onClose, onLogin, switchMode }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Sahte giriş/kayıt işlemi
    const userData = {
      name: mode === 'register' ? name : 'Oryn Kullanıcısı',
      email: email,
    };
    onLogin(userData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-header">
          <h3 className="modal-title">{mode === 'login' ? 'Giriş Yap' : 'Hesap Oluştur'}</h3>
          <p className="modal-subtitle">
            {mode === 'login' ? 'Oryn ekibiyle mesajlaşmaya devam et.' : 'Projelerini hayata geçirmek için ilk adımı at.'}
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="form-group">
              <label className="form-label">Ad Soyad</label>
              <input type="text" className="form-input" placeholder="Adınız Soyadınız" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">E-posta</label>
            <input type="email" className="form-input" placeholder="ornek@sirket.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Şifre</label>
            <input type="password" className="form-input" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>
            {mode === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
          </button>
        </form>
        <div className="form-switch">
          {mode === 'login' ? (
            <>Hesabın yok mu? <span onClick={() => switchMode('register')}>Kayıt Ol</span></>
          ) : (
            <>Zaten hesabın var mı? <span onClick={() => switchMode('login')}>Giriş Yap</span></>
          )}
        </div>
      </div>
    </div>
  );
};

// KULLANICI PANELİ & MESAJLAŞMA (DASHBOARD)
const Dashboard = ({ user, onLogout, isDark, setIsDark }) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'agent', text: `Merhaba ${user.name}! Oryn ekibi olarak projeni dinlemek ve çözüm üretmek için buradayız. Nasıl yardımcı olabiliriz?` }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Kullanıcı mesajını ekle
    const newMsg = { id: Date.now(), sender: 'user', text: input };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');

    // Sahte otomatik yanıt simülasyonu
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        id: Date.now() + 1,
        sender: 'agent',
        text: 'Mesajınızı aldık. İlgili ekibimiz en kısa sürede size dönüş yapacak.'
      }]);
    }, 1000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="nav-brand">
          <OrynLogo size={26} variant={isDark ? "dark" : "light"} />
          <span className="nav-name">O<em>ry</em>n <span style={{fontSize: '14px', fontFamily: 'DM Mono', fontStyle: 'normal'}}>| Panel</span></span>
        </div>
        <div className="nav-actions">
          <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{user.email}</span>
          <button className="theme-toggle" onClick={() => setIsDark(!isDark)}>
            {isDark ? '☀️' : '🌙'}
          </button>
          <button className="btn-ghost" onClick={onLogout} style={{ padding: '8px 16px', fontSize: '12px' }}>Çıkış Yap</button>
        </div>
      </div>

      <div className="chat-box">
        <div className="chat-header">
          <div className="chat-avatar">O</div>
          <div>
            <div className="chat-title">Oryn Destek Ekibi</div>
            <div className="chat-status">Çevrimiçi</div>
          </div>
        </div>
        <div className="chat-messages">
          {messages.map((m) => (
            <div key={m.id} className={`msg ${m.sender === 'user' ? 'msg-user' : 'msg-agent'}`}>
              {m.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <form className="chat-input-area" onSubmit={sendMessage}>
          <input 
            type="text" 
            className="chat-input" 
            placeholder="Mesajınızı yazın..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="chat-send">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </form>
      </div>
    </div>
  );
};

// --------------------------------------------------------
// ANA UYGULAMA (APP)
// --------------------------------------------------------
function App() {
  const [isDark, setIsDark] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' veya 'register'
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  const openAuth = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  // EĞER KULLANICI GİRİŞ YAPMIŞSA PANELİ GÖSTER
  if (isLoggedIn) {
    return <Dashboard user={user} onLogout={handleLogout} isDark={isDark} setIsDark={setIsDark} />;
  }

  // GİRİŞ YAPMAMIŞSA TANITIM SAYFASINI GÖSTER
  return (
    <div className="page-container">
      {/* Navbar */}
      <nav className="nav">
        <div className="nav-brand" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <OrynLogo size={26} variant={isDark ? "dark" : "light"} />
          <span className="nav-name">O<em>ry</em>n</span>
        </div>
        <ul className="nav-links">
          <li onClick={() => scrollToSection('hakkimizda')}>Biz Kimiz?</li>
          <li onClick={() => scrollToSection('hizmetler')}>Hizmetlerimiz</li>
          <li onClick={() => scrollToSection('yaklasim')}>Yaklaşımımız</li>
        </ul>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={() => setIsDark(!isDark)} title="Temayı Değiştir">
            {isDark ? '☀️' : '🌙'}
          </button>
          <button className="btn-ghost" onClick={() => openAuth('login')} style={{ border: 'none' }}>Giriş Yap</button>
          <button className="nav-cta" onClick={() => openAuth('register')}>Kayıt Ol</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="wh-symbol-float">
          <OrynLogo size={320} variant="dark" />
        </div>
        
        <div className="hero-content">
          <span className="wh-eyebrow">Teknoloji & İnovasyon Ortağınız</span>
          <h1 className="wh-headline">Geleceği<br/><em>birlikte</em><br/>inşa edelim.</h1>
          <p className="wh-sub">
            Oryn, kurumların dijital dönüşüm süreçlerine liderlik eden, uçtan uca yapay zeka ve inovasyon odaklı hizmetler sunan bir teknoloji şirketidir.
          </p>
          <div className="wh-btns">
            <button className="btn-primary" onClick={() => openAuth('register')}>Projeyi Konuşalım</button>
            <button className="btn-ghost" onClick={() => scrollToSection('hizmetler')}>Neler Yapıyoruz? ↓</button>
          </div>
        </div>
      </section>

      {/* Biz Kimiz? (Misyon & Vizyon) */}
      <section id="hakkimizda" className="meaning-section">
        <div className="sec-header">
          <p className="sec-tag">Hakkımızda</p>
          <h2 className="sec-title">Sizi Anlıyor, Çözüm Üretiyoruz</h2>
        </div>
        <div className="meaning">
          <div className="mc">
            <h3>Misyonumuz</h3>
            <p>Amacımız, işletmenizin karşılaştığı zorlukları dinlemek ve bu sorunları <strong>yapay zeka</strong> destekli akıllı sistemlerle kesin çözüme kavuşturmaktır. Problemleri teknoloji fırsatına dönüştürüyoruz.</p>
          </div>
          <div className="mc">
            <h3>Yaklaşımımız</h3>
            <p>Sadece bir yazılım sunmuyoruz. Sorununuzun kök nedenine iniyor, size zaman ve verimlilik kazandıran, doğrudan <strong>işinize değer katan</strong> sonuç odaklı projeler inşa ediyoruz.</p>
          </div>
        </div>
      </section>

      {/* Hizmetlerimiz */}
      <section id="hizmetler" className="features">
        <div className="sec-header">
          <p className="sec-tag">Uzmanlık Alanlarımız</p>
          <h2 className="sec-title">Nasıl Yardımcı Olabiliriz?</h2>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="fc-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <h3>Yapay Zeka Çözümleri</h3>
            <p>İş süreçlerinizi optimize edecek, size özel tasarlanmış yapay zeka modelleri ve akıllı otomasyon sistemleri geliştiriyoruz.</p>
          </div>
          <div className="feature-card">
            <div className="fc-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
            </div>
            <h3>Özel Yazılım Geliştirme</h3>
            <p>Hazır paketlerin yetmediği noktalarda, tamamen sizin ihtiyaçlarınıza göre şekillendirilmiş web ve mobil uygulamalar üretiyoruz.</p>
          </div>
          <div className="feature-card">
            <div className="fc-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
            </div>
            <h3>Veri ve Analitik</h3>
            <p>Karmaşık verilerinizi anlamlandırarak şirketiniz için stratejik içgörülere dönüştürüyor, veriye dayalı karar almanızı sağlıyoruz.</p>
          </div>
        </div>
      </section>

      {/* Yaklaşımımız */}
      <section id="yaklasim" className="features">
        <div className="sec-header">
          <p className="sec-tag">Çalışma Şeklimiz</p>
          <h2 className="sec-title">Başarıya Giden Yol</h2>
        </div>
        <div className="solutions-grid">
          <div className="solution-card">
            <h3>1. Keşif & Strateji</h3>
            <p>Sizi dinliyor, sektörünüzü inceliyor ve en doğru teknolojik altyapıyı belirleyerek size özel bir yol haritası çıkarıyoruz.</p>
          </div>
          <div className="solution-card">
            <h3>2. Geliştirme & Tasarım</h3>
            <p>Şeffaf bir iletişimle fikirlerinizi kodlara ve modern arayüzlere döküyor, sizi her adımda bilgilendiriyoruz.</p>
          </div>
          <div className="solution-card">
            <h3>3. Test & Teslimat</h3>
            <p>Oluşturulan ürünün tüm sınır testlerini yapıyor, hatasız ve yüksek performanslı bir şekilde canlıya alıyoruz.</p>
          </div>
          <div className="solution-card">
            <h3>4. Bakım & Sürdürülebilirlik</h3>
            <p>Proje tesliminden sonra da yanınızdayız. Gelişen teknolojiler doğrultusunda sistemlerinizi güncel tutuyoruz.</p>
          </div>
        </div>
      </section>

      {/* İletişim */}
      <section id="iletisim" className="features">
        <div className="contact-banner">
          <div className="cb-content">
            <p className="sec-tag" style={{color: 'var(--brand-warm2)'}}>Birlikte Çalışalım</p>
            <h2 className="sec-title" style={{color: '#fff', fontSize: '42px', marginBottom: '20px'}}>Sıradaki büyük fikrinizi hayata geçirelim.</h2>
            <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '16px', maxWidth: '500px', marginBottom: '32px'}}>
              Hemen bir kullanıcı hesabı oluşturarak bize projenizden bahsedin, hızlıca süreci başlatalım.
            </p>
            <button className="btn-primary" style={{display: 'inline-block', fontSize: '16px', padding: '16px 36px'}} onClick={() => openAuth('register')}>
              Hesap Oluştur ve Mesaj At
            </button>
          </div>
          <div className="cb-pattern">
            <OrynLogo size={400} variant="dark" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="nav-brand" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="nav-name" style={{ color: 'var(--text-main)' }}>O<em>ry</em>n</span>
          </div>
          <div className="footer-links">
            <span>© 2025 Oryn Teknoloji ve İnovasyon Hizmetleri</span>
            <span>LinkedIn</span>
            <span>Gizlilik</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal Eklemesi */}
      {showAuthModal && (
        <AuthModal 
          mode={authMode} 
          onClose={() => setShowAuthModal(false)} 
          onLogin={handleLogin}
          switchMode={setAuthMode}
        />
      )}
    </div>
  );
}

export default App;
