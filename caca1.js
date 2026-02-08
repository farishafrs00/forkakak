// Envelope Opening Functionality
function initEnvelope() {
  const envelope = document.querySelector('.envelope');
  const envelopeScreen = document.querySelector('.envelope-screen');
  const letterScreen = document.querySelector('.letter-screen');
  const musicPlayer = document.querySelector('.music-player');
  const closeLetterBtn = document.getElementById('close-letter');
  
  // Open envelope when clicked
  envelope.addEventListener('click', openEnvelope);
  
  // Also allow clicking anywhere on the envelope container
  document.querySelector('.envelope-container').addEventListener('click', function(e) {
    // Only open if not clicking on specific child elements that have their own handlers
    if (!e.target.closest('.envelope-message') && !e.target.closest('.open-instruction')) {
      openEnvelope();
    }
  });
  
  // Function to open the envelope
  function openEnvelope() {
    // Add open class to envelope for animation
    envelope.classList.add('open');
    
    // Play opening sound
    playEnvelopeSound();
    
    // Wait for envelope animation to complete, then show letter
    setTimeout(() => {
      // Hide envelope screen
      envelopeScreen.classList.remove('active');
      envelopeScreen.classList.add('hidden');
      
      // Show letter screen
      letterScreen.classList.add('active');
      
      // Show music player
      musicPlayer.classList.add('active');
      
      // Try to start music automatically
      try {
        const audio = document.getElementById('bg-music');
        audio.play().then(() => {
          document.getElementById('play-btn').style.display = 'none';
          document.getElementById('pause-btn').style.display = 'flex';
        }).catch(e => {
          console.log("Music auto-play prevented, user needs to click play button");
        });
      } catch (e) {
        console.log("Music error:", e);
      }
    }, 1000); // Wait for envelope opening animation
  }
  
  // Close letter and return to envelope
  closeLetterBtn.addEventListener('click', function() {
    // Hide letter screen
    letterScreen.classList.remove('active');
    
    // Hide music player
    musicPlayer.classList.remove('active');
    
    // Reset envelope
    envelope.classList.remove('open');
    
    // Show envelope screen after a short delay
    setTimeout(() => {
      envelopeScreen.classList.remove('hidden');
      envelopeScreen.classList.add('active');
    }, 500);
  });
  
  // Function to play envelope opening sound
  function playEnvelopeSound() {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      // Create a pleasant "unfolding" sound
      oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
      oscillator.frequency.exponentialRampToValueAtTime(659.25, audioContext.currentTime + 0.5); // E5
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.8);
    } catch (e) {
      // Audio context not supported or failed, just continue silently
    }
  }
  
  // Add pulsing effect to envelope periodically
  setInterval(() => {
    if (!envelope.classList.contains('open')) {
      envelope.style.transform = 'scale(1.03)';
      setTimeout(() => {
        if (!envelope.classList.contains('open')) {
          envelope.style.transform = 'scale(1)';
        }
      }, 300);
    }
  }, 4000);
}

