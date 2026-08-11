import { useEffect, useRef, useState } from 'react';
import logo from '../../../assets/pmel-logo.svg';

const initialMessages = [
  { role: 'assistant', text: 'Welcome to PMEL AI System. How can I help you today?' },
];

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(initialMessages);
  const [soundPlayed, setSoundPlayed] = useState(false);
  const pendingSoundRef = useRef(false);

  useEffect(() => {
    if (soundPlayed) return undefined;

    const playSound = async () => {
      let audioContext;
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return false;

        audioContext = new AudioContextClass();
        if (audioContext.state === 'suspended') {
          await audioContext.resume();
        }
        if (audioContext.state !== 'running') return false;

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
        gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.18);
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.2);
        oscillator.addEventListener('ended', () => {
          audioContext.close().catch(() => {});
        }, { once: true });
        return true;
      } catch {
        if (audioContext && audioContext.state !== 'closed') {
          audioContext.close().catch(() => {});
        }
        return false;
      }
    };

    const handleFirstInteraction = async () => {
      if (!pendingSoundRef.current) return;
      if (await playSound()) {
        pendingSoundRef.current = false;
        setSoundPlayed(true);
        window.removeEventListener('pointerdown', handleFirstInteraction);
        window.removeEventListener('keydown', handleFirstInteraction);
      }
    };

    const timeout = window.setTimeout(() => {
      setOpen(true);
      pendingSoundRef.current = true;
      window.addEventListener('pointerdown', handleFirstInteraction);
      window.addEventListener('keydown', handleFirstInteraction);
    }, 3000);

    return () => {
      window.clearTimeout(timeout);
      pendingSoundRef.current = false;
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [soundPlayed]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    setMessages((previous) => [
      ...previous,
      { role: 'user', text },
      { role: 'assistant', text: 'Thanks. A PMEL AI specialist will assist further. You can also use Contact Team for a guided demo.' },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-[min(20rem,calc(100vw-1rem))] rounded-2xl border border-indigo-300/30 bg-slate-950/90 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.45)] backdrop-blur">
          <div className="flex items-center gap-3">
            <img src={logo} alt="PMEL AI Assistant" className="h-9 w-9 rounded-xl border border-indigo-200 object-cover" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-300">PMEL AI Assistant</p>
              <p className="text-xs text-slate-300">Online now</p>
            </div>
          </div>
          <div className="mt-3 h-44 space-y-2 overflow-y-auto rounded-xl border border-indigo-300/30 bg-slate-900/70 p-2">
            {messages.map((item, index) => (
              <div
                key={`${item.role}-${index}`}
                className={`max-w-[92%] rounded-lg px-3 py-2 text-xs leading-relaxed ${item.role === 'assistant' ? 'bg-slate-800 text-slate-100' : 'ml-auto bg-indigo-600 text-white'}`}
              >
                {item.text}
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') handleSend();
              }}
              placeholder="Ask PMEL AI..."
              className="w-full rounded-lg border border-indigo-300/40 bg-slate-900 px-3 py-2 text-xs text-white outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-300/30"
            />
            <button
              type="button"
              onClick={handleSend}
              className="rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              Send
            </button>
          </div>
          <div className="mt-3 flex gap-2">
            <a href="#contact" className="rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700">
              Contact Team
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-indigo-300/40 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        className="group relative h-14 w-14 rounded-full border border-indigo-300/40 bg-slate-950 p-1 shadow-[0_12px_28px_rgba(15,23,42,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(15,23,42,0.4)]"
        aria-label="Open PMEL AI Assistant"
        title="PMEL AI Assistant"
      >
        <img src={logo} alt="PMEL AI Assistant" className="h-full w-full rounded-full object-cover" />
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />
      </button>
    </div>
  );
}
