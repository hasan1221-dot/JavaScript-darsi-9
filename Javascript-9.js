let themeNames = {
    dark: 'Qorong\'u',
    light: 'Yorug\'',
    green: 'Yashil'
};

let currentTheme = 'dark';
let isChanging = false;
setTheme('dark');

function setTheme(themeName) {
    document.body.classList.remove('dark', 'light', 'green');
    document.body.classList.add(themeName);
    document.querySelector('.theme-name').textContent = themeNames[themeName];
    
    currentTheme = themeName;
}

function changeToDark() {
    if (!isChanging) {
        isChanging = true;
        setTheme('dark');
        setTimeout(() => {
            isChanging = false;
        }, 1000);
    }
}

function changeToLight() {
    if (!isChanging) {
        isChanging = true;
        setTheme('light');
        setTimeout(() => {
            isChanging = false;
        }, 1000);
    }
}

function changeToGreen() {
    if (!isChanging) {
        isChanging = true;
        setTheme('green');
        setTimeout(() => {
            isChanging = false;
        }, 1000);
    }
}