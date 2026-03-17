//jogadores
const player1 = {
  nome: "Mario",
  velocidade: 4,
  manobrabilidade: 3,
  poder: 3,
  pontos: 0,
};

const player2 = {
  nome: "Luigi",
  velocidade: 3,
  manobrabilidade: 4,
  poder: 4,
  pontos: 0,
};

//rolar o dado
function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

//definir o proximo bloco
function getRandomBlock() {
  let random = Math.random();

  if (random < 0.33) return "RETA";
  if (random < 0.66) return "CURVA";

  return "CONFRONTO";
}

//exibir o resultado do dado na tela
function logRollResult(characterName, block, diceResult, attribute) {
  console.log(
    `${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`,
  );
}

//inicia a partida
function playRaceEngine(character1, character2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`\n🏁 Rodada ${round}`);

    let block = getRandomBlock();
    console.log(`📍 Bloco da pista: ${block}`);

    let diceResult1 = rollDice();
    let diceResult2 = rollDice();

    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    if (block === "RETA") {
      totalTestSkill1 = diceResult1 + character1.velocidade;
      totalTestSkill2 = diceResult2 + character2.velocidade;

      logRollResult(
        character1.nome,
        "velocidade",
        diceResult1,
        character1.velocidade,
      );

      logRollResult(
        character2.nome,
        "velocidade",
        diceResult2,
        character2.velocidade,
      );
    } else if (block === "CURVA") {
      console.log((totalTestSkill1 = diceResult1 + character1.manobrabilidade));
      console.log((totalTestSkill2 = diceResult2 + character2.manobrabilidade));
    } else if (block === "CONFRONTO") {
      let powerResult1 = diceResult1 + character1.poder;
      let powerResult2 = diceResult2 + character2.poder;

      console.log(`${character1.nome} confrontou com ${character2.nome} 🥊`);

      logRollResult(character1.nome, "poder", diceResult1, character1.poder);

      logRollResult(character2.nome, "poder", diceResult2, character2.poder);

      if (powerResult1 > powerResult2) {
        if (character2.pontos > 0) {
          console.log(
            `${character1.nome} venceu o confronto! ${character2.nome} perdeu 1 ponto 🐢`,
          );
          character2.pontos--;
        }
        console.log(
          `${character2.nome} esta zerado, jogador ${character1.nome} ganha 1 ponto 🐢`,
        );
        character1.pontos++;
      }

      if (powerResult2 > powerResult1) {
        if (character1.pontos > 0) {
          console.log(
            `${character2.nome} venceu o confronto! ${character1.nome} perdeu 1 ponto 🐢`,
          );
          character1.pontos--;
        }
        console.log(
          `${character1.nome} esta zerado, jogador ${character2.nome} ganha 1 ponto 🐢`,
        );
        character2.pontos++;
      }

      if (powerResult1 === powerResult2) {
        console.log("Empate! Ninguem perde pontos");
      }
    }

    if (totalTestSkill1 > totalTestSkill2) {
      console.log(`${character1.nome} marcou um ponto!`);
      character1.pontos++;
    } else if (totalTestSkill2 > totalTestSkill1) {
      console.log(`${character2.nome} marcou um ponto`);
      character2.pontos++;
    }
  }
}

function declareWinner(character1, character2) {
  console.log("\n🏁Resultado final:");
  console.log(`${character1.nome}: ${character1.pontos} pt`);
  console.log(`${character2.nome}: ${character2.pontos} pt`);

  if (character1.pontos > character2.pontos) {
    console.log(`Vencedor!!! ${character1.nome} campeão🏆\nFim do game`);
  } else if (character2.pontos > character1.pontos) {
    console.log(`Vencedor!!! ${character2.nome} campeão🏆\nFim do game`);
  } else {
    console.log(`Empate!!!\nOs dois ganham🏆\nFim do game`);
  }
}

(function main() {
  console.log("🏁🏎️Inicio da Corrida🏎️🏁\n");
  console.log(`Competidores: ${player1.nome} e ${player2.nome}`);

  playRaceEngine(player1, player2);
  declareWinner(player1, player2);
})();
