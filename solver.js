const profs = ["Anderson", "Bruno", "Felipe", "Hariane", "Vitor"];
const nomes = ["Camilly", "Clarice", "Julia", "Kauanny", "Ketlein"];
const coros = ["Frevo", "Funk", "Junina", "Pau de Fita", "Samba"];
const idades = ["8 anos", "9 anos", "10 anos", "11 anos", "12 anos"];
const cores = ["Amarelo", "Azul", "Branco", "Verde", "Vermelho"];

function permute(arr) {
  if (arr.length === 0) return [[]];
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    let rest = permute(arr.slice(0, i).concat(arr.slice(i + 1)));
    for (let j = 0; j < rest.length; j++) {
      res.push([arr[i]].concat(rest[j]));
    }
  }
  return res;
}

const profsP = permute(profs);
const nomesP = permute(nomes);
const corosP = permute(coros);
const idadesP = permute(idades);
const coresP = permute(cores);

let solutions = [];

for (let p of profsP) {
  for (let c of corosP) {
    // 4. Anderson = Funk
    let iAnd = p.indexOf("Anderson");
    if (c[iAnd] !== "Funk") continue;
    // 5. Hariane nas extremidades (0 ou 4), ao lado de Anderson
    let iHar = p.indexOf("Hariane");
    if (iHar !== 0 && iHar !== 4) continue;
    if (Math.abs(iHar - iAnd) !== 1) continue;
    // 2. Funk imediatamente após Pau de Fita
    let iFunk = c.indexOf("Funk");
    let iPau = c.indexOf("Pau de Fita");
    if (iFunk !== iPau + 1) continue;

    for (let n of nomesP) {
      // 4. ... e sua aluna (Anderson) não se chama Julia.
      if (n[iAnd] === "Julia") continue;
      // 3. Samba imediatamente antes de Camilly
      let iSamba = c.indexOf("Samba");
      let iCamilly = n.indexOf("Camilly");
      if (iCamilly !== iSamba + 1) continue;
      // 6. Ketlein e Clarice juntas
      let iKet = n.indexOf("Ketlein");
      let iCla = n.indexOf("Clarice");
      if (Math.abs(iKet - iCla) !== 1) continue;

      for (let cr of coresP) {
        // 7. Azul imediatamente após Vermelho
        let iAzul = cr.indexOf("Azul");
        let iVerm = cr.indexOf("Vermelho");
        if (iAzul !== iVerm + 1) continue;
        // 9. Vitor escolheu Vermelho e sua aluna é Clarice
        let iVitor = p.indexOf("Vitor");
        if (cr[iVitor] !== "Vermelho" || n[iVitor] !== "Clarice") continue;
        // 11. Verde pertence a Hariane
        if (cr[iHar] !== "Verde") continue;
        // 12. Amarelo para Ketlein
        if (cr[iKet] !== "Amarelo") continue;
        // 13. Verde ao lado de Funk
        let iVerde = cr.indexOf("Verde");
        if (Math.abs(iVerde - iFunk) !== 1) continue;
        // 15. Julia após Azul
        let iJul = n.indexOf("Julia");
        if (iJul <= iAzul) continue;

        for (let i of idadesP) {
          // 1. Junina entre 12 anos e Frevo (12 anos -> Junina -> Frevo)
          let i12 = i.indexOf("12 anos");
          let iJun = c.indexOf("Junina");
          let iFrevo = c.indexOf("Frevo");
          if (iJun !== i12 + 1 || iFrevo !== iJun + 1) continue;
          // 8. Kauanny imediatamente antes de 10 anos
          let iKau = n.indexOf("Kauanny");
          let i10 = i.indexOf("10 anos");
          if (i10 !== iKau + 1) continue;
          // 10. Frevo < 10 anos
          if (i[iFrevo] !== "8 anos" && i[iFrevo] !== "9 anos") continue;
          // 14. Vermelho antes da garota de 9 anos
          let i9 = i.indexOf("9 anos");
          if (iVerm >= i9) continue;

          solutions.push({p, n, c, i, cr});
        }
      }
    }
  }
}

console.log("Solutions found:", solutions.length);
if (solutions.length > 0) {
  console.log(solutions[0]);
}
