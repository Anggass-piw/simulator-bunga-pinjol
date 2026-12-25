/* Perhitungan tingkat bunga efektif tahunan (APR) dari arus kas pinjaman. */
(function () {
  // IRR bulanan: cari r sehingga sum(CF_t / (1+r)^t) = 0
  function monthlyIRR(cashflows, low = -0.5, high = 1.0) {
    const npv = (r) => cashflows.reduce((s, cf, t) => s + cf / Math.pow(1 + r, t), 0);
    let lo = low, hi = high;
    if (npv(lo) * npv(hi) > 0) return null;
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2;
      if (npv(lo) * npv(mid) <= 0) hi = mid; else lo = mid;
    }
    return (lo + hi) / 2;
  }

  function effectiveAPR(sim, tenor) {
    // arus kas: terima dana bersih di t=0, bayar cicilan tiap bulan
    const cf = [sim.received, ...Array(tenor).fill(-sim.monthlyInstallment)];
    const r = monthlyIRR(cf);
    if (r === null) return null;
    const apr = (Math.pow(1 + r, 12) - 1) * 100;
    const flatEquivalent = r * 100 * 12; // estimasi sederhana
    return { monthlyRatePct: r * 100, aprPct: apr, simpleAnnualPct: flatEquivalent, npvCheck: cf.reduce((s, c, t) => s + c / Math.pow(1 + r, t), 0) };
  }

  window.EffectiveRate = { monthlyIRR, effectiveAPR };
})();
