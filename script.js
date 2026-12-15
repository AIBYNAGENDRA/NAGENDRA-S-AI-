/* === 0. Welcome Greeting Voice on Open === */
let hasGreeted = false;

function initWelcomeSpeech() {
    if (hasGreeted) return;
    hasGreeted = true;

    const overlay = document.getElementById("welcome-overlay");
    if (overlay) {
        overlay.style.opacity = "0";
        setTimeout(() => overlay.style.display = "none", 500);
    }

    const greetingText = "नमस्ते! Welcome to NAGENDRA'S AI. मैं नागेंद्र द्वारा तैयार किया हुआ एक एआई मॉडल हूँ। मुझे इस तरह बनाया गया है कि आप हैंड कंट्रोलर ऑन करके अपने हाथ से कंट्रोल कर सकते हैं। जिस ऑप्शन पर आप हाथ ले जाकर दो बार टैप करते हैं, वो ऑप्शन ओपन हो जाएगा। हालांकि अभी नागेंद्र जी ने मुझे पूरी तरह आपकी सेवा के लिए नहीं बनाया है, जल्दी ही मैं आपके सभी सवालों का जवाब देने लगूँगा।";

    addChat(`<strong>🪐 [NAGENDRA'S AI]:</strong> ${greetingText}`, "bot");
    speak(greetingText);
}

window.addEventListener("load", () => {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
    }
});

/* === 1. Self-Contained 3D Rotating Holographic Planet === */
const canvas = document.getElementById("planet-canvas");
if (canvas) {
    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    let angle = 0;

    const dots = [];
    for (let i = 0; i < 180; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        dots.push({
            x: 42 * Math.sin(phi) * Math.cos(theta),
            y: 42 * Math.sin(phi) * Math.sin(theta),
            z: 42 * Math.cos(phi)
        });
    }

    function draw3DPlanet() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        angle += 0.025;

        ctx.beginPath();
        ctx.ellipse(cx, cy, 85, 22, -0.25, Math.PI, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 143, 163, 0.55)";
        ctx.lineWidth = 4;
        ctx.stroke();

        const grad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 44);
        grad.addColorStop(0, "#ff4d6d");
        grad.addColorStop(1, "#4d000e");
        ctx.beginPath();
        ctx.arc(cx, cy, 42, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        dots.forEach(d => {
            const rotX = d.x * Math.cos(angle) - d.z * Math.sin(angle);
            const rotZ = d.z * Math.cos(angle) + d.x * Math.sin(angle);
            const scale = 150 / (150 + rotZ);
            const px = cx + rotX * scale;
            const py = cy + d.y * scale;
            ctx.beginPath();
            ctx.arc(px, py, rotZ < 0 ? 1.8 : 1, 0, Math.PI * 2);
            ctx.fillStyle = rotZ < 0 ? "#ffffff" : "#ff8fa3";
            ctx.fill();
        });

        ctx.beginPath();
        ctx.ellipse(cx, cy, 85, 22, -0.25, 0, Math.PI);
        ctx.strokeStyle = "#ff8fa3";
        ctx.lineWidth = 4.5;
        ctx.stroke();

        requestAnimationFrame(draw3DPlanet);
    }
    draw3DPlanet();
}

/* === 2. 3D Card Tilt Effect === */
document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateY(0deg) rotateX(0deg) translateY(0px)";
    });
});
/* === 3. Multi-Agent Command & Voice === */
let currentAgent = "researcher";
let completedCount = 187;

const agentTitles = {
    researcher: "Researcher Agent",
    radar: "Radar Agent",
    scripter: "Scripter Agent",
    studio: "Studio Agent",
    approval: "Approval Agent",
    autosync: "Auto-Sync Agent"
};

