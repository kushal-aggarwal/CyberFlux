document.addEventListener("DOMContentLoaded", () => {

const preload = new Image();
preload.src = "./ui/volume-zero-btn.png";

const fs = require("fs");
const songFiles = fs.readdirSync("./songs")
.filter(file => file.endsWith(".mp3"));
const songs = songFiles.map(file => {
    const songName = file.replace(".mp3", "");

    return {
        title: songName,
        file: `songs/${file}`,
        image: `songs/${songName}.png`
    };
});

function formatDuration(duration) {
    const minutes = Math.floor(duration / 60);
    let seconds = Math.floor(duration % 60);

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    return minutes + ":" + seconds;
}

function randIndex() {
    return Math.floor(Math.random() * songs.length);
 }

function createSongRow(song, index) {
    const row = document.createElement("div");

    row.classList.add("song-container");
    row.dataset.title = song.title.toLowerCase();

    const image = document.createElement("img");
    image.classList.add("song-row-image");
    image.src = song.image;
    row.appendChild(image);

    const title = document.createElement("span");
    title.classList.add("song-row-title");
    title.textContent = song.title;
    row.appendChild(title);

    const duration = document.createElement("span");
    duration.classList.add("song-row-duration");
    duration.textContent = "0:00";

    const tempAudio = new Audio(song.file);

    tempAudio.addEventListener("loadedmetadata",() => {
        duration.textContent = formatDuration(tempAudio.duration);
        }
    );

    row.appendChild(duration);
    row.addEventListener("click", () => {
    currentSongIndex = index;
    updatePlayer();

    audioPlayer.play();
    playPauseButton.style.backgroundImage = 'url("./ui/pause.png")';

    playerScreen.classList.remove("player-hidden-left");
    songListScreen.classList.remove("song-list-visible");
    isSongListOpen = false;

});
    return row;
}

const songList = document.getElementById("song-list");

songs.forEach((song, index) => {
    const row = createSongRow(song, index);
    songList.appendChild(row);
});

let currentSongIndex = 0;
let shuffleEnabled = false;
let repeatEnabled = false;
let previousVolume = 1;
let isSongListOpen = false;

const audioPlayer = document.getElementById("audio-player");
const audioSource = document.getElementById("audio-source");
const volumeButton = document.getElementById("volume-btn");
const volumeSlider = document.getElementById("volume-slider");
const volumeContainer = document.querySelector(".volume-container");
const volumeSliderContainer = document.querySelector(".volume-slider-container");
const playerScreen = document.getElementById("player-screen");
const songListScreen = document.getElementById("song-list-screen");
const backButton = document.getElementById("back-to-player");
const songSearch = document.getElementById("song-search");
const clearBtn = document.getElementById("clear-search");
const currentImage = document.getElementById("song-image-current");
const nextImage = document.getElementById("song-image-next");
const songTitle = document.getElementById("song-title");
const menuButton = document.getElementById("menu-btn");
const currentTimeDisplay = document.getElementById("current-time");
const totalTimeDisplay = document.getElementById("total-time");
const progressBar = document.getElementById("progress-bar");
const prevButton = document.getElementById("prev-btn");
const playPauseButton = document.getElementById("play-pause-btn");
const nextButton = document.getElementById("next-btn");
const shuffleButton = document.getElementById("shuffle-btn");
const repeatButton = document.getElementById("repeat-btn");

volumeButton.addEventListener("mouseenter", () => {
    volumeSliderContainer.classList.add("volume-open");
});

volumeContainer.addEventListener("mouseleave", () => {
    volumeSliderContainer.classList.remove("volume-open");
});

function updateVolumeUI() {
    const volumePercent = volumeSlider.value * 100;

    document.getElementById("volume-fill").style.width = `${volumePercent}%`;

    const sliderWidth = 140;
    const thumbWidth = 20;

    const thumbPosition = volumeSlider.value *(sliderWidth - thumbWidth);

    document.getElementById("volume-thumb").style.left = `${thumbPosition}px`;
    }

updateVolumeUI();

const savedSongIndex = localStorage.getItem("currentSongIndex");

if(savedSongIndex !== null){
    currentSongIndex = parseInt(savedSongIndex);
    updatePlayer();
}

const savedPlaybackPosition = localStorage.getItem("playbackPosition");

if(savedPlaybackPosition !== null){
    audioPlayer.addEventListener("loadedmetadata",() => {
        audioPlayer.currentTime = parseFloat(savedPlaybackPosition);
    }, { once:true }
    );
}

const savedVolume = localStorage.getItem("volume");

if(savedVolume !== null){
    volumeSlider.value = savedVolume;
    audioPlayer.volume = savedVolume;
    updateVolumeUI();
}

volumeSlider.addEventListener("input",() => {
    audioPlayer.volume = volumeSlider.value;

    const volumePercent = volumeSlider.value * 100;

    localStorage.setItem("volume",volumeSlider.value);

    document.getElementById("volume-fill").style.width = `${volumePercent}%`;

    const sliderWidth = 140;
    const thumbWidth = 20;

    const thumbPosition = volumeSlider.value *(sliderWidth - thumbWidth);

    document.getElementById("volume-thumb").style.left = `${thumbPosition}px`;});

volumeButton.addEventListener("click",() => {
    if(audioPlayer.volume > 0) {
        previousVolume = audioPlayer.volume;
        audioPlayer.volume = 0;
        volumeSlider.value = 0;
        volumeButton.style.backgroundImage= 'url("./ui/volume-zero-btn.png")';
        updateVolumeUI();
    }

    else {
        audioPlayer.volume = previousVolume;
        volumeSlider.value = previousVolume;
        volumeButton.style.backgroundImage= 'url("./ui/volume-non-zero-btn.png")';
        updateVolumeUI();
    }
});

shuffleButton.addEventListener("click",() => {
    shuffleEnabled=!shuffleEnabled;
    shuffleButton.classList.toggle("shuffle-active");
});

repeatButton.addEventListener("click",() => {
    repeatEnabled=!repeatEnabled;
    repeatButton.classList.toggle("repeat-active");
});

songSearch.addEventListener("input", () => {
    const searchText = songSearch.value.toLowerCase();
    const rows = document.querySelectorAll(".song-container");

    rows.forEach(row => {
        if (row.dataset.title.includes(searchText)) {
            row.style.display = "flex";
        }
        
        else {
            row.style.display = "none";
        }
    });
});

menuButton.addEventListener("click", () => {
    if(isSongListOpen) {
        playerScreen.classList.remove("player-hidden-left");
        songListScreen.classList.remove("song-list-visible");
        isSongListOpen = false;
    }

    else {
        playerScreen.classList.add("player-hidden-left");
        songListScreen.classList.add("song-list-visible");
        isSongListOpen = true;

        const rows = document.querySelectorAll(".song-container");
        const currentRow = rows[currentSongIndex];

        songList.scrollTo({
            top: currentRow.offsetTop - 80,
            behavior:"smooth"
        });
    }
});

backButton.addEventListener("click", () => {
    playerScreen.classList.remove("player-hidden-left");
    songListScreen.classList.remove("song-list-visible");
    isSongListOpen = false;
});

clearBtn.addEventListener("click", () => {
    songSearch.value = "";
    songSearch.dispatchEvent(
    new Event("input"));
});

function updatePlayer() {
    const currentSong = songs[currentSongIndex];
    songTitle.textContent = currentSong.title;
    audioSource.src = currentSong.file;
    audioPlayer.load();
    progressBar.value = 0;
    const rows = document.querySelectorAll(".song-container");

    rows.forEach(row => {
    row.classList.remove("active-song");
    });

    rows[currentSongIndex].classList.add("active-song");
    }

audioPlayer.addEventListener("loadedmetadata",() => {
    totalTimeDisplay.textContent = formatDuration(audioPlayer.duration);
    }
);

document.addEventListener("keydown",(event) => {
    if (document.activeElement === songSearch) {
        return;
    }

    if (event.key === " ") {
        event.preventDefault();
        playPauseButton.click();
    }

    if (event.key.toLowerCase() === "m") {
        event.preventDefault();
        volumeButton.click();
        }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        nextButton.click();
        }

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        prevButton.click();
        }

    if (event.key.toLowerCase() === "j") {
        event.preventDefault();

        if (audioPlayer.currentTime <= 5) {
            audioPlayer.currentTime = 0;
            }
            
        else {
            audioPlayer.currentTime -= 5;
        }
        }

    if (event.key.toLowerCase() === "l") {
        event.preventDefault();

        if (audioPlayer.duration - audioPlayer.currentTime <= 5) {
            audioPlayer.currentTime = audioPlayer.duration;
            }
            
        else {
            audioPlayer.currentTime += 5;
        }
    }
});

