/* === 1. Self-Contained 3D Rotating Holographic Planet (No External Library Needed) === */
const canvas = document.getElementById("planet-canvas");
if (canvas) {
    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    let angle = 0;

    // 3D Sphere Dots generate karna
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

        // Back Half of Saturn Ring
        ctx.beginPath();
        ctx.ellipse(cx, cy, 85, 22, -0.25, Math.PI, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 143, 163, 0.55)";
        ctx.lineWidth = 4;
        ctx.stroke();

        // Core Glow
        const grad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 44);
        grad.addColorStop(0, "#ff4d6d");
        grad.addColorStop(1, "#4d000e");
        ctx.beginPath();
        ctx.arc(cx, cy, 42, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Rotating 3D Particles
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

        // Front Half of Saturn Ring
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
    researcher: "Orbit Researcher",
    radar: "Orbit Radar",
    scripter: "Orbit Scripter",
    studio: "Orbit Studio",
    approval: "Orbit Approval",
    autosync: "Orbit Auto-Sync"
};

function selectAgent(key, el) {
    currentAgent = key;
    document.querySelectorAll(".agent-card").forEach(c => c.classList.remove("active"));
    el.classList.add("active");
    document.getElementById("active-label").innerText = agentTitles[key];
    addChat(`<strong>[${agentTitles[key]}]:</strong> सक्रिय है। आदेश दें!`, "bot");
}

function switchTab(tabName, el) {
    document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));
    el.classList.add("active");
    addChat(`<strong>[🪐 NAGENDRA'S AI]:</strong> <b>${tabName}</b> मॉड्यूल खुल गया है।`, "bot");
}

function speak(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const s = new SpeechSynthesisUtterance(text);
        s.lang = "hi-IN";
        window.speechSynthesis.speak(s);
    }
}

function startVoice() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return alert("कृपया Google Chrome उपयोग करें।");
    const rec = new SpeechRec();
    const btn = document.getElementById("mic-btn");
    rec.lang = "hi-IN";
    rec.onstart = () => btn.classList.add("listening");
    rec.onresult = (e) => {
        document.getElementById("user-input").value = e.results[0][0].transcript;
        executeCommand();
    };
    rec.onend = () => btn.classList.remove("listening");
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
            reply = "मुझे NAGENDRA'S AI द्वारा बनाया गया है, और मेरी मालिक खुद NAGENDRA'S AI कंपनी है।";
        } else if (currentAgent === "researcher") {
            reply = `"${cmd}" पर रिसर्च पूरी—अभी Minecraft 100 Days, Secret Myths और AI Tech वीडियो सबसे तेज़ वायरल हो रहे हैं।`;
        } else if (currentAgent === "radar") {
            reply = `"${cmd}" ट्रेंड रिपोर्ट—शुरुआती 5 सेकंड में सस्पेंस हुक लगाने से 40% ज़्यादा व्यूज़ मिल रहे हैं।`;
        } else if (currentAgent === "scripter") {
            reply = `स्क्रिप्ट तैयार है: "नमस्कार दोस्तों! स्वागत है आप सभी का NAGENDRA'S AI में—आज हम करने जा रहे हैं सबसे बड़ा चैलेंज!"`;
        } else if (currentAgent === "studio") {
            reply = `VN एडिटिंग निर्देश—हर 4 सेकंड में तेज़ कट लगाएं, बैकग्राउंड म्यूज़िक 10% रखें और साउंड इफ़ेक्ट्स जोड़ें।`;
        } else if (currentAgent === "approval") {
            reply = `क्वालिटी चेक 100% पास—ऑडियो, थंबनेल और टैग्स पूरी तरह तैयार हैं। पब्लिश की मंज़ूरी दी जाती है!`;
        } else {
            reply = `YouTube, Instagram और Facebook के लिए शाम 6:00 बजे का ऑटो-पब्लिश स्लॉट लॉक कर दिया गया है।`;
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

/* === 4. Iron-Man Style Hand Gesture Control (MediaPipe) === */
let handTiltX = 0;
let handTiltY = 0;
let handZoom = 1;

function startHandControl() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    if (!videoEl || typeof Hands === "undefined") {
        alert("कृपया इंटरनेट ऑन रखें और Chrome ब्राउज़र का उपयोग करें।");
        return;
    }

    btn.innerText = "🖐️ Tracking...";
    btn.classList.add("listening");
    addChat("<strong>[🖐️ HAND AI]:</strong> कैमरा चालू हो रहा है... हवा में हाथ हिलाकर 3D ग्रह को कंट्रोल करें!", "bot");

    const hands = new Hands({
        locateFile: (file) => `https://jsdelivr.net{file}`
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6
    });

    hands.onResults((results) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const lm = results.multiHandLandmarks[0];
            const indexTip = lm[8];  // तर्जनी उंगली (Index Finger)
            const thumbTip = lm[4];  // अंगूठा (Thumb)

            // हाथ की स्थिति से 3D ग्रह को घुमाना
            handTiltX = (0.5 - indexTip.x) * 40;
            handTiltY = (0.5 - indexTip.y) * 40;

            // अंगूठे और उंगली की दूरी से ज़ूम (Pinch Zoom)
            const dist = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);
            handZoom = Math.min(Math.max(dist * 4, 0.7), 1.6);

            const planetCanvas = document.getElementById("planet-canvas");
            if (planetCanvas) {
                planetCanvas.style.transform = `perspective(500px) rotateY(${handTiltX}deg) rotateX(${handTiltY}deg) scale(${handZoom})`;
            }
        }
    });

    const camera = new Camera(videoEl, {
        onFrame: async () => {
            await hands.send({ image: videoEl });
        },
        width: 640,
        height: 480
    });
    camera.start();
}
