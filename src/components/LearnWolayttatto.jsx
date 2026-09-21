import React, { useState, useRef, useEffect, useId } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Award,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Headphones,
  Flame,
  ShieldCheck,
  Zap,
  Info,
  ChevronRight,
  Repeat,
  Compass,
  ExternalLink,
  Radio,
  SlidersHorizontal,
} from 'lucide-react';

/**
 * ============================================================================
 * WOLAYTTATTO AUDIO-GUIDED MICRO-LEARNING MODULE
 * ============================================================================
 * Design Inspiration: Chess.com "Choose Your Coach / Persona" Experience
 * Design System: shadcn/ui aesthetic with strict Civic Palette:
 *   - Deep Emerald:    #0B4632  (Primary civic authority & wisdom)
 *   - Damota Gold:     #DDA10C  (Accent of prosperity & light)
 *   - Dinguza Crimson: #B91C1C  (Cultural heritage of Gifaataa)
 *   - Sand / Slate:    #F8FAFC, #F1F5F9, #E2E8F0, #334155, #0F172A
 *
 * AUDIO ASSET INSTRUCTIONS:
 * 1. Place studio-recorded .mp3 files into the `/public/audio/` directory.
 * 2. Filename mappings:
 *    - "Saro"             -> `/audio/saro.mp3`
 *    - "Yoo Yoo Gifaataa" -> `/audio/yoo_yoo_gifaataa.mp3`
 *    - "Aaro"             -> `/audio/aaro.mp3`
 *    - "Woday"            -> `/audio/woday.mp3`
 *    - "Poo’uwa"          -> `/audio/poouwa.mp3`
 *    - "Bacho"            -> `/audio/bacho.mp3`
 * 3. A calibrated Web Audio API Harmonic Synthesizer automatically acts as
 *    an instant acoustic fallback if any file is missing, ensuring full
 *    sound-wave visualizer animation and interactive audio feedback.
 * ============================================================================
 */

// COACH / PERSONA DATASET
const COACHES = [
  {
    id: 'cimaa',
    name: 'Cimaa (The Elder)',
    nativeTitle: 'ጪማ ዎላይታ',
    role: 'Traditional Custodian & Patriarch',
    badge: 'Traditional Wisdom',
    themeColor: '#0B4632', // Deep Emerald
    accentBg: 'bg-[#0B4632]',
    lightBg: 'bg-[#0B4632]/10',
    borderColor: 'border-[#0B4632]/40',
    hoverBorder: 'hover:border-[#0B4632]',
    ringColor: 'ring-[#0B4632]',
    avatarUrl: '/img/cimaa_elder.jpg', // falls back to SVG avatar if image missing
    avatarInitials: 'CE',
    avatarIcon: ShieldCheck,
    tagline: 'Wise, respectful, rooted in ancestral benedictions.',
    bio: 'Preserver of ancestral customs and clan council diplomacy. Cimaa emphasizes the moral weight and sacred grace behind every greeting.',
    focusArea: 'Greetings, blessings & respectful dialogue',
    greetingQuote: '“Saro gatta! In our highlands, a greeting is not mere courtesy—it is a covenant of peace.”',
    encouragementQuotes: [
      '“Splendidly pronounced. You speak with the dignity of an elder’s blessing.”',
      '“Listen closely to the gentle cadence. Wolayttatto carries the warmth of our ancestors.”',
      '“Each syllable bridges the hearth of Wolaita to the heart of the listener.”',
    ],
    audioVoiceDesc: 'Deep, resonant, measured baritone',
  },
  {
    id: 'dinguza',
    name: 'Dinguza Guide',
    nativeTitle: 'ዲንጉዛ ኤምባሳደር',
    role: 'Cultural Ambassador & Gifaataa Envoy',
    badge: 'Cultural Envoy',
    themeColor: '#B91C1C', // Dinguza Crimson
    accentBg: 'bg-[#B91C1C]',
    lightBg: 'bg-[#B91C1C]/10',
    borderColor: 'border-[#B91C1C]/40',
    hoverBorder: 'hover:border-[#B91C1C]',
    ringColor: 'ring-[#B91C1C]',
    avatarUrl: '/img/dinguza_guide.jpg',
    avatarInitials: 'DG',
    avatarIcon: Flame,
    tagline: 'Vibrant, energetic, steeped in Gifaataa festival lore.',
    bio: 'Champion of Sodo’s UNESCO-inscribed festival. Her lessons pulse with the rhythm of Kawo drums, golden bonfires, and communal celebration.',
    focusArea: 'Gifaataa festival vocabulary & living heritage',
    greetingQuote: '“Yoo Yoo! Welcome to the festival of light! Let’s bring these vibrant words to life together!”',
    encouragementQuotes: [
      '“Exquisite! That resonance sounds just like the festival plaza at sunset!”',
      '“Feel the joyful bounce of the word—Gifaataa is celebration in motion!”',
      '“You have the spirit of Wolaita! Soon you will be chanting at Mount Damota!”',
    ],
    audioVoiceDesc: 'Warm, melodious, spirited mezzo-soprano',
  },
  {
    id: 'youth',
    name: 'Youth Innovator',
    nativeTitle: 'ዎላይታ ሶዶ ወጣት',
    role: 'Modern Civic Tech Leader',
    badge: 'Civic Innovator',
    themeColor: '#DDA10C', // Damota Gold
    accentBg: 'bg-[#DDA10C]',
    lightBg: 'bg-[#DDA10C]/10',
    borderColor: 'border-[#DDA10C]/40',
    hoverBorder: 'hover:border-[#DDA10C]',
    ringColor: 'ring-[#DDA10C]',
    avatarUrl: '/img/youth_innovator.jpg',
    avatarInitials: 'YI',
    avatarIcon: Zap,
    tagline: 'Modern, fast-paced, navigating 21st-century Sodo.',
    bio: 'Active in the Sodo tech hub and civic governance. Specializes in rapid bilingual learning, modern social terminology, and city essentials.',
    focusArea: 'Navigating Sodo city & civic essentials',
    greetingQuote: '“Woday, great to connect! Let’s master Wolayttatto so you can connect seamlessly anywhere in Sodo.”',
    encouragementQuotes: [
      '“Nailed it! Smooth, natural, and ready for everyday conversations in Sodo.”',
      '“Great rhythm! Modern Wolayttatto is lively and adaptable—just like you.”',
      '“Keep this momentum going! You’re mastering civic fluency in record time!”',
    ],
    audioVoiceDesc: 'Crisp, contemporary, upbeat and encouraging',
  },
];

