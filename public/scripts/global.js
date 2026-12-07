// Disable dragging on all button-like elements

const _buttons = document.querySelectorAll(":is(button, .button)");

for (let btn of _buttons) {
    btn.setAttribute("draggable", false);
}


// Manage page theme

function setPageTheme(themeName) {
    let new_link = document.createElement("link");
    new_link.href = `style/themes/${themeName}.css`;
    new_link.type = "text/css";
    new_link.rel = "stylesheet";

    document.head.appendChild(new_link);

    localStorage.setItem("theme", themeName);
}

// Load selected user theme
setPageTheme(localStorage.getItem("theme") ?? "default");