// Background Music Controls
function initMusicPlayer() {
  const audio = document.getElementById('bg-music');
  const playBtn = document.getElementById('play-btn');
  const pauseBtn = document.getElementById('pause-btn');
  const muteBtn = document.getElementById('mute-btn');
  const volumeSlider = document.getElementById('volume-slider');
  
  // Set initial volume
  audio.volume = volumeSlider.value / 100;
  
  // Play button click
  playBtn.addEventListener('click', function() {
    audio.play();
    playBtn.style.display = 'none';
    pauseBtn.style.display = 'flex';
    createMusicNotes();
  });
  
  // Pause button click
  pauseBtn.addEventListener('click', function() {
    audio.pause();
    pauseBtn.style.display = 'none';
    playBtn.style.display = 'flex';
  });
  
  // Mute button click
  muteBtn.addEventListener('click', function() {
    if (audio.muted) {
      audio.muted = false;
      muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
      volumeSlider.disabled = false;
    } else {
      audio.muted = true;
      muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
      volumeSlider.disabled = true;
    }
  });
  
  // Volume slider change
  volumeSlider.addEventListener('input', function() {
    audio.volume = this.value / 100;
    
    // Update mute button icon based on volume level
    if (audio.volume === 0) {
      muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
      audio.muted = true;
    } else {
      muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
      audio.muted = false;
    }
  });
  
  // Create floating music notes when music plays
  function createMusicNotes() {
    if (!audio.paused) {
      const note = document.createElement('div');
      note.className = 'music-note';
      note.innerHTML = '<i class="fas fa-music"></i>';
      
      // Random position around music player
      const musicPlayer = document.querySelector('.music-player');
      const rect = musicPlayer.getBoundingClientRect();
      const x = rect.left + Math.random() * rect.width;
      const y = rect.bottom;
      
      note.style.left = x + 'px';
      note.style.top = y + 'px';
      
      document.body.appendChild(note);
      
      // Remove note after animation
      setTimeout(() => {
        note.remove();
      }, 1500);
      
      // Create another note after a random delay if music is still playing
      if (!audio.paused) {
        setTimeout(createMusicNotes, 500 + Math.random() * 1000);
      }
    }
  }
  
  // Create music notes periodically when audio is playing
  audio.addEventListener('play', function() {
    setTimeout(createMusicNotes, 1000);
  });
}

// Heart burst animation when clicking the love button
function initLoveButton() {
  const heartButton = document.querySelector('.heart-click');
  const loveButton = document.querySelector('.love-button');
  
  // Create a burst of hearts when the button is clicked
  heartButton.addEventListener('click', function(e) {
    e.stopPropagation();
    createHeartBurst(e.clientX, e.clientY);
  });
  
  // Also allow clicking on the whole button area
  loveButton.addEventListener('click', function(e) {
    createHeartBurst(e.clientX, e.clientY);
  });
  
  // Function to create a burst of hearts
  function createHeartBurst(x, y) {
    const colors = ['#e91e63', '#ff4081', '#f06292', '#ff80ab', '#ffb6c1'];
    
    // Create 8 hearts in a burst pattern
    for (let i = 0; i < 8; i++) {
      const heart = document.createElement('div');
      heart.innerHTML = '<i class="fas fa-heart"></i>';
      heart.style.position = 'fixed';
      heart.style.left = (x - 10) + 'px';
      heart.style.top = (y - 10) + 'px';
      heart.style.fontSize = '1.2rem';
      heart.style.color = colors[i % colors.length];
      heart.style.pointerEvents = 'none';
      heart.style.zIndex = '1000';
      heart.style.opacity = '0.9';
      
      document.body.appendChild(heart);
      
      // Random angle for each heart
      const angle = (i * 45) * (Math.PI / 180);
      const distance = 80 + Math.random() * 40;
      
      // Animate the heart
      const animation = heart.animate([
        {
          transform: `translate(0, 0) scale(1)`,
          opacity: 1
        },
        {
          transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0.3)`,
          opacity: 0
        }
      ], {
        duration: 1000,
        easing: 'ease-out'
      });
      
      // Remove the heart after animation
      animation.onfinish = () => {
        heart.remove();
      };
    }
    
    // Play a gentle heart sound
    playHeartSound();
  }
  
  // Function to play a gentle heart sound
  function playHeartSound() {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 523.25; // C5 note
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
      // Audio context not supported or failed, just continue silently
    }
  }
  
  // Add subtle random movement to floating hearts
  const floatingHearts = document.querySelectorAll('.floating-hearts .heart');
  floatingHearts.forEach(heart => {
    // Add slight random variations to animation
    const randomDuration = 15 + Math.random() * 10;
    const randomDelay = Math.random() * 5;
    heart.style.animationDuration = `${randomDuration}s`;
    heart.style.animationDelay = `-${randomDelay}s`;
  });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initEnvelope();
  initMusicPlayer();
  initLoveButton();
  
  // Add a welcome message in console
  console.log("A heartfelt letter for Kakak awaits 💖");
  console.log("Click the envelope to open the letter!");
});