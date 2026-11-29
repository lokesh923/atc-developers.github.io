/* Front End Simulator question bank, part 1 (Set 1). Each question: starter html/css/js with TODOs,
   sol = [[file, find, replace]] reference patch (used only by tests), tests = checks run in the page. */
(function (root) {
  const B = root.WEB_BANK = root.WEB_BANK || [];
  const head = (title) => '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>' + title + '</title>\n  <link rel="stylesheet" href="index.css">\n</head>\n<body>\n';
  const foot = '\n  <script src="index.js"></script>\n</body>\n</html>\n';
  root.WEB_HEAD = head; root.WEB_FOOT = foot;

  B.push({
    key: "1W01", set: "Set 1", title: "Greeting Generator",
    intro: "You are creating a greeting button for a new website. The goal is to set up the greeting popup when the Greet button is clicked. However, the project is not yet complete, and you need to finish it.",
    obj: ["Add the class alertBtn to the Greet button.",
      "Show a greeting popup (alert) with the message Hello, {name}! if the user has given a name as input, else display Please enter your name!, when the Greet button is clicked.",
      "Change the background color of the Greet button to blue, hex value #0000FF."],
    cons: ["Do not change the id attributes of any elements.", "Keep all existing styles and functionality intact."],
    html: head("Greeting Generator") + `  <div class="container">
    <h1>Greeting Generator</h1>
    <input type="text" id="nameInput" placeholder="Enter your name">
    <!-- TODO: add the class alertBtn to the button below -->
    <button id="greetBtn">Greet</button>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #eef2f7; display: flex; justify-content: center; padding-top: 60px; }
.container { background: #fff; padding: 30px 40px; border-radius: 10px; box-shadow: 0 4px 14px rgba(0,0,0,0.1); text-align: center; }
input { padding: 10px; width: 220px; border: 1px solid #ccc; border-radius: 6px; margin-right: 8px; }
.alertBtn {
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  cursor: pointer;
  /* TODO: change the background color to blue #0000FF */
}
`,
    js: `document.getElementById("greetBtn").addEventListener("click", function () {
  const name = document.getElementById("nameInput").value.trim();
  // TODO: show "Hello, {name}!" if a name is given, else "Please enter your name!"
});
`,
    sol: [["html", '<button id="greetBtn">', '<button id="greetBtn" class="alertBtn">'],
      ["css", "/* TODO: change the background color to blue #0000FF */", "background-color: #0000FF;"],
      ["js", '// TODO: show "Hello, {name}!" if a name is given, else "Please enter your name!"', 'alert(name ? "Hello, " + name + "!" : "Please enter your name!");']],
    tests: [
      ["Greet button has class alertBtn", `t => t.$("#greetBtn").classList.contains("alertBtn")`],
      ["Greet button background is #0000FF", `t => t.cs("#greetBtn", "background-color") === t.rgb("#0000FF")`],
      ["Shows Hello, {name}! for a given name", `async t => { t.setVal("#nameInput", "Riya"); t.click("#greetBtn"); await t.wait(50); return t.alerts.includes("Hello, Riya!"); }`],
      ["Shows Please enter your name! for empty input", `async t => { t.setVal("#nameInput", ""); t.click("#greetBtn"); await t.wait(50); return t.alerts.includes("Please enter your name!"); }`]
    ]
  });

  B.push({
    key: "1W02", set: "Set 1", title: "Pattern Maker",
    intro: "You are building a simple pattern maker tool that allows users to create repeating patterns by selecting colors. The project structure is in place, but you need to complete three simple one-liner tasks.",
    obj: ['Add the aria-label attribute with value "Pattern Grid" to the grid container (id "patternGrid").',
      "Set the grid-gap property of the pattern grid (class pattern-grid) to 4px.",
      "Implement the applySelectedColor function to update the background color of clicked cells with the selected color."],
    cons: ["Do not modify any existing IDs or class names.", "Keep all existing styles and functionality intact."],
    html: head("Pattern Maker") + `  <div class="app">
    <h1>Pattern Maker</h1>
    <div class="palette">
      <button class="swatch selected" data-color="#e74c3c" style="background:#e74c3c"></button>
      <button class="swatch" data-color="#3498db" style="background:#3498db"></button>
      <button class="swatch" data-color="#2ecc71" style="background:#2ecc71"></button>
      <button class="swatch" data-color="#f1c40f" style="background:#f1c40f"></button>
    </div>
    <!-- TODO: add aria-label="Pattern Grid" to the grid container -->
    <div class="pattern-grid" id="patternGrid"></div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #f5f6fa; text-align: center; }
.palette { margin: 12px 0; }
.swatch { width: 34px; height: 34px; border-radius: 50%; border: 3px solid transparent; cursor: pointer; margin: 0 4px; }
.swatch.selected { border-color: #333; }
.pattern-grid {
  display: grid;
  grid-template-columns: repeat(6, 40px);
  justify-content: center;
  /* TODO: set grid-gap to 4px */
}
.cell { width: 40px; height: 40px; background: #fff; border: 1px solid #ddd; cursor: pointer; }
`,
    js: `let selectedColor = "#e74c3c";
const grid = document.getElementById("patternGrid");
for (let i = 0; i < 36; i++) {
  const cell = document.createElement("div");
  cell.className = "cell";
  cell.addEventListener("click", function () { applySelectedColor(cell); });
  grid.appendChild(cell);
}
document.querySelectorAll(".swatch").forEach(function (s) {
  s.addEventListener("click", function () {
    document.querySelectorAll(".swatch").forEach(function (x) { x.classList.remove("selected"); });
    s.classList.add("selected");
    selectedColor = s.dataset.color;
  });
});
function applySelectedColor(cell) {
  // TODO: set the background color of the clicked cell to selectedColor
}
`,
    sol: [["html", '<div class="pattern-grid" id="patternGrid">', '<div class="pattern-grid" id="patternGrid" aria-label="Pattern Grid">'],
      ["css", "/* TODO: set grid-gap to 4px */", "grid-gap: 4px;"],
      ["js", "// TODO: set the background color of the clicked cell to selectedColor", "cell.style.backgroundColor = selectedColor;"]],
    tests: [
      ['Grid has aria-label "Pattern Grid"', `t => t.$("#patternGrid").getAttribute("aria-label") === "Pattern Grid"`],
      ["Grid gap is 4px", `t => t.cs("#patternGrid", "row-gap") === "4px" && t.cs("#patternGrid", "column-gap") === "4px"`],
      ["Clicked cell takes the selected color", `async t => { t.click(".swatch[data-color='#3498db']"); const c = t.$$(".cell")[5]; c.click(); await t.wait(30); return t.cs(c, "background-color") === t.rgb("#3498db"); }`],
      ["Default color is applied on click", `async t => { const c = t.$$(".cell")[0]; c.click(); await t.wait(30); return t.cs(c, "background-color") === t.rgb("#e74c3c"); }`]
    ]
  });

  B.push({
    key: "1W03", set: "Set 1", title: "Gradient Magic",
    intro: "Create a modern gradient generator that allows users to create, preview and copy CSS gradients. The application features color pickers for selecting gradient colors and a live preview. While the core functionality is in place, you need to implement the code preview section, style adjustments and random color generation.",
    obj: ['Add a code preview section with a code element having ID "cssCode" inside the div with class "code-box", to display the CSS code for the gradient.',
      "Set the border-radius of the preview class to 15px to match the modern design.",
      'Implement the random button (id "randomBtn") event listener that generates random colors, sets them on both color pickers and updates the gradient preview.'],
    cons: ["Do not modify any existing classes or styles.", "Keep all existing functionality intact."],
    html: head("Gradient Magic") + `  <div class="wrap">
    <h1>Gradient Magic</h1>
    <div class="controls">
      <input type="color" id="color1" value="#ff7e5f">
      <input type="color" id="color2" value="#feb47b">
      <select id="type">
        <option value="linear">Linear</option>
        <option value="radial">Radial</option>
        <option value="conic">Conic</option>
      </select>
      <button id="randomBtn">Random</button>
    </div>
    <div class="preview" id="preview"></div>
    <div class="code-box">
      <!-- TODO: add a code element with id "cssCode" here -->
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #1e1e2f; color: #fff; text-align: center; }
.controls { display: flex; gap: 10px; justify-content: center; margin: 15px 0; }
.preview {
  width: 320px;
  height: 180px;
  margin: 0 auto;
  /* TODO: set border-radius to 15px */
}
.code-box { margin: 15px auto; width: 420px; background: #2b2b40; padding: 10px; border-radius: 8px; font-family: monospace; }
button { padding: 6px 14px; cursor: pointer; }
`,
    js: `const c1 = document.getElementById("color1");
const c2 = document.getElementById("color2");
const type = document.getElementById("type");
const preview = document.getElementById("preview");
function buildGradient() {
  const t = type.value;
  if (t === "linear") return "linear-gradient(90deg, " + c1.value + ", " + c2.value + ")";
  if (t === "radial") return "radial-gradient(circle, " + c1.value + ", " + c2.value + ")";
  return "conic-gradient(" + c1.value + ", " + c2.value + ")";
}
function updatePreview() {
  const g = buildGradient();
  preview.style.background = g;
  const code = document.getElementById("cssCode");
  if (code) code.textContent = "background: " + g + ";";
}
function randomColor() {
  return "#" + Math.floor(Math.random() * 16777216).toString(16).padStart(6, "0");
}
[c1, c2, type].forEach(function (el) { el.addEventListener("input", updatePreview); });
// TODO: add a click event listener on the random button that sets random colors and updates the preview
updatePreview();
`,
    sol: [["html", '<!-- TODO: add a code element with id "cssCode" here -->', '<code id="cssCode"></code>'],
      ["css", "/* TODO: set border-radius to 15px */", "border-radius: 15px;"],
      ["js", "// TODO: add a click event listener on the random button that sets random colors and updates the preview", 'document.getElementById("randomBtn").addEventListener("click", function () { c1.value = randomColor(); c2.value = randomColor(); updatePreview(); });']],
    tests: [
      ['Code element with id "cssCode" exists', `t => { const e = t.$("#cssCode"); return !!e && e.tagName === "CODE"; }`],
      ["Code preview shows the gradient CSS", `t => /gradient\\(/.test(t.text("#cssCode"))`],
      ["Preview border-radius is 15px", `t => t.cs("#preview", "border-top-left-radius") === "15px"`],
      ["Random button changes the colors and preview", `async t => { const before = t.$("#color1").value + t.$("#color2").value; let changed = false; for (let i = 0; i < 3 && !changed; i++) { t.click("#randomBtn"); await t.wait(30); changed = (t.$("#color1").value + t.$("#color2").value) !== before; } return changed && t.$("#preview").style.background.includes("gradient") && t.text("#cssCode").includes(t.$("#color1").value); }`]
    ]
  });

  B.push({
    key: "1W04", set: "Set 1", title: "Accordion Menu",
    intro: "You are creating an Accordion Menu Component for a new website. The goal is to set up the correct logic for expanding and collapsing accordion sections. However, the project is not yet complete, and you need to finish it.",
    obj: ['Add data-section attribute with value "1" to the first accordion header with class "accordion-header".',
      'Fill logic to toggle accordion sections when headers are clicked: toggle the class "active" on the content that follows the clicked header, showing/hiding it.',
      'Set max-height to 500px for accordion content with class "active".'],
    cons: ["Do not change the id or class attributes of any elements.", "Keep all existing styles intact."],
    html: head("Accordion Menu") + `  <div class="accordion">
    <h1>Accordion Menu</h1>
    <!-- TODO: add data-section="1" to the first header -->
    <div class="accordion-header">Section 1</div>
    <div class="accordion-content"><p>Content for section 1.</p></div>
    <div class="accordion-header" data-section="2">Section 2</div>
    <div class="accordion-content"><p>Content for section 2.</p></div>
    <div class="accordion-header" data-section="3">Section 3</div>
    <div class="accordion-content"><p>Content for section 3.</p></div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #f0f3f8; }
.accordion { width: 420px; margin: 40px auto; }
.accordion-header { background: #34495e; color: #fff; padding: 12px 16px; margin-top: 6px; cursor: pointer; border-radius: 6px; }
.accordion-content { max-height: 0; overflow: hidden; background: #fff; padding: 0 16px; transition: max-height 0.3s ease; }
.accordion-content.active {
  /* TODO: set max-height to 500px */
}
`,
    js: `const headers = document.querySelectorAll(".accordion-header");
headers.forEach(function (header) {
  header.addEventListener("click", function () {
    const content = header.nextElementSibling;
    // TODO: toggle the "active" class on content
  });
});
`,
    sol: [["html", '<div class="accordion-header">Section 1</div>', '<div class="accordion-header" data-section="1">Section 1</div>'],
      ["css", "/* TODO: set max-height to 500px */", "max-height: 500px;"],
      ["js", '// TODO: toggle the "active" class on content', 'content.classList.toggle("active");']],
    tests: [
      ['First header has data-section="1"', `t => t.$$(".accordion-header")[0].getAttribute("data-section") === "1"`],
      ["Clicking a header opens its content", `async t => { t.$$(".accordion-header")[1].click(); await t.wait(30); return t.$$(".accordion-content")[1].classList.contains("active"); }`],
      ["Clicking again closes the content", `async t => { const h = t.$$(".accordion-header")[0]; h.click(); await t.wait(20); const opened = t.$$(".accordion-content")[0].classList.contains("active"); h.click(); await t.wait(20); return opened && !t.$$(".accordion-content")[0].classList.contains("active"); }`],
      ["Active content max-height is 500px", `t => t.withClass(t.$$(".accordion-content")[2], "active", "max-height") === "500px"`]
    ]
  });

  B.push({
    key: "1W05", set: "Set 1", title: "Simple Counter",
    intro: "You are creating a Simple Counter Application for a new website. The goal is to set up the correct logic for incrementing and decrementing a counter. However, the project is not yet complete, and you need to finish it.",
    obj: ['Add data-count attribute (value "0") to the counter display element with id "counter".',
      "Fill logic to increment and decrement the counter value on button clicks (the Reset button is already working).",
      "Set border-radius to 8px for all buttons."],
    cons: ["Do not change the id or class attributes of any elements, as they are used by the JavaScript code.", "Ensure that the styling is applied correctly according to the provided CSS."],
    html: head("Simple Counter") + `  <div class="main-container">
    <div class="container">
      <h1>Simple Counter</h1>
      <!-- TODO: add data-count="0" to the counter element -->
      <div id="counter" class="counter">0</div>
      <div class="buttons">
        <button id="decrement" class="btn">Decrement</button>
        <button id="reset" class="btn reset">Reset</button>
        <button id="increment" class="btn">Increment</button>
      </div>
    </div>
  </div>` + foot,
    css: `body { margin: 0; font-family: Arial, sans-serif; }
.main-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #5b86e5, #36d1dc); }
.container { background: #fff; padding: 30px 40px; border-radius: 12px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,0.2); }
h1 { color: #34495e; }
.counter { font-size: 64px; font-weight: bold; color: #4a90e2; margin: 10px 0 20px; }
button {
  padding: 10px 18px;
  border: none;
  color: #fff;
  background: #4a90e2;
  cursor: pointer;
  margin: 0 4px;
  /* TODO: set border-radius to 8px */
}
.reset { background: #e74c3c; }
`,
    js: `let count = 0;
const counter = document.getElementById("counter");
function render() {
  counter.textContent = count;
  counter.setAttribute("data-count", count);
}
document.getElementById("increment").addEventListener("click", function () {
  // TODO: increase count by 1 and render
});
document.getElementById("decrement").addEventListener("click", function () {
  // TODO: decrease count by 1 and render
});
document.getElementById("reset").addEventListener("click", function () {
  count = 0;
  render();
});
`,
    sol: [["html", '<div id="counter" class="counter">0</div>', '<div id="counter" class="counter" data-count="0">0</div>'],
      ["css", "/* TODO: set border-radius to 8px */", "border-radius: 8px;"],
      ["js", "// TODO: increase count by 1 and render", "count++; render();"],
      ["js", "// TODO: decrease count by 1 and render", "count--; render();"]],
    tests: [
      ["Counter has data-count attribute", `t => t.$("#counter").hasAttribute("data-count")`],
      ["Increment increases the counter", `async t => { t.click("#increment"); t.click("#increment"); await t.wait(20); return t.text("#counter") === "2"; }`],
      ["Decrement decreases the counter", `async t => { t.click("#decrement"); await t.wait(20); return t.text("#counter") === "-1"; }`],
      ["Reset still works", `async t => { t.click("#increment"); t.click("#reset"); await t.wait(20); return t.text("#counter") === "0"; }`],
      ["All buttons have border-radius 8px", `t => t.$$("button").every(b => t.cs(b, "border-top-left-radius") === "8px")`]
    ]
  });

  B.push({
    key: "1W06", set: "Set 1", title: "Character Counter",
    intro: "You are creating a Character Counter for a new website. The goal is to set up the correct logic for counting characters as the user types in the textarea. However, the project is not yet complete, and you need to finish it.",
    obj: ['Add maxlength attribute with value "200" to the textarea element with id "textInput".',
      'Fill logic to count characters and update the character count display (id "charCount") as "{count} / 200" when the text changes.',
      'Set font-size to 48px for the counter display element with class "counter".'],
    cons: ["Do not change the id or class attributes of any elements.", "Keep all existing styles intact."],
    html: head("Character Counter") + `  <div class="box">
    <h1>Character Counter</h1>
    <div class="counter" id="charCount">0 / 200</div>
    <!-- TODO: add maxlength="200" to the textarea -->
    <textarea id="textInput" rows="6" placeholder="Start typing..."></textarea>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #fafafa; }
.box { width: 460px; margin: 40px auto; text-align: center; }
textarea { width: 100%; padding: 10px; font-size: 16px; border-radius: 8px; border: 1px solid #ccc; }
.counter {
  color: #8e44ad;
  font-weight: bold;
  /* TODO: set font-size to 48px */
}
`,
    js: `const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");
textInput.addEventListener("input", function () {
  // TODO: update charCount to show "{count} / 200"
});
`,
    sol: [["html", '<textarea id="textInput" rows="6"', '<textarea id="textInput" maxlength="200" rows="6"'],
      ["css", "/* TODO: set font-size to 48px */", "font-size: 48px;"],
      ["js", '// TODO: update charCount to show "{count} / 200"', 'charCount.textContent = textInput.value.length + " / 200";']],
    tests: [
      ['Textarea has maxlength="200"', `t => t.$("#textInput").getAttribute("maxlength") === "200"`],
      ["Count updates while typing", `async t => { t.setVal("#textInput", "Hello Web"); await t.wait(20); return t.text("#charCount").replace(/\\s+/g, " ") === "9 / 200"; }`],
      ["Count goes back to 0 when text is cleared", `async t => { t.setVal("#textInput", "abc"); await t.wait(20); const a = t.text("#charCount").replace(/\\s+/g, " ") === "3 / 200"; t.setVal("#textInput", ""); await t.wait(20); return a && t.text("#charCount").replace(/\\s+/g, " ") === "0 / 200"; }`],
      ["Counter font-size is 48px", `t => t.cs(".counter", "font-size") === "48px"`]
    ]
  });

  B.push({
    key: "1W07", set: "Set 1", title: "Dropdown Menu",
    intro: 'You are building a website, and the client has requested a dynamic dropdown menu for navigation. When the user clicks on the "Menu" button, the dropdown list of items should appear. Clicking outside the menu should close the dropdown (already implemented).',
    obj: ['Add three list items with text Home, Services and Contact under the unordered list with id "dropdownList".',
      "Set the z-index of class dropdown-content to 1.",
      'Add the JavaScript functionality to show the dropdown list when the menu button (id "menuBtn") is clicked, by toggling the class "show" on the element with id "dropdownContent".'],
    cons: ["Do not change the id or class attributes of any elements.", "Keep the existing styles intact."],
    html: head("Dropdown Menu") + `  <div class="dropdown">
    <button id="menuBtn" class="menu-btn">Menu</button>
    <div id="dropdownContent" class="dropdown-content">
      <ul id="dropdownList">
        <!-- TODO: add three list items: Home, Services, Contact -->
      </ul>
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; padding: 30px; }
.dropdown { position: relative; display: inline-block; }
.menu-btn { background: #27ae60; color: #fff; padding: 10px 22px; border: none; border-radius: 4px; cursor: pointer; font-size: 16px; }
.dropdown-content {
  display: none;
  position: absolute;
  background: #fff;
  min-width: 160px;
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
  /* TODO: set z-index to 1 */
}
.dropdown-content.show { display: block; }
.dropdown-content ul { list-style: none; margin: 0; padding: 0; }
.dropdown-content li { padding: 10px 14px; border-bottom: 1px solid #eee; cursor: pointer; }
.dropdown-content li:hover { background: #f1f1f1; }
`,
    js: `const menuBtn = document.getElementById("menuBtn");
const dropdownContent = document.getElementById("dropdownContent");
menuBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  // TODO: toggle the "show" class on dropdownContent
});
document.addEventListener("click", function () {
  dropdownContent.classList.remove("show");
});
`,
    sol: [["html", "<!-- TODO: add three list items: Home, Services, Contact -->", "<li>Home</li>\n        <li>Services</li>\n        <li>Contact</li>"],
      ["css", "/* TODO: set z-index to 1 */", "z-index: 1;"],
      ["js", '// TODO: toggle the "show" class on dropdownContent', 'dropdownContent.classList.toggle("show");']],
    tests: [
      ["List has Home, Services, Contact", `t => t.$$("#dropdownList li").map(l => l.textContent.trim()).join(",") === "Home,Services,Contact"`],
      ["dropdown-content z-index is 1", `t => t.cs(".dropdown-content", "z-index") === "1"`],
      ["Menu button opens the dropdown", `async t => { t.click("#menuBtn"); await t.wait(20); return t.cs("#dropdownContent", "display") !== "none"; }`],
      ["Clicking outside closes the dropdown", `async t => { t.click("#menuBtn"); await t.wait(20); const open = t.cs("#dropdownContent", "display") !== "none"; t.doc.body.click(); await t.wait(20); return open && t.cs("#dropdownContent", "display") === "none"; }`]
    ]
  });

  B.push({
    key: "1W08", set: "Set 1", title: "Modal Dialog",
    intro: "You are creating a Modal Dialog Component for a new website. The goal is to set up the correct logic for opening and closing the modal dialog. However, the project is not yet complete, and you need to finish it.",
    obj: ['Add aria-labelledby attribute with value "modalTitle" to the modal element with id "modal".',
      'Fill logic to show the modal (add class "show") when the open button is clicked and hide it (remove class "show") when the close button or the overlay is clicked.',
      'Set display to flex for the modal element when it has class "show".'],
    cons: ["Do not change the id or class attributes of any elements, as they are used by the JavaScript code.", "Ensure that the styling is applied correctly according to the provided CSS."],
    html: head("Modal Dialog") + `  <button id="openBtn" class="open-btn">Open Modal</button>
  <!-- TODO: add aria-labelledby="modalTitle" to the modal -->
  <div id="modal" class="modal">
    <div id="overlay" class="overlay"></div>
    <div class="modal-box">
      <h2 id="modalTitle">Welcome!</h2>
      <p>This is a modal dialog.</p>
      <button id="closeBtn" class="close-btn">Close</button>
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; padding: 40px; }
.open-btn, .close-btn { padding: 10px 18px; border: none; border-radius: 6px; background: #2c3e50; color: #fff; cursor: pointer; }
.modal { display: none; position: fixed; inset: 0; align-items: center; justify-content: center; }
.modal.show {
  /* TODO: set display to flex */
}
.overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.5); }
.modal-box { position: relative; background: #fff; padding: 24px 30px; border-radius: 10px; min-width: 280px; text-align: center; }
`,
    js: `const modal = document.getElementById("modal");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const overlay = document.getElementById("overlay");
function openModal() {
  // TODO: show the modal
}
function closeModal() {
  // TODO: hide the modal
}
openBtn.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);
`,
    sol: [["html", '<div id="modal" class="modal">', '<div id="modal" class="modal" aria-labelledby="modalTitle">'],
      ["css", "/* TODO: set display to flex */", "display: flex;"],
      ["js", "// TODO: show the modal", 'modal.classList.add("show");'],
      ["js", "// TODO: hide the modal", 'modal.classList.remove("show");']],
    tests: [
      ['Modal has aria-labelledby="modalTitle"', `t => t.$("#modal").getAttribute("aria-labelledby") === "modalTitle"`],
      ["Open button shows the modal", `async t => { t.click("#openBtn"); await t.wait(20); return t.$("#modal").classList.contains("show") && t.cs("#modal", "display") === "flex"; }`],
      ["Close button hides the modal", `async t => { t.click("#openBtn"); await t.wait(20); const shown = t.$("#modal").classList.contains("show"); t.click("#closeBtn"); await t.wait(20); return shown && !t.$("#modal").classList.contains("show") && t.cs("#modal", "display") === "none"; }`],
      ["Overlay click hides the modal", `async t => { t.click("#openBtn"); await t.wait(20); const shown = t.$("#modal").classList.contains("show"); t.click("#overlay"); await t.wait(20); return shown && !t.$("#modal").classList.contains("show"); }`]
    ]
  });

  B.push({
    key: "1W09", set: "Set 1", title: "Color Picker",
    intro: "You are creating a Color Picker Application for a new website. The goal is to set up the correct logic for selecting colors and displaying the color code. However, the project is not yet complete, and you need to finish it.",
    obj: ['Add type attribute with value "color" to the input element with id "colorPicker".',
      'Fill logic to update the color display box (id "colorBox") background and the color code text (id "colorCode") when the color changes.',
      'Set width and height to 200px for the color display box with class "color-box".'],
    cons: ["Do not change the id or class attributes of any elements, as they are used by the JavaScript code.", "Ensure that the styling is applied correctly according to the provided CSS."],
    html: head("Color Picker") + `  <div class="app">
    <h1>Color Picker</h1>
    <!-- TODO: add type="color" to the input -->
    <input id="colorPicker" value="#3498db">
    <div id="colorBox" class="color-box" style="background-color: #3498db;"></div>
    <p>Color code: <span id="colorCode">#3498db</span></p>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; text-align: center; background: #f4f6f8; }
.color-box {
  margin: 20px auto;
  border-radius: 12px;
  border: 2px solid #ddd;
  /* TODO: set width and height to 200px */
}
#colorCode { font-weight: bold; font-family: monospace; }
`,
    js: `const picker = document.getElementById("colorPicker");
const box = document.getElementById("colorBox");
const code = document.getElementById("colorCode");
picker.addEventListener("input", function () {
  // TODO: update the box background color and the color code text
});
`,
    sol: [["html", '<input id="colorPicker"', '<input id="colorPicker" type="color"'],
      ["css", "/* TODO: set width and height to 200px */", "width: 200px;\n  height: 200px;"],
      ["js", "// TODO: update the box background color and the color code text", "box.style.backgroundColor = picker.value;\n  code.textContent = picker.value;"]],
    tests: [
      ['Input has type="color"', `t => t.$("#colorPicker").getAttribute("type") === "color"`],
      ["Color box is 200px x 200px", `t => t.cs(".color-box", "width") === "200px" && t.cs(".color-box", "height") === "200px"`],
      ["Changing the color updates the box", `async t => { t.setVal("#colorPicker", "#ff0000"); await t.wait(20); return t.cs("#colorBox", "background-color") === t.rgb("#ff0000"); }`],
      ["Changing the color updates the code text", `async t => { t.setVal("#colorPicker", "#00ff00"); await t.wait(20); return t.text("#colorCode").toLowerCase() === "#00ff00"; }`]
    ]
  });

  B.push({
    key: "1W10", set: "Set 1", title: "Quiz Webpage",
    intro: 'You are tasked with creating a simple quiz webpage where users can select the correct answer from multiple options. There is a question with 4 options with ids "option1", "option2", "option3", "option4" respectively. Complete the HTML, CSS and JavaScript code to implement the objectives.',
    obj: ['Add an HTML input field (id "nameInput") with the label "Your Name:" to allow users to enter their name.',
      "Make the cursor a pointer on the radio buttons.",
      'Implement the JavaScript function checkAnswer() that is called when the "Submit" button is clicked: the correct answer is "option1"; selecting "option1" should display "Correct!" in the paragraph with id "result"; selecting any other option should display "Incorrect!".',
      'Ensure that clicking the "Clear" button resets the selected radio button and the result message, by completing the JavaScript function clearQuiz().'],
    cons: ["Do not change the class name or id of any element, as it will cause failure in grading of the test cases."],
    html: head("Quiz") + `  <div class="quiz">
    <h1>Quiz</h1>
    <!-- TODO: add a label "Your Name:" and an input with id "nameInput" -->
    <p class="question">What is the capital of France?</p>
    <label><input type="radio" name="answer" id="option1"> Paris</label>
    <label><input type="radio" name="answer" id="option2"> Berlin</label>
    <label><input type="radio" name="answer" id="option3"> Rome</label>
    <label><input type="radio" name="answer" id="option4"> None of these</label>
    <div class="actions">
      <button id="submitBtn" onclick="checkAnswer()">Submit</button>
      <button id="clearBtn" onclick="clearQuiz()">Clear</button>
    </div>
    <p id="result"></p>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #eef1f6; }
.quiz { width: 420px; margin: 40px auto; background: #fff; padding: 24px; border-radius: 10px; }
.quiz label { display: block; margin: 6px 0; }
input[type="radio"] {
  /* TODO: make the cursor a pointer */
}
.actions button { padding: 8px 16px; margin-right: 8px; border: none; border-radius: 5px; background: #3f51b5; color: #fff; cursor: pointer; }
#result { font-weight: bold; }
`,
    js: `function checkAnswer() {
  // TODO: show "Correct!" if option1 is selected, else "Incorrect!" in #result
}
function clearQuiz() {
  // TODO: uncheck all options and clear #result
}
`,
    sol: [["html", '<!-- TODO: add a label "Your Name:" and an input with id "nameInput" -->', '<label for="nameInput">Your Name:</label>\n    <input type="text" id="nameInput">'],
      ["css", "/* TODO: make the cursor a pointer */", "cursor: pointer;"],
      ["js", '// TODO: show "Correct!" if option1 is selected, else "Incorrect!" in #result', 'document.getElementById("result").textContent = document.getElementById("option1").checked ? "Correct!" : "Incorrect!";'],
      ["js", "// TODO: uncheck all options and clear #result", 'document.querySelectorAll("input[name=answer]").forEach(function (o) { o.checked = false; });\n  document.getElementById("result").textContent = "";']],
    tests: [
      ['Name input with label "Your Name:" exists', `t => !!t.$("#nameInput") && t.doc.body.textContent.includes("Your Name:")`],
      ["Radio buttons have cursor pointer", `t => t.$$("input[type=radio]").every(r => t.cs(r, "cursor") === "pointer")`],
      ['Paris shows "Correct!"', `async t => { t.$("#option1").checked = true; t.click("#submitBtn"); await t.wait(20); return t.text("#result") === "Correct!"; }`],
      ['Other option shows "Incorrect!"', `async t => { t.$("#option3").checked = true; t.click("#submitBtn"); await t.wait(20); return t.text("#result") === "Incorrect!"; }`],
      ["Clear resets selection and result", `async t => { t.$("#option2").checked = true; t.click("#submitBtn"); await t.wait(20); t.click("#clearBtn"); await t.wait(20); return t.text("#result") === "" && !t.$$("input[type=radio]").some(r => r.checked); }`]
    ]
  });

  B.push({
    key: "1W11", set: "Set 1", title: "Password Strength Indicator",
    intro: "You are creating a Password Strength Indicator for a new website. The goal is to set up the correct logic for checking password strength and displaying appropriate messages. However, the project is not yet complete, and you need to finish it.",
    obj: ['Add placeholder attribute with value "Enter your password" to the input element with id "passwordInput".',
      'Fill logic to check password strength and update the strength indicator (id "strength") when the password changes: fewer than 6 characters → text "Weak" and class "weak"; 6 or more characters with at least one digit → "Strong" and class "strong"; otherwise → "Medium" and class "medium".',
      'Set color to #e74c3c for the strength indicator when its class is "weak".'],
    cons: ["Do not change the id or class attributes of any elements, as they are used by the JavaScript code.", "Ensure that the styling is applied correctly according to the provided CSS."],
    html: head("Password Strength") + `  <div class="card">
    <h1>Password Strength</h1>
    <!-- TODO: add placeholder="Enter your password" -->
    <input type="password" id="passwordInput">
    <p id="strength" class="strength"></p>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #f3f4f6; }
.card { width: 360px; margin: 50px auto; background: #fff; padding: 24px; border-radius: 10px; text-align: center; }
input { width: 90%; padding: 10px; border: 1px solid #ccc; border-radius: 6px; }
.strength { font-weight: bold; }
.strength.weak {
  /* TODO: set color to #e74c3c */
}
.strength.medium { color: #f39c12; }
.strength.strong { color: #27ae60; }
`,
    js: `const input = document.getElementById("passwordInput");
const strength = document.getElementById("strength");
input.addEventListener("input", function () {
  const p = input.value;
  // TODO: set the text and class of the strength indicator (Weak / Medium / Strong)
});
`,
    sol: [["html", '<input type="password" id="passwordInput">', '<input type="password" id="passwordInput" placeholder="Enter your password">'],
      ["css", "/* TODO: set color to #e74c3c */", "color: #e74c3c;"],
      ["js", "// TODO: set the text and class of the strength indicator (Weak / Medium / Strong)", 'let level = p.length < 6 ? "weak" : /\\d/.test(p) ? "strong" : "medium";\n  strength.className = "strength " + level;\n  strength.textContent = level.charAt(0).toUpperCase() + level.slice(1);']],
    tests: [
      ["Placeholder is set", `t => t.$("#passwordInput").getAttribute("placeholder") === "Enter your password"`],
      ['Short password shows "Weak"', `async t => { t.setVal("#passwordInput", "abc"); await t.wait(20); return t.text("#strength") === "Weak" && t.$("#strength").classList.contains("weak"); }`],
      ['Long password with digit shows "Strong"', `async t => { t.setVal("#passwordInput", "secret99"); await t.wait(20); return t.text("#strength") === "Strong" && t.$("#strength").classList.contains("strong"); }`],
      ['Long password without digit shows "Medium"', `async t => { t.setVal("#passwordInput", "secretword"); await t.wait(20); return t.text("#strength") === "Medium" && t.$("#strength").classList.contains("medium"); }`],
      ["Weak color is #e74c3c", `t => t.withClass("#strength", "weak", "color") === t.rgb("#e74c3c")`]
    ]
  });

  B.push({
    key: "1W12", set: "Set 1", title: "Coupon Validator",
    intro: 'Complete the Coupon Validator page. The user enters a coupon code in the input (id "coupon-input") and clicks Validate Code; the page shows the result message and the discount. Available coupons: SAVE10 (10% off), SAVE20 (20% off), WELCOME (15% off). A Clear button resets the form.',
    obj: ['Add the placeholder "Enter coupon code" to the input with id "coupon-input".',
      'Complete validateCoupon(): for a valid code (case-insensitive) show "Coupon applied successfully!" in the element with id "message" and "Discount: {n}%" in the element with id "discount"; for an invalid code show "Invalid coupon code" and "Discount: 0%".',
      'Complete clearForm() to empty the input, set the message back to "Enter a coupon code to validate" and the discount to "Discount: 0%".',
      'Set the color of the message to #27ae60 when it has the class "success".'],
    cons: ["Do not modify any existing structure or element relationships.", "Make sure your solution maintains the existing functionality."],
    html: head("Coupon Validator") + `  <div class="card">
    <h1>Coupon Validator</h1>
    <label for="coupon-input">Enter Coupon Code</label>
    <!-- TODO: add placeholder="Enter coupon code" -->
    <input type="text" id="coupon-input">
    <button id="validate-btn" onclick="validateCoupon()">Validate Code</button>
    <p id="message" class="message">Enter a coupon code to validate</p>
    <p id="discount">Discount: 0%</p>
    <h3>Available Coupons</h3>
    <ul>
      <li>SAVE10 - 10% off</li>
      <li>SAVE20 - 20% off</li>
      <li>WELCOME - 15% off</li>
    </ul>
    <button id="clear-btn" onclick="clearForm()">Clear</button>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #f0f4f8; }
.card { width: 380px; margin: 30px auto; background: #fff; padding: 24px; border-radius: 10px; }
input { width: 95%; padding: 9px; margin: 6px 0 10px; border: 1px solid #ccc; border-radius: 6px; }
button { padding: 8px 16px; border: none; border-radius: 6px; background: #2980b9; color: #fff; cursor: pointer; }
.message { font-weight: bold; }
.message.success {
  /* TODO: set color to #27ae60 */
}
.message.error { color: #c0392b; }
`,
    js: `const coupons = { SAVE10: 10, SAVE20: 20, WELCOME: 15 };
function validateCoupon() {
  const code = document.getElementById("coupon-input").value.trim().toUpperCase();
  const message = document.getElementById("message");
  const discount = document.getElementById("discount");
  // TODO: show success + discount for a valid code, else an error and 0%
}
function clearForm() {
  // TODO: reset the input, message and discount
}
`,
    sol: [["html", '<input type="text" id="coupon-input">', '<input type="text" id="coupon-input" placeholder="Enter coupon code">'],
      ["css", "/* TODO: set color to #27ae60 */", "color: #27ae60;"],
      ["js", "// TODO: show success + discount for a valid code, else an error and 0%", 'if (coupons[code]) { message.textContent = "Coupon applied successfully!"; message.className = "message success"; discount.textContent = "Discount: " + coupons[code] + "%"; }\n  else { message.textContent = "Invalid coupon code"; message.className = "message error"; discount.textContent = "Discount: 0%"; }'],
      ["js", "// TODO: reset the input, message and discount", 'document.getElementById("coupon-input").value = "";\n  const m = document.getElementById("message"); m.textContent = "Enter a coupon code to validate"; m.className = "message";\n  document.getElementById("discount").textContent = "Discount: 0%";']],
    tests: [
      ["Input placeholder is set", `t => t.$("#coupon-input").getAttribute("placeholder") === "Enter coupon code"`],
      ["Valid code shows success and discount", `async t => { t.setVal("#coupon-input", "save20"); t.click("#validate-btn"); await t.wait(20); return t.text("#message") === "Coupon applied successfully!" && t.text("#discount") === "Discount: 20%"; }`],
      ["Invalid code shows error and 0%", `async t => { t.setVal("#coupon-input", "FREE50"); t.click("#validate-btn"); await t.wait(20); return t.text("#message") === "Invalid coupon code" && t.text("#discount") === "Discount: 0%"; }`],
      ["Clear resets the form", `async t => { t.setVal("#coupon-input", "WELCOME"); t.click("#validate-btn"); await t.wait(20); t.click("#clear-btn"); await t.wait(20); return t.$("#coupon-input").value === "" && t.text("#message") === "Enter a coupon code to validate" && t.text("#discount") === "Discount: 0%"; }`],
      ["Success message color is #27ae60", `t => t.withClass("#message", "success", "color") === t.rgb("#27ae60")`]
    ]
  });
})(typeof window !== "undefined" ? window : globalThis);
