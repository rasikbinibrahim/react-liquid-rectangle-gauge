import React, { useEffect, useRef } from 'react';

export interface LiquidRectangleGaugeProps {
  value: number;
  width?: number;
  height?: number;
  color?: string;
  waveColor?: string;
  textColor?: string;
  fontSize?: number;
  fontFamily?: string;
  borderRadius?: number;
  borderWidth?: number;
  waveAmplitude?: number;
  waveFrequency?: number;
  waveSpeed?: number;
}

const LiquidRectangleGauge: React.FC<LiquidRectangleGaugeProps> = ({
  value,
  width = 150,
  height = 250,
  color = '#4682B4',
  waveColor = '#4682B4',
  textColor = '#000000',
  fontSize = 24,
  fontFamily = 'Arial',
  borderRadius = 12,
  borderWidth = 4,
  waveAmplitude = 10,
  waveFrequency = 2,
  waveSpeed = 2000,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Clear previous content
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }

    const clipId = `rectClip-${Math.random().toString(36).substr(2, 9)}`;

    // Create Defs for Clip Path
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    svg.appendChild(defs);

    const clipPath = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
    clipPath.setAttribute('id', clipId);
    defs.appendChild(clipPath);

    const clipRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    clipRect.setAttribute('x', (borderWidth + 1).toString());
    clipRect.setAttribute('y', (borderWidth + 1).toString());
    clipRect.setAttribute('width', (width - (borderWidth + 1) * 2).toString());
    clipRect.setAttribute('height', (height - (borderWidth + 1) * 2).toString());
    clipRect.setAttribute('rx', borderRadius.toString());
    clipRect.setAttribute('ry', borderRadius.toString());
    clipPath.appendChild(clipRect);

    // Create Outer Border
    const borderRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    borderRect.setAttribute('x', (borderWidth / 2).toString());
    borderRect.setAttribute('y', (borderWidth / 2).toString());
    borderRect.setAttribute('width', (width - borderWidth).toString());
    borderRect.setAttribute('height', (height - borderWidth).toString());
    borderRect.setAttribute('rx', borderRadius.toString());
    borderRect.setAttribute('ry', borderRadius.toString());
    borderRect.setAttribute('fill', 'none');
    borderRect.setAttribute('stroke', color);
    borderRect.setAttribute('stroke-width', borderWidth.toString());
    svg.appendChild(borderRect);

    // Create Wave Path
    const waveGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    waveGroup.setAttribute('clip-path', `url(#${clipId})`);
    svg.appendChild(waveGroup);

    const wavePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    wavePath.setAttribute('fill', waveColor);
    waveGroup.appendChild(wavePath);

    // Create Text
    const textElement = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    textElement.setAttribute('x', (width / 2).toString());
    textElement.setAttribute('y', (height / 2).toString());
    textElement.setAttribute('text-anchor', 'middle');
    textElement.setAttribute('dominant-baseline', 'central');
    textElement.setAttribute('font-size', fontSize.toString());
    textElement.setAttribute('font-family', fontFamily);
    textElement.setAttribute('fill', textColor);
    textElement.setAttribute('font-weight', 'bold');
    svg.appendChild(textElement);

    const startTime = performance.now();
    const duration = 2000;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Target fill level (top is 0, bottom is height)
      const fillPercent = progress * (value / 100);
      const waveY = height - (fillPercent * (height - borderWidth * 2)) - borderWidth;

      // Update text
      textElement.textContent = `${Math.round(progress * value)}%`;

      // Create wave points
      const points = [];
      const resolution = 40;
      for (let i = 0; i <= resolution; i++) {
        const x = (i / resolution) * width;
        const yOffset = Math.sin((i / resolution + elapsed / waveSpeed) * Math.PI * waveFrequency) * waveAmplitude;
        points.push(`${x},${waveY + yOffset}`);
      }

      const pathData = `M 0,${height} L ${points.join(' ')} L ${width},${height} Z`;
      wavePath.setAttribute('d', pathData);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        animationFrameRef.current = requestAnimationFrame(continuousAnimate);
      }
    };

    const continuousAnimate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const fillPercent = value / 100;
      const waveY = height - (fillPercent * (height - borderWidth * 2)) - borderWidth;

      const points = [];
      const resolution = 40;
      for (let i = 0; i <= resolution; i++) {
        const x = (i / resolution) * width;
        const yOffset = Math.sin((i / resolution + elapsed / waveSpeed) * Math.PI * waveFrequency) * waveAmplitude;
        points.push(`${x},${waveY + yOffset}`);
      }

      const pathData = `M 0,${height} L ${points.join(' ')} L ${width},${height} Z`;
      wavePath.setAttribute('d', pathData);

      animationFrameRef.current = requestAnimationFrame(continuousAnimate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [value, width, height, color, waveColor, textColor, fontSize, fontFamily, borderRadius, borderWidth, waveAmplitude, waveFrequency, waveSpeed]);

  return <svg ref={svgRef} width={width} height={height} />;
};

export default LiquidRectangleGauge;
