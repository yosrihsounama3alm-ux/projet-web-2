


// =====================================
// EXERCICE 1 - Selection DOM
// =====================================

let subtitle = document.getElementById("subtitle");

subtitle.textContent =
    "Sélectionne ton humeur pour découvrir ta playlist ! 🎧";

subtitle.style.color = "#7C3AED";

let header = document.getElementById("header");

header.classList.add("animated");


// =====================================
// EXERCICE 2 - Mode Jour / Nuit
// =====================================

let themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ Mode jour";
    } else {
        themeBtn.textContent = "🌙 Mode nuit";
    }

});


// =====================================
// EXERCICE 3 - Les Humeurs
// =====================================

const moods = [
    {
        emoji: '😄',
        label: 'Joyeux',
        color: '#FEF08A',
        playlist: 'Bangers & Summer Hits'
    },
    {
        emoji: '😢',
        label: 'Mélancolique',
        color: '#BFDBFE',
        playlist: 'Slow & Chill Vibes'
    },
    {
        emoji: '💪',
        label: 'Motivé',
        color: '#BBF7D0',
        playlist: 'Workout Power Mix'
    },
    {
        emoji: '😤',
        label: 'Stressé',
        color: '#FED7AA',
        playlist: 'Zen & Lofi Beats'
    },
    {
        emoji: '🥰',
        label: 'Amoureux',
        color: '#FBCFE8',
        playlist: 'Love Songs Forever'
    }
];


// =====================================
// EXERCICE 4 - Chargement music.json
// =====================================

let playlists = {};

async function loadMusic() {

    try {

        let response = await fetch("music.json");

        if (!response.ok) {
            throw new Error("Erreur de chargement du fichier JSON");
        }

        playlists = await response.json();

        console.log("Playlists chargées avec succès ! 🎵");

    } catch (error) {

        console.error("Erreur :", error);

        feedbackMsg.textContent =
            "Erreur de chargement des playlists !";

        feedbackMsg.style.color = "red";

    }

}


// =====================================
// EXERCICE 5 - Récupération des éléments
// =====================================

let moodButtons = document.getElementById("mood-buttons");

let moodCount = 0;

let moodCounter = document.getElementById("mood-count");

let playlistTitle = document.getElementById("playlist-title");

let playlist = document.getElementById("playlist");

let playlistSection = document.getElementById("playlist-section");

let feedbackMsg = document.getElementById("feedback-msg");

let currentPlaylistName = null;


// =====================================
// EXERCICE 6 - Afficher les chansons
// =====================================

function displaySongs(songs) {

    playlist.innerHTML = "";

    songs.forEach(function(song, index) {

        let li = document.createElement("li");

        let span = document.createElement("span");

        // Vérifier si la chanson est une ancienne chaîne
        // ou un objet contenant un fichier MP3

        if (typeof song === "string") {

            span.textContent = song;

        } else {

            span.textContent = song.name;

        }

        li.appendChild(span);


        // Lecteur MP3 pour les chansons uploadées

        if (typeof song === "object" && song.file) {

            let audio = document.createElement("audio");

            audio.controls = true;

            audio.src = song.file;

            audio.preload = "none";

            li.appendChild(audio);

        }


        // Bouton supprimer

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "✕";

        deleteBtn.addEventListener("click", function() {

            // Supprimer uniquement de l'affichage

            li.remove();

            feedbackMsg.textContent =
                "Chanson supprimée de l'affichage !";

            feedbackMsg.style.color = "green";

        });

        li.appendChild(deleteBtn);

        playlist.appendChild(li);

    });

}


// =====================================
// EXERCICE 7 - Création des boutons Mood
// =====================================

moods.forEach(function(mood) {

    let btn = document.createElement("button");

    btn.textContent = mood.emoji + " " + mood.label;

    btn.style.backgroundColor = mood.color;

    btn.setAttribute("data-playlist", mood.playlist);

    btn.setAttribute("aria-label", "Humeur " + mood.label);


    btn.addEventListener("click", function() {

        let playlistName = mood.playlist;

        let songs = playlists[playlistName];


        // Vérifier le chargement des chansons

        if (!songs) {

            feedbackMsg.textContent =
                "Playlist non disponible !";

            feedbackMsg.style.color = "red";

            return;

        }


        // Compteur des humeurs

        moodCount++;

        moodCounter.textContent = moodCount;

        if (moodCount > 5) {

            console.log(
                "Tu changes d'humeur beaucoup aujourd'hui ! 🎭"
            );

        }


        // Gestion du bouton sélectionné

        let buttons = moodButtons.querySelectorAll("button");

        buttons.forEach(function(button) {

            button.classList.remove("selected");

        });

        btn.classList.add("selected");


        // Affichage de la playlist

        currentPlaylistName = playlistName;

        playlistTitle.textContent =
            "🎶 Ta playlist : " + playlistName;

        displaySongs(songs);

        playlistSection.classList.remove("hidden");

        feedbackMsg.textContent = "";

    });


    moodButtons.appendChild(btn);

});


// =====================================
// EXERCICE 8 - Ajouter une chanson
// =====================================

// Le formulaire est envoyé directement à upload.php.
// Pas de fetch() et pas de preventDefault() ici.
// PHP s'occupe de sauvegarder la chanson et de revenir
// vers index.html.


// =====================================
// EXERCICE 9 - Rechercher une chanson
// =====================================

let searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value.toLowerCase();

    let songs = playlist.querySelectorAll("li");

    let found = 0;

    songs.forEach(function(song) {

        let songText = song.textContent.toLowerCase();

        if (songText.includes(searchValue)) {

            song.style.display = "flex";

            found++;

        } else {

            song.style.display = "none";

        }

    });


    if (found === 0 && songs.length > 0) {

        feedbackMsg.textContent =
            "Aucune chanson trouvée 😢";

        feedbackMsg.style.color = "red";

    } else {

        feedbackMsg.textContent = "";

    }

});


// =====================================
// EXERCICE 10 - Humeur Surprise
// =====================================

let surpriseBtn = document.getElementById("surprise-btn");

surpriseBtn.addEventListener("click", function() {

    let randomIndex = Math.floor(Math.random() * moods.length);

    let buttons = moodButtons.querySelectorAll("button");

    buttons[randomIndex].click();

});


// =====================================
// EXERCICE 11 - Charger les données JSON
// =====================================

loadMusic();
