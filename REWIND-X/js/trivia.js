
"use strict";

// ==========================================
// REWIND X - TRIVIA
// ==========================================

const $ = id => document.getElementById(id);

// ==========================================
// BANCO DE 40 PREGUNTAS
//
// Categoría
// Pregunta
// Opciones
// Índice de respuesta correcta
// Explicación
//
// 0 = A
// 1 = B
// 2 = C
// 3 = D
// ==========================================

const bank = [

    // ======================================
    // MÚSICA
    // ======================================

    [
        "Música",
        "¿Qué banda interpretó Smells Like Teen Spirit?",
        ["Queen", "Nirvana", "Metallica", "Soda Stereo"],
        1,
        "Nirvana popularizó el grunge con esta canción en 1991."
    ],

    [
        "Música",
        "¿Qué banda interpretó De música ligera?",
        ["Caifanes", "Maná", "Soda Stereo", "Queen"],
        2,
        "Soda Stereo lanzó esta canción en 1990."
    ],

    [
        "Música",
        "¿Quién fue conocido como el Rey del Pop?",
        ["Michael Jackson", "Prince", "Elton John", "Freddie Mercury"],
        0,
        "Michael Jackson fue conocido como el Rey del Pop."
    ],

    [
        "Música",
        "¿Qué género musical popularizó Nirvana?",
        ["Disco", "Jazz", "Salsa", "Grunge"],
        3,
        "El grunge fue emblemático de los años 90."
    ],

    [
        "Música",
        "¿Quién interpretó Like a Virgin?",
        ["Cher", "Madonna", "Tina Turner", "Cyndi Lauper"],
        1,
        "Madonna lanzó Like a Virgin en 1984."
    ],

    [
        "Música",
        "¿Qué banda interpretó La célula que explota?",
        ["Maná", "Café Tacvba", "Caifanes", "Maldita Vecindad"],
        2,
        "La célula que explota pertenece a Caifanes."
    ],

    [
        "Música",
        "¿Qué canal se hizo famoso por transmitir videos musicales?",
        ["MTV", "CNN", "ESPN", "Discovery Channel"],
        0,
        "MTV comenzó sus transmisiones en 1981."
    ],

    [
        "Música",
        "¿Cómo se llamaban las recopilaciones personales de canciones en casetes?",
        ["Podcast", "Streaming", "Blog", "Mixtape"],
        3,
        "Los mixtapes permitían compartir canciones y emociones."
    ],

    [
        "Música",
        "¿Quién fue el vocalista de Soda Stereo?",
        ["Saúl Hernández", "Gustavo Cerati", "Fher Olvera", "Enrique Bunbury"],
        1,
        "Gustavo Cerati fue vocalista y guitarrista de Soda Stereo."
    ],

    [
        "Música",
        "¿Quién interpretó Girls Just Want to Have Fun?",
        ["Madonna", "Whitney Houston", "Cyndi Lauper", "Janet Jackson"],
        2,
        "Cyndi Lauper convirtió esta canción en un éxito de los años 80."
    ],

    // ======================================
    // CINE Y TELEVISIÓN
    // ======================================

    [
        "Cine",
        "¿Qué película de 1985 trata sobre viajes en el tiempo?",
        ["Rocky", "Volver al futuro", "Reality Bites", "Top Gun"],
        1,
        "Volver al futuro se estrenó en 1985."
    ],

    [
        "Cine",
        "¿Qué automóvil se utilizó como máquina del tiempo en Volver al futuro?",
        ["Mustang", "Camaro", "DeLorean", "Corvette"],
        2,
        "El DeLorean DMC-12 fue utilizado como máquina del tiempo."
    ],

    [
        "Cine",
        "¿Qué serie mexicana tenía como escenario una vecindad?",
        ["El Chavo del 8", "El Chapulín Colorado", "En familia con Chabelo", "Cachún cachún ra ra"],
        0,
        "El Chavo del 8 retrataba las aventuras de una vecindad."
    ],

    [
        "Cine",
        "¿En qué ciudad ficticia viven Los Simpson?",
        ["Gotham", "South Park", "Quahog", "Springfield"],
        3,
        "Springfield es el hogar de la familia Simpson."
    ],

    [
        "Cine",
        "¿Qué película reúne a cinco estudiantes durante un castigo escolar?",
        ["Grease", "El club de los cinco", "Karate Kid", "Footloose"],
        1,
        "El club de los cinco se estrenó en 1985."
    ],

    [
        "Cine",
        "¿Qué película de 1994 retrata las inquietudes de jóvenes adultos de la Generación X?",
        ["Titanic", "Jurassic Park", "Reality Bites", "Matrix"],
        2,
        "Reality Bites explora las relaciones y dificultades laborales de jóvenes adultos."
    ],

    [
        "Cine",
        "¿Qué cadena fue famosa por rentar películas en videocasetes?",
        ["Blockbuster", "Spotify", "Netflix", "Amazon Music"],
        0,
        "Blockbuster fue una cadena emblemática de videoclubes."
    ],

    [
        "Cine",
        "¿Quién interpretó a Terminator en 1984?",
        ["Sylvester Stallone", "Bruce Willis", "Tom Cruise", "Arnold Schwarzenegger"],
        3,
        "Arnold Schwarzenegger interpretó al Terminator."
    ],

    [
        "Cine",
        "¿Qué película de 1993 presentó un parque de dinosaurios?",
        ["Godzilla", "Jurassic Park", "Jumanji", "King Kong"],
        1,
        "Jurassic Park fue dirigida por Steven Spielberg."
    ],

    [
        "Cine",
        "¿Qué película de 1999 tiene como protagonista a Neo?",
        ["Blade Runner", "Tron", "Matrix", "Terminator"],
        2,
        "Matrix exploró el concepto de realidad simulada."
    ],

    // ======================================
    // TECNOLOGÍA
    // ======================================

    [
        "Tecnología",
        "¿Qué dispositivo permitía escuchar casetes de forma portátil?",
        ["Discman", "Walkman", "iPod", "Reproductor MP3"],
        1,
        "El Walkman fue un dispositivo emblemático de esta generación."
    ],

    [
        "Tecnología",
        "¿Qué formato era habitual para ver películas en casa durante los años 80 y 90?",
        ["Blu-ray", "USB", "VHS", "Streaming"],
        2,
        "El VHS fue uno de los formatos de video doméstico más populares."
    ],

    [
        "Tecnología",
        "¿Qué objeto se utilizaba comúnmente para rebobinar manualmente un casete?",
        ["Un lápiz", "Una regla", "Una moneda", "Una goma"],
        0,
        "Era común utilizar un lápiz para girar los carretes."
    ],

    [
        "Tecnología",
        "¿Qué empresa creó la Game Boy?",
        ["Sony", "Microsoft", "Atari", "Nintendo"],
        3,
        "Nintendo lanzó la Game Boy en 1989."
    ],

    [
        "Tecnología",
        "¿Qué medio se utilizaba para guardar archivos antes de las memorias USB?",
        ["Tarjeta SIM", "Disquete", "Código QR", "Smartwatch"],
        1,
        "Los disquetes permitían guardar y transportar archivos."
    ],

    [
        "Tecnología",
        "¿Qué videojuego tiene un personaje amarillo que come puntos?",
        ["Tetris", "Donkey Kong", "Pac-Man", "Space Invaders"],
        2,
        "Pac-Man apareció en 1980."
    ],

    [
        "Tecnología",
        "¿Qué sistema operativo lanzó Microsoft en 1995?",
        ["Windows 95", "Windows XP", "Windows 7", "Windows Vista"],
        0,
        "Windows 95 popularizó el menú Inicio."
    ],

    [
        "Tecnología",
        "¿Qué dispositivo recibía mensajes antes de que los celulares fueran comunes?",
        ["Walkman", "Discman", "Game Boy", "Buscapersonas"],
        3,
        "El buscapersonas recibía avisos y mensajes."
    ],

    [
        "Tecnología",
        "¿Qué empresa desarrolló la primera PlayStation?",
        ["Sega", "Sony", "Nintendo", "Atari"],
        1,
        "Sony lanzó la primera PlayStation en Japón en 1994."
    ],

    [
        "Tecnología",
        "¿Qué conexión a internet utilizaba la línea telefónica?",
        ["Fibra óptica", "5G", "Dial-up", "Bluetooth"],
        2,
        "Dial-up utilizaba un módem conectado a la línea telefónica."
    ],

    // ======================================
    // CULTURA E HISTORIA
    // ======================================

    [
        "Cultura",
        "¿Entre qué años nació la Generación X según nuestro proyecto?",
        ["1946-1964", "1965-1980", "1981-1996", "1997-2012"],
        1,
        "Nuestro proyecto comprende a los nacidos entre 1965 y 1980."
    ],

    [
        "Cultura",
        "¿Por qué se les conoce como la generación del llavero?",
        ["Coleccionaban llaveros", "Fabricaban cerraduras", "Muchos llegaban solos a casa", "Usaban llaves electrónicas"],
        2,
        "Muchos niños llevaban sus propias llaves porque sus padres trabajaban."
    ],

    [
        "Cultura",
        "¿Qué prenda caracteriza al estilo grunge?",
        ["Camisa de franela", "Traje formal", "Hombreras", "Leggings neón"],
        0,
        "Las camisas de franela fueron características del grunge."
    ],

    [
        "Cultura",
        "¿En qué año cayó el Muro de Berlín?",
        ["1982", "1985", "1994", "1989"],
        3,
        "El Muro de Berlín cayó el 9 de noviembre de 1989."
    ],

    [
        "Cultura",
        "¿En qué año ocurrió el emblemático terremoto de México de los años 80?",
        ["1980", "1985", "1990", "1994"],
        1,
        "El terremoto del 19 de septiembre de 1985 marcó la historia de México."
    ],

    [
        "Cultura",
        "¿Cuál es uno de los valores asociados con la Generación X en nuestro proyecto?",
        ["Dependencia", "Conformismo", "Autonomía", "Popularidad"],
        2,
        "La autonomía refleja su capacidad para resolver problemas."
    ],

    [
        "Cultura",
        "¿Entre qué dos mundos funciona como puente la Generación X?",
        ["Analógico y digital", "Rural y agrícola", "Industrial y medieval", "Clásico y renacentista"],
        0,
        "Esta generación vivió la transición analógica y digital."
    ],

    [
        "Cultura",
        "¿En qué año entró en vigor el TLCAN?",
        ["1985", "1989", "1990", "1994"],
        3,
        "El TLCAN entró en vigor en 1994."
    ],

    [
        "Cultura",
        "¿Qué colores fueron característicos de muchas tendencias de los años 80?",
        ["Únicamente grises", "Colores neón", "Únicamente marrones", "Tonos monocromáticos"],
        1,
        "Los colores neón fueron representativos de los años 80."
    ],

    [
        "Cultura",
        "¿Qué elemento utiliza REWIND X para conectar emocionalmente con esta generación?",
        ["Publicidad invasiva", "Compras obligatorias", "Nostalgia", "Competencia laboral"],
        2,
        "La nostalgia conecta experiencias actuales con recuerdos significativos."
    ]

];

