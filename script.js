let body = document.querySelector("body");
let themeMode = document.querySelector("#theme-mode");
let gameName = document.querySelector("#gamename");

let currTheme = "light";
themeMode.addEventListener("click", () => {
    if(currTheme === "light") {
        body.style.backgroundImage = 'url("ysgb_dark.png")';
        gameName.style.color = "#FFFFFF";
        gameName.style.textShadow = "0 2px 12px rgba(0, 0, 0, 0.9)";
        currTheme = "dark";
    } else {
        body.style.backgroundImage = 'url("ysgb_light.png")';
        gameName.style.color = "#090D16";
        gameName.style.textShadow = "0 2px 10px rgba(255, 255, 255, 0.85)";
        currTheme = "light";
    }
});