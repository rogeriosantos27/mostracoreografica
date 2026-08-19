import React, { useState, useMemo } from 'react';
import { CheckCircle, AlertCircle, ArrowLeft, Play, Loader2, RefreshCw } from 'lucide-react';
import fundoEnigma from './assets/images/fundo_enigma2_1787142785085.jpg';
import { generatePuzzle, evaluateClueForUI } from './lib/generator';

const getColumnVisuals = (cor: string) => {
  switch (cor) {
    case "Amarelo": return { head: "bg-yellow-400 text-yellow-900 border-yellow-500", cell: "bg-yellow-300/80 border-yellow-400", select: "bg-yellow-50 text-yellow-900 border-yellow-500" };
    case "Azul": return { head: "bg-blue-500 text-white border-blue-600", cell: "bg-blue-400/80 border-blue-500", select: "bg-blue-50 text-blue-900 border-blue-600" };
    case "Branco": return { head: "bg-slate-200 text-slate-800 border-slate-300", cell: "bg-slate-100/90 border-slate-200", select: "bg-white text-slate-800 border-slate-300" };
    case "Verde": return { head: "bg-emerald-500 text-white border-emerald-600", cell: "bg-emerald-400/80 border-emerald-500", select: "bg-emerald-50 text-emerald-900 border-emerald-600" };
    case "Vermelho": return { head: "bg-red-500 text-white border-red-600", cell: "bg-red-400/80 border-red-500", select: "bg-red-50 text-red-900 border-red-600" };
    default: return { head: "bg-slate-800 text-white border-slate-700", cell: "", select: "bg-white border-gray-300 text-slate-700" };
  }
};

