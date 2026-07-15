const ARR_SIZE = 1000;
const arr = Array.from({ length: ARR_SIZE }, (_, i) => `List item : ${i + 1}`);

const ITEM_HEIGHT = 40;
const BUFFER_SIZE = 10;

const viewport = document.getElementById("viewport");
const scrollCanvas = document.getElementById("scroll-canvas");
const listContent = document.getElementById("list-content");

// ============ virtualScroll===============
function renderVirtualList() {
  const scrollTop = viewport.scrollTop;
  const viewPortHeight = viewport.clientHeight;

  // currently visible index range
  let startIndex = Math.floor(scrollTop / ITEM_HEIGHT) - BUFFER_SIZE;
  let endIndex =
    Math.ceil((scrollTop + viewPortHeight) / ITEM_HEIGHT) + BUFFER_SIZE;

  startIndex = Math.max(0, startIndex);
  endIndex = Math.min(arr.length - 1, endIndex);

  const offsetY = startIndex * ITEM_HEIGHT;
  listContent.style.transform = `translateY(${offsetY}px)`;

  let htmlSnippet = "";
  for (let i = startIndex; i <= endIndex; i++) {
    htmlSnippet += `<div class="item">${arr[i]}</div>`;
  }
  listContent.innerHTML = htmlSnippet;
}
// ============== benchmark ==============
function runBenchmark() {
  // --- Standard DOM Render Benchmark ---
  scrollCanvas.style.height = "0px";
  listContent.style.transform = "translateY(0px)";

  const t0_dom = performance.now();
  let standardHtml = "";
  for (let i = 0; i < arr.length; i++) {
    standardHtml += `<div class="item">${arr[i]}</div>`;
  }
  listContent.innerHTML = standardHtml;

  // Wait for the browser to naturally finish layout calculations and paint
  requestAnimationFrame(() => {
    const t1_dom = performance.now();
    console.log(
      `Standard DOM (All 1000 nodes): ${(t1_dom - t0_dom).toFixed(4)} ms`,
    );

    listContent.innerHTML = "";

    // --- Virtual Scroll Render Benchmark ---
    scrollCanvas.style.height = `${arr.length * ITEM_HEIGHT}px`;

    const t0_virtual = performance.now();
    renderVirtualList();

    requestAnimationFrame(() => {
      const t1_virtual = performance.now();
      console.log(
        `Virtual Scroll (Only visible nodes): ${(t1_virtual - t0_virtual).toFixed(4)} ms`,
      );

      viewport.addEventListener("scroll", renderVirtualList); // Re-attach live scroll tracking for standard usage after testing completes
    });
  });
}

window.addEventListener("DOMContentLoaded", runBenchmark);

// ============== performance observer ==============
const clsObserver = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    if (!entry.hadRecentInput) {
      console.log("CLS: ", entry.value);
    }
  });
});

clsObserver.observe({ type: "layout-shift", buffered: true });

const lcpObserver = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    console.log(
      `LCP Event Painted at: ${entry.startTime.toFixed(2)} ms`,
      entry.element,
    );
  });
});

lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });

setTimeout(() => {
  viewport.style.marginTop = "50px";
}, 2000);
