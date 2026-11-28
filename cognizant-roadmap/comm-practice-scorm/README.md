# Communication Practice Lab (SCORM 1.2)

Live practice for the Cognizant communication assessment (2026–2027): AI voice + microphone in the browser.
Independent practice platform, not an official Cognizant test.

## Graphy par upload kaise karein
1. `Cognizant_Communication_Practice_Lab_SCORM.zip` file lo (is folder ka zip, `imsmanifest.xml` zip ke root mein hai).
2. Graphy course → Add content → **SCORM** → zip upload karo.
3. Preview mein khol ke check karo: System check → Allow microphone.
   - Agar mic frame ke andar block ho, app khud "Open in a new window" button dikhata hai. Wahan mic chalega aur full-mock ka score wapas course page par jayega (course page khula rakhna hai).

## Kya chahiye (student side)
- Chrome ya Edge (laptop/desktop) → automatic scoring (speech-to-text).
- Dusre browsers → recording + self-rating mode.
- Headset with mic. Camera ki zarurat nahi.

## Score kaise jaata hai
- Sirf **Full mock** ka overall % SCORM `cmi.core.score.raw` mein jaata hai, status `completed`.
- Section practice ka score sirf student ke device par "recent attempts" mein dikhta hai.

## Naya mock add karna
`data.js` mein `MOCKS[0]` copy karo, `id`/`title` aur questions badlo. (Abhi app pehla mock use karta hai.)

## Files
index.html · app.js (logic) · data.js (questions) · scorm.js (LMS reporting) · style.css · fonts/ · imsmanifest.xml

## Iframe version (mic inside the page)
Graphy's SCORM player iframe doesn't allow the microphone, so inside SCORM the app shows "Open in a new window".
For the mic to work inside the page, use the single-file version: `comm-practice/index.html` (repo root).
Build it again after edits with `python build_single.py`. Host it on any HTTPS site and embed:

    <iframe src="YOUR-HTTPS-URL/comm-practice/" allow="microphone; autoplay" style="width:100%;height:900px;border:0"></iframe>

Note: the iframe version runs without SCORM, so scores stay on the student's device, not in Graphy progress.
