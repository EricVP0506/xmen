
"use strict";

// ==========================================
// REWIND X - PÁGINA PRINCIPAL
// ==========================================

const $ = id => document.getElementById(id);

const app = $("app");
const homeContent = app.innerHTML;
const search = $("site-search");

let toastTimer;

// ALMACENAMIENTO LOCAL

function readStorage(key, fallback = []) {

    try {

        const value = localStorage.getItem(key);

        return value ? JSON.parse(value) : fallback;

    } catch {

        return fallback;
    }
}

function saveStorage(key, value) {

    try {

        localStorage.setItem(key, JSON.stringify(value));

        return true;

    } catch {

        return false;
    }
}

function escapeHTML(value) {

    const characters = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };

    return String(value).replace(
        /[&<>"']/g,
        character => characters[character]
    );
}

function normalizeText(text) {

    return String(text)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

// NOTIFICACIONES

function notify(message) {

    const toast = $("toast");

    clearTimeout(toastTimer);

    toast.textContent = message;
    toast.hidden = false;

    toastTimer = setTimeout(() => {

        toast.hidden = true;

    }, 3500);
}

// ==========================================
// BUSCADOR
// ==========================================

function filterHome() {

    const query = normalizeText(search.value);

    const cards = document.querySelectorAll(".module-card");

    let results = 0;

    cards.forEach(card => {

        const content = normalizeText(
            card.dataset.search + " " + card.textContent
        );

        const matches = query
            .split(/\s+/)
            .every(word => content.includes(word));

        card.hidden = !matches;

        if (matches) results++;
    });

    if ($("search-status")) {

        $("search-status").textContent = query
            ? `${results} módulos encontrados`
            : "";
    }

    if ($("no-results")) {

        $("no-results").hidden = results !== 0;
    }
}

function searchModules() {

    if (
        location.hash !== "" &&
        location.hash !== "#inicio"
    ) {

        location.hash = "#inicio";

    } else {

        filterHome();
    }
}

search.addEventListener("input", searchModules);

$("search-form").addEventListener("submit", event => {

    event.preventDefault();

    if (
        location.hash !== "" &&
        location.hash !== "#inicio"
    ) {

        location.hash = "#inicio";

    } else {

        filterHome();

        $("modulos")?.scrollIntoView({
            behavior: "smooth"
        });
    }
});

$("clear-search").addEventListener("click", () => {

    search.value = "";

    searchModules();

    search.focus();
});

// ==========================================
// GENERADORES DE CONTENIDO
// ==========================================

function pageHeading(title, description) {

    return `

        <div class="page-heading">

            <a href="#inicio" class="back-link">
                ◀ Regresar al inicio
            </a>

            <p class="eyebrow">
                REWIND X / GENERACIÓN X
            </p>

            <h1>${title}</h1>

            <p>${description}</p>

        </div>
    `;
}

function createCard(image, title, description, action) {

    return `

        <article class="card">

            <div class="art">

                <img src="assets/${image}" alt="${title}">

            </div>

            <h3>${title}</h3>

            <p>${description}</p>

            ${action}

        </article>
    `;
}

// ==========================================
// MIXTAPE X
// ==========================================

const songs = [

    ["Nirvana", "Smells Like Teen Spirit", 1991],
    ["Soda Stereo", "De música ligera", 1990],
    ["Queen", "Another One Bites the Dust", 1980],
    ["Caifanes", "La célula que explota", 1990],
    ["Michael Jackson", "Billie Jean", 1982],
    ["Madonna", "Like a Virgin", 1984]

];

function musicPage() {

    return pageHeading(
        "Mixtape X",
        "Revive las canciones que marcaron los años 80 y 90."
    ) + `

        <div class="grid">

            ${songs.map(song => {

                const query = encodeURIComponent(
                    song[0] + " " + song[1]
                );

                return createCard(

                    "musica.jpg",

                    song[1],

                    `${song[0]} · ${song[2]}`,

                    `<a
                        href="https://www.youtube.com/results?search_query=${query}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn primary"
                    >
                        Escuchar en YouTube ↗
                    </a>`
                );

            }).join("")}

        </div>
    `;
}

// ==========================================
// VIDEOCLUB DIGITAL
// ==========================================

const movies = [

    ["Volver al futuro", 1985, "Una aventura a través del tiempo."],

    ["El club de los cinco", 1985, "Una película sobre identidad y juventud."],

    ["Reality Bites", 1994, "Las inquietudes de la Generación X."],

    ["Los Simpson", 1989, "Una familia animada emblemática."],

    ["Jurassic Park", 1993, "Una aventura entre dinosaurios."],

    ["Matrix", 1999, "Una historia sobre tecnología y realidad."]

];

function cinemaPage() {

    return pageHeading(
        "Videoclub digital",
        "Redescubre películas y series emblemáticas."
    ) + `

        <div class="grid">

            ${movies.map(movie => {

                const query = encodeURIComponent(
                    movie[0] + " " + movie[1] + " trailer"
                );

                return createCard(

                    "cine.jpg",

                    movie[0],

                    `${movie[1]} · ${movie[2]}`,

                    `<a
                        href="https://www.youtube.com/results?search_query=${query}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn secondary"
                    >
                        Buscar videos ↗
                    </a>`
                );

            }).join("")}

        </div>
    `;
}

// ==========================================
// EXPERIENCIAS RETRO
// ==========================================

const experiences = [

    [
        "cine.jpg",
        "Noche de cine retro",
        "Disfruta películas clásicas en familia."
    ],

    [
        "trivia.jpg",
        "Torneo arcade",
        "Revive los videojuegos clásicos."
    ],

    [
        "musica.jpg",
        "Rock en español",
        "Una experiencia inspirada en Soda Stereo y Caifanes."
    ]

];

function experiencesPage() {

    const booked = readStorage("rx-booked");

    return pageHeading(
        "Experiencias retro",
        "Revive momentos especiales con nuevas experiencias."
    ) + `

        <p class="notice">
            Actividades ficticias para demostración académica.
            No se realizan reservas ni cobros reales.
        </p>

        <div class="grid">

            ${experiences.map((item, index) =>

                createCard(

                    item[0],

                    item[1],

                    item[2],

                    `<button
                        class="btn ${booked.includes(index) ? "secondary" : "primary"}"
                        data-book="${index}"
                    >
                        ${booked.includes(index)
                            ? "Cancelar reservación"
                            : "Reservar (demo)"}
                    </button>`
                )

            ).join("")}

        </div>
    `;
}

// ==========================================
// CÁPSULA DEL TIEMPO
// ==========================================

function memoriesPage() {

    const memories = readStorage("rx-memories");

    return pageHeading(
        "Cápsula del tiempo",
        "Guarda tus historias y recuerdos."
    ) + `

        <form id="memory-form" class="card memory-form">

            <h3>Crear un recuerdo</h3>

            <label for="memory-title">
                Título del recuerdo
            </label>

            <input
                type="text"
                id="memory-title"
                maxlength="100"
                placeholder="Mi primer Walkman..."
                required
            >

            <label for="memory-story">
                Cuéntanos tu historia
            </label>

            <textarea
                id="memory-story"
                maxlength="2000"
                placeholder="Escribe tu recuerdo..."
                required
            ></textarea>

            <label for="memory-photo">
                Fotografía opcional (máximo 1 MB)
            </label>

            <input
                type="file"
                id="memory-photo"
                accept="image/png,image/jpeg,image/webp"
            >

            <button type="submit" class="btn primary">
                Guardar recuerdo
            </button>

        </form>

        <p class="notice">
            Tus recuerdos se guardan únicamente en este navegador.
        </p>

        <div class="grid">

            ${memories.map((memory, index) => `

                <article class="card">

                    ${memory.photo &&
                      /^data:image\/(png|jpeg|webp);base64,/.test(memory.photo)

                        ? `<img
                            src="${escapeHTML(memory.photo)}"
                            alt="Fotografía del recuerdo"
                            class="memory-img"
                        >`

                        : ""}

                    <h3>${escapeHTML(memory.title)}</h3>

                    <p>${escapeHTML(memory.story)}</p>

                    <div class="actions">

                        <button
                            class="btn secondary"
                            data-share="${index}"
                        >
                            Compartir
                        </button>

                        <button
                            class="btn danger"
                            data-delete="${index}"
                        >
                            Eliminar
                        </button>

                    </div>

                </article>

            `).join("") || "<p>Aún no tienes recuerdos.</p>"}

        </div>
    `;
}

// ==========================================
// BENEFICIOS X
// ==========================================

function benefitsPage() {

    const unlocked = readStorage(
        "rx-trivia-reward",
        false
    );

    return pageHeading(
        "Beneficios X",
        "Descubre recompensas por revivir tus recuerdos."
    ) + `

        <p class="notice">
            Promociones ficticias sin validez comercial.
        </p>

        <div class="grid">

            ${createCard(
                "cine.jpg",
                "Cine retro",
                "20% de descuento simulado.",
                '<button class="btn primary" data-code="CINE-X">Ver código</button>'
            )}

            ${createCard(
                "trivia.jpg",
                "Arcade",
                "Promoción 2x1 simulada.",
                '<button class="btn primary" data-code="ARCADE-X">Ver código</button>'
            )}

            ${createCard(
                "musica.jpg",
                "Evento musical",
                "10% de descuento simulado.",
                '<button class="btn primary" data-code="ROCK-X">Ver código</button>'
            )}

            ${createCard(

                "beneficios.jpg",

                "Recompensa Trivia X",

                unlocked
                    ? "¡Desbloqueaste tu recompensa!"
                    : "Consigue 70% de aciertos para desbloquearla.",

                unlocked

                    ? '<button class="btn primary" data-code="REWIND10">Ver recompensa</button>'

                    : '<a href="trivia.html" class="btn secondary">Jugar Trivia X</a>'
            )}

        </div>
    `;
}

// ==========================================
// NAVEGACIÓN ENTRE MÓDULOS
// ==========================================

const pages = {

    inicio: () => homeContent,

    musica: musicPage,

    cine: cinemaPage,

    eventos: experiencesPage,

    recuerdos: memoriesPage,

    beneficios: benefitsPage

};

function renderPage() {

    const requestedPage = location.hash.substring(1);

    if (requestedPage === "trivia") {

        location.href = "trivia.html";

        return;
    }

    const page = Object.prototype.hasOwnProperty.call(
        pages,
        requestedPage
    ) ? requestedPage : "inicio";

    app.innerHTML = pages[page]();

    document.querySelectorAll("nav a").forEach(link => {

        const href = link.getAttribute("href");

        const active =
            href === "#" + page ||
            (page === "inicio" && href === "index.html");

        link.classList.toggle("active", active);
    });

    window.scrollTo(0, 0);

    if (page === "inicio") {

        filterHome();

        if (search.value.trim()) {

            $("modulos")?.scrollIntoView({
                behavior: "smooth"
            });
        }
    }
}

window.addEventListener("hashchange", renderPage);

// ==========================================
// EVENTOS DE LOS BOTONES
// ==========================================

app.addEventListener("click", async event => {

    const button = event.target.closest("button");

    if (!button) return;

    // RESERVACIONES

    if (button.dataset.book !== undefined) {

        const index = Number(button.dataset.book);

        let booked = readStorage("rx-booked");

        if (booked.includes(index)) {

            booked = booked.filter(item => item !== index);

        } else {

            booked.push(index);
        }

        if (saveStorage("rx-booked", booked)) {

            app.innerHTML = experiencesPage();

            notify("Reservación de demostración actualizada.");

        } else {

            notify("No se pudo guardar la reservación.");
        }
    }

    // BENEFICIOS

    if (button.dataset.code) {

        notify(
            "Código de demostración: " + button.dataset.code
        );
    }

    // ELIMINAR RECUERDOS

    if (button.dataset.delete !== undefined) {

        if (!confirm("¿Deseas eliminar este recuerdo?")) {

            return;
        }

        const memories = readStorage("rx-memories");

        memories.splice(
            Number(button.dataset.delete),
            1
        );

        if (saveStorage("rx-memories", memories)) {

            app.innerHTML = memoriesPage();

            notify("Recuerdo eliminado.");

        } else {

            notify("No se pudo eliminar el recuerdo.");
        }
    }

    // COMPARTIR RECUERDOS

    if (button.dataset.share !== undefined) {

        const memories = readStorage("rx-memories");

        const memory = memories[
            Number(button.dataset.share)
        ];

        if (!memory) return;

        const text = memory.title + "\n" + memory.story;

        try {

            if (navigator.share) {

                await navigator.share({
                    title: memory.title,
                    text: text
                });

            } else if (navigator.clipboard) {

                await navigator.clipboard.writeText(text);

                notify("Recuerdo copiado.");

            } else {

                prompt("Copia tu recuerdo:", text);
            }

        } catch (error) {

            if (error.name !== "AbortError") {

                prompt("Copia tu recuerdo:", text);
            }
        }
    }
});

// ==========================================
// GUARDAR RECUERDOS
// ==========================================

app.addEventListener("submit", async event => {

    if (event.target.id !== "memory-form") return;

    event.preventDefault();

    const title = $("memory-title").value.trim();

    const story = $("memory-story").value.trim();

    const file = $("memory-photo").files[0];

    if (!title || !story) {

        notify("Completa todos los campos.");

        return;
    }

    let photo = "";

    if (file) {

        const allowedTypes = [
            "image/png",
            "image/jpeg",
            "image/webp"
        ];

        if (
            file.size > 1048576 ||
            !allowedTypes.includes(file.type)
        ) {

            notify("Selecciona una imagen válida de hasta 1 MB.");

            return;
        }

        try {

            photo = await new Promise((resolve, reject) => {

                const reader = new FileReader();

                reader.onload = () => resolve(reader.result);

                reader.onerror = reject;

                reader.readAsDataURL(file);
            });

        } catch {

            notify("No se pudo leer la fotografía.");

            return;
        }
    }

    const memories = readStorage("rx-memories");

    memories.unshift({
        title,
        story,
        photo
    });

    if (saveStorage("rx-memories", memories)) {

        if (location.hash === "#recuerdos") {

            app.innerHTML = memoriesPage();
        }

        notify("¡Recuerdo guardado!");

    } else {

        notify("No hay espacio disponible para guardar el recuerdo.");
    }
});

// INICIAR PÁGINA

renderPage();
