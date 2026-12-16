const pages = {
    bingo: "bingo.html",
    kviz: "kviz.html",
    whiteboard: "whiteboard/whiteboard.html",
    visionboard: "visionboard/visionboard.html",
    kanban: "kanban/kanban.html",
    akvarijum: "akvarijum/akvarijum.html"
};

const params = new URLSearchParams(window.location.search);
const page = params.get("page");

const frame = document.getElementById("contentFrame");
const welcomeText = document.getElementById("welcomeText");

if (page && Object.hasOwn(pages, page)) {
    frame.src = pages[page];
    frame.style.display = "block";
    welcomeText.style.display = "none";
}
