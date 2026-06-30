let currentProject = null;
let currentImageIndex = 0;

const folder = document.getElementById("grafikFolder");
const content = document.getElementById("grafikContent");
const back = document.getElementById("backButton");
const overlayBox = document.getElementById("overlayBox");

folder.addEventListener("click", function (e) {
    e.preventDefault();

    // Content anzeigen
    content.classList.add("active");

    // Folder aktiv state
    folder.classList.add("active");

    // Overlay Box reinfahren
    overlayBox.classList.add("active");
});

back.addEventListener("click", function (e) {
    e.preventDefault();

    // Content verstecken
    content.classList.remove("active");

    // Folder reset
    folder.classList.remove("active");

    // Overlay Box rausfahren
    overlayBox.classList.remove("active");
});



const preview = document.getElementById("previewImage");
const projectHeroVideo = document.getElementById("projectHeroVideo");
const previewContainer = document.querySelector(".work-show");

document.querySelectorAll(".work-item").forEach(item => {

    item.addEventListener("mouseenter", () => {
        preview.src = item.dataset.image;
        previewContainer.style.opacity = "1";
    });

    item.addEventListener("mouseleave", () => {
        previewContainer.style.opacity = "0";
    });

});



const projects = {
    blindsingers: {
        title: "BLINDSINGERS",
        images: [
        "assets/silverrain2.jpeg",
        "assets/silverrain.png",
        "assets/spendeflyer_pflanze.png",
        "assets/dankeskarte.png",
        "assets/logo-blindsingers.jpeg"
    ],
        description: "Arbeiten welche im Verlauf der Jahre für den Schweizerchor Blindsingers entstanden: Spende- und Konzertflyer, Logo, Dankeskarten Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet."
    },

    brainpattern: {
    title: "Brain Pattern - Visual programming & physical computing",
    images:[
    "assets/installation.jpg",
    "assets/klopfen.jpg",
    "assets/baptiste.jpg"
    ],
    description: "Beschreibung des Projekts."
    },

    richi: {
        title: "Richi – Das Kartenspiel",
        images: [
        "assets/richi.jpg",
        "assets/richi2.jpg",
        "assets/richi3.jpg",
        "assets/richi4.jpg"
    ],
        description: "Projektbeschreibung..."
    }
};






const projectOverlay = document.getElementById("projectOverlay");

const projectTitle = document.getElementById("projectTitle");
const projectDescription = document.getElementById("projectDescription");
const projectHeroImage = document.getElementById("projectHeroImage");

document.querySelectorAll(".work-item").forEach(item => {

    item.addEventListener("click", (e) => {
        e.preventDefault();

        const projectId = item.dataset.project;
        const project = projects[projectId];

        projectTitle.textContent = project.title;
        projectDescription.textContent = project.description;
currentProject = project;
currentImageIndex = 0;

projectHeroImage.src = currentProject.images[currentImageIndex];
projectHeroImage.alt = project.title;


        projectOverlay.classList.add("active");
    });

});


const projectBack = document.getElementById("projectBack");

projectBack.addEventListener("click", (e) => {
    e.preventDefault();

    projectOverlay.classList.remove("active");
});


projectHeroImage.addEventListener("click", () => {

    if (!currentProject) return;

    currentImageIndex++;

    if (currentImageIndex >= currentProject.images.length) {
        currentImageIndex = 0;
    }

    projectHeroImage.src =
        currentProject.images[currentImageIndex];
});

