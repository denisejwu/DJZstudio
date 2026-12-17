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
