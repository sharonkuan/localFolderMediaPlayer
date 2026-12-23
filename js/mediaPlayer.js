const folderInput = document.getElementById("folderInput");
const mediaPlayer = document.getElementById("mediaPlayer");
const playlistEl = document.getElementById("playlist");
const nowPlayingEl = document.getElementById("nowPlaying");

let mediaFiles = [];
let currentIndex = 0;

// 1. Handle folder selection
folderInput.addEventListener("change", (event) => {
  const files = Array.from(event.target.files);

  // Filter only media files and sort them alphabetically and ignore casing
  mediaFiles = files
    .filter((file) => /\.(mp3|mp4)$/i.test(file.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  renderPlaylist();

  if (mediaFiles.length > 0) {
    playTrack(0);
  } else {
    nowPlayingEl.textContent = "No media files found in that folder.";
  }
});

document.getElementById("filePicker")?.addEventListener("change", (event) => {
  mediaFiles = Array.from(event.target.files)
    .filter((file) => /\.(mp3|mp4)$/i.test(file.name))
    .sort((a, b) => a.name.localeCompare(b.name));
  renderPlaylist();
  if (mediaFiles.length > 0) playTrack(0);
});

// 2. Build the clickable list
function renderPlaylist() {
  playlistEl.innerHTML = "";
  mediaFiles.forEach((file, index, duration) => {
    const li = document.createElement("li");
    li.textContent = file.name;
    li.length = file.duration;
    li.addEventListener("click", () => playTrack(index, duration));
    playlistEl.appendChild(li);
  });
}

// 3. Load and play a specific track
function playTrack(index) {
    currentIndex = index;

    const file = mediaFiles[currentIndex];

    const fileURL = URL.createObjectURL(file);

    mediaPlayer.src = fileURL;

    nowPlayingEl.textContent =
        `Loading media ${currentIndex + 1}: ${file.name}`;

    mediaPlayer.play();

    document.querySelectorAll("#playlist li").forEach((li, i) => {
        li.classList.toggle("active", i === currentIndex);
    });
}

const loopCheckbox = document.getElementById("loopCheckbox");

// 4. Automatically play the next song when the current one ends
mediaPlayer.addEventListener("ended", () => {
  if (currentIndex + 1 < mediaFiles.length) {
    playTrack(currentIndex + 1);
  } else if (loopCheckbox.checked && mediaFiles.length > 0) {
    playTrack(0); // Restart from the first song
  }
});

function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

mediaPlayer.addEventListener("loadedmetadata", () => {
  const durationSeconds = mediaPlayer.duration;

  if (!Number.isFinite(durationSeconds)) {
    return;
  }

  const formattedDuration = formatDuration(durationSeconds);

  nowPlayingEl.textContent =
    `Playing media ${currentIndex + 1}: ` +
    `${mediaFiles[currentIndex].name} | Duration: ` +
    `${durationSeconds.toFixed(2)} seconds (${formattedDuration})`;
});

// Clear both buttons' file text after a selection
const inputs = document.querySelectorAll('input[type="file"]');

inputs.forEach((input) => {
  input.addEventListener("change", () => {
    inputs.forEach((i) => (i.value = ""));
  });
});