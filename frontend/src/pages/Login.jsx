import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Login attempt', { email, password })
    navigate('/upload')
  }
   const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const COLORS = ['#7c3aed','#6366f1','#3b82f6','#0ea5e9','#8b5cf6','#a78bfa'];

    const nodes = Array.from({ length: 55 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2 + 1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      pulse: Math.random() * Math.PI * 2,
    }));

    const stars = Array.from({ length: 4 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight * 0.5,
      len: Math.random() * 120 + 60,
      speed: Math.random() * 4 + 3,
      opacity: 0,
      active: false,
      timer: Math.random() * 200,
    }));

    let frame = 0;
    let animId;

    function draw() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Move + draw nodes
      nodes.forEach(n => {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.03;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        const pr = n.r + Math.sin(n.pulse) * 0.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, pr, 0, Math.PI * 2);
        ctx.fillStyle = n.color + '99';
        ctx.fill();
      });

      // Connecting lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.18;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(139,92,246,${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Shooting stars
      stars.forEach(s => {
        if (!s.active) {
          s.timer--;
          if (s.timer <= 0) {
            s.active = true;
            s.x = Math.random() * canvas.width * 0.7;
            s.y = Math.random() * canvas.height * 0.4;
            s.opacity = 1;
            s.timer = Math.random() * 300 + 150;
          }
        } else {
          s.x += s.speed * 1.6;
          s.y += s.speed * 0.6;
          s.opacity -= 0.018;
          if (s.opacity <= 0) s.active = false;

          const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y - s.len * 0.4);
          grad.addColorStop(0, `rgba(167,139,250,${s.opacity})`);
          grad.addColorStop(1, 'rgba(167,139,250,0)');
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.len, s.y - s.len * 0.4);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(220,200,255,${s.opacity})`;
          ctx.fill();
        }
      });

      // Ripple rings every 180 frames
      if (frame % 180 === 0) {
        const rx = Math.random() * canvas.width;
        const ry = Math.random() * canvas.height;
        let rr = 0, ro = 0.4;
        const ripple = setInterval(() => {
          ctx.beginPath();
          ctx.arc(rx, ry, rr, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(139,92,246,${ro})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          rr += 3;
          ro -= 0.015;
          if (ro <= 0) clearInterval(ripple);
        }, 16);
      }

      animId = requestAnimationFrame(draw);
    }

    draw();

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-slate-950">

      {/* Animated canvas background */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
      />

      {/* Ambient orbs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }} />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '2s' }} />

      {/* Floating particles */}
      <div className="pointer-events-none absolute top-16 left-1/4 h-1.5 w-1.5 rounded-full bg-violet-400/40 animate-bounce" style={{ animationDuration: '2.6s' }} />
      <div className="pointer-events-none absolute top-32 right-1/4 h-1 w-1 rounded-full bg-sky-400/50 animate-bounce" style={{ animationDelay: '0.8s', animationDuration: '3s' }} />
      <div className="pointer-events-none absolute bottom-24 left-1/3 h-1.5 w-1.5 rounded-full bg-emerald-400/30 animate-bounce" style={{ animationDelay: '1.4s', animationDuration: '2.8s' }} />
      <div className="pointer-events-none absolute bottom-16 right-1/3 h-1 w-1 rounded-full bg-amber-400/40 animate-bounce" style={{ animationDelay: '0.3s', animationDuration: '3.4s' }} />

      <div className="relative z-10 w-full max-w-md">

        {/* Rotating rings */}
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2">
          <div className="h-36 w-36 rounded-full border border-dashed border-violet-500/20 animate-spin" style={{ animationDuration: '12s' }} />
        </div>
        <div className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2">
          <div className="h-20 w-20 rounded-full border border-dashed border-sky-500/20 animate-spin" style={{ animationDuration: '8s', animationDirection: 'reverse' }} />
        </div>

        {/* Card */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 shadow-2xl shadow-black/60 backdrop-blur-2xl ring-1 ring-white/5">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />

          <div className="px-8 py-10">

            {/* Logo + heading */}
            <div className="mb-8 text-center">
              <div className="relative mx-auto mb-4 flex h-12 w-12 items-center justify-center">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 blur-md opacity-60 scale-110" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 shadow-xl shadow-violet-500/40 transition-all duration-300 hover:scale-105 hover:rotate-3">
                  <span className="text-sm font-black text-white tracking-tight">AI</span>
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60" />
                    <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-slate-950 bg-violet-400" />
                  </span>
                </div>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-tight">
                AI Learning Platform
              </h1>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Log in to upload materials and generate
                <span className="text-violet-300 font-medium"> personalized learning modules</span>.
              </p>
            </div>

            <div className="mb-6 h-px w-full bg-gradient-to-r from-transparent via-white/8 to-transparent" />

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500" htmlFor="email">
                  Email
                </label>
                <div className="group relative">
                  <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
                    <svg className="h-4 w-4 text-slate-600 transition-colors duration-200 group-focus-within:text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/8 bg-white/5 pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 backdrop-blur-sm transition-all duration-200 focus:border-violet-500/60 focus:bg-violet-500/5 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500" htmlFor="password">
                  Password
                </label>
                <div className="group relative">
                  <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
                    <svg className="h-4 w-4 text-slate-600 transition-colors duration-200 group-focus-within:text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                  </div>
                  <input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/8 bg-white/5 pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 backdrop-blur-sm transition-all duration-200 focus:border-violet-500/60 focus:bg-violet-500/5 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group/btn relative mt-2 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-violet-500/50 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-violet-500/50"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 group-hover/btn:translate-x-full" />
                <svg className="h-4 w-4 transition-transform duration-300 group-hover/btn:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                </svg>
                Log in
                <svg className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </form>

            <p className="mt-6 text-center text-[11px] text-slate-600">
              This is an MVP UI. Authentication is not yet connected to a backend.
            </p>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-sky-400/30 to-transparent" />
        </div>
      </div>
    </div>
  )
}

export default Login

