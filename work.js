// Shared by the Home and Portfolio pages:
//   1. click a photo to see it large,
//   2. filter the gallery by series (Portfolio only),
//   3. drag the film strip sideways with a mouse,
//   4. arrow buttons for the film strip when it has more frames than fit.
// Everything here is an extra: without JavaScript, photo links open the image file,
// every photo shows, and the strip scrolls like any other scrolling box.

// ---------- 1. Enlarged photo ----------
const lightbox = document.createElement("dialog");
lightbox.className = "lightbox";
lightbox.setAttribute("aria-label", "Enlarged photo");
const lightboxFigure = document.createElement("figure");
const lightboxImage = document.createElement("img");
const lightboxCaption = document.createElement("figcaption");
const lightboxClose = document.createElement("button");
lightboxClose.type = "button";
lightboxClose.className = "lightbox__close";
lightboxClose.textContent = "Close";
lightboxFigure.append(lightboxImage, lightboxCaption);
lightbox.append(lightboxFigure, lightboxClose);
document.body.append(lightbox);

function openPhoto(link){
    const figure = link.closest("figure");
    const thumbnail = link.querySelector("img");
    // Gallery photos have a series label and a description; project-page photos may have just a caption
    const tags = figure.querySelector(".plate__tags");
    const caption = figure.querySelector(".plate__caption") || figure.querySelector("figcaption");
    let text = caption ? caption.textContent.trim() : "";
    if(tags){
        text = `${tags.textContent} — ${text}`;
    }
    lightboxImage.src = link.href;
    lightboxImage.alt = thumbnail.alt;
    lightboxCaption.textContent = text;
    lightbox.showModal();   // Escape closes it, and focus goes back to the photo afterwards
}

// One listener for every photo on the page (event delegation)
document.addEventListener("click", function(event){
    const link = event.target.closest(".plate__link");
    if(link){
        event.preventDefault();
        openPhoto(link);
    }
});
lightboxClose.addEventListener("click", () => lightbox.close());
// A click on the dark area around the photo also closes it
lightbox.addEventListener("click", function(event){
    if(event.target === lightbox){
        lightbox.close();
    }
});

// ---------- Case study screens (project pages) ----------
// Three screenshots fanned out like the Home craft cards. A click on a side screen swaps it with
// the one in front; a click on the front one opens it large (the photo viewer above).
// Without JavaScript, every screen is just a link to its picture.
document.querySelectorAll(".screens").forEach(function(stage){
    const hint = stage.parentElement.querySelector(".screens__hint");
    if(hint){
        hint.hidden = false;
    }
    stage.addEventListener("click", function(event){
        const item = event.target.closest(".screens__item");
        if(!item || item.dataset.pos === "front"){
            return;   // the front screen opens large
        }
        event.preventDefault();
        event.stopPropagation();   // keeps the photo viewer from opening
        const front = stage.querySelector('.screens__item[data-pos="front"]');
        front.dataset.pos = item.dataset.pos;
        item.dataset.pos = "front";
    });
});

// ---------- 2. Gallery filters ----------
// Each photo lists its tags in data-tags (for example "beach color"), so one photo can match several filters.
const filterBar = document.querySelector(".filters");
if(filterBar){
    const filterButtons = filterBar.querySelectorAll("button");
    const plates = document.querySelectorAll("#photography .plate");
    const filterNote = document.querySelector(".filter-note");

    filterButtons.forEach(function(button){
        button.addEventListener("click", function(){
            const filter = button.dataset.filter;   // "all" or a tag like "graduation"
            filterButtons.forEach(other => other.setAttribute("aria-pressed", String(other === button)));

            let shown = 0;
            plates.forEach(function(plate){
                const tags = plate.dataset.tags.split(" ");
                const matches = filter === "all" || tags.includes(filter);
                plate.hidden = !matches;
                if(matches){
                    shown++;
                }
            });
            const count = `${shown} photo${shown === 1 ? "" : "s"}`;
            filterNote.textContent = button.dataset.summary ? `${count} · ${button.dataset.summary}` : `Showing all ${count}`;
        });
    });
    filterBar.hidden = false;   // the buttons only work with JavaScript, so they start hidden
}

// ---------- 3. Drag the film strip ----------
document.querySelectorAll(".strip__track").forEach(function(track){
    let startX = 0;
    let startScroll = 0;
    let pressed = false;
    let dragged = false;

    track.addEventListener("pointerdown", function(event){
        if(event.pointerType !== "mouse" || event.button !== 0){
            return;   // touch screens already scroll the strip with a swipe
        }
        pressed = true;
        dragged = false;
        startX = event.clientX;
        startScroll = track.scrollLeft;
    });
    track.addEventListener("pointermove", function(event){
        if(!pressed){
            return;
        }
        const distance = event.clientX - startX;
        if(Math.abs(distance) > 5){
            dragged = true;
            track.classList.add("is-dragging");
        }
        if(dragged){
            track.scrollLeft = startScroll - distance;
        }
    });
    function release(){
        pressed = false;
        track.classList.remove("is-dragging");
    }
    track.addEventListener("pointerup", release);
    track.addEventListener("pointerleave", release);
    // A drag shouldn't also count as a click that opens the film
    track.addEventListener("click", function(event){
        if(dragged){
            event.preventDefault();
            dragged = false;
        }
    }, true);
    // Stop the browser's own "drag this link/image" behavior from hijacking the drag
    track.addEventListener("dragstart", event => event.preventDefault());
});

// ---------- 4. Film strip arrows ----------
// The arrows only appear when there are more frames than fit, so adding films to films.json
// is all it takes for the strip to start scrolling sideways.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.querySelectorAll(".strip-controls").forEach(function(controls){
    const track = document.getElementById(controls.dataset.for);
    if(!track){
        return;
    }
    const strip = track.closest(".strip");
    const back = controls.querySelector('[data-step="-1"]');
    const forward = controls.querySelector('[data-step="1"]');

    function update(){
        const scrollable = track.scrollWidth > track.clientWidth + 1;
        controls.hidden = !scrollable;
        strip.classList.toggle("is-scrollable", scrollable);
        back.disabled = track.scrollLeft <= 0;
        forward.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    }
    function scrollOneFrame(direction){
        const frame = track.querySelector(".frame");
        const distance = frame ? frame.offsetWidth + 16 : track.clientWidth * 0.8;   // 16px = the gap between frames
        track.scrollBy({ left: direction * distance, behavior: reduceMotion.matches ? "auto" : "smooth" });
    }

    back.addEventListener("click", () => scrollOneFrame(-1));
    forward.addEventListener("click", () => scrollOneFrame(1));
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
});
