/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Heart, Music, Music2, ChevronDown, Volume2, VolumeX, Sparkles } from 'lucide-react';

// Images provided by the user
const IMAGES = {
  capa: "https://raw.githubusercontent.com/caiquecustodiob/natacha/refs/heads/main/natacha.jpeg",
  na: "https://raw.githubusercontent.com/caiquecustodiob/natacha/refs/heads/main/foto%20de%20nois%20dois%20no%20free%20fire.jpeg",
  ta: "https://raw.githubusercontent.com/caiquecustodiob/natacha/refs/heads/main/caricatura%20anime.jpeg",
  cha: "https://raw.githubusercontent.com/caiquecustodiob/natacha/refs/heads/main/foto%20de%20nois%20no%20restaurante.jpeg",
  final: "https://raw.githubusercontent.com/caiquecustodiob/natacha/refs/heads/main/foto%20de%20nois%20dois.jpeg"
};

// YouTube Video ID for "Amor Puro - Djavan"
const VIDEO_ID = "U8nS--XLqMs";

const HeartParticles = () => {
  const [hearts, setHearts] = useState<{ id: number; left: number; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev.slice(-30),
        {
          id: Date.now(),
          left: Math.random() * 100,
          size: Math.random() * 15 + 10,
          duration: Math.random() * 8 + 7,
          delay: Math.random() * 2
        }
      ]);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {hearts.map(heart => (
          <motion.div
            key={heart.id}
            initial={{ y: "110vh", opacity: 0, scale: 0, rotate: 0 }}
            animate={{ 
              y: "-10vh", 
              opacity: [0, 0.4, 0.4, 0], 
              scale: [0.5, 1, 1, 0.8],
              rotate: [0, 45, -45, 0],
              x: [0, 20, -20, 0]
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: heart.duration, ease: "easeInOut", delay: heart.delay }}
            className="absolute text-rose-400/20"
            style={{ left: `${heart.left}%` }}
          >
            <Heart size={heart.size} fill="currentColor" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

const Section = ({ title, image, text, id, reverse = false }: { title: string; image: string; text: string[]; id: string; reverse?: boolean }) => {
  return (
    <section id={id} className="min-h-screen flex flex-col items-center justify-center px-4 md:px-12 py-24 relative overflow-hidden bg-stone-950">
      {/* Background Glow */}
      <div className={`absolute top-1/2 ${reverse ? 'left-0' : 'right-0'} -translate-y-1/2 w-[500px] h-[500px] bg-rose-500/5 rounded-full blur-[120px] pointer-events-none`} />
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 md:gap-24 items-center z-10">
        <motion.div 
          className={`order-2 ${reverse ? 'md:order-2' : 'md:order-1'}`}
          initial={{ opacity: 0, x: reverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div 
            className="inline-block mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-rose-500/50 text-sm tracking-[0.5em] font-medium uppercase block mb-2">Capítulo</span>
            <h2 className="text-7xl md:text-9xl font-serif italic text-rose-500 tracking-tighter leading-none">
              {title}
            </h2>
          </motion.div>
          
          <div className="space-y-6 text-stone-300 text-lg md:text-xl leading-relaxed font-light">
            {text.map((p, i) => (
              <motion.p 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="first-letter:text-3xl first-letter:font-serif first-letter:text-rose-400 first-letter:mr-1"
              >
                {p}
              </motion.p>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className={`order-1 ${reverse ? 'md:order-1' : 'md:order-2'} relative group`}
          initial={{ opacity: 0, scale: 0.95, rotate: reverse ? -2 : 2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl shadow-rose-950/40 border border-white/5">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-rose-500/30 rounded-tl-3xl pointer-events-none" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-rose-500/30 rounded-br-3xl pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
};

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    const loadYoutube = () => {
      if (!(window as any).YT) {
        const tag = document.createElement('script');
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }

      (window as any).onYouTubeIframeAPIReady = () => {
        playerRef.current = new (window as any).YT.Player('youtube-player', {
          height: '0',
          width: '0',
          videoId: VIDEO_ID,
          playerVars: {
            autoplay: 0,
            controls: 0,
            loop: 1,
            playlist: VIDEO_ID,
            origin: window.location.origin
          },
          events: {
            onReady: (event: any) => {
              console.log("Player ready");
            },
            onStateChange: (event: any) => {
              if (event.data === (window as any).YT.PlayerState.PLAYING) {
                setIsPlaying(true);
              } else {
                setIsPlaying(false);
              }
            }
          }
        });
      };

      // If API already loaded but callback not called
      if ((window as any).YT && (window as any).YT.Player) {
        (window as any).onYouTubeIframeAPIReady();
      }
    };

    loadYoutube();
  }, []);

  const startStory = () => {
    setHasStarted(true);
    const playMusic = () => {
      if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
        playerRef.current.unMute();
        playerRef.current.setVolume(100);
        playerRef.current.playVideo();
        setIsPlaying(true);
      } else {
        // Retry after a short delay if player isn't ready yet
        setTimeout(playMusic, 500);
      }
    };
    playMusic();
    document.getElementById('section-na')?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleMusic = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.playVideo();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="bg-stone-950 text-stone-100 selection:bg-rose-500/30 overflow-x-hidden">
      <HeartParticles />
      
      {/* Hidden YouTube Player */}
      <div id="youtube-player" className="hidden"></div>

      {/* Audio Control */}
      <AnimatePresence>
        {hasStarted && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="fixed top-6 right-6 z-[100]"
          >
            <button 
              onClick={toggleMusic}
              className="flex items-center gap-3 px-4 py-2 rounded-full bg-stone-900/80 backdrop-blur-xl border border-white/10 hover:bg-stone-800 transition-all group shadow-xl"
            >
              <span className="text-xs uppercase tracking-widest font-medium text-stone-400 group-hover:text-rose-400 transition-colors">
                {isPlaying ? 'Tocando' : 'Pausado'}
              </span>
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-rose-500/20">
                {isPlaying ? <Volume2 size={16} className="text-rose-400 animate-pulse" /> : <VolumeX size={16} className="text-stone-400" />}
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1 — CAPA */}
      <section className="relative h-[100svh] w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "linear" }}
          className="absolute inset-0"
        >
          <img 
            src={IMAGES.capa} 
            alt="Natacha" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-stone-950" />
        </motion.div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="mb-6"
          >
            <Sparkles className="text-rose-400 mx-auto mb-4 animate-pulse" size={32} />
            <h1 className="text-8xl md:text-[14rem] font-serif italic tracking-tighter text-white leading-none drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
              Natacha
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="space-y-6 max-w-2xl mx-auto"
          >
            <p className="text-xl md:text-2xl font-light text-stone-200 tracking-wide">
              Essa é a história de como um jogo virou destino.
            </p>
            <div className="h-px w-12 bg-rose-500/50 mx-auto" />
            <p className="text-lg md:text-xl italic text-rose-300/90 leading-relaxed">
              "De todas as coisas que o Free Fire poderia ter me dado… a mais preciosa foi você."
            </p>
          </motion.div>

          <motion.button
            onClick={startStory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2 }}
            className="mt-16 px-10 py-5 bg-rose-600 text-white rounded-full font-medium hover:bg-rose-500 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 mx-auto shadow-[0_0_30px_rgba(225,29,72,0.3)] group"
          >
            Começar nossa história
            <ChevronDown className="group-hover:translate-y-1 transition-transform" />
          </motion.button>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 md:left-auto md:right-12 md:translate-x-0 text-center md:text-right"
        >
          <p className="text-[10px] uppercase tracking-[0.4em] text-stone-500 mb-1">Para Natacha,</p>
          <p className="text-base font-serif italic text-stone-300">a melhor parte da minha vida.</p>
        </motion.div>
      </section>

      {/* 2 — SEÇÃO NA */}
      <Section 
        id="section-na"
        title="NA"
        image={IMAGES.na}
        text={[
          "Na imensidão de um jogo onde milhares de pessoas entram todos os dias apenas para passar o tempo… foi ali que o destino resolveu mudar a minha história.",
          "Entre partidas, tiros virtuais e conversas despretensiosas, apareceu você.",
          "No começo era apenas mais uma partida, mais uma jogadora, mais uma voz no microfone.",
          "Mas sem que eu percebesse, você começou a ocupar um espaço que nenhum jogo poderia explicar.",
          "Quem diria que no meio de uma partida de Free Fire eu encontraria alguém que mudaria minha vida de verdade."
        ]}
      />

      {/* 3 — SEÇÃO TA */}
      <Section 
        id="section-ta"
        title="TA"
        image={IMAGES.ta}
        reverse
        text={[
          "Talvez o mais bonito da nossa história seja que ela começou de uma forma improvável.",
          "A gente se conheceu através de uma tela.",
          "Sem abraços. Sem toque. Sem olhar nos olhos.",
          "Mesmo assim, algo entre nós começou a crescer.",
          "Conversas que viravam madrugada. Risadas que faziam qualquer dia ficar melhor. Momentos simples que, pouco a pouco, viraram sentimentos.",
          "E mesmo com a distância, algo dentro de mim já sabia…",
          "Aquilo não era apenas um jogo. Era o começo de algo muito maior."
        ]}
      />

      {/* 4 — SEÇÃO CHA */}
      <Section 
        id="section-cha"
        title="CHA"
        image={IMAGES.cha}
        text={[
          "Chama de destino. Chama de coincidência. Ou chama de milagre.",
          "Mas em algum momento, tudo aquilo que começou através de uma tela se transformou em algo real.",
          "Eu sei que nem sempre sou a pessoa mais delicada do mundo.",
          "Às vezes sou meio bruto, meio fechado… quase como naquela história da Bela e a Fera.",
          "Mas você teve algo que ninguém mais teve.",
          "Você teve paciência.",
          "Paciência para entender quem eu sou. Paciência para enxergar além das minhas imperfeições. E principalmente, paciência para caminhar comigo.",
          "E sem perceber… você mudou partes de mim que eu nem sabia que precisavam mudar."
        ]}
      />

      {/* 5 — TELA FINAL */}
      <section className="min-h-screen relative flex items-center justify-center overflow-hidden bg-stone-950">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.3 }}
          transition={{ duration: 3 }}
          className="absolute inset-0 blur-2xl scale-110"
        >
          <img 
            src={IMAGES.final} 
            alt="Nós" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="relative"
          >
            <Heart className="text-rose-500/20 absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 -z-10" fill="currentColor" />
            <p className="text-3xl md:text-5xl font-serif italic text-white leading-relaxed mb-20 drop-shadow-lg">
              "De todas as partidas que eu já joguei na vida… a única que eu realmente tive sorte foi a que me colocou na mesma equipe que você."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="space-y-6"
          >
            <div className="h-px w-24 bg-rose-500/30 mx-auto mb-8" />
            <h3 className="text-rose-400 text-xl md:text-2xl font-light tracking-[0.4em] uppercase">Feliz aniversário de namoro</h3>
            <p className="text-5xl md:text-8xl font-serif italic text-white tracking-tighter">Eu te amo, Natacha.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-24"
          >
            <div className="relative inline-block">
              <Heart className="text-rose-600 animate-pulse" fill="currentColor" size={56} />
              <div className="absolute inset-0 bg-rose-600 blur-2xl opacity-50 animate-pulse" />
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="py-16 text-center bg-stone-950 border-t border-white/5">
        <p className="text-stone-600 text-[10px] uppercase tracking-[0.5em] mb-2">Eternamente seu</p>
        <p className="text-stone-400 font-serif italic text-sm">Feito com amor para Natacha • 2026</p>
      </footer>

      {/* Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[200] opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
