import React, { useEffect, useRef } from 'react';

interface VisualizerProps {
  isActive: boolean;
  volume: number; // 0 to 1
  color?: string;
}

const Visualizer: React.FC<VisualizerProps> = ({ isActive, volume, color = '#14b8a6' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let phase = 0;

    const render = () => {
      // Resize
      canvas.width = canvas.parentElement?.offsetWidth || 300;
      canvas.height = canvas.parentElement?.offsetHeight || 100;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      if (!isActive) {
         // Resting state - simple line
         ctx.beginPath();
         ctx.moveTo(0, centerY);
         ctx.lineTo(canvas.width, centerY);
         ctx.strokeStyle = '#e5e7eb'; // gray-200
         ctx.lineWidth = 2;
         ctx.stroke();
         return;
      }

      ctx.beginPath();
      ctx.lineWidth = 3;
      ctx.strokeStyle = color;

      // Draw sine wave
      // Amplitude varies by volume
      const amplitude = Math.max(10, volume * (canvas.height / 2)); 
      const frequency = 0.05;

      for (let x = 0; x < canvas.width; x++) {
        const y = centerY + Math.sin(x * frequency + phase) * amplitude * Math.sin(x / canvas.width * Math.PI); 
        // Second sine term creates a window function so ends taper to 0
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.stroke();
      
      phase += 0.2; // Speed of wave
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isActive, volume, color]);

  return <canvas ref={canvasRef} className="w-full h-24 rounded-lg" />;
};

export default Visualizer;
