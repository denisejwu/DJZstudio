# DJZ Studios Portfolio

The portfolio of Denise Wu Mendez (DJZ Studios), a UC San Diego computer science student who designs and builds user-centered web apps. It's built with the Eleventy static site generator for recruiters and hiring managers who want to see my projects and code.

| Field | Value |
|-------|-------|
| Repository URL | https://github.com/denisejwu/cse134b-hwk6 |
| Website URL | https://djzstudios.netlify.app/ |
| Collection index | https://djzstudios.netlify.app/portfolio.html |
| Web Component page | https://djzstudios.netlify.app/project-tradity.html |

## Build and preview instructions

Tested with Node.js v24.15.0 and npm 11.12.1.

| Step | Command |
|------|---------|
| Install dependencies (exact versions from `package-lock.json`) | `npm ci` |
| Build the site | `npm run build` |
| Preview the built site at http://localhost:8080/ | `npm start` |

The build writes the complete site to the **`_site/`** folder.

To deploy, upload the contents of `_site/`, or have the host build from this repository with the build command `npm run build` and the publish folder `_site`. This site is deployed on Netlify, which builds it from this repository with those same settings.

## Adding work and updates

Every piece of work lives in a data file in `_data/`. To add or change something, edit the data file, put any image in `images/`, and rebuild; you never edit the page templates.