// ==========================================
// VARIABLES DEL JUEGO
// ==========================================

let questions = [];

let currentIndex = 0;

let score = 0;

let correctAnswers = 0;

let wrongAnswers = 0;

let player = "";

let answered = false;

let useTimer = true;

let timerInterval = null;

let soundEnabled = true;

let audioContext = null;

let deadline = 0;

// ==========================================
// ALMACENAMIENTO LOCAL
// ==========================================

function readStorage(key, fallback) {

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

// ==========================================
// PREGUNTAS ALEATORIAS
// ==========================================

function shuffle(array) {

    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

function prepareQuestion(item) {

    return {

        category: item[0],

        question: item[1],

        options: shuffle(

            item[2].map((text, index) => ({

                text: text,

                correct: index === item[3]

            }))
        ),

        explanation: item[4]
    };
}

// ==========================================
// RÉCORD
// ==========================================

function updateHighScore() {

    const highScore = readStorage(
        "rewindXHighScore",
        0
    );

    $("highScore").textContent =
        String(highScore).padStart(4, "0");
}

// ==========================================
// SONIDOS ARCADE
// ==========================================

function playSound(type) {

    if (!soundEnabled) return;

    try {

        const AudioClass =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioClass) return;

        if (!audioContext) {

            audioContext = new AudioClass();
        }

        if (audioContext.state === "suspended") {

            audioContext.resume().catch(() => {});
        }

        const oscillator = audioContext.createOscillator();

        const gain = audioContext.createGain();

        oscillator.connect(gain);

        gain.connect(audioContext.destination);

        oscillator.type = "square";

        const now = audioContext.currentTime;

        gain.gain.setValueAtTime(0.045, now);

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + 0.3
        );

        if (type === "correct") {

            oscillator.frequency.setValueAtTime(500, now);

            oscillator.frequency.setValueAtTime(
                850,
                now + 0.12
            );

        } else if (type === "wrong") {

            oscillator.frequency.setValueAtTime(220, now);

            oscillator.frequency.setValueAtTime(
                100,
                now + 0.12
            );

        } else {

            oscillator.frequency.setValueAtTime(440, now);

            oscillator.frequency.setValueAtTime(
                660,
                now + 0.12
            );
        }

        oscillator.start(now);

        oscillator.stop(now + 0.3);

    } catch {

        // El juego continúa aunque no haya audio.
    }
}