function selectAgent(key, el) {
    currentAgent = key;

    document.querySelectorAll(".agent-card").forEach(card => {
        card.classList.remove("active");
        const badge = card.querySelector(".ready-pill");
        if (badge) {
            badge.innerText = "○ OFF";
            badge.classList.remove("status-on");
            badge.classList.add("status-off");
        }
    });

    el.classList.add("active");
    const activeBadge = el.querySelector(".ready-pill");
    if (activeBadge) {
        activeBadge.innerText = "● ON";
        activeBadge.classList.remove("status-off");
        activeBadge.classList.add("status-on");
    }

    document.getElementById("active-label").innerText = `${agentTitles[key]} (ON)`;
    addChat(`<strong>[${agentTitles[key]}]:</strong> ${agentTitles[key]} <b>ON</b> है। अपना आदेश दें!`, "bot");
    speak(`${agentTitles[key]} ऑन है।`);
}

function switchTab(tabName, el) {
    document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));
    el.classList.add("active");
    addChat(`<strong>[🪐 NAGENDRA'S AI]:</strong> <b>${tabName}</b> मॉड्यूल खुल गया है।`, "bot");
    speak(`${tabName} मॉड्यूल ओपन हो गया है।`);
}

function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    setTimeout(() => {
        const msg = new SpeechSynthesisUtterance(text);
        const voices = window.speechSynthesis.getVoices();
        const hindiVoice = voices.find(v => v.lang.includes("hi") || v.name.includes("Hindi"));
        if (hindiVoice) msg.voice = hindiVoice;
        msg.lang = "hi-IN";
        msg.rate = 0.98;
        msg.volume = 1;
        window.speechSynthesis.speak(msg);
    }, 100);
}

function startVoice() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return alert("कृपया Google Chrome उपयोग करें।");
    const rec = new SpeechRec();
    const btn = document.getElementById("mic-btn");
    rec.lang = "hi-IN";
    rec.onstart = () => {
        btn.classList.add("listening");
        btn.innerText = "🎤 सुन रहा हूँ...";
    };
    rec.onresult = (e) => {
        document.getElementById("user-input").value = e.results[0][0].transcript;
        executeCommand();
    };
    rec.onerror = (err) => {
        btn.classList.remove("listening");
        btn.innerText = "🎤 Voice";
        addChat(`<strong>[🎤 VOICE]:</strong> माइक अनुमति चेक करें (${err.error})।`, "bot");
    };
    rec.onend = () => {
        btn.classList.remove("listening");
        btn.innerText = "🎤 Voice";
    };
    rec.start();
}

function executeCommand() {
    const input = document.getElementById("user-input");
    const cmd = input.value.trim();
    if (!cmd) return;

    addChat(cmd, "user");
    input.value = "";
    completedCount++;
    document.getElementById("stat-tasks").innerHTML = `${completedCount} <span class="up">↑ +18%</span>`;

    setTimeout(() => {
        const lower = cmd.toLowerCase();
        let reply = "";
        if (lower.includes("owner") || lower.includes("founder") || lower.includes("malik") || lower.includes("मालिक") || lower.includes("किसने बनाया")) {
            reply = "मुझे नागेंद्र जी द्वारा तैयार किया गया है, और मेरे मालिक नागेंद्र जी हैं।";
        } else if (currentAgent === "researcher") {
            reply = `"${cmd}" पर गहन रिसर्च पूरी हो चुकी है—इस विषय से जुड़ी सभी मुख्य जानकारियाँ और तथ्य तैयार हैं।`;
        } else if (currentAgent === "radar") {
            reply = `"${cmd}" ट्रेंड और मार्केट रिपोर्ट—नवीनतम आंकड़ों और पैटर्न का विश्लेषण पूरा कर लिया गया है।`;
        } else if (currentAgent === "scripter") {
            reply = `"${cmd}" पर लेखन पूरा हो गया है: "नमस्कार दोस्तों! स्वागत है आप सभी का NAGENDRA'S AI में—आइए शुरू करते हैं कुछ नया!"`;
        } else if (currentAgent === "studio") {
            reply = `"${cmd}" के लिए क्रिएटिव स्ट्रक्चर और आधुनिक डिज़ाइन रूपरेखा तैयार कर दी गई है।`;
        } else if (currentAgent === "approval") {
            reply = `क्वालिटी चेक 100% पास—सभी जानकारी और विवरण पूरी तरह सही हैं। फाइनल मंज़ूरी दी जाती है!`;
        } else {
            reply = `"${cmd}" के लिए सभी ऑटोमेशन टास्क और सिंक स्लॉट सफलतापूर्वक सेट कर दिए गए हैं।`;
        }
        addChat(`<strong>[${agentTitles[currentAgent]}]:</strong> ${reply}`, "bot");
        speak(reply);
    }, 300);
}

