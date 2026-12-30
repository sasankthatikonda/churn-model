
import { BrainCircuit } from "lucide-react";

const Header = () => {
  return (
    <header className="flex items-center justify-between bg-slate-900 px-8 py-5 text-white">
      <div className="flex items-center gap-3">
        <BrainCircuit size={32} className="text-cyan-400" />

        <div>
          <h1 className="text-xl font-bold">ChurnAI</h1>
          <p className="text-xs text-slate-400">
            MLOps Prediction Platform
          </p>
        </div>
      </div>

      <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm text-green-300">
        Model Dashboard
      </span>
    </header>
  );
};

export default Header;
