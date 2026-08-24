function toggleMode() {

    const html = document.documentElement;

    html.classList.toggle("light");

    // Verifica qual tema está ativo
    if (html.classList.contains("light")) {

        localStorage.setItem("theme", "light");

    } else {

        localStorage.setItem("theme", "dark");

    }

}


// Verifica o tema salvo quando a página abre

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    document.documentElement.classList.add("light");

}