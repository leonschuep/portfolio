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
    title: "BRAIN PATTERN",
    images:[
    "assets/installation.jpg",
    "assets/klopfen.jpg",
    "assets/baptiste.jpg"
    ],
    description: "Brain Pattern ist eine interaktive Installation, die gemeinsam mit Baptiste Peisker im Rahmen der Module Physical Computing sowie Visual Programming entstanden ist. Durch das Klopfen auf ein Pad erfasst ein darunterliegender Sensor die erzeugte Frequenz. Diese Daten werden an einen Laptop übertragen, auf dem ein visuelles Feedback in Echtzeit dargestellt wird. Je höher die Klopffrequenz, desto intensiver reagiert das Visual. <br> Ziel der Installation ist es, den Nutzer dazu anzuregen, bewusst verschiedene Frequenzzustände zu erkunden und zu erreichen. Dabei werden fünf zentrale Gehirnwellen-Zustände thematisiert: <br><br> Delta (ca. 0,5–4 Hz) <br><br> Theta (ca. 4–8 Hz) <br><br> Alpha (ca. 8–12 Hz) <br><br> Beta (ca. 12–30 Hz) <br><br> Gamma (ca. 30–100+ Hz) <br><br> Diese Zustände spiegeln unterschiedliche Aktivitätslevel des menschlichen Gehirns wider. Sie entstehen durch das synchrone Feuern von Neuronen in verschiedenen kognitiven Zuständen, dessen rhythmische Aktivität als Frequenz messbar ist, beispielsweise mithilfe eines Elektroenzephalogramms (EEG)."
    },

  typographicstaging: {
    title: "LOREM IPSUM",
    images: [
        "assets/2.jpg",
        "assets/3.jpg",
        "assets/4.jpg",
        "assets/5.jpg"
    ],
    description: `
        Lorem Ipsum ist ein im Modul Typografie 2 entstandenes Video, das durch Beamer-Projektionen auf unterschiedliche Materialien entwickelt wurde. Diese analogen Projektionsflächen ermöglichten experimentelle visuelle Szenen im Raum.<br><br> Ausgangspunkt war der Platzhaltertext „Lorem ipsum“. Als bedeutungsleerer Blindtext dient er im Layout als reines Füllmaterial. Dieses Prinzip des „Füllens“ wurde zur zentralen gestalterischen Idee des Projekts.<br><br> In der Anfangsphase arbeiteten wir mit Times New Roman als klassischer Blindtext-Schrift, bevor wir im Prozess über experimentelle Ansätze schliesslich bei Bodoni landeten. Die kontrastreiche, elegante Formensprache der Schrift verweist auf traditionelle Buchgestaltung und verstärkt den Bezug zum Medium Buch, wodurch der Blindtext eine konkretere visuelle Präsenz erhält.<br><br> Unsere ersten Experimente setzten das Thema Füllen und Wiederholung wörtlich um, indem wir Objekte mit Inhalten füllten und mit reflektierenden Oberflächen arbeiteten. Ein Aquarium diente dabei zur Erkundung von Spiegelungen und Überlagerungen. Der inhaltliche Bezug zum Text blieb jedoch zunächst offen.<br><br>Der Wendepunkt war die Rückbindung an das Buch als ursprünglichen Kontext von Typografie. Daraufhin entstanden Projektionen auf Buchrücken und Seiten, deren Formen durch Licht, Perspektive und Bewegung abstrahiert wurden. Ergänzend arbeiteten wir mit farbigen Folien, um die typografischen Strukturen visuell zu verstärken. <br><br> Die finale Animation folgt einem leserischen Rhythmus: Der Text bewegt sich durch das Bild, als würde das Auge ihm folgen. Der Blindtext wird dadurch zu einem dynamischen Fluss statt statischer Fläche. Kontraste, Überlagerungen und Bewegung verdichten die typografische Struktur und setzen „Lorem ipsum“ in einen räumlich-visuellen Kontext. <br><br>
        <a href="assets/Typographic-staging_low-res.mp4" target="_blank">Video öffnen</a>
    `
},

    motiondesign: {
    title: "3D ANIMATION ZUM FHNW CAMPUS MUTTENZ",
    images:[
    "assets/motiondesign1.png",
    "assets/motiondesign2.png",
    "assets/motiondesign3.png",
    "assets/motiondesign4.png"
    ],
    description: `
        Im Modul Motion Design 2 bei Dirk Koy entstand gemeinsam mit Joshua Maynard Lim und Nico Pendry eine dreidimensionale Animation, die sich mit den Materialitäten und räumlichen Strukturen des FHNW Campus Muttenz auseinandersetzt. Die Umsetzung erfolgte in Cinema 4D für Umgebung und Rendering, in Logic Pro für das Sounddesign sowie in DaVinci Resolve für die finale Montage.<br><br>Ausgangspunkt ist der Campus selbst als räumliches System. Ein zentrales Motiv bildet der Papierflieger, der als verbindender roter Faden durch die unterschiedlichen Räume führt. Inspiriert von den im Lichthof sichtbaren Papierfliegern von Studierenden, wird er zur Schnittstelle im Raum, die Bewegung und Richtung definiert.<br><br>Das Konzept des „Schneidens“ bildet ein zweites gestalterisches Element. Materialien treffen aufeinander, überlagern sich oder werden visuell durchbrochen – ähnlich wie am FHNW Gebäude, etwa durch die Lamellenstruktur der Fassade oder Materialübergänge im Atrium.<br><br>Ein weiterer Fokus liegt auf dem Kontrast zwischen organischen und anorganischen Materialien. Während Beton, Stein und Marmor statisch erscheinen, werden Holz und Pflanzen als lebendige, bewegte Elemente inszeniert. Ergänzt wird dieser Gegensatz durch eine Farbwelt aus kühlen Schattenbereichen und warmen Lichtakzenten.<br><br>Das Gebäude wird als zusammenhängende Einheit verstanden, in der Innen- und Aussenraum ineinander übergehen. Schwebende Kamerabewegungen verstärken dieses Gefühl. Die Animation folgt einer räumlichen Reise vom Dachgarten über die Lichthöfe und das Atrium bis hinunter zum Kunstsockel, wobei das Gebäude als kohärente Struktur und als temporale Abfolge eines Tages erfahrbar wird.<br><br>
        <a href="assets/Motiondesign2_low-res.mp4" target="_blank">Animation öffnen</a>
    `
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
        projectDescription.innerHTML = project.description;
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

