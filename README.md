# ⚡ Digital Communication Waveform Simulator

## Ultra-Fast Interactive Visualization

A blazing-fast, responsive web simulator for digital communication modulation techniques.

## 🚀 Features

### Modulation Types
- **ASK** - Amplitude Shift Keying
- **PSK** - Phase Shift Keying (BPSK, QPSK, 8-PSK)
- **QAM** - Quadrature Amplitude Modulation (16, 64, 256-QAM)
- **FSK** - Frequency Shift Keying (BFSK, 4-FSK)
- **OFDM** - Orthogonal Frequency Division Multiplexing

### Optimizations for Speed
- ✅ Canvas rendering with no alpha channel
- ✅ Optimized drawing loops
- ✅ Efficient DOM updates
- ✅ RequestAnimationFrame usage
- ✅ Minimized redraws
- ✅ Fast mathematical computations
- ✅ Real-time parameter updates

## 📊 Quick Comparison

| Technique | Bits/Symbol | Efficiency | SNR | Use Case |
|-----------|------------|------------|-----|----------|
| BPSK      | 1          | 1 b/s/Hz   | 9.6dB | Satellite |
| QPSK      | 2          | 2 b/s/Hz   | 9.6dB | WiFi/LTE |
| 16-QAM    | 4          | 4 b/s/Hz   | 14.5dB | Digital TV |
| 64-QAM    | 6          | 6 b/s/Hz   | 20.7dB | Cable |
| BFSK      | 1          | 0.5 b/s/Hz | 13dB | Modems |
| OFDM      | Variable   | High       | Variable | 5G/WiFi |

## 🎯 Quick Start

1. Open `index.html` in browser
2. Click on modulation type
3. Adjust parameters with sliders
4. Watch waveforms update in real-time

## 📐 Formulas

**ASK**: s(t) = A·b(t)·cos(2πf_c·t)

**PSK**: s(t) = A·cos(2πf_c·t + φ(b))

**QAM**: s(t) = I(t)·cos(2πf_c·t) + Q(t)·sin(2πf_c·t)

**FSK**: s(t) = A·cos(2π(f_c + Δf·b(t))·t)

**OFDM**: s(t) = Σ A_k·cos(2π(f_0 + k·Δf)·t + φ_k)

## 🛠️ Technology

- HTML5
- CSS3 (Flexbox, Grid, Gradients)
- Vanilla JavaScript
- Canvas API

## 📚 References

- Proakis & Salehi: Digital Communications
- IEEE 802.11 Standards
- 3GPP LTE Specifications

---

**Built for speed and clarity** ⚡