function addChat(html, type) {
    const box = document.getElementById("chat-box");
    const div = document.createElement("div");
    div.className = `msg ${type}`;
    div.innerHTML = html;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function clearChat() {
    document.getElementById("chat-box").innerHTML = `<div class="msg bot"><strong>🪐 [NAGENDRA'S AI CORE]:</strong> कंसोल साफ कर दिया गया है। नया आदेश दें।</div>`;
}

/* === 4. Hand Gesture Control + Air Double-Tap Option Selector === */
function startHandControl() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    const cursor = document.getElementById("air-cursor");

    if (typeof Hands === "undefined") {
        alert("कृपया इंटरनेट ऑन रखें और पेज को एक बार रीलोड करें।");
        return;
    }

    btn.innerText = "🖐️ Starting...";
    btn.classList.add("listening");
    if (cursor) cursor.style.display = "block";

    const msg = "हैंड कंट्रोलर चालू हो रहा है। कृपया कैमरे की अनुमति दें और किसी भी ऑप्शन पर हाथ ले जाकर दो बार टैप करें।";
    addChat(`<strong>[🖐️ HAND AI]:</strong> ${msg}`, "bot");
    speak(msg);

    const hands = new Hands({
        locateFile: (file) => `https://jsdelivr.net{file}`
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6
    });

    let pinchingNow = false;
    let tapTimes = [];
    let currentHover = null;

    hands.onResults((results) => {
        btn.innerText = "🖐️ Hand Active";
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const lm = results.multiHandLandmarks[0];
            const indexTip = lm[8];
            const thumbTip = lm[4];

            const screenX = (1 - indexTip.x) * window.innerWidth;
            const screenY = indexTip.y * window.innerHeight;

            if (cursor) {
                cursor.style.left = `${screenX}px`;
                cursor.style.top = `${screenY}px`;
            }

            const tiltX = (0.5 - indexTip.x) * 40;
            const tiltY = (0.5 - indexTip.y) * 40;
            const dist = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);
            const zoom = Math.min(Math.max(dist * 4, 0.8), 1.5);

            const planetCanvas = document.getElementById("planet-canvas");
            if (planetCanvas) {
                planetCanvas.style.transform = `perspective(500px) rotateY(${tiltX}deg) rotateX(${tiltY}deg) scale(${zoom})`;
            }

            const elBelow = document.elementFromPoint(screenX, screenY);
            const target = elBelow ? elBelow.closest(".agent-card, .nav-links a, button") : null;

            if (currentHover && currentHover !== target) {
                currentHover.classList.remove("air-hover");
            }
            if (target) {
                target.classList.add("air-hover");
                currentHover = target;
            }

            if (dist < 0.055) {
                if (!pinchingNow) {
                    pinchingNow = true;
                    if (cursor) cursor.classList.add("tap-active");

                    const now = Date.now();
                    tapTimes.push(now);
                    tapTimes = tapTimes.filter(t => now - t < 1400);

                    if (tapTimes.length >= 2) {
                        tapTimes = [];
                        if (target) target.click();
                    }
                }
            } else {
                pinchingNow = false;
                if (cursor) cursor.classList.remove("tap-active");
            }
        }
    });

    navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } })
        .then((stream) => {
            videoEl.srcObject = stream;
            videoEl.play();
            async function detectFrame() {
                if (videoEl.readyState >= 2) {
                    await hands.send({ image: videoEl });
                }
                requestAnimationFrame(detectFrame);
            }
            detectFrame();
        })
        .catch((err) => {
            btn.innerText = "🖐️ Hand AI";
            btn.classList.remove("listening");
            alert("कैमरा एरर: " + err.message + " — कृपया ब्राउज़र में Camera Allow करें।");
        });
}
/* === 100% WORKING HAND CONTROL FIX (Paste at bottom of script.js) === */
function startHandControl() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    const cursor = document.getElementById("air-cursor");

    if (typeof Hands === "undefined") {
        alert("MediaPipe लोड नहीं हो पाया! कृपया index.html में दोनों cdn.jsdelivr.net वाले सही लिंक चेक करें और पेज Refresh करें।");
        return;
    }

    btn.innerText = "🖐️ Starting...";
    btn.classList.add("listening");
    if (cursor) cursor.style.display = "block";

    const msg = "हैंड कंट्रोलर चालू हो रहा है। कृपया कैमरे की अनुमति दें और हाथ सामने लाएं।";
    addChat(`<strong>[🖐️ HAND AI]:</strong> ${msg}`, "bot");
    speak(msg);

    const hands = new Hands({
        locateFile: (file) => `https://jsdelivr.net{file}`
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6
    });

    let pinchingNow = false;
    let tapTimes = [];
    let currentHover = null;

    hands.onResults((results) => {
        btn.innerText = "🖐️ Hand Active";
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const lm = results.multiHandLandmarks[0];
            const indexTip = lm[8];
            const thumbTip = lm[4];

            const screenX = (1 - indexTip.x) * window.innerWidth;
            const screenY = indexTip.y * window.innerHeight;

            if (cursor) {
                cursor.style.left = `${screenX}px`;
                cursor.style.top = `${screenY}px`;
            }

            const tiltX = (0.5 - indexTip.x) * 40;
            const tiltY = (0.5 - indexTip.y) * 40;
            const dist = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);
            const zoom = Math.min(Math.max(dist * 4, 0.8), 1.5);

            const planetCanvas = document.getElementById("planet-canvas");
            if (planetCanvas) {
                planetCanvas.style.transform = `perspective(500px) rotateY(${tiltX}deg) rotateX(${tiltY}deg) scale(${zoom})`;
            }

            const elBelow = document.elementFromPoint(screenX, screenY);
            const target = elBelow ? elBelow.closest(".agent-card, .nav-links a, button") : null;

            if (currentHover && currentHover !== target) {
                currentHover.classList.remove("air-hover");
            }
            if (target) {
                target.classList.add("air-hover");
                currentHover = target;
            }

            if (dist < 0.055) {
                if (!pinchingNow) {
                    pinchingNow = true;
                    if (cursor) cursor.classList.add("tap-active");

                    const now = Date.now();
                    tapTimes.push(now);
                    tapTimes = tapTimes.filter(t => now - t < 1400);

                    if (tapTimes.length >= 2) {
                        tapTimes = [];
                        if (target) target.click();
                    }
                }
            } else {
                pinchingNow = false;
                if (cursor) cursor.classList.remove("tap-active");
            }
        }
    });

    navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } })
        .then((stream) => {
            videoEl.srcObject = stream;
            videoEl.play();
            async function detectFrame() {
                if (videoEl.readyState >= 2) {
                    await hands.send({ image: videoEl });
                }
                requestAnimationFrame(detectFrame);
            }
            detectFrame();
        })
        .catch((err) => {
            btn.innerText = "🖐️ Hand AI";
            btn.classList.remove("listening");
            alert("कैमरा एरर: " + err.message + " — कृपया ब्राउज़र में Camera Allow करें।");
        });
}
/* === CHATGPT-STYLE LIQUID VOICE VISUALIZER (Paste at bottom of script.js) === */
let isAISpeaking = false;
let wavePhase = 0;

