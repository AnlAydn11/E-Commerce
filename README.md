# Mini E-Commerce New

Bu proje Vite + React ile yazilmis sifirdan kurulmus basit bir mini e-ticaret arayuzudur.

Uygulamada sunlar var:

- Urun listesi
- Sepete ekleme
- Adet artirma ve azaltma
- Ara toplam, kargo ve genel toplam hesabi
- Mobil uyumlu tek sayfa arayuz

## Projeyi calistirma

Proje klasorune girin:

```bash
cd /Users/anlaydn/Desktop/mini-ecommerce-new/mini-ecommerce-new
```

Gerekirse paketleri kurun:

```bash
npm install
```

Gelistirme sunucusunu baslatin:

```bash
npm run dev
```

Terminal size yerel adres verecek. Genelde su olur:

```bash
http://localhost:5173
```

Bu adresi tarayicida acinca uygulama calisir.

## Uretim derlemesi

Derleme almak icin:

```bash
npm run build
```

On izleme icin:

```bash
npm run preview
```

## Ana dosyalar

- `src/main.jsx`: uygulamanin giris noktasi
- `src/FreshShopApp.jsx`: urun ve sepet mantigi
- `src/fresh-shop.css`: sayfa stilleri
- `src/index.css`: genel stil ayarlari
