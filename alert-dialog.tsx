import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gamepad2, Shuffle, ListOrdered, Bug, Globe, GitBranch,
  ToggleLeft, Mic, Crown, ChevronRight, CheckCircle2, XCircle,
  RotateCcw, Star, Zap,
} from 'lucide-react';

interface GameProps {
  topicName: string;
  games: GameData[];
}

export interface GameData {
  type: 'concept-match' | 'order-logic' | 'spot-bug' | 'real-life' | 'build-flow' | 'true-false' | 'interview-sim' | 'level-boss';
  title: string;
  items: any[];
}

const gameIcons: Record<string, any> = {
  'concept-match': Shuffle,
  'order-logic': ListOrdered,
  'spot-bug': Bug,
  'real-life': Globe,
  'build-flow': GitBranch,
  'true-false': ToggleLeft,
  'interview-sim': Mic,
  'level-boss': Crown,
};

const gameLabels: Record<string, string> = {
  'concept-match': 'Concept Match',
  'order-logic': 'Order the Logic',
  'spot-bug': 'Spot the Bug',
  'real-life': 'Real-Life Scenario',
  'build-flow': 'Build the Flow',
  'true-false': 'True/False Blitz',
  'interview-sim': 'Interview Sim',
  'level-boss': 'Level Boss Challenge',
};

