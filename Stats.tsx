@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

@layer base {
  :root {
    --background: 224 54% 8%;
    --foreground: 210 40% 92%;

    --card: 224 45% 12%;
    --card-foreground: 210 40% 92%;

    --popover: 224 45% 12%;
    --popover-foreground: 210 40% 92%;

    --primary: 224 64% 33%;
    --primary-foreground: 210 40% 98%;

    --secondary: 224 40% 18%;
    --secondary-foreground: 210 40% 92%;

    --muted: 224 30% 15%;
    --muted-foreground: 215 20% 55%;

    --accent: 200 80% 50%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 72% 51%;
    --destructive-foreground: 210 40% 98%;

    --success: 142 71% 45%;
    --success-foreground: 0 0% 100%;

    --warning: 32 95% 55%;
    --warning-foreground: 0 0% 100%;

    --profit: 142 71% 45%;
    --loss: 0 72% 51%;

    --border: 224 30% 20%;
    --input: 224 30% 18%;
    --ring: 224 64% 33%;

    --radius: 0.75rem;

    --sidebar-background: 224 50% 10%;
    --sidebar-foreground: 210 30% 75%;
    --sidebar-primary: 224 64% 33%;
    --sidebar-primary-foreground: 210 40% 98%;
    --sidebar-accent: 224 40% 16%;
    --sidebar-accent-foreground: 210 40% 92%;
    --sidebar-border: 224 30% 18%;
    --sidebar-ring: 224 64% 33%;

    --glow-primary: 0 0 20px hsl(224 64% 33% / 0.4);
    --glow-accent: 0 0 20px hsl(200 80% 50% / 0.3);
    --glow-success: 0 0 15px hsl(142 71% 45% / 0.3);

    --gradient-primary: linear-gradient(135deg, hsl(224 64% 33%), hsl(200 80% 50%));
    --gradient-card: linear-gradient(145deg, hsl(224 45% 14%), hsl(224 45% 10%));
    --gradient-success: linear-gradient(135deg, hsl(142 71% 45%), hsl(160 60% 40%));
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-family: 'Inter', sans-serif;
  }

  code, .font-mono {
    font-family: 'JetBrains Mono', monospace;
  }
}

@layer components {
  .glass-card {
    @apply bg-card/60 backdrop-blur-xl border border-border/50 rounded-xl;
    box-shadow: var(--glow-primary);
  }

  .glow-border {
    @apply border border-primary/30;
    box-shadow: var(--glow-primary);
  }

  .gradient-text {
    @apply bg-clip-text text-transparent;
    background-image: var(--gradient-primary);
  }

  .animated-line {
    background: var(--gradient-primary);
    height: 2px;
    border-radius: 1px;
  }

  .pulse-dot {
    @apply w-2 h-2 rounded-full;
    background: hsl(var(--success));
    box-shadow: var(--glow-success);
    animation: pulse-glow 2s ease-in-out infinite;
  }

  .stat-value {
    font-family: 'JetBrains Mono', monospace;
    @apply font-bold;
  }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.2); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
