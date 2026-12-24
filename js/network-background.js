/**
 * network-background.js
 * The drifting node-and-edge animation behind every page.
 * Runs at 30 fps, pauses when the tab is hidden, and stays still for
 * visitors who prefer reduced motion.
 * Author: JeQa Powe · License: MIT
 */

import { prefersReducedMotion } from "./dom.js";

const FRAMES_PER_SECOND = 30;
const MAX_LINK_DISTANCE = 150;

export class NetworkBackground {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.nodes = [];
    this.lastFrameTime = 0;
    this.color = "102, 126, 234";

    this.resize();
    window.addEventListener("resize", () => this.resize());
    document.addEventListener("theme:changed", () => this.readThemeColor());
    this.readThemeColor();

    if (prefersReducedMotion()) this.draw();
    else requestAnimationFrame((time) => this.animate(time));
  }

  readThemeColor() {
    const rgb = getComputedStyle(document.body).getPropertyValue("--accent-1-rgb").trim();
    if (rgb) this.color = rgb;
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    const nodeCount = window.innerWidth < 860 ? 25 : 50;
    this.nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      velocityX: (Math.random() - 0.5) * 0.5,
      velocityY: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1,
    }));
  }

  animate(time) {
    requestAnimationFrame((nextTime) => this.animate(nextTime));
    if (document.hidden || time - this.lastFrameTime < 1000 / FRAMES_PER_SECOND) return;
    this.lastFrameTime = time;
    this.moveNodes();
    this.draw();
  }

  moveNodes() {
    const { width, height } = this.canvas;
    this.nodes.forEach((node) => {
      node.x += node.velocityX;
      node.y += node.velocityY;
      if (node.x < 0 || node.x > width) node.velocityX *= -1;
      if (node.y < 0 || node.y > height) node.velocityY *= -1;
    });
  }

  draw() {
    const { context, nodes, color } = this;
    context.clearRect(0, 0, this.canvas.width, this.canvas.height);

    context.fillStyle = `rgba(${color}, 0.6)`;
    nodes.forEach((node) => {
      context.beginPath();
      context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      context.fill();
    });

    context.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const distance = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (distance >= MAX_LINK_DISTANCE) continue;
        context.strokeStyle = `rgba(${color}, ${(1 - distance / MAX_LINK_DISTANCE) * 0.3})`;
        context.beginPath();
        context.moveTo(nodes[i].x, nodes[i].y);
        context.lineTo(nodes[j].x, nodes[j].y);
        context.stroke();
      }
    }
  }
}
