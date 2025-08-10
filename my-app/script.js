function search() {
  playClickSound();
  showLoading();
  const input = document.getElementById("search-input").value.trim();
  if (input) {
    setTimeout(() => {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(input)}`;
    }, 600);
  }
}

function feelingLucky() {
  playClickSound();
  showLoading();
  const input = document.getElementById("search-input").value.trim();
  if (input) {
    setTimeout(() => {
      window.location.href = `https://www.google.com/search?btnI=1&q=${encodeURIComponent(input)}`;
    }, 600);
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  const icon = document.querySelector(".theme-toggle");
  icon.textContent = document.body.classList.contains("dark") ? "☀️" : "🧠";
}

function startVoice() {
  playClickSound();
  if (!("webkitSpeechRecognition" in window)) {
    alert("Your browser does not support voice search.");
    return;
  }

  const recognition = new webkitSpeechRecognition();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    document.getElementById("search-input").value = transcript;

    // ✅ Auto search if it starts with "search"
    if (transcript.toLowerCase().startsWith("search ")) {
      const command = transcript.slice(7).trim();
      setTimeout(() => {
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(command)}`;
      }, 800);
    }
  };

  recognition.onerror = function (event) {
    alert("Voice search error: " + event.error);
  };
}

function playClickSound() {
  const sound = document.getElementById("click-sound");
  if (sound) sound.play();
}

function showLoading() {
  const bar = document.getElementById("loading-bar");
  bar.style.width = "0%";
  setTimeout(() => {
    bar.style.width = "100%";
  }, 50);
}