// ==========================================
// CAMBIAR PANTALLA
// ==========================================

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {

        screen.classList.remove("active-screen");
    });

    $(screenId).classList.add("active-screen");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ==========================================
// INICIAR PARTIDA
// ==========================================

function startGame() {

    clearInterval(timerInterval);

    player = $("playerName").value.trim() || "Jugador 01";

    const category = $("category").value;

    useTimer = $("timerEnabled").checked;

    const selected = category === "Todas"

        ? bank

        : bank.filter(item => item[0] === category);

    questions = shuffle(selected)
        .slice(0, 10)
        .map(prepareQuestion);

    currentIndex = 0;

    score = 0;

    correctAnswers = 0;

    wrongAnswers = 0;

    $("playerDisplay").textContent = player;

    $("score").textContent = "0000";

    $("timerTrack").classList.toggle(
        "hidden",
        !useTimer
    );

    playSound("start");

    showScreen("game");

    loadQuestion();
}

// ==========================================
// CARGAR PREGUNTA
// ==========================================

function loadQuestion() {

    clearInterval(timerInterval);

    answered = false;

    const current = questions[currentIndex];

    $("questionNumber").textContent =
        `Pregunta ${currentIndex + 1} de ${questions.length}`;

    $("categoryDisplay").textContent =
        current.category;

    $("question").textContent =
        current.question;

    $("progressBar").style.width =
        `${(currentIndex / questions.length) * 100}%`;

    $("feedback").textContent = "";

    $("feedback").className = "feedback";

    $("nextBtn").classList.add("hidden");

    $("answers").innerHTML = "";

    $("timer").classList.remove("urgent");

    const letters = ["A", "B", "C", "D"];

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        const letter = document.createElement("span");

        letter.className = "answer-letter";

        letter.textContent = letters[index];

        const text = document.createElement("span");

        text.textContent = option.text;

        button.append(letter, text);

        button.addEventListener("click", () => {

            selectAnswer(index);
        });

        $("answers").appendChild(button);
    });

    if (useTimer) {

        startTimer();

    } else {

        $("timer").textContent = "∞";
    }
}