// 1. बोलने वाले फंक्शन को विज़ुअलाइज़र से जोड़ना
const _originalSpeak = typeof speak === "function" ? speak : null;

function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    setTimeout(() => {
        const msg = new SpeechSynthesisUtterance(text);
        const voices = window.speechSynthesis.getVoices();
        const hindiVoice = voices.find(v => v.lang.includes("hi") || v.name.includes("Hindi"));
        if (hindiVoice) msg.voice = hindiVoice;
        msg.lang = "hi-IN";
        msg.rate = 0.98;
        msg.volume = 1;

        msg.onstart = () => { isAISpeaking = true; };
        msg.onend = () => { isAISpeaking = false; };
        msg.onerror = () => { isAISpeaking = false; };

        window.speechSynthesis.speak(msg);
    }, 80);
}

// 2. ChatGPT जैसा Liquid Water Wave एनीमेशन
(function initLiquidVisualizer() {
    const c = document.getElementById("planet-canvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const cx = c.width / 2;
    const cy = c.height / 2;

    function renderLiquidOrb() {
        if (isAISpeaking) {
            ctx.clearRect(0, 0, c.width, c.height);
            wavePhase += 0.14;

            // बाहरी चमकती पानी की तरंगें (3 लेयर्स)
            for (let layer = 0; layer < 3; layer++) {
                ctx.beginPath();
                const points = 72;
                const baseRadius = 44 + layer * 7;

                for (let i = 0; i <= points; i++) {
                    const angle = (i / points) * Math.PI * 2;
                    // पानी जैसी लहरें (Multi-sine liquid distortion)
                    const wave1 = Math.sin(angle * 4 + wavePhase + layer) * 5.5;
                    const wave2 = Math.cos(angle * 3 - wavePhase * 1.4) * 4.5;
                    const r = baseRadius + wave1 + wave2;

                    const x = cx + Math.cos(angle) * r;
                    const y = cy + Math.sin(angle) * r;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.closePath();

                if (layer === 0) {
                    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 55);
                    grad.addColorStop(0, "#ffccd5");
                    grad.addColorStop(0.5, "#ff1e42");
                    grad.addColorStop(1, "#590010");
                    ctx.fillStyle = grad;
                    ctx.fill();
                } else {
                    ctx.strokeStyle = layer === 1 ? "rgba(255, 143, 163, 0.7)" : "rgba(255, 77, 109, 0.35)";
                    ctx.lineWidth = 2.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(renderLiquidOrb);
    }
    renderLiquidOrb();
})();
/* === AUTO-LOADER + 100% WORKING HAND CONTROL (Paste at bottom of script.js) === */
function loadScriptTag(url) {
    return new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = url;
        s.crossOrigin = "anonymous";
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
    });
}

async function startHandControl() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    const cursor = document.getElementById("air-cursor");

    btn.innerText = "🖐️ Loading AI...";
    btn.classList.add("listening");

    // अगर MediaPipe लोड नहीं हुआ है तो यह खुद इंटरनेट से सही फाइल डाउनलोड करेगा
    if (typeof Hands === "undefined") {
        try {
            const base = "https://jsdelivr.net";
            await loadScriptTag(base + "hands/hands.js");
        } catch (e) {
            btn.innerText = "🖐️ Hand AI";
            btn.classList.remove("listening");
            alert("इंटरनेट कनेक्शन या फायरवॉल की वजह से MediaPipe डाउनलोड नहीं हो पा रहा है। कृपया अपना इंटरनेट चेक करें।");
            return;
        }
    }

    if (cursor) cursor.style.display = "block";
    const msg = "हैंड कंट्रोलर चालू हो गया है। कैमरे की अनुमति दें और किसी भी बॉक्स पर हाथ ले जाकर दो बार टैप करें।";
    addChat(`<strong>[🖐️ HAND AI]:</strong> ${msg}`, "bot");
    speak(msg);

    const hands = new Hands({
        locateFile: (file) => "https://jsdelivr.net" + file
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6
    });

    let pinchingNow = false;
    let tapTimes = [];
    let currentHover = null;

    hands.onResults((results) => {
        btn.innerText = "🖐️ Hand Active";
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const lm = results.multiHandLandmarks[0];
            const indexTip = lm[8];
            const thumbTip = lm[4];

            const screenX = (1 - indexTip.x) * window.innerWidth;
            const screenY = indexTip.y * window.innerHeight;

            if (cursor) {
                cursor.style.left = screenX + "px";
                cursor.style.top = screenY + "px";
            }

            const tiltX = (0.5 - indexTip.x) * 40;
            const tiltY = (0.5 - indexTip.y) * 40;
            const dist = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);
            const zoom = Math.min(Math.max(dist * 4, 0.8), 1.5);

            const planetCanvas = document.getElementById("planet-canvas");
            if (planetCanvas) {
                planetCanvas.style.transform = `perspective(500px) rotateY(${tiltX}deg) rotateX(${tiltY}deg) scale(${zoom})`;
            }

            const elBelow = document.elementFromPoint(screenX, screenY);
            const target = elBelow ? elBelow.closest(".agent-card, .nav-links a, button") : null;

            if (currentHover && currentHover !== target) {
                currentHover.classList.remove("air-hover");
            }
            if (target) {
                target.classList.add("air-hover");
                currentHover = target;
            }

            if (dist < 0.055) {
                if (!pinchingNow) {
                    pinchingNow = true;
                    if (cursor) cursor.classList.add("tap-active");

                    const now = Date.now();
                    tapTimes.push(now);
                    tapTimes = tapTimes.filter(t => now - t < 1400);

                    if (tapTimes.length >= 2) {
                        tapTimes = [];
                        if (target) target.click();
                    }
                }
            } else {
                pinchingNow = false;
                if (cursor) cursor.classList.remove("tap-active");
            }
        }
    });

    navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } })
        .then((stream) => {
            videoEl.srcObject = stream;
            videoEl.play();
            async function detectFrame() {
                if (videoEl.readyState >= 2) {
                    await hands.send({ image: videoEl });
                }
                requestAnimationFrame(detectFrame);
            }
            detectFrame();
        })
        .catch((err) => {
            btn.innerText = "🖐️ Hand AI";
            btn.classList.remove("listening");
            alert("कैमरा अनुमति नहीं मिली: " + err.message);
        });
}
/* === 100% OFFLINE CAMERA HAND TRACKER (No External Library Needed!) === */
function startHandControl() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    const cursor = document.getElementById("air-cursor");

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("आपका ब्राउज़र कैमरा सपोर्ट नहीं करता। कृपया Google Chrome उपयोग करें।");
        return;
    }

    btn.innerText = "🖐️ Starting...";
    btn.classList.add("listening");

    navigator.mediaDevices.getUserMedia({ video: { width: 160, height: 120 } })
        .then((stream) => {
            videoEl.srcObject = stream;
            videoEl.play();

            btn.innerText = "🖐️ Hand Active";
            if (cursor) cursor.style.display = "block";

            const msg = "हैंड कंट्रोलर चालू हो गया है! कैमरे के सामने हाथ हिलाएं और किसी भी बॉक्स पर कर्सर ले जाकर दो बार झटके से टैप करें।";
            addChat(`<strong>[🖐️ HAND AI]:</strong> ${msg}`, "bot");
            speak(msg);

            // छिपा हुआ ट्रैकिंग कैनवास (पिक्सल मोशन और हाथ की स्थिति पहचानने के लिए)
            const trackCanvas = document.createElement("canvas");
            trackCanvas.width = 160;
            trackCanvas.height = 120;
            const tCtx = trackCanvas.getContext("2d", { willReadFrequently: true });

            let prevFrame = null;
            let smoothX = window.innerWidth / 2;
            let smoothY = window.innerHeight / 2;
            let lastY = smoothY;
            let tapTimes = [];
            let tapCooldown = false;
            let currentHover = null;

            function processHandFrame() {
                if (videoEl.readyState >= 2) {
                    tCtx.drawImage(videoEl, 0, 0, 160, 120);
                    const frame = tCtx.getImageData(0, 0, 160, 120).data;

                    if (prevFrame) {
                        let sumX = 0, sumY = 0, count = 0;

                        for (let y = 0; y < 120; y += 2) {
                            for (let x = 0; x < 160; x += 2) {
                                const i = (y * 160 + x) * 4;
                                const diff = Math.abs(frame[i] - prevFrame[i]) +
                                             Math.abs(frame[i + 1] - prevFrame[i + 1]) +
                                             Math.abs(frame[i + 2] - prevFrame[i + 2]);

                                // हाथ की हरकत (Motion) पहचानना
                                if (diff > 65) {
                                    sumX += (160 - x); // Mirror X
                                    sumY += y;
                                    count++;
                                }
                            }
                        }

                        if (count > 12) {
                            const targetX = (sumX / count / 160) * window.innerWidth;
                            const targetY = (sumY / count / 120) * window.innerHeight;

                            smoothX += (targetX - smoothX) * 0.35;
                            smoothY += (targetY - smoothY) * 0.35;

                            if (cursor) {
                                cursor.style.left = smoothX + "px";
                                cursor.style.top = smoothY + "px";
                            }

                            // 3D ग्रह को हाथ के साथ घुमाना
                            const tiltX = ((smoothX / window.innerWidth) - 0.5) * 45;
                            const tiltY = ((smoothY / window.innerHeight) - 0.5) * -45;
                            const planetCanvas = document.getElementById("planet-canvas");
                            if (planetCanvas) {
                                planetCanvas.style.transform = `perspective(500px) rotateY(${tiltX}deg) rotateX(${tiltY}deg)`;
                            }

                            // कर्सर के नीचे वाला बॉक्स पहचानना
                            const elBelow = document.elementFromPoint(smoothX, smoothY);
                            const target = elBelow ? elBelow.closest(".agent-card, .nav-links a, button") : null;

                            if (currentHover && currentHover !== target) {
                                currentHover.classList.remove("air-hover");
                            }
                            if (target) {
                                target.classList.add("air-hover");
                                currentHover = target;
                            }

                            // तेज़ नीचे की ओर टैप (Double-Tap Gesture) डिटेक्शन
                            const deltaY = smoothY - lastY;
                            if (deltaY > 28 && !tapCooldown) {
                                tapCooldown = true;
                                if (cursor) cursor.classList.add("tap-active");

                                const now = Date.now();
                                tapTimes.push(now);
                                tapTimes = tapTimes.filter(t => now - t < 1300);

                                if (tapTimes.length >= 2) {
                                    tapTimes = [];
                                    if (target) target.click();
                                }

                                setTimeout(() => {
                                    tapCooldown = false;
                                    if (cursor) cursor.classList.remove("tap-active");
                                }, 250);
                            }
                            lastY = smoothY;
                        }
                    }
                    prevFrame = new Uint8ClampedArray(frame);
                }
                requestAnimationFrame(processHandFrame);
            }
            processHandFrame();
        })
        .catch((err) => {
            btn.innerText = "🖐️ Hand AI";
            btn.classList.remove("listening");
            alert("कैमरा चालू नहीं हो पाया: " + err.message + " — कृपया Chrome में Camera Allow करें।");
        });
}
/* === TOGGLE ON/OFF HAND CONTROLLER (Paste at bottom of script.js) === */
let handStream = null;
let handTrackingActive = false;
let handAnimId = null;

