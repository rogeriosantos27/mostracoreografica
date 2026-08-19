import React, { useState, useMemo } from 'react';
import { CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import fundoEnigma from './assets/images/fundo_enigma2_1787142785085.jpg';

const CATEGORIES = [
  { id: "Professor", label: "Professor", options: ["Adrielly", "Anderson", "Hariane", "Jessy", "Vitor"] },
  { id: "Nome", label: "Aluna", options: ["Camilly", "Clarice", "Julia", "Kauanny", "Ketlein"] },
  { id: "Coreografia", label: "Coreografia", options: ["Frevo", "Funk", "Junina", "Pau de Fita", "Samba"] },
  { id: "Idade", label: "Idade", options: ["8 anos", "9 anos", "10 anos", "11 anos", "12 anos"] },
  { id: "Cor", label: "Figurino", options: ["Amarelo", "Azul", "Branco", "Verde", "Vermelho"] }
];

const CLUES = [
  "1. A apresentação de Junina acontece exatamente entre a garota de 12 anos e a coreografia de Frevo, nessa ordem.",
  "2. A coreografia de Funk acontece imediatamente após a apresentação de Pau de Fita.",
  "3. A coreografia de Samba é a Terceira a ser apresentada, imediatamente antes da vez de Camilly.",
  "4. O professor Anderson lidera a coreografia de Funk, e sua aluna não se chama Julia.",
  "5. A professora Hariane é a primeira a se apresentar, imediatamente antes do professor Anderson.",
  "6. As alunas Ketlein e Clarice vão se apresentar uma logo após a outra.",
  "7. O figurino Azul é usado imediatamente após a apresentação com o figurino Vermelho.",
  "8. A aluna Kauanny se apresenta imediatamente antes da menina de 10 anos.",
  "9. O professor Vitor escolheu o figurino Vermelho, sua aluna é a Clarice, e eles estão na Terceira posição.",
  "10. A aluna que dança Frevo tem exatamente 8 anos.",
  "11. O figurino Verde pertence a quem ensaia com a professora Hariane.",
  "12. O figurino Amarelo foi o escolhido para a apresentação da aluna Ketlein.",
  "13. A aluna que veste Verde se apresenta ao lado da aluna que vai dançar Funk.",
  "14. A apresentação com o figurino Vermelho ocorre imediatamente antes da garota de 9 anos.",
  "15. A professora Jessy orienta a aluna Julia, que se apresenta na Quinta posição (última)."
];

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
  const [board, setBoard] = useState(
    Array(5).fill(null).map(() => ({
      Professor: "", Nome: "", Coreografia: "", Idade: "", Cor: ""
    }))
  );

  const handleSelectChange = (col: number, cat: string, value: string) => {
    const newBoard = [...board];
    newBoard[col] = { ...newBoard[col], [cat]: value };
    setBoard(newBoard);
  };

  // 1. Identify Duplicates dynamically
  const duplicates = useMemo(() => {
    const dups = Array(5).fill(null).map(() => ({} as Record<string, boolean>));
    for (const cat of CATEGORIES.map(c => c.id)) {
      const counts: Record<string, number> = {};
      for (let i = 0; i < 5; i++) {
        const val = board[i][cat as keyof typeof board[0]];
        if (val) counts[val] = (counts[val] || 0) + 1;
      }
      for (let i = 0; i < 5; i++) {
        const val = board[i][cat as keyof typeof board[0]];
        if (val && counts[val] > 1) {
          dups[i][cat] = true;
        }
      }
    }
    return dups;
  }, [board]);

  // 2. Evaluate Clues dynamically
  const clueStates = useMemo(() => {
    const states: ('pending' | 'violated' | 'satisfied')[] = Array(15).fill('pending');
    const idx = (cat: string, val: string) => board.findIndex(col => col[cat as keyof typeof col] === val);

    // Helper functions for common variables
    const i12 = idx("Idade", "12 anos");
    const iJun = idx("Coreografia", "Junina");
    const iFre = idx("Coreografia", "Frevo");
    const iFunk = idx("Coreografia", "Funk");
    const iPau = idx("Coreografia", "Pau de Fita");
    const iSamba = idx("Coreografia", "Samba");
    const iCam = idx("Nome", "Camilly");
    const iAnd = idx("Professor", "Anderson");
    const iJul = idx("Nome", "Julia");
    const iHar = idx("Professor", "Hariane");
    const iKet = idx("Nome", "Ketlein");
    const iCla = idx("Nome", "Clarice");
    const iAzul = idx("Cor", "Azul");
    const iVerm = idx("Cor", "Vermelho");
    const iKau = idx("Nome", "Kauanny");
    const i10 = idx("Idade", "10 anos");
    const iVit = idx("Professor", "Vitor");
    const i8 = idx("Idade", "8 anos");
    const iVerde = idx("Cor", "Verde");
    const iAma = idx("Cor", "Amarelo");
    const i9 = idx("Idade", "9 anos");
    const iJes = idx("Professor", "Jessy");

    // Clue 1: 12 anos -> Junina -> Frevo
    if ((i12 !== -1 && iJun !== -1 && iJun !== i12 + 1) ||
        (iJun !== -1 && iFre !== -1 && iFre !== iJun + 1) ||
        (i12 !== -1 && iFre !== -1 && iFre !== i12 + 2) ||
        (i12 === 3 || i12 === 4) || (iJun === 0 || iJun === 4) || (iFre === 0 || iFre === 1)) {
      states[0] = 'violated';
    } else if (i12 !== -1 && iJun !== -1 && iFre !== -1) {
      states[0] = 'satisfied';
    }

    // Clue 2: Funk após Pau de Fita
    if ((iFunk !== -1 && iPau !== -1 && iFunk !== iPau + 1) || (iFunk === 0) || (iPau === 4)) {
      states[1] = 'violated';
    } else if (iFunk !== -1 && iPau !== -1) {
      states[1] = 'satisfied';
    }

    // Clue 3: Samba na Terceira (Pos 2), Camilly imediatamente após
    if ((iSamba !== -1 && iCam !== -1 && iCam !== iSamba + 1) || 
        (iSamba !== -1 && iSamba !== 2) || 
        (iCam !== -1 && iCam !== 3) || 
        (iSamba === 4) || (iCam === 0)) {
      states[2] = 'violated';
    } else if (iSamba === 2 && iCam === 3) {
      states[2] = 'satisfied';
    }

    // Clue 4: Anderson lidera Funk, aluna não é Julia
    if ((iAnd !== -1 && iFunk !== -1 && iAnd !== iFunk) ||
        (iAnd !== -1 && iJul !== -1 && iAnd === iJul) ||
        (iAnd !== -1 && board[iAnd].Coreografia && board[iAnd].Coreografia !== "Funk") ||
        (iAnd !== -1 && board[iAnd].Nome === "Julia") ||
        (iFunk !== -1 && board[iFunk].Professor && board[iFunk].Professor !== "Anderson")) {
      states[3] = 'violated';
    } else if (iAnd !== -1 && iAnd === iFunk && board[iAnd].Nome && board[iAnd].Nome !== "Julia") {
      states[3] = 'satisfied';
    }

    // Clue 5: Hariane é 0, Anderson é 1
    if ((iHar !== -1 && iHar !== 0) || (iAnd !== -1 && iAnd !== 1)) {
      states[4] = 'violated';
    } else if (iHar === 0 && iAnd === 1) {
      states[4] = 'satisfied';
    }

    // Clue 6: Ketlein e Clarice juntas
    if (iKet !== -1 && iCla !== -1 && Math.abs(iKet - iCla) !== 1) {
      states[5] = 'violated';
    } else if (iKet !== -1 && iCla !== -1 && Math.abs(iKet - iCla) === 1) {
      states[5] = 'satisfied';
    }

    // Clue 7: Azul após Vermelho
    if ((iAzul !== -1 && iVerm !== -1 && iAzul !== iVerm + 1) || (iAzul === 0) || (iVerm === 4)) {
      states[6] = 'violated';
    } else if (iAzul !== -1 && iVerm !== -1) {
      states[6] = 'satisfied';
    }

    // Clue 8: Kauanny imediatamente antes de 10 anos
    if ((iKau !== -1 && i10 !== -1 && i10 !== iKau + 1) || (iKau === 4) || (i10 === 0)) {
      states[7] = 'violated';
    } else if (iKau !== -1 && i10 !== -1) {
      states[7] = 'satisfied';
    }

    // Clue 9: Vitor = Vermelho = Clarice = Terceira posição (Pos 2)
    if ((iVit !== -1 && iVerm !== -1 && iVit !== iVerm) ||
        (iVit !== -1 && iCla !== -1 && iVit !== iCla) ||
        (iVerm !== -1 && iCla !== -1 && iVerm !== iCla) ||
        (iVit !== -1 && board[iVit].Cor && board[iVit].Cor !== "Vermelho") ||
        (iVit !== -1 && board[iVit].Nome && board[iVit].Nome !== "Clarice") ||
        (iVerm !== -1 && board[iVerm].Professor && board[iVerm].Professor !== "Vitor") ||
        (iCla !== -1 && board[iCla].Professor && board[iCla].Professor !== "Vitor") ||
        (iVit !== -1 && iVit !== 2) || (iVerm !== -1 && iVerm !== 2) || (iCla !== -1 && iCla !== 2)) {
      states[8] = 'violated';
    } else if (iVit === 2 && iVerm === 2 && iCla === 2) {
      states[8] = 'satisfied';
    }

    // Clue 10: Frevo tem exatamente 8 anos
    if ((iFre !== -1 && i8 !== -1 && iFre !== i8) ||
        (iFre !== -1 && board[iFre].Idade && board[iFre].Idade !== "8 anos") ||
        (i8 !== -1 && board[i8].Coreografia && board[i8].Coreografia !== "Frevo")) {
      states[9] = 'violated';
    } else if (iFre !== -1 && iFre === i8) {
      states[9] = 'satisfied';
    }

    // Clue 11: Verde pertence a Hariane (que está na pos 0 pela pista 5)
    if ((iVerde !== -1 && iHar !== -1 && iVerde !== iHar) ||
        (iVerde !== -1 && board[iVerde].Professor && board[iVerde].Professor !== "Hariane") ||
        (iHar !== -1 && board[iHar].Cor && board[iHar].Cor !== "Verde") ||
        (iVerde !== -1 && iVerde !== 0)) {
      states[10] = 'violated';
    } else if (iVerde !== -1 && iHar !== -1 && iVerde === iHar) {
      states[10] = 'satisfied';
    }

    // Clue 12: Amarelo para Ketlein
    if ((iAma !== -1 && iKet !== -1 && iAma !== iKet) ||
        (iAma !== -1 && board[iAma].Nome && board[iAma].Nome !== "Ketlein") ||
        (iKet !== -1 && board[iKet].Cor && board[iKet].Cor !== "Amarelo")) {
      states[11] = 'violated';
    } else if (iAma !== -1 && iKet !== -1 && iAma === iKet) {
      states[11] = 'satisfied';
    }

    // Clue 13: Verde ao lado de Funk
    if (iVerde !== -1 && iFunk !== -1 && Math.abs(iVerde - iFunk) !== 1) {
      states[12] = 'violated';
    } else if (iVerde !== -1 && iFunk !== -1 && Math.abs(iVerde - iFunk) === 1) {
      states[12] = 'satisfied';
    }

    // Clue 14: Vermelho imediatamente antes da garota de 9 anos
    if ((iVerm !== -1 && i9 !== -1 && iVerm !== i9 - 1) || (iVerm === 4) || (i9 === 0)) {
      states[13] = 'violated';
    } else if (iVerm !== -1 && i9 !== -1 && iVerm === i9 - 1) {
      states[13] = 'satisfied';
    }

    // Clue 15: Jessy orienta Julia na Quinta Posição (Pos 4)
    if ((iJes !== -1 && iJul !== -1 && iJes !== iJul) ||
        (iJes !== -1 && board[iJes].Nome && board[iJes].Nome !== "Julia") ||
        (iJul !== -1 && board[iJul].Professor && board[iJul].Professor !== "Jessy") ||
        (iJes !== -1 && iJes !== 4) || (iJul !== -1 && iJul !== 4)) {
      states[14] = 'violated';
    } else if (iJes === 4 && iJul === 4) {
      states[14] = 'satisfied';
    }

    return states;
  }, [board]);

  const isWon = useMemo(() => {
    const allFilled = board.every(col => CATEGORIES.every(c => col[c.id as keyof typeof board[0]] !== ""));
    const noDuplicates = duplicates.every(col => Object.keys(col).length === 0);
    const allSatisfied = clueStates.every(state => state === 'satisfied');
    return allFilled && noDuplicates && allSatisfied;
  }, [board, duplicates, clueStates]);

  return (
    <div className="min-h-screen relative overflow-x-hidden font-sans pb-8 sm:pb-12">
      {/* Background Image */}
      <div className="fixed inset-0 w-full h-full z-[-2]">
        <img src={fundoEnigma} alt="Fundo Festival de Dança" className="w-full h-full object-cover object-center" />
      </div>

      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 pt-4 sm:pt-6">
        <a href="#" className="inline-flex items-center text-white text-sm sm:text-base font-bold drop-shadow-md hover:text-yellow-400 transition-colors">
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1" /> Voltar ao Menu
        </a>
      </div>

      <header className="text-center px-3 sm:px-4 py-4 sm:py-6 max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-400 mb-2 sm:mb-3 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] leading-tight">
          Mostra Coreográfica
        </h1>
        <p className="text-white text-sm sm:text-lg md:text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] px-2">
          Descubra a ordem correta das apresentações associando cada aluna ao seu professor, estilo de dança, idade e figurino!
        </p>
      </header>

      <div className="max-w-7xl mx-auto px-2 sm:px-4 flex flex-col-reverse lg:flex-row gap-4 sm:gap-8 items-start relative z-10">
        
        {/* Clues Section */}
        <div className="flex-1 w-full bg-black/50 backdrop-blur-md p-3 sm:p-6 rounded-xl sm:rounded-2xl shadow-2xl border border-white/10">
          <h2 className="text-xl sm:text-2xl font-bold text-yellow-400 mb-4 sm:mb-6 drop-shadow-md flex items-center gap-2">
            🔍 Pistas do Festival
          </h2>
          <ul className="space-y-2 sm:space-y-3">
            {CLUES.map((clue, index) => {
              const state = clueStates[index];
              return (
                <li 
                  key={index}
                  className={`
                    p-2.5 sm:p-4 rounded-lg shadow-md transition-all duration-300 text-xs sm:text-sm lg:text-base border-l-4 leading-snug
                    ${state === 'pending' ? 'bg-white/95 border-l-slate-400 text-slate-800 hover:bg-white' : ''}
                    ${state === 'violated' ? 'bg-red-100 border-l-red-600 text-red-900 font-medium' : ''}
                    ${state === 'satisfied' ? 'bg-gray-200 border-l-gray-500 text-gray-500 line-through opacity-80' : ''}
                  `}
                >
                  <span className={`font-bold mr-1 ${state === 'violated' ? 'text-red-700' : (state === 'satisfied' ? 'text-gray-600' : 'text-black')}`}>
                    {clue.split(' ')[0]}
                  </span>
                  {clue.substring(clue.indexOf(' ') + 1)}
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
            <table className="w-full text-left border-collapse min-w-[600px] sm:min-w-[700px]">
              <thead>
                <tr>
                  <th className="sticky left-0 z-20 bg-slate-800 text-white font-bold p-2 sm:p-4 border border-slate-700 w-[16%] shadow-[2px_0_5px_-2px_rgba(0,0,0,0.3)] text-xs sm:text-sm">Categoria</th>
                  {[0, 1, 2, 3, 4].map(col => {
                    const visuals = getColumnVisuals(board[col].Cor);
                    return (
                      <th key={col} className={`font-bold p-2 sm:p-4 border text-center w-[16.8%] shadow-sm transition-colors duration-300 text-xs sm:text-sm ${visuals.head}`}>
                        {col === 0 ? "Primeira" : col === 1 ? "Segunda" : col === 2 ? "Terceira" : col === 3 ? "Quarta" : "Quinta"}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {CATEGORIES.map((cat, rowIndex) => (
                  <tr key={cat.id} className={rowIndex % 2 === 0 ? 'bg-slate-50/50' : 'bg-transparent'}>
                    <td className={`sticky left-0 z-10 p-2 sm:p-3 font-bold text-slate-800 border border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] text-xs sm:text-sm ${rowIndex % 2 === 0 ? 'bg-slate-100' : 'bg-white'}`}>
                      {cat.label}
                    </td>
                    {[0, 1, 2, 3, 4].map(col => {
                      const val = board[col][cat.id as keyof typeof board[0]];
                      const isDup = duplicates[col][cat.id];
                      const visuals = getColumnVisuals(board[col].Cor);
                      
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
                            {cat.options.map(opt => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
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

