export const CATEGORIES = [
  { id: "Professor", label: "Professor", options: ["Adrielly", "Anderson", "Hariane", "Jessy", "Vitor"] },
  { id: "Nome", label: "Aluna", options: ["Camilly", "Clarice", "Julia", "Kauanny", "Ketlein"] },
  { id: "Cor", label: "Figurino", options: ["Amarelo", "Azul", "Branco", "Verde", "Vermelho"] },
  { id: "Coreografia", label: "Coreografia", options: ["Frevo", "Funk", "Junina", "Pau de Fita", "Samba"] },
  { id: "Idade", label: "Idade", options: ["8 anos", "9 anos", "10 anos", "11 anos", "12 anos"] },
];

export function getPuzzleConfig(difficulty: string) {
  if (difficulty === 'Fácil') return { N: 4, M: 3 };
  if (difficulty === 'Médio') return { N: 5, M: 4 };
  return { N: 5, M: 5 };
}

function getEntity(catId: string, value: string) {
  if (catId === "Professor") {
    const isM = value === "Anderson" || value === "Vitor";
    return {
      name: value,
      def: isM ? "o" : "a",
      noun: isM ? "professor" : "professora",
      fullSubject: (isM ? "O professor " : "A professora ") + value,
      fullObject: (isM ? "o professor " : "a professora ") + value,
      of: (isM ? "do professor " : "da professora ") + value,
      action: "orienta a apresentação",
    };
  }
  if (catId === "Nome") {
    return {
      name: value,
      def: "a",
      noun: "aluna",
      fullSubject: "A aluna " + value,
      fullObject: "a aluna " + value,
      of: "da aluna " + value,
      action: "se apresenta",
    };
  }
  if (catId === "Cor") {
    const lower = value.toLowerCase();
    return {
      name: lower,
      def: "o",
      noun: "figurino",
      fullSubject: "A apresentação com o figurino " + lower,
      fullObject: "o figurino " + lower,
      of: "da apresentação com figurino " + lower,
      action: "usa o figurino " + lower,
    };
  }
  if (catId === "Coreografia") {
    return {
      name: value,
      def: "a",
      noun: "coreografia",
      fullSubject: "A coreografia de " + value,
      fullObject: "a coreografia de " + value,
      of: "da coreografia de " + value,
      action: "vai dançar " + value,
    };
  }
  if (catId === "Idade") {
    return {
      name: value,
      def: "a",
      noun: "garota",
      fullSubject: "A garota de " + value,
      fullObject: "a garota de " + value,
      of: "da garota de " + value,
      action: "tem " + value,
    };
  }
  return {
    name: value, def: "o", noun: "item", fullSubject: value, fullObject: value, of: "de " + value, action: "tem " + value
  };
}

