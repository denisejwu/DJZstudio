// Home page: the three craft cards (Film, Tech, Photography).
// Without JavaScript they are plain links that jump to each section below, and every section shows.
// With it, they become tabs: the chosen card moves to the middle of the row and only its section shows.
// Clicking the card already in the middle takes you down to its section.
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
    const work = document.querySelector("#work");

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
            event.preventDefault();   // the page jumps only when asked to, below
            stopForGood();
            if(i === active){
                // Already in the middle: go down to its work (the page's smooth scrolling and header room apply)
                (work || panels[i]).scrollIntoView();
                return;
            }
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

    // ----- 3D tilt -----
    // The chosen card leans toward the pointer, and the glare follows it (mouse and trackpad only).
    // The card's spot is measured from the row, which never tilts, so the math stays steady.
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    cards.forEach(card => {
        card.addEventListener("pointermove", function(event){
            if(card.dataset.pos !== "front" || reduceMotion.matches || !finePointer.matches){
                return;
            }
            const row = stack.getBoundingClientRect();
            const x = (event.clientX - row.left - row.width / 3) / (row.width / 3);   // 0 at the card's left edge, 1 at its right
            const y = (event.clientY - row.top) / card.offsetHeight;                  // 0 at the top, 1 at the bottom
            card.classList.add("is-tilting");
            card.style.setProperty("--ry", `${((x - 0.5) * 18).toFixed(2)}deg`);
            card.style.setProperty("--rx", `${((0.5 - y) * 14).toFixed(2)}deg`);
            card.style.setProperty("--mx", `${Math.round(x * 100)}%`);
            card.style.setProperty("--my", `${Math.round(y * 100)}%`);
        });
        card.addEventListener("pointerleave", function(){
            card.classList.remove("is-tilting");
            for(const name of ["--rx", "--ry", "--mx", "--my"]){
                card.style.removeProperty(name);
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

// ---------- The camera sticker ----------
// Clicking the camera "takes a photo": a quick flash over the polaroid, then it develops the next
// picture. The pictures are the headshot followed by every photo in _data/photography.json
// (index.njk writes them into #snap-photos), so new gallery photos join the rotation on their own.
function setUpCamera(){
    const camera = document.querySelector(".sticker--camera");
    const photo = document.querySelector("#snap-photo");
    const caption = document.querySelector(".polaroid figcaption");
    const flash = document.querySelector(".polaroid__flash");
    const status = document.querySelector("#snap-status");
    const list = document.querySelector("#snap-photos");
    if(!camera || !photo || !list){
        return;
    }

    let photos = [];
    try{
        photos = JSON.parse(list.textContent);
    }catch(error){
        return;   // no list, no camera
    }
    if(photos.length < 2){
        return;
    }

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let index = 0;
    let loading = false;

    camera.addEventListener("click", async function(){
        if(loading){
            return;
        }
        loading = true;
        index = (index + 1) % photos.length;
        const next = photos[index];

        try{
            // Load the picture before the flash, so the polaroid never shows an empty frame.
            // Wait at most a second: on a slow connection the camera still answers the click.
            const preload = new Image();
            preload.src = next.src;
            await Promise.race([
                preload.decode().catch(() => {}),   // if it can't decode early, the browser still loads it below
                wait(1000)
            ]);

            if(!calm.matches){
                replay(camera, "is-snapping");
                replay(flash, "is-flashing");
                await wait(110);   // swap at the brightest moment
            }
            photo.src = next.src;
            photo.alt = next.alt;
            caption.textContent = next.caption;
            if(!calm.matches){
                replay(photo, "is-developing");
            }
            status.textContent = `Photo ${index + 1} of ${photos.length}: ${next.alt}`;
        }finally{
            loading = false;   // never leave the camera stuck, even if something above fails
        }
    });

    camera.hidden = false;   // the camera only works with JavaScript, so it starts hidden
}

function wait(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Restarts a CSS animation by removing its class and adding it back
function replay(element, className){
    if(!element){
        return;
    }
    element.classList.remove(className);
    void element.offsetWidth;   // makes the browser notice the class was removed
    element.classList.add(className);
}

setUpCamera();