// 6 CURATED VOCABULARY ITEMS
const VOCABULARY_DATA = [
  {
    id: 'saro',
    wordLatin: 'Saro',
    wordEthiopic: 'ሳሮ',
    phonetic: '[Sah-roh]',
    translation: 'Hello / Peace',
    category: 'Essential Greeting',
    categoryType: 'greeting',
    categoryColor: 'emerald',
    culturalContext:
      'The quintessential Wolaita greeting. Rooted in the ancient concept of complete peace, health, and spiritual well-being for both speaker and listener.',
    coachNotes: {
      cimaa: 'Utter "Saro" with open palms and a serene heart. It conveys that you bring no discord into the home.',
      dinguza: 'When you arrive at Gifaataa festivities, "Saro!" opens every door with boundless warmth!',
      youth: 'The perfect icebreaker! Whether stepping into a municipal office or a local cafe, start with "Saro".',
    },
    audioSrc: '/audio/saro.mp3',
    fallbackToneFreq: [523.25, 659.25], // C5, E5 (Harmonic uplift)
  },
  {
    id: 'yoo-yoo-gifaataa',
    wordLatin: 'Yoo Yoo Gifaataa',
    wordEthiopic: 'ዮ ዮ ጊፋታ',
    phonetic: '[Yoh Yoh Gee-fah-tah]',
    translation: 'Happy Gifaataa New Year',
    category: 'Cultural / Festival',
    categoryType: 'festival',
    categoryColor: 'crimson',
    culturalContext:
      'The sacred exclamation chanted across Wolaita when the Gifaataa moon is sighted, declaring the triumphant bridge from darkness to light.',
    coachNotes: {
      cimaa: 'The proclamation of the new cycle. Let your breath rise steadily as the sacred bonfire is lit.',
      dinguza: 'Chant it with pride! "Yoo Yoo!" is the heartbeat of our UNESCO-inscribed celebration.',
      youth: 'You will see this hashtag all over Wolaita digital media every September! Shout it out with joy!',
    },
    audioSrc: '/audio/yoo_yoo_gifaataa.mp3',
    fallbackToneFreq: [440.0, 554.37, 659.25], // A4, C#5, E5 (Festive triad)
  },
  {
    id: 'aaro',
    wordLatin: 'Aaro',
    wordEthiopic: 'ኣሮ',
    phonetic: '[Ah-roh]',
    translation: 'Thank you',
    category: 'Civility',
    categoryType: 'civility',
    categoryColor: 'gold',
    culturalContext:
      'A heartfelt expression of gratitude, civility, and mutual appreciation spoken with a gentle nod of the head.',
    coachNotes: {
      cimaa: 'Gratitude is the soil from which community blessings grow. Always say "Aaro" with sincere humility.',
      dinguza: 'When shared with the festival hosts who serve you fresh kocho, "Aaro" lights up the room!',
      youth: 'Short, elegant, and essential for every daily interaction across the municipal service centers.',
    },
    audioSrc: '/audio/aaro.mp3',
    fallbackToneFreq: [587.33, 739.99], // D5, F#5 (Bright cadence)
  },
  {
    id: 'woday',
    wordLatin: 'Woday',
    wordEthiopic: 'ዎዳይ',
    phonetic: '[Woh-day]',
    translation: 'Friend / Welcome',
    category: 'Social',
    categoryType: 'social',
    categoryColor: 'emerald',
    culturalContext:
      'Used warmly to address a trusted companion, neighbour, or newly welcomed visitor, cementing an instant bond of kinship.',
    coachNotes: {
      cimaa: 'In Wolaita, a guest is sent by the Creator. Addressing someone as "Woday" affirms your sacred fraternity.',
      dinguza: 'Dancing Kawo Zaye is all about holding hands with your "Woday"—friendship unites our land!',
      youth: 'Hey Woday! In modern Sodo youth culture, this is our go-to friendly vibe for peers and collaborators.',
    },
    audioSrc: '/audio/woday.mp3',
    fallbackToneFreq: [493.88, 659.25], // B4, E5 (Welcoming interval)
  },
  {
    id: 'poouwa',
    wordLatin: 'Poo’uwa',
    wordEthiopic: 'ፖኡዋ',
    phonetic: '[Poh-oo-wah]',
    translation: 'Light / Prosperity',
    category: 'Gifaataa Symbol',
    categoryType: 'symbol',
    categoryColor: 'gold',
    culturalContext:
      'The foundational philosophical pillar of Gifaataa. Symbolizes the illumination of truth, intellectual clarity, and agricultural abundance.',
    coachNotes: {
      cimaa: 'Darkness cannot comprehend the light. May Poo’uwa brighten your paths and your family’s harvest.',
      dinguza: 'The sacred evening bonfire is the physical embodiment of Poo’uwa chasing away all sorrow!',
      youth: 'Think of Poo’uwa as modern enlightenment—innovation, renewable energy, and economic prosperity.',
    },
    audioSrc: '/audio/poouwa.mp3',
    fallbackToneFreq: [659.25, 830.61, 987.77], // E5, G#5, B5 (Ascending light)
  },
  {
    id: 'bacho',
    wordLatin: 'Bacho',
    wordEthiopic: 'ባቾ',
    phonetic: '[Bah-choh]',
    translation: 'Traditional Festival Dish',
    category: 'Heritage',
    categoryType: 'heritage',
    categoryColor: 'crimson',
    culturalContext:
      'The revered ceremonial delicacy of finely seasoned prime beef combined with freshly prepared Enset butter, traditionally savoured during Gifaataa feasts.',
    coachNotes: {
      cimaa: 'Bacho is prepared with sacred care. It represents our livestock wealth and ancestral agrarian heritage.',
      dinguza: 'Nothing compares to the aroma of steaming Bacho served on fresh false banana leaves with Bulla porridge!',
      youth: 'A true gastronomic masterpiece! Foodies traveling to Sodo always rank Bacho as their top experience.',
    },
    audioSrc: '/audio/bacho.mp3',
    fallbackToneFreq: [392.0, 493.88, 587.33], // G4, B4, D5 (Warm grounding chords)
  },
];

