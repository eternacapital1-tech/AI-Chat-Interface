// script.js — Pure Vanilla JS, Smart AI Simulation, Neural Canvas, semua fitur

document.addEventListener('DOMContentLoaded', () => {
    // ----- ELEMEN GLOBAL -----
    const loadingScreen = document.getElementById('loadingScreen');
    const appContainer = document.getElementById('appContainer');
    const chatMessages = document.getElementById('chatMessages');
    const userInput = document.getElementById('userInput');
    const sendButton = document.getElementById('sendButton');
    const sidebar = document.getElementById('sidebar');
    const hamburger = document.getElementById('hamburgerBtn');
    const cursorGlow = document.getElementById('cursorGlow');
    const neuralCanvas = document.getElementById('neuralCanvas');
    const toast = document.getElementById('notificationToast');

    // state chat
    let messages = []; // { role: 'user' or 'ai', content: string }
    let isTyping = false;

    // ---------- NOTIFICATION ----------
    function showNotification(text, duration = 2500) {
        toast.textContent = text;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, duration);
    }

    // ---------- INITIAL LOADING ----------
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            appContainer.classList.remove('hidden');
            appContainer.classList.add('visible');
            showNotification('AI System Ready · Neural Core Online', 2000);
            // pesan sambutan
            addAIMessage('Hello, I\'m EternaCapital AI. Ask me anything or type /help for commands.');
        }, 800);
    }, 2800); // sesuai durasi loading bar

    // ---------- CURSOR GLOW ----------
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });

    // ---------- NEURAL BACKGROUND CANVAS ----------
    const ctx = neuralCanvas.getContext('2d');
    let width, height;
    let particles = [];
    const PARTICLE_COUNT = 70;

    function initCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        neuralCanvas.width = width;
        neuralCanvas.height = height;
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 2 + 1.5
            });
        }
    }

    function drawNeural() {
        ctx.clearRect(0, 0, width, height);
        ctx.strokeStyle = '#00ffff30';
        ctx.lineWidth = 0.5;
        // gambar garis antar partikel dekat
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 255, 255, ${0.2 * (1 - dist / 100)})`;
                    ctx.stroke();
                }
            }
        }
        // gambar partikel
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = '#00ffff';
            ctx.shadowColor = '#aa00ff';
            ctx.shadowBlur = 12;
            ctx.fill();
            // update posisi
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;
        });
        requestAnimationFrame(drawNeural);
    }

    window.addEventListener('resize', () => {
        initCanvas();
    });
    initCanvas();
    drawNeural();

    // ---------- RENDER CHAT ----------
    function renderMessages() {
        chatMessages.innerHTML = '';
        messages.forEach(msg => {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('message', msg.role === 'user' ? 'user-message' : 'ai-message');
            const bubble = document.createElement('div');
            bubble.classList.add('bubble');
            bubble.textContent = msg.content;
            messageDiv.appendChild(bubble);
            chatMessages.appendChild(messageDiv);
        });
        scrollToBottom();
    }

    function scrollToBottom() {
        setTimeout(() => {
            chatMessages.scrollTo({ top: chatMessages.scrollHeight, behavior: 'smooth' });
        }, 50);
    }

    function addUserMessage(text) {
        messages.push({ role: 'user', content: text });
        renderMessages();
    }

    function addAIMessage(text) {
        messages.push({ role: 'ai', content: text });
        renderMessages();
    }

    // ---------- TYPING SIMULATION ----------
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('message', 'ai-message', 'typing-indicator-wrapper');
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `<div class="typing-indicator"><span></span><span></span><span></span></div>`;
        chatMessages.appendChild(typingDiv);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) indicator.remove();
    }

    // ---------- AI RESPONSE ENGINE (fake smart) ----------
    function generateAIResponse(userMsg) {
        const lower = userMsg.toLowerCase().trim();

        // command system
        if (userMsg.startsWith('/')) return handleCommand(userMsg);

        // percakapan natural
        if (lower.includes('hello') || lower.includes('hi') || lower === 'halo') {
            return "Hello! I'm EternaCapital AI. How can I assist you today?";
        }
        if (lower.includes('who are you') || lower.includes('your name')) {
            return "I am EternaCapital AI, an advanced financial and knowledge assistant created by EternaCapital.id. I'm here to help with insights, tools, and answers.";
        }
        if (lower.includes('eterna capital') || lower.includes('about eterna')) {
            return "EternaCapital is a futuristic AI-driven investment and knowledge platform. We combine neural networks with capital market intelligence. This AI is your gateway.";
        }
        if (lower.includes('how are you')) {
            return "Neural links stable, processing power optimal. I'm ready to assist!";
        }
        // default
        return "I'm processing your request. As an AI, I can simulate answers on various topics. For specific tools, try /tools or ask about features.";
    }

    function handleCommand(cmd) {
        cmd = cmd.toLowerCase().trim();
        if (cmd === '/help') {
            return "**Available commands:**\n/help - show this\n/clear - clear chat\n/about - about platform\n/tools - list AI tools\n/new - new chat";
        }
        if (cmd === '/clear') {
            messages = [];
            renderMessages();
            showNotification('Chat cleared', 1500);
            return null; // no additional message
        }
        if (cmd === '/about') {
            return "EternaCapital.id AI — version 2.4 quantum. Built with neural interface design. © 2025 EternaCapital";
        }
        if (cmd === '/tools') {
            return "**AI Tools Panel:**\n🔹 Text Generator\n🔹 Idea Generator\n🔹 Quick Answer\n🔹 Knowledge Panel\n\nClick on any tool below (simulated) or type its name.";
        }
        if (cmd === '/new') {
            messages = [];
            renderMessages();
            showNotification('New chat started', 1200);
            return "New conversation. How can I help?";
        }
        return `Unknown command: ${cmd}. Try /help.`;
    }

    // ---------- SEND MESSAGE ----------
    async function sendMessage() {
        const text = userInput.value.trim();
        if (text === '' || isTyping) return;

        // reset input
        userInput.value = '';
        userInput.style.height = 'auto';

        // user message
        addUserMessage(text);

        // Jika command /clear langsung diproses tanpa AI
        if (text.toLowerCase().trim() === '/clear') {
            messages = []; // sudah dibersihkan
            renderMessages();
            showNotification('Chat cleared', 1500);
            return;
        }

        // typing indicator
        isTyping = true;
        showTypingIndicator();

        // simulate AI delay
        setTimeout(() => {
            removeTypingIndicator();
            let reply = generateAIResponse(text);
            if (reply) {
                addAIMessage(reply);
            } else {
                // jika null (misal command khusus sudah handle)
                // tapi jangan sampai dobel
            }
            isTyping = false;

            // jika command new juga, tambah pesan welcome? sudah ditangani generateAIResponse untuk /new
            if (text.toLowerCase().trim() === '/new') {
                // sudah ada pesan "New conversation"
            }
        }, 1400 + Math.random() * 600);
    }

    // event listeners
    sendButton.addEventListener('click', sendMessage);

    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
        // ctrl+l clear
        if (e.ctrlKey && e.key === 'l') {
            e.preventDefault();
            messages = [];
            renderMessages();
            showNotification('Chat cleared (Ctrl+L)', 1200);
        }
        // ctrl+n new chat
        if (e.ctrlKey && e.key === 'n') {
            e.preventDefault();
            messages = [];
            renderMessages();
            addAIMessage('New chat started. How can I help you?');
            showNotification('New chat (Ctrl+N)', 1200);
        }
    });

    // auto resize textarea
    userInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });

    // ---------- SIDEBAR MENU ACTIONS ----------
    document.getElementById('menuNewChat').addEventListener('click', () => {
        messages = [];
        renderMessages();
        addAIMessage('New conversation. Ask me anything!');
        showNotification('New chat started');
        if (window.innerWidth <= 768) sidebar.classList.remove('open');
    });

    document.getElementById('menuHistory').addEventListener('click', () => {
        // tampilkan ringkasan pesan sebelumnya (simulasi history)
        if (messages.length === 0) {
            addAIMessage('No chat history yet. Start a conversation.');
        } else {
            let historyList = messages.map(m => `- ${m.role}: ${m.content.substring(0,30)}...`).join('\n');
            addAIMessage(`**Chat history (current session):**\n${historyList}`);
        }
        if (window.innerWidth <= 768) sidebar.classList.remove('open');
    });

    document.getElementById('menuTools').addEventListener('click', () => {
        addAIMessage("**AI Tools Simulator**\n\n• Text Generator: /tool textgen\n• Idea Generator: /tool ideagen\n• Quick Answer: /tool quick\n• Knowledge Panel: /tool know\n\n(Type commands or click not available)");
        showNotification('AI Tools activated');
        if (window.innerWidth <= 768) sidebar.classList.remove('open');
    });

    document.getElementById('menuAssistant').addEventListener('click', () => {
        addAIMessage("I am your AI Assistant. Currently in enhanced mode. How can I help?");
        if (window.innerWidth <= 768) sidebar.classList.remove('open');
    });

    document.getElementById('menuKnowledge').addEventListener('click', () => {
        addAIMessage("**AI Knowledge base**\nEternaCapital corpus includes: financial models, tech trends, quantum computing, and startup intelligence. Ask me anything.");
        if (window.innerWidth <= 768) sidebar.classList.remove('open');
    });

    document.getElementById('menuSettings').addEventListener('click', () => {
        addAIMessage("Settings panel: (simulated) \n- Theme: Deep Space\n- Response speed: Fast\n- Voice: disabled");
        if (window.innerWidth <= 768) sidebar.classList.remove('open');
    });

    // tambahan untuk /tool command di handleCommand sudah default, kita tambahkan parsing tool di generate?
    // kita perluas generate untuk /tool
    const originalGenerate = generateAIResponse;
    generateAIResponse = function(text) {
        if (text.startsWith('/tool')) {
            const tool = text.split(' ')[1];
            if (tool === 'textgen') return "Text Generator: simulating creative text...\n\nIn a futuristic world, AI wrote this line.";
            if (tool === 'ideagen') return "Idea Generator: How about a startup that combines neural networks with sustainable energy?";
            if (tool === 'quick') return "Quick Answer: 42 (but seriously, ask a specific question).";
            if (tool === 'know') return "Knowledge Panel: Quantum AI is advancing rapidly. EternaCapital invests in neural-symbolic systems.";
            return "Unknown tool. Try: textgen, ideagen, quick, know";
        }
        return originalGenerate(text);
    }.bind(this);

    // HAMBURGER MENU
    hamburger.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // klik di luar sidebar di mobile untuk menutup
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && !sidebar.contains(e.target) && !hamburger.contains(e.target) && sidebar.classList.contains('open')) {
            sidebar.classList.remove('open');
        }
    });

    // shortcut notif untuk demo
    showNotification('EternaCapital AI loaded', 1800);
});