export default function App() {
  const [gameState, setGameState] = useState<'MENU' | 'GENERATING' | 'PLAYING'>('MENU');
  const [puzzle, setPuzzle] = useState<any>(null);
  const [board, setBoard] = useState<any[]>([]);

  const startGame = (difficulty: string) => {
    setGameState('GENERATING');
    // Allow UI to render the loading state
    setTimeout(() => {
      const p = generatePuzzle(difficulty);
      if (p) {
        setPuzzle(p);
        setBoard(
          Array(p.N).fill(null).map(() => {
            const colObj: any = {};
            p.activeCategories.forEach((cat: any) => {
              colObj[cat.id] = "";
            });
            return colObj;
          })
        );
        setGameState('PLAYING');
      } else {
        alert("Falha ao gerar o puzzle. Tente novamente.");
        setGameState('MENU');
      }
    }, 50);
  };

  const handleSelectChange = (col: number, cat: string, value: string) => {
    const newBoard = [...board];
    newBoard[col] = { ...newBoard[col], [cat]: value };
    setBoard(newBoard);
  };

  const duplicates = useMemo(() => {
    if (!puzzle) return [];
    const dups = Array(puzzle.N).fill(null).map(() => ({} as Record<string, boolean>));
    for (const cat of puzzle.activeCategories.map((c: any) => c.id)) {
      const counts: Record<string, number> = {};
      for (let i = 0; i < puzzle.N; i++) {
        const val = board[i][cat];
        if (val) counts[val] = (counts[val] || 0) + 1;
      }
      for (let i = 0; i < puzzle.N; i++) {
        const val = board[i][cat];
        if (val && counts[val] > 1) {
          dups[i][cat] = true;
        }
      }
    }
    return dups;
  }, [board, puzzle]);

  const clueStates = useMemo(() => {
    if (!puzzle) return [];
    const itemCol = Array.from({ length: puzzle.M }, () => Array(puzzle.N).fill(-1));
    const cellMatrix = Array.from({ length: puzzle.N }, () => Array(puzzle.M).fill(-1));
    for (let col = 0; col < puzzle.N; col++) {
      const colData = board[col];
      for (let c = 0; c < puzzle.M; c++) {
        const cat = puzzle.activeCategories[c];
        const val = colData[cat.id];
        if (val) {
          const v = cat.options.indexOf(val);
          if (v !== -1) {
            itemCol[c][v] = col;
            cellMatrix[col][c] = v;
          }
        }
      }
    }
    return puzzle.clues.map((clue: any) => evaluateClueForUI(clue, itemCol, cellMatrix, puzzle.N));
  }, [board, puzzle]);

  const isWon = useMemo(() => {
    if (!puzzle) return false;
    const allFilled = board.every(col => puzzle.activeCategories.every((c: any) => col[c.id] !== ""));
    const noDuplicates = duplicates.every(col => Object.keys(col).length === 0);
    const allSatisfied = clueStates.every((state: string) => state === 'satisfied');
    return allFilled && noDuplicates && allSatisfied;
  }, [board, duplicates, clueStates, puzzle]);

  if (gameState === 'MENU' || gameState === 'GENERATING') {
    return (
      <div className="min-h-screen relative flex items-center justify-center font-sans p-4">
        <div className="fixed inset-0 w-full h-full z-[-2]">
          <img src={fundoEnigma} alt="Fundo" className="w-full h-full object-cover object-center" />
        </div>
        <div className="bg-black/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/20 max-w-md w-full text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-yellow-400 mb-4 drop-shadow-md">Mostra Coreográfica</h1>
          <p className="text-gray-200 text-sm sm:text-base mb-8 px-2">Resolva o enigma lógico descobrindo a ordem das apresentações. Cada partida gera um desafio novo e único!</p>
          
          {gameState === 'GENERATING' ? (
            <div className="flex flex-col items-center justify-center space-y-4 py-8">
              <Loader2 className="w-12 h-12 text-yellow-400 animate-spin" />
              <p className="text-yellow-400 font-bold animate-pulse text-lg">Criando um novo desafio...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <button onClick={() => startGame('Fácil')} className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 sm:py-4 rounded-xl transition-all hover:scale-105 shadow-lg">
                <Play className="w-5 h-5" /> Nível Fácil
              </button>
              <button onClick={() => startGame('Médio')} className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 sm:py-4 rounded-xl transition-all hover:scale-105 shadow-lg">
                <Play className="w-5 h-5" /> Nível Médio
              </button>
              <button onClick={() => startGame('Difícil')} className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold py-3 sm:py-4 rounded-xl transition-all hover:scale-105 shadow-lg">
                <Play className="w-5 h-5" /> Nível Difícil
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const columnsArray = Array.from({ length: puzzle.N }, (_, i) => i);

  return (
    <div className="min-h-screen relative overflow-x-hidden font-sans pb-8 sm:pb-12">
      <div className="fixed inset-0 w-full h-full z-[-2]">
        <img src={fundoEnigma} alt="Fundo Festival de Dança" className="w-full h-full object-cover object-center" />
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 pt-4 sm:pt-6 flex justify-between items-center relative z-20">
        <button onClick={() => setGameState('MENU')} className="inline-flex items-center text-white text-sm sm:text-base font-bold drop-shadow-md hover:text-yellow-400 transition-colors bg-black/40 px-3 py-1.5 rounded-lg border border-white/20">
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1" /> Menu
        </button>
        
        <button onClick={() => startGame(puzzle.N === 4 ? 'Fácil' : (puzzle.M === 4 ? 'Médio' : 'Difícil'))} className="inline-flex items-center text-white text-sm sm:text-base font-bold drop-shadow-md hover:text-yellow-400 transition-colors bg-black/40 px-3 py-1.5 rounded-lg border border-white/20">
          <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> Novo Desafio
        </button>
      </div>

      <header className="text-center px-3 sm:px-4 py-4 sm:py-6 max-w-4xl mx-auto relative z-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-400 mb-2 sm:mb-3 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] leading-tight">
          Mostra Coreográfica
        </h1>
        <p className="text-white text-sm sm:text-lg md:text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] px-2">
          Descubra a ordem correta das apresentações associando as informações!
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-2 sm:px-4 flex flex-col-reverse lg:flex-row gap-4 sm:gap-8 items-start relative z-10">
        
        {/* Clues Section */}
        <div className="flex-1 w-full bg-black/50 backdrop-blur-md p-3 sm:p-6 rounded-xl sm:rounded-2xl shadow-2xl border border-white/10">
          <h2 className="text-xl sm:text-2xl font-bold text-yellow-400 mb-4 sm:mb-6 drop-shadow-md flex items-center gap-2">
            🔍 Pistas do Festival
          </h2>
          <ul className="space-y-2 sm:space-y-3">
            {puzzle.clues.map((clue: any, index: number) => {
              const state = clueStates[index];
              const parts = clue.text.split(' ');
              const firstWord = parts[0];
              const rest = parts.slice(1).join(' ');
              
              return (
                <li 
                  key={clue.id}
                  className={`
                    p-2.5 sm:p-4 rounded-lg shadow-md transition-all duration-300 text-xs sm:text-sm lg:text-base border-l-4 leading-snug
                    ${state === 'pending' ? 'bg-white/95 border-l-slate-400 text-slate-800 hover:bg-white' : ''}
                    ${state === 'violated' ? 'bg-red-100 border-l-red-600 text-red-900 font-medium' : ''}
                    ${state === 'satisfied' ? 'bg-gray-200 border-l-gray-500 text-gray-500 line-through opacity-80' : ''}
                  `}
                >
                  <span className={`font-bold mr-1 ${state === 'violated' ? 'text-red-700' : (state === 'satisfied' ? 'text-gray-600' : 'text-black')}`}>
                    {index + 1}. {firstWord}
                  </span>
                  {rest}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Board Section */}
        <div className="flex-[1.4] w-full bg-black/50 backdrop-blur-md p-3 sm:p-6 rounded-xl sm:rounded-2xl shadow-2xl border border-white/10 overflow-hidden flex flex-col">
          <div className="flex justify-between items-end mb-3 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-yellow-400 drop-shadow-md flex items-center gap-2 m-0">
              📋 Tabela
            </h2>
            <div className="lg:hidden text-yellow-300 text-[10px] sm:text-xs font-semibold animate-pulse mb-1 whitespace-nowrap bg-black/30 px-2 py-1 rounded-full border border-yellow-300/30">
              Deslize para ver ➔
            </div>
          </div>
          
          <div className="overflow-x-auto bg-white/95 rounded-xl shadow-inner border border-gray-200 scroll-smooth custom-scrollbar pb-1">
            <table className={`w-full text-left border-collapse ${puzzle.N === 4 ? 'min-w-[500px]' : 'min-w-[600px] sm:min-w-[700px]'}`}>
              <thead>
                <tr>
                  <th className="sticky left-0 z-20 bg-slate-800 text-white font-bold p-2 sm:p-4 border border-slate-700 w-[16%] shadow-[2px_0_5px_-2px_rgba(0,0,0,0.3)] text-xs sm:text-sm">Categoria</th>
                  {columnsArray.map(col => {
                    const corValue = board[col]?.Cor || "";
                    const visuals = getColumnVisuals(corValue);
                    return (
                      <th key={col} className={`font-bold p-2 sm:p-4 border text-center shadow-sm transition-colors duration-300 text-xs sm:text-sm ${visuals.head}`} style={{ width: `${84 / puzzle.N}%` }}>
                        {col === 0 ? "Primeira" : col === 1 ? "Segunda" : col === 2 ? "Terceira" : col === 3 ? "Quarta" : "Quinta"}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {puzzle.activeCategories.map((cat: any, rowIndex: number) => (
                  <tr key={cat.id} className={rowIndex % 2 === 0 ? 'bg-slate-50/50' : 'bg-transparent'}>
                    <td className={`sticky left-0 z-10 p-2 sm:p-3 font-bold text-slate-800 border border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] text-xs sm:text-sm ${rowIndex % 2 === 0 ? 'bg-slate-100' : 'bg-white'}`}>
                      {cat.label}
                    </td>
                    {columnsArray.map(col => {
                      const val = board[col][cat.id];
                      const isDup = duplicates[col][cat.id];
                      const corValue = board[col]?.Cor || "";
                      const visuals = getColumnVisuals(corValue);
                      
                      return (
                        <td key={col} className={`p-1.5 sm:p-2 border border-slate-200 transition-colors duration-300 ${visuals.cell}`}>
                          <select 
                            value={val}
                            onChange={(e) => handleSelectChange(col, cat.id, e.target.value)}
                            disabled={isWon}
                            className={`
                              w-full p-1.5 sm:p-2.5 text-xs sm:text-sm md:text-base rounded-md border outline-none cursor-pointer transition-all duration-200 font-medium shadow-sm
                              ${isWon ? 'bg-green-100 border-green-500 text-green-900 appearance-none text-center font-bold' : ''}
                              ${!isWon && isDup ? 'bg-red-50 border-red-500 ring-1 sm:ring-2 ring-red-400 text-red-900' : ''}
                              ${!isWon && !isDup ? visuals.select : ''}
                            `}
                          >
                            <option value=""></option>
                            {cat.options.map((opt: string) => {
                              const isUsedElsewhere = columnsArray.some(c => c !== col && board[c][cat.id] === opt);
                              return (
                                <option key={opt} value={opt} disabled={isUsedElsewhere}>
                                  {opt} {isUsedElsewhere ? '(Em uso)' : ''}
                                </option>
                              );
                            })}
                          </select>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 sm:mt-8 flex flex-col items-center min-h-[60px] sm:min-h-[80px]">
            {isWon ? (
              <div className="p-4 sm:p-6 rounded-xl flex flex-col items-center gap-2 sm:gap-3 w-full justify-center animate-in fade-in zoom-in duration-500 shadow-2xl bg-green-100 border-4 border-green-500 text-green-900 text-center">
                <div className="flex items-center gap-2 text-xl sm:text-2xl font-black uppercase tracking-wide">
                  <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 shrink-0" />
                  Enigma Resolvido!
                </div>
                <p className="text-sm sm:text-lg font-medium text-green-800">Parabéns! Todas as peças se encaixaram perfeitamente.</p>
              </div>
            ) : (
              clueStates.includes('violated') && (
                <div className="p-3 sm:p-4 rounded-lg flex items-center gap-2 sm:gap-3 w-full justify-center text-sm sm:text-lg font-bold animate-in fade-in zoom-in duration-300 shadow-lg bg-red-100 text-red-800 border-2 border-red-500 text-center">
                  <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 shrink-0" />
                  Existem conflitos! Revise as pistas vermelhas.
                </div>
              )
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
