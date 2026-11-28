const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

const downloadBtn = document.getElementById("downloadBtn");

const salesData = [
  { month: "jan", sales: 120 },
  { month: "feb", sales: 180 },
  { month: "mar", sales: 90 },
  { month: "apr", sales: 220 },
  { month: "may", sales: 170 },
  { month: "jun", sales: 260 },
  { month: "jul", sales: 310 },
  { month: "aug", sales: 280 },
  { month: "sep", sales: 240 },
  { month: "oct", sales: 300 },
  { month: "nov", sales: 340 },
  { month: "dec", sales: 380 },
];

const chartArea = {
  left: 60,
  right: 40,
  top: 40,
  bottom: 60,
};
chartArea.width = canvas.width - chartArea.left - chartArea.right; // 900 - 60 - 40 = 800
chartArea.height = canvas.height - chartArea.top - chartArea.bottom; // 500 - 40 - 60 = 400

const maxSales = Math.max(...salesData.map((item) => item.sales));

const gridLineCount = 5;
const bars = [];
let currentProgress = 1;
let hoveredBar = null;

function drawAxes() {
  ctx.beginPath();

  //y-axis
  ctx.moveTo(chartArea.left, chartArea.top); // (60, 40)
  ctx.lineTo(chartArea.left, chartArea.top + chartArea.height); // (60, 440)

  //x-axis
  ctx.lineTo(
    chartArea.left + chartArea.width,
    chartArea.top + chartArea.height, // (860 , 440)
  );

  ctx.strokeStyle = "#444";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawGridLines() {
  ctx.beginPath();
  for (let i = 0; i <= gridLineCount; i++) {
    const y = chartArea.top + i * (chartArea.height / gridLineCount);

    ctx.moveTo(chartArea.left, y);
    ctx.lineTo(chartArea.left + chartArea.width, y);
  }
  ctx.strokeStyle = "#ddd";
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawLabels() {
  // labelling sales values:
  ctx.font = "14px Arial";
  ctx.fillStyle = "#555";
  ctx.textAlign = "right";

  for (let i = 0; i <= gridLineCount; i++) {
    const value = maxSales - (i * maxSales) / gridLineCount;
    const y = chartArea.top + (i * chartArea.height) / gridLineCount;
    ctx.fillText(Math.round(value), chartArea.left - 10, y + 5);
  }

  // labelling months:
  ctx.textAlign = "center";
  const sectionWidth = chartArea.width / salesData.length; // 800/12 = 67

  salesData.forEach((item, index) => {
    const x = chartArea.left + sectionWidth * index + sectionWidth / 2;
    ctx.fillText(item.month, x, chartArea.top + chartArea.height + 25);
  });
}

function drawBars(progress) {
  bars.length = 0;
  const sectionWidth = chartArea.width / salesData.length;
  const barWidth = sectionWidth * 0.6;

  // gradient
  const gradient = ctx.createLinearGradient(
    0,
    chartArea.top,
    0,
    chartArea.top + chartArea.height,
  );
  gradient.addColorStop(0, "#a2c7ff");
  gradient.addColorStop(1, "#1044a5");
  ctx.fillStyle = gradient;

  salesData.forEach((item, index) => {
    const barHeight = (item.sales / maxSales) * chartArea.height * progress;
    const x =
      chartArea.left + sectionWidth * index + (sectionWidth - barWidth) / 2;
    const y = chartArea.top + chartArea.height - barHeight;
    bars.push({
      x,
      y,
      width: barWidth,
      height: barHeight,
      month: item.month,
      sales: item.sales,
    });
    ctx.fillRect(x, y, barWidth, barHeight);
  });
}

function drawTooltip(bar) {
  const tooltipWidth = 90;
  const tooltipHeight = 40;

  const x = bar.x + bar.width / 2 - tooltipWidth / 2;
  const y = bar.y - tooltipHeight - 10;

  ctx.fillStyle = "#222";
  ctx.fillRect(x, y, tooltipWidth, tooltipHeight);

  ctx.font = "14px Arial";
  ctx.fillStyle = "#f0f0f0";
  ctx.textAlign = "center";
  ctx.fillText(`${bar.month}:${bar.sales}`, x + tooltipWidth / 2, y + 25);
}

function drawChart(progress = 1) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawAxes();
  drawGridLines();
  drawBars(progress);
  drawLabels();
  if (hoveredBar) {
    drawTooltip(hoveredBar);
  }
}

function animateBars() {
  const duration = 1500;
  let startTime = null;
  function animate(currentTime) {
    if (!startTime) {
      startTime = currentTime;
    }
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    currentProgress = easedProgress;
    drawChart(currentProgress);
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }
  requestAnimationFrame(animate);
}

function handleMouseMove(event) {
  const rect = canvas.getBoundingClientRect();
  const mouseX = event.clientX - rect.left;
  const mouseY = event.clientY - rect.top;
  hoveredBar = bars.find((bar) => {
    return (
      mouseX >= bar.x &&
      mouseX <= bar.x + bar.width &&
      mouseY >= bar.y &&
      mouseY <= bar.y + bar.height
    );
  });
  drawChart();
}

function downloadChart() {
  const image = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = image;
  link.download = "monhthly-sales-chart.png";
  link.click();
}

canvas.addEventListener("mouseleave", () => {
  hoveredBar = null;
  drawChart(currentProgress);
});

canvas.addEventListener("mousemove", handleMouseMove);

downloadBtn.addEventListener("click", downloadChart);

animateBars();
