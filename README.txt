ROHINI P - STUDENT PORTFOLIO

HOW TO RUN
1. Extract Rohini-Portfolio.zip.
2. Open the Rohini-Portfolio folder in VS Code.
3. Open index.html.
4. Right-click and choose "Open with Live Server" (install the Live Server extension if needed).
   You can also double-click index.html to open it in a browser.

CUSTOMIZE BEFORE PUBLISHING
1. Profile photo: add images/profile.jpg.
2. Resume: add resume/rohini-resume.pdf.
3. Email: replace your-email@example.com in index.html and js/script.js.
4. LinkedIn and GitHub: replace the # links in index.html with your real profile URLs.
5. Certificates: add only your actual certificates and update the Certificates section.
6. Project screenshots and GitHub/demo links can be added when available.

FILES
index.html       Website structure
css/style.css    Design, layout, responsive styling and animations
js/script.js     Interactions, typing effect, theme toggle, project popups and contact form

NOTE
The contact form opens the visitor's email application (mailto). It does not store messages on a server.


UPDATED FEATURES
- Added Real Estate Digital Marketing – Lead Generation Website as a project.
- Replace images/projects/real-estate-lead-generation.png with your own project screenshot (keep the same filename), or update its image path in index.html.
- Added MySQL to Database skills.
- Certificate upload preview: use the Choose Certificates button on the website. Selected files preview in the current browser session; this frontend-only site does not permanently upload files to a server. For permanent hosting, place certificate images in images/certificates/ and add them to the page, or connect a backend/storage service.
- Project links: open any project card, paste its GitHub/live demo URL into “Add your project URL”, and click “Save Link”. The link is saved in that browser using localStorage.
- Removed the “Student Portfolio · 2026” label and the numeric stats strip.


==== NEW FEATURES (OWNER MODE) ====
The Owner mode button is hidden. Press Ctrl+Shift+E to open/close it (on phone: open index.html#owner). Use "✓ Exit owner mode" at the bottom-right to close it.
- Profile photo: "Change photo" / "Reset" under your picture.
- Projects: every card gets "Image", "↺ reset" and "Link" buttons. Added links show as "VISIT ↗" for everyone.
- Project filters: All / Web / UI/UX / Java / Data / Hackathon.
- Certificates: upload (JPG/PNG/PDF), everyone can "View", owner can "Delete".
- Resume: upload a PDF in the Resume section; the Download buttons give that file.
- Colour themes: the 🎨 button (bottom-left) switches between 7 themes; ☾ switches dark/light.
- Mouse: ring cursor, 3D tilt on project cards, 3D parallax on your photo.

IMPORTANT – WHERE THINGS ARE SAVED
Uploads are saved inside YOUR browser only (IndexedDB). Visitors on other devices will not see them.
To make them public (GitHub Pages / Netlify / any hosting):
1. In owner mode click "⬇ Export files for hosting". Your browser downloads the files.
2. Put them here:  profile.jpg -> images/    rohini-resume.pdf -> resume/
   project-N.jpg -> images/projects/    certificate-N.* -> images/certificates/
   site-data.js  -> js/ (replace the existing file; it holds your project links)
3. Upload the whole folder to your hosting. Then use "Clear browser uploads" if you see duplicates.

- LinkedIn / GitHub / email: owner mode -> "🔗 LinkedIn / GitHub / Email". The "Say hello" button opens your email.
- Education scores (CGPA, HSC, SSLC): in owner mode click the number and type the new value.
- Website opens in dark theme; the ☾/☀ button switches to light.

- Extra Curricular section (new): same upload as Certificates but kept separate. Owner mode -> "＋ Choose Files" (many files) or "📁 Upload folder" (whole folder). The Certificates section also has "📁 Upload folder" and "🗑 Delete all" now.
  Export puts these in images/extra/ (extra-N files) – copy them there and replace js/site-data.js.

- 15 extra colour combinations added to the 🎨 button (22 themes in total). Each works in dark and light mode.
