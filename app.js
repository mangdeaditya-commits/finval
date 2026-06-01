const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const numberFormat = new Intl.NumberFormat("id-ID");

const fields = {
  companyName: document.getElementById("companyName"),
  annualRevenue: document.getElementById("annualRevenue"),
  operationalCost: document.getElementById("operationalCost"),
  totalAssets: document.getElementById("totalAssets"),
  activeCustomers: document.getElementById("activeCustomers"),
  businessGrowth: document.getElementById("businessGrowth"),
  businessAge: document.getElementById("businessAge"),
};

const output = {
  totalRevenue: document.getElementById("totalRevenue"),
  totalCost: document.getElementById("totalCost"),
  netProfit: document.getElementById("netProfit"),
  customerCount: document.getElementById("customerCount"),
  growthRate: document.getElementById("growthRate"),
  businessValuation: document.getElementById("businessValuation"),
  businessCategory: document.getElementById("businessCategory"),
  sidebarStatus: document.getElementById("sidebarStatus"),
  companyTitle: document.getElementById("companyTitle"),
  analysisCustomers: document.getElementById("analysisCustomers"),
  revenuePerCustomer: document.getElementById("revenuePerCustomer"),
  customerContribution: document.getElementById("customerContribution"),
  categoryBox: document.getElementById("categoryBox"),
  categoryHint: document.getElementById("categoryHint"),
  conditionReport: document.getElementById("conditionReport"),
  financeReport: document.getElementById("financeReport"),
  recommendationReport: document.getElementById("recommendationReport"),
};

const emptyData = {
  revenue: 0,
  cost: 0,
  profit: 0,
  assets: 0,
  valuation: 0,
};

const charts = {};

function getBusinessCategory(valuation) {
  if (valuation < 500000000) return "Startup Mikro";
  if (valuation <= 2000000000) return "Startup Berkembang";
  return "Startup Potensial Tinggi";
}

function readNumber(input) {
  return Number(input.value) || 0;
}

function createChart(id, label, color, dataValue) {
  const context = document.getElementById(id);
  return new Chart(context, {
    type: "bar",
    data: {
      labels: [label],
      datasets: [
        {
          label,
          data: [dataValue],
          backgroundColor: color,
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (item) => rupiah.format(item.parsed.y),
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (value) => rupiah.format(value),
          },
        },
      },
    },
  });
}

function initializeCharts() {
  charts.revenue = createChart("revenueChart", "Pendapatan", "#1263c7", 0);
  charts.profit = createChart("profitChart", "Laba", "#16a66a", 0);
  charts.assets = createChart("assetsChart", "Aset", "#0f3d75", 0);
  charts.valuation = createChart("valuationChart", "Valuasi", "#22c55e", 0);
}

function updateChart(chart, value) {
  chart.data.datasets[0].data = [Math.max(value, 0)];
  chart.update();
}

function buildReports(data) {
  const hasPositiveProfit = data.profit > 0;
  const growthText = `${data.growth}%`;
  const margin = data.revenue > 0 ? (data.profit / data.revenue) * 100 : 0;

  output.conditionReport.textContent = hasPositiveProfit
    ? `${data.company} memiliki laba positif dengan pertumbuhan ${growthText}. Kondisi ini menunjukkan bisnis berjalan produktif dan memiliki ruang untuk meningkatkan valuasi.`
    : `${data.company} belum menghasilkan laba positif. Fokus utama perlu diarahkan ke efisiensi biaya dan peningkatan pendapatan berulang.`;

  output.financeReport.textContent = `Laba bersih tercatat ${rupiah.format(data.profit)} dengan margin sekitar ${margin.toFixed(1)}%. Estimasi valuasi berdasarkan laba dan aset adalah ${rupiah.format(data.valuation)}.`;

  if (data.valuation > 2000000000 && data.growth >= 15) {
    output.recommendationReport.textContent = "Bisnis memiliki laba positif dan pertumbuhan yang baik sehingga memiliki potensi valuasi yang tinggi. Prioritaskan ekspansi pelanggan, retensi, dan pendanaan pertumbuhan.";
  } else if (hasPositiveProfit) {
    output.recommendationReport.textContent = "Pertahankan profitabilitas, tingkatkan pendapatan per pelanggan, dan optimalkan aset agar valuasi terus naik secara stabil.";
  } else {
    output.recommendationReport.textContent = "Susun ulang struktur biaya, validasi harga layanan, dan bangun pipeline pelanggan aktif sebelum mengejar ekspansi agresif.";
  }
}

