/* Front End Simulator question bank, part 3 (Set 2: W16-W29, Latest). */
(function (root) {
  const B = root.WEB_BANK, head = root.WEB_HEAD, foot = root.WEB_FOOT;

  B.push({
    key: "2W16", set: "Set 2", title: "Font Previewer",
    intro: "You are building a font previewer tool that allows users to test different fonts, sizes and styles for text. The project structure is in place, but you need to complete three simple one-liner tasks.",
    obj: ['Add an aria-label attribute with value "Font Size Slider" to the font size slider (id "sizeSlider").',
      "Set the box-shadow of the preview panel (class preview-panel) to 0 4px 8px rgba(0,0,0,0.1).",
      "Filter the font list to show only options containing the search text, case-insensitive (update the filterFonts function: hide non-matching items with display none)."],
    cons: ["Do not modify any existing structure or element relationships.", "Make sure your solution maintains the existing functionality."],
    html: head("Font Previewer") + `  <div class="app">
    <input type="text" id="search" placeholder="Search fonts" oninput="filterFonts()">
    <ul id="fontList">
      <li class="font-item" data-font="Arial">Arial</li>
      <li class="font-item" data-font="Georgia">Georgia</li>
      <li class="font-item" data-font="Verdana">Verdana</li>
      <li class="font-item" data-font="Courier New">Courier New</li>
      <li class="font-item" data-font="Times New Roman">Times New Roman</li>
    </ul>
    <!-- TODO: add aria-label="Font Size Slider" -->
    <input type="range" id="sizeSlider" min="12" max="48" value="20">
    <div class="preview-panel" id="preview">The quick brown fox jumps over the lazy dog.</div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #f6f7fb; }
.app { width: 460px; margin: 30px auto; }
#fontList { list-style: none; padding: 0; }
.font-item { padding: 6px 10px; cursor: pointer; }
.font-item:hover { background: #e8ecf6; }
.preview-panel {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  margin-top: 12px;
  /* TODO: set box-shadow to 0 4px 8px rgba(0,0,0,0.1) */
}
`,
    js: `const preview = document.getElementById("preview");
document.querySelectorAll(".font-item").forEach(function (li) {
  li.addEventListener("click", function () { preview.style.fontFamily = li.dataset.font; });
});
document.getElementById("sizeSlider").addEventListener("input", function (e) {
  preview.style.fontSize = e.target.value + "px";
});
function filterFonts() {
  const text = document.getElementById("search").value.toLowerCase();
  document.querySelectorAll(".font-item").forEach(function (li) {
    // TODO: show the item only if its text contains the search text
  });
}
`,
    sol: [["html", '<input type="range" id="sizeSlider"', '<input type="range" id="sizeSlider" aria-label="Font Size Slider"'],
      ["css", "/* TODO: set box-shadow to 0 4px 8px rgba(0,0,0,0.1) */", "box-shadow: 0 4px 8px rgba(0,0,0,0.1);"],
      ["js", "// TODO: show the item only if its text contains the search text", 'li.style.display = li.textContent.toLowerCase().includes(text) ? "" : "none";']],
    tests: [
      ["Slider has aria-label", `t => t.$("#sizeSlider").getAttribute("aria-label") === "Font Size Slider"`],
      ["Preview box-shadow is set", `t => t.cs(".preview-panel", "box-shadow").replace(/\\s/g, "") === "rgba(0,0,0,0.1)0px4px8px0px"`],
      ["Search filters the font list", `async t => { t.setVal("#search", "new"); await t.wait(20); const v = t.$$(".font-item").filter(l => t.cs(l, "display") !== "none").map(l => l.textContent); return v.join(",") === "Courier New,Times New Roman"; }`],
      ["Clearing search shows all fonts", `async t => { t.setVal("#search", "ver"); await t.wait(20); const one = t.$$(".font-item").filter(l => t.cs(l, "display") !== "none").length === 1; t.setVal("#search", ""); await t.wait(20); return one && t.$$(".font-item").every(l => t.cs(l, "display") !== "none"); }`]
    ]
  });

  B.push({
    key: "2W17", set: "Set 2", title: "RGB Color Mixer",
    intro: "You are building a simple RGB color mixer that allows users to create and preview colors. The project structure is in place, but you need to complete three simple one-liner tasks.",
    obj: ['Add the ID "colorPreview" to the div with class "preview-box".',
      "Set the border-radius of the color preview box to 12px.",
      "Update the color preview's background color using the RGB values from the sliders."],
    cons: ["Do not change the existing HTML structure or class names.", "Ensure your solution handles all RGB color values (0-255)."],
    html: head("RGB Mixer") + `  <div class="mixer">
    <label>R <input type="range" id="red" min="0" max="255" value="0"></label>
    <label>G <input type="range" id="green" min="0" max="255" value="0"></label>
    <label>B <input type="range" id="blue" min="0" max="255" value="0"></label>
    <!-- TODO: add id="colorPreview" -->
    <div class="preview-box"></div>
    <p id="rgbText">rgb(0, 0, 0)</p>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; text-align: center; }
.mixer { width: 320px; margin: 30px auto; }
label { display: block; margin: 8px 0; }
.preview-box {
  width: 200px;
  height: 120px;
  margin: 14px auto;
  background: rgb(0, 0, 0);
  /* TODO: set border-radius to 12px */
}
`,
    js: `function update() {
  const r = document.getElementById("red").value;
  const g = document.getElementById("green").value;
  const b = document.getElementById("blue").value;
  const color = "rgb(" + r + ", " + g + ", " + b + ")";
  // TODO: set the background color of #colorPreview to color
  document.getElementById("rgbText").textContent = color;
}
["red", "green", "blue"].forEach(function (id) { document.getElementById(id).addEventListener("input", update); });
`,
    sol: [["html", '<div class="preview-box">', '<div class="preview-box" id="colorPreview">'],
      ["css", "/* TODO: set border-radius to 12px */", "border-radius: 12px;"],
      ["js", "// TODO: set the background color of #colorPreview to color", 'document.getElementById("colorPreview").style.backgroundColor = color;']],
    tests: [
      ['Preview has id "colorPreview"', `t => !!t.$("div.preview-box#colorPreview")`],
      ["Preview border-radius is 12px", `t => t.cs(".preview-box", "border-top-left-radius") === "12px"`],
      ["Sliders update the preview color", `async t => { t.setVal("#red", "255"); t.setVal("#green", "128"); t.setVal("#blue", "0"); await t.wait(20); return t.cs(".preview-box", "background-color") === "rgb(255, 128, 0)"; }`]
    ]
  });

  B.push({
    key: "2W18", set: "Set 2", title: "Budget Tracker",
    intro: "Create a budget tracking application that allows users to add credit and debit transactions. The application features a balance display and transaction history. While the core functionality is in place, you need to implement the transaction list container, styling and transaction insertion.",
    obj: ['Create a div element with ID "transactionList" inside the transactions container (class "transactions").',
      "Add a font weight of 700 to the elements with class amount.",
      "Insert new transactions at the beginning of the transaction list."],
    cons: ["Do not modify any existing classes or styles.", "Keep all existing functionality intact."],
    html: head("Budget Tracker") + `  <div class="app">
    <h2>Balance: Rs <span id="balance">0</span></h2>
    <input type="text" id="desc" placeholder="Description" value="Salary">
    <input type="number" id="amount" placeholder="Amount" value="5000">
    <select id="kind"><option value="credit">Credit</option><option value="debit">Debit</option></select>
    <button id="addBtn">Add</button>
    <div class="transactions">
      <h3>History</h3>
      <!-- TODO: add a div with id "transactionList" -->
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #f2f6fa; }
.app { width: 420px; margin: 30px auto; background: #fff; padding: 20px; border-radius: 10px; }
.item { display: flex; justify-content: space-between; padding: 8px; border-bottom: 1px solid #eee; }
.amount {
  /* TODO: set font-weight to 700 */
}
.credit .amount { color: #27ae60; }
.debit .amount { color: #c0392b; }
`,
    js: `let balance = 0;
document.getElementById("addBtn").addEventListener("click", function () {
  const desc = document.getElementById("desc").value;
  const amount = parseFloat(document.getElementById("amount").value) || 0;
  const kind = document.getElementById("kind").value;
  balance += kind === "credit" ? amount : -amount;
  document.getElementById("balance").textContent = balance;
  const item = document.createElement("div");
  item.className = "item " + kind;
  item.innerHTML = "<span>" + desc + "</span><span class='amount'>" + (kind === "credit" ? "+" : "-") + amount + "</span>";
  const list = document.getElementById("transactionList");
  // TODO: insert item at the beginning of list
});
`,
    sol: [["html", '<!-- TODO: add a div with id "transactionList" -->', '<div id="transactionList"></div>'],
      ["css", "/* TODO: set font-weight to 700 */", "font-weight: 700;"],
      ["js", "// TODO: insert item at the beginning of list", "list.prepend(item);"]],
    tests: [
      ["transactionList is inside .transactions", `t => !!t.$(".transactions #transactionList")`],
      ["New transaction appears in the list", `async t => { t.click("#addBtn"); await t.wait(20); return t.$$("#transactionList .item").length === 1 && t.text("#balance") === "5000"; }`],
      ["Newest transaction is first", `async t => { t.click("#addBtn"); t.setVal("#desc", "Rent"); t.setVal("#amount", "2000"); t.setVal("#kind", "debit"); t.click("#addBtn"); await t.wait(20); const it = t.$$("#transactionList .item"); return it.length === 2 && it[0].textContent.includes("Rent"); }`],
      ["Amount font-weight is 700", `async t => { t.click("#addBtn"); await t.wait(20); const a = t.$("#transactionList .amount"); return !!a && ["700", "bold"].includes(t.cs(a, "font-weight")); }`]
    ]
  });

  B.push({
    key: "2W19", set: "Set 2", title: "Unit Converter",
    intro: "You are creating a Unit Converter that converts a length in meters to the selected unit. The goal is to set up the correct logic. However, the project is not yet complete, and you need to finish it.",
    obj: ["Add an option tag with value FT and text Feet to the dropdown (id \"unit\"), after the existing options.",
      'Show convertedReading as text in the result paragraph (id "result") in the format "{value} {unit}" (value rounded to 2 decimals).',
      "Change the cursor to pointer when hovering over the Convert button (id \"convertBtn\")."],
    cons: ["Do not change the order of units in the dropdown.", "Do not change the id or class attributes of any elements, as they are used by the JavaScript code.", "Ensure that the styling is applied correctly according to the provided CSS."],
    html: head("Unit Converter") + `  <div class="card">
    <h1>Unit Converter</h1>
    <input type="number" id="meters" placeholder="Meters" value="10">
    <select id="unit">
      <option value="CM">Centimeters</option>
      <option value="KM">Kilometers</option>
      <!-- TODO: add an option with value FT and text Feet -->
    </select>
    <button id="convertBtn">Convert</button>
    <p id="result"></p>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #eef5f9; }
.card { width: 360px; margin: 40px auto; background: #fff; padding: 22px; border-radius: 10px; text-align: center; }
#convertBtn {
  padding: 8px 18px;
  border: none;
  background: #00897b;
  color: #fff;
  border-radius: 6px;
  /* TODO: set the cursor to pointer */
}
`,
    js: `const factors = { CM: 100, KM: 0.001, FT: 3.28084 };
document.getElementById("convertBtn").addEventListener("click", function () {
  const meters = parseFloat(document.getElementById("meters").value) || 0;
  const unit = document.getElementById("unit").value;
  const convertedReading = (meters * factors[unit]).toFixed(2);
  // TODO: show "{convertedReading} {unit}" in #result
});
`,
    sol: [["html", "<!-- TODO: add an option with value FT and text Feet -->", '<option value="FT">Feet</option>'],
      ["css", "/* TODO: set the cursor to pointer */", "cursor: pointer;"],
      ["js", '// TODO: show "{convertedReading} {unit}" in #result', 'document.getElementById("result").textContent = convertedReading + " " + unit;']],
    tests: [
      ["Feet option added at the end", `t => { const o = t.$$("#unit option"); return o.length === 3 && o[2].value === "FT" && o[2].textContent.trim() === "Feet"; }`],
      ["Convert button cursor is pointer", `t => t.cs("#convertBtn", "cursor") === "pointer"`],
      ["Converts meters to centimeters", `async t => { t.setVal("#meters", "2"); t.setVal("#unit", "CM"); t.click("#convertBtn"); await t.wait(20); return t.text("#result") === "200.00 CM"; }`],
      ["Converts meters to feet", `async t => { t.setVal("#meters", "10"); t.setVal("#unit", "FT"); t.click("#convertBtn"); await t.wait(20); return t.text("#result") === "32.81 FT"; }`]
    ]
  });

  B.push({
    key: "2W20", set: "Set 2", title: "iPod Interface",
    intro: "You are developing an iPod interface. The project is partially complete, and you are required to finalize its styling and functionality.",
    obj: ['Add a "Next" button (class "ctrl", data-action="Next") to the controls, after the Play button.',
      "Update the iPod's (class ipod) background color to pink.",
      'Ensure that clicking a control button displays its corresponding action text in the screen (id "screen"), e.g. "Play", "Next".'],
    cons: ["Do not modify any id or class attributes, as they are used by the JavaScript code.", "Ensure that the provided CSS styling is applied correctly."],
    html: head("iPod") + `  <div class="ipod">
    <div id="screen" class="screen">Ready</div>
    <div class="controls">
      <button class="ctrl" data-action="Menu">Menu</button>
      <button class="ctrl" data-action="Previous">Prev</button>
      <button class="ctrl" data-action="Play">Play</button>
      <!-- TODO: add the Next button here -->
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; display: flex; justify-content: center; padding-top: 30px; }
.ipod {
  width: 220px;
  padding: 20px;
  border-radius: 24px;
  text-align: center;
  /* TODO: set the background color to pink */
}
.screen { background: #dfe6e9; height: 90px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 20px; margin-bottom: 16px; }
.ctrl { margin: 4px; padding: 8px 12px; border: none; border-radius: 16px; background: #fff; cursor: pointer; }
`,
    js: `document.querySelectorAll(".ctrl").forEach(function (btn) {
  btn.addEventListener("click", function () {
    // TODO: show the button's action text on the screen
  });
});
`,
    sol: [["html", "<!-- TODO: add the Next button here -->", '<button class="ctrl" data-action="Next">Next</button>'],
      ["css", "/* TODO: set the background color to pink */", "background-color: pink;"],
      ["js", "// TODO: show the button's action text on the screen", 'document.getElementById("screen").textContent = btn.dataset.action;']],
    tests: [
      ["Next button exists after Play", `t => { const b = t.$$(".ctrl"); return b.length === 4 && b[3].getAttribute("data-action") === "Next" && b[3].textContent.trim() === "Next"; }`],
      ["iPod background is pink", `t => t.cs(".ipod", "background-color") === "rgb(255, 192, 203)"`],
      ["Play shows Play on screen", `async t => { t.$$(".ctrl")[2].click(); await t.wait(20); return t.text("#screen") === "Play"; }`],
      ["Next shows Next on screen", `async t => { const b = t.$$(".ctrl")[3]; if (!b) return false; b.click(); await t.wait(20); return t.text("#screen") === "Next"; }`]
    ]
  });

  B.push({
    key: "2W21", set: "Set 2", title: "Page Scroll Indicator",
    intro: "You are building a modern page scroll indicator that shows the reader's progress as they scroll through an article. The project structure is in place, but you need to complete three simple one-liner tasks.",
    obj: ['Add the ID "scrollIndicator" to the div with class "progress-container".',
      "Set the background-color of the progress bar (class progress-bar) to #4a6ee0.",
      "Calculate the scrolled percentage by dividing winScroll by height and multiplying by 100."],
    cons: ["Do not modify any existing structure or element relationships.", "Make sure your solution works for all types of browsers and window sizes."],
    html: head("Scroll Indicator") + `  <!-- TODO: add id="scrollIndicator" -->
  <div class="progress-container">
    <div class="progress-bar" id="progressBar"></div>
  </div>
  <article>
    <h1>Reading Progress</h1>
    <p>Scroll down to see the progress bar fill up.</p>
    <div class="filler"></div>
    <p>The end.</p>
  </article>` + foot,
    css: `body { margin: 0; font-family: Georgia, serif; }
.progress-container { position: fixed; top: 0; left: 0; width: 100%; height: 6px; background: #eee; }
.progress-bar {
  height: 6px;
  width: 0%;
  /* TODO: set background-color to #4a6ee0 */
}
article { width: 80%; margin: 30px auto; }
.filler { height: 2000px; }
`,
    js: `window.addEventListener("scroll", updateProgress);
function updateProgress() {
  const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  let scrolled = 0;
  // TODO: scrolled = (winScroll / height) * 100
  document.getElementById("progressBar").style.width = scrolled + "%";
}
`,
    sol: [["html", '<div class="progress-container">', '<div class="progress-container" id="scrollIndicator">'],
      ["css", "/* TODO: set background-color to #4a6ee0 */", "background-color: #4a6ee0;"],
      ["js", "// TODO: scrolled = (winScroll / height) * 100", "scrolled = (winScroll / height) * 100;"]],
    tests: [
      ['Container has id "scrollIndicator"', `t => !!t.$("div.progress-container#scrollIndicator")`],
      ["Progress bar color is #4a6ee0", `t => t.cs(".progress-bar", "background-color") === t.rgb("#4a6ee0")`],
      ["Bar width follows the scroll position", `async t => { const d = t.doc.documentElement; const h = d.scrollHeight - d.clientHeight; d.scrollTop = h / 2; t.win.dispatchEvent(new t.win.Event("scroll")); await t.wait(50); const w = parseFloat(t.$("#progressBar").style.width); const exp = d.scrollTop / h * 100; return Math.abs(w - exp) < 1 && w > 10; }`]
    ]
  });

  B.push({
    key: "2W22", set: "Set 2", title: "Image Filter",
    intro: "You are building a simple image filter application that applies CSS filters to an image. The project structure is in place, but you need to complete three simple one-liner tasks.",
    obj: ['Add the ID "previewImage" to the img element.',
      "Set the box-shadow of the active filter button (class filter-btn active) to 0 0 0 2px #6200ee.",
      "Apply the selected filter to the image by updating its style filter property."],
    cons: ["Do not change the existing HTML structure or class names.", "Ensure your solution applies all filter types correctly."],
    html: head("Image Filter") + `  <div class="app">
    <!-- TODO: add id="previewImage" -->
    <img class="photo" alt="Sample" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='180'><rect width='300' height='180' fill='%23ff9f43'/><circle cx='90' cy='90' r='50' fill='%2310ac84'/><rect x='170' y='40' width='90' height='100' fill='%232e86de'/></svg>">
    <div class="filters">
      <button class="filter-btn active" data-filter="none">Normal</button>
      <button class="filter-btn" data-filter="grayscale(100%)">Grayscale</button>
      <button class="filter-btn" data-filter="sepia(100%)">Sepia</button>
      <button class="filter-btn" data-filter="blur(3px)">Blur</button>
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; text-align: center; }
.photo { width: 300px; border-radius: 8px; margin-top: 20px; }
.filter-btn { margin: 8px 4px; padding: 8px 14px; border: none; border-radius: 6px; background: #eee; cursor: pointer; }
.filter-btn.active {
  background: #ede7f6;
  /* TODO: set box-shadow to 0 0 0 2px #6200ee */
}
`,
    js: `document.querySelectorAll(".filter-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    const img = document.getElementById("previewImage");
    // TODO: apply btn.dataset.filter to the image
  });
});
`,
    sol: [["html", '<img class="photo"', '<img id="previewImage" class="photo"'],
      ["css", "/* TODO: set box-shadow to 0 0 0 2px #6200ee */", "box-shadow: 0 0 0 2px #6200ee;"],
      ["js", "// TODO: apply btn.dataset.filter to the image", "img.style.filter = btn.dataset.filter;"]],
    tests: [
      ['Image has id "previewImage"', `t => !!t.$("img.photo#previewImage")`],
      ["Active button box-shadow is set", `t => t.cs(".filter-btn.active", "box-shadow").replace(/\\s/g, "") === "rgb(98,0,238)0px0px0px2px"`],
      ["Grayscale filter is applied", `async t => { t.$$(".filter-btn")[1].click(); await t.wait(20); return (t.$("img.photo").style.filter || "").replace(/\\s/g, "") === "grayscale(100%)"; }`],
      ["Blur filter is applied", `async t => { t.$$(".filter-btn")[3].click(); await t.wait(20); return (t.$("img.photo").style.filter || "").replace(/\\s/g, "") === "blur(3px)"; }`]
    ]
  });

  B.push({
    key: "2W23", set: "Set 2", title: "Video Player Controls",
    intro: "You are building the control interface for a video player application. The visual structure is in place, but you need to implement three basic tasks to make it functional.",
    obj: ['Add the data-action attribute with value "play" to the play button (id "playBtn").',
      "Set the background-color of the active control button (class control-btn active) to #7b68ee.",
      "Update the progress bar (id \"progressFill\") width based on the current time percentage (currentTime / duration * 100)."],
    cons: ["Don't change the existing HTML structure or class names.", "Make sure the progress bar animation works smoothly."],
    html: head("Video Controls") + `  <div class="player">
    <div class="screen">Video</div>
    <div class="progress"><div id="progressFill" class="progress-fill"></div></div>
    <div class="controls">
      <!-- TODO: add data-action="play" -->
      <button id="playBtn" class="control-btn">Play</button>
      <button id="pauseBtn" class="control-btn" data-action="pause">Pause</button>
    </div>
    <p>Time: <span id="time">0</span>s / 10s</p>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; display: flex; justify-content: center; padding-top: 30px; }
.player { width: 360px; background: #222; color: #fff; padding: 14px; border-radius: 10px; }
.screen { height: 160px; background: #000; display: flex; align-items: center; justify-content: center; border-radius: 6px; }
.progress { height: 6px; background: #555; margin: 10px 0; }
.progress-fill { height: 6px; width: 0; background: #7b68ee; transition: width 0.2s linear; }
.control-btn { padding: 8px 16px; border: none; border-radius: 6px; background: #444; color: #fff; cursor: pointer; }
.control-btn.active {
  /* TODO: set background-color to #7b68ee */
}
`,
    js: `const duration = 10;
let currentTime = 0, timer = null;
function updateProgress() {
  document.getElementById("time").textContent = currentTime;
  // TODO: set the width of #progressFill to the current time percentage
}
function setActive(btn) {
  document.querySelectorAll(".control-btn").forEach(function (b) { b.classList.remove("active"); });
  btn.classList.add("active");
}
document.getElementById("playBtn").addEventListener("click", function () {
  setActive(this);
  if (timer) return;
  timer = setInterval(function () {
    if (currentTime >= duration) { clearInterval(timer); timer = null; return; }
    currentTime++;
    updateProgress();
  }, 1000);
});
document.getElementById("pauseBtn").addEventListener("click", function () {
  setActive(this);
  clearInterval(timer);
  timer = null;
});
`,
    sol: [["html", '<button id="playBtn" class="control-btn">', '<button id="playBtn" class="control-btn" data-action="play">'],
      ["css", "/* TODO: set background-color to #7b68ee */", "background-color: #7b68ee;"],
      ["js", "// TODO: set the width of #progressFill to the current time percentage", 'document.getElementById("progressFill").style.width = (currentTime / duration * 100) + "%";']],
    tests: [
      ['Play button has data-action="play"', `t => t.$("#playBtn").getAttribute("data-action") === "play"`],
      ["Active button background is #7b68ee", `async t => { t.click("#pauseBtn"); await t.wait(20); return t.cs("#pauseBtn", "background-color") === t.rgb("#7b68ee"); }`],
      ["Progress width follows current time", `async t => { t.win.eval("currentTime = 4; updateProgress();"); await t.wait(20); return parseFloat(t.$("#progressFill").style.width) === 40; }`]
    ]
  });

  B.push({
    key: "2W24", set: "Set 2", title: "Product Catalog",
    intro: "You are developing a product catalog page that displays items with ratings, prices and the ability to add products to favorites. The basic structure is in place, but you need to implement three key features to complete the functionality.",
    obj: ["Add the data-id attribute with a unique product ID (1, 2, 3) to each product card element (class product-card).",
      'Set the color of filled star ratings (class "star filled") to #FFD700 (gold).',
      'Implement the toggleFavorite function to add/remove the "favorite" class on the heart icon when it is clicked.'],
    cons: ["Do not modify any existing classes or IDs.", "Ensure your implementation works seamlessly with the existing code."],
    html: head("Product Catalog") + `  <div class="catalog">
    <!-- TODO: add data-id="1", "2", "3" to the product cards -->
    <div class="product-card">
      <h3>Wireless Mouse</h3><p>Rs 799</p>
      <div class="rating"><span class="star filled">&#9733;</span><span class="star filled">&#9733;</span><span class="star">&#9733;</span></div>
      <span class="heart" onclick="toggleFavorite(this)">&#10084;</span>
    </div>
    <div class="product-card">
      <h3>Keyboard</h3><p>Rs 1499</p>
      <div class="rating"><span class="star filled">&#9733;</span><span class="star filled">&#9733;</span><span class="star filled">&#9733;</span></div>
      <span class="heart" onclick="toggleFavorite(this)">&#10084;</span>
    </div>
    <div class="product-card">
      <h3>Headphones</h3><p>Rs 2199</p>
      <div class="rating"><span class="star filled">&#9733;</span><span class="star">&#9733;</span><span class="star">&#9733;</span></div>
      <span class="heart" onclick="toggleFavorite(this)">&#10084;</span>
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #f7f7f7; }
.catalog { display: flex; gap: 14px; justify-content: center; padding: 30px; }
.product-card { background: #fff; padding: 16px; border-radius: 10px; width: 160px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
.star { color: #ccc; font-size: 18px; }
.star.filled {
  /* TODO: set color to #FFD700 */
}
.heart { cursor: pointer; font-size: 22px; color: #bbb; }
.heart.favorite { color: #e84393; }
`,
    js: `function toggleFavorite(heart) {
  // TODO: toggle the "favorite" class on heart
}
`,
    sol: [["html", '<div class="product-card">\n      <h3>Wireless Mouse', '<div class="product-card" data-id="1">\n      <h3>Wireless Mouse'],
      ["html", '<div class="product-card">\n      <h3>Keyboard', '<div class="product-card" data-id="2">\n      <h3>Keyboard'],
      ["html", '<div class="product-card">\n      <h3>Headphones', '<div class="product-card" data-id="3">\n      <h3>Headphones'],
      ["css", "/* TODO: set color to #FFD700 */", "color: #FFD700;"],
      ["js", '// TODO: toggle the "favorite" class on heart', 'heart.classList.toggle("favorite");']],
    tests: [
      ["Every card has a unique data-id", `t => { const ids = t.$$(".product-card").map(c => c.getAttribute("data-id")); return ids.every(Boolean) && new Set(ids).size === ids.length; }`],
      ["Filled stars are #FFD700", `t => t.$$(".star.filled").every(s => t.cs(s, "color") === t.rgb("#FFD700"))`],
      ["Heart toggles favorite on and off", `async t => { const h = t.$$(".heart")[1]; h.click(); await t.wait(20); const on = h.classList.contains("favorite"); h.click(); await t.wait(20); return on && !h.classList.contains("favorite"); }`]
    ]
  });

  B.push({
    key: "2W25", set: "Set 2", title: "Newsletter Subscription",
    intro: "You are working on a newsletter website. You are building the page where users can subscribe to the newsletter by entering their email id and clicking on the subscribe button. A 'Subscription Successful' popup should show up on subscribing successfully.",
    obj: ['Add an id "closeModalBtn" to the span (class close) used to close the popup.',
      'Show the popup (id "successModal", set its display to "block") on successful form submission and hide it automatically after 5 seconds.',
      "Add a background color of #e8d5f5 to the modal-content class."],
    cons: ["Do not change the id or class attributes of any elements, as they are used by the JavaScript code.", "Ensure that the styling is applied correctly according to the provided CSS."],
    html: head("Newsletter") + `  <div class="box">
    <h1>Subscribe to our Newsletter</h1>
    <form id="subscribeForm">
      <input type="email" id="email" placeholder="Enter your email" required>
      <button type="submit">Subscribe</button>
    </form>
  </div>
  <div id="successModal" class="modal">
    <div class="modal-content">
      <!-- TODO: add id="closeModalBtn" to the span -->
      <span class="close">&times;</span>
      <p>Subscription Successful</p>
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #faf5ff; }
.box { width: 400px; margin: 50px auto; text-align: center; }
input { padding: 10px; width: 240px; }
button { padding: 10px 16px; cursor: pointer; }
.modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.4); }
.modal-content {
  width: 280px;
  margin: 120px auto;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  /* TODO: set background color to #e8d5f5 */
}
.close { float: right; cursor: pointer; font-size: 22px; }
`,
    js: `const modal = document.getElementById("successModal");
document.getElementById("subscribeForm").addEventListener("submit", function (e) {
  e.preventDefault();
  // TODO: show the modal and hide it after 5 seconds
  this.reset();
});
document.querySelector(".close").addEventListener("click", function () {
  modal.style.display = "none";
});
`,
    sol: [["html", '<span class="close">', '<span class="close" id="closeModalBtn">'],
      ["css", "/* TODO: set background color to #e8d5f5 */", "background-color: #e8d5f5;"],
      ["js", "// TODO: show the modal and hide it after 5 seconds", 'modal.style.display = "block";\n  setTimeout(function () { modal.style.display = "none"; }, 5000);']],
    tests: [
      ['Close span has id "closeModalBtn"', `t => !!t.$("span.close#closeModalBtn")`],
      ["modal-content background is #e8d5f5", `t => t.cs(".modal-content", "background-color") === t.rgb("#e8d5f5")`],
      ["Submitting shows the popup", `async t => { t.setVal("#email", "riya@mail.com"); t.submit("#subscribeForm"); await t.wait(30); return t.cs("#successModal", "display") === "block"; }`],
      ["Popup hides after 5 seconds", `async t => { t.fastTimers(); t.setVal("#email", "riya@mail.com"); t.submit("#subscribeForm"); await t.wait(30); const shown = t.cs("#successModal", "display") === "block"; t.runTimers(4900); const still = t.cs("#successModal", "display") === "block"; t.runTimers(200); return shown && still && t.cs("#successModal", "display") === "none"; }`]
    ]
  });

  B.push({
    key: "2W26", set: "Set 2", title: "Search Autocomplete",
    intro: "Create a search bar that displays real-time autocomplete suggestions as the user types. The basic structure is provided, but you need to implement the necessary HTML, CSS and JavaScript to create a complete autocomplete functionality.",
    obj: ['Add the attribute "aria-controls" with value "suggestions" to the search input (id "searchInput").',
      "Add relative positioning to the search container class (class search-container).",
      'Add an "input" event listener on the search input that calls showSuggestions() to show matching suggestions.'],
    cons: ["Complete all the TODO sections in the HTML, CSS and JavaScript files.", "Do not modify the code which is not part of the objective."],
    html: head("Search Autocomplete") + `  <div class="search-container">
    <!-- TODO: add aria-controls="suggestions" -->
    <input type="text" id="searchInput" placeholder="Search a fruit..." autocomplete="off">
    <ul id="suggestions" class="suggestions"></ul>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; padding: 40px; }
.search-container {
  width: 300px;
  /* TODO: add relative positioning */
}
#searchInput { width: 100%; padding: 10px; box-sizing: border-box; }
.suggestions { position: absolute; top: 100%; left: 0; right: 0; list-style: none; margin: 0; padding: 0; background: #fff; border: 1px solid #ddd; }
.suggestions li { padding: 8px 10px; cursor: pointer; }
.suggestions li:hover { background: #f0f0f0; }
`,
    js: `const fruits = ["Apple", "Apricot", "Banana", "Blueberry", "Cherry", "Grapes", "Mango", "Orange", "Papaya", "Pineapple"];
const input = document.getElementById("searchInput");
const list = document.getElementById("suggestions");
function showSuggestions() {
  const q = input.value.trim().toLowerCase();
  list.innerHTML = "";
  if (!q) return;
  fruits.filter(function (f) { return f.toLowerCase().startsWith(q); }).forEach(function (f) {
    const li = document.createElement("li");
    li.textContent = f;
    li.addEventListener("click", function () { input.value = f; list.innerHTML = ""; });
    list.appendChild(li);
  });
}
// TODO: add an input event listener on the search input that calls showSuggestions
`,
    sol: [["html", '<input type="text" id="searchInput"', '<input type="text" id="searchInput" aria-controls="suggestions"'],
      ["css", "/* TODO: add relative positioning */", "position: relative;"],
      ["js", "// TODO: add an input event listener on the search input that calls showSuggestions", 'input.addEventListener("input", showSuggestions);']],
    tests: [
      ['Input has aria-controls="suggestions"', `t => t.$("#searchInput").getAttribute("aria-controls") === "suggestions"`],
      ["Search container is position relative", `t => t.cs(".search-container", "position") === "relative"`],
      ["Typing shows matching suggestions", `async t => { t.setVal("#searchInput", "ap"); await t.wait(20); return t.$$("#suggestions li").map(l => l.textContent).join(",") === "Apple,Apricot"; }`],
      ["Clicking a suggestion fills the input", `async t => { t.setVal("#searchInput", "man"); await t.wait(20); const li = t.$("#suggestions li"); if (!li) return false; li.click(); await t.wait(20); return t.$("#searchInput").value === "Mango"; }`]
    ]
  });

  B.push({
    key: "2W27", set: "Set 2", title: "Currency Converter",
    intro: "You are creating a currency converter application that converts an amount in INR to other currencies. The project structure is in place, but you need to complete three simple one-liner tasks.",
    obj: ['Add three currency buttons (EUR, CAD, AUD) to the currency picker, after USD, following the same format (class "currency-btn", data-currency and an icon span).',
      "Set the font-weight of the currency buttons to bold.",
      'Implement the calculation to convert and display the amount in the selected currency in the element with id "result" as "{converted} {code}" (2 decimals), using the provided rates object.'],
    cons: ["Do not change the existing IDs or class names.", "For each currency button, follow the format with icon and currency code.", "Use the provided exchange rates object for conversion calculations."],
    html: head("Currency Converter") + `  <div class="card">
    <h1>Currency Converter</h1>
    <input type="number" id="amount" value="1000"> INR
    <div class="currency-picker" id="picker">
      <button class="currency-btn" data-currency="USD"><span class="icon">$</span> USD</button>
      <!-- TODO: add EUR, CAD and AUD buttons in the same format -->
    </div>
    <p id="result"></p>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #f1f8f5; }
.card { width: 380px; margin: 40px auto; background: #fff; padding: 22px; border-radius: 10px; text-align: center; }
.currency-picker { display: flex; gap: 8px; justify-content: center; margin: 14px 0; }
.currency-btn {
  padding: 8px 12px;
  border: 1px solid #2e7d32;
  background: #fff;
  border-radius: 6px;
  cursor: pointer;
  /* TODO: set font-weight to bold */
}
#result { font-size: 20px; }
`,
    js: `const rates = { USD: 0.012, EUR: 0.011, CAD: 0.016, AUD: 0.018 };
document.getElementById("picker").addEventListener("click", function (e) {
  const btn = e.target.closest(".currency-btn");
  if (!btn) return;
  const code = btn.dataset.currency;
  const amount = parseFloat(document.getElementById("amount").value) || 0;
  // TODO: convert amount using rates[code] and show "{converted} {code}" in #result
});
`,
    sol: [["html", "<!-- TODO: add EUR, CAD and AUD buttons in the same format -->", '<button class="currency-btn" data-currency="EUR"><span class="icon">&euro;</span> EUR</button>\n      <button class="currency-btn" data-currency="CAD"><span class="icon">$</span> CAD</button>\n      <button class="currency-btn" data-currency="AUD"><span class="icon">$</span> AUD</button>'],
      ["css", "/* TODO: set font-weight to bold */", "font-weight: bold;"],
      ["js", '// TODO: convert amount using rates[code] and show "{converted} {code}" in #result', 'document.getElementById("result").textContent = (amount * rates[code]).toFixed(2) + " " + code;']],
    tests: [
      ["EUR, CAD, AUD buttons added", `t => t.$$(".currency-btn").map(b => b.getAttribute("data-currency")).join(",") === "USD,EUR,CAD,AUD" && t.$$(".currency-btn").every(b => !!b.querySelector(".icon"))`],
      ["Currency buttons are bold", `t => ["700", "bold"].includes(t.cs(".currency-btn", "font-weight"))`],
      ["Converts to USD", `async t => { t.setVal("#amount", "1000"); t.click(".currency-btn[data-currency=USD]"); await t.wait(20); return t.text("#result") === "12.00 USD"; }`],
      ["Converts to AUD", `async t => { t.setVal("#amount", "500"); const b = t.$(".currency-btn[data-currency=AUD]"); if (!b) return false; b.click(); await t.wait(20); return t.text("#result") === "9.00 AUD"; }`]
    ]
  });

  B.push({
    key: "2W28", set: "Set 2", title: "Flashcards",
    intro: "Create an interactive flashcard system where users can add study cards with questions on the front and answers on the back. The application allows users to flip cards, navigate between cards and track their progress through a card counter. While the card display is ready, you need to implement the input system and the cards counter.",
    obj: ['Create two input fields of type text for questions and answers with IDs "questionInput" and "answerInput", and placeholders "Enter question..." and "Enter answer..." respectively, inside the div with class "add-card".',
      "Add a maximum width of 600px to the container class.",
      'Complete the updateCardCount function to display "Card {current} of {total}" in the element with id "cardCount" (show "Card 0 of 0" when there are no cards).'],
    cons: ["Do not modify any existing classes or styles.", "Keep all existing functionality intact."],
    html: head("Flashcards") + `  <div class="container">
    <h1>Flashcards</h1>
    <div class="add-card">
      <!-- TODO: add the question and answer inputs here -->
      <button id="addBtn">Add Card</button>
    </div>
    <div id="card" class="card">No cards yet</div>
    <div class="nav">
      <button id="prevBtn">Prev</button>
      <span id="cardCount">Card 0 of 0</span>
      <button id="nextBtn">Next</button>
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #eef2ff; }
.container {
  margin: 30px auto;
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  /* TODO: add a maximum width of 600px */
}
.add-card input { padding: 8px; margin: 4px; }
.card { height: 120px; display: flex; align-items: center; justify-content: center; background: #c7d2fe; border-radius: 10px; margin: 14px 0; cursor: pointer; font-size: 18px; }
.nav { display: flex; justify-content: space-between; align-items: center; }
`,
    js: `const cards = [];
let current = 0, showingAnswer = false;
function render() {
  const card = document.getElementById("card");
  if (!cards.length) { card.textContent = "No cards yet"; }
  else card.textContent = showingAnswer ? cards[current].a : cards[current].q;
  updateCardCount();
}
function updateCardCount() {
  // TODO: show "Card {current} of {total}" in #cardCount
}
document.getElementById("addBtn").addEventListener("click", function () {
  const q = document.getElementById("questionInput");
  const a = document.getElementById("answerInput");
  if (!q || !a || !q.value.trim() || !a.value.trim()) return;
  cards.push({ q: q.value.trim(), a: a.value.trim() });
  q.value = ""; a.value = "";
  current = cards.length - 1; showingAnswer = false;
  render();
});
document.getElementById("card").addEventListener("click", function () { showingAnswer = !showingAnswer; render(); });
document.getElementById("nextBtn").addEventListener("click", function () { if (current < cards.length - 1) { current++; showingAnswer = false; render(); } });
document.getElementById("prevBtn").addEventListener("click", function () { if (current > 0) { current--; showingAnswer = false; render(); } });
render();
`,
    sol: [["html", "<!-- TODO: add the question and answer inputs here -->", '<input type="text" id="questionInput" placeholder="Enter question...">\n      <input type="text" id="answerInput" placeholder="Enter answer...">'],
      ["css", "/* TODO: add a maximum width of 600px */", "max-width: 600px;"],
      ["js", '// TODO: show "Card {current} of {total}" in #cardCount', 'document.getElementById("cardCount").textContent = "Card " + (cards.length ? current + 1 : 0) + " of " + cards.length;']],
    tests: [
      ["Question and answer inputs exist", `t => { const q = t.$(".add-card #questionInput"), a = t.$(".add-card #answerInput"); return !!q && !!a && q.type === "text" && a.type === "text" && q.placeholder === "Enter question..." && a.placeholder === "Enter answer..."; }`],
      ["Container max-width is 600px", `t => t.cs(".container", "max-width") === "600px"`],
      ["Adding cards updates the counter", `async t => { for (const [q, a] of [["2+2", "4"], ["Capital of India", "New Delhi"]]) { t.setVal("#questionInput", q); t.setVal("#answerInput", a); t.click("#addBtn"); } await t.wait(20); return t.text("#cardCount") === "Card 2 of 2"; }`],
      ["Navigation updates the counter", `async t => { for (const q of ["a", "b", "c"]) { t.setVal("#questionInput", q); t.setVal("#answerInput", q); t.click("#addBtn"); } t.click("#prevBtn"); t.click("#prevBtn"); await t.wait(20); return t.text("#cardCount") === "Card 1 of 3"; }`]
    ]
  });

  B.push({
    key: "2W29", set: "Set 2", title: "Dark Mode Theme Switcher",
    intro: "Develop a dynamic color theme switcher that allows users to toggle between light and dark modes with a single click. The application features a clean, modern interface with a simple toggle button. While the basic structure and styling are in place, you need to implement the core functionality and visual feedback elements.",
    obj: ['Add an attribute called name with value "main" to the "toggle-wrapper" element.',
      "Set the text color of the main content text (class content-text) to white when the body has the dark-mode class.",
      "Implement the theme switching logic to toggle the 'dark-mode' class on the body element when the button (id \"themeToggle\") is clicked."],
    cons: ["Do not modify any existing classes or styles.", "Ensure your implementation works seamlessly with the existing code."],
    html: head("Dark Mode") + `  <!-- TODO: add name="main" to the toggle-wrapper -->
  <div class="toggle-wrapper">
    <button id="themeToggle">Toggle Dark Mode</button>
  </div>
  <main>
    <h1>Welcome</h1>
    <p class="content-text">This page supports light and dark themes.</p>
  </main>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #ffffff; color: #222; transition: background 0.3s; padding: 30px; }
body.dark-mode { background: #121212; }
.content-text { color: #333; }
body.dark-mode .content-text {
  /* TODO: set the text color to white */
}
#themeToggle { padding: 8px 16px; cursor: pointer; }
`,
    js: `document.getElementById("themeToggle").addEventListener("click", function () {
  // TODO: toggle the dark-mode class on the body
});
`,
    sol: [["html", '<div class="toggle-wrapper">', '<div class="toggle-wrapper" name="main">'],
      ["css", "/* TODO: set the text color to white */", "color: white;"],
      ["js", "// TODO: toggle the dark-mode class on the body", 'document.body.classList.toggle("dark-mode");']],
    tests: [
      ['toggle-wrapper has name="main"', `t => t.$(".toggle-wrapper").getAttribute("name") === "main"`],
      ["Button toggles dark-mode on", `async t => { t.click("#themeToggle"); await t.wait(20); return t.doc.body.classList.contains("dark-mode"); }`],
      ["Button toggles dark-mode off again", `async t => { t.click("#themeToggle"); await t.wait(20); const on = t.doc.body.classList.contains("dark-mode"); t.click("#themeToggle"); await t.wait(20); return on && !t.doc.body.classList.contains("dark-mode"); }`],
      ["Content text is white in dark mode", `t => t.withClass(t.doc.body, "dark-mode", "color", ".content-text") === "rgb(255, 255, 255)"`]
    ]
  });

  /* ------------------------------------------------------------ Latest (new photos) */
  B.push({
    key: "3W01", set: "Latest", title: "Animal Display",
    intro: "You are working on an interactive animal display application that showcases adorable animal images and fun facts. While the basic structure is in place, it needs functionality to dynamically update images and facts based on user selection, ensuring that the correct animal image and its fun fact are displayed whenever their respective button is clicked.",
    obj: ['Add the id "animal-fact" to the paragraph element in HTML that displays animal facts.',
      "Add a gap of 15px to the .animal-buttons class in CSS to space the buttons properly.",
      "Ensure the puppy and the kitten button displays the correct animal image and fun fact when clicked by linking it to the appropriate functionality."],
    cons: ["Do not modify any existing IDs or class names.", "Keep all existing styles and functionality intact."],
    html: head("Animal Display") + `  <div class="app">
    <h1>Cute Animals</h1>
    <img id="animal-img" class="animal-img" alt="Animal" src="">
    <!-- TODO: add id="animal-fact" to the paragraph below -->
    <p class="fact">Click a button to see a fun fact!</p>
    <div class="animal-buttons">
      <button class="animal-btn" id="puppy-btn">Puppy</button>
      <button class="animal-btn" id="kitten-btn">Kitten</button>
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #fff7f0; text-align: center; }
.app { width: 380px; margin: 30px auto; background: #fff; padding: 20px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
.animal-img { width: 220px; height: 150px; border-radius: 10px; background: #f3e5d8; }
.fact { min-height: 40px; color: #6d4c41; }
.animal-buttons {
  display: flex;
  justify-content: center;
  /* TODO: add a gap of 15px */
}
.animal-btn { padding: 10px 20px; border: none; border-radius: 20px; background: #ff8a65; color: #fff; cursor: pointer; }
`,
    js: `const animals = {
  puppy: { img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='150'><rect width='220' height='150' fill='%23ffe0b2'/><text x='110' y='85' font-size='26' text-anchor='middle'>Puppy</text></svg>", fact: "Puppies are born deaf and blind." },
  kitten: { img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='150'><rect width='220' height='150' fill='%23e1bee7'/><text x='110' y='85' font-size='26' text-anchor='middle'>Kitten</text></svg>", fact: "Kittens sleep up to 20 hours a day." }
};
function showAnimal(name) {
  document.getElementById("animal-img").src = animals[name].img;
  document.getElementById("animal-fact").textContent = animals[name].fact;
}
// TODO: call showAnimal("puppy") / showAnimal("kitten") when the buttons are clicked
`,
    sol: [["html", '<p class="fact">', '<p class="fact" id="animal-fact">'],
      ["css", "/* TODO: add a gap of 15px */", "gap: 15px;"],
      ["js", '// TODO: call showAnimal("puppy") / showAnimal("kitten") when the buttons are clicked', 'document.getElementById("puppy-btn").addEventListener("click", function () { showAnimal("puppy"); });\ndocument.getElementById("kitten-btn").addEventListener("click", function () { showAnimal("kitten"); });']],
    tests: [
      ['Fact paragraph has id "animal-fact"', `t => !!t.$("p.fact#animal-fact")`],
      ["animal-buttons gap is 15px", `t => t.cs(".animal-buttons", "column-gap") === "15px"`],
      ["Puppy button shows the puppy", `async t => { t.click("#puppy-btn"); await t.wait(20); return t.text("#animal-fact") === "Puppies are born deaf and blind." && t.$("#animal-img").src.includes("Puppy"); }`],
      ["Kitten button shows the kitten", `async t => { t.click("#kitten-btn"); await t.wait(20); return t.text("#animal-fact") === "Kittens sleep up to 20 hours a day." && t.$("#animal-img").src.includes("Kitten"); }`]
    ]
  });

  B.push({
    key: "3W02", set: "Latest", title: "Resizable Video Container",
    intro: "You are building a video page where the user can type a height and resize the video container. The structure is in place, but the resize feature and some styling are incomplete.",
    obj: ['Add the placeholder "Enter height" and the class "input-field" to the input with id "heightInput".',
      "Give the .video-container class a border-radius of 10px and hide its overflow (overflow: hidden).",
      'Complete the resizeVideoContainer() function: read the number from #heightInput and set the height of the .video-container to that many pixels. If the value is empty or not a positive number, show "Please enter a valid height" in the element with id "errorMsg" and do not resize.'],
    cons: ["Do not modify any existing IDs or class names.", "Keep all existing styles and functionality intact."],
    html: head("Video Resizer") + `  <section class="page">
    <div class="wrapper">
      <h1>Watch &amp; Resize</h1>
      <!-- TODO: add placeholder="Enter height" and class="input-field" -->
      <input type="text" id="heightInput">
      <button onclick="resizeVideoContainer()" class="resize-button">Resize Video</button>
      <p id="errorMsg" class="error"></p>
      <div class="video-container">
        <div class="video-screen">&#9654; Video</div>
      </div>
    </div>
  </section>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #10141f; color: #fff; }
.wrapper { width: 560px; margin: 20px auto; }
.input-field { padding: 8px; border-radius: 6px; border: 1px solid #555; }
.resize-button { padding: 8px 14px; border: none; border-radius: 6px; background: #e50914; color: #fff; cursor: pointer; }
.error { color: #ff6b6b; min-height: 18px; }
.video-container {
  width: 100%;
  height: 300px;
  background: #000;
  /* TODO: border-radius 10px and overflow hidden */
}
.video-screen { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 28px; color: #bbb; }
`,
    js: `function resizeVideoContainer() {
  const value = document.getElementById("heightInput").value.trim();
  const container = document.querySelector(".video-container");
  const error = document.getElementById("errorMsg");
  // TODO: validate value and set the container height in px, or show the error message
}
`,
    sol: [["html", '<input type="text" id="heightInput">', '<input type="text" id="heightInput" placeholder="Enter height" class="input-field">'],
      ["css", "/* TODO: border-radius 10px and overflow hidden */", "border-radius: 10px;\n  overflow: hidden;"],
      ["js", "// TODO: validate value and set the container height in px, or show the error message", 'const h = Number(value);\n  if (!value || !(h > 0)) { error.textContent = "Please enter a valid height"; return; }\n  error.textContent = "";\n  container.style.height = h + "px";']],
    tests: [
      ["Input has placeholder and class", `t => { const i = t.$("#heightInput"); return i.getAttribute("placeholder") === "Enter height" && i.classList.contains("input-field"); }`],
      ["Container radius 10px and overflow hidden", `t => t.cs(".video-container", "border-top-left-radius") === "10px" && t.cs(".video-container", "overflow") === "hidden"`],
      ["Valid height resizes the container", `async t => { t.setVal("#heightInput", "420"); t.click(".resize-button"); await t.wait(20); return t.cs(".video-container", "height") === "420px"; }`],
      ["Invalid height shows an error", `async t => { t.setVal("#heightInput", "abc"); t.click(".resize-button"); await t.wait(20); return t.text("#errorMsg") === "Please enter a valid height" && t.cs(".video-container", "height") === "300px"; }`]
    ]
  });
})(typeof window !== "undefined" ? window : globalThis);