function animateSongImage(newImageSrc, direction) {
    nextImage.src = newImageSrc;
    nextImage.style.transition = "none";

    if(direction === "next"){
        nextImage.style.transform = "translateX(100%)";
    }

    else{
    nextImage.style.transform = "translateX(-100%)";
    }

    void nextImage.offsetWidth;
    nextImage.style.transition = "";

    requestAnimationFrame(() => {
        if(direction === "next") {
            currentImage.style.transform = "translateX(-100%)";
            nextImage.style.transform = "translateX(0%)";
        }

        else {
            currentImage.style.transform = "translateX(100%)";
            nextImage.style.transform = "translateX(0%)";
        }
        
        currentImage.style.opacity = "1";
        nextImage.style.opacity = "1";
    });

    const handleTransitionEnd = () => {
        currentImage.src = newImageSrc;
        currentImage.style.zIndex = "1";
        nextImage.style.zIndex = "2";
        currentImage.style.transition = "none";
        currentImage.style.transform = "translateX(0%)";
        currentImage.style.opacity = "1";
        nextImage.style.transition = "none";

        if(direction === "next") {
            nextImage.style.transform = "translateX(100%)";
        }

        else {
            nextImage.style.transform = "translateX(-100%)";
        }

        nextImage.style.opacity = "0";
        void currentImage.offsetWidth;
        void nextImage.offsetWidth;
        currentImage.style.transition = "";
        nextImage.style.transition = "";
        nextImage.removeEventListener("transitionend", handleTransitionEnd);
    };

    nextImage.addEventListener("transitionend", handleTransitionEnd);
}

