// ==========================================================================
// TEJAS // SYSTEMS LAB — Interactive Constellation Graph Engine
// Canvas 2D Force-Relaxation Architecture connecting Projects to Tech Nodes
// ==========================================================================

import { CONSTELLATION_GRAPH } from './data.js';

export class ProjectConstellation {
  constructor(canvasElement, onNodeSelect) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext('2d');
    this.onNodeSelect = onNodeSelect;

    this.nodes = [];
    this.links = [];
    this.hoveredNode = null;
    this.draggedNode = null;
    this.isDragging = false;
    this.pointer = { x: -1000, y: -1000 };
    this.animationFrameId = null;
    this.isActive = true;
    this.scale = 1;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.initGraph();
    this.setupEvents();
    this.resize();
    this.animate();
  }

  initGraph() {
    const rawNodes = CONSTELLATION_GRAPH.nodes;
    const rawLinks = CONSTELLATION_GRAPH.links;

    // Distribute nodes evenly in an elliptical orbit initially
    const count = rawNodes.length;
    this.nodes = rawNodes.map((n, i) => {
      const angle = (i / count) * Math.PI * 2;
      const isProject = n.type === 'project';
      const distance = isProject ? 170 + (i % 3) * 35 : 85 + (i % 2) * 25;
      return {
        ...n,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        targetDist: distance,
        angle: angle,
        pulse: Math.random() * Math.PI * 2,
        currentRadius: n.radius
      };
    });

    // Map source and target references
    this.links = rawLinks.map(l => {
      const s = this.nodes.find(n => n.id === l.source);
      const t = this.nodes.find(n => n.id === l.target);
      return { source: s, target: t };
    }).filter(l => l.source && l.target);
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const width = rect.width || 800;
    const height = rect.height || 460;

    this.width = width;
    this.height = height;
    this.canvas.width = width * this.dpr;
    this.canvas.height = height * this.dpr;
    this.ctx.scale(this.dpr, this.dpr);

    const cx = width / 2;
    const cy = height / 2;

    // Adjust scale for small screens
    this.scale = width < 640 ? 0.72 : width < 900 ? 0.88 : 1.0;

    // Reposition around center if first time
    this.nodes.forEach(node => {
      if (node.x === 0 && node.y === 0) {
        node.x = cx + Math.cos(node.angle) * node.targetDist * this.scale;
        node.y = cy + Math.sin(node.angle) * node.targetDist * this.scale;
      }
    });
  }

  setupEvents() {
    window.addEventListener('resize', () => this.resize());

    // Mouse / Touch Tracking
    const updatePointer = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      this.pointer.x = clientX - rect.left;
      this.pointer.y = clientY - rect.top;
    };

    this.canvas.addEventListener('mousemove', (e) => {
      updatePointer(e);
      this.checkHover();
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.pointer.x = -1000;
      this.pointer.y = -1000;
      this.hoveredNode = null;
    });

    this.canvas.addEventListener('mousedown', (e) => {
      updatePointer(e);
      this.checkHover();
      if (this.hoveredNode) {
        this.draggedNode = this.hoveredNode;
        this.isDragging = true;
      }
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
      this.draggedNode = null;
    });

    this.canvas.addEventListener('click', () => {
      if (this.hoveredNode && this.hoveredNode.type === 'project' && this.onNodeSelect) {
        const projectId = this.hoveredNode.id.replace('p-', '');
        this.onNodeSelect(projectId);
      }
    });

    // Touch support
    this.canvas.addEventListener('touchstart', (e) => {
      updatePointer(e);
      this.checkHover();
      if (this.hoveredNode) {
        this.draggedNode = this.hoveredNode;
        this.isDragging = true;
      }
    }, { passive: true });

    this.canvas.addEventListener('touchmove', (e) => {
      updatePointer(e);
      this.checkHover();
    }, { passive: true });

    this.canvas.addEventListener('touchend', () => {
      if (this.hoveredNode && this.hoveredNode.type === 'project' && this.onNodeSelect) {
        const projectId = this.hoveredNode.id.replace('p-', '');
        this.onNodeSelect(projectId);
      }
      this.isDragging = false;
      this.draggedNode = null;
    });

    // Pause canvas if scrolled out of viewport
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          this.isActive = entry.isIntersecting;
          if (this.isActive && !this.animationFrameId) {
            this.animate();
          }
        });
      }, { threshold: 0.1 });
      observer.observe(this.canvas);
    }
  }

  checkHover() {
    let hit = null;
    for (const node of this.nodes) {
      const dx = this.pointer.x - node.x;
      const dy = this.pointer.y - node.y;
      const dist = Math.hypot(dx, dy);
      if (dist < node.currentRadius + 8) {
        hit = node;
        break;
      }
    }
    this.hoveredNode = hit;
    this.canvas.style.cursor = hit ? (hit.type === 'project' ? 'pointer' : 'grab') : 'default';
  }

  updatePhysics() {
    const cx = this.width / 2;
    const cy = this.height / 2;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Draggable override
    if (this.draggedNode && this.isDragging) {
      this.draggedNode.x += (this.pointer.x - this.draggedNode.x) * 0.4;
      this.draggedNode.y += (this.pointer.y - this.draggedNode.y) * 0.4;
    }

    if (prefersReducedMotion) return;

    // Gentle orbital drift
    this.nodes.forEach(node => {
      node.pulse += 0.025;
      const targetR = node.radius + (node === this.hoveredNode ? 5 : Math.sin(node.pulse) * 1.5);
      node.currentRadius += (targetR - node.currentRadius) * 0.2;

      if (node !== this.draggedNode) {
        // Center gravity spring
        const dx = node.x - cx;
        const dy = node.y - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const targetD = node.targetDist * this.scale;
        const force = (targetD - dist) * 0.003;

        node.vx += (dx / dist) * force;
        node.vy += (dy / dist) * force;

        // Gentle orbital tangential speed
        const speed = (node.type === 'project' ? 0.0006 : -0.0004);
        node.vx += -dy * speed;
        node.vy += dx * speed;

        // Damping
        node.vx *= 0.88;
        node.vy *= 0.88;

        node.x += node.vx;
        node.y += node.vy;
      }
    });

    // Node-Node Repulsion
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const a = this.nodes[i];
        const b = this.nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const minDist = (a.currentRadius + b.currentRadius + 32) * this.scale;

        if (dist < minDist) {
          const push = (minDist - dist) * 0.025;
          const px = (dx / dist) * push;
          const py = (dy / dist) * push;

          if (a !== this.draggedNode) { a.x -= px; a.y -= py; }
          if (b !== this.draggedNode) { b.x += px; b.y += py; }
        }
      }
    }
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw Links
    this.links.forEach(({ source, target }) => {
      const isConnected = this.hoveredNode && (this.hoveredNode === source || this.hoveredNode === target);
      const isGlobalHover = !!this.hoveredNode;

      this.ctx.beginPath();
      this.ctx.moveTo(source.x, source.y);
      this.ctx.lineTo(target.x, target.y);

      if (isConnected) {
        this.ctx.strokeStyle = '#38bdf8';
        this.ctx.lineWidth = 2.2;
        this.ctx.shadowColor = '#38bdf8';
        this.ctx.shadowBlur = 10;
      } else {
        this.ctx.strokeStyle = isGlobalHover ? 'rgba(148, 163, 184, 0.08)' : 'rgba(148, 163, 184, 0.22)';
        this.ctx.lineWidth = 1;
        this.ctx.shadowBlur = 0;
      }
      this.ctx.stroke();
    });
    this.ctx.shadowBlur = 0;

    // 2. Draw Nodes
    this.nodes.forEach(node => {
      const isHovered = node === this.hoveredNode;
      const isConnected = this.hoveredNode && (
        isHovered || this.links.some(l => (l.source === this.hoveredNode && l.target === node) || (l.target === this.hoveredNode && l.source === node))
      );
      const isGlobalHover = !!this.hoveredNode;

      const alpha = isGlobalHover ? (isConnected ? 1 : 0.28) : 0.95;

      this.ctx.save();
      this.ctx.globalAlpha = alpha;

      // Glow halo on flagship projects or hovered
      if (node.flagship || isHovered) {
        const glowRadius = node.currentRadius * (isHovered ? 2.4 : 1.7);
        const gradient = this.ctx.createRadialGradient(node.x, node.y, node.currentRadius * 0.4, node.x, node.y, glowRadius);
        gradient.addColorStop(0, node.color + '66');
        gradient.addColorStop(1, 'transparent');
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, glowRadius, 0, Math.PI * 2);
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
      }

      // Outer ring for project nodes
      if (node.type === 'project') {
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, node.currentRadius + 3, 0, Math.PI * 2);
        this.ctx.strokeStyle = isHovered ? '#ffffff' : node.color;
        this.ctx.lineWidth = 1.6;
        this.ctx.stroke();
      }

      // Core Node Circle
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.currentRadius, 0, Math.PI * 2);
      this.ctx.fillStyle = node.color;
      this.ctx.fill();

      // Node Label
      this.ctx.font = isHovered
        ? '600 13px Inter, sans-serif'
        : node.type === 'project'
          ? '500 12px Inter, sans-serif'
          : '400 11px JetBrains Mono, monospace';
      this.ctx.fillStyle = isHovered ? '#ffffff' : (node.type === 'project' ? '#f1f5f9' : '#94a3b8');
      this.ctx.textAlign = 'center';
      this.ctx.fillText(node.name, node.x, node.y + node.currentRadius + (node.type === 'project' ? 16 : 14));

      if (node.flagship && !isGlobalHover) {
        this.ctx.font = '600 9px JetBrains Mono, monospace';
        this.ctx.fillStyle = '#38bdf8';
        this.ctx.fillText('★ FLAGSHIP', node.x, node.y - node.currentRadius - 7);
      }

      this.ctx.restore();
    });
  }

  animate() {
    if (!this.isActive) {
      this.animationFrameId = null;
      return;
    }
    this.updatePhysics();
    this.draw();
    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}
