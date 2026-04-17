import React from "react";

const products = [
  {
    id: 1,
    name: "Minimal Chair",
    category: "Oturma",
    price: 2499,
    description: "Yumuşak dokulu kumaşı ve doğal meşe ayaklarıyla sıcak bir köşe oluşturur.",
    badge: "Best seller",
    image:
      "https://images.pexels.com/photos/7303782/pexels-photo-7303782.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Minimal ahsap sandalye",
    featured: true,
  },
  {
    id: 2,
    name: "Oak Desk",
    category: "Çalışma",
    price: 3890,
    description: "Dar alanlarda bile rahat kurulum sunan sade ve dayanıklı çalışma masası.",
    badge: "Studio pick",
    image:
      "https://images.pexels.com/photos/16446855/pexels-photo-16446855.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Açık meşeden çalışma masası",
    featured: true,
  },
  {
    id: 3,
    name: "Arc Lamp",
    category: "Aydınlatma",
    price: 1750,
    description: "Mat gölgesiyle akşamları daha yumuşak bir ışık veren modern lambader.",
    badge: "New drop",
    image:
      "https://images.pexels.com/photos/12155601/pexels-photo-12155601.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Sıcak tonlu modern lambader",
    featured: true,
  },
  {
    id: 4,
    name: "Soft Rug",
    category: "Dekor",
    price: 1320,
    description: "Salona hareket katan, kolay temizlenen ince dokulu zemin hali.",
    badge: "Editor's note",
    image:
      "https://images.pexels.com/photos/34667259/pexels-photo-34667259.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Dokulu dokuma hali bulunan ev ic mekani",
    featured: true,
  },
  {
    id: 5,
    name: "Cloud Sofa",
    category: "Oturma",
    price: 6490,
    description: "Derin oturumlu, yumuşak hatlı ve modern salon kurgularına uygun 3 kişilik koltuk.",
    badge: "Soft comfort",
    image:
      "https://images.pexels.com/photos/6585758/pexels-photo-6585758.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Modern krem kanepe",
    featured: false,
  },
  {
    id: 6,
    name: "Stone Side Table",
    category: "Dekor",
    price: 1890,
    description: "Doğal taş etkili yüzeyiyle koltuk yanına premium bir denge katan yan sehpa.",
    badge: "New arrival",
    image:
      "https://images.pexels.com/photos/6207946/pexels-photo-6207946.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Modern yan sehpa",
    featured: false,
  },
  {
    id: 7,
    name: "Frame Mirror",
    category: "Ayna",
    price: 2140,
    description: "İnce metal çerçevesiyle antre ve yatak odası için sade ama güçlü bir vurgu sunar.",
    badge: "Wall accent",
    image:
      "https://images.pexels.com/photos/6492403/pexels-photo-6492403.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Duvar aynasi",
    featured: false,
  },
  {
    id: 8,
    name: "Studio Shelf",
    category: "Depolama",
    price: 3290,
    description: "Açık raf sistemiyle obje sergilemek ve alana ritim katmak için tasarlanmış kitaplık.",
    badge: "Storage edit",
    image:
      "https://images.pexels.com/photos/6908363/pexels-photo-6908363.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Modern raf sistemi",
    featured: false,
  },
];

const shippingFee = 120;
const studioStats = [
  { value: "24h", label: "Hızlı teslim onayı" },
  { value: "4.9/5", label: "Tasarım deneyimi puanı" },
  { value: "12", label: "Kurgu koleksiyon" },
];
const highlights = [
  "Art direction odaklı premium yerleşim",
  "Modern editorial tipografi ve katmanlı arka plan",
  "Kolay ödeme yöntemiyle müşteri odaklı arayüz",
];

function formatPrice(value) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(value);
}

function getInitialCart() {
  return products.slice(0, 2).map((product, index) => ({
    ...product,
    quantity: index === 0 ? 1 : 2,
  }));
}

