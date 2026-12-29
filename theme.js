const themeButton = document.getElementById("theme-toggle");
// The button shows a moon or sun icon; this hidden label is what screen readers announce.
const themeLabel = document.getElementById("theme-label");
function loadTheme(){
    try{
        return localStorage.getItem("theme");
    }catch (error){
        return null;
    }
}

function saveTheme(theme){
    try{
        localStorage.setItem("theme", theme);
    }catch{
        console.warn("The theme preference could not be saved.");
    }
}

function applyTheme(theme){
    document.documentElement.dataset.theme = theme;
    if(theme === "dark"){
        themeLabel.textContent = "Switch to light theme";
    }else{
        themeLabel.textContent = "Switch to dark theme";
    }
    themeButton.title = themeLabel.textContent;
}

let currentTheme = "light";
if(loadTheme() === "dark"){
    currentTheme = "dark";
}
applyTheme(currentTheme);
themeButton.hidden = false;

themeButton.addEventListener("click", function(){
    if(currentTheme === "dark"){
        currentTheme = "light";
    }else{
        currentTheme = "dark";
    }
    applyTheme(currentTheme);
    saveTheme(currentTheme);
});

// A hello for anyone who opens the browser console, like developers and recruiters who peek.
// Update it when the job search changes (the same note is at the top of layouts/base.njk).
console.log(
    "%cHi! You found the console. \u{1F44B}",
    "font: bold 18px Palatino, 'Palatino Linotype', serif; color: #F8F4E3; background: #1F4C4C;" +
    " padding: 6px 12px; border-radius: 4px; border-left: 6px solid #E1C89A;"
);
console.log(
    "%cI'm Denise Wu Mendez, a UX/product designer and front-end developer studying Computer Science" +
    " at UC San Diego, graduating June 2027. I'm looking for Summer 2027 internships and full-time roles." +
    " If you like how this site is built, let's talk!\n\n" +
    "Email: dwumendez@ucsd.edu\n" +
    "LinkedIn: https://www.linkedin.com/in/denise-wu-mendez/\n" +
    "This site's code: https://github.com/denisejwu/DJZstudio",
    "font: 14px Palatino, 'Palatino Linotype', serif; line-height: 1.6;"
);
