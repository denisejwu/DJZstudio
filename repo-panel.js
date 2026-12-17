class RepoPanel extends HTMLElement {
    static get observedAttributes(){
        return ["compact"];
    }

    attributeChangedCallback(name, oldValue, newValue){
        if(oldValue === newValue){
            return;
        }
        if(!this._messageEl){
            return;
        }
        this._messageEl.hidden = this.hasAttribute("compact");
    }


    connectedCallback(){
        this.render();
        this.loadCommit();
    }

    render(){
        this._repo = this.getAttribute("repo");   // e.g. "denisejwu/COGS123-trinketTrading"
        this.replaceChildren();                     // removes the no-JavaScript fallback

        // Header: GitHub mark, title, and the repository's name
        const head = document.createElement("div");
        head.className = "repo-panel__head";
        const icon = document.createElement("span");
        icon.className = "repo-panel__icon";
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = '<svg viewBox="0 0 16 16" width="22" height="22" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
        const titles = document.createElement("div");
        titles.className = "repo-panel__titles";
        const heading = document.createElement("h2");
        heading.textContent = "Code on GitHub";
        const repoName = document.createElement("p");
        repoName.className = "repo-panel__repo";
        repoName.textContent = this._repo;
        titles.append(heading, repoName);
        head.append(icon, titles);
        this.appendChild(head);

        // Facts: a label and a value for each, filled in by loadCommit()
        const facts = document.createElement("dl");
        facts.className = "repo-panel__facts";
        this._updatedEl = this.addFact(facts, "Last updated");
        this._messageEl = this.addFact(facts, "Latest commit");
        this.appendChild(facts);

        // Actions: open the repository, or ask GitHub again
        const actions = document.createElement("div");
        actions.className = "repo-panel__actions";
        const link = document.createElement("a");
        link.className = "repo-panel__link";
        link.href = `https://github.com/${this._repo}`;
        link.target = "_blank";
        link.rel = "noopener";
        const arrow = document.createElement("span");
        arrow.className = "arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "→";
        link.append("View the code on GitHub ", arrow);

        this._button = document.createElement("button");
        this._button.type = "button";
        this._button.textContent = "Check for updates";

        // role="status" makes screen readers announce loading, success, and error messages
        this._statusEl = document.createElement("p");
        this._statusEl.className = "repo-panel__status";
        this._statusEl.setAttribute("role", "status");

        actions.append(link, this._button, this._statusEl);
        this.appendChild(actions);
        this._button.addEventListener("click", () => this.loadCommit());

        // Start in the right state if the page already set compact before this ran
        this._messageEl.hidden = this.hasAttribute("compact");
    }

    // Adds one label/value row to the list and returns the row, so its value can be filled in later
    addFact(list, label){
        const row = document.createElement("div");
        const term = document.createElement("dt");
        term.textContent = label;
        const value = document.createElement("dd");
        value.textContent = "—";   // until GitHub answers
        row.append(term, value);
        list.appendChild(row);
        return row;
    }

    async loadCommit(){
        this._statusEl.textContent = "Checking GitHub for updates...";
        this._button.disabled = true;

        try{
            const response = await fetch(`https://api.github.com/repos/${this._repo}/commits?per_page=1`);

            // fetch() only rejects on network errors, so HTTP errors like 404 or 403 are checked here
            if (!response.ok) {
                throw new Error(`GitHub API error: ${response.status}`);
            }

            const data = await response.json();
            const latest = data[0];   // GitHub lists commits newest first

            // Check the fields we use before changing the page
            if (typeof latest?.commit?.message !== "string" || typeof latest?.commit?.author?.date !== "string") {
                throw new Error("Expected a commit message and date in the response.");
            }

            const date = new Date(latest.commit.author.date);
            this._updatedEl.querySelector("dd").textContent = date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

            // Show only the first line, since commit messages can have a longer body
            const firstLine = latest.commit.message.split("\n")[0];
            this._messageEl.querySelector("dd").textContent = firstLine;

            // The time makes each update different, so screen readers announce it again
            this._statusEl.textContent = "Checked at " + new Date().toLocaleTimeString();
        }catch(error){
            console.error(error);
            this._statusEl.textContent = "Couldn't reach GitHub. Check your connection and try again.";
        }finally{
            // Runs on every path, so the button never stays disabled
            this._button.disabled = false;
        }
    }
}

customElements.define("repo-panel", RepoPanel);

const toggle = document.querySelector("#details-toggle");
const panel = document.querySelector("repo-panel");
const modeKey = "repo-panel-mode";

// localStorage can throw (for example, when storage is blocked), so both helpers catch errors
function loadMode(){
  try{
    return localStorage.getItem(modeKey);
  }catch (error){
    return null;
  }
}

function saveMode(mode){
    try{
        localStorage.setItem(modeKey, mode);
    }catch{
        console.warn("The mode preference could not be saved.");
    }
}


function applyMode(mode){
  if(mode === "compact"){
    panel.setAttribute("compact", "");
    toggle.textContent = "Show commit message";
  }else{
    panel.removeAttribute("compact");
    toggle.textContent = "Hide commit message";
  }
}

if (toggle && panel) {
    let currentMode = "expanded";
      if(loadMode() === "compact"){
        currentMode = "compact";
    }
    applyMode(currentMode);
    panel.querySelector(".repo-panel__head").appendChild(toggle);   // sits in the panel's top corner
    toggle.hidden = false;   // the button only works with JavaScript, so it starts hidden in the HTML

    toggle.addEventListener("click", function(){
        currentMode = (currentMode === "expanded") ? "compact" : "expanded";
        applyMode(currentMode);
        saveMode(currentMode);
    });
}