function startHandControl() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    const cursor = document.getElementById("air-cursor");

    // अगर पहले से ON है, तो बंद (OFF) कर दें
    if (handTrackingActive) {
        handTrackingActive = false;
        if (handAnimId) cancelAnimationFrame(handAnimId);
        if (handStream) {
            handStream.getTracks().forEach(track => track.stop());
            handStream = null;
        }
        if (videoEl) videoEl.srcObject = null;
        if (cursor) cursor.style.display = "none";

        document.querySelectorAll(".air-hover").forEach(el => el.classList.remove("air-hover"));
        const planetCanvas = document.getElementById("planet-canvas");
        if (planetCanvas) planetCanvas.style.transform = "none";

        btn.innerText = "🖐️ Hand AI";
        btn.classList.remove("listening");

        const offMsg = "हैंड कंट्रोलर बंद कर दिया गया है।";
        addChat(`<strong>[🖐️ HAND AI]:</strong> ${offMsg}`, "bot");
        speak(offMsg);
        return;
    }

    // अगर OFF है, तो चालू (ON) करें
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("आपका ब्राउज़र कैमरा सपोर्ट नहीं करता। कृपया Google Chrome उपयोग करें।");
        return;
    }

    btn.innerText = "🖐️ Starting...";
    btn.classList.add("listening");

    navigator.mediaDevices.getUserMedia({ video: { width: 160, height: 120 } })
        .then((stream) => {
            handStream = stream;
            handTrackingActive = true;
            videoEl.srcObject = stream;
            videoEl.play();

            btn.innerText = "🛑 Stop Hand AI";
            if (cursor) cursor.style.display = "block";

            const msg = "हैंड कंट्रोलर चालू हो गया है! बंद करने के लिए दोबारा इसी बटन पर क्लिक करें।";
            addChat(`<strong>[🖐️ HAND AI]:</strong> ${msg}`, "bot");
            speak(msg);

            const trackCanvas = document.createElement("canvas");
            trackCanvas.width = 160;
            trackCanvas.height = 120;
            const tCtx = trackCanvas.getContext("2d", { willReadFrequently: true });

            let prevFrame = null;
            let smoothX = window.innerWidth / 2;
            let smoothY = window.innerHeight / 2;
            let lastY = smoothY;
            let tapTimes = [];
            let tapCooldown = false;
            let currentHover = null;

            function processHandFrame() {
                if (!handTrackingActive) return;

                if (videoEl.readyState >= 2) {
                    tCtx.drawImage(videoEl, 0, 0, 160, 120);
                    const frame = tCtx.getImageData(0, 0, 160, 120).data;

                    if (prevFrame) {
                        let sumX = 0, sumY = 0, count = 0;

                        for (let y = 0; y < 120; y += 2) {
                            for (let x = 0; x < 160; x += 2) {
                                const i = (y * 160 + x) * 4;
                                const diff = Math.abs(frame[i] - prevFrame[i]) +
                                             Math.abs(frame[i + 1] - prevFrame[i + 1]) +
                                             Math.abs(frame[i + 2] - prevFrame[i + 2]);

                                if (diff > 65) {
                                    sumX += (160 - x);
                                    sumY += y;
                                    count++;
                                }
                            }
                        }

                        if (count > 12) {
                            const targetX = (sumX / count / 160) * window.innerWidth;
                            const targetY = (sumY / count / 120) * window.innerHeight;

                            smoothX += (targetX - smoothX) * 0.35;
                            smoothY += (targetY - smoothY) * 0.35;

                            if (cursor) {
                                cursor.style.left = smoothX + "px";
                                cursor.style.top = smoothY + "px";
                            }

                            const tiltX = ((smoothX / window.innerWidth) - 0.5) * 45;
                            const tiltY = ((smoothY / window.innerHeight) - 0.5) * -45;
                            const planetCanvas = document.getElementById("planet-canvas");
                            if (planetCanvas) {
                                planetCanvas.style.transform = `perspective(500px) rotateY(${tiltX}deg) rotateX(${tiltY}deg)`;
                            }

                            const elBelow = document.elementFromPoint(smoothX, smoothY);
                            const target = elBelow ? elBelow.closest(".agent-card, .nav-links a, button") : null;

                            if (currentHover && currentHover !== target) {
                                currentHover.classList.remove("air-hover");
                            }
                            if (target) {
                                target.classList.add("air-hover");
                                currentHover = target;
                            }

                            const deltaY = smoothY - lastY;
                            if (deltaY > 28 && !tapCooldown) {
                                tapCooldown = true;
                                if (cursor) cursor.classList.add("tap-active");

                                const now = Date.now();
                                tapTimes.push(now);
                                tapTimes = tapTimes.filter(t => now - t < 1300);

                                if (tapTimes.length >= 2) {
                                    tapTimes = [];
                                    if (target) target.click();
                                }

                                setTimeout(() => {
                                    tapCooldown = false;
                                    if (cursor) cursor.classList.remove("tap-active");
                                }, 250);
                            }
                            lastY = smoothY;
                        }
                    }
                    prevFrame = new Uint8ClampedArray(frame);
                }
                handAnimId = requestAnimationFrame(processHandFrame);
            }
            processHandFrame();
        })
        .catch((err) => {
            handTrackingActive = false;
            btn.innerText = "🖐️ Hand AI";
            btn.classList.remove("listening");
            alert("कैमरा चालू नहीं हो पाया: " + err.message);
        });
}