// ==========================================
// TEMPORIZADOR
// ==========================================

function startTimer() {

    $("timer").textContent = "20";

    $("timerBar").style.width = "100%";

    deadline = Date.now() + 20000;

    timerInterval = setInterval(() => {

        const remaining = Math.max(
            0,
            deadline - Date.now()
        );

        $("timer").textContent =
            Math.ceil(remaining / 1000);

        $("timerBar").style.width =
            `${(remaining / 20000) * 100}%`;

        $("timer").classList.toggle(
            "urgent",
            remaining <= 5000
        );

        if (remaining <= 0) {

            clearInterval(timerInterval);

            selectAnswer(-1);
        }

    }, 100);
}

// ==========================================
// VALIDAR RESPUESTA
// ==========================================

function selectAnswer(selectedIndex) {

    if (answered) return;

    if (useTimer && Date.now() >= deadline) {

        selectedIndex = -1;

        $("timer").textContent = "0";

        $("timerBar").style.width = "0%";
    }

    answered = true;

    clearInterval(timerInterval);

    $("timer").classList.remove("urgent");

    const current = questions[currentIndex];

    const buttons = document.querySelectorAll(".answer-btn");

    const correctIndex = current.options.findIndex(
        option => option.correct
    );

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correctIndex) {

            button.classList.add("correct");

        } else if (index === selectedIndex) {

            button.classList.add("wrong");
        }
    });

    if (selectedIndex === correctIndex) {

        score += 100;

        correctAnswers++;

        $("feedback").classList.add("good");

        $("feedback").textContent =
            "¡CORRECTO! +100 puntos. " +
            current.explanation;

        playSound("correct");

    } else {

        wrongAnswers++;

        $("feedback").classList.add("bad");

        const message = selectedIndex === -1

            ? "¡Se acabó el tiempo! "

            : "Respuesta incorrecta. ";

        $("feedback").textContent =
            message + current.explanation;

        playSound("wrong");
    }

    $("score").textContent =
        String(score).padStart(4, "0");

    $("progressBar").style.width =
        `${((currentIndex + 1) / questions.length) * 100}%`;

    $("nextBtn").textContent =
        currentIndex === questions.length - 1

            ? "Ver resultados →"

            : "Siguiente pregunta →";

    $("nextBtn").classList.remove("hidden");
}