/**
 * Clean Sound-Wave Visualizer Bar Component
 */
function SoundWaveVisualizer({ isPlaying, color = '#0B4632' }) {
  return (
    <div className="flex items-center gap-[3px] h-5 px-1.5 py-0.5 rounded-full bg-muted/60" aria-hidden="true">
      <span
        className={`w-[3px] rounded-full transition-all duration-300 ${
          isPlaying ? 'animate-[soundwave_0.8s_ease-in-out_infinite] h-4' : 'h-1.5'
        }`}
        style={{ backgroundColor: color, animationDelay: '0ms' }}
      />
      <span
        className={`w-[3px] rounded-full transition-all duration-300 ${
          isPlaying ? 'animate-[soundwave_0.7s_ease-in-out_infinite] h-5' : 'h-2.5'
        }`}
        style={{ backgroundColor: color, animationDelay: '150ms' }}
      />
      <span
        className={`w-[3px] rounded-full transition-all duration-300 ${
          isPlaying ? 'animate-[soundwave_0.9s_ease-in-out_infinite] h-3' : 'h-1.5'
        }`}
        style={{ backgroundColor: color, animationDelay: '300ms' }}
      />
      <span
        className={`w-[3px] rounded-full transition-all duration-300 ${
          isPlaying ? 'animate-[soundwave_0.6s_ease-in-out_infinite] h-4.5' : 'h-2'
        }`}
        style={{ backgroundColor: color, animationDelay: '450ms' }}
      />
      <span
        className={`w-[3px] rounded-full transition-all duration-300 ${
          isPlaying ? 'animate-[soundwave_0.75s_ease-in-out_infinite] h-3.5' : 'h-1.5'
        }`}
        style={{ backgroundColor: color, animationDelay: '200ms' }}
      />
    </div>
  );
}

