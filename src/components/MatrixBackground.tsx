import { useEffect, useRef } from 'react';

export default function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let w = 0;
    let h = 0;

    const chars =
      'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/\\|=+-_@#$%^&*();:roshanpreetsinghdhimanAICVpythonopencvmediapipefullstack';
    const charArr = chars.split('');

    const fontSize = 14;
    let columns = 0;
    const drops: number[] = [];
    const speeds: number[] = [];
    const colors: string[] = [];
    const brightnesses: number[] = [];

    const colorPalette = [
      'rgba(59,130,246,',   // blue
      'rgba(139,92,246,',   // purple
      'rgba(6,182,212,',    // cyan
      'rgba(16,185,129,',   // green
      'rgba(236,72,153,',   // pink
    ];

    function resize() {
      w = canvas!.width = window.innerWidth;
      h = canvas!.height = window.innerHeight;
      columns = Math.floor(w / fontSize);

      // Reset arrays to match new column count
      drops.length = 0;
      speeds.length = 0;
      colors.length = 0;
      brightnesses.length = 0;

      for (let i = 0; i < columns; i++) {
        drops.push(Math.random() * -100);
        speeds.push(Math.random() * 1.5 + 0.5); // varying speeds
        colors.push(colorPalette[Math.floor(Math.random() * colorPalette.length)]);
        brightnesses.push(Math.random() * 0.5 + 0.3);
      }
    }

    resize();
    window.addEventListener('resize', resize);

    function draw() {
      // Semi-transparent black to create trail effect
      ctx!.fillStyle = 'rgba(10, 10, 15, 0.06)';
      ctx!.fillRect(0, 0, w, h);

      ctx!.font = `${fontSize}px 'JetBrains Mono', monospace`;

      for (let i = 0; i < columns; i++) {
        const text = charArr[Math.floor(Math.random() * charArr.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Head character — bright glow
        const headAlpha = brightnesses[i] + 0.4;
        ctx!.fillStyle = colors[i] + Math.min(headAlpha, 1) + ')';
        ctx!.shadowBlur = 8;
        ctx!.shadowColor = colors[i] + '0.8)';
        ctx!.fillText(text, x, y);

        // Trailing character (dimmer, offset behind)
        const trailAlpha = brightnesses[i] * 0.4;
        ctx!.fillStyle = colors[i] + trailAlpha + ')';
        ctx!.shadowBlur = 0;
        const trailText = charArr[Math.floor(Math.random() * charArr.length)];
        ctx!.fillText(trailText, x, y - fontSize);
        const trailText2 = charArr[Math.floor(Math.random() * charArr.length)];
        ctx!.fillStyle = colors[i] + (trailAlpha * 0.5) + ')';
        ctx!.fillText(trailText2, x, y - fontSize * 2);

        // Move drop down by its speed
        drops[i] += speeds[i];

        // Random reset to create variation
        if (drops[i] * fontSize > h && Math.random() > 0.975) {
          drops[i] = Math.random() * -20;
          speeds[i] = Math.random() * 1.5 + 0.5;
          colors[i] = colorPalette[Math.floor(Math.random() * colorPalette.length)];
          brightnesses[i] = Math.random() * 0.5 + 0.3;
        }
      }

      // Occasional bright flash characters (like hacking bursts)
      for (let b = 0; b < 3; b++) {
        const bx = Math.floor(Math.random() * columns) * fontSize;
        const by = Math.random() * h;
        const bchar = charArr[Math.floor(Math.random() * charArr.length)];
        const bcolor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        ctx!.fillStyle = bcolor + '1)';
        ctx!.shadowBlur = 20;
        ctx!.shadowColor = bcolor + '1)';
        ctx!.fillText(bchar, bx, by);
        ctx!.shadowBlur = 0;
      }

      animationId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0, opacity: 0.45 }}
    />
  );
}