function getRandom(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getSameSentence(e1: any, e2: any, cat1: string, cat2: string) {
  const pair = [cat1, cat2].sort().join("-");
  
  if (pair === "Nome-Professor") {
    const prof = cat1 === "Professor" ? e1 : e2;
    const aluna = cat1 === "Nome" ? e1 : e2;
    return getRandom([
      `${prof.fullSubject} é quem orienta ${aluna.fullObject}.`,
      `${aluna.fullSubject} ensaia com ${prof.fullObject}.`
    ]);
  }
  if (pair === "Cor-Professor") {
    const prof = cat1 === "Professor" ? e1 : e2;
    const cor = cat1 === "Cor" ? e1 : e2;
    return `${prof.fullSubject} escolheu ${cor.fullObject} para sua aluna.`;
  }
  if (pair === "Coreografia-Professor") {
    const prof = cat1 === "Professor" ? e1 : e2;
    const coreo = cat1 === "Coreografia" ? e1 : e2;
    return `${prof.fullSubject} é responsável pel${coreo.fullObject}.`;
  }
  if (pair === "Idade-Professor") {
    const prof = cat1 === "Professor" ? e1 : e2;
    const idade = cat1 === "Idade" ? e1 : e2;
    return `${prof.fullSubject} é quem ensaia ${idade.fullObject}.`;
  }
  
  if (pair === "Cor-Nome") {
    const nome = cat1 === "Nome" ? e1 : e2;
    const cor = cat1 === "Cor" ? e1 : e2;
    return `${nome.fullSubject} se apresentará usando ${cor.fullObject}.`;
  }
  if (pair === "Coreografia-Nome") {
    const nome = cat1 === "Nome" ? e1 : e2;
    const coreo = cat1 === "Coreografia" ? e1 : e2;
    return `${nome.fullSubject} é quem ${coreo.action}.`;
  }
  if (pair === "Idade-Nome") {
    const nome = cat1 === "Nome" ? e1 : e2;
    const idade = cat1 === "Idade" ? e1 : e2;
    return `${nome.fullSubject} tem exatamente ${idade.name}.`;
  }
  
  if (pair === "Cor-Coreografia") {
    const coreo = cat1 === "Coreografia" ? e1 : e2;
    const cor = cat1 === "Cor" ? e1 : e2;
    return `${coreo.fullSubject} será apresentada usando ${cor.fullObject}.`;
  }
  if (pair === "Cor-Idade") {
    const idade = cat1 === "Idade" ? e1 : e2;
    const cor = cat1 === "Cor" ? e1 : e2;
    return `${idade.fullSubject} veste ${cor.fullObject}.`;
  }
  if (pair === "Coreografia-Idade") {
    const idade = cat1 === "Idade" ? e1 : e2;
    const coreo = cat1 === "Coreografia" ? e1 : e2;
    return `${idade.fullSubject} é quem ${coreo.action}.`;
  }
  
  return `${e1.fullSubject} e ${e2.fullObject} estão na mesma posição.`;
}

function getNotSameSentence(e1: any, e2: any, cat1: string, cat2: string) {
  const pair = [cat1, cat2].sort().join("-");
  
  if (pair === "Nome-Professor") {
    const prof = cat1 === "Professor" ? e1 : e2;
    const aluna = cat1 === "Nome" ? e1 : e2;
    return `${prof.fullSubject} NÃO orienta ${aluna.fullObject}.`;
  }
  if (pair === "Cor-Professor") {
    const prof = cat1 === "Professor" ? e1 : e2;
    const cor = cat1 === "Cor" ? e1 : e2;
    return `${prof.fullSubject} NÃO escolheu ${cor.fullObject}.`;
  }
  if (pair === "Cor-Nome") {
    const nome = cat1 === "Nome" ? e1 : e2;
    const cor = cat1 === "Cor" ? e1 : e2;
    return `${nome.fullSubject} NÃO veste ${cor.fullObject}.`;
  }
  if (pair === "Coreografia-Professor") {
    const prof = cat1 === "Professor" ? e1 : e2;
    const coreo = cat1 === "Coreografia" ? e1 : e2;
    return `${prof.fullSubject} NÃO lidera ${coreo.fullObject}.`;
  }
  if (pair === "Coreografia-Nome") {
    const nome = cat1 === "Nome" ? e1 : e2;
    const coreo = cat1 === "Coreografia" ? e1 : e2;
    return `${nome.fullSubject} NÃO ${coreo.action}.`;
  }
  
  return `${e1.fullSubject} NÃO tem relação com ${e2.fullObject}.`;
}

export function clueToText(clue: any, categories: any[]) {
  const cat1 = categories[clue.c1];
  const item1 = cat1.options[clue.v1];
  const cat2 = clue.c2 !== undefined ? categories[clue.c2] : null;
  const item2 = cat2 ? cat2.options[clue.v2] : null;

  const e1 = getEntity(cat1.id, item1);
  const e2 = cat2 ? getEntity(cat2.id, item2) : null;
  const posName = ["Primeira", "Segunda", "Terceira", "Quarta", "Quinta"];

  switch (clue.type) {
    case 'Exact':
      return `${e1.fullSubject} se apresenta exatamente na ${posName[clue.pos]} posição.`;
    case 'Same':
      return getSameSentence(e1, e2, cat1.id, cat2.id);
    case 'NotSame':
      return getNotSameSentence(e1, e2, cat1.id, cat2.id);
    case 'ImmBef':
      return `${e1.fullSubject} se apresenta imediatamente antes ${e2.of}.`;
    case 'NextTo':
      return `${e1.fullSubject} vai se apresentar logo ao lado ${e2.of}.`;
    case 'Before':
      return `${e1.fullSubject} entra no palco em algum momento antes ${e2.of}.`;
    default:
      return "";
  }
}

export function checkClue(clue: any, itemCol: number[][], N: number): boolean {
  const col1 = itemCol[clue.c1][clue.v1];
  const col2 = clue.c2 !== undefined ? itemCol[clue.c2][clue.v2] : -1;

  if (clue.type === 'Exact') {
    if (col1 !== -1 && col1 !== clue.pos) return false;
  } else if (clue.type === 'Same') {
    if (col1 !== -1 && col2 !== -1 && col1 !== col2) return false;
  } else if (clue.type === 'NotSame') {
    if (col1 !== -1 && col2 !== -1 && col1 === col2) return false;
  } else if (clue.type === 'ImmBef') {
    if (col1 === N - 1) return false;
    if (col2 === 0) return false;
    if (col1 !== -1 && col2 !== -1 && col1 !== col2 - 1) return false;
  } else if (clue.type === 'NextTo') {
    if (col1 !== -1 && col2 !== -1 && Math.abs(col1 - col2) !== 1) return false;
  } else if (clue.type === 'Before') {
    if (col1 === N - 1) return false;
    if (col2 === 0) return false;
    if (col1 !== -1 && col2 !== -1 && col1 >= col2) return false;
  }
  return true;
}

export function solve(N: number, M: number, clues: any[]): number {
  let solutions = 0;
  const itemCol = Array.from({ length: M }, () => Array(N).fill(-1));
  
  function search(c: number, col: number) {
    if (solutions > 1) return;
    if (c === M) {
      solutions++;
      return;
    }
    
    let nextCol = col + 1;
    let nextC = c;
    if (nextCol === N) {
      nextCol = 0;
      nextC = c + 1;
    }
    
    for (let v = 0; v < N; v++) {
      if (itemCol[c][v] === -1) {
        itemCol[c][v] = col;
        
        let valid = true;
        for (let i = 0; i < clues.length; i++) {
          if (!checkClue(clues[i], itemCol, N)) {
            valid = false;
            break;
          }
        }
        
        if (valid) {
          search(nextC, nextCol);
        }
        
        itemCol[c][v] = -1;
      }
    }
  }
  
  search(0, 0);
  return solutions;
}

export function evaluateClueForUI(clue: any, itemCol: number[][], cellMatrix: number[][], N: number) {
  const col1 = itemCol[clue.c1][clue.v1];
  const col2 = clue.c2 !== undefined ? itemCol[clue.c2][clue.v2] : -1;

  if (clue.type === 'Exact') {
    if (col1 === clue.pos) return 'satisfied';
    if (col1 !== -1 && col1 !== clue.pos) return 'violated';
    if (col1 === -1 && cellMatrix[clue.pos][clue.c1] !== -1) return 'violated';
    return 'pending';
  } else if (clue.type === 'Same') {
    if (col1 !== -1 && col2 !== -1) return col1 === col2 ? 'satisfied' : 'violated';
    if (col1 !== -1 && col2 === -1) return cellMatrix[col1][clue.c2] !== -1 ? 'violated' : 'pending';
    if (col1 === -1 && col2 !== -1) return cellMatrix[col2][clue.c1] !== -1 ? 'violated' : 'pending';
    return 'pending';
  } else if (clue.type === 'NotSame') {
    if (col1 !== -1 && col2 !== -1) return col1 !== col2 ? 'satisfied' : 'violated';
    if (col1 !== -1 && col2 === -1) return cellMatrix[col1][clue.c2] !== -1 ? 'satisfied' : 'pending';
    if (col1 === -1 && col2 !== -1) return cellMatrix[col2][clue.c1] !== -1 ? 'satisfied' : 'pending';
    return 'pending';
  } else if (clue.type === 'ImmBef') {
    if (col1 !== -1 && col2 !== -1) return col1 === col2 - 1 ? 'satisfied' : 'violated';
    if (col1 !== -1 && col2 === -1) {
      if (col1 === N - 1) return 'violated';
      if (cellMatrix[col1 + 1][clue.c2] !== -1) return 'violated';
      return 'pending';
    }
    if (col1 === -1 && col2 !== -1) {
      if (col2 === 0) return 'violated';
      if (cellMatrix[col2 - 1][clue.c1] !== -1) return 'violated';
      return 'pending';
    }
    return 'pending';
  } else if (clue.type === 'NextTo') {
    if (col1 !== -1 && col2 !== -1) return Math.abs(col1 - col2) === 1 ? 'satisfied' : 'violated';
    if (col1 !== -1 && col2 === -1) {
      const canBeLeft = col1 > 0 && cellMatrix[col1 - 1][clue.c2] === -1;
      const canBeRight = col1 < N - 1 && cellMatrix[col1 + 1][clue.c2] === -1;
      if (!canBeLeft && !canBeRight) return 'violated';
      return 'pending';
    }
    if (col1 === -1 && col2 !== -1) {
      const canBeLeft = col2 > 0 && cellMatrix[col2 - 1][clue.c1] === -1;
      const canBeRight = col2 < N - 1 && cellMatrix[col2 + 1][clue.c1] === -1;
      if (!canBeLeft && !canBeRight) return 'violated';
      return 'pending';
    }
    return 'pending';
  } else if (clue.type === 'Before') {
    if (col1 !== -1 && col2 !== -1) return col1 < col2 ? 'satisfied' : 'violated';
    if (col1 !== -1 && col2 === -1) {
      if (col1 === N - 1) return 'violated';
      let possible = false;
      for (let i = col1 + 1; i < N; i++) {
        if (cellMatrix[i][clue.c2] === -1) { possible = true; break; }
      }
      if (!possible) return 'violated';
      return 'pending';
    }
    if (col1 === -1 && col2 !== -1) {
      if (col2 === 0) return 'violated';
      let possible = false;
      for (let i = 0; i < col2; i++) {
        if (cellMatrix[i][clue.c1] === -1) { possible = true; break; }
      }
      if (!possible) return 'violated';
      return 'pending';
    }
    return 'pending';
  }
  return 'pending';
}

export function generatePuzzle(difficulty: string) {
  const { N, M } = getPuzzleConfig(difficulty);
  const activeCategories = CATEGORIES.slice(0, M).map(c => ({ ...c, options: c.options.slice(0, N) }));
  
  let validPuzzle = null;
  let attempts = 0;
  
  while (!validPuzzle && attempts < 50) {
    attempts++;
    const solution: number[][] = [];
    for (let c = 0; c < M; c++) {
      const arr = Array.from({ length: N }, (_, i) => i);
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      solution.push(arr);
    }
    
    let pool: any[] = [];
    for (let c1 = 0; c1 < M; c1++) {
      for (let v1 = 0; v1 < N; v1++) {
        const col1 = solution[c1][v1];
        
        if (difficulty === 'Fácil' || difficulty === 'Médio') {
          pool.push({ type: 'Exact', c1, v1, pos: col1 });
        }
        
        for (let c2 = c1 + 1; c2 < M; c2++) {
          for (let v2 = 0; v2 < N; v2++) {
            const col2 = solution[c2][v2];
            
            if (col1 === col2) {
              pool.push({ type: 'Same', c1, v1, c2, v2 });
            } else {
              if (difficulty === 'Difícil') {
                pool.push({ type: 'NotSame', c1, v1, c2, v2 });
              }
              if (col1 === col2 - 1) {
                pool.push({ type: 'ImmBef', c1, v1, c2, v2 });
                if (difficulty !== 'Difícil') {
                   pool.push({ type: 'NextTo', c1, v1, c2, v2 });
                }
              }
              if (col1 < col2 && difficulty !== 'Fácil') {
                pool.push({ type: 'Before', c1, v1, c2, v2 });
              }
            }
          }
        }
      }
    }
    
    let exacts = pool.filter(c => c.type === 'Exact').sort(() => Math.random() - 0.5);
    let others = pool.filter(c => c.type !== 'Exact').sort(() => Math.random() - 0.5);
    
    let numExact = difficulty === 'Fácil' ? 2 : (difficulty === 'Médio' ? 1 : 0);
    let finalPool = [...exacts.slice(0, numExact), ...others].sort(() => Math.random() - 0.5);
    
    let currentClues: any[] = [];
    let isUnique = false;
    for (const clue of finalPool) {
      currentClues.push(clue);
      if (solve(N, M, currentClues) === 1) {
        isUnique = true;
        break;
      }
    }
    
    if (isUnique) {
      let tempClues = [...currentClues];
      for (let i = 0; i < tempClues.length; i++) {
        const remaining = tempClues.filter((_, idx) => idx !== i);
        if (solve(N, M, remaining) === 1) {
          tempClues = remaining;
          i--; 
        }
      }
      
      const formattedClues = tempClues.map((c, idx) => ({
        id: idx,
        ...c,
        text: clueToText(c, activeCategories)
      }));
      
      validPuzzle = { solution, clues: formattedClues, N, M, activeCategories };
    }
  }
  
  return validPuzzle;
}
