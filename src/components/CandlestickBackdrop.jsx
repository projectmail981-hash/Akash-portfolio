import { useEffect, useRef } from 'react';

export default function CandlestickBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let offset = 0;

    const candleWidth = 10;
    const candleGap = 14;
    const step = candleWidth + candleGap;

    const generateCandles = (count) => {
      const list = [];
      let price = 0.52;
      for (let i = 0; i < count; i += 1) {
        const delta = (Math.sin(i * 0.45) * 0.08 + Math.cos(i * 0.19) * 0.06 + (Math.random() - 0.48) * 0.12);
        const open = price;
        const close = Math.max(0.18, Math.min(0.84, open + delta));
        const high = Math.min(0.92, Math.max(open, close) + 0.03 + Math.random() * 0.06);
        const low = Math.max(0.1, Math.min(open, close) - 0.03 - Math.random() * 0.06);
        const bull = close >= open;
        list.push({ open, close, high, low, bull });
        price = close;
      }
      return list;
    };

    let candles = generateCandles(140);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const needed = Math.ceil(width / step) + 12;
      if (candles.length < needed) {
        candles = generateCandles(needed + 40);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle horizontal price grid lines
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i += 1) {
        const y = (height / 5) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      offset += 0.45;
      if (offset >= step) {
        offset -= step;
        const last = candles[candles.length - 1];
        const open = last.close;
        const delta = (Math.random() - 0.48) * 0.14;
        const close = Math.max(0.18, Math.min(0.84, open + delta));
        const high = Math.min(0.92, Math.max(open, close) + 0.03 + Math.random() * 0.06);
        const low = Math.max(0.1, Math.min(open, close) - 0.03 - Math.random() * 0.06);
        candles.shift();
        candles.push({
          open,
          close,
          high,
          low,
          bull: close >= open,
        });
      }

      const visibleCount = Math.ceil(width / step) + 2;
      for (let i = 0; i < visibleCount; i += 1) {
        const c = candles[i];
        if (!c) continue;
        const x = i * step - offset;
        const yHigh = height * (1 - c.high);
        const yLow = height * (1 - c.low);
        const yOpen = height * (1 - c.open);
        const yClose = height * (1 - c.close);
        const bodyTop = Math.min(yOpen, yClose);
        const bodyHeight = Math.max(3, Math.abs(yClose - yOpen));

        const strokeColor = c.bull
          ? 'rgba(245, 185, 66, 0.88)'
          : 'rgba(0, 140, 255, 0.72)';
        const fillColor = c.bull
          ? 'rgba(245, 185, 66, 0.42)'
          : 'rgba(0, 140, 255, 0.32)';
        ctx.shadowColor = c.bull
          ? 'rgba(245, 185, 66, 0.35)'
          : 'rgba(0, 140, 255, 0.25)';
        ctx.shadowBlur = 6;

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x + candleWidth / 2, yHigh);
        ctx.lineTo(x + candleWidth / 2, yLow);
        ctx.stroke();

        ctx.fillStyle = fillColor;
        ctx.fillRect(x, bodyTop, candleWidth, bodyHeight);
        ctx.strokeRect(x, bodyTop, candleWidth, bodyHeight);
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-candles-backdrop" aria-hidden="true" />;
}
