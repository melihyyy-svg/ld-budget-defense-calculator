# L&D Budget Defense Calculator

L&D (Öğrenme & Gelişim) bütçe savunması için interaktif hesaplama aracı. Yönetim kurulu sunumlarında eğitim yatırımının ROI'sini, benchmark karşılaştırmalarını ve yatırım yapmama riskini somut verilerle ortaya koyar.

## Ekran Görüntüleri

| Şirket Verileri | Benchmark | ROI | Risk | Özet |
|---|---|---|---|---|
| Çalışan, maaş, bütçe girdileri | ATD & Türkiye karşılaştırması | Devir tasarrufu & verimlilik | Yatırım yapmamanın maliyeti | 7 madde executive summary |

## Özellikler

- **5 sekmeli** slide-bazlı navigasyon
- **Benchmark karşılaştırması** — ATD Global, ATD BEST, Türkiye Ortalaması, Türkiye Top %10
- **ROI hesaplayıcı** — devir maliyeti tasarrufu + verimlilik kazanımı
- **Risk analizi** — etki derecelerine göre sıralanmış risk matrisi
- **Yönetim özeti** — rakamlar anında güncellenen 7 maddelik executive summary
- Tüm hesaplamalar girdi değiştikçe **anlık güncellenir**

## Kurulum

```bash
git clone https://github.com/<your-username>/ld-budget-defense-calculator.git
cd ld-budget-defense-calculator
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

## Production Build

```bash
npm run build
npm run preview
```

## Kullanılan Benchmarklar

| Kaynak | Bordro % | Kişi Başı (USD) |
|---|---|---|
| ATD State of Industry (Global) | 3.0% | $1,252 |
| ATD BEST Award Kazananları | 4.5% | $1,850 |
| Türkiye Ortalaması | 1.5% | $480 |
| Türkiye Top %10 | 2.8% | $950 |

## ROI Metodolojisi

- **Devir tasarrufu**: Güçlü L&D programları personel devir oranını %10–25 azaltır (ATD). Hesaplamada konservatif %15 kullanılır.
- **Verimlilik kazanımı**: Eğitim yatırımı çalışan verimliliğini %5–8 artırır (McKinsey, Deloitte). Hesaplamada %6 kullanılır.

## Teknoloji

- React 18
- Vite 6
- Vanilla CSS (inline styles)

## Lisans

MIT
