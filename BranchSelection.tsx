@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

@layer base {
  :root {
    --background: 220 20% 4%;
    --foreground: 210 40% 95%;

    --card: 220 20% 8%;
    --card-foreground: 210 40% 95%;

    --popover: 220 20% 8%;
    --popover-foreground: 210 40% 95%;

    --primary: 190 100% 50%;
    --primary-foreground: 220 20% 4%;

    --secondary: 260 80% 60%;
    --secondary-foreground: 210 40% 95%;

    --muted: 220 15% 15%;
    --muted-foreground: 215 20% 55%;

    --accent: 140 100% 55%;
    --accent-foreground: 220 20% 4%;

    --destructive: 0 84% 60%;
    --destructive-foreground: 210 40% 95%;

    --border: 220 15% 18%;
    --input: 220 15% 15%;
    --ring: 190 100% 50%;

    --radius: 0.75rem;

    --neon-blue: 190 100% 50%;
    --neon-purple: 260 80% 60%;
    --neon-green: 140 100% 55%;
    --neon-pink: 330 100% 60%;

    --glass: 220 20% 10%;
    --glass-border: 220 15% 25%;

    --sidebar-background: 220 20% 6%;
    --sidebar-foreground: 210 40% 95%;
    --sidebar-primary: 190 100% 50%;
    --sidebar-primary-foreground: 220 20% 4%;
    --sidebar-accent: 220 15% 15%;
    --sidebar-accent-foreground: 210 40% 95%;
    --sidebar-border: 220 15% 18%;
    --sidebar-ring: 190 100% 50%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground font-body antialiased;
  }
}

@layer components {
  .glass-card {
    @apply bg-glass/40 backdrop-blur-xl border border-glass-border/50 rounded-xl;
  }

  .neon-glow-blue {
    box-shadow: 0 0 15px hsl(var(--neon-blue) / 0.3),
                0 0 30px hsl(var(--neon-blue) / 0.15),
                inset 0 0 15px hsl(var(--neon-blue) / 0.05);
  }

  .neon-glow-purple {
    box-shadow: 0 0 15px hsl(var(--neon-purple) / 0.3),
                0 0 30px hsl(var(--neon-purple) / 0.15),
                inset 0 0 15px hsl(var(--neon-purple) / 0.05);
  }

  .neon-glow-green {
    box-shadow: 0 0 15px hsl(var(--neon-green) / 0.3),
                0 0 30px hsl(var(--neon-green) / 0.15),
                inset 0 0 15px hsl(var(--neon-green) / 0.05);
  }

  .neon-text-blue {
    text-shadow: 0 0 10px hsl(var(--neon-blue) / 0.5),
                 0 0 20px hsl(var(--neon-blue) / 0.3);
  }

  .neon-text-green {
    text-shadow: 0 0 10px hsl(var(--neon-green) / 0.5),
                 0 0 20px hsl(var(--neon-green) / 0.3);
  }

  .neon-text-purple {
    text-shadow: 0 0 10px hsl(var(--neon-purple) / 0.5),
                 0 0 20px hsl(var(--neon-purple) / 0.3);
  }

  .gradient-border {
    border: 1px solid transparent;
    background-clip: padding-box;
    position: relative;
  }

  .gradient-border::before {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(135deg, hsl(var(--neon-blue)), hsl(var(--neon-purple)), hsl(var(--neon-green)));
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
  }

  .cyber-grid {
    background-image:
      linear-gradient(hsl(var(--neon-blue) / 0.03) 1px, transparent 1px),
      linear-gradient(90deg, hsl(var(--neon-blue) / 0.03) 1px, transparent 1px);
    background-size: 60px 60px;
  }

  .floating-icon {
    animation: float 6s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    33% { transform: translateY(-15px) rotate(5deg); }
    66% { transform: translateY(10px) rotate(-3deg); }
  }

  @keyframes pulse-glow {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 1; }
  }

  @keyframes scan-line {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }

  .scan-line::after {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, hsl(var(--neon-blue) / 0.3), transparent);
    animation: scan-line 8s linear infinite;
    pointer-events: none;
    z-index: 50;
  }
}
