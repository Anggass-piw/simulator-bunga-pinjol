/* Simulasi cicilan pinjaman dengan bunga flat dan jadwal angsuran. */
(function () {
  function simulate({ principal, tenor, flatRatePctPerMonth, adminFeePct, serviceFeePctPerMonth }) {
    const admin = principal * adminFeePct / 100;
    const received = principal - admin;                 // dana bersih diterima
    const flatInterestTotal = principal * flatRatePctPerMonth / 100 * tenor;
    const serviceTotal = principal * serviceFeePctPerMonth / 100 * tenor;
    const totalPayable = principal + flatInterestTotal + serviceTotal;
    const monthlyInstallment = totalPayable / tenor;
    const schedule = [];
    let remaining = principal;
    const principalPerMonth = principal / tenor;
    for (let m = 1; m <= tenor; m++) {
      const interest = principal * flatRatePctPerMonth / 100 + principal * serviceFeePctPerMonth / 100;
      remaining = Math.max(0, remaining - principalPerMonth);
      schedule.push({ month: m, installment: monthlyInstallment, interest, principal: principalPerMonth, remaining });
    }
    return { admin, received, flatInterestTotal, serviceTotal, totalPayable, monthlyInstallment, schedule,
             totalCost: totalPayable - received };
  }
  window.Amortization = { simulate };
})();
