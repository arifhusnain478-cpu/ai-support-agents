const BACKEND_URL = "https://arifhusnain-ai-support-pipeline.hf.space";

function handleKeyPress(event) {
    if (event.key === "Enter") sendMessage();
}

async function sendMessage() {
    const input = document.getElementById("userInput");
    const query = input.value.trim();
    if (!query) return;

    input.value = "";
    document.querySelector("button").disabled = true;

    addMessage(query, "user");
    const thinkingEl = addMessage("🔄 Agents collaborating through Band...", "thinking");

    clearTrace();
    animateAgents();

    try {
        const response = await fetch(`${BACKEND_URL}/api/ask`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ query }),
        });

        if (!response.ok) throw new Error(`Backend returned ${response.status}`);

        const data = await response.json();
        thinkingEl.remove();
        addMessage(data.reply, "bot");

        // Update meta info
        document.getElementById("metaInfo").textContent =
            `Category: ${data.category} | Priority: ${data.priority} | Band Room: ${data.room_id}`;

        // Render agent trace panel
        renderTrace(data.trace, data.room_id);

    } catch (error) {
        thinkingEl.remove();
        addMessage("Sorry, something went wrong. Please try again.", "bot");
        console.error(error);
    }

    document.querySelector("button").disabled = false;
    resetAgents();
}

function addMessage(text, type) {
    const chatBox = document.getElementById("chatBox");
    const el = document.createElement("div");
    el.className = `message ${type}`;
    el.textContent = text;
    chatBox.appendChild(el);
    chatBox.scrollTop = chatBox.scrollHeight;
    return el;
}

function animateAgents() {
    const agents = ["agent1", "agent2", "agent3", "agent4"];
    agents.forEach((id, i) => {
        setTimeout(() => {
            const el = document.getElementById(id);
            if (el) el.classList.add("active");
        }, i * 600);
    });
}

function resetAgents() {
    ["agent1", "agent2", "agent3", "agent4"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove("active");
    });
}

function clearTrace() {
    const panel = document.getElementById("tracePanel");
    panel.innerHTML = `<div class="trace-placeholder">Agent trace will appear here after your query...</div>`;
}

function renderTrace(trace, roomId) {
    const panel = document.getElementById("tracePanel");
    panel.innerHTML = `<div class="trace-room">📡 Band Room: <strong>${roomId}</strong></div>`;

    trace.forEach((step, index) => {
        const el = document.createElement("div");
        el.className = "trace-step";
        el.innerHTML = `
            <div class="trace-agent-name">${step.icon} ${step.agent} Agent <span class="trace-time">${step.time_ms}ms</span></div>
            <div class="trace-detail">
                <span class="trace-label">Received:</span>
                <span class="trace-value">${step.received}</span>
            </div>
            <div class="trace-detail">
                <span class="trace-label">→ Posted to Band:</span>
                <span class="trace-value">${JSON.stringify(step.posted_to_band)}</span>
            </div>
            ${index < trace.length - 1 ? '<div class="trace-arrow">↓</div>' : ''}
        `;
        panel.appendChild(el);
    });
}
function quickSend(text) {
    document.getElementById("userInput").value = text;
    sendMessage();
}