// ==========================================
// SIGUIENTE PREGUNTA
// ==========================================

function nextQuestion() {

    if (!answered) return;

    currentIndex++;

    if (currentIndex < questions.length) {

        loadQuestion();

    } else {

        finishGame();
    }
}

// ==========================================
// RESULTADOS FINALES
// ==========================================

function finishGame() {

    clearInterval(timerInterval);

    const percentage = Math.round(
        (correctAnswers / questions.length) * 100
    );

    $("resultPlayer").textContent = player;

    $("finalScore").textContent = score;

    $("correctCount").textContent = correctAnswers;

    $("wrongCount").textContent = wrongAnswers;

    $("percentage").textContent = percentage + "%";

    let rank;

    let message;

    if (percentage >= 90) {

        rank = "🏆 LEYENDA RETRO";

        message =
            "¡Increíble! Los años 80 y 90 siguen vivos en tu memoria.";

    } else if (percentage >= 70) {

        rank = "📼 MAESTRO DEL VHS";

        message =
            "¡Excelente! Conoces muy bien la cultura de esta generación.";

    } else if (percentage >= 50) {

        rank = "🎧 EXPLORADOR RETRO";

        message =
            "¡Buen trabajo! Todavía quedan recuerdos por descubrir.";

    } else {

        rank = "🕹️ APRENDIZ DEL ARCADE";

        message =
            "Cada partida es una oportunidad para redescubrir el pasado.";
    }

    $("rank").textContent = rank;

    // GUARDAR RÉCORD

    const previousRecord = readStorage(
        "rewindXHighScore",
        0
    );

    if (score > previousRecord) {

        if (saveStorage("rewindXHighScore", score)) {

            message += " ¡Conseguiste un nuevo récord!";
        }
    }

    $("resultMessage").textContent = message;

    // RECOMPENSA CONECTADA CON EL INDEX

    if (percentage >= 70) {

        const saved = saveStorage(
            "rx-trivia-reward",
            true
        );

        $("reward").classList.remove("hidden");

        $("reward").textContent =
            "🎟️ BENEFICIO DESBLOQUEADO: " +
            "10% de descuento simulado. " +
            "Código: REWIND10. " +
            "Cupón de demostración." +
            (saved ? "" : " No se pudo guardar en el navegador.");

    } else {

        $("reward").classList.add("hidden");
    }

    updateHighScore();

    playSound("start");

    showScreen("results");
}

// ==========================================
// REINICIAR PARTIDA
// ==========================================

function restartGame() {

    clearInterval(timerInterval);

    updateHighScore();

    showScreen("welcome");
}

// ==========================================
// EVENTOS DE LOS BOTONES
// ==========================================

$("startBtn").addEventListener(
    "click",
    startGame
);

$("nextBtn").addEventListener(
    "click",
    nextQuestion
);

$("restartBtn").addEventListener(
    "click",
    restartGame
);

$("exitBtn").addEventListener("click", () => {

    if (confirm("¿Deseas abandonar la partida?")) {

        restartGame();
    }
});

// ACTIVAR O DESACTIVAR SONIDO

$("soundBtn").addEventListener("click", () => {

    soundEnabled = !soundEnabled;

    $("soundBtn").textContent = soundEnabled

        ? "🔊 Sonido"

        : "🔇 Silencio";

    $("soundBtn").setAttribute(
        "aria-pressed",
        String(soundEnabled)
    );

    if (soundEnabled) {

        playSound("start");
    }
});

// INICIAR CON ENTER

$("playerName").addEventListener("keydown", event => {

    if (event.key === "Enter") {

        startGame();
    }
});

// CARGAR RÉCORD AL ABRIR LA PÁGINA

updateHighScore();