function updateDashboard(data) {
  const category = getBusinessCategory(data.valuation);
  const revenuePerCustomer = data.customers > 0 ? data.revenue / data.customers : 0;
  const customerContribution = data.revenue > 0 ? (revenuePerCustomer / data.revenue) * 100 : 0;

  output.totalRevenue.textContent = rupiah.format(data.revenue);
  output.totalCost.textContent = rupiah.format(data.cost);
  output.netProfit.textContent = rupiah.format(data.profit);
  output.customerCount.textContent = numberFormat.format(data.customers);
  output.growthRate.textContent = `${data.growth}%`;
  output.businessValuation.textContent = rupiah.format(data.valuation);
  output.businessCategory.textContent = category;
  output.sidebarStatus.textContent = data.profit >= 0 ? "Laba positif" : "Perlu optimasi";

  output.companyTitle.textContent = data.company;
  output.analysisCustomers.textContent = numberFormat.format(data.customers);
  output.revenuePerCustomer.textContent = rupiah.format(revenuePerCustomer);
  output.customerContribution.textContent = `${customerContribution.toFixed(2)}%`;
  output.categoryBox.textContent = category;
  output.categoryHint.textContent = `Estimasi valuasi dihitung dari laba bersih dikali 5 ditambah 80% dari total aset. Lama usaha: ${data.age} tahun.`;

  updateChart(charts.revenue, data.revenue);
  updateChart(charts.profit, data.profit);
  updateChart(charts.assets, data.assets);
  updateChart(charts.valuation, data.valuation);
  buildReports(data);
}

function resetDashboard() {
  document.getElementById("businessForm").reset();

  output.totalRevenue.textContent = "Rp0";
  output.totalCost.textContent = "Rp0";
  output.netProfit.textContent = "Rp0";
  output.customerCount.textContent = "0";
  output.growthRate.textContent = "0%";
  output.businessValuation.textContent = "Rp0";
  output.businessCategory.textContent = "Belum dihitung";
  output.sidebarStatus.textContent = "Menunggu data";
  output.companyTitle.textContent = "Perusahaan belum dipilih";
  output.analysisCustomers.textContent = "0";
  output.revenuePerCustomer.textContent = "Rp0";
  output.customerContribution.textContent = "0%";
  output.categoryBox.textContent = "Belum dihitung";
  output.categoryHint.textContent = "Masukkan data keuangan untuk melihat klasifikasi valuasi.";
  output.conditionReport.textContent = "Data belum dihitung. Isi formulir untuk menghasilkan ringkasan otomatis.";
  output.financeReport.textContent = "Analisis laba, aset, dan efisiensi akan tampil setelah perhitungan selesai.";
  output.recommendationReport.textContent = "Rekomendasi strategi akan disesuaikan dengan kondisi bisnis.";

  updateChart(charts.revenue, emptyData.revenue);
  updateChart(charts.profit, emptyData.profit);
  updateChart(charts.assets, emptyData.assets);
  updateChart(charts.valuation, emptyData.valuation);
}

document.getElementById("businessForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const revenue = readNumber(fields.annualRevenue);
  const cost = readNumber(fields.operationalCost);
  const assets = readNumber(fields.totalAssets);
  const customers = Math.max(readNumber(fields.activeCustomers), 1);
  const growth = readNumber(fields.businessGrowth);
  const age = readNumber(fields.businessAge);
  const profit = revenue - cost;
  const valuation = profit * 5 + assets * 0.8;

  updateDashboard({
    company: fields.companyName.value.trim() || "Perusahaan",
    revenue,
    cost,
    assets,
    customers,
    growth,
    age,
    profit,
    valuation,
  });
});

document.getElementById("resetData").addEventListener("click", resetDashboard);
document.getElementById("printReport").addEventListener("click", () => window.print());

initializeCharts();