export default function FreshShopApp() {
  const [cartItems, setCartItems] = React.useState(getInitialCart);
  const [activeView, setActiveView] = React.useState("home");
  const [addedProductIds, setAddedProductIds] = React.useState([]);
  const heroRef = React.useRef(null);
  const cartRef = React.useRef(null);
  const allProductsRef = React.useRef(null);
  const featuredRef = React.useRef(null);
  const featuredProducts = products.filter((product) => product.featured);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const grandTotal = subtotal > 0 ? subtotal + shippingFee : 0;

  function addToCart(product) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });

    setAddedProductIds((currentIds) =>
      currentIds.includes(product.id) ? currentIds : [...currentIds, product.id]
    );

    window.setTimeout(() => {
      setAddedProductIds((currentIds) =>
        currentIds.filter((itemId) => itemId !== product.id)
      );
    }, 1400);
  }

  function updateQuantity(productId, nextQuantity) {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === productId ? { ...item, quantity: nextQuantity } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function goHome() {
    setActiveView("home");
    heroRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function goFeatured() {
    setActiveView("home");
    window.setTimeout(() => {
      featuredRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  function goCart() {
    setActiveView("cart");
    cartRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function goCheckout() {
    setActiveView("checkout");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goAllProducts() {
    setActiveView("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="shop-shell">
      <div className="studio-badge-wrap">
        <div className="studio-badge" aria-label="Lose Mind Studio marka etiketi">
          Lose Mind Studio
        </div>
      </div>

      <header className="shop-header">
        <div className="brand-lockup">

          <h2>Evin, senin hikayen.</h2>
          <p className="subtitle">
            Biz de bu hikayeyi en rahat, en şık ve en kullanışlı şekilde yazmana
            yardımcı oluyoruz. Tarzına uygun, uzun ömürlü ve ulaşılabilir
            mobilyalarla yaşam alanını yeniden keşfet.
          </p>
        </div>

        <nav className="top-nav" aria-label="Sayfa gezintisi">
          <button
            type="button"
            className={activeView === "home" ? "nav-button is-active" : "nav-button"}
            onClick={goHome}
          >
            Home
          </button>
          <button
            type="button"
            className={activeView === "products" ? "nav-button is-active" : "nav-button"}
            onClick={goAllProducts}
          >
            Tüm ürünler
          </button>
          <button
            type="button"
            className={
              activeView === "cart" || activeView === "checkout"
                ? "nav-button is-active"
                : "nav-button"
            }
            onClick={goCart}
          >
            Cart ({cartCount})
          </button>
        </nav>
      </header>

      {activeView === "checkout" ? (
        <section className="checkout-page">
          <div className="checkout-panel">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Checkout</p>
                <h2>Ödeme bilgileri</h2>
              </div>
              <button type="button" className="secondary-cta" onClick={goCart}>
                Sepete geri don
              </button>
            </div>



            <div className="checkout-layout">
              <form className="checkout-form">
                <label>
                  Ad soyad
                  <input type="text" placeholder="Adınızı girin" />
                </label>
                <label>
                  E-posta
                  <input type="email" placeholder="ornek@mail.com" />
                </label>
                <label>
                  Kart numarasi
                  <input type="text" placeholder="0000 0000 0000 0000" />
                </label>
                <div className="checkout-row">
                  <label>
                    Son kullanma
                    <input type="text" placeholder="AA/YY" />
                  </label>
                  <label>
                    CVV
                    <input type="text" placeholder="123" />
                  </label>
                </div>
                <label>
                  Adres
                  <textarea rows="4" placeholder="Teslimat adresi" />
                </label>
                <button type="button" className="checkout-button">
                  Ödemeyi Onayla
                </button>
              </form>

              <aside className="checkout-summary">
                <h3>Sipariş Özeti</h3>
                <div className="cart-list">
                  {cartItems.map((item) => (
                    <article className="cart-item" key={item.id}>
                      <div>
                        <h3>{item.name}</h3>
                        <p>
                          {item.quantity} adet x {formatPrice(item.price)}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <dl className="summary-list">
                  <div>
                    <dt>Ara toplam</dt>
                    <dd>{formatPrice(subtotal)}</dd>
                  </div>
                  <div>
                    <dt>Kargo</dt>
                    <dd>{formatPrice(shippingFee)}</dd>
                  </div>
                  <div className="summary-total">
                    <dt>Genel toplam</dt>
                    <dd>{formatPrice(grandTotal)}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>
      ) : activeView === "products" ? (
        <section className="all-products-page" ref={allProductsRef}>
          <div className="all-products-shell">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Full catalog</p>
                <h2>Tüm ürünler</h2>
              </div>
              <button type="button" className="secondary-cta" onClick={goHome}>
                Ana sayfaya dön
              </button>
            </div>

            <p className="catalog-copy">
              Koleksiyonun tüm parçalarını tek ekranda inceleyebilir, dilediğiniz
              ürünü doğrudan sepete ekleyebilirsiniz.
            </p>

            <div className="all-products-grid">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-visual">
                    {addedProductIds.includes(product.id) ? (
                      <span className="product-added-flag">Sepete eklendi</span>
                    ) : null}
                    <span className="product-badge">{product.badge}</span>
                    <img src={product.image} alt={product.alt} />
                  </div>
                  <div className="product-meta">
                    <span>{product.category}</span>
                    <strong>{formatPrice(product.price)}</strong>
                  </div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <button type="button" onClick={() => addToCart(product)}>
                    Sepete ekle
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <>
          <section className="hero-panel" ref={heroRef}>
            <div className="hero-copy">
              <p className="section-kicker">Curated interior objects</p>
              <h2>Designer dokunuşuyla hazırlanan premium vitrin</h2>


              <div className="hero-actions">
                <button type="button" className="primary-cta" onClick={goFeatured}>
                  Koleksiyonu İncele
                </button>
                <button type="button" className="secondary-cta" onClick={goCart}>
                  Sepeti Gör
                </button>
              </div>

              <ul className="hero-points">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="hero-visual">
              <div className="floating-card">
                <span className="floating-label">Spring Capsule Structure</span>
                <div
                  className="material-board"
                  aria-label="Oak wood, warm linen, brushed brass ve yumusak tas golgelerini temsil eden materyal panosu"
                >
                  <div className="material-stage">
                    <div className="wood-layer layer-base">
                      <span>Oak veneer</span>
                    </div>
                    <div className="wood-layer layer-mid">
                      <span>Soft linen wrap</span>
                    </div>
                    <div className="wood-layer layer-top">
                      <span>Brushed brass trim</span>
                    </div>
                    <div className="wood-layer layer-shadow">
                      <span>Stone shadow base</span>
                    </div>
                  </div>
                  <div className="detail-swatches">
                    <div className="swatch swatch-oak" />
                    <div className="swatch swatch-linen" />
                    <div className="swatch swatch-brass" />
                  </div>
                </div>
              </div>

              <div className="mini-note">
                <strong>Malzeme panosu</strong>
                <p>Oak wood, warm linen, brushed brass ve yumuşak taş gölgeleri.</p>
              </div>
            </div>
          </section>

          <section className="stats-row" aria-label="Koleksiyon istatistikleri">
            {studioStats.map((item) => (
              <article className="stat-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </section>

          <main className="shop-grid">
            <section className="catalog-card" ref={featuredRef}>
              <div className="section-heading">
                <p className="section-kicker">Collection</p>
                <h2>Öne Çıkan Ürünler</h2>
              </div>

              <div className="product-grid">
                {featuredProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className="product-visual">
                      <span className="product-badge">{product.badge}</span>
                      <img src={product.image} alt={product.alt} />
                    </div>
                    <div className="product-meta">
                      <span>{product.category}</span>
                      <strong>{formatPrice(product.price)}</strong>
                    </div>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <button type="button" onClick={() => addToCart(product)}>
                      Sepete ekle
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <aside className="cart-card" ref={cartRef}>
              <div className="section-heading">
                <p className="section-kicker">Sepet</p>
                <h2>{activeView === "cart" ? "Live cart" : "Sipariş Özeti"}</h2>
              </div>

              <div className="cart-intro">
                <p>Seçtiğiniz ürünler burada anlık olarak güncellenecektir</p>
              </div>

              {cartItems.length === 0 ? (
                <div className="empty-state">
                  <p>Sepet boş görünüyor.</p>
                  <button type="button" onClick={goHome}>
                    Ürünlere dön
                  </button>
                </div>
              ) : (
                <>
                  <div className="cart-list">
                    {cartItems.map((item) => (
                      <article className="cart-item" key={item.id}>
                        <div>
                          <h3>{item.name}</h3>
                          <p>{formatPrice(item.price)}</p>
                        </div>

                        <div className="quantity-controls">
                          <button
                            type="button"
                            aria-label={`${item.name} azalt`}
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`${item.name} artir`}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>

                  <dl className="summary-list">
                    <div>
                      <dt>Ara toplam</dt>
                      <dd>{formatPrice(subtotal)}</dd>
                    </div>
                    <div>
                      <dt>Kargo</dt>
                      <dd>{formatPrice(shippingFee)}</dd>
                    </div>
                    <div className="summary-total">
                      <dt>Genel toplam</dt>
                      <dd>{formatPrice(grandTotal)}</dd>
                    </div>
                  </dl>

                  <button type="button" className="checkout-button" onClick={goCheckout}>
                    Siparisi tamamla
                  </button>

                  <div className="trust-panel">
                    <div>
                      <strong>Secure checkout</strong>
                      <p>SSL destekli, tek sayfada hızlı satın alma akışı.</p>
                    </div>
                    <div>
                      <strong>Free styling note</strong>
                      <p>Her siparişe mekan uyumu için kısa dekor önerisi eklenir.</p>
                    </div>
                  </div>

                  <div className="contact-panel">
                    <div className="contact-copy">
                      <p className="section-kicker">Studio contact</p>
                      <h3>Lose Mind Studio</h3>
                      <p>Fener Mahallesi No: 214, Lara, Antalya</p>
                      <p>+90 216 555 01 27</p>
                      <p>hello@losemindstudio.com</p>
                      <p>Pzt - Cmt / 10:00 - 19:00</p>
                    </div>

                    <div
                      className="mini-map"
                      aria-label="Lose Mind Studio konumunu temsil eden stilize harita"
                    >
                      <div className="map-grid" />
                      <div className="map-road map-road-horizontal" />
                      <div className="map-road map-road-vertical" />
                      <div className="map-pin">
                        <span />
                      </div>
                      <div className="map-label">Studio</div>
                    </div>
                  </div>
                </>
              )}
            </aside>
          </main>
        </>
      )}
    </div>
  );
}