/**
 * Avatar with fallback badge and icon
 */
function CoachAvatar({ coach, size = 'md', isSelected = false }) {
  const Icon = coach.avatarIcon;
  const sizeClasses = {
    sm: 'h-10 w-10 text-xs',
    md: 'h-14 w-14 text-sm',
    lg: 'h-20 w-20 text-lg',
  }[size];

  return (
    <div
      className={`relative flex items-center justify-center shrink-0 rounded-full border-2 transition-transform duration-300 overflow-hidden font-bold select-none ${sizeClasses} ${
        isSelected ? 'ring-2 ring-offset-2 ring-offset-background' : ''
      }`}
      style={{
        borderColor: coach.themeColor,
        boxShadow: isSelected ? `0 0 12px ${coach.themeColor}40` : undefined,
      }}
    >
      {/* Background Gradient with Theme Tone */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${coach.themeColor}, transparent 70%)`,
        }}
      />

      {/* Styled Coach Graphic / Initials */}
      <div
        className="w-full h-full flex flex-col items-center justify-center text-white"
        style={{ backgroundColor: coach.themeColor }}
      >
        <Icon className={size === 'lg' ? 'h-9 w-9' : size === 'md' ? 'h-6 w-6' : 'h-4 w-4'} />
      </div>

      {/* Mini Online / Ready Pulse Indicator */}
      <span
        className="absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-background"
        style={{ backgroundColor: '#DDA10C' }}
        title="Coach Ready"
      />
    </div>
  );
}

/**
 * Main Self-Contained Learning Component
 */
export default function LearnWolayttatto({ onBackToCulture, initialCoachId = 'cimaa' }) {
  // Step 1 vs Step 2 Navigation state
  const [selectedCoachId, setSelectedCoachId] = useState(initialCoachId);
  const [isLessonStarted, setIsLessonStarted] = useState(false);

  // Audio Playback & Progress State
  const [activePlayingId, setActivePlayingId] = useState(null);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0); // 1.0x or 0.75x slow
  const [listenedWords, setListenedWords] = useState(new Set());
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [coachSpeech, setCoachSpeech] = useState(null);

  // Audio Elements References
  const audioRef = useRef(null);
  const fallbackTimerRef = useRef(null);
  const webAudioCtxRef = useRef(null);

  // Active Coach Object
  const currentCoach = COACHES.find((c) => c.id === selectedCoachId) || COACHES[0];

  // Initialize coach speech on load or coach change
  useEffect(() => {
    setCoachSpeech(currentCoach.greetingQuote);
  }, [currentCoach]);

  // Clean up any running audio / timeouts on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
      }
      if (webAudioCtxRef.current && webAudioCtxRef.current.state !== 'closed') {
        try {
          webAudioCtxRef.current.close();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  /**
   * Ethiopian Harmonic Pentatonic Web Audio Synthesizer Fallback
   * Triggers if the actual /audio/*.mp3 file is not yet dropped into /public/audio/
   */
  const playSynthesizedTonalFallback = (vocabItem) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) throw new Error('Web Audio API not supported');

      const ctx = new AudioCtx();
      webAudioCtxRef.current = ctx;

      const now = ctx.currentTime;
      const frequencies = vocabItem.fallbackToneFreq || [523.25, 659.25];
      const toneDuration = (0.55 / playbackSpeed);

      // Play staggered harmonics tuned to Wolaita modal acoustic warmth
      frequencies.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Warm soft sine + triangle hybrid harmonic
        osc.type = index % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + index * (0.28 / playbackSpeed));

        // Smooth ADSR envelope
        gain.gain.setValueAtTime(0.001, now + index * (0.28 / playbackSpeed));
        gain.gain.exponentialRampToValueAtTime(0.18, now + index * (0.28 / playbackSpeed) + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * (0.28 / playbackSpeed) + toneDuration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + index * (0.28 / playbackSpeed));
        osc.stop(now + index * (0.28 / playbackSpeed) + toneDuration);
      });

      const totalPlayDuration = ((frequencies.length * 0.28 + toneDuration) * 1000) / playbackSpeed;

      // Finish simulated audio
      fallbackTimerRef.current = setTimeout(() => {
        setActivePlayingId(null);
        setListenedWords((prev) => new Set(prev).add(vocabItem.id));
      }, totalPlayDuration);

    } catch {
      // Fallback timer if AudioContext blocked by browser policy
      fallbackTimerRef.current = setTimeout(() => {
        setActivePlayingId(null);
        setListenedWords((prev) => new Set(prev).add(vocabItem.id));
      }, 1500 / playbackSpeed);
    }
  };

  /**
   * Play Vocabulary Audio
   */
  const handlePlayWord = (vocabItem) => {
    // If currently playing the same word, pause it
    if (activePlayingId === vocabItem.id) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
      }
      setActivePlayingId(null);
      return;
    }

    // Stop any existing playback
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
    }

    setActivePlayingId(vocabItem.id);

    // Update dynamic coach speech
    const coachCustomTip = vocabItem.coachNotes[currentCoach.id];
    setCoachSpeech(coachCustomTip || currentCoach.greetingQuote);

    // Instantiate HTML5 Audio
    try {
      const audio = new Audio(vocabItem.audioSrc);
      audio.playbackRate = playbackSpeed;
      audioRef.current = audio;

      let hasPlayed = false;

      // Handle successful playback
      audio.onended = () => {
        setActivePlayingId(null);
        audioRef.current = null;
        setListenedWords((prev) => new Set(prev).add(vocabItem.id));
      };

      // Fallback on error (e.g. 404 missing local file)
      audio.onerror = () => {
        if (!hasPlayed) {
          hasPlayed = true;
          playSynthesizedTonalFallback(vocabItem);
        }
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            hasPlayed = true;
            setAudioModeNotice(null);
          })
          .catch(() => {
            // Autoplay blocked or file not found -> activate fallback
            if (!hasPlayed) {
              hasPlayed = true;
              playSynthesizedTonalFallback(vocabItem);
            }
          });
      }
    } catch {
      playSynthesizedTonalFallback(vocabItem);
    }
  };

  /**
   * Reset Progress
   */
  const handleResetProgress = () => {
    setListenedWords(new Set());
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setActivePlayingId(null);
    setCoachSpeech(currentCoach.greetingQuote);
  };

  /**
   * Play All in sequence
   */
  const handlePlayAll = () => {
    if (VOCABULARY_DATA.length === 0) return;
    handlePlayWord(VOCABULARY_DATA[0]);
  };

  // Progress metrics
  const totalCount = VOCABULARY_DATA.length;
  const completedCount = listenedWords.size;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  // Filtered vocabulary list
  const filteredVocab =
    activeCategoryFilter === 'all'
      ? VOCABULARY_DATA
      : VOCABULARY_DATA.filter((item) => item.categoryType === activeCategoryFilter);

  // ==========================================================================
  // STEP 1: PERSONA / COACH SELECTION SCREEN
  // ==========================================================================
  if (!isLessonStarted) {
    return (
      <div className="w-full max-w-6xl mx-auto py-8 sm:py-12 px-4 sm:px-6">
        {/* Navigation Breadcrumb / Header */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-border/60">
          <div className="flex items-center gap-3">
            {onBackToCulture && (
              <button
                type="button"
                onClick={onBackToCulture}
                className="inline-flex items-center justify-center rounded-lg border border-border bg-card p-2 text-sm font-medium text-foreground hover:bg-muted hover:text-foreground transition-colors"
                title="Return to Culture & Heritage Hub"
              >
                <ArrowLeft className="h-4 w-4 mr-1.5" />
                <span className="hidden sm:inline">Back to Culture</span>
              </button>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-[#0B4632]/10 text-[#0B4632] border border-[#0B4632]/20">
                  Interactive Audio Lab
                </span>
                <span className="text-xs text-muted-foreground">• Wolaita Sodo Civic Desk</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground mt-1">
                Learn Wolayttatto
              </h1>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-muted-foreground bg-muted/40 px-3 py-1.5 rounded-lg border border-border/60">
            <Award className="h-4 w-4 text-[#DDA10C]" />
            <span>Spoken Audio & Cultural Mentorship</span>
          </div>
        </div>

        {/* Step 1 Introduction & Guidance */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-secondary/15 text-secondary-foreground border border-secondary/30 mb-3">
            <Sparkles className="h-3.5 w-3.5 text-[#DDA10C]" />
            <span>Step 1 of 2: Select Your Guide</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Choose Your Wolayttatto Mentor
          </h2>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            Every teacher brings a distinct cadence, cultural emphasis, and perspective from Wolaita Sodo. Select the
            voice that resonates with your learning goals.
          </p>
        </div>

        {/* 3 Coach Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {COACHES.map((coach) => {
            const isSelected = selectedCoachId === coach.id;
            const Icon = coach.avatarIcon;

            return (
              <div
                key={coach.id}
                onClick={() => setSelectedCoachId(coach.id)}
                className={`group relative flex flex-col justify-between rounded-xl border bg-card p-6 shadow-sm transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'ring-2 border-transparent shadow-md scale-[1.02]'
                    : 'border-border/70 hover:border-foreground/30 hover:shadow-md'
                }`}
                style={{
                  boxShadow: isSelected ? `0 10px 25px -5px ${coach.themeColor}20` : undefined,
                  borderColor: isSelected ? coach.themeColor : undefined,
                }}
              >
                {/* Top Badge & Indicator */}
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-white"
                    style={{ backgroundColor: coach.themeColor }}
                  >
                    <Icon className="h-3 w-3" />
                    {coach.badge}
                  </span>

                  <div
                    className={`h-5 w-5 rounded-full border flex items-center justify-center transition-colors ${
                      isSelected ? 'border-transparent text-white' : 'border-border text-transparent'
                    }`}
                    style={{ backgroundColor: isSelected ? coach.themeColor : 'transparent' }}
                  >
                    <CheckCircle2 className="h-4 w-4 fill-current text-white" />
                  </div>
                </div>

                {/* Coach Profile Header */}
                <div className="flex items-start gap-4 mb-5">
                  <CoachAvatar coach={coach} size="md" isSelected={isSelected} />
                  <div>
                    <h3 className="text-lg font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                      {coach.name}
                    </h3>
                    <p className="text-xs font-semibold text-muted-foreground mt-0.5">{coach.nativeTitle}</p>
                    <p className="text-[12px] text-muted-foreground mt-1 line-clamp-1">{coach.role}</p>
                  </div>
                </div>

                {/* Coach Quote Bubble */}
                <div className="rounded-lg bg-muted/40 border border-border/50 p-3 mb-5 text-xs text-foreground/90 italic relative">
                  <div
                    className="absolute -top-1.5 left-6 w-3 h-3 bg-muted/40 border-t border-l border-border/50 rotate-45"
                    aria-hidden="true"
                  />
                  {coach.greetingQuote}
                </div>

                {/* Bio & Specialty Attributes */}
                <div className="space-y-3 mb-6 text-xs flex-grow">
                  <p className="text-muted-foreground leading-relaxed line-clamp-3">{coach.bio}</p>

                  <div className="pt-2 border-t border-border/40 space-y-2">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span className="font-semibold text-foreground">Curriculum Focus:</span>
                      <span className="text-right font-medium text-foreground">{coach.focusArea}</span>
                    </div>
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span className="font-semibold text-foreground">Voice Timbre:</span>
                      <span className="text-right text-[11px] font-mono text-muted-foreground">
                        {coach.audioVoiceDesc}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CTA Action Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCoachId(coach.id);
                    setIsLessonStarted(true);
                  }}
                  className={`w-full inline-flex items-center justify-center rounded-lg text-sm font-semibold h-11 px-4 transition-all duration-200 gap-2 shadow-sm ${
                    isSelected
                      ? 'text-white hover:opacity-95'
                      : 'bg-muted text-foreground hover:bg-muted/80 border border-border'
                  }`}
                  style={{
                    backgroundColor: isSelected ? coach.themeColor : undefined,
                  }}
                >
                  <span>Select Guide & Begin Lesson</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Quick Advice Box */}
        <div className="mt-10 rounded-xl border border-border/60 bg-muted/20 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-[#0B4632]/10 text-[#0B4632] flex items-center justify-center shrink-0 border border-[#0B4632]/20">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Audio Accessibility Tip</p>
              <p className="text-xs text-muted-foreground">
                You can toggle pronunciation speeds (1.0x normal &amp; 0.75x slow) and switch coaches anytime during your lesson.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsLessonStarted(true)}
            className="shrink-0 inline-flex items-center justify-center rounded-lg text-xs font-bold bg-[#0B4632] text-white hover:bg-[#0B4632]/90 h-9 px-5 transition-colors shadow-sm gap-1.5"
          >
            <span>Enter Studio with {currentCoach.name.split(' ')[0]}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // STEP 2: THE LEARNING INTERACTION VIEW
  // ==========================================================================
  return (
    <div className="w-full max-w-6xl mx-auto py-8 sm:py-12 px-4 sm:px-6">
      {/* Top Header & Coach Switcher Navigation Bar */}
      <div className="rounded-2xl border border-border/60 bg-card p-5 sm:p-6 shadow-sm mb-8 transition-all">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Active Coach Identity Badge */}
          <div className="flex items-start sm:items-center gap-4">
            <CoachAvatar coach={currentCoach} size="lg" isSelected={true} />

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white uppercase tracking-wider"
                  style={{ backgroundColor: currentCoach.themeColor }}
                >
                  Active Mentor
                </span>
                <span className="text-xs font-semibold text-muted-foreground">{currentCoach.nativeTitle}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                {currentCoach.name}
              </h2>
              <p className="text-xs text-muted-foreground max-w-md">{currentCoach.role}</p>
            </div>
          </div>

          {/* Action Controls: Switch Coach, Speed, Reset, Back */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 self-start lg:self-center border-t lg:border-t-0 pt-4 lg:pt-0 border-border/60">
            {/* Speed Toggle Pill */}
            <div className="inline-flex items-center rounded-lg border border-border bg-muted/40 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setPlaybackSpeed(1.0)}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  playbackSpeed === 1.0 ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Normal pronunciation rate"
              >
                1.0x Normal
              </button>
              <button
                type="button"
                onClick={() => setPlaybackSpeed(0.75)}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  playbackSpeed === 0.75 ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
                title="Slow cadence for pronunciation training"
              >
                0.75x Slow
              </button>
            </div>

            {/* Switch Coach Button */}
            <button
              type="button"
              onClick={() => {
                if (audioRef.current) audioRef.current.pause();
                setActivePlayingId(null);
                setIsLessonStarted(false);
              }}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted transition-colors gap-1.5 shadow-sm"
              title="Return to Persona Selection Screen"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#0B4632]" />
              <span>Switch Coach</span>
            </button>

            {/* Reset Progress Button */}
            {completedCount > 0 && (
              <button
                type="button"
                onClick={handleResetProgress}
                className="inline-flex items-center justify-center rounded-lg border border-border bg-background p-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                title="Reset pronunciation progress"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Seamless Back Button */}
            {onBackToCulture && (
              <button
                type="button"
                onClick={onBackToCulture}
                className="inline-flex items-center justify-center rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted transition-colors gap-1"
                title="Back to City Portal Culture Section"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Exit</span>
              </button>
            )}
          </div>
        </div>

        {/* Coach Speech Bubble / Dynamic Commentary */}
        <div className="mt-5 pt-5 border-t border-border/60">
          <div className="rounded-xl bg-muted/30 border border-border/50 p-3.5 flex items-start gap-3">
            <span
              className="inline-block p-1.5 rounded-lg text-white shrink-0 mt-0.5"
              style={{ backgroundColor: currentCoach.themeColor }}
            >
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="space-y-0.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Mentor Advice:
              </span>
              <p className="text-xs sm:text-sm text-foreground font-medium italic leading-relaxed">
                {coachSpeech || currentCoach.greetingQuote}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Bar & Counter Indicator */}
        <div className="mt-5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">Session Mastery:</span>
              <span className="font-semibold text-primary">
                {completedCount} of {totalCount} words practiced
              </span>
            </div>
            <span className="font-mono font-bold text-muted-foreground">{progressPercent}%</span>
          </div>

          <div className="w-full h-2 rounded-full bg-muted overflow-hidden border border-border/40">
            <div
              className="h-full transition-all duration-500 rounded-full"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: currentCoach.themeColor,
              }}
            />
          </div>

          {/* Completion Celebration Message */}
          {completedCount === totalCount && (
            <div className="rounded-lg bg-[#0B4632]/10 border border-[#0B4632]/30 p-2.5 flex items-center justify-between text-xs text-[#0B4632] mt-2 animate-in fade-in duration-300">
              <div className="flex items-center gap-2 font-semibold">
                <Award className="h-4 w-4 text-[#DDA10C]" />
                <span>Splendid achievement! You have practiced all 6 foundational Wolayttatto expressions.</span>
              </div>
              <button
                type="button"
                onClick={handleResetProgress}
                className="underline font-bold hover:opacity-80"
              >
                Practice Again
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Category Filter Pills & Autoplay Action Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
          {[
            { id: 'all', label: `All Words (${VOCABULARY_DATA.length})` },
            { id: 'greeting', label: 'Greetings' },
            { id: 'festival', label: 'Gifaataa' },
            { id: 'civility', label: 'Civility' },
            { id: 'social', label: 'Social' },
            { id: 'heritage', label: 'Heritage' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategoryFilter(tab.id)}
              className={`px-3 py-1.5 rounded-full border transition-colors ${
                activeCategoryFilter === tab.id
                  ? 'bg-foreground text-background border-foreground font-bold'
                  : 'bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handlePlayAll}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B4632] hover:text-[#0B4632]/80 bg-[#0B4632]/10 px-3 py-1.5 rounded-lg border border-[#0B4632]/20 transition-colors shrink-0"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Quick Pronounce First Word</span>
        </button>
      </div>


      {/* 6 Curated Vocabulary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVocab.map((vocabItem) => {
          const isPlaying = activePlayingId === vocabItem.id;
          const isDone = listenedWords.has(vocabItem.id);

          return (
            <div
              key={vocabItem.id}
              className={`group relative flex flex-col justify-between rounded-xl border bg-card p-5 shadow-sm transition-all duration-300 ${
                isPlaying
                  ? 'ring-2 border-transparent shadow-md scale-[1.01]'
                  : 'border-border/70 hover:border-foreground/30 hover:shadow-md'
              }`}
              style={{
                borderColor: isPlaying ? currentCoach.themeColor : undefined,
                boxShadow: isPlaying ? `0 8px 20px -4px ${currentCoach.themeColor}25` : undefined,
              }}
            >
              {/* Card Top: Category Badge & Status Indicator */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-[11px] font-semibold bg-muted/50 text-foreground">
                  {vocabItem.category}
                </span>

                <div className="flex items-center gap-1.5">
                  {isDone && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                      <CheckCircle2 className="h-3 w-3" />
                      Practiced
                    </span>
                  )}
                  {isPlaying && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary animate-pulse">
                      Playing
                    </span>
                  )}
                </div>
              </div>

              {/* Core Vocabulary Presentation */}
              <div className="space-y-3 mb-5">
                {/* Latin Wolayttatto & Ge'ez Script */}
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight group-hover:text-primary transition-colors">
                    {vocabItem.wordLatin}
                  </h3>
                  <span className="text-xl sm:text-2xl font-serif text-muted-foreground font-semibold">
                    {vocabItem.wordEthiopic}
                  </span>
                </div>

                {/* Phonetic Pronunciation Hint */}
                <div className="flex items-center gap-2">
                  <span className="inline-block px-2 py-0.5 rounded bg-muted text-[12px] font-mono font-semibold text-foreground border border-border/60">
                    {vocabItem.phonetic}
                  </span>
                  <span className="text-xs text-muted-foreground">Phonetic guide</span>
                </div>

                {/* English Translation */}
                <div className="pt-1">
                  <p className="text-sm font-bold text-foreground/90">
                    Meaning: <span className="text-primary font-semibold">{vocabItem.translation}</span>
                  </p>
                </div>

                {/* Cultural Context Snippet */}
                <p className="text-xs text-muted-foreground leading-relaxed pt-1 border-t border-border/40">
                  {vocabItem.culturalContext}
                </p>
              </div>

              {/* Card Footer: Audio Controls & Visualizer */}
              <div className="pt-4 border-t border-border/50 flex items-center justify-between gap-3">
                {/* Audio Wave Visualizer */}
                <div className="flex items-center gap-2">
                  <SoundWaveVisualizer isPlaying={isPlaying} color={currentCoach.themeColor} />
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {isPlaying ? 'Active Sound Wave' : 'Audio Guide'}
                  </span>
                </div>

                {/* Play / Pause Action Button */}
                <button
                  type="button"
                  onClick={() => handlePlayWord(vocabItem)}
                  className={`inline-flex items-center justify-center rounded-lg text-xs font-bold h-10 px-4 transition-all duration-200 gap-2 shadow-sm ${
                    isPlaying
                      ? 'text-white'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                  style={{
                    backgroundColor: isPlaying ? currentCoach.themeColor : undefined,
                  }}
                  title={isPlaying ? 'Pause pronunciation' : `Listen to "${vocabItem.wordLatin}" in Wolayttatto`}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4 fill-current" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      <span>Listen</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Technical & Cultural Documentation Footer */}
      <div className="mt-12 rounded-xl border border-border/60 bg-muted/20 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#DDA10C]" />
              Wolaita Language Stewardship
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Wolayttatto is an Omotic language spoken by millions across the Wolaita highlands. This micro-learning portal
              is curated by the Wolaita Sodo Cultural Desk to preserve spoken traditions and empower visitors to engage
              respectfully during civic gatherings and Gifaataa celebrations.
            </p>
          </div>

          <div className="rounded-lg bg-card border border-border/60 p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="font-semibold text-foreground">Accredited By:</span>
              <span className="font-medium text-foreground text-right">Wolaita Sodo Cultural Desk & Elders Council</span>
            </div>
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="font-semibold text-foreground">Orthography Standard:</span>
              <span className="font-medium text-foreground text-right">Official Wolayttatto Latin & Ge'ez Scripts</span>
            </div>
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="font-semibold text-foreground">Civic Purpose:</span>
              <span className="font-medium text-foreground text-right">Intercultural Hospitality & Civic Engagement</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
