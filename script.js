
let subtitle = document.getElementById("subtitle");

subtitle.textContent = "Sélectionne ton humeur pour découvrir ta playlist ! 🎧";

subtitle.style.color = "#7C3AED";

let header = document.getElementById("header");

header.classList.add("animated");


let themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ Mode jour";
    } else {
        themeBtn.textContent = "🌙 Mode nuit";
    }

});


const moods = [
    { emoji: '😄', label: 'Joyeux', color: '#FEF08A', playlist: 'Bangers & Summer Hits' },
    { emoji: '😢', label: 'Mélancolique', color: '#BFDBFE', playlist: 'Slow & Chill Vibes' },
    { emoji: '💪', label: 'Motivé', color: '#BBF7D0', playlist: 'Workout Power Mix' },
    { emoji: '😤', label: 'Stressé', color: '#FED7AA', playlist: 'Zen & Lofi Beats' },
    { emoji: '🥰', label: 'Amoureux', color: '#FBCFE8', playlist: 'Love Songs Forever' }
];


const playlists = {

    'Bangers & Summer Hits': [
        'Dua Lipa - Levitating',
        'Pharrell Williams - Happy',
        'Katy Perry - Roar'
    ],

    'Slow & Chill Vibes': [
        'Adele - Easy On Me',
        'Lewis Capaldi - Someone You Loved',
        'Ed Sheeran - Perfect'
    ],

    'Workout Power Mix': [
        'Imagine Dragons - Believer',
        'Eminem - Lose Yourself',
        'The Weeknd - Blinding Lights'
    ],

    'Zen & Lofi Beats': [
        'Coldplay - Paradise',
        'Billie Eilish - Ocean Eyes',
        'JVKE - Golden Hour'
    ],

    'Love Songs Forever': [
        'Ed Sheeran - Thinking Out Loud',
        'John Legend - All Of Me',
        'Bruno Mars - Just The Way You Are'
    ]

};


let moodButtons = document.getElementById("mood-buttons");

let moodCount = 0;

let moodCounter = document.getElementById("mood-count");

let playlistTitle = document.getElementById("playlist-title");

let playlist = document.getElementById("playlist");

let playlistSection = document.getElementById("playlist-section");


moods.forEach(function(mood) {

    let btn = document.createElement("button");

    btn.textContent = mood.emoji + " " + mood.label;

    btn.style.backgroundColor = mood.color;

    btn.setAttribute("data-playlist", mood.playlist);

    btn.setAttribute("aria-label", "Humeur " + mood.label);


    btn.addEventListener("click", function() {

        moodCount++;

        moodCounter.textContent = moodCount;

        if (moodCount > 5) {
            console.log("Tu changes d'humeur beaucoup aujourd'hui ! 🎭");
        }


        let buttons = moodButtons.querySelectorAll("button");

        buttons.forEach(function(button) {
            button.classList.remove("selected");
        });

        btn.classList.add("selected");


        let playlistName = btn.getAttribute("data-playlist");

        playlistTitle.textContent = "🎶 Ta playlist : " + playlistName;

        playlist.innerHTML = "";

        let songs = playlists[playlistName];


        songs.forEach(function(song) {

            let li = document.createElement("li");

            let span = document.createElement("span");

            span.textContent = song;


            let deleteBtn = document.createElement("button");

            deleteBtn.textContent = "✕";

            deleteBtn.addEventListener("click", function() {
                li.remove();
            });


            li.appendChild(span);

            li.appendChild(deleteBtn);

            playlist.appendChild(li);

        });


        playlistSection.classList.remove("hidden");

    });


    moodButtons.appendChild(btn);

});


let songInput = document.getElementById("song-input");

let addBtn = document.getElementById("add-btn");

let feedbackMsg = document.getElementById("feedback-msg");

addBtn.addEventListener("click", function() {

    let song = songInput.value.trim();

    if (song !== "") {

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.textContent = song;


        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "✕";

        deleteBtn.addEventListener("click", function() {
            li.remove();
        });


        li.appendChild(span);

        li.appendChild(deleteBtn);

        playlist.appendChild(li);

        songInput.value = "";

        feedbackMsg.textContent = "Chanson ajoutée avec succès ! 🎵";

        feedbackMsg.style.color = "green";

    } else {

        feedbackMsg.textContent = "Veuillez saisir une chanson !";

        feedbackMsg.style.color = "red";

    }


    setTimeout(function() {
        feedbackMsg.textContent = "";
    }, 3000);

});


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


    if (found === 0) {

        feedbackMsg.textContent = "Aucune chanson trouvée 😢";

        feedbackMsg.style.color = "red";

    } else {

        feedbackMsg.textContent = "";

    }

});


let surpriseBtn = document.getElementById("surprise-btn");

surpriseBtn.addEventListener("click", function() {

    let randomIndex = Math.floor(Math.random() * moods.length);

    let buttons = moodButtons.querySelectorAll("button");

    buttons[randomIndex].click();

});
