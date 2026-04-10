"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";

// Força da atração (quanto maior, mais ele se move)
const MOUSE_STRENGTH = 20; 

export function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  // Estados do mouse (mola para movimento suave)
  const springConfig = { damping: 15, stiffness: 150 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  // Mapeia a posição do mouse para o movimento do botão
  const rotateX = useTransform(y, [-0.5, 0.5], [MOUSE_STRENGTH, -MOUSE_STRENGTH]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-MOUSE_STRENGTH, MOUSE_STRENGTH]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();

    // Calcula a posição do mouse EM RELAÇÃO AO CENTRO do botão (entre -0.5 e 0.5)
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const mouseX = (clientX - centerX) / width;
    const mouseY = (clientY - centerY) / height;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    // Quando o mouse sai, o botão volta pro centro suavemente (graças à mola)
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x, // Move o botão no eixo X
        y, // Move o botão no eixo Y
        rotateX, // Rotaciona levemente no eixo X (efeito 3D)
        rotateY, // Rotaciona levemente no eixo Y (efeito 3D)
        transformPerspective: 1000, // Ativa a perspectiva 3D
      }}
      // Leve aumento de tamanho no hover, além do magnético
      whileHover={{ scale: 1.05 }} 
      className="inline-block" // Garante que o wrapper não quebre o layout
    >
      {children}
    </motion.div>
  );
}