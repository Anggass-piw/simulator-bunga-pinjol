/* Menggambar perbandingan bunga pinjol vs bank dan menjalankan UI simulator. */
(function () {
  function rupiah(v) {
    return "Rp " + Math.round(v).toLocaleString("id-ID");
  }

  function drawChart(canvas, items) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const pad = { left: 150, right: 80, top: 20, bottom: 30 };
    ctx.clearRect(0, 0, W, H);
    const max = Math.max(...items.map((i) => i.value), 1);
    const rowH = (H - pad.top - pad.bottom) / items.length;
    ctx.font = "13px Segoe UI, system-ui, sans-serif"; ctx.textBaseline = "middle";
    items.forEach((it, idx) => {
      const y = pad.top + idx * rowH + rowH / 2;
      const barW = (W - pad.left - pad.right) * (it.value / max);
      ctx.fillStyle = "#5f7185"; ctx.textAlign = "right";
      ctx.fillText(it.label, pad.left - 10, y);
      ctx.fillStyle = "#e3edf7"; ctx.fillRect(pad.left, y - 12, W - pad.left - pad.right, 24);
      ctx.fillStyle = it.color; ctx.fillRect(pad.left, y - 12, barW, 24);
      ctx.fillStyle = "#16212e"; ctx.textAlign = "left";
      ctx.fillText(it.display, pad.left + barW + 8, y);
    });
  }

  function render() {
    const principal = Math.max(100000, parseFloat(document.getElementById("principal").value) || 0);
    const tenor = Math.max(1, parseInt(document.getElementById("tenor").value, 10) || 1);
    const flatRate = Math.max(0, parseFloat(document.getElementById("flatRate").value) || 0);
    const adminPct = Math.max(0, parseFloat(document.getElementById("adminFee").value) || 0);
    const servicePct = Math.max(0, parseFloat(document.getElementById("serviceFee").value) || 0);

    const pinjol = window.Amortization.simulate({ principal, tenor, flatRatePctPerMonth: flatRate, adminFeePct: adminPct, serviceFeePctPerMonth: servicePct });
    const bank = window.Amortization.simulate({ principal, tenor, flatRatePctPerMonth: 1.1, adminFeePct: 0, serviceFeePctPerMonth: 0 });
    const aprPinjol = window.EffectiveRate.effectiveAPR(pinjol, tenor);
    const aprBank = window.EffectiveRate.effectiveAPR(bank, tenor);

    document.getElementById("summary").innerHTML = `
      <div class="stat"><span>Cicilan per bulan</span><strong>${rupiah(pinjol.monthlyInstallment)}</strong></div>
      <div class="stat bad"><span>Bunga efektif tahunan (APR)</span><strong>${aprPinjol ? aprPinjol.aprPct.toFixed(1) + "%" : "-"}</strong></div>
      <div class="stat"><span>Total dibayar</span><strong>${rupiah(pinjol.totalPayable)}</strong></div>
      <div class="stat"><span>Dana bersih diterima</span><strong>${rupiah(pinjol.received)}</strong></div>
      <div class="stat bad"><span>Total biaya pinjaman</span><strong>${rupiah(pinjol.totalCost)}</strong></div>
      <div class="stat"><span>Bunga efektif bank (pembanding)</span><strong>${aprBank ? aprBank.aprPct.toFixed(1) + "%" : "-"}</strong></div>`;
    drawChart(document.getElementById("chart"), [
      { label: "Total biaya pinjol", value: pinjol.totalCost, display: rupiah(pinjol.totalCost), color: "#c0392b" },
      { label: "Total biaya bank", value: bank.totalCost, display: rupiah(bank.totalCost), color: "#0f6ab4" },
      { label: "Cicilan pinjol", value: pinjol.monthlyInstallment, display: rupiah(pinjol.monthlyInstallment), color: "#e08a1e" },
      { label: "Cicilan bank", value: bank.monthlyInstallment, display: rupiah(bank.monthlyInstallment), color: "#2e8b57" }
    ]);
    const rows = pinjol.schedule.map((r) => `<tr><td>${r.month}</td><td>${rupiah(r.installment)}</td><td>${rupiah(r.interest)}</td><td>${rupiah(r.principal)}</td><td>${rupiah(r.remaining)}</td></tr>`).join("");
    document.getElementById("details").innerHTML = `<table><thead><tr><th>Bulan</th><th>Cicilan</th><th>Bunga + layanan</th><th>Pokok</th><th>Sisa pokok</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  document.getElementById("loan-form").addEventListener("submit", (e) => { e.preventDefault(); render(); });
  document.getElementById("loan-form").addEventListener("input", render);
  render();
})();
