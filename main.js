/**
 * Holi Celebration - Premium Version
 * Handles typewriter effects, floating icons, and interactive paint splashes.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Configuration & Constants
    const HOLI_COLORS = ["#ff006e", "#8338ec", "#3a86ff", "#ffbe0b", "#fb5607"];

    const SONGS = {
        balam: {
            audio: 'Balam Pichkari.mp3',
            title: 'Balam Pichkari',
            background: 'Balam pichkari.jpg',
            lyrics: [
                "Balam pichkari jo tune mujhe maari 🎶",
                "Toh seedhi saadhi chhori sharabi ho gayi 🍷",
                "Jeans pehan ke jo tune maara thumka 💃",
                "Toh lattoo padosan ki bhabhi ho gayi 😄",
                "Itna maza kyun aa raha hai ✨",
                "Tune hawa mein bhaang milaya 🍃",
                "Duguna nasha kyun ho raha hai 😵‍💫",
                "Aankhon se meetha tune khilaya 🍬",
                "Teri malmal ki kurti gulaabi ho gayi 🌸",
                "Manchali chaal kaise nawabi ho gayi 👑"
            ]
        },
        laal: {
            audio: 'Mera Naam Ishq.mp3',
            title: 'Laal Ishq',
            background: 'Holi outlook.png',
            lyrics: [
                "Ye laal ishq, ye malaal ishq ❤️",
                "Ye aib ishq, ye baair ishq ✨",
                "Mera naam ishq, tera naam ishq 🌹",
                "Mera naam, tera naam, mera naam ishq 🎶",
                "Tujh sang baair lagaya aisa ⚔️",
                "Raha na main phir apne jaisa 🌫️",
                "Apna naam badal doon 🏷️",
                "Ya tera naam chhupa loon 🤫",
                "Ya chhod ke saari aag 🔥",
                "Main vairaag utha loon 🧘"
            ]
        }
    };

    const lyricsEl = document.getElementById("lyrics");
    const musicBtns = document.querySelectorAll(".music-btn");
    const bgEl = document.querySelector('.mesh-bg');

    let currentSongKey = 'balam';
    let lineIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typewriterSpeed = 100;

    // Audio Object
    const audioPlayer = new Audio();
    audioPlayer.loop = true;

    // 2. Typewriter Effect
    function typeWriter() {
        if (!lyricsEl) return;

        const currentLyrics = SONGS[currentSongKey].lyrics;
        const currentLine = currentLyrics[lineIndex];

        if (!isDeleting && charIndex < currentLine.length) {
            lyricsEl.textContent = currentLine.substring(0, charIndex + 1);
            charIndex++;
            typewriterSpeed = 100;
        } else if (isDeleting && charIndex > 0) {
            lyricsEl.textContent = currentLine.substring(0, charIndex - 1);
            charIndex--;
            typewriterSpeed = 50;
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                lineIndex = (lineIndex + 1) % currentLyrics.length;
            }
            typewriterSpeed = isDeleting ? 2000 : 500;
        }

        setTimeout(typeWriter, typewriterSpeed);
    }

    // 3. Floating Icons Animation
    function createFloatingIcon() {
        const icons = ["💖", "🌈", "🎨", "✨", "🌸", "🎈", "💝"];
        const icon = document.createElement("div");
        icon.classList.add("floating-icon");
        icon.innerHTML = icons[Math.floor(Math.random() * icons.length)];

        const startX = Math.random() * 100;
        const size = Math.random() * 20 + 20;
        const duration = Math.random() * 4 + 6;

        icon.style.left = `${startX}vw`;
        icon.style.fontSize = `${size}px`;
        icon.style.animationDuration = `${duration}s`;
        icon.style.color = HOLI_COLORS[Math.floor(Math.random() * HOLI_COLORS.length)];
        icon.style.filter = `blur(${Math.random() * 1.5}px)`;

        document.body.appendChild(icon);
        setTimeout(() => icon.remove(), duration * 1000);
    }

    // 4. Paint Splash Effect
    function createSplash(x, y) {
        const splash = document.createElement("div");
        splash.classList.add("splash");

        const size = Math.random() * 30 + 20;
        splash.style.width = `${size}px`;
        splash.style.height = `${size}px`;
        splash.style.left = `${x}px`;
        splash.style.top = `${y}px`;
        splash.style.backgroundColor = HOLI_COLORS[Math.floor(Math.random() * HOLI_COLORS.length)];

        document.body.appendChild(splash);
        setTimeout(() => splash.remove(), 1000);
    }

    // Interactive Splashes
    document.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') {
            createSplash(e.clientX, e.clientY);
        }
    });

    // Auto periodic splashes
    setInterval(() => {
        createSplash(Math.random() * window.innerWidth, Math.random() * window.innerHeight);
    }, 2000);

    // 5. Music Control Integration
    musicBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const songKey = btn.getAttribute('data-song');

            if (currentSongKey === songKey && audioPlayer.src) {
                // Toggle play/pause for current song
                if (audioPlayer.paused) {
                    audioPlayer.play().catch(err => console.log(err));
                    btn.querySelector('.btn-text').textContent = `⏸ Pause ${SONGS[songKey].title}`;
                } else {
                    audioPlayer.pause();
                    btn.querySelector('.btn-text').textContent = `🎵 Play ${SONGS[songKey].title}`;
                }
            } else {
                // Switch to new song
                // 1. Reset old button
                const oldBtn = document.querySelector(`.music-btn.active-song`);
                if (oldBtn) {
                    const oldKey = oldBtn.getAttribute('data-song');
                    oldBtn.classList.remove('active-song');
                    oldBtn.querySelector('.btn-text').textContent = `🎵 Play ${SONGS[oldKey].title}`;
                }

                // 2. Set new song state
                currentSongKey = songKey;
                btn.classList.add('active-song');
                btn.querySelector('.btn-text').textContent = `⏸ Pause ${SONGS[songKey].title}`;

                // 3. Load and Play local audio
                audioPlayer.src = SONGS[songKey].audio;
                audioPlayer.play().catch(err => {
                    console.log("Auto-play blocked or file not found:", err);
                });

                // 4. Update Background
                if (bgEl) {
                    bgEl.style.backgroundImage = `url("${SONGS[songKey].background}")`;
                }

                // 5. Reset lyrics
                lineIndex = 0;
                charIndex = 0;
                isDeleting = false;
                lyricsEl.textContent = "";
            }
        });
    });

    // 6. Custom Personalization Handling
    const toggleUploadBtn = document.getElementById('toggleUpload');
    const uploadTray = document.getElementById('uploadTray');
    const imageUpload = document.getElementById('imageUpload');
    const audioUpload = document.getElementById('audioUpload');

    toggleUploadBtn.addEventListener('click', () => {
        uploadTray.classList.toggle('hidden');
    });

    // Image Upload Handling
    imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (bgEl) {
                    bgEl.style.backgroundImage = `url("${event.target.result}")`;
                }
            };
            reader.readAsDataURL(file);
        }
    });

    // Audio Upload Handling
    audioUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);

            // Add custom song to SONGS object if it doesn't exist
            if (!SONGS.custom) {
                SONGS.custom = {
                    title: 'Your Music',
                    audio: url,
                    background: null, // Keep existing or user uploaded background
                    lyrics: [
                        "Happy Holi! 🌈",
                        "Celebrate with your own vibes ✨",
                        "May your life be full of colors 🎨",
                        "Enjoy the festival of love ❤️",
                        "Feel the rhythm of joy 🎶"
                    ]
                };

                // Add a button for the custom song
                const customBtn = document.createElement('button');
                customBtn.className = 'music-btn';
                customBtn.setAttribute('data-song', 'custom');
                customBtn.innerHTML = `<span class="btn-text">🎵 Play Your Music</span>`;

                // Re-bind click event (simplified: just append and bind)
                document.querySelector('.music-controls').appendChild(customBtn);

                customBtn.addEventListener('click', () => {
                    // Reuse existing switch logic (manually triggered here for simplicity)
                    const songKey = 'custom';

                    // Same logic as line 141-181
                    if (currentSongKey === songKey && audioPlayer.src) {
                        if (audioPlayer.paused) {
                            audioPlayer.play().catch(err => console.log(err));
                            customBtn.querySelector('.btn-text').textContent = `⏸ Pause Your Music`;
                        } else {
                            audioPlayer.pause();
                            customBtn.querySelector('.btn-text').textContent = `🎵 Play Your Music`;
                        }
                    } else {
                        // Reset other buttons
                        document.querySelectorAll('.music-btn').forEach(b => {
                            b.classList.remove('active-song');
                            const key = b.getAttribute('data-song');
                            if (key && SONGS[key]) {
                                b.querySelector('.btn-text').textContent = `🎵 Play ${SONGS[key].title}`;
                            }
                        });

                        currentSongKey = songKey;
                        customBtn.classList.add('active-song');
                        customBtn.querySelector('.btn-text').textContent = `⏸ Pause Your Music`;

                        audioPlayer.src = SONGS.custom.audio;
                        audioPlayer.play().catch(err => console.log(err));

                        lineIndex = 0;
                        charIndex = 0;
                        isDeleting = false;
                        lyricsEl.textContent = "";
                    }
                });
            } else {
                // Update existing custom audio
                SONGS.custom.audio = url;
                if (currentSongKey === 'custom') {
                    audioPlayer.src = url;
                    audioPlayer.play();
                }
            }
        }
    });

    // Initializations
    typeWriter();
    setInterval(createFloatingIcon, 500);
});
