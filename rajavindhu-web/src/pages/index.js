import Head from 'next/head';
import Link from 'next/link';
import StoreHeader from '../components/StoreHeader';
import StoreFooter from '../components/StoreFooter';

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--rv-green, #061b10)', color: 'var(--rv-cream, #f6eedb)' }}>
      <Head>
        <title>RajaVindhu — Royal Feasts</title>
      </Head>

      <StoreHeader activePage="home" />

      {/* Hero Section */}
      <section id="home" className="py-5" style={{ background: 'linear-gradient(135deg, #03140b 0%, #092218 100%)' }}>
        <div className="container py-4">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <div className="text-uppercase small mb-2" style={{ color: 'var(--rv-gold, #c9a33a)', letterSpacing: '0.18em' }}>
                RajaVindhu
              </div>
              <h1 className="display-4 fw-bold mb-3" style={{ color: 'var(--rv-cream, #f6eedb)' }}>
                Royal Feasts,<br />
                <span style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Ready in Minutes.</span>
              </h1>
              <p className="lead mb-4" style={{ opacity: 0.9 }}>
                Experience the legacy of royal kitchens with perfectly crafted pulaos, biryanis, and authentic masalas—made effortless for modern life.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link href="/products" className="btn btn-lg px-4" style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014', fontWeight: 700 }}>
                  Shop Now
                </Link>
                <a href="#about" className="btn btn-lg btn-outline-warning px-4">
                  Our Heritage
                </a>
                <a
                  href="https://wa.me/919247970511?text=I%20want%20to%20order%20the%20Rajula%20Pulao%20Kit"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-lg btn-outline-success px-4"
                >
                  Buy on WhatsApp
                </a>
              </div>
            </div>
            <div className="col-lg-5 text-center">
              <div className="p-4 rounded-4" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.35)' }}>
                <img src="/Images/logo.jpg" alt="RajaVindhu Royal Feasts" className="img-fluid rounded-3 mb-3" style={{ maxHeight: 220 }} />
                <h5 style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Rajula Pulao Kit</h5>
                <p className="small mb-3">100% Authentic · Premium Ingredients · Ready in Minutes</p>
                <Link href="/products" className="btn btn-sm" style={{ background: 'var(--rv-gold, #c9a33a)', color: '#102014', fontWeight: 600 }}>
                  Discover the Kit
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section id="menu" className="py-5" style={{ background: 'var(--rv-green-2, #092218)' }}>
        <div className="container">
          <div className="text-center mb-4">
            <div className="small text-uppercase" style={{ color: 'var(--rv-gold, #c9a33a)' }}>Our Menu</div>
            <h2 className="fw-bold" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Explore Categories</h2>
          </div>
          <div className="row g-3">
            {['Pulaos', 'Biryanis', 'Exclusive Masalas', 'Festivals and Offers', 'Flying Abroad'].map((cat) => (
              <div className="col-md-4 col-lg" key={cat}>
                <Link href="/products" className="text-decoration-none">
                  <div className="p-4 rounded-3 text-center h-100" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.28)' }}>
                    <h6 className="mb-2" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>{cat}</h6>
                    <span className="small text-light">Browse Products →</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-7">
              <div className="small text-uppercase mb-1" style={{ color: 'var(--rv-gold, #c9a33a)' }}>Our Heritage</div>
              <h2 className="fw-bold mb-3" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>About RajaVindhu</h2>
              <p>
                One masterpiece, infinite choices. Prepare an aromatic royal pulao or biryani in just a few easy steps using carefully sourced spices and authentic recipes.
              </p>
            </div>
            <div className="col-md-5" id="promise">
              <div className="p-4 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)', border: '1px solid rgba(201,163,58,0.28)' }}>
                <h5 style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Manufacturing Promise</h5>
                <ul className="small mb-0 ps-3">
                  <li>100% Authentic Royal Spice Blends</li>
                  <li>Hygienically Packed &amp; Sealed</li>
                  <li>Consistent Taste in Minutes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5" style={{ background: 'var(--rv-green-2, #092218)' }}>
        <div className="container">
          <h2 className="fw-bold mb-3" style={{ color: 'var(--rv-gold-2, #e6c86a)' }}>Contact Us</h2>
          <div className="row g-3">
            <div className="col-md-4">
              <div className="p-3 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)' }}>
                <div className="small text-muted">Orders</div>
                <a href="tel:+919247970511" className="text-warning text-decoration-none fw-semibold">+91 92479 70511</a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)' }}>
                <div className="small text-muted">Feedback</div>
                <a href="tel:+919652275999" className="text-warning text-decoration-none fw-semibold">+91 96522 75999</a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3 rounded-3" style={{ background: 'var(--rv-surface, #0c2b1a)' }}>
                <div className="small text-muted">Email</div>
                <a href="mailto:care@rajavindhu.com" className="text-warning text-decoration-none fw-semibold">care@rajavindhu.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StoreFooter />
    </div>
  );
}