/* ── Main Component ── */
const LearnByPlay = ({ topicName, games }: GameProps) => {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  if (games.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <Gamepad2 size={32} className="text-muted-foreground mx-auto mb-3" />
        <p className="text-muted-foreground font-body">No games available yet for {topicName}.</p>
      </div>
    );
  }

  const currentGame = games.find(g => g.type === activeGame);

  return (
    <div>
      {!activeGame ? (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground font-body mb-4">Pick a game to learn <span className="text-primary font-semibold">{topicName}</span> concepts interactively!</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {games.map((game, i) => {
              const Icon = gameIcons[game.type] || Gamepad2;
              return (
                <motion.button
                  key={game.type}
                  className="glass-card p-5 text-left group hover:border-primary/30 transition-colors"
                  onClick={() => setActiveGame(game.type)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -2 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-sm font-semibold text-foreground">{game.title}</h3>
                      <p className="text-xs text-muted-foreground">{gameLabels[game.type]}</p>
                    </div>
                    <ChevronRight size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      ) : (
        <div>
          <button
            onClick={() => setActiveGame(null)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 font-heading"
          >
            <RotateCcw size={14} /> Back to games
          </button>
          {currentGame && <GameRenderer game={currentGame} />}
        </div>
      )}
    </div>
  );
};

/* ── Game Renderer ── */
const GameRenderer = ({ game }: { game: GameData }) => {
  switch (game.type) {
    case 'concept-match': return <ConceptMatchGame game={game} />;
    case 'order-logic': return <OrderLogicGame game={game} />;
    case 'spot-bug': return <SpotBugGame game={game} />;
    case 'real-life': return <RealLifeGame game={game} />;
    case 'build-flow': return <BuildFlowGame game={game} />;
    case 'true-false': return <TrueFalseGame game={game} />;
    case 'interview-sim': return <InterviewSimGame game={game} />;
    case 'level-boss': return <LevelBossGame game={game} />;
    default: return <p className="text-muted-foreground">Unknown game type.</p>;
  }
};

/* ── Concept Match ── */
const ConceptMatchGame = ({ game }: { game: GameData }) => {
  const [selected, setSelected] = useState<{ left: number | null; right: number | null }>({ left: null, right: null });
  const [matched, setMatched] = useState<number[]>([]);
  const [wrong, setWrong] = useState(false);
  const items: { concept: string; definition: string }[] = game.items;
  const [shuffledRight] = useState(() => [...items].sort(() => Math.random() - 0.5));

  const handleSelect = (side: 'left' | 'right', idx: number) => {
    const next = { ...selected, [side]: idx };
    setSelected(next);
    setWrong(false);
    if (next.left !== null && next.right !== null) {
      const leftItem = items[next.left];
      const rightItem = shuffledRight[next.right];
      if (leftItem.definition === rightItem.definition) {
        setMatched(prev => [...prev, next.left!, next.right! + 100]);
        setSelected({ left: null, right: null });
      } else {
        setWrong(true);
        setTimeout(() => { setSelected({ left: null, right: null }); setWrong(false); }, 800);
      }
    }
  };

  const allMatched = matched.length === items.length * 2;

  return (
    <div className="glass-card p-5">
      <h3 className="font-heading text-base font-semibold text-foreground mb-1">{game.title}</h3>
      <p className="text-xs text-muted-foreground mb-4">Match each concept to its correct definition.</p>
      {allMatched ? (
        <FeedbackBanner type="success" message="All matched! Great job! 🎉" />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            {items.map((item, i) => (
              <button
                key={i}
                disabled={matched.includes(i)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body transition-all ${
                  matched.includes(i) ? 'bg-accent/10 text-accent line-through opacity-50' :
                  selected.left === i ? (wrong ? 'bg-destructive/20 border-destructive/50 border' : 'bg-primary/20 border-primary/50 border') :
                  'bg-muted/30 hover:bg-muted/50'
                }`}
                onClick={() => handleSelect('left', i)}
              >
                {item.concept}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            {shuffledRight.map((item, i) => (
              <button
                key={i}
                disabled={matched.includes(i + 100)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-body transition-all ${
                  matched.includes(i + 100) ? 'bg-accent/10 text-accent line-through opacity-50' :
                  selected.right === i ? (wrong ? 'bg-destructive/20 border-destructive/50 border' : 'bg-primary/20 border-primary/50 border') :
                  'bg-muted/30 hover:bg-muted/50'
                }`}
                onClick={() => handleSelect('right', i)}
              >
                {item.definition}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ── Order the Logic ── */
const OrderLogicGame = ({ game }: { game: GameData }) => {
  const items: { steps: string[]; hint?: string }[] = game.items;
  const challenge = items[0];
  const [userOrder, setUserOrder] = useState<string[]>([]);
  const [pool, setPool] = useState(() => [...challenge.steps].sort(() => Math.random() - 0.5));
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);

  const addStep = (step: string) => {
    setUserOrder(prev => [...prev, step]);
    setPool(prev => prev.filter(s => s !== step));
    setResult(null);
  };

  const removeStep = (step: string) => {
    setPool(prev => [...prev, step]);
    setUserOrder(prev => prev.filter(s => s !== step));
    setResult(null);
  };

  const checkOrder = () => {
    const correct = JSON.stringify(userOrder) === JSON.stringify(challenge.steps);
    setResult(correct ? 'correct' : 'wrong');
  };

  const reset = () => {
    setUserOrder([]);
    setPool([...challenge.steps].sort(() => Math.random() - 0.5));
    setResult(null);
  };

  return (
    <div className="glass-card p-5">
      <h3 className="font-heading text-base font-semibold text-foreground mb-1">{game.title}</h3>
      <p className="text-xs text-muted-foreground mb-4">Arrange the steps in the correct logical order.</p>
      {challenge.hint && <p className="text-xs text-primary/70 mb-3 font-body">💡 {challenge.hint}</p>}

      <div className="mb-4">
        <p className="text-xs font-heading text-muted-foreground mb-2">Your order:</p>
        <div className="min-h-[40px] p-2 bg-muted/20 rounded-lg flex flex-wrap gap-2">
          {userOrder.map((step, i) => (
            <button key={i} onClick={() => removeStep(step)} className="px-3 py-1.5 rounded-md bg-primary/20 text-primary text-xs font-body hover:bg-primary/30 transition-colors">
              {i + 1}. {step}
            </button>
          ))}
          {userOrder.length === 0 && <span className="text-xs text-muted-foreground/50">Click steps below to add...</span>}
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs font-heading text-muted-foreground mb-2">Available steps:</p>
        <div className="flex flex-wrap gap-2">
          {pool.map((step, i) => (
            <button key={i} onClick={() => addStep(step)} className="px-3 py-1.5 rounded-md bg-muted/30 text-foreground/70 text-xs font-body hover:bg-muted/50 transition-colors">
              {step}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={checkOrder} disabled={pool.length > 0} className="px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm font-heading hover:bg-primary/30 disabled:opacity-40 transition-all">
          Check Order
        </button>
        <button onClick={reset} className="px-4 py-2 rounded-lg bg-muted/30 text-muted-foreground text-sm font-heading hover:bg-muted/50 transition-all">
          Reset
        </button>
      </div>

      {result && <FeedbackBanner type={result === 'correct' ? 'success' : 'error'} message={result === 'correct' ? 'Correct order! 🎉' : 'Not quite right. Try again!'} />}
    </div>
  );
};

/* ── Spot the Bug ── */
const SpotBugGame = ({ game }: { game: GameData }) => {
  const items: { code: string; bugLine: number; explanation: string; fixed: string }[] = game.items;
  const [current, setCurrent] = useState(0);
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const challenge = items[current];
  const lines = challenge.code.split('\n');

  const handleLineClick = (lineIdx: number) => {
    if (revealed) return;
    setSelectedLine(lineIdx);
    setRevealed(true);
  };

  const next = () => {
    setCurrent(prev => Math.min(prev + 1, items.length - 1));
    setSelectedLine(null);
    setRevealed(false);
  };

  return (
    <div className="glass-card p-5">
      <h3 className="font-heading text-base font-semibold text-foreground mb-1">{game.title}</h3>
      <p className="text-xs text-muted-foreground mb-4">Click the line that contains the bug. ({current + 1}/{items.length})</p>

      <div className="bg-muted/30 rounded-lg p-3 mb-4 overflow-x-auto">
        {lines.map((line, i) => (
          <button
            key={i}
            onClick={() => handleLineClick(i)}
            className={`block w-full text-left px-2 py-1 text-xs font-mono rounded transition-all ${
              revealed && i === challenge.bugLine ? 'bg-destructive/20 text-destructive' :
              revealed && selectedLine === i && i !== challenge.bugLine ? 'bg-destructive/10' :
              !revealed ? 'hover:bg-primary/10 cursor-pointer' : ''
            }`}
          >
            <span className="text-muted-foreground/50 mr-3 select-none">{i + 1}</span>{line}
          </button>
        ))}
      </div>

      {revealed && (
        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>
          <FeedbackBanner
            type={selectedLine === challenge.bugLine ? 'success' : 'error'}
            message={selectedLine === challenge.bugLine ? 'Correct! You found the bug!' : `Bug was on line ${challenge.bugLine + 1}`}
          />
          <p className="text-xs text-muted-foreground mt-2 font-body">💡 {challenge.explanation}</p>
          <div className="mt-2 bg-accent/5 rounded-lg p-3">
            <p className="text-xs font-heading text-accent mb-1">Fixed code:</p>
            <pre className="text-xs font-mono text-foreground/80">{challenge.fixed}</pre>
          </div>
          {current < items.length - 1 && (
            <button onClick={next} className="mt-3 px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm font-heading hover:bg-primary/30 transition-all">
              Next Challenge →
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
};

/* ── Real-Life Scenario ── */
const RealLifeGame = ({ game }: { game: GameData }) => {
  const items: { scenario: string; question: string; options: string[]; correctIdx: number; explanation: string }[] = game.items;
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const q = items[current];

  return (
    <div className="glass-card p-5">
      <h3 className="font-heading text-base font-semibold text-foreground mb-1">{game.title}</h3>
      <p className="text-xs text-muted-foreground mb-3">({current + 1}/{items.length})</p>
      <div className="bg-muted/20 rounded-lg p-4 mb-4">
        <p className="text-sm text-foreground/90 font-body">{q.scenario}</p>
        <p className="text-sm text-primary font-heading mt-2">{q.question}</p>
      </div>
      <div className="space-y-2">
        {q.options.map((opt, i) => (
          <button
            key={i}
            disabled={selected !== null}
            onClick={() => setSelected(i)}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-body transition-all ${
              selected === null ? 'bg-muted/30 hover:bg-muted/50' :
              i === q.correctIdx ? 'bg-accent/20 text-accent' :
              selected === i ? 'bg-destructive/20 text-destructive' : 'bg-muted/30 opacity-50'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      {selected !== null && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3">
          <FeedbackBanner type={selected === q.correctIdx ? 'success' : 'error'} message={selected === q.correctIdx ? 'Correct!' : 'Not quite!'} />
          <p className="text-xs text-muted-foreground mt-2 font-body">💡 {q.explanation}</p>
          {current < items.length - 1 && (
            <button onClick={() => { setCurrent(c => c + 1); setSelected(null); }} className="mt-3 px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm font-heading">
              Next →
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
};

/* ── Build the Flow ── */
const BuildFlowGame = ({ game }: { game: GameData }) => {
  // Reuse OrderLogicGame logic but with "flow" terminology
  return <OrderLogicGame game={{ ...game, title: game.title }} />;
};

/* ── True/False Blitz ── */
const TrueFalseGame = ({ game }: { game: GameData }) => {
  const items: { statement: string; answer: boolean; explanation: string }[] = game.items;
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const q = items[current];
  const isFinished = current >= items.length;

  if (isFinished) {
    return (
      <div className="glass-card p-5 text-center">
        <Star size={32} className="text-accent mx-auto mb-3" />
        <h3 className="font-heading text-lg font-semibold text-foreground">Blitz Complete!</h3>
        <p className="text-2xl font-display text-primary mt-2">{score}/{items.length}</p>
        <button onClick={() => { setCurrent(0); setScore(0); setAnswered(null); }} className="mt-4 px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm font-heading">
          Play Again
        </button>
      </div>
    );
  }

  const handleAnswer = (ans: boolean) => {
    setAnswered(ans);
    if (ans === q.answer) setScore(s => s + 1);
  };

  const next = () => { setCurrent(c => c + 1); setAnswered(null); };

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading text-base font-semibold text-foreground">{game.title}</h3>
        <span className="text-xs text-primary font-heading">{current + 1}/{items.length} • Score: {score}</span>
      </div>
      <div className="bg-muted/20 rounded-lg p-4 mb-4">
        <p className="text-sm text-foreground/90 font-body">{q.statement}</p>
      </div>
      {answered === null ? (
        <div className="flex gap-3">
          <button onClick={() => handleAnswer(true)} className="flex-1 py-3 rounded-lg bg-accent/10 text-accent font-heading text-sm hover:bg-accent/20 transition-all">✅ True</button>
          <button onClick={() => handleAnswer(false)} className="flex-1 py-3 rounded-lg bg-destructive/10 text-destructive font-heading text-sm hover:bg-destructive/20 transition-all">❌ False</button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <FeedbackBanner type={answered === q.answer ? 'success' : 'error'} message={answered === q.answer ? 'Correct!' : `Wrong! The answer is ${q.answer ? 'True' : 'False'}.`} />
          <p className="text-xs text-muted-foreground mt-2 font-body">💡 {q.explanation}</p>
          <button onClick={next} className="mt-3 px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm font-heading">Next →</button>
        </motion.div>
      )}
    </div>
  );
};

/* ── Interview Sim ── */
const InterviewSimGame = ({ game }: { game: GameData }) => {
  const items: { question: string; sampleAnswer: string; tips: string[] }[] = game.items;
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const q = items[current];

  return (
    <div className="glass-card p-5">
      <h3 className="font-heading text-base font-semibold text-foreground mb-1">{game.title}</h3>
      <p className="text-xs text-muted-foreground mb-4">Practice answering interview questions. ({current + 1}/{items.length})</p>
      <div className="bg-muted/20 rounded-lg p-4 mb-4">
        <p className="text-sm text-primary font-heading">🎤 "{q.question}"</p>
      </div>
      {!showAnswer ? (
        <button onClick={() => setShowAnswer(true)} className="px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm font-heading hover:bg-primary/30">
          Show Sample Answer
        </button>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="bg-accent/5 rounded-lg p-4 mb-3">
            <p className="text-xs font-heading text-accent mb-1">Sample Answer:</p>
            <p className="text-sm text-foreground/80 font-body">{q.sampleAnswer}</p>
          </div>
          {q.tips.length > 0 && (
            <div className="space-y-1 mb-3">
              <p className="text-xs font-heading text-muted-foreground">Tips:</p>
              {q.tips.map((tip, i) => <p key={i} className="text-xs text-muted-foreground/80 font-body">• {tip}</p>)}
            </div>
          )}
          {current < items.length - 1 && (
            <button onClick={() => { setCurrent(c => c + 1); setShowAnswer(false); }} className="px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm font-heading">
              Next Question →
            </button>
          )}
        </motion.div>
      )}
    </div>
  );
};

/* ── Level Boss ── */
const LevelBossGame = ({ game }: { game: GameData }) => {
  // Combination challenge - similar to spot the bug but harder
  return <SpotBugGame game={game} />;
};

/* ── Feedback Banner ── */
const FeedbackBanner = ({ type, message }: { type: 'success' | 'error'; message: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 5 }}
    animate={{ opacity: 1, y: 0 }}
    className={`flex items-center gap-2 mt-3 px-4 py-2.5 rounded-lg text-sm font-body ${
      type === 'success' ? 'bg-accent/10 text-accent' : 'bg-destructive/10 text-destructive'
    }`}
  >
    {type === 'success' ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
    {message}
  </motion.div>
);

export default LearnByPlay;
