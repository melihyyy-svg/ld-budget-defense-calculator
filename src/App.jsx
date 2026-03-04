import { useState, useMemo } from "react";

const formatNumber = (n) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return n.toLocaleString("tr-TR");
};

const formatCurrency = (n) => `₺${formatNumber(n)}`;

const BENCHMARKS = {
  atd_global: { label: "ATD Global Ortalaması", pctPayroll: 3.0, perEmployee: 1252 },
  atd_best: { label: "ATD BEST Kazananları", pctPayroll: 4.5, perEmployee: 1850 },
  turkey_avg: { label: "Türkiye Ortalaması", pctPayroll: 1.5, perEmployee: 480 },
  turkey_top: { label: "Türkiye Top 10%", pctPayroll: 2.8, perEmployee: 950 },
};

const SLIDES = [
  { id: "input", title: "Şirket Verileri", icon: "📊" },
  { id: "benchmark", title: "Benchmark", icon: "📐" },
  { id: "roi", title: "ROI Hesaplama", icon: "💰" },
  { id: "risk", title: "Risk Analizi", icon: "⚠️" },
  { id: "summary", title: "Yönetim Özeti", icon: "📋" },
];

function InputField({ label, value, onChange, suffix, prefix, hint }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: "block", fontSize: 13, color: "#8a9bb5", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.02em" }}>
        {label}
      </label>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {prefix && <span style={{ color: "#5b7a9d", fontSize: 15, fontWeight: 600 }}>{prefix}</span>}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          style={{
            flex: 1, padding: "10px 14px", borderRadius: 10, border: "1px solid #2a3a52",
            background: "#0f1a2e", color: "#e8edf5", fontSize: 16, fontFamily: "'JetBrains Mono', monospace",
            outline: "none", transition: "border-color 0.2s",
          }}
          onFocus={(e) => e.target.style.borderColor = "#3b82f6"}
          onBlur={(e) => e.target.style.borderColor = "#2a3a52"}
        />
        {suffix && <span style={{ color: "#5b7a9d", fontSize: 14 }}>{suffix}</span>}
      </div>
      {hint && <div style={{ fontSize: 11, color: "#5b7a9d", marginTop: 4 }}>{hint}</div>}
    </div>
  );
}

