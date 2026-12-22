# Handshake Connect

[Live prototype](https://connect-job-contacts-demo.arcticdock64.chatgpt.site) · [Screenshot](Handshake-Connect.jpg)

## What it does and how to run it

Students can find an opening quickly and still spend an hour looking for someone who can answer a question about it. Connect puts that choice on the job page. It suggests a different person depending on what the student wants to learn.

Open index.html in a modern browser or run `python3 -m http.server 8000` in the extracted folder and visit http://localhost:8000. No account, build, or API key is needed. Use a local server for consistent persistence across tabs. Run `node test.cjs` with Node 20+ to exercise the ranking and key interaction handlers with DOM doubles. These tests do not check browser layout.

## A one-minute walkthrough

1. Select Orbit Labs. Open the skill breakdown and add Distributed systems under Edit skills. The sample score changes from 80% to 100%. Maya is the recruiter for this opening. Choose Interview to see why Priya, a former intern from the same school, can help.
2. Open Message. Edit the draft and send it. Switch to Recruiter view, reply as Priya, then return to Student view to see the answer.
3. In Recruiter view, open Availability and pause Priya. Return to the Interview tab. The existing conversation stays accessible. Resume the campus recruiter and pause Maya to see the alternate recruiter take over.
4. Reset demo in the footer to remove all browser data for this project.

## How I worked with AI

I brought a problem from my own job search and the Handshake challenge brief to ChatGPT. ChatGPT proposed the contact matching idea, generated the implementation, fictional profiles, graphics, tests and this documentation. It ran JavaScript tests with simulated DOM elements and checked the skill editor and draft in Chrome. The avatar designs are generated from stable fictional contact IDs. The prototype itself uses editable templates and fixed rules. It makes no AI calls.

## One choice in my code

In model.js, fit() checks five equally weighted skills per role. This measures overlap only, not hiring probability. recruiterFor() prefers the assigned recruiter and falls back to an available campus recruiter. For other contacts, contacts() orders people by availability first and relevance second. That means a former intern can be the best person for interview advice without being recommended when they have paused outreach. Ordering by question makes the reason visible and easy to test. The tradeoff is that new categories need explicit rules. If everyone pauses, the interface offers no new messages or best match.

## Assumptions I made

- All profiles, jobs, schools and conversations are fictional. Each contact opted in and supplied their relationship to the job. A green dot means introductions are open.
- One person can play both sides in the same browser. Recruiter view simulates all contact roles. Data is local to the browser and origin, with no real delivery, authentication or separate user accounts. Use sample text only.
- A real service would need server-side authorization, consent, abuse controls and retention rules. This prototype covers contact selection and messaging only.
- To evaluate the idea, give students a question about an interview and measure time to reach an appropriate person, incorrect first choices and whether they understand the explanation.

## Source guide

index.html and style.css define the layout. app.js handles views, drafts and conversations. sky.svg and the embedded SVG avatars are original illustrations. The optional cover generator uses Node and sharp. The app has no dependencies. For GitHub Pages, upload the extracted files to the repository root and publish the main branch root.

Independent prototype. No affiliation with Handshake.