| What | File | Images go in |
|------|------|--------------|
| Tech projects (case-study cards, project pages, "Right now" on the home page) | `_data/projects.json` | `images/projects/<slug>/` |
| Films (the film strip and each film's page) | `_data/films.json` | `images/films/` |
| Photos and the gallery filters | `_data/photography.json` | `images/photography/` |
| Jobs and internships (the Experience timeline on the About page) | `_data/experience.json` | — |
| LinkedIn, GitHub, YouTube, Instagram (the contact card, the footer icons, and the "More on…" links on the Portfolio page) | `_data/social.json` | — |

**Give a project a real cover** instead of the drawn placeholder. The cover shows on its card, on its project page, and (while it's in progress) as the picture beside it in the home page's "Right now" section:

```json
"cover": "images/projects/mivo/cover.jpg"
```

**Write up a project as a full case study.** Two optional fields turn a project page into a case study (MIVO and SuperBlast are full examples). `facts` is the quick-facts card under the title, with any labels you like. `sections` is the story: each section has a `heading` and any of, in this order, `body` (paragraphs), a picture, `table` (a small results table with `head`, `rows`, and an optional `foot` row such as averages), `points` (a diamond list), and `steps` (numbered steps). Each step has a `title` and any of `text` (a paragraph), `notes` (labeled lines such as "Why" and "What I changed"), and a picture. A picture is either `image` with `alt` and `caption` (add `"size": "tall"` to show a tall drawing smaller), or `images`, a row of pictures side by side for a before and after. A section can also have a `note`, a short handwritten aside like `"6 sticky notes to agree on ONE trade"`: on wide screens it sits in the margin with an arrow, across from a doodle, and on smaller screens it sits under the heading. Every section gets a doodle, whether or not it has a note: beside the heading on phones, in the margin on laptops and bigger screens; the progress log looks like a taped notepad page. Sections appear in order after "What I did", captions show under each picture, and pictures enlarge when clicked. Case study pictures go in `images/projects/<slug>/`. Two more optional fields: `links` adds buttons under the quick facts (the first one stands out), like `[{ "label": "Try the live prototype", "url": "https://..." }]`, and `galleryTitle` renames the Gallery heading. Two fields change the picture at the top of a project page (the cards keep using `cover`): `screens` shows three screenshots in a flat row, listed left, front, right, each with `src`, `alt` and `caption`. Clicking a side screen brings it to the front, and clicking the front one shows it large (MIVO and Tradity use this). `play` shows the cover with a "Play the game" button that opens the game's own page in a new tab, like `{ "url": "play/superblast/", "note": "Needs a keyboard." }`:

```json
"facts": [
  { "label": "My role", "value": "UX research and design" },
  { "label": "Timeline", "value": "10 weeks" }
],
"sections": [
  { "heading": "The problem", "body": ["First paragraph.", "Second paragraph."] },
  { "heading": "How I built it", "steps": [
    { "title": "Research", "text": "What I did first.", "image": "images/projects/mivo/sketches.png", "size": "tall", "alt": "Describe the picture", "caption": "Shown under it" },
    { "title": "A redesign",
      "notes": [ { "label": "Why", "text": "The reason." }, { "label": "What I changed", "text": "The change." } ],
      "images": [
        { "src": "images/projects/mivo/home-before.png", "alt": "Describe it", "caption": "Before" },
        { "src": "images/projects/mivo/home-after.png", "alt": "Describe it", "caption": "After" }
      ] }
  ] },
  { "heading": "Testing", "table": {
    "head": ["Task", "Participant 1", "Participant 2"],
    "rows": [["Find the practice video", "6", "7"]],
    "foot": ["Average", "6", "7"]
  } }
]
```

**Update the playable SuperBlast.** The game at `play/superblast/` is a finished build of our CSE 110 team's game, made from my copy of the repo (the `web-version` branch in `superblast-web`, next to this folder). That branch adds a web build: `npm run build:web` makes the `dist-web` folder, which saves progress in the browser (`src/api/browserServer.ts`) instead of on the Express server. To update the game here, run that command there, then replace everything in `play/superblast/` with what's in `dist-web`. Eleventy copies the `play` folder as it is and never reads it as templates. The build points to its files with full paths starting at `/play/superblast/`, so the game works on the live site with or without a slash at the end of the address. Keep the folder at that spot: moving it means changing `--base` in the `build:web` script.

**Add a link to YouTube or Instagram:** fill in its `url` (and a short `handle` to show on the contact card) in `social.json`. A link with an empty `url` stays hidden everywhere, so nothing appears until it's filled in. The Instagram link also adds "More photos on Instagram" under the gallery, and the YouTube link adds "More films on YouTube" under the film strip:

```json
"youtube": { "name": "YouTube", "handle": "@yourchannel", "url": "https://www.youtube.com/@yourchannel" }
```

**Show a video of a finished tech project** (a demo or walkthrough): add its YouTube video id (the part after `watch?v=`) as `youtube`. The project page plays the video where the cover would be; the card keeps the cover. Films already work this way in `films.json`:

```json
"youtube": "VIDEO_ID"
```

**Add screenshots, stills, or behind-the-scenes photos** to a project or film page (they appear as a gallery):

```json
"gallery": [
  { "src": "images/projects/mivo/onboarding.png", "alt": "MIVO's sign-up screen", "caption": "First pass at onboarding" }
]
```

**Log what you're doing right now.** Add a dated entry to `updates`. The project page's progress log shows every entry newest first (the newest is marked "Latest"), and the home page's "Right now" section shows the three newest. `image`, `alt`, `link`, and `linkText` are optional:

```json
"updates": [
  { "date": "2026-12-16", "text": "Redesigned the home page with a rotating craft carousel.", "image": "images/projects/portfolio-website/home.png", "alt": "The new home page" }
]
```

**Finish a project:** change `"status": "In progress"` to `"status": "Complete"`. It leaves the "Right now" section on the home page but stays in the portfolio. Each project marked "In progress" gets its own row in "Right now", showing its three newest updates (or its "What I did" list if it has no updates yet).

**Add a job or internship:** add an entry to the top of `experience.json`. `"current": true` marks a role you're in now; `type` (such as Internship) and `location` are optional:

```json
{ "role": "Software Engineering Intern", "org": "Company name", "type": "Internship", "location": "San Diego, CA", "when": "Dec. 2026 – Present", "current": true, "points": ["What you did", "Another thing you did"] }
```

**The hidden hello for recruiters:** people who open the browser console (right-click, Inspect, Console) see a short note about who I am and what roles I'm looking for, and people who use View Page Source see the same note at the top of every page. The console note is at the end of `theme.js` and the source note is at the top of `_includes/layouts/base.njk`. Update both when the job search changes, like when the Summer 2027 internship search is over.

**Feature a film:** every film rides the film strip unless it has `"featured": false`, which moves it to the "Other films" grid under the strip. When there are more featured films than fit on screen, the strip scrolls sideways and arrow buttons appear.

**Add a photo:** add an entry to `photos` in `photography.json` with its `width` and `height` in pixels, and list the filters it belongs to in `tags`, for example `["graduation", "color"]`. Its `caption` is the description that slides up when you hover over the photo. To add a new filter button, such as Event Photography, add it to `filters` and use its `slug` in the photos' tags. For faster pages, also save a copy 800 pixels wide next to it with `-800` added to the name (`beach-splash.jpg` gets `beach-splash-800.jpg`): the gallery shows that lighter copy, and clicking still opens the full photo. Without the copy, the full photo is used everywhere.

**The polaroid camera on the home page:** clicking the camera sticker beside the polaroid flashes and develops the next photo. It shows your headshot first, then every photo in `photography.json`, so a new photo joins automatically. The handwritten caption under it is the photo's first filter (such as "beach portraits"); to write your own, add an optional `polaroid` field:

```json
"polaroid": "your caption here"
```

**Stickers:** every sticker is drawn by the `stickerArt` macro in `_includes/macros.njk` (camera, sparkle, heart, clapper, code, star, reel, snapshot, seal). The sticker look (white die-cut edge, shadow, bobbing) is shared in `stickers.css`; `index.css` places the ones around the polaroid and `portfolio.css` places the ones around the Portfolio headings. Only the camera does something; the rest are decoration for now. The camera is hidden until the script loads, because it only works with JavaScript. The seal uses an `id` for its circular text, so use it once per page.

## Contact form messages

The contact form sends through **Netlify Forms**, so messages arrive without a server or any extra code. After someone sends one, the form is replaced by "Message sent!" (without JavaScript, they land on `thanks.html` instead). If it can't send, the form keeps what they typed and says so.

Netlify only picks up the form on the deployed site. To set it up once:

1. In the Netlify dashboard, open the site, go to **Forms**, and select **Enable form detection**.
2. Redeploy (push to `main`, or **Deploys > Trigger deploy**). A form named `contact` then shows up under **Forms**.
3. To get each message by email: **Forms > Submission notifications > Add notification > Email notification**, and enter the address to send them to.

Every message (name, email, comments) is listed under **Forms > contact**. A hidden `bot-field` catches spam bots: anything typed in it gets the message rejected. Don't add `skip_processing = true` back to `netlify.toml`; Netlify finds the form during that processing step.

## Rebuild checks

### Part 1: Shared layout

Every page uses the layout `_includes/layouts/base.njk`, which includes the shared header (`_includes/header.njk`) and footer (`_includes/footer.njk`).

To check it, change the text in `_includes/footer.njk` (for example, `&copy; 2026 DJZ Studios`) and run `npm run build`. The change appears on every page:

- [Home](https://djzstudios.netlify.app/)
- [Portfolio](https://djzstudios.netlify.app/portfolio.html)
- [Film & Photography](https://djzstudios.netlify.app/film.html)
- [About](https://djzstudios.netlify.app/about.html)
- [Contact](https://djzstudios.netlify.app/form-with-js.html)
- Every project page: [MIVO](https://djzstudios.netlify.app/project-mivo.html), [SuperBlast](https://djzstudios.netlify.app/project-superblast.html), [Tradity](https://djzstudios.netlify.app/project-tradity.html), [DJZ Studios Portfolio Website](https://djzstudios.netlify.app/project-portfolio-website.html)

### Part 2: Collection

The collection source is `_data/projects.json`. `portfolio.njk` loops through it to build the index (`portfolio.html`), and `project.njk` uses pagination to build one detail page per entry, named `project-<slug>.html`.

To check it, I added the **Tradity** entry by editing only `projects.json`, without changing any template. After running `npm run build`, Tradity appeared as a new card on the index, and its detail page was generated:

- Index: [portfolio.html](https://djzstudios.netlify.app/portfolio.html)
- New detail page: [project-tradity.html](https://djzstudios.netlify.app/project-tradity.html)

To repeat the check, add an object to `projects.json` with `slug`, `title`, `type`, `when`, `summary`, and `details` (a list of strings), plus `repo` (`"owner/name"`) if the project has code on GitHub, then rebuild.

## Portfolio Walkthrough

### 1. Visitor Task and Design Decisions

This site is for recruiters and hiring managers who only have a few minutes to look at my work and decide whether I have the skills and potential to join their team. One task a visitor comes to do is look through my projects to judge what I can do, and then check my actual code.

Starting at the [homepage](https://djzstudios.netlify.app/), the visitor clicks **View my projects** to open the [portfolio page](https://djzstudios.netlify.app/portfolio.html). There, they click **More information** on a project, such as Tradity, to open its [detail page](https://djzstudios.netlify.app/project-tradity.html), where they can read what I did on the project and follow a link to the code on GitHub.

The `<repo-panel>` component is on the project detail pages, but only for projects that have a GitHub repository (the `{% if project.repo %}` check in `project.njk`). MIVO doesn't have one because it's a Figma design, not code. The panel shows when the code was last updated and the latest commit message, with a link to the code. This helps a recruiter see that the project is real and still being worked on, and lets them go straight to the code to see how I use GitHub.

The header and footer are written once and shared by every page, so I can update them in one place instead of copying the same change into every file. These files define each part of the site:

- **Shared layout:** `_includes/layouts/base.njk` (the page skeleton), which pulls in `_includes/header.njk` and `_includes/footer.njk`.
- **Page content:** `index.njk`, `portfolio.njk`, `about.njk`, `film.njk`, and `form-with-js.njk`. All the project pages come from one template, `project.njk`, filled in with data from `_data/projects.json`.
- **Component:** `repo-panel.js` (what the component does) and `repo-panel.css` (how it looks).

When I run `npm run build`, Eleventy turns my templates into finished HTML files in the `_site/` folder and copies over my CSS, JavaScript, and images. It wraps every page in the shared layout, and it uses `project.njk` to loop through the projects in `projects.json` and make one page for each: `project-mivo.html`, `project-superblast.html`, `project-tradity.html`, and `project-portfolio-website.html`. This happens once, before any visitor arrives, so the visitor's browser only receives plain HTML. On a project page, that HTML has just a heading and a link to GitHub inside `<repo-panel>`.

In the browser, the component updates only its own panel with the latest information from GitHub, so the visitor never has to reload the whole page. When a project page opens:

1. The browser shows the HTML right away, including the "View the code on GitHub" link.
2. `repo-panel.js` loads and registers the `<repo-panel>` tag, so the browser starts running the component's code.
3. The component replaces the plain link with the full panel: a heading, the link, a **Check for updates** button, and a status line that says "Checking GitHub for updates...".
4. It asks the GitHub API for the newest commit. When the answer comes back, the panel shows "Last updated:" with the date, "Latest commit:" with the commit message, and "Checked at" with the current time.
5. When the visitor clicks **Check for updates**, the component asks GitHub again and refreshes only the panel. The "Checked at" time changes to show it checked again.

The **Hide commit message** button above the panel hides or shows the commit message, and the site remembers that choice the next time the visitor comes back.

### 2. Testing and Failure Recovery

I tested the component on the deployed [Tradity project page](https://djzstudios.netlify.app/project-tradity.html). To block the request, I opened DevTools, went to the **Network** tab, and changed **No throttling** to **Offline**. To turn JavaScript off, I used **Disable JavaScript** from the DevTools command menu (Ctrl+Shift+P).

**When the request succeeded:** The panel first said "Checking GitHub for updates..." and then showed "Last updated:" with the date of the newest commit, "Latest commit:" with its message, and "Checked at" with the time. This is handled by the `try` block in `loadCommit()` in `repo-panel.js`. It fetches the newest commit, checks that the response is OK, and writes the date and message into the panel.

**When I blocked the request:** After going offline, I clicked **Check for updates**. The status changed to "Couldn't reach GitHub. Check your connection and try again." The "Last updated" and "Latest commit" lines from before stayed on the screen, and the "View the code on GitHub" link still worked, so the page didn't break or go blank. This is handled by the `catch` block in `loadCommit()`, which only changes the status message, and the `finally` block, which turns the button back on so the visitor can try again.

**When I unblocked it and retried:** I changed the setting back to **No throttling** and clicked **Check for updates** again without reloading the page. The panel showed the latest commit again, and the "Checked at" time changed to the new time. The button's click listener (set up in `render()`) calls `loadCommit()` again, so only the panel updates.

**With JavaScript disabled:** The panel showed only the "Code on GitHub" heading and the "View the code on GitHub" link, so the visitor could still get to my code. The **Hide commit message** button didn't appear, so there was no button that does nothing. The navigation, every page, and the project descriptions all still worked, because Eleventy built them as plain HTML. The fallback is the heading and link written inside `<repo-panel>` in `project.njk`, and the toggle button starts with the `hidden` attribute, which only the JavaScript removes.

### 3C. Progressive Enhancement

Progressive enhancement and graceful degradation both aim for a site that still works when something is missing, but they start from opposite ends.

- **Progressive enhancement** starts with a basic version that works for everyone, then adds layers on top: HTML for the content, CSS for the layout, and JavaScript for interaction. If JavaScript is disabled or fails, the content and layout still work, because they never depended on it.
- **Graceful degradation** starts with the full-featured version built for modern browsers, then adds fallbacks so that it still works, in a reduced way, in older browsers or when a feature fails.

My site uses progressive enhancement. With JavaScript disabled, the visitor can still read every page and use the navigation; only the interactive features stop working.

On my project pages, `<repo-panel>` starts as plain HTML written in `project.njk`: a "Code on GitHub" heading and a "View the code on GitHub" link. With JavaScript off, the visitor sees that heading and link, so they can still read about the project and get to my code; only the interactive parts are missing (see the last test in Question 2). With JavaScript on, `repo-panel.js` adds live information from GitHub on top: the date the code was last updated, the latest commit message, and a **Check for updates** button. The **Hide commit message** button also starts with the `hidden` attribute and only appears when JavaScript runs, so a visitor without JavaScript never sees a button that does nothing.

### 4A. The API Is Frequently Unavailable

I would keep the page useful by making sure the visitor always sees the project's content, even when GitHub can't be reached.

**Design decision:** Right now, if GitHub is down when a visitor opens a project page, the panel only shows the link and "Couldn't reach GitHub," with no date or commit. I would have the component remember the last commit it successfully loaded and show that instead, with a clear label such as "Showing saved info from December 1 at 3:05 PM. Couldn't reach GitHub, so this may be out of date." When the live request works, the status still says "Checked at" with the time, so the visitor can always tell whether the information is live or saved. I chose to save it in the browser instead of having Eleventy fetch the commit at build time, because build-time data would only be as new as my last deploy, and a GitHub outage during the build could break it.

**Technical approach:** Only `repo-panel.js` would change much. Nothing changes in `project.njk` or `projects.json`, so adding a new project works the same as before.

- In the `try` block of `loadCommit()`, after showing the commit, the component would save the date, the commit message, and the time it checked to `localStorage` (with `JSON.stringify()`). It would use a different key for each repository, such as `"repo-panel-" + this._repo`, so the Tradity and SuperBlast pages don't overwrite each other.
- In the `catch` block, instead of only showing an error, it would read the saved data (with `JSON.parse()`). If saved data exists, it shows it with the "saved info" label. If nothing is saved, for example on a visitor's first visit, it shows the same error message as now, and the "View the code on GitHub" link still works.
- Both the saving and the loading would be wrapped in `try`/`catch`, the same way my `saveMode()` and `loadMode()` functions already handle `localStorage`, so the panel still works if the browser blocks storage.
- In `repo-panel.css`, saved info could get a lighter or italic style so it looks different from live info.

**Tradeoff:** Saved information can be out of date. If the label isn't clear, a recruiter could think an old commit is the newest one, which is why the label always includes the time it was saved. It also only helps visitors who have opened the page before; a first-time visitor during an outage still sees only the link.

**How I would test it:**

1. Open `project-tradity.html` while online. The live commit appears with "Checked at," and in DevTools, under **Application**, then **Local Storage**, the saved entry appears.
2. In the **Network** tab, block the GitHub request (right-click it, then **Block request URL**) and reload. The panel should show the saved commit with the "saved info" label.
3. Clear the site's storage in the **Application** tab and reload, with the request still blocked. The panel should show the error message and the link, without breaking.
4. Unblock the request and click **Check for updates**. The live commit and "Checked at" should come back, and the saved-info label should go away.
5. Repeat on `project-superblast.html` to check that each project shows its own saved commit.

### 5. Evaluate an AI Code Review

I gave an AI assistant the `loadCommit()` method from `repo-panel.js` with the assignment's maintainability prompt. Its full response:

![AI review, part 1: what makes loadCommit easy to maintain, and the suggestion to move the response checking into a parseLatestCommit helper](readme-images/ai-review-1.png)

![AI review, part 2: the benefit, the tradeoff, and how to check that the behavior still works](readme-images/ai-review-2.png)

![AI review, part 3: a side note about the numbered comments, and the extra context it asked for](readme-images/ai-review-3.png)

**What the AI recommended:** It said the `try`/`catch`/`finally` structure already makes `loadCommit()` easy to maintain, because `finally` re-enables the button on every path. Its one improvement was to move the response checking (picking the first commit, checking that the message and date are strings, and taking the first line) into a separate `parseLatestCommit()` function that doesn't touch the page, so `loadCommit()` would only fetch and update the panel. It also pointed out that my numbered comments read like assignment instructions.

**What my code supports:**

- The `finally` block in `loadCommit()` runs on every path. In Question 2, the button came back after both a successful check and a blocked request.
- `loadCommit()` does mix three jobs: the `fetch()`, the checks on the response, and the lines that write `textContent` into `this._updatedEl`, `this._messageEl`, and `this._statusEl`.

**What my code contradicts:**

- The main benefit was that the helper could be tested "without a browser page." That isn't true for my file as it is. `repo-panel.js` runs `class RepoPanel extends HTMLElement`, `customElements.define()`, and `document.querySelector()` as soon as it loads, and those only exist in a browser. My `package.json` also has no test tool, only the `build` and `start` scripts. To get that benefit, the helper would need its own file.
- It suggested testing a 404 by pointing `_repo` at a repository that doesn't exist. Changing the `repo` attribute wouldn't do that, because `observedAttributes` only lists `"compact"` and `render()` reads `repo` only once. I would set `_repo` from the Console instead.
- It asked where `_repo` and the elements are set. There's no constructor: `render()` creates them, and `loadCommit()` runs from `connectedCallback()` and from the button's click listener.

**My decision: revise.** I adopted the side note right away: I replaced the numbered assignment comments in `repo-panel.js` with comments that explain why the code does something, such as why the `response.ok` check is needed. For the main suggestion, I agree with the AI's own tradeoff. `loadCommit()` is about 40 lines, so splitting it now would mostly add a second function to jump between. I would make the change when the component grows, for example when adding the saved-info feature from Question 4A, which would add saving and loading to `loadCommit()`. At that point, I would put `parseLatestCommit()` in its own small file so it can actually be tested outside the browser.

**What I would test before making the change:**

1. Before changing anything, write down what the Tradity page's panel shows: the "Last updated" date, the "Latest commit" text, and the status.
2. After the change, check that exactly the same text appears.
3. Repeat the Question 2 tests: success, blocked with **Offline**, and retry after unblocking. Setting the Network tab to **Slow 3G** makes it easy to see that the button is disabled while loading and comes back afterward.
4. Test the HTTP-error path: in the Console, run `document.querySelector("repo-panel")._repo = "denisejwu/does-not-exist"` and click **Check for updates**. The Console should show `GitHub API error: 404`, and the panel should show the friendly error message.
5. If `parseLatestCommit()` gets its own file, test it with fake data: a normal commit, a multi-line message (only the first line should come back), an empty array, and a commit missing `author.date` (the last two should throw the same error as now).

## Extra credit

**Project Search, a single-page app:** https://djzstudios.netlify.app/explore.html

A visitor searches my projects by keyword, opens one project's details, and can share either view by URL, such as [explore.html?keyword=ux](https://djzstudios.netlify.app/explore.html?keyword=ux) or [explore.html?project=tradity](https://djzstudios.netlify.app/explore.html?project=tradity). All the code is in `explore.js`, and the page is `explore.njk`.

- **Submit handler:** `searchForm.addEventListener("submit", ...)`. It calls `event.preventDefault()`, reads and trims the keyword, requires at least 2 letters, and then calls `goTo()` to put the keyword in the URL and run the search.
- **Method, headers, and body:** `searchKeyword()` calls `fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ inputs: { keyword } }) })`, where `ENDPOINT` is `https://api.oq-134b.site/validate-inputs`. It checks `response.ok` and that `data.inputs.keyword` is a string. If anything fails, the status says "Error fetching data. Please try again later." and the Search button is turned back on in `finally`, so the visitor can retry.
- **Updating the result:** after the server answers, `searchKeyword()` downloads `projects.json`, keeps the projects that contain the keyword **the server returned** (`data.inputs.keyword`), and builds one card per match, or shows "No results found" when nothing matches. `showProject()` fills in the detail view. `showViewForUrl()` reads the URL with `URLSearchParams`, so a shared link or a refresh opens the same view. It also runs on `popstate`, so Back and Forward restore the previous view and the keyword in the search box.
- **Without `preventDefault()`:** the browser would submit the form the normal way and load `explore.html?keyword=...` as a new page. The whole page would reload, the `fetch()` already in progress would be cancelled, and the results would only appear because the reloaded page runs the search again from the URL. That means a full reload and a second request instead of updating one part of the page, so it would no longer be a single-page app.
