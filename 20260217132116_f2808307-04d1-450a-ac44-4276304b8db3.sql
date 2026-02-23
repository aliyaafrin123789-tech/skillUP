import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { branches } from '@/data/branches';
import { ArrowRight } from 'lucide-react';

const BranchCard = ({ branch, index }: { branch: typeof branches[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const navigate = useNavigate();
  const selectBranch = useAppStore((s) => s.selectBranch);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotateX(-y * 20);
    setRotateY(x * 20);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const handleSelect = () => {
    selectBranch(branch.id);
    navigate('/dashboard');
  };

  const Icon = branch.icon;
  const colorMap: Record<string, string> = {
    'neon-blue': 'text-neon-blue neon-glow-blue',
    'neon-purple': 'text-neon-purple neon-glow-purple',
    'neon-green': 'text-neon-green neon-glow-green',
    'neon-pink': 'text-neon-pink',
  };

  return (
    <motion.div
      ref={ref}
      className="perspective-1000"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="glass-card p-6 cursor-pointer group relative overflow-hidden"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        whileHover={{ z: 30 }}
      >
        {/* Glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />

        <div className="relative z-10">
          <div className={`w-12 h-12 rounded-lg bg-muted/50 flex items-center justify-center mb-4 ${colorMap[branch.color] || 'text-primary'}`}>
            <Icon size={24} />
          </div>
          <h3 className="font-heading text-lg font-semibold text-foreground mb-1">
            {branch.shortName}
          </h3>
          <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
            {branch.description}
          </p>
          <motion.button
            className="flex items-center gap-2 text-sm text-primary font-heading group-hover:gap-3 transition-all"
            onClick={handleSelect}
            whileTap={{ scale: 0.95 }}
          >
            Select Branch <ArrowRight size={14} />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const BranchSelection = () => {
  const user = useAppStore((s) => s.user);

  return (
    <div className="min-h-screen bg-background cyber-grid">
      {/* Ambient */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 py-12">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
            Choose Your <span className="text-primary neon-text-blue">Branch</span>
          </h1>
          <p className="text-muted-foreground font-body">
            {user?.name ? `Welcome ${user.name}! ` : ''}Select your engineering branch to get started
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {branches.map((branch, i) => (
            <BranchCard key={branch.id} branch={branch} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BranchSelection;
