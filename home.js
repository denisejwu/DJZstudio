// Home page: the three craft cards (Film, Tech, Photography).
// Without JavaScript they are plain links that jump to each section below, and every section shows.
// With it, they become tabs: the chosen card moves to the middle of the row and only its section shows.
// The row turns on its own every few seconds until the visitor picks a card.

const stack = document.querySelector(".crafts__stack");
const pauseButton = document.querySelector(".crafts__pause");

const ROTATE_EVERY = 3800;   // milliseconds between turns

function setUpCrafts(){
    if(!stack){
        return;
    }
    const cards = Array.from(stack.querySelectorAll(".craft"));
    const panels = cards.map(card => document.querySelector(card.getAttribute("href")));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let active = Math.max(0, cards.findIndex(card => card.dataset.pos === "front"));
    let timer = null;
    let paused = false;    // the pause button
    let holding = false;   // pointer or keyboard focus is on the cards

    // Tab roles, so screen readers announce "tab, 2 of 3, selected"
    stack.setAttribute("role", "tablist");
    stack.setAttribute("aria-labelledby", "crafts-label");
    cards.forEach((card, i) => {
        card.setAttribute("role", "tab");
        card.setAttribute("aria-controls", panels[i].id);
        panels[i].setAttribute("role", "tabpanel");
        panels[i].setAttribute("aria-labelledby", card.id);
    });

    // Move card number `index` to the middle and show its panel
    function show(index, moveFocus){
        active = (index + cards.length) % cards.length;
        cards.forEach((card, i) => {
            // 0 = this card is the chosen one, 1 = the next one, 2 = the one before
            const offset = (i - active + cards.length) % cards.length;
            const oldPos = card.dataset.pos;
            if(offset === 0){
                card.dataset.pos = "front";
            }else if(offset === 1){
                card.dataset.pos = "right";
            }else{
                card.dataset.pos = "left";
            }
            // A card jumping from one end of the row to the other fades out while it moves (see index.css)
            if((oldPos === "left" && card.dataset.pos === "right") || (oldPos === "right" && card.dataset.pos === "left")){
                card.dataset.wrap = "";
                setTimeout(() => { delete card.dataset.wrap; }, 700);
            }
            const selected = offset === 0;
            card.setAttribute("aria-selected", String(selected));
            card.tabIndex = selected ? 0 : -1;   // only the chosen tab is in the Tab order
            panels[i].hidden = !selected;
        });
        if(moveFocus){
            cards[active].focus();
        }
    }

    // ----- Turning on its own -----
    function turn(){
        // Only while the visitor is looking at the top of the page, so a panel never swaps under someone reading it
        if(paused || holding || document.hidden || window.scrollY > 120){
            return;
        }
        show(active + 1, false);
    }
    function stopForGood(){
        clearInterval(timer);
        timer = null;
        pauseButton.hidden = true;
    }

    // ----- The visitor takes over -----
    cards.forEach((card, i) => {
        card.addEventListener("click", function(event){
            event.preventDefault();   // stay here instead of jumping to the section
            stopForGood();
            show(i, false);
        });
        // Arrow keys move between tabs (the standard keyboard pattern for tabs)
        card.addEventListener("keydown", function(event){
            let next = null;
            if(event.key === "ArrowRight"){
                next = active + 1;
            }else if(event.key === "ArrowLeft"){
                next = active - 1;
            }else if(event.key === "Home"){
                next = 0;
            }else if(event.key === "End"){
                next = cards.length - 1;
            }
            if(next !== null){
                event.preventDefault();
                stopForGood();
                show(next, true);
            }
        });
    });

    // Hovering or focusing the cards holds the row still
    stack.addEventListener("pointerenter", () => { holding = true; });
    stack.addEventListener("pointerleave", () => { holding = false; });
    stack.addEventListener("focusin", () => { holding = true; });
    stack.addEventListener("focusout", () => { holding = false; });

    pauseButton.addEventListener("click", function(){
        paused = !paused;
        pauseButton.textContent = paused ? "Resume rotation" : "Pause rotation";
    });

    show(active, false);

    // No turning at all for anyone who asked their device for less motion
    if(!reduceMotion.matches){
        timer = setInterval(turn, ROTATE_EVERY);
        pauseButton.hidden = false;
    }
}

setUpCrafts();
