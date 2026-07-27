// Ultra-fast Waveform Simulator with optimized rendering

class WaveformSimulator {
    constructor() {
        this.canvases = {};
        this.setupCanvases();
        this.initializeEventListeners();
        this.drawASK();
    }

    setupCanvases() {
        ['ask', 'psk', 'qam', 'fsk', 'ofdm'].forEach(id => {
            this.canvases[id] = document.getElementById(`${id}-canvas`);
        });
    }

    initializeEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchSection(e.target));
        });

        // ASK
        ['ask-freq', 'ask-amp', 'ask-bits'].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                if (id === 'ask-freq' || id === 'ask-amp') {
                    el.addEventListener('input', (e) => {
                        document.getElementById(id + '-value').textContent = e.target.value;
                        this.drawASK();
                    });
                } else {
                    el.addEventListener('input', () => this.drawASK());
                }
            }
        });

        // PSK
        ['psk-freq', 'psk-amp', 'psk-type'].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change' in el ? 'change' : 'input', (e) => {
                    if (id === 'psk-freq' || id === 'psk-amp') {
                        document.getElementById(id + '-value').textContent = e.target.value;
                    }
                    this.drawPSK();
                });
            }
        });

        // QAM
        ['qam-freq', 'qam-amp', 'qam-type'].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change' in el ? 'change' : 'input', (e) => {
                    if (id === 'qam-freq' || id === 'qam-amp') {
                        document.getElementById(id + '-value').textContent = e.target.value;
                    }
                    this.drawQAM();
                });
            }
        });

        // FSK
        ['fsk-freq', 'fsk-dev', 'fsk-type'].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('change' in el ? 'change' : 'input', (e) => {
                    if (id === 'fsk-freq' || id === 'fsk-dev') {
                        document.getElementById(id + '-value').textContent = e.target.value;
                    }
                    this.drawFSK();
                });
            }
        });

        // OFDM
        ['ofdm-carriers', 'ofdm-spacing'].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('input', (e) => {
                    document.getElementById(id + '-value').textContent = e.target.value;
                    this.drawOFDM();
                });
            }
        });
    }

    switchSection(btn) {
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

        const sectionId = btn.getAttribute('data-section');
        document.getElementById(sectionId).classList.add('active');
        btn.classList.add('active');

        requestAnimationFrame(() => {
            if (sectionId === 'ask') this.drawASK();
            else if (sectionId === 'psk') this.drawPSK();
            else if (sectionId === 'qam') this.drawQAM();
            else if (sectionId === 'fsk') this.drawFSK();
            else if (sectionId === 'ofdm') this.drawOFDM();
        });
    }

    drawASK() {
        const canvas = this.canvases.ask;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: false });
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        const fc = parseFloat(document.getElementById('ask-freq')?.value || 5);
        const amp = parseFloat(document.getElementById('ask-amp')?.value || 1);
        const bitsStr = document.getElementById('ask-bits')?.value || '10110101';
        const bits = bitsStr.split('').map(Number);

        const w = canvas.width, h = canvas.height, cy = h / 2, scale = (h / 4) * amp;

        // Fill background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, w, h);

        // Grid
        ctx.strokeStyle = '#f0f0f0';
        ctx.lineWidth = 0.5;
        for (let x = 0; x < w; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        for (let y = 0; y < h; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Center line
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(w, cy);
        ctx.stroke();

        // Signal
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 2;
        ctx.beginPath();
        const timePerBit = w / (bits.length * 8);

        for (let x = 0; x < w; x++) {
            const bitIdx = Math.floor(x / timePerBit / 8) % bits.length;
            const t = x / (fc * 20);
            const signal = bits[bitIdx] * amp * Math.cos(2 * Math.PI * fc * t);
            const y = cy - signal * scale;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }

    drawPSK() {
        const canvas = this.canvases.psk;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: false });
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        const fc = parseFloat(document.getElementById('psk-freq')?.value || 5);
        const amp = parseFloat(document.getElementById('psk-amp')?.value || 1);
        const type = document.getElementById('psk-type')?.value || 'bpsk';

        const w = canvas.width, h = canvas.height, cy = h / 2, scale = (h / 4) * amp;

        // Fill background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, w, h);

        // Grid
        ctx.strokeStyle = '#f0f0f0';
        ctx.lineWidth = 0.5;
        for (let x = 0; x < w; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        for (let y = 0; y < h; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Center line
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(w, cy);
        ctx.stroke();

        // Signal
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 2;
        ctx.beginPath();

        const phaseMap = {
            bpsk: (idx) => idx % 2 * Math.PI,
            qpsk: (idx) => (idx % 4) * Math.PI / 2,
            '8psk': (idx) => (idx % 8) * Math.PI / 4
        };
        const getPhase = phaseMap[type];

        for (let x = 0; x < w; x++) {
            const idx = Math.floor(x / (w / 16));
            const t = x / (fc * 20);
            const phase = getPhase(idx);
            const signal = amp * Math.cos(2 * Math.PI * fc * t + phase);
            const y = cy - signal * scale;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        this.drawConstellation(type);
    }

    drawConstellation(type) {
        const container = document.getElementById('psk-constellation');
        if (!container) return;
        container.innerHTML = '<div class="constellation-plot" id="psk-plot"></div>';
        const plot = document.getElementById('psk-plot');

        let points = [];
        if (type === 'bpsk') {
            points = [{x: 75, y: 50}, {x: 25, y: 50}];
        } else if (type === 'qpsk') {
            points = [{x: 75, y: 25}, {x: 75, y: 75}, {x: 25, y: 75}, {x: 25, y: 25}];
        } else {
            for (let i = 0; i < 8; i++) {
                const angle = (i * Math.PI * 2) / 8;
                points.push({x: 50 + 40 * Math.cos(angle), y: 50 + 40 * Math.sin(angle)});
            }
        }

        points.forEach(p => {
            const el = document.createElement('div');
            el.className = 'constellation-point';
            el.style.left = p.x + '%';
            el.style.top = p.y + '%';
            plot.appendChild(el);
        });
    }

    drawQAM() {
        const canvas = this.canvases.qam;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: false });
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        const fc = parseFloat(document.getElementById('qam-freq')?.value || 5);
        const amp = parseFloat(document.getElementById('qam-amp')?.value || 1);
        const type = document.getElementById('qam-type')?.value || '16qam';

        const w = canvas.width, h = canvas.height, cy = h / 2, scale = (h / 4) * amp;

        // Fill background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, w, h);

        // Grid
        ctx.strokeStyle = '#f0f0f0';
        ctx.lineWidth = 0.5;
        for (let x = 0; x < w; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        for (let y = 0; y < h; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Center line
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(w, cy);
        ctx.stroke();

        // Signal
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < w; x++) {
            const t = x / (fc * 20);
            const signal = amp * Math.cos(2 * Math.PI * fc * t);
            const y = cy - signal * scale;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        this.drawQAMConstellation(type);
    }

    drawQAMConstellation(type) {
        const container = document.getElementById('qam-constellation');
        if (!container) return;

        container.innerHTML = '<div class="constellation-plot" id="qam-plot"></div>';
        const plot = document.getElementById('qam-plot');

        const levels = type === '16qam' ? 4 : type === '64qam' ? 8 : 16;
        const spacing = 100 / (levels + 1);

        for (let i = 0; i < levels; i++) {
            for (let j = 0; j < levels; j++) {
                const el = document.createElement('div');
                el.className = 'constellation-point';
                el.style.left = (spacing * (i + 1)) + '%';
                el.style.top = (spacing * (j + 1)) + '%';
                plot.appendChild(el);
            }
        }
    }

    drawFSK() {
        const canvas = this.canvases.fsk;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: false });
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        const fc = parseFloat(document.getElementById('fsk-freq')?.value || 5);
        const dev = parseFloat(document.getElementById('fsk-dev')?.value || 3);

        const w = canvas.width, h = canvas.height, cy = h / 2, scale = h / 4;

        // Fill background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, w, h);

        // Grid
        ctx.strokeStyle = '#f0f0f0';
        ctx.lineWidth = 0.5;
        for (let x = 0; x < w; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        for (let y = 0; y < h; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Center line
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(w, cy);
        ctx.stroke();

        // Signal
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < w; x++) {
            const t = x / (fc * 20);
            const symbolIdx = Math.floor(x / (w / 8)) % 2;
            const freq = fc + (symbolIdx ? dev : -dev);
            const signal = Math.cos(2 * Math.PI * freq * t);
            const y = cy - signal * scale;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }

    drawOFDM() {
        const canvas = this.canvases.ofdm;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { alpha: false });
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        const numCarriers = parseInt(document.getElementById('ofdm-carriers')?.value || 16);
        const spacing = parseFloat(document.getElementById('ofdm-spacing')?.value || 2);

        const w = canvas.width, h = canvas.height, cy = h / 2, scale = h / 4;

        // Fill background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, w, h);

        // Grid
        ctx.strokeStyle = '#f0f0f0';
        ctx.lineWidth = 0.5;
        for (let x = 0; x < w; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        for (let y = 0; y < h; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Center line
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(w, cy);
        ctx.stroke();

        // Signal
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < w; x += 2) {
            const t = x / 100;
            let signal = 0;
            for (let k = 0; k < numCarriers; k++) {
                signal += Math.cos(2 * Math.PI * spacing * k * t);
            }
            const y = cy - (signal / numCarriers) * scale;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        this.drawOFDMSpectrum(numCarriers);
    }

    drawOFDMSpectrum(numCarriers) {
        const container = document.getElementById('ofdm-spectrum');
        if (!container) return;

        let html = '';
        for (let i = 0; i < numCarriers; i++) {
            const height = 30 + Math.random() * 50;
            html += `<div class="spectrum-bar" style="height: ${height}%;"></div>`;
        }
        container.innerHTML = html;
    }
}

// Initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new WaveformSimulator());
} else {
    new WaveformSimulator();
}