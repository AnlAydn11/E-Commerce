# Mini E-Commerce New

Bu proje Vite + React ile yazılmış sıfırdan kurulmuş basit bir mini e-ticaret arayüzüdür.

Uygulamada şunlar var:

- Ürün listesi
- Sepete ekleme
- Adet arttırma ve azaltma
- Ara toplam, kargo ve genel toplam hesabı
- Mobil uyumlu tek sayfa arayüz

## Projeyi Çalıştırma

Proje klasorune girin:

```bash
cd /Users/anlaydn/Desktop/mini-ecommerce-new/mini-ecommerce-new
```

Gerekirse paketleri kurun:

```bash
npm install
```

Gelistirme sunucusunu başlatın:

```bash
npm run dev
```

Terminal size yerel adres verecek. Genelde şu olur:

```bash
http://localhost:5173
```

Bu adresi tarayıcıda açınca uygulama çalışır.

## Uretim derlemesi

Derleme almak icin:

```bash
npm run build
```

Ön izleme için:

```bash
npm run preview
```

## Ana dosyalar

- `src/main.jsx`: uygulamanin giris noktasi
- `src/FreshShopApp.jsx`: urun ve sepet mantigi
- `src/fresh-shop.css`: sayfa stilleri
- `src/index.css`: genel stil ayarlari