playPauseButton.addEventListener("click", () => {
    if (audioPlayer.paused) {
        audioPlayer.play();
        playPauseButton.style.backgroundImage = 'url("./ui/pause.png")';
        }
        
    else {
        audioPlayer.pause();
        playPauseButton.style.backgroundImage = 'url("./ui/play.png")';
        }
    });

nextButton.addEventListener("click", () => {
    if(shuffleEnabled) {
        while(true) {
            let randInd=randIndex();
            if(randInd!==currentSongIndex) {
                 currentSongIndex=randInd;
                 break; 
            }
        }
    }

    else {
         currentSongIndex++;
        if (currentSongIndex >= songs.length) {
            currentSongIndex = 0;
        }
    }
        
    if(repeatEnabled) {
        repeatEnabled=!repeatEnabled;
        repeatButton.classList.toggle("repeat-active");
    }

    animateSongImage(songs[currentSongIndex].image, "next");
    updatePlayer();

    localStorage.setItem("currentSongIndex", currentSongIndex);
    audioPlayer.play();
    playPauseButton.style.backgroundImage = 'url("./ui/pause.png")';
});

prevButton.addEventListener("click", () => {
    if(shuffleEnabled) {
        while(true) {
            let randInd=randIndex();
            if(randInd!==currentSongIndex) {
                 currentSongIndex=randInd;
                 break; 
            }
        }
    }

    else {
        currentSongIndex--;

        if (currentSongIndex < 0) {
            currentSongIndex = songs.length - 1;
         }
    }

        if(repeatEnabled) {
            repeatEnabled=!repeatEnabled;
            repeatButton.classList.toggle("repeat-active");
        }

    animateSongImage(songs[currentSongIndex].image,"prev");
        updatePlayer();

    localStorage.setItem("currentSongIndex",currentSongIndex);

    audioPlayer.play();
    playPauseButton.style.backgroundImage = 'url("./ui/pause.png")';
});

audioPlayer.addEventListener("timeupdate", () => {
    currentTimeDisplay.textContent = formatDuration(audioPlayer.currentTime);
    const progress = (audioPlayer.currentTime /audioPlayer.duration) * 100;
    progressBar.value = progress;
    localStorage.setItem("playbackPosition",audioPlayer.currentTime);

    document.getElementById("progress-fill").style.width = `${progress}%`;
document.getElementById("progress-thumb").style.left = `${progress}%`;
});

progressBar.addEventListener("input", () => {
    audioPlayer.currentTime = (progressBar.value / 100) * audioPlayer.duration;
});

audioPlayer.addEventListener("ended", () => {
    if(repeatEnabled) {
        audioPlayer.currentTime=0;
        audioPlayer.play();
    }

    else {
        currentSongIndex++;

        if (currentSongIndex >= songs.length) {
            currentSongIndex = 0;
        }

        updatePlayer();
        audioPlayer.play();
    }
});

updatePlayer();
currentImage.src = songs[currentSongIndex].image;

});

document.getElementById("minimize").addEventListener("click", () => {
    win.minimize();
});

document.getElementById("close").addEventListener("click", () => {
    window.close();
});

const electron = require("@electron/remote");
const win = electron.getCurrentWindow();