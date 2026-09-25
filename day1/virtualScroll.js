const ARR_SIZE = 10000;
const arr = Array.from({ length: ARR_SIZE }, (_, i) => `List item : ${i + 1}`);

const ITEM_HEIGHT = 40;
const BUFFER_SIZE = 10;

const viewport = document.getElementById("viewport");
const scrollCanvas = document.getElementById("scroll-canvas");
const listContent = document.getElementById("list-content");

scrollCanvas.style.height = `${arr.length * ITEM_HEIGHT}px`; // total virtual height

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

viewport.addEventListener("scroll", renderVirtualList);
renderVirtualList();