function MetricCard({ label, value, sub, color = "#3b82f6", large }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #111d33 0%, #0d1527 100%)",
      border: `1px solid ${color}22`, borderRadius: 14, padding: large ? "24px 20px" : "16px 14px",
      flex: 1, minWidth: 140, position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${color}, transparent)` }} />
      <div style={{ fontSize: 11, color: "#6b7fa0", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
      <div style={{ fontSize: large ? 28 : 22, fontWeight: 700, color, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: "#5b7a9d", marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function BarChart({ items, maxVal }) {
  const max = maxVal || Math.max(...items.map((i) => i.value));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 140, fontSize: 12, color: "#8a9bb5", textAlign: "right", fontFamily: "'DM Sans', sans-serif" }}>{item.label}</div>
          <div style={{ flex: 1, height: 28, background: "#111d33", borderRadius: 6, overflow: "hidden", position: "relative" }}>
            <div style={{
              width: `${Math.min((item.value / max) * 100, 100)}%`, height: "100%",
              background: item.highlight ? "linear-gradient(90deg, #f59e0b, #f97316)" : `linear-gradient(90deg, ${item.color || "#3b82f6"}, ${item.color || "#3b82f6"}88)`,
              borderRadius: 6, transition: "width 0.6s ease", display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 8,
            }}>
              <span style={{ fontSize: 11, color: "#fff", fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>{item.display || item.value}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LDBudgetDefenseCalculator() {
  const [slide, setSlide] = useState(0);

  // Inputs
  const [headcount, setHeadcount] = useState(9000);
  const [avgSalary, setAvgSalary] = useState(45000);
  const [currentBudget, setCurrentBudget] = useState(8000000);
  const [turnoverRate, setTurnoverRate] = useState(18);
  const [replacementCostMultiplier, setReplacementCostMultiplier] = useState(1.5);
  const [proposedBudget, setProposedBudget] = useState(15000000);

  const calc = useMemo(() => {
    const totalPayroll = headcount * avgSalary * 12;
    const currentPctPayroll = totalPayroll > 0 ? (currentBudget / totalPayroll) * 100 : 0;
    const proposedPctPayroll = totalPayroll > 0 ? (proposedBudget / totalPayroll) * 100 : 0;
    const currentPerEmployee = headcount > 0 ? currentBudget / headcount : 0;
    const proposedPerEmployee = headcount > 0 ? proposedBudget / headcount : 0;

    // ROI: turnover reduction
    const annualTurnover = headcount * (turnoverRate / 100);
    const costPerReplacement = avgSalary * 12 * replacementCostMultiplier;
    const totalTurnoverCost = annualTurnover * costPerReplacement;
    const estimatedTurnoverReduction = 0.15; // conservative 15% from strong L&D
    const turnoverSavings = totalTurnoverCost * estimatedTurnoverReduction;

    // Productivity
    const productivityGainPct = 0.06; // 6% from ATD research
    const productivityGain = totalPayroll * productivityGainPct;

    const totalROI = turnoverSavings + productivityGain;
    const roiMultiplier = proposedBudget > 0 ? totalROI / proposedBudget : 0;

    // Risk: cost of NOT investing
    const gapVsBest = Math.max(0, (BENCHMARKS.atd_best.pctPayroll / 100) * totalPayroll - currentBudget);
    const competitorRisk = totalTurnoverCost * 0.3; // 30% of turnover attributable to underdevelopment

    return {
      totalPayroll, currentPctPayroll, proposedPctPayroll,
      currentPerEmployee, proposedPerEmployee,
      annualTurnover, costPerReplacement, totalTurnoverCost,
      turnoverSavings, productivityGain, totalROI, roiMultiplier,
      gapVsBest, competitorRisk,
    };
  }, [headcount, avgSalary, currentBudget, turnoverRate, replacementCostMultiplier, proposedBudget]);

  const renderSlide = () => {
    switch (SLIDES[slide].id) {
      case "input":
        return (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div>
              <InputField label="Toplam Çalışan Sayısı" value={headcount} onChange={setHeadcount} suffix="kişi" />
              <InputField label="Ortalama Aylık Brüt Maaş" value={avgSalary} onChange={setAvgSalary} prefix="₺" hint="Tüm çalışan ortalaması" />
              <InputField label="Mevcut Yıllık L&D Bütçesi" value={currentBudget} onChange={setCurrentBudget} prefix="₺" />
            </div>
            <div>
              <InputField label="Yıllık Personel Devir Oranı" value={turnoverRate} onChange={setTurnoverRate} suffix="%" />
              <InputField label="İşe Alım Maliyet Çarpanı" value={replacementCostMultiplier} onChange={setReplacementCostMultiplier} suffix="x yıllık maaş" hint="Genelde 1.0x – 2.0x arası" />
              <InputField label="Talep Edilen Yeni Bütçe" value={proposedBudget} onChange={setProposedBudget} prefix="₺" />
            </div>
            <div style={{ gridColumn: "1 / -1", display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
              <MetricCard label="Toplam Bordro" value={formatCurrency(calc.totalPayroll)} color="#3b82f6" />
              <MetricCard label="Mevcut % Bordro" value={`${calc.currentPctPayroll.toFixed(2)}%`} color={calc.currentPctPayroll < 1.5 ? "#ef4444" : "#22c55e"} />
              <MetricCard label="Kişi Başı Mevcut" value={formatCurrency(calc.currentPerEmployee)} color="#8b5cf6" />
              <MetricCard label="Kişi Başı Teklif" value={formatCurrency(calc.proposedPerEmployee)} color="#f59e0b" />
            </div>
          </div>
        );

      case "benchmark":
        const benchItems = Object.entries(BENCHMARKS).map(([key, b]) => ({
          label: b.label,
          value: b.pctPayroll,
          display: `${b.pctPayroll}%`,
          color: key.includes("turkey") ? "#8b5cf6" : "#3b82f6",
        }));
        benchItems.push({
          label: "📍 Mevcut Durumunuz",
          value: calc.currentPctPayroll,
          display: `${calc.currentPctPayroll.toFixed(2)}%`,
          highlight: true,
        });
        benchItems.push({
          label: "🎯 Teklif Edilen",
          value: calc.proposedPctPayroll,
          display: `${calc.proposedPctPayroll.toFixed(2)}%`,
          color: "#22c55e",
        });
        benchItems.sort((a, b) => a.value - b.value);

        const perEmpItems = [
          { label: "ATD Global", value: BENCHMARKS.atd_global.perEmployee * 35, display: `₺${formatNumber(BENCHMARKS.atd_global.perEmployee * 35)}`, color: "#3b82f6" },
          { label: "ATD BEST", value: BENCHMARKS.atd_best.perEmployee * 35, display: `₺${formatNumber(BENCHMARKS.atd_best.perEmployee * 35)}`, color: "#3b82f6" },
          { label: "Türkiye Ort.", value: BENCHMARKS.turkey_avg.perEmployee * 35, display: `₺${formatNumber(BENCHMARKS.turkey_avg.perEmployee * 35)}`, color: "#8b5cf6" },
          { label: "📍 Mevcut", value: calc.currentPerEmployee, display: formatCurrency(calc.currentPerEmployee), highlight: true },
          { label: "🎯 Teklif", value: calc.proposedPerEmployee, display: formatCurrency(calc.proposedPerEmployee), color: "#22c55e" },
        ].sort((a, b) => a.value - b.value);

        return (
          <div>
            <h3 style={{ fontSize: 15, color: "#8a9bb5", marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }}>Bordro Yüzdesi Karşılaştırması</h3>
            <BarChart items={benchItems} maxVal={5} />
            <h3 style={{ fontSize: 15, color: "#8a9bb5", margin: "28px 0 16px", fontFamily: "'DM Sans', sans-serif" }}>Kişi Başı Yatırım (₺ / TL eşdeğeri)</h3>
            <BarChart items={perEmpItems} />

          </div>
        );

      case "roi":
        return (
          <div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
              <MetricCard label="Yıllık Devir Maliyeti" value={formatCurrency(calc.totalTurnoverCost)} sub={`${calc.annualTurnover.toFixed(0)} kişi × ${formatCurrency(calc.costPerReplacement)}`} color="#ef4444" large />
              <MetricCard label="Tahmini Devir Tasarrufu" value={formatCurrency(calc.turnoverSavings)} sub="L&D ile %15 devir azaltma" color="#22c55e" large />
              <MetricCard label="Verimlilik Kazanımı" value={formatCurrency(calc.productivityGain)} sub="ATD araştırma: %6 verimlilik artışı" color="#3b82f6" large />
            </div>
            <div style={{ padding: 20, background: "linear-gradient(135deg, #0a2a1a 0%, #0d1527 100%)", borderRadius: 14, border: "1px solid #22c55e33", textAlign: "center" }}>
              <div style={{ fontSize: 12, color: "#6b7fa0", textTransform: "uppercase", letterSpacing: "0.1em" }}>Toplam Tahmini Getiri</div>
              <div style={{ fontSize: 36, fontWeight: 700, color: "#22c55e", fontFamily: "'JetBrains Mono', monospace", margin: "8px 0" }}>{formatCurrency(calc.totalROI)}</div>
              <div style={{ fontSize: 14, color: "#8a9bb5" }}>
                ROI Çarpanı: <span style={{ color: "#f59e0b", fontWeight: 700, fontSize: 18 }}>{calc.roiMultiplier.toFixed(1)}x</span> — Her ₺1 yatırıma karşılık ₺{calc.roiMultiplier.toFixed(1)} getiri
              </div>
            </div>
            <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ padding: "12px 14px", background: "#111d33", borderRadius: 10, fontSize: 12, color: "#8a9bb5" }}>
                <strong style={{ color: "#3b82f6" }}>Kaynak:</strong> ATD State of Industry — güçlü L&D programları devir oranını %10-25 azaltır
              </div>
              <div style={{ padding: "12px 14px", background: "#111d33", borderRadius: 10, fontSize: 12, color: "#8a9bb5" }}>
                <strong style={{ color: "#3b82f6" }}>Kaynak:</strong> McKinsey & Deloitte — eğitim yatırımı çalışan verimliliğini %5-8 artırır
              </div>
            </div>
          </div>
        );

      case "risk":
        return (
          <div>
            <h3 style={{ fontSize: 15, color: "#ef4444", marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }}>⚠️ Yatırım Yapmamanın Maliyeti</h3>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
              <MetricCard label="ATD BEST Farkı" value={formatCurrency(calc.gapVsBest)} sub="Global standarda ulaşmak için gereken ek yatırım" color="#ef4444" large />
              <MetricCard label="Yetersiz Gelişimin Devir Maliyeti" value={formatCurrency(calc.competitorRisk)} sub="Devrin %30'u yetersiz gelişim kaynaklı (Gallup)" color="#f97316" large />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { risk: "Yüksek performanslı çalışanların rakiplere geçişi", impact: "Yüksek", color: "#ef4444" },
                { risk: "ATD BEST statüsünün sürdürülebilirlik sorgulanması", impact: "Yüksek", color: "#ef4444" },
                { risk: "Dijital dönüşüm ve AI adaptasyon gecikmesi", impact: "Orta-Yüksek", color: "#f97316" },
                { risk: "Mavi yaka yetkinlik açığı (EKAT başarısızlık oranları)", impact: "Orta", color: "#f59e0b" },
                { risk: "İhtisas Okulu ve Mini Masters programlarının aksaması", impact: "Orta", color: "#f59e0b" },
                { risk: "Employer brand zayıflaması (üniversite fuarları)", impact: "Düşük-Orta", color: "#eab308" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "#111d33", borderRadius: 10, borderLeft: `3px solid ${item.color}` }}>
                  <div style={{ flex: 1, fontSize: 13, color: "#c8d4e6" }}>{item.risk}</div>
                  <div style={{ fontSize: 11, color: item.color, fontWeight: 700, whiteSpace: "nowrap", padding: "3px 10px", background: `${item.color}15`, borderRadius: 6 }}>{item.impact}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case "summary":
        const increaseAmt = proposedBudget - currentBudget;
        const increasePct = currentBudget > 0 ? ((increaseAmt / currentBudget) * 100).toFixed(0) : 0;
        return (
          <div>
            <div style={{ padding: 20, background: "linear-gradient(135deg, #111d33, #0d1527)", borderRadius: 14, border: "1px solid #3b82f633", marginBottom: 20 }}>
              <h3 style={{ fontSize: 16, color: "#e8edf5", marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }}>📋 Yönetim Kurulu Özeti</h3>
              {[
                `Mevcut L&D bütçesi bordronun %${calc.currentPctPayroll.toFixed(2)}'si — Türkiye ortalamasının ${calc.currentPctPayroll < 1.5 ? "altında" : "üstünde"}`,
                `Talep: ${formatCurrency(currentBudget)} → ${formatCurrency(proposedBudget)} (%${increasePct} artış, ${formatCurrency(increaseAmt)})`,
                `Kişi başı yatırım: ${formatCurrency(calc.currentPerEmployee)} → ${formatCurrency(calc.proposedPerEmployee)}`,
                `Tahmini ROI: ${calc.roiMultiplier.toFixed(1)}x — her ₺1'e karşı ₺${calc.roiMultiplier.toFixed(1)} getiri`,
                `Devir maliyeti tasarrufu: yıllık ${formatCurrency(calc.turnoverSavings)}`,
                `Verimlilik kazanımı: yıllık ${formatCurrency(calc.productivityGain)}`,
                `ATD BEST ödülü sürdürülebilirliği için global benchmark'a yakınlaşma gerekli`,
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, fontSize: 13, color: "#c8d4e6", lineHeight: 1.5 }}>
                  <span style={{ color: "#3b82f6", fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              <MetricCard label="Bütçe Artışı" value={`%${increasePct}`} sub={formatCurrency(increaseAmt)} color="#3b82f6" />
              <MetricCard label="ROI Çarpanı" value={`${calc.roiMultiplier.toFixed(1)}x`} color="#22c55e" />
              <MetricCard label="Toplam Getiri" value={formatCurrency(calc.totalROI)} color="#f59e0b" />
            </div>
            <div style={{ marginTop: 20, padding: "14px 16px", background: "#0a2a1a", borderRadius: 10, border: "1px solid #22c55e33", fontSize: 13, color: "#22c55e", textAlign: "center", fontWeight: 600 }}>
              ✅ Teklif: L&D bütçesinin {formatCurrency(proposedBudget)}'ye çıkarılması stratejik zorunluluktur
            </div>
          </div>
        );
    }
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#080e1a", color: "#e8edf5",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ padding: "28px 32px 0", maxWidth: 960, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🎯</div>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: "-0.02em" }}>L&D Bütçe Savunma Hesaplayıcısı</h1>
            <div style={{ fontSize: 12, color: "#5b7a9d" }}>Eksim Akademi — Yönetim Kurulu Sunumu İçin</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ padding: "16px 32px", maxWidth: 960, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 4, background: "#0d1527", borderRadius: 12, padding: 4 }}>
          {SLIDES.map((s, i) => (
            <button key={s.id} onClick={() => setSlide(i)} style={{
              flex: 1, padding: "10px 8px", borderRadius: 10, border: "none", cursor: "pointer",
              background: slide === i ? "linear-gradient(135deg, #1a2a45, #1e3050)" : "transparent",
              color: slide === i ? "#e8edf5" : "#5b7a9d", fontSize: 12, fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s",
              borderBottom: slide === i ? "2px solid #3b82f6" : "2px solid transparent",
            }}>
              <span style={{ fontSize: 16, display: "block", marginBottom: 2 }}>{s.icon}</span>
              {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "8px 32px 32px", maxWidth: 960, margin: "0 auto" }}>
        <div style={{ background: "#0b1322", borderRadius: 16, border: "1px solid #1a2a45", padding: 28, minHeight: 400 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <span style={{ fontSize: 24 }}>{SLIDES[slide].icon}</span>
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: "#e8edf5" }}>{SLIDES[slide].title}</h2>
            <div style={{ marginLeft: "auto", fontSize: 12, color: "#5b7a9d", background: "#111d33", padding: "4px 12px", borderRadius: 8 }}>
              {slide + 1} / {SLIDES.length}
            </div>
          </div>
          {renderSlide()}
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
          <button
            onClick={() => setSlide(Math.max(0, slide - 1))}
            disabled={slide === 0}
            style={{
              padding: "10px 24px", borderRadius: 10, border: "1px solid #2a3a52",
              background: slide === 0 ? "#0d1527" : "#111d33", color: slide === 0 ? "#3a4a62" : "#8a9bb5",
              cursor: slide === 0 ? "default" : "pointer", fontSize: 13, fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            ← Geri
          </button>
          <button
            onClick={() => setSlide(Math.min(SLIDES.length - 1, slide + 1))}
            disabled={slide === SLIDES.length - 1}
            style={{
              padding: "10px 24px", borderRadius: 10, border: "none",
              background: slide === SLIDES.length - 1 ? "#1a2a45" : "linear-gradient(135deg, #3b82f6, #2563eb)",
              color: slide === SLIDES.length - 1 ? "#3a4a62" : "#fff",
              cursor: slide === SLIDES.length - 1 ? "default" : "pointer", fontSize: 13, fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            İleri →
          </button>
        </div>
      </div>
    </div>
  );
}
