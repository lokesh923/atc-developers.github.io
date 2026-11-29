/* Front End Simulator question bank, part 2 (Set 2: W01-W15). */
(function (root) {
  const B = root.WEB_BANK, head = root.WEB_HEAD, foot = root.WEB_FOOT;

  B.push({
    key: "2W01", set: "Set 2", title: "Progress Steps",
    intro: "Create an interactive progress steps component that visually shows a user's progress through a multi-step process. The basic structure and styling are in place, but three key features need to be implemented.",
    obj: ["Add span elements with numbers 1-4 inside each step-indicator div (one number per div, in order).",
      "Style the completed class with a background-color of #23d160.",
      'Implement the nextStep() function in JavaScript to advance through steps: mark the current step as "completed", remove its "active" class and make the next step "active". Do nothing after the last step.'],
    cons: ["Do not modify any existing class names or IDs.", "The first step should be marked as active by default."],
    html: head("Progress Steps") + `  <div class="steps">
    <!-- TODO: add <span>1</span> ... <span>4</span> inside the step-indicator divs -->
    <div class="step-indicator active"></div>
    <div class="step-indicator"></div>
    <div class="step-indicator"></div>
    <div class="step-indicator"></div>
  </div>
  <button id="nextBtn" onclick="nextStep()">Next</button>` + foot,
    css: `body { font-family: Arial, sans-serif; text-align: center; padding-top: 50px; }
.steps { display: flex; justify-content: center; gap: 40px; margin-bottom: 30px; }
.step-indicator { width: 44px; height: 44px; border-radius: 50%; background: #dbdbdb; display: flex; align-items: center; justify-content: center; font-weight: bold; color: #fff; }
.step-indicator.active { background: #3273dc; }
.step-indicator.completed {
  /* TODO: set background-color to #23d160 */
}
#nextBtn { padding: 10px 26px; border: none; border-radius: 6px; background: #3273dc; color: #fff; cursor: pointer; }
`,
    js: `let current = 0;
const steps = document.querySelectorAll(".step-indicator");
function nextStep() {
  // TODO: complete the current step and activate the next one
}
`,
    sol: [["html", '<div class="step-indicator active"></div>\n    <div class="step-indicator"></div>\n    <div class="step-indicator"></div>\n    <div class="step-indicator"></div>', '<div class="step-indicator active"><span>1</span></div>\n    <div class="step-indicator"><span>2</span></div>\n    <div class="step-indicator"><span>3</span></div>\n    <div class="step-indicator"><span>4</span></div>'],
      ["css", "/* TODO: set background-color to #23d160 */", "background-color: #23d160;"],
      ["js", "// TODO: complete the current step and activate the next one", 'if (current >= steps.length - 1) return;\n  steps[current].classList.remove("active");\n  steps[current].classList.add("completed");\n  current++;\n  steps[current].classList.add("active");']],
    tests: [
      ["Each step has a span with 1-4", `t => t.$$(".step-indicator").map(s => (s.querySelector("span") || {}).textContent).join(",") === "1,2,3,4"`],
      ["First step is active by default", `t => t.$$(".step-indicator")[0].classList.contains("active")`],
      ["Next completes step 1 and activates step 2", `async t => { t.click("#nextBtn"); await t.wait(20); const s = t.$$(".step-indicator"); return s[0].classList.contains("completed") && s[1].classList.contains("active") && !s[0].classList.contains("active"); }`],
      ["Completed step is #23d160", `t => t.withClass(t.$$(".step-indicator")[3], "completed", "background-color") === t.rgb("#23d160")`]
    ]
  });

  B.push({
    key: "2W02", set: "Set 2", title: "Theme Switcher",
    intro: "You are building a simple theme switcher that allows users to toggle between light and dark themes. The project structure is in place, but you need to complete three simple one-liner tasks.",
    obj: ['Add a title attribute with value "Toggle Theme" to the toggle button (id "toggleBtn").',
      "Set the border-radius of the counter element (class counter) to 5px.",
      'Increment the themeChanges counter by 1 when the theme is toggled (the counter is shown in the element with id "changeCount").'],
    cons: ["Do not modify any existing structure or element relationships.", "Make sure your solution maintains the existing functionality."],
    html: head("Theme Switcher") + `  <div class="card">
    <h1>Theme Switcher</h1>
    <!-- TODO: add title="Toggle Theme" to the button -->
    <button id="toggleBtn">Switch Theme</button>
    <p>Theme changes: <span id="changeCount" class="counter">0</span></p>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #fff; color: #222; transition: background 0.3s; }
body.dark { background: #1f1f1f; color: #f5f5f5; }
.card { width: 340px; margin: 60px auto; text-align: center; }
#toggleBtn { padding: 10px 20px; cursor: pointer; }
.counter {
  display: inline-block;
  padding: 2px 10px;
  background: #ffd54f;
  color: #222;
  /* TODO: set border-radius to 5px */
}
`,
    js: `let themeChanges = 0;
document.getElementById("toggleBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark");
  // TODO: increment themeChanges by 1
  document.getElementById("changeCount").textContent = themeChanges;
});
`,
    sol: [["html", '<button id="toggleBtn">', '<button id="toggleBtn" title="Toggle Theme">'],
      ["css", "/* TODO: set border-radius to 5px */", "border-radius: 5px;"],
      ["js", "// TODO: increment themeChanges by 1", "themeChanges++;"]],
    tests: [
      ['Button has title "Toggle Theme"', `t => t.$("#toggleBtn").getAttribute("title") === "Toggle Theme"`],
      ["Counter border-radius is 5px", `t => t.cs(".counter", "border-top-left-radius") === "5px"`],
      ["Theme toggles", `async t => { t.click("#toggleBtn"); await t.wait(20); return t.doc.body.classList.contains("dark"); }`],
      ["Counter increases on every toggle", `async t => { t.click("#toggleBtn"); t.click("#toggleBtn"); t.click("#toggleBtn"); await t.wait(20); return t.text("#changeCount") === "3"; }`]
    ]
  });

  B.push({
    key: "2W03", set: "Set 2", title: "Chatbot",
    intro: "You are tasked with developing a Chatbot for a new website. The project is partially complete, and you must implement the remaining logic to fully activate its functionality.",
    obj: ['Convert the welcome message into a bot-generated message by adding the "bot" class to it.',
      "Change the background color of user chat messages (class user) to #cfe2ff.",
      'Ensure the Chatbot responds with a bot message for every user input: after the user message is added, add a div with classes "message bot" containing the reply from getReply(text).'],
    cons: ["Do not modify the id or class attributes of any elements, as these are used by the JavaScript code.", "Ensure that the provided CSS styling is applied correctly."],
    html: head("Chatbot") + `  <div class="chat">
    <div class="chat-header">Help Bot</div>
    <div id="chatBox" class="chat-box">
      <!-- TODO: make this a bot message -->
      <div class="message" id="welcome">Hi! How can I help you today?</div>
    </div>
    <div class="chat-input">
      <input type="text" id="userInput" placeholder="Type a message...">
      <button id="sendBtn">Send</button>
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #eef1f5; }
.chat { width: 360px; margin: 30px auto; background: #fff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,0.1); }
.chat-header { background: #0d6efd; color: #fff; padding: 12px; font-weight: bold; }
.chat-box { height: 260px; overflow-y: auto; padding: 10px; display: flex; flex-direction: column; gap: 8px; }
.message { padding: 8px 12px; border-radius: 12px; max-width: 75%; }
.bot { background: #e9ecef; align-self: flex-start; }
.user {
  align-self: flex-end;
  /* TODO: set background-color to #cfe2ff */
}
.chat-input { display: flex; border-top: 1px solid #ddd; }
.chat-input input { flex: 1; padding: 10px; border: none; }
.chat-input button { padding: 10px 16px; border: none; background: #0d6efd; color: #fff; cursor: pointer; }
`,
    js: `const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
function addMessage(text, cls) {
  const div = document.createElement("div");
  div.className = "message " + cls;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}
function getReply(text) {
  const t = text.toLowerCase();
  if (t.includes("hello") || t.includes("hi")) return "Hello! Nice to meet you.";
  if (t.includes("price")) return "Our plans start at Rs 499 per month.";
  return "Thanks for your message. Our team will get back to you.";
}
document.getElementById("sendBtn").addEventListener("click", function () {
  const text = userInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  // TODO: add the bot reply for this text
  userInput.value = "";
});
`,
    sol: [["html", '<div class="message" id="welcome">', '<div class="message bot" id="welcome">'],
      ["css", "/* TODO: set background-color to #cfe2ff */", "background-color: #cfe2ff;"],
      ["js", "// TODO: add the bot reply for this text", 'addMessage(getReply(text), "bot");']],
    tests: [
      ["Welcome message has class bot", `t => t.$("#welcome").classList.contains("bot")`],
      ["User message background is #cfe2ff", `async t => { t.setVal("#userInput", "hello"); t.click("#sendBtn"); await t.wait(20); const u = t.$(".message.user"); return !!u && t.cs(u, "background-color") === t.rgb("#cfe2ff"); }`],
      ["Bot replies to every user message", `async t => { t.setVal("#userInput", "price?"); t.click("#sendBtn"); t.setVal("#userInput", "ok"); t.click("#sendBtn"); await t.wait(30); const m = t.$$("#chatBox .message"); return m.length === 5 && m[2].classList.contains("bot") && m[4].classList.contains("bot") && m[2].textContent.includes("499"); }`]
    ]
  });

  B.push({
    key: "2W04", set: "Set 2", title: "Password Generator",
    intro: "Create a password generator application that allows users to generate a random password and copy it to the clipboard. The basic structure is in place, but you need to implement the following key features to complete the application.",
    obj: ['Ensure the "Generate Password" button has the correct structure: add the onclick attribute that calls generatePassword().',
      'Set the font family of the entire body to "Arial, sans-serif" in CSS.',
      'Complete the copyPassword function to copy the password to the clipboard (navigator.clipboard.writeText) and show "Copied!" in the element with id "copyMsg".'],
    cons: ["Do not modify any existing class names or IDs.", "Keep all existing styles and layout intact."],
    html: head("Password Generator") + `  <div class="box">
    <h1>Password Generator</h1>
    <input type="text" id="password" readonly>
    <!-- TODO: add onclick="generatePassword()" -->
    <button id="generateBtn" class="btn">Generate Password</button>
    <button id="copyBtn" class="btn" onclick="copyPassword()">Copy</button>
    <p id="copyMsg"></p>
  </div>` + foot,
    css: `body {
  background: #f2f5fa;
  /* TODO: set the font family to Arial, sans-serif */
}
.box { width: 380px; margin: 50px auto; background: #fff; padding: 24px; border-radius: 10px; text-align: center; }
#password { width: 90%; padding: 10px; font-size: 18px; margin-bottom: 12px; text-align: center; }
.btn { padding: 9px 16px; border: none; border-radius: 6px; background: #6c5ce7; color: #fff; cursor: pointer; margin: 0 4px; }
`,
    js: `function generatePassword() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
  let p = "";
  for (let i = 0; i < 12; i++) p += chars.charAt(Math.floor(Math.random() * chars.length));
  document.getElementById("password").value = p;
}
function copyPassword() {
  const password = document.getElementById("password").value;
  // TODO: copy the password to the clipboard and show "Copied!" in #copyMsg
}
`,
    sol: [["html", '<button id="generateBtn" class="btn">', '<button id="generateBtn" class="btn" onclick="generatePassword()">'],
      ["css", "/* TODO: set the font family to Arial, sans-serif */", "font-family: Arial, sans-serif;"],
      ["js", '// TODO: copy the password to the clipboard and show "Copied!" in #copyMsg', 'navigator.clipboard.writeText(password);\n  document.getElementById("copyMsg").textContent = "Copied!";']],
    tests: [
      ["Generate button has onclick generatePassword()", `t => /generatePassword\\(\\)/.test(t.$("#generateBtn").getAttribute("onclick") || "")`],
      ["Clicking Generate creates a password", `async t => { t.click("#generateBtn"); await t.wait(20); return t.$("#password").value.length === 12; }`],
      ["Body font is Arial, sans-serif", `t => /^"?Arial"?,\\s*sans-serif$/.test(t.cs(t.doc.body, "font-family"))`],
      ["Copy writes the password to the clipboard", `async t => { t.click("#generateBtn"); await t.wait(20); t.click("#copyBtn"); await t.wait(40); return t.clipboard === t.$("#password").value && t.text("#copyMsg") === "Copied!"; }`]
    ]
  });

  B.push({
    key: "2W05", set: "Set 2", title: "Phone Number Formatter",
    intro: "You are building a phone number formatter that automatically adds proper formatting to phone numbers as users type. The project structure is in place, but you need to complete three simple one-liner tasks.",
    obj: ['Add the pattern attribute with value "[0-9]*" to the phone input (id "phoneInput").',
      "Set the color of the formatted number display (id \"formatted\") to #4caf50.",
      "Format the phone number as (XXX) XXX-XXXX for 10 digits and update the display element (inputs with fewer than 10 digits show the digits as typed)."],
    cons: ["Do not change the existing HTML structure or class names.", "The formatter should work for 10-digit phone numbers (US format)."],
    html: head("Phone Formatter") + `  <div class="card">
    <h1>Phone Number Formatter</h1>
    <!-- TODO: add pattern="[0-9]*" -->
    <input type="text" id="phoneInput" maxlength="10" placeholder="Enter 10 digits">
    <p>Formatted: <span id="formatted" class="formatted"></span></p>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #f5f7fa; }
.card { width: 360px; margin: 50px auto; background: #fff; padding: 24px; border-radius: 10px; text-align: center; }
input { width: 90%; padding: 10px; font-size: 16px; }
.formatted {
  font-size: 20px;
  font-weight: bold;
  /* TODO: set color to #4caf50 */
}
`,
    js: `const phoneInput = document.getElementById("phoneInput");
const formatted = document.getElementById("formatted");
phoneInput.addEventListener("input", function () {
  const digits = phoneInput.value.replace(/\\D/g, "");
  let result = digits;
  // TODO: if there are 10 digits, format result as (XXX) XXX-XXXX
  formatted.textContent = result;
});
`,
    sol: [["html", '<input type="text" id="phoneInput"', '<input type="text" id="phoneInput" pattern="[0-9]*"'],
      ["css", "/* TODO: set color to #4caf50 */", "color: #4caf50;"],
      ["js", "// TODO: if there are 10 digits, format result as (XXX) XXX-XXXX", 'if (digits.length === 10) result = "(" + digits.slice(0, 3) + ") " + digits.slice(3, 6) + "-" + digits.slice(6);']],
    tests: [
      ['Input has pattern="[0-9]*"', `t => t.$("#phoneInput").getAttribute("pattern") === "[0-9]*"`],
      ["Formatted color is #4caf50", `t => t.cs("#formatted", "color") === t.rgb("#4caf50")`],
      ["10 digits are formatted", `async t => { t.setVal("#phoneInput", "9876543210"); await t.wait(20); return t.text("#formatted") === "(987) 654-3210"; }`],
      ["Fewer digits are shown as typed", `async t => { t.setVal("#phoneInput", "98765"); await t.wait(20); return t.text("#formatted") === "98765"; }`]
    ]
  });

  B.push({
    key: "2W06", set: "Set 2", title: "Hidden Text (Password Protected Answer)",
    intro: "You are creating a Hidden Text page for a new website. The goal is to set up the correct logic for the Hide/Show text toggle on the button click. However, the project is not yet complete, and you need to finish it.",
    obj: ["Add the title Password Protected Answer to the HTML file (the <title> element).",
      'Fill logic to show the answer (id "answer") on entering the correct password password123 by setting its display style to block, else to none, when the Show Answer button is clicked.',
      "Change the text colour of the paragraph (id \"answer\") to #920650."],
    cons: ["Do not change the id or class attributes of any elements, as they are used by the JavaScript code.", "Ensure that the styling is applied correctly according to the provided CSS."],
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- TODO: add the title "Password Protected Answer" -->
  <link rel="stylesheet" href="index.css">
</head>
<body>
  <div class="card">
    <h1>Secret Question</h1>
    <p class="q">What is the capital of Australia?</p>
    <input type="password" id="password" placeholder="Enter password">
    <button id="showBtn" onclick="checkPassword()">Show Answer</button>
    <p id="answer" class="answer">The capital of Australia is Canberra.</p>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #fdf2f8; }
.card { width: 380px; margin: 50px auto; background: #fff; padding: 24px; border-radius: 10px; }
.answer {
  display: none;
  font-weight: bold;
  /* TODO: set the text color to #920650 */
}
`,
    js: `function checkPassword() {
  const pass = document.getElementById("password").value;
  const answer = document.getElementById("answer");
  // TODO: show the answer for "password123", else hide it
}
`,
    sol: [["html", '<!-- TODO: add the title "Password Protected Answer" -->', "<title>Password Protected Answer</title>"],
      ["css", "/* TODO: set the text color to #920650 */", "color: #920650;"],
      ["js", '// TODO: show the answer for "password123", else hide it', 'answer.style.display = pass === "password123" ? "block" : "none";']],
    tests: [
      ["Page title is Password Protected Answer", `t => t.doc.title.trim() === "Password Protected Answer"`],
      ["Correct password shows the answer", `async t => { t.setVal("#password", "password123"); t.click("#showBtn"); await t.wait(20); return t.cs("#answer", "display") === "block"; }`],
      ["Wrong password hides the answer", `async t => { t.setVal("#password", "password123"); t.click("#showBtn"); await t.wait(20); const shown = t.cs("#answer", "display") === "block"; t.setVal("#password", "abc"); t.click("#showBtn"); await t.wait(20); return shown && t.cs("#answer", "display") === "none"; }`],
      ["Answer color is #920650", `t => t.cs("#answer", "color") === t.rgb("#920650")`]
    ]
  });

  B.push({
    key: "2W07", set: "Set 2", title: "Recipe Ingredient Scaler",
    intro: "You are developing a recipe ingredient scaler that allows users to easily scale recipe ingredients up or down. The project structure is in place, but you need to complete three simple one-liner tasks.",
    obj: ['Add the ID "ingredientsList" to the unordered list with class "ingredients-list".',
      "Set the font-family of the ingredients list to monospace.",
      "Calculate the scaled quantity by multiplying the original quantity with the multiplier."],
    cons: ["Do not modify any existing structure or element relationships.", "Make sure your solution handles all types of ingredients (whole numbers, fractions, etc.)."],
    html: head("Recipe Scaler") + `  <div class="card">
    <h1>Recipe Ingredient Scaler</h1>
    <label>Multiplier: <input type="number" id="multiplier" value="1" min="0.5" step="0.5"></label>
    <button id="scaleBtn">Scale</button>
    <!-- TODO: add id="ingredientsList" -->
    <ul class="ingredients-list">
      <li data-qty="2" data-unit="cups">Flour</li>
      <li data-qty="0.5" data-unit="cup">Sugar</li>
      <li data-qty="3" data-unit="">Eggs</li>
      <li data-qty="0.25" data-unit="tsp">Salt</li>
    </ul>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #fff8ef; }
.card { width: 380px; margin: 40px auto; background: #fff; padding: 24px; border-radius: 10px; }
.ingredients-list {
  line-height: 1.8;
  /* TODO: set font-family to monospace */
}
`,
    js: `function render() {
  const multiplier = parseFloat(document.getElementById("multiplier").value) || 1;
  document.querySelectorAll(".ingredients-list li").forEach(function (li) {
    const original = parseFloat(li.dataset.qty);
    let scaled = original;
    // TODO: calculate the scaled quantity
    if (!li.dataset.name) li.dataset.name = li.textContent;
    li.textContent = (Math.round(scaled * 100) / 100) + " " + li.dataset.unit + " " + li.dataset.name;
  });
}
document.getElementById("scaleBtn").addEventListener("click", render);
render();
`,
    sol: [["html", '<ul class="ingredients-list">', '<ul class="ingredients-list" id="ingredientsList">'],
      ["css", "/* TODO: set font-family to monospace */", "font-family: monospace;"],
      ["js", "// TODO: calculate the scaled quantity", "scaled = original * multiplier;"]],
    tests: [
      ['List has id "ingredientsList"', `t => !!t.$("ul.ingredients-list#ingredientsList")`],
      ["List font-family is monospace", `t => t.cs(".ingredients-list", "font-family") === "monospace"`],
      ["Scaling by 2 doubles the quantities", `async t => { t.setVal("#multiplier", "2"); t.click("#scaleBtn"); await t.wait(20); const li = t.$$(".ingredients-list li"); return li[0].textContent.startsWith("4 ") && li[1].textContent.startsWith("1 ") && li[3].textContent.startsWith("0.5 "); }`],
      ["Scaling by 1.5 works for fractions", `async t => { t.setVal("#multiplier", "1.5"); t.click("#scaleBtn"); await t.wait(20); return t.$$(".ingredients-list li")[1].textContent.startsWith("0.75 "); }`]
    ]
  });

  B.push({
    key: "2W08", set: "Set 2", title: "Personal Portfolio",
    intro: "You are building your personal portfolio and want to enhance the portfolio website by implementing three specific features. The website already has a basic structure set up; you just need to add the finishing touches.",
    obj: ['Add a class "favorite-link" to the element with id "link".',
      'Change the color of the text of id "highlight" to purple #6a11cb.',
      'Apply the logic to show the remaining projects (elements with class "project hidden") when the show more projects button (id "showMoreBtn") is clicked, by removing their "hidden" class.'],
    cons: ["Maintain all existing class names and IDs exactly as they are.", "Do not alter any existing styles or functionality."],
    html: head("My Portfolio") + `  <header>
    <h1>Hi, I am <span id="highlight">Riya Sharma</span></h1>
    <p>Frontend Developer</p>
    <!-- TODO: add class "favorite-link" to the link below -->
    <a id="link" href="#projects">See my work</a>
  </header>
  <section id="projects">
    <div class="project">Weather App</div>
    <div class="project">To-do List</div>
    <div class="project hidden">Chat UI</div>
    <div class="project hidden">Portfolio v1</div>
  </section>
  <button id="showMoreBtn">Show More Projects</button>` + foot,
    css: `body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f7f7fb; }
#highlight {
  font-weight: bold;
  /* TODO: set color to #6a11cb */
}
.favorite-link { color: #fff; background: #6a11cb; padding: 6px 12px; border-radius: 4px; text-decoration: none; }
.project { background: #fff; padding: 12px; margin: 8px 0; border-radius: 6px; box-shadow: 0 1px 4px rgba(0,0,0,0.1); }
.hidden { display: none; }
#showMoreBtn { padding: 8px 16px; cursor: pointer; }
`,
    js: `document.getElementById("showMoreBtn").addEventListener("click", function () {
  // TODO: show all hidden projects
});
`,
    sol: [["html", '<a id="link" href="#projects">', '<a id="link" class="favorite-link" href="#projects">'],
      ["css", "/* TODO: set color to #6a11cb */", "color: #6a11cb;"],
      ["js", "// TODO: show all hidden projects", 'document.querySelectorAll(".project.hidden").forEach(function (p) { p.classList.remove("hidden"); });']],
    tests: [
      ["Link has class favorite-link", `t => t.$("#link").classList.contains("favorite-link")`],
      ["Highlight color is #6a11cb", `t => t.cs("#highlight", "color") === t.rgb("#6a11cb")`],
      ["Hidden projects are hidden at first", `t => t.$$(".project").filter(p => t.cs(p, "display") !== "none").length === 2`],
      ["Show more reveals all projects", `async t => { t.click("#showMoreBtn"); await t.wait(20); return t.$$(".project").every(p => t.cs(p, "display") !== "none"); }`]
    ]
  });

  B.push({
    key: "2W09", set: "Set 2", title: "Tabbed Interface",
    intro: "Enhance an existing tabbed interface to enable seamless switching between multiple content panels. While the fundamental structure and styling have been established, further functionality is required to fully activate the tabs and manage content display.",
    obj: ["Add data-tab attributes to all tab buttons with values matching their respective content IDs (tab1, tab2, tab3).",
      "Style the active-tab class with a bottom border of #4a90e2 that is 3px thick (solid).",
      'Implement the switchTab() function to display the selected content panel: add class "active" to the selected panel and "active-tab" to its button, and remove them from the others.'],
    cons: ["Do not modify any existing class names or IDs.", "Only one tab should be visible at a time.", "The first tab should be active by default."],
    html: head("Tabs") + `  <div class="tabs">
    <!-- TODO: add data-tab="tab1", "tab2", "tab3" to the buttons -->
    <button class="tab-btn active-tab">Overview</button>
    <button class="tab-btn">Features</button>
    <button class="tab-btn">Pricing</button>
  </div>
  <div id="tab1" class="tab-content active">Overview content</div>
  <div id="tab2" class="tab-content">Features content</div>
  <div id="tab3" class="tab-content">Pricing content</div>` + foot,
    css: `body { font-family: Arial, sans-serif; padding: 30px; }
.tabs { display: flex; gap: 6px; border-bottom: 1px solid #ddd; }
.tab-btn { padding: 10px 18px; border: none; background: none; cursor: pointer; font-size: 15px; border-bottom: 3px solid transparent; }
.active-tab {
  color: #4a90e2;
  /* TODO: add a 3px solid bottom border of #4a90e2 */
}
.tab-content { display: none; padding: 20px 4px; }
.tab-content.active { display: block; }
`,
    js: `const buttons = document.querySelectorAll(".tab-btn");
function switchTab(tabId) {
  // TODO: show only the panel with id tabId and mark its button with "active-tab"
}
buttons.forEach(function (btn) {
  btn.addEventListener("click", function () { switchTab(btn.dataset.tab); });
});
`,
    sol: [["html", '<button class="tab-btn active-tab">Overview</button>\n    <button class="tab-btn">Features</button>\n    <button class="tab-btn">Pricing</button>', '<button class="tab-btn active-tab" data-tab="tab1">Overview</button>\n    <button class="tab-btn" data-tab="tab2">Features</button>\n    <button class="tab-btn" data-tab="tab3">Pricing</button>'],
      ["css", "/* TODO: add a 3px solid bottom border of #4a90e2 */", "border-bottom: 3px solid #4a90e2;"],
      ["js", '// TODO: show only the panel with id tabId and mark its button with "active-tab"', 'document.querySelectorAll(".tab-content").forEach(function (c) { c.classList.toggle("active", c.id === tabId); });\n  buttons.forEach(function (b) { b.classList.toggle("active-tab", b.dataset.tab === tabId); });']],
    tests: [
      ["Buttons have data-tab tab1, tab2, tab3", `t => t.$$(".tab-btn").map(b => b.getAttribute("data-tab")).join(",") === "tab1,tab2,tab3"`],
      ["Active tab has 3px #4a90e2 bottom border", `t => t.cs(".active-tab", "border-bottom-width") === "3px" && t.cs(".active-tab", "border-bottom-color") === t.rgb("#4a90e2")`],
      ["Clicking a tab shows only its panel", `async t => { t.$$(".tab-btn")[2].click(); await t.wait(20); const v = t.$$(".tab-content").map(c => t.cs(c, "display") !== "none"); return v.join() === "false,false,true"; }`],
      ["Clicked button becomes active-tab", `async t => { t.$$(".tab-btn")[1].click(); await t.wait(20); const b = t.$$(".tab-btn"); return b[1].classList.contains("active-tab") && !b[0].classList.contains("active-tab"); }`]
    ]
  });

  B.push({
    key: "2W10", set: "Set 2", title: "Card Carousel",
    intro: "Create an accessible card carousel that allows users to navigate through a collection of cards using previous and next buttons and dot indicators. The basic structure is provided, but you need to implement the navigation functionality, transitions and proper accessibility attributes.",
    obj: ['Add an aria-label attribute with value "Product carousel" to the carousel (id "carousel").',
      "Style the carousel track (class track) to display smooth transitions between cards: transition: transform 0.5s ease.",
      'Complete the goToCard(index) function: move the track with transform translateX(-{index*100}%), update currentIndex and mark the matching dot with class "active".'],
    cons: ["Do not modify the existing HTML structure except where indicated.", "Only one card should be visible at a time."],
    html: head("Card Carousel") + `  <!-- TODO: add aria-label="Product carousel" -->
  <div class="carousel" id="carousel">
    <div class="track" id="track">
      <div class="card">Headphones</div>
      <div class="card">Smart Watch</div>
      <div class="card">Speaker</div>
    </div>
  </div>
  <div class="controls">
    <button id="prevBtn">Prev</button>
    <span class="dots"><span class="dot active"></span><span class="dot"></span><span class="dot"></span></span>
    <button id="nextBtn">Next</button>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; text-align: center; padding-top: 30px; }
.carousel { width: 300px; margin: 0 auto; overflow: hidden; border-radius: 10px; }
.track {
  display: flex;
  /* TODO: add a smooth transform transition of 0.5s ease */
}
.card { min-width: 100%; height: 160px; display: flex; align-items: center; justify-content: center; background: #ffeaa7; font-size: 22px; font-weight: bold; }
.card:nth-child(2) { background: #81ecec; }
.card:nth-child(3) { background: #fab1a0; }
.controls { margin-top: 12px; }
.dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #ccc; margin: 0 3px; cursor: pointer; }
.dot.active { background: #2d3436; }
`,
    js: `let currentIndex = 0;
const track = document.getElementById("track");
const dots = document.querySelectorAll(".dot");
const total = document.querySelectorAll(".card").length;
function goToCard(index) {
  // TODO: move the track, update currentIndex and the active dot
}
document.getElementById("nextBtn").addEventListener("click", function () { goToCard((currentIndex + 1) % total); });
document.getElementById("prevBtn").addEventListener("click", function () { goToCard((currentIndex - 1 + total) % total); });
dots.forEach(function (d, i) { d.addEventListener("click", function () { goToCard(i); }); });
`,
    sol: [["html", '<div class="carousel" id="carousel">', '<div class="carousel" id="carousel" aria-label="Product carousel">'],
      ["css", "/* TODO: add a smooth transform transition of 0.5s ease */", "transition: transform 0.5s ease;"],
      ["js", "// TODO: move the track, update currentIndex and the active dot", 'currentIndex = index;\n  track.style.transform = "translateX(-" + (index * 100) + "%)";\n  dots.forEach(function (d, i) { d.classList.toggle("active", i === index); });']],
    tests: [
      ['Carousel has aria-label "Product carousel"', `t => t.$("#carousel").getAttribute("aria-label") === "Product carousel"`],
      ["Track has a 0.5s transform transition", `t => t.cs("#track", "transition-property").includes("transform") && t.cs("#track", "transition-duration").startsWith("0.5s")`],
      ["Next moves to the second card", `async t => { t.click("#nextBtn"); await t.wait(20); return /translateX\\(-100%\\)/.test(t.$("#track").style.transform) && t.$$(".dot")[1].classList.contains("active"); }`],
      ["Prev from first goes to the last card", `async t => { t.click("#prevBtn"); await t.wait(20); return /translateX\\(-200%\\)/.test(t.$("#track").style.transform) && t.$$(".dot")[2].classList.contains("active") && !t.$$(".dot")[0].classList.contains("active"); }`]
    ]
  });

  B.push({
    key: "2W11", set: "Set 2", title: "Accessible Modal Dialog",
    intro: "Create an accessible modal dialog that appears when users click a button and can be closed by clicking a close button or the overlay. The basic structure is provided, but you need to implement accessibility attributes, overlay styling and modal functionality.",
    obj: ['Set role "dialog" attribute to the modal container (id "modal").',
      "Style the .modal-overlay class with a semi-transparent background (rgba(0,0,0,0.5)) and z-index of 1000.",
      'Complete the openModal() and closeModal() functions: openModal shows the overlay (class "open") and moves focus to the close button; closeModal hides it and returns focus to the open button.'],
    cons: ["Do not modify any existing HTML elements except where indicated.", "Keep all existing functionality intact."],
    html: head("Accessible Modal") + `  <button id="openBtn" onclick="openModal()">Open Dialog</button>
  <div id="overlay" class="modal-overlay" onclick="if (event.target === this) closeModal()">
    <!-- TODO: add role="dialog" to the modal -->
    <div id="modal" class="modal" aria-modal="true">
      <h2>Subscribe</h2>
      <p>Get the latest updates in your inbox.</p>
      <button id="closeBtn" onclick="closeModal()">Close</button>
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; padding: 40px; }
.modal-overlay {
  display: none;
  position: fixed;
  inset: 0;
  align-items: center;
  justify-content: center;
  /* TODO: semi-transparent background rgba(0,0,0,0.5) and z-index 1000 */
}
.modal-overlay.open { display: flex; }
.modal { background: #fff; padding: 24px; border-radius: 10px; width: 300px; }
button { padding: 8px 16px; cursor: pointer; }
`,
    js: `const overlay = document.getElementById("overlay");
function openModal() {
  // TODO: show the overlay and focus the close button
}
function closeModal() {
  // TODO: hide the overlay and focus the open button
}
`,
    sol: [["html", '<div id="modal" class="modal" aria-modal="true">', '<div id="modal" class="modal" role="dialog" aria-modal="true">'],
      ["css", "/* TODO: semi-transparent background rgba(0,0,0,0.5) and z-index 1000 */", "background: rgba(0,0,0,0.5);\n  z-index: 1000;"],
      ["js", "// TODO: show the overlay and focus the close button", 'overlay.classList.add("open");\n  document.getElementById("closeBtn").focus();'],
      ["js", "// TODO: hide the overlay and focus the open button", 'overlay.classList.remove("open");\n  document.getElementById("openBtn").focus();']],
    tests: [
      ['Modal has role="dialog"', `t => t.$("#modal").getAttribute("role") === "dialog"`],
      ["Overlay background is rgba(0,0,0,0.5)", `t => t.cs(".modal-overlay", "background-color").replace(/\\s/g, "") === "rgba(0,0,0,0.5)"`],
      ["Overlay z-index is 1000", `t => t.cs(".modal-overlay", "z-index") === "1000"`],
      ["openModal shows the dialog and focuses Close", `async t => { t.click("#openBtn"); await t.wait(30); return t.cs("#overlay", "display") === "flex" && t.doc.activeElement === t.$("#closeBtn"); }`],
      ["closeModal hides the dialog and returns focus", `async t => { t.click("#openBtn"); await t.wait(20); t.click("#closeBtn"); await t.wait(30); return t.cs("#overlay", "display") === "none" && t.doc.activeElement === t.$("#openBtn"); }`]
    ]
  });

  B.push({
    key: "2W12", set: "Set 2", title: "Toast Notifications",
    intro: "Build a modern toast notification system that displays messages with different types (success, error, warning, info). The application allows users to input custom messages, select notification types and see them appear. While the core structure is ready, you need to implement the container, styling and message display.",
    obj: ['Add class toast-container to the division with Id "toastContainer".',
      "Add padding of 10px to the toast class.",
      'Complete the showToast() function by setting the toast content to display the message and adding it to the container.'],
    cons: ["Do not modify any existing classes or styles.", "Keep all existing functionality intact."],
    html: head("Toast Notifications") + `  <div class="panel">
    <input type="text" id="message" placeholder="Enter a message" value="Saved successfully">
    <select id="type">
      <option value="success">Success</option>
      <option value="error">Error</option>
      <option value="warning">Warning</option>
      <option value="info">Info</option>
    </select>
    <button id="showBtn">Show Toast</button>
  </div>
  <!-- TODO: add class "toast-container" -->
  <div id="toastContainer"></div>` + foot,
    css: `body { font-family: Arial, sans-serif; padding: 30px; }
.toast-container { position: fixed; top: 20px; right: 20px; display: flex; flex-direction: column; gap: 8px; }
.toast {
  color: #fff;
  border-radius: 6px;
  min-width: 200px;
  /* TODO: add padding of 10px */
}
.toast.success { background: #2ecc71; }
.toast.error { background: #e74c3c; }
.toast.warning { background: #f39c12; }
.toast.info { background: #3498db; }
`,
    js: `function showToast(message, type) {
  const toast = document.createElement("div");
  toast.className = "toast " + type;
  // TODO: set the toast text to the message and add it to #toastContainer
  setTimeout(function () { toast.remove(); }, 3000);
}
document.getElementById("showBtn").addEventListener("click", function () {
  showToast(document.getElementById("message").value, document.getElementById("type").value);
});
`,
    sol: [["html", '<div id="toastContainer">', '<div id="toastContainer" class="toast-container">'],
      ["css", "/* TODO: add padding of 10px */", "padding: 10px;"],
      ["js", "// TODO: set the toast text to the message and add it to #toastContainer", 'toast.textContent = message;\n  document.getElementById("toastContainer").appendChild(toast);']],
    tests: [
      ["Container has class toast-container", `t => t.$("#toastContainer").classList.contains("toast-container")`],
      ["Show Toast adds a toast with the message", `async t => { t.setVal("#message", "Hello toast"); t.click("#showBtn"); await t.wait(20); const x = t.$("#toastContainer .toast"); return !!x && x.textContent.trim() === "Hello toast"; }`],
      ["Toast has the selected type", `async t => { t.setVal("#type", "error"); t.click("#showBtn"); await t.wait(20); const x = t.$("#toastContainer .toast"); return !!x && x.classList.contains("error"); }`],
      ["Toast padding is 10px", `async t => { t.click("#showBtn"); await t.wait(20); const x = t.$("#toastContainer .toast"); return !!x && t.cs(x, "padding-top") === "10px"; }`]
    ]
  });

  B.push({
    key: "2W13", set: "Set 2", title: "Quote Generator",
    intro: "Build an interactive quote generator that displays inspiring quotes at the click of a button. The application randomly selects quotes from a predefined collection and displays them with a semi-transparent background effect. While the basic structure is in place, you need to implement the core functionality and styling elements.",
    obj: ['Add the id "generate-btn" to the button element to enable click functionality.',
      "Set the quote box (class quote-box) opacity to 0.7 to create a subtle transparency effect.",
      'Implement the random quote selection from the provided quotes array when the button is clicked, and show it in the element with id "quote".'],
    cons: ["Do not modify any existing classes or styles.", "Keep all existing functionality intact."],
    html: head("Random Quote Generator") + `  <div class="container">
    <div class="quote-box">
      <p id="quote" class="quote-text">"The best way to get started is to quit talking and begin doing."</p>
      <button class="btn">New Quote</button>
      <!-- Add id generate-btn to above Button -->
    </div>
  </div>` + foot,
    css: `body { margin: 0; font-family: Arial, sans-serif; background: linear-gradient(135deg, #f7971e, #ffd200); min-height: 100vh; }
.container { display: flex; justify-content: center; align-items: center; min-height: 100vh; }
.quote-box {
  background: #fff;
  padding: 30px;
  width: 400px;
  border-radius: 12px;
  text-align: center;
  /* TODO: set opacity to 0.7 */
}
.quote-text { font-size: 20px; font-style: italic; }
.btn { padding: 10px 20px; border: none; border-radius: 6px; background: #333; color: #fff; cursor: pointer; }
`,
    js: `const quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Success is not final, failure is not fatal.",
  "Believe you can and you're halfway there.",
  "Dream big and dare to fail.",
  "Act as if what you do makes a difference. It does."
];
const btn = document.getElementById("generate-btn");
if (btn) {
  btn.addEventListener("click", function () {
    // TODO: pick a random quote from quotes and show it in #quote
  });
}
`,
    sol: [["html", '<button class="btn">New Quote</button>', '<button class="btn" id="generate-btn">New Quote</button>'],
      ["css", "/* TODO: set opacity to 0.7 */", "opacity: 0.7;"],
      ["js", "// TODO: pick a random quote from quotes and show it in #quote", 'document.getElementById("quote").textContent = quotes[Math.floor(Math.random() * quotes.length)];']],
    tests: [
      ['Button has id "generate-btn"', `t => !!t.$("button#generate-btn.btn")`],
      ["Quote box opacity is 0.7", `t => t.cs(".quote-box", "opacity") === "0.7"`],
      ["Button shows a quote from the array", `async t => { const all = ["The best way to get started is to quit talking and begin doing.", "Success is not final, failure is not fatal.", "Believe you can and you're halfway there.", "Dream big and dare to fail.", "Act as if what you do makes a difference. It does."]; t.$("#quote").textContent = ""; t.click("#generate-btn"); await t.wait(20); const q = t.text("#quote").replace(/^"|"$/g, ""); return all.length > 0 && all.includes(q); }`],
      ["Quotes are random", `async t => { const seen = new Set(); for (let i = 0; i < 25; i++) { t.click("#generate-btn"); seen.add(t.text("#quote")); } return seen.size >= 2; }`]
    ]
  });

  B.push({
    key: "2W14", set: "Set 2", title: "Accessible Accordion",
    intro: "Create an accessible accordion component where users can click on a header to expand and collapse the associated content. The basic structure is provided, but you need to implement the expand/collapse functionality, arrow rotation and proper accessibility attributes.",
    obj: ["Add aria-expanded attributes to each accordion button with the correct initial state (false).",
      "Style the .accordion-arrow class to rotate 180 degrees when the panel is open (inside an .accordion-item with class open).",
      'Complete the toggleAccordion() function to open and close panels when clicking the headers: toggle class "open" on the .accordion-item and update aria-expanded to "true"/"false".'],
    cons: ["Do not modify any existing HTML elements except where indicated.", "The panels should work independently; opening one panel should not close others."],
    html: head("Accessible Accordion") + `  <div class="accordion">
    <!-- TODO: add aria-expanded="false" to each accordion button -->
    <div class="accordion-item">
      <button class="accordion-btn" onclick="toggleAccordion(this)">What is HTML? <span class="accordion-arrow">&#9660;</span></button>
      <div class="accordion-panel"><p>HTML structures web pages.</p></div>
    </div>
    <div class="accordion-item">
      <button class="accordion-btn" onclick="toggleAccordion(this)">What is CSS? <span class="accordion-arrow">&#9660;</span></button>
      <div class="accordion-panel"><p>CSS styles web pages.</p></div>
    </div>
    <div class="accordion-item">
      <button class="accordion-btn" onclick="toggleAccordion(this)">What is JavaScript? <span class="accordion-arrow">&#9660;</span></button>
      <div class="accordion-panel"><p>JavaScript makes pages interactive.</p></div>
    </div>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #f4f6f9; }
.accordion { width: 420px; margin: 40px auto; }
.accordion-item { background: #fff; margin-bottom: 8px; border-radius: 6px; overflow: hidden; }
.accordion-btn { width: 100%; text-align: left; padding: 14px; border: none; background: #fff; font-size: 15px; cursor: pointer; display: flex; justify-content: space-between; }
.accordion-arrow { display: inline-block; transition: transform 0.3s; }
/* TODO: rotate .accordion-arrow 180deg when the item has class open */
.accordion-panel { display: none; padding: 0 14px 12px; }
.accordion-item.open .accordion-panel { display: block; }
`,
    js: `function toggleAccordion(button) {
  const item = button.parentElement;
  // TODO: toggle "open" on item and update aria-expanded
}
`,
    sol: [["html", '<button class="accordion-btn" onclick', '<button class="accordion-btn" aria-expanded="false" onclick'],
      ["css", "/* TODO: rotate .accordion-arrow 180deg when the item has class open */", ".accordion-item.open .accordion-arrow { transform: rotate(180deg); }"],
      ["js", '// TODO: toggle "open" on item and update aria-expanded', 'const open = item.classList.toggle("open");\n  button.setAttribute("aria-expanded", open ? "true" : "false");']],
    solAll: true,
    tests: [
      ['All buttons have aria-expanded="false" at start', `t => { const b = t.$$(".accordion-btn"); return b.length === 3 && b.every(x => x.getAttribute("aria-expanded") === "false"); }`],
      ["Clicking opens the panel and sets aria-expanded true", `async t => { const b = t.$$(".accordion-btn")[0]; b.click(); await t.wait(20); return b.parentElement.classList.contains("open") && b.getAttribute("aria-expanded") === "true" && t.cs(b.nextElementSibling, "display") === "block"; }`],
      ["Panels work independently", `async t => { const b = t.$$(".accordion-btn"); b[0].click(); b[1].click(); await t.wait(20); return b[0].parentElement.classList.contains("open") && b[1].parentElement.classList.contains("open"); }`],
      ["Open arrow is rotated 180deg", `async t => { const b = t.$$(".accordion-btn")[2]; b.parentElement.classList.add("open"); const a = b.querySelector(".accordion-arrow"); a.style.transition = "none"; const m = t.cs(a, "transform"); return m === "matrix(-1, 0, 0, -1, 0, 0)" || /matrix\\(-1, 1\\.2\\d*e-16, -1\\.2\\d*e-16, -1, 0, 0\\)/.test(m) || /^matrix\\(-1, [-0-9.e]+, [-0-9.e]+, -1, 0, 0\\)$/.test(m); }`]
    ]
  });

  B.push({
    key: "2W15", set: "Set 2", title: "Recipe Timer",
    intro: "You are building a recipe timer application that allows users to track cooking times for different recipe steps. The project structure is in place, but you need to complete three simple one-liner tasks.",
    obj: ['Add the ID "addTimerBtn" to the button with class "add-btn".',
      "Set the font-weight of the time inputs (class time-input) to bold.",
      "Call the completeTimer function with the timer id when the timer reaches zero."],
    cons: ["Do not modify any existing structure or element relationships.", "Make sure your solution maintains the existing functionality."],
    html: head("Recipe Timer") + `  <div class="card">
    <h1>Recipe Timer</h1>
    <input type="text" id="stepName" placeholder="Step name" value="Boil water">
    <input type="number" id="seconds" class="time-input" value="1" min="1">
    <!-- TODO: add id="addTimerBtn" -->
    <button class="add-btn">Add Timer</button>
    <ul id="timers"></ul>
  </div>` + foot,
    css: `body { font-family: Arial, sans-serif; background: #fffaf0; }
.card { width: 400px; margin: 40px auto; background: #fff; padding: 24px; border-radius: 10px; }
.time-input {
  width: 70px;
  padding: 6px;
  /* TODO: set font-weight to bold */
}
.timer.done { color: #27ae60; text-decoration: line-through; }
`,
    js: `let nextId = 1;
function completeTimer(id) {
  const li = document.getElementById("timer-" + id);
  li.classList.add("done");
  li.querySelector(".left").textContent = "Done!";
}
function startTimer(id, seconds) {
  let left = seconds;
  const span = document.querySelector("#timer-" + id + " .left");
  const iv = setInterval(function () {
    left--;
    span.textContent = left + "s";
    if (left <= 0) {
      clearInterval(iv);
      // TODO: call completeTimer with the timer id
    }
  }, 1000);
}
document.querySelector(".add-btn").addEventListener("click", function () {
  const id = nextId++;
  const li = document.createElement("li");
  li.id = "timer-" + id;
  li.className = "timer";
  const secs = parseInt(document.getElementById("seconds").value, 10) || 1;
  li.innerHTML = document.getElementById("stepName").value + ": <span class='left'>" + secs + "s</span>";
  document.getElementById("timers").appendChild(li);
  startTimer(id, secs);
});
`,
    sol: [["html", '<button class="add-btn">', '<button class="add-btn" id="addTimerBtn">'],
      ["css", "/* TODO: set font-weight to bold */", "font-weight: bold;"],
      ["js", "// TODO: call completeTimer with the timer id", "completeTimer(id);"]],
    tests: [
      ['Add button has id "addTimerBtn"', `t => !!t.$("button.add-btn#addTimerBtn")`],
      ["Time input is bold", `t => ["700", "bold"].includes(t.cs(".time-input", "font-weight"))`],
      ["Timer completes when it reaches zero", `async t => { t.setVal("#seconds", "1"); t.click(".add-btn"); await t.wait(1400); const li = t.$("#timers li"); return !!li && li.classList.contains("done") && li.textContent.includes("Done!"); }`]
    ]
  });
})(typeof window !== "undefined" ? window : globalThis);
