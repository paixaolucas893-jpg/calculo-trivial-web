export type Questao = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const BANCO_FUNCOES: Questao[] = [
  {
    "id": "funcoes-1",
    "prompt": "Se f(x) = 2x + 1, quanto é f(4)?",
    "options": [
      "11",
      "6",
      "16",
      "9"
    ],
    "answer": 3,
    "explanation": "Substitua x por 4: 2·(4) + 1 = 9."
  },
  {
    "id": "funcoes-2",
    "prompt": "Se f(x) = 3x − 2, quanto é f(5)?",
    "options": [
      "15",
      "10",
      "13",
      "20"
    ],
    "answer": 2,
    "explanation": "Substitua x por 5: 3·(5) − 2 = 13."
  },
  {
    "id": "funcoes-3",
    "prompt": "Se f(x) = −1x + 7, quanto é f(3)?",
    "options": [
      "6",
      "4",
      "1",
      "11"
    ],
    "answer": 1,
    "explanation": "Substitua x por 3: −1·(3) + 7 = 4."
  },
  {
    "id": "funcoes-4",
    "prompt": "Se f(x) = 4x + 0, quanto é f(−2)?",
    "options": [
      "−8",
      "−6",
      "−11",
      "−1"
    ],
    "answer": 0,
    "explanation": "Substitua x por −2: 4·(−2) + 0 = −8."
  },
  {
    "id": "funcoes-5",
    "prompt": "Se f(x) = 5x + 3, quanto é f(2)?",
    "options": [
      "15",
      "10",
      "20",
      "13"
    ],
    "answer": 3,
    "explanation": "Substitua x por 2: 5·(2) + 3 = 13."
  },
  {
    "id": "funcoes-6",
    "prompt": "Se f(x) = −2x − 1, quanto é f(−4)?",
    "options": [
      "9",
      "4",
      "7",
      "14"
    ],
    "answer": 2,
    "explanation": "Substitua x por −4: −2·(−4) − 1 = 7."
  },
  {
    "id": "funcoes-7",
    "prompt": "Se f(x) = 1x − 6, quanto é f(9)?",
    "options": [
      "5",
      "3",
      "0",
      "10"
    ],
    "answer": 1,
    "explanation": "Substitua x por 9: 1·(9) − 6 = 3."
  },
  {
    "id": "funcoes-8",
    "prompt": "Se f(x) = 6x − 5, quanto é f(3)?",
    "options": [
      "13",
      "15",
      "10",
      "20"
    ],
    "answer": 0,
    "explanation": "Substitua x por 3: 6·(3) − 5 = 13."
  },
  {
    "id": "funcoes-9",
    "prompt": "Se g(x) = x² + 1, quanto é g(−3)?",
    "options": [
      "12",
      "7",
      "17",
      "10"
    ],
    "answer": 3,
    "explanation": "g(−3) = (−3)² + 1 = 9 + 1 = 10."
  },
  {
    "id": "funcoes-10",
    "prompt": "Se g(x) = x² − 4, quanto é g(2)?",
    "options": [
      "2",
      "−3",
      "0",
      "7"
    ],
    "answer": 2,
    "explanation": "g(2) = (2)² − 4 = 4 − 4 = 0."
  },
  {
    "id": "funcoes-11",
    "prompt": "Se g(x) = x² + 9, quanto é g(1)?",
    "options": [
      "12",
      "10",
      "7",
      "17"
    ],
    "answer": 1,
    "explanation": "g(1) = (1)² + 9 = 1 + 9 = 10."
  },
  {
    "id": "funcoes-12",
    "prompt": "Se g(x) = x² − 1, quanto é g(5)?",
    "options": [
      "24",
      "26",
      "21",
      "31"
    ],
    "answer": 0,
    "explanation": "g(5) = (5)² − 1 = 25 − 1 = 24."
  },
  {
    "id": "funcoes-13",
    "prompt": "Se f(x) = 2x + 3 e f(x) = 11, quanto vale x?",
    "options": [
      "5",
      "2",
      "8",
      "4"
    ],
    "answer": 3,
    "explanation": "2x = 8, logo x = 4."
  },
  {
    "id": "funcoes-14",
    "prompt": "Se f(x) = 3x + 1 e f(x) = 16, quanto vale x?",
    "options": [
      "6",
      "3",
      "5",
      "9"
    ],
    "answer": 2,
    "explanation": "3x = 15, logo x = 5."
  },
  {
    "id": "funcoes-15",
    "prompt": "Se f(x) = −2x + 8 e f(x) = 2, quanto vale x?",
    "options": [
      "4",
      "3",
      "1",
      "7"
    ],
    "answer": 1,
    "explanation": "−2x = −6, logo x = 3."
  },
  {
    "id": "funcoes-16",
    "prompt": "Se f(x) = 4x − 4 e f(x) = 12, quanto vale x?",
    "options": [
      "4",
      "5",
      "2",
      "8"
    ],
    "answer": 0,
    "explanation": "4x = 16, logo x = 4."
  },
  {
    "id": "funcoes-17",
    "prompt": "Uma corrida custa C(d) = 6 + 2,5d reais. Quanto custa uma corrida de 8 km?",
    "options": [
      "R$ 31,00",
      "R$ 14,00",
      "R$ 22,00",
      "R$ 26,00"
    ],
    "answer": 3,
    "explanation": "C(8) = 6 + 2,5·8 = 26 reais."
  },
  {
    "id": "funcoes-18",
    "prompt": "Uma corrida custa C(d) = 5 + 2d reais. Quanto custa uma corrida de 10 km?",
    "options": [
      "R$ 30,00",
      "R$ 15,00",
      "R$ 25,00",
      "R$ 21,00"
    ],
    "answer": 2,
    "explanation": "C(10) = 5 + 2·10 = 25 reais."
  },
  {
    "id": "funcoes-19",
    "prompt": "Uma corrida custa C(d) = 8 + 3d reais. Quanto custa uma corrida de 10 km?",
    "options": [
      "R$ 43,00",
      "R$ 38,00",
      "R$ 18,00",
      "R$ 34,00"
    ],
    "answer": 1,
    "explanation": "C(10) = 8 + 3·10 = 38 reais."
  },
  {
    "id": "funcoes-20",
    "prompt": "Uma corrida custa C(d) = 4 + 1,5d reais. Quanto custa uma corrida de 10 km?",
    "options": [
      "R$ 19,00",
      "R$ 24,00",
      "R$ 14,00",
      "R$ 15,00"
    ],
    "answer": 0,
    "explanation": "C(10) = 4 + 1,5·10 = 19 reais."
  },
  {
    "id": "funcoes-21",
    "prompt": "Em f(5) = 12, o número 5 representa…",
    "options": [
      "A saída",
      "O nome da função",
      "A inclinação",
      "A entrada (valor de x)"
    ],
    "answer": 3,
    "explanation": "f(entrada) = saída: 5 entra, 12 sai."
  },
  {
    "id": "funcoes-22",
    "prompt": "Uma função é uma regra que associa cada entrada a…",
    "options": [
      "Duas saídas",
      "Nenhuma saída",
      "Exatamente uma saída",
      "Infinitas saídas"
    ],
    "answer": 2,
    "explanation": "É a definição: uma entrada, uma única saída."
  },
  {
    "id": "funcoes-23",
    "prompt": "O domínio de uma função é…",
    "options": [
      "O conjunto das saídas",
      "O conjunto das entradas permitidas",
      "O gráfico inteiro",
      "O valor máximo"
    ],
    "answer": 1,
    "explanation": "Domínio = entradas; imagem = saídas."
  },
  {
    "id": "funcoes-24",
    "prompt": "A imagem de uma função é…",
    "options": [
      "O conjunto das saídas obtidas",
      "O conjunto das entradas",
      "O eixo x",
      "A fórmula"
    ],
    "answer": 0,
    "explanation": "Imagem é o que a função produz."
  },
  {
    "id": "funcoes-25",
    "prompt": "f(x) significa…",
    "options": [
      "f vezes x",
      "f mais x",
      "f dividido por x",
      "A saída da função f para a entrada x"
    ],
    "answer": 3,
    "explanation": "Não é multiplicação: é notação de função."
  },
  {
    "id": "funcoes-26",
    "prompt": "Se a tabela mostra x=0→3, x=1→5, x=2→7, a regra provável é…",
    "options": [
      "f(x) = x + 3",
      "f(x) = 3x",
      "f(x) = 2x + 3",
      "f(x) = 2x + 1"
    ],
    "answer": 2,
    "explanation": "Cada passo em x soma 2 na saída, começando em 3."
  },
  {
    "id": "funcoes-27",
    "prompt": "No gráfico, f(2) é…",
    "options": [
      "A largura da curva",
      "A altura da curva em x = 2",
      "O ponto onde cruza o eixo x",
      "A inclinação"
    ],
    "answer": 1,
    "explanation": "É o valor y correspondente a x = 2."
  },
  {
    "id": "funcoes-28",
    "prompt": "Qual relação NÃO é função?",
    "options": [
      "Uma entrada com duas saídas diferentes",
      "f(x) = x²",
      "f(x) = 2x + 1",
      "f(x) = 5"
    ],
    "answer": 0,
    "explanation": "Função exige saída única para cada entrada."
  },
  {
    "id": "funcoes-29",
    "prompt": "Se f(x) = 7 para todo x, f(100) vale…",
    "options": [
      "100",
      "700",
      "0",
      "7"
    ],
    "answer": 3,
    "explanation": "Função constante: a saída não muda."
  },
  {
    "id": "funcoes-30",
    "prompt": "Dobrando a entrada de f(x) = 3x, a saída…",
    "options": [
      "Triplica",
      "Fica igual",
      "Também dobra",
      "Soma 3"
    ],
    "answer": 2,
    "explanation": "f(2x) = 6x = 2·f(x)."
  }
];

export const BANCO_AFIM_QUADRATICA: Questao[] = [
  {
    "id": "funcao-afim-e-quadratica-1",
    "prompt": "Em f(x) = 3x + 2, a inclinação da reta é…",
    "options": [
      "2",
      "−3",
      "5",
      "3"
    ],
    "answer": 3,
    "explanation": "A inclinação é o coeficiente de x."
  },
  {
    "id": "funcao-afim-e-quadratica-2",
    "prompt": "Em f(x) = −1x + 5, a inclinação da reta é…",
    "options": [
      "5",
      "1",
      "−1",
      "4"
    ],
    "answer": 2,
    "explanation": "A inclinação é o coeficiente de x."
  },
  {
    "id": "funcao-afim-e-quadratica-3",
    "prompt": "Em f(x) = 2x − 7, a inclinação da reta é…",
    "options": [
      "−7",
      "2",
      "−2",
      "−5"
    ],
    "answer": 1,
    "explanation": "A inclinação é o coeficiente de x."
  },
  {
    "id": "funcao-afim-e-quadratica-4",
    "prompt": "Em f(x) = −4x − 3, a inclinação da reta é…",
    "options": [
      "−4",
      "−3",
      "4",
      "−7"
    ],
    "answer": 0,
    "explanation": "A inclinação é o coeficiente de x."
  },
  {
    "id": "funcao-afim-e-quadratica-5",
    "prompt": "Em f(x) = 5x + 4, a inclinação da reta é…",
    "options": [
      "4",
      "−5",
      "9",
      "5"
    ],
    "answer": 3,
    "explanation": "A inclinação é o coeficiente de x."
  },
  {
    "id": "funcao-afim-e-quadratica-6",
    "prompt": "Em f(x) = 1x + 9, a inclinação da reta é…",
    "options": [
      "9",
      "−1",
      "1",
      "10"
    ],
    "answer": 2,
    "explanation": "A inclinação é o coeficiente de x."
  },
  {
    "id": "funcao-afim-e-quadratica-7",
    "prompt": "O zero de f(x) = 2x + 6 é…",
    "options": [
      "3",
      "−3",
      "2",
      "−1"
    ],
    "answer": 1,
    "explanation": "2x = −6, logo x = −3."
  },
  {
    "id": "funcao-afim-e-quadratica-8",
    "prompt": "O zero de f(x) = 3x − 9 é…",
    "options": [
      "3",
      "−3",
      "8",
      "5"
    ],
    "answer": 0,
    "explanation": "3x = 9, logo x = 3."
  },
  {
    "id": "funcao-afim-e-quadratica-9",
    "prompt": "O zero de f(x) = −2x + 4 é…",
    "options": [
      "−2",
      "7",
      "4",
      "2"
    ],
    "answer": 3,
    "explanation": "−2x = −4, logo x = 2."
  },
  {
    "id": "funcao-afim-e-quadratica-10",
    "prompt": "O zero de f(x) = 4x + 8 é…",
    "options": [
      "2",
      "3",
      "−2",
      "0"
    ],
    "answer": 2,
    "explanation": "4x = −8, logo x = −2."
  },
  {
    "id": "funcao-afim-e-quadratica-11",
    "prompt": "As raízes de x² − 5x + 6 são…",
    "options": [
      "−2 e −3",
      "2 e 3",
      "5 e 6",
      "3 e 4"
    ],
    "answer": 1,
    "explanation": "Soma 5 e produto 6: 2 e 3."
  },
  {
    "id": "funcao-afim-e-quadratica-12",
    "prompt": "As raízes de x² − 5x + 4 são…",
    "options": [
      "1 e 4",
      "−1 e −4",
      "5 e 4",
      "2 e 5"
    ],
    "answer": 0,
    "explanation": "Soma 5 e produto 4: 1 e 4."
  },
  {
    "id": "funcao-afim-e-quadratica-13",
    "prompt": "As raízes de x² − 4x − 5 são…",
    "options": [
      "1 e −5",
      "4 e −5",
      "0 e 6",
      "−1 e 5"
    ],
    "answer": 3,
    "explanation": "Soma 4 e produto −5: −1 e 5."
  },
  {
    "id": "funcao-afim-e-quadratica-14",
    "prompt": "As raízes de x² − 9x + 18 são…",
    "options": [
      "−3 e −6",
      "9 e 18",
      "3 e 6",
      "4 e 7"
    ],
    "answer": 2,
    "explanation": "Soma 9 e produto 18: 3 e 6."
  },
  {
    "id": "funcao-afim-e-quadratica-15",
    "prompt": "As raízes de x² + 5x + 6 são…",
    "options": [
      "2 e 3",
      "−2 e −3",
      "−5 e 6",
      "−1 e −2"
    ],
    "answer": 1,
    "explanation": "Soma −5 e produto 6: −2 e −3."
  },
  {
    "id": "funcao-afim-e-quadratica-16",
    "prompt": "As raízes de x² − 9x + 14 são…",
    "options": [
      "2 e 7",
      "−2 e −7",
      "9 e 14",
      "3 e 8"
    ],
    "answer": 0,
    "explanation": "Soma 9 e produto 14: 2 e 7."
  },
  {
    "id": "funcao-afim-e-quadratica-17",
    "prompt": "O vértice de f(x) = x² − 4x + 3 é…",
    "options": [
      "(1, 0)",
      "(2, 1)",
      "(0, 3)",
      "(2, −1)"
    ],
    "answer": 3,
    "explanation": "No meio das raízes 1 e 3: x = 2, e f(2) = −1."
  },
  {
    "id": "funcao-afim-e-quadratica-18",
    "prompt": "O vértice de f(x) = x² − 8x + 12 é…",
    "options": [
      "(2, 0)",
      "(4, 4)",
      "(4, −4)",
      "(0, 12)"
    ],
    "answer": 2,
    "explanation": "No meio das raízes 2 e 6: x = 4, e f(4) = −4."
  },
  {
    "id": "funcao-afim-e-quadratica-19",
    "prompt": "O vértice de f(x) = x² − 2x − 8 é…",
    "options": [
      "(−2, 0)",
      "(1, −9)",
      "(1, 9)",
      "(0, −8)"
    ],
    "answer": 1,
    "explanation": "No meio das raízes −2 e 4: x = 1, e f(1) = −9."
  },
  {
    "id": "funcao-afim-e-quadratica-20",
    "prompt": "O vértice de f(x) = x² − 6x + 5 é…",
    "options": [
      "(3, −4)",
      "(1, 0)",
      "(3, 4)",
      "(0, 5)"
    ],
    "answer": 0,
    "explanation": "No meio das raízes 1 e 5: x = 3, e f(3) = −4."
  },
  {
    "id": "funcao-afim-e-quadratica-21",
    "prompt": "O gráfico da função afim é…",
    "options": [
      "Uma parábola",
      "Um círculo",
      "Uma hipérbole",
      "Uma reta"
    ],
    "answer": 3,
    "explanation": "f(x) = ax + b desenha uma reta."
  },
  {
    "id": "funcao-afim-e-quadratica-22",
    "prompt": "Se a < 0 na função afim, a reta…",
    "options": [
      "Sobe",
      "É horizontal",
      "Desce",
      "É vertical"
    ],
    "answer": 2,
    "explanation": "Inclinação negativa: x cresce, f(x) diminui."
  },
  {
    "id": "funcao-afim-e-quadratica-23",
    "prompt": "O gráfico da função quadrática é…",
    "options": [
      "Uma reta",
      "Uma parábola",
      "Uma senoide",
      "Um ponto"
    ],
    "answer": 1,
    "explanation": "f(x) = ax² + bx + c desenha uma parábola."
  },
  {
    "id": "funcao-afim-e-quadratica-24",
    "prompt": "Se a > 0 na quadrática, a parábola…",
    "options": [
      "Abre para cima, com mínimo",
      "Abre para baixo",
      "É uma reta",
      "Não tem vértice"
    ],
    "answer": 0,
    "explanation": "Concavidade para cima: vértice é o ponto mais baixo."
  },
  {
    "id": "funcao-afim-e-quadratica-25",
    "prompt": "Se a < 0 na quadrática, o vértice é…",
    "options": [
      "O ponto mínimo",
      "Uma raiz",
      "O intercepto",
      "O ponto máximo"
    ],
    "answer": 3,
    "explanation": "Parábola abrindo para baixo tem topo no vértice."
  },
  {
    "id": "funcao-afim-e-quadratica-26",
    "prompt": "As raízes da quadrática são onde a parábola…",
    "options": [
      "Tem o vértice",
      "Cruza o eixo y",
      "Cruza o eixo x",
      "Muda de concavidade"
    ],
    "answer": 2,
    "explanation": "Raiz é onde f(x) = 0."
  },
  {
    "id": "funcao-afim-e-quadratica-27",
    "prompt": "O termo c em ax² + bx + c é…",
    "options": [
      "A inclinação",
      "Onde a parábola cruza o eixo y",
      "Uma raiz",
      "O vértice"
    ],
    "answer": 1,
    "explanation": "f(0) = c."
  },
  {
    "id": "funcao-afim-e-quadratica-28",
    "prompt": "Uma parábola com Δ < 0…",
    "options": [
      "Não cruza o eixo x",
      "Cruza duas vezes",
      "É uma reta",
      "Tem vértice na origem"
    ],
    "answer": 0,
    "explanation": "Sem raízes reais: não toca o eixo x."
  },
  {
    "id": "funcao-afim-e-quadratica-29",
    "prompt": "O x do vértice fica…",
    "options": [
      "Na maior raiz",
      "Sempre em 0",
      "No intercepto",
      "No meio das raízes"
    ],
    "answer": 3,
    "explanation": "A parábola é simétrica em torno do vértice."
  },
  {
    "id": "funcao-afim-e-quadratica-30",
    "prompt": "f(x) = −x² + 4 tem valor máximo…",
    "options": [
      "0",
      "2",
      "4",
      "−4"
    ],
    "answer": 2,
    "explanation": "Vértice em (0, 4), abrindo para baixo."
  }
];

export const BANCO_LIMITES: Questao[] = [
  {
    "id": "limites-1",
    "prompt": "lim (x → 2) (3x + 1) vale…",
    "options": [
      "9",
      "4",
      "14",
      "7"
    ],
    "answer": 3,
    "explanation": "Função contínua: substitua x por 2: 7."
  },
  {
    "id": "limites-2",
    "prompt": "lim (x → 4) (2x − 5) vale…",
    "options": [
      "5",
      "0",
      "3",
      "10"
    ],
    "answer": 2,
    "explanation": "Função contínua: substitua x por 4: 3."
  },
  {
    "id": "limites-3",
    "prompt": "lim (x → 3) (−1x + 7) vale…",
    "options": [
      "6",
      "4",
      "1",
      "11"
    ],
    "answer": 1,
    "explanation": "Função contínua: substitua x por 3: 4."
  },
  {
    "id": "limites-4",
    "prompt": "lim (x → −2) (5x + 0) vale…",
    "options": [
      "−10",
      "−8",
      "−13",
      "−3"
    ],
    "answer": 0,
    "explanation": "Função contínua: substitua x por −2: −10."
  },
  {
    "id": "limites-5",
    "prompt": "lim (x → 1) (4x + 3) vale…",
    "options": [
      "9",
      "4",
      "14",
      "7"
    ],
    "answer": 3,
    "explanation": "Função contínua: substitua x por 1: 7."
  },
  {
    "id": "limites-6",
    "prompt": "lim (x → −1) (−3x + 2) vale…",
    "options": [
      "7",
      "2",
      "5",
      "12"
    ],
    "answer": 2,
    "explanation": "Função contínua: substitua x por −1: 5."
  },
  {
    "id": "limites-7",
    "prompt": "lim (x → 1) (x² − 1)/(x − 1) vale…",
    "options": [
      "4",
      "2",
      "−1",
      "7"
    ],
    "answer": 1,
    "explanation": "Fatorando: (x−1)(x+1)/(x−1) = x+1, que tende a 2."
  },
  {
    "id": "limites-8",
    "prompt": "lim (x → 3) (x² − 9)/(x − 3) vale…",
    "options": [
      "6",
      "8",
      "3",
      "11"
    ],
    "answer": 0,
    "explanation": "Fatorando: (x−3)(x+3)/(x−3) = x+3, que tende a 6."
  },
  {
    "id": "limites-9",
    "prompt": "lim (x → 2) (x² − 4)/(x − 2) vale…",
    "options": [
      "6",
      "1",
      "9",
      "4"
    ],
    "answer": 3,
    "explanation": "Fatorando: (x−2)(x+2)/(x−2) = x+2, que tende a 4."
  },
  {
    "id": "limites-10",
    "prompt": "lim (x → 4) (x² − 16)/(x − 4) vale…",
    "options": [
      "10",
      "5",
      "8",
      "13"
    ],
    "answer": 2,
    "explanation": "Fatorando: (x−4)(x+4)/(x−4) = x+4, que tende a 8."
  },
  {
    "id": "limites-11",
    "prompt": "lim (x → −2) (x² − 4)/(x − −2) vale…",
    "options": [
      "−2",
      "−4",
      "−7",
      "1"
    ],
    "answer": 1,
    "explanation": "Fatorando: (x−−2)(x+−2)/(x−−2) = x+−2, que tende a −4."
  },
  {
    "id": "limites-12",
    "prompt": "lim (x → 5) (x² − 25)/(x − 5) vale…",
    "options": [
      "10",
      "12",
      "7",
      "15"
    ],
    "answer": 0,
    "explanation": "Fatorando: (x−5)(x+5)/(x−5) = x+5, que tende a 10."
  },
  {
    "id": "limites-13",
    "prompt": "lim (x → 0) 5x/x vale…",
    "options": [
      "0",
      "1",
      "Não existe",
      "5"
    ],
    "answer": 3,
    "explanation": "Para x ≠ 0, 5x/x = 5; o limite é 5."
  },
  {
    "id": "limites-14",
    "prompt": "lim (x → 0) 7x/x vale…",
    "options": [
      "0",
      "1",
      "7",
      "Não existe"
    ],
    "answer": 2,
    "explanation": "Para x ≠ 0, 7x/x = 7; o limite é 7."
  },
  {
    "id": "limites-15",
    "prompt": "lim (x → 0) −3x/x vale…",
    "options": [
      "0",
      "−3",
      "1",
      "Não existe"
    ],
    "answer": 1,
    "explanation": "Para x ≠ 0, −3x/x = −3; o limite é −3."
  },
  {
    "id": "limites-16",
    "prompt": "lim (x → 0) 4x/x vale…",
    "options": [
      "4",
      "0",
      "1",
      "Não existe"
    ],
    "answer": 0,
    "explanation": "Para x ≠ 0, 4x/x = 4; o limite é 4."
  },
  {
    "id": "limites-17",
    "prompt": "lim (x → 2) (x² − 2x − 3) vale…",
    "options": [
      "−1",
      "−6",
      "4",
      "−3"
    ],
    "answer": 3,
    "explanation": "Substitua x por 2: 4 − 4 − 3 = −3."
  },
  {
    "id": "limites-18",
    "prompt": "lim (x → 3) (x² − 2x + 1) vale…",
    "options": [
      "6",
      "1",
      "4",
      "11"
    ],
    "answer": 2,
    "explanation": "Substitua x por 3: 9 − 6 + 1 = 4."
  },
  {
    "id": "limites-19",
    "prompt": "lim (x → −1) (x² − 2x + 4) vale…",
    "options": [
      "9",
      "7",
      "4",
      "14"
    ],
    "answer": 1,
    "explanation": "Substitua x por −1: 1 − -2 + 4 = 7."
  },
  {
    "id": "limites-20",
    "prompt": "lim (x → 0) (x² − 2x + 5) vale…",
    "options": [
      "5",
      "7",
      "2",
      "12"
    ],
    "answer": 0,
    "explanation": "Substitua x por 0: 0 − 0 + 5 = 5."
  },
  {
    "id": "limites-21",
    "prompt": "O limite de f(x) quando x → a fala sobre…",
    "options": [
      "Só o valor em a",
      "O domínio inteiro",
      "A derivada",
      "O comportamento perto de a"
    ],
    "answer": 3,
    "explanation": "Limite é aproximação, não necessariamente o valor no ponto."
  },
  {
    "id": "limites-22",
    "prompt": "Se os limites laterais são diferentes, o limite…",
    "options": [
      "É a média dos dois",
      "É o da esquerda",
      "Não existe",
      "É zero"
    ],
    "answer": 2,
    "explanation": "Regra de ouro: os dois lados precisam concordar."
  },
  {
    "id": "limites-23",
    "prompt": "Se f(1) não existe, mas f(x) → 2 quando x → 1, o limite é…",
    "options": [
      "Não existe",
      "2",
      "1",
      "Infinito"
    ],
    "answer": 1,
    "explanation": "O buraco no ponto não impede o limite."
  },
  {
    "id": "limites-24",
    "prompt": "Na notação lim (x → 1) f(x) = 2, o número 2 é…",
    "options": [
      "O valor para o qual f(x) se aproxima",
      "O valor de x",
      "f(1) obrigatoriamente",
      "A inclinação"
    ],
    "answer": 0,
    "explanation": "É o destino da aproximação."
  },
  {
    "id": "limites-25",
    "prompt": "lim (x → 2) 7 vale…",
    "options": [
      "2",
      "0",
      "Não existe",
      "7"
    ],
    "answer": 3,
    "explanation": "Constante não muda: o limite é ela mesma."
  },
  {
    "id": "limites-26",
    "prompt": "Para calcular limite de polinômio em um ponto, basta…",
    "options": [
      "Derivar",
      "Integrar",
      "Substituir o valor",
      "Fatorar sempre"
    ],
    "answer": 2,
    "explanation": "Polinômios são contínuos em todo ponto."
  },
  {
    "id": "limites-27",
    "prompt": "Se pela esquerda f(x) → 4 e pela direita f(x) → 4, o limite é…",
    "options": [
      "8",
      "4",
      "Não existe",
      "0"
    ],
    "answer": 1,
    "explanation": "Laterais concordando: limite existe e vale 4."
  },
  {
    "id": "limites-28",
    "prompt": "O limite lateral pela esquerda considera x…",
    "options": [
      "Menores que o ponto, se aproximando",
      "Maiores que o ponto",
      "Iguais ao ponto",
      "Negativos apenas"
    ],
    "answer": 0,
    "explanation": "Esquerda = valores um pouco menores."
  },
  {
    "id": "limites-29",
    "prompt": "Quando o denominador zera e o numerador não, perto do ponto a função tende a…",
    "options": [
      "Zero",
      "Um",
      "O numerador",
      "Infinito (em módulo)"
    ],
    "answer": 3,
    "explanation": "Dividir por algo cada vez menor explode o resultado."
  },
  {
    "id": "limites-30",
    "prompt": "lim (x → 0) x² vale…",
    "options": [
      "1",
      "Não existe",
      "0",
      "Infinito"
    ],
    "answer": 2,
    "explanation": "x² fica cada vez menor perto de 0."
  }
];

export const BANCO_CONTINUIDADE: Questao[] = [
  {
    "id": "continuidade-1",
    "prompt": "f(x) = x² é contínua em x = 2?",
    "options": [
      "Não: há um buraco",
      "Não: há um salto",
      "Só se a = 0",
      "Sim: as três condições valem"
    ],
    "answer": 3,
    "explanation": "f(2) = 4, o limite é 4 e eles coincidem."
  },
  {
    "id": "continuidade-2",
    "prompt": "f(x) = x² é contínua em x = 3?",
    "options": [
      "Não: há um buraco",
      "Não: há um salto",
      "Sim: as três condições valem",
      "Só se a = 0"
    ],
    "answer": 2,
    "explanation": "f(3) = 9, o limite é 9 e eles coincidem."
  },
  {
    "id": "continuidade-3",
    "prompt": "f(x) = x² é contínua em x = −1?",
    "options": [
      "Não: há um buraco",
      "Sim: as três condições valem",
      "Não: há um salto",
      "Só se a = 0"
    ],
    "answer": 1,
    "explanation": "f(−1) = 1, o limite é 1 e eles coincidem."
  },
  {
    "id": "continuidade-4",
    "prompt": "f(x) = x² é contínua em x = 0?",
    "options": [
      "Sim: as três condições valem",
      "Não: há um buraco",
      "Não: há um salto",
      "Só se a = 0"
    ],
    "answer": 0,
    "explanation": "f(0) = 0, o limite é 0 e eles coincidem."
  },
  {
    "id": "continuidade-5",
    "prompt": "f(x) = x² é contínua em x = 5?",
    "options": [
      "Não: há um buraco",
      "Não: há um salto",
      "Só se a = 0",
      "Sim: as três condições valem"
    ],
    "answer": 3,
    "explanation": "f(5) = 25, o limite é 25 e eles coincidem."
  },
  {
    "id": "continuidade-6",
    "prompt": "Para tampar o buraco de f(x) = (x² − 4)/(x − 2) em x = 2, devemos definir f(2) = …",
    "options": [
      "2",
      "7",
      "4",
      "1"
    ],
    "answer": 2,
    "explanation": "O limite ali é 4; definindo f(2) = 4, as três condições passam a valer."
  },
  {
    "id": "continuidade-7",
    "prompt": "Para tampar o buraco de f(x) = (x² − 16)/(x − 4) em x = 4, devemos definir f(4) = …",
    "options": [
      "4",
      "8",
      "11",
      "5"
    ],
    "answer": 1,
    "explanation": "O limite ali é 8; definindo f(4) = 8, as três condições passam a valer."
  },
  {
    "id": "continuidade-8",
    "prompt": "Para tampar o buraco de f(x) = (x² − 25)/(x − 5) em x = 5, devemos definir f(5) = …",
    "options": [
      "10",
      "5",
      "13",
      "7"
    ],
    "answer": 0,
    "explanation": "O limite ali é 10; definindo f(5) = 10, as três condições passam a valer."
  },
  {
    "id": "continuidade-9",
    "prompt": "Para tampar o buraco de f(x) = (x² − 36)/(x − 6) em x = 6, devemos definir f(6) = …",
    "options": [
      "6",
      "15",
      "9",
      "12"
    ],
    "answer": 3,
    "explanation": "O limite ali é 12; definindo f(6) = 12, as três condições passam a valer."
  },
  {
    "id": "continuidade-10",
    "prompt": "Se os laterais em x = 1 valem 1 e 3, a função ali tem…",
    "options": [
      "Continuidade",
      "Buraco removível",
      "Descontinuidade de salto",
      "Assíntota"
    ],
    "answer": 2,
    "explanation": "Laterais diferentes = salto."
  },
  {
    "id": "continuidade-11",
    "prompt": "Se os laterais em x = 1 valem 2 e 5, a função ali tem…",
    "options": [
      "Continuidade",
      "Descontinuidade de salto",
      "Buraco removível",
      "Assíntota"
    ],
    "answer": 1,
    "explanation": "Laterais diferentes = salto."
  },
  {
    "id": "continuidade-12",
    "prompt": "Se os laterais em x = 1 valem −1 e 2, a função ali tem…",
    "options": [
      "Descontinuidade de salto",
      "Continuidade",
      "Buraco removível",
      "Assíntota"
    ],
    "answer": 0,
    "explanation": "Laterais diferentes = salto."
  },
  {
    "id": "continuidade-13",
    "prompt": "Se os laterais em x = 1 valem 0 e 4, a função ali tem…",
    "options": [
      "Continuidade",
      "Buraco removível",
      "Assíntota",
      "Descontinuidade de salto"
    ],
    "answer": 3,
    "explanation": "Laterais diferentes = salto."
  },
  {
    "id": "continuidade-14",
    "prompt": "A descontinuidade de f(x) = 1/x perto do ponto onde o denominador zera é do tipo…",
    "options": [
      "Salto",
      "Removível",
      "Infinita (assíntota)",
      "Não há descontinuidade"
    ],
    "answer": 2,
    "explanation": "A função explode perto desse ponto."
  },
  {
    "id": "continuidade-15",
    "prompt": "A descontinuidade de f(x) = 1/(x−2) perto do ponto onde o denominador zera é do tipo…",
    "options": [
      "Salto",
      "Infinita (assíntota)",
      "Removível",
      "Não há descontinuidade"
    ],
    "answer": 1,
    "explanation": "A função explode perto desse ponto."
  },
  {
    "id": "continuidade-16",
    "prompt": "A descontinuidade de f(x) = 1/x² perto do ponto onde o denominador zera é do tipo…",
    "options": [
      "Infinita (assíntota)",
      "Salto",
      "Removível",
      "Não há descontinuidade"
    ],
    "answer": 0,
    "explanation": "A função explode perto desse ponto."
  },
  {
    "id": "continuidade-17",
    "prompt": "Se f é contínua em x = 1 e o limite ali é 4, então f(1) vale…",
    "options": [
      "1",
      "7",
      "0",
      "4"
    ],
    "answer": 3,
    "explanation": "Continuidade: limite = f(1), logo f(1) = 4."
  },
  {
    "id": "continuidade-18",
    "prompt": "Se f é contínua em x = 4 e o limite ali é 7, então f(4) vale…",
    "options": [
      "4",
      "10",
      "7",
      "0"
    ],
    "answer": 2,
    "explanation": "Continuidade: limite = f(4), logo f(4) = 7."
  },
  {
    "id": "continuidade-19",
    "prompt": "Se f é contínua em x = −2 e o limite ali é 1, então f(−2) vale…",
    "options": [
      "−2",
      "1",
      "4",
      "0"
    ],
    "answer": 1,
    "explanation": "Continuidade: limite = f(−2), logo f(−2) = 1."
  },
  {
    "id": "continuidade-20",
    "prompt": "Se f é contínua em x = 7 e o limite ali é 10, então f(7) vale…",
    "options": [
      "10",
      "7",
      "13",
      "0"
    ],
    "answer": 0,
    "explanation": "Continuidade: limite = f(7), logo f(7) = 10."
  },
  {
    "id": "continuidade-21",
    "prompt": "Continuidade em um ponto exige quantas condições?",
    "options": [
      "Uma",
      "Duas",
      "Quatro",
      "Três"
    ],
    "answer": 3,
    "explanation": "f(a) existe, limite existe e limite = f(a)."
  },
  {
    "id": "continuidade-22",
    "prompt": "Se o limite existe mas f(a) não existe, há…",
    "options": [
      "Salto",
      "Continuidade",
      "Buraco (removível)",
      "Assíntota"
    ],
    "answer": 2,
    "explanation": "Falta o ponto: descontinuidade removível."
  },
  {
    "id": "continuidade-23",
    "prompt": "Se o limite é 5 e f(a) = 3, a função…",
    "options": [
      "É contínua",
      "Não é contínua em a",
      "Tem assíntota",
      "Não tem limite"
    ],
    "answer": 1,
    "explanation": "Falha a terceira condição: limite ≠ f(a)."
  },
  {
    "id": "continuidade-24",
    "prompt": "Desenhar sem tirar o lápis do papel descreve…",
    "options": [
      "Continuidade",
      "Derivada",
      "Integral",
      "Domínio"
    ],
    "answer": 0,
    "explanation": "Gráfico sem interrupção = função contínua."
  },
  {
    "id": "continuidade-25",
    "prompt": "f(x) = x + 1 é contínua…",
    "options": [
      "Só em x = 0",
      "Em nenhum ponto",
      "Só para x > 0",
      "Em todos os pontos"
    ],
    "answer": 3,
    "explanation": "Retas são contínuas em tudo."
  },
  {
    "id": "continuidade-26",
    "prompt": "Polinômios são contínuos…",
    "options": [
      "Só nas raízes",
      "Só no vértice",
      "Em todos os pontos",
      "Em nenhum"
    ],
    "answer": 2,
    "explanation": "Toda função polinomial é contínua em ℝ."
  },
  {
    "id": "continuidade-27",
    "prompt": "Se f é contínua em a, então lim (x → a) f(x) é…",
    "options": [
      "0",
      "f(a)",
      "Infinito",
      "Não existe"
    ],
    "answer": 1,
    "explanation": "É a terceira condição."
  },
  {
    "id": "continuidade-28",
    "prompt": "Uma descontinuidade removível pode ser corrigida…",
    "options": [
      "Redefinindo f no ponto",
      "Derivando",
      "Integrando",
      "Mudando o domínio inteiro"
    ],
    "answer": 0,
    "explanation": "Basta tampar o buraco com o valor do limite."
  },
  {
    "id": "continuidade-29",
    "prompt": "No salto, o problema é que…",
    "options": [
      "f(a) não existe",
      "A função explode",
      "O limite é infinito",
      "Os limites laterais diferem"
    ],
    "answer": 3,
    "explanation": "Laterais diferentes impedem o limite de existir."
  },
  {
    "id": "continuidade-30",
    "prompt": "Se f(a) existe e o limite existe, mas são diferentes, o gráfico tem…",
    "options": [
      "Uma assíntota",
      "Continuidade",
      "Um ponto deslocado da curva",
      "Um salto infinito"
    ],
    "answer": 2,
    "explanation": "O ponto está fora do caminho da curva."
  }
];

export const BANCO_DERIVADAS: Questao[] = [
  {
    "id": "derivadas-1",
    "prompt": "A derivada de f(x) = x^2 é…",
    "options": [
      "x^1",
      "2x^2",
      "1x^2",
      "2x"
    ],
    "answer": 3,
    "explanation": "Regra da potência: expoente desce e diminui 1."
  },
  {
    "id": "derivadas-2",
    "prompt": "A derivada de f(x) = x^3 é…",
    "options": [
      "x^2",
      "3x^3",
      "3x^2",
      "2x^3"
    ],
    "answer": 2,
    "explanation": "Regra da potência: expoente desce e diminui 1."
  },
  {
    "id": "derivadas-3",
    "prompt": "A derivada de f(x) = x^5 é…",
    "options": [
      "x^4",
      "5x^4",
      "5x^5",
      "4x^5"
    ],
    "answer": 1,
    "explanation": "Regra da potência: expoente desce e diminui 1."
  },
  {
    "id": "derivadas-4",
    "prompt": "A derivada de f(x) = x^10 é…",
    "options": [
      "10x^9",
      "x^9",
      "10x^10",
      "9x^10"
    ],
    "answer": 0,
    "explanation": "Regra da potência: expoente desce e diminui 1."
  },
  {
    "id": "derivadas-5",
    "prompt": "Se f(x) = 2x², quanto é f'(3)?",
    "options": [
      "14",
      "9",
      "19",
      "12"
    ],
    "answer": 3,
    "explanation": "f'(x) = 4x, logo f'(3) = 12."
  },
  {
    "id": "derivadas-6",
    "prompt": "Se f(x) = 3x², quanto é f'(2)?",
    "options": [
      "14",
      "9",
      "12",
      "19"
    ],
    "answer": 2,
    "explanation": "f'(x) = 6x, logo f'(2) = 12."
  },
  {
    "id": "derivadas-7",
    "prompt": "Se f(x) = 1x², quanto é f'(5)?",
    "options": [
      "12",
      "10",
      "7",
      "17"
    ],
    "answer": 1,
    "explanation": "f'(x) = 2x, logo f'(5) = 10."
  },
  {
    "id": "derivadas-8",
    "prompt": "Se f(x) = 4x², quanto é f'(−1)?",
    "options": [
      "−8",
      "−6",
      "−11",
      "−1"
    ],
    "answer": 0,
    "explanation": "f'(x) = 8x, logo f'(−1) = −8."
  },
  {
    "id": "derivadas-9",
    "prompt": "A derivada de f(x) = 7 é…",
    "options": [
      "7",
      "1",
      "x",
      "0"
    ],
    "answer": 3,
    "explanation": "Constante não muda: taxa de variação zero."
  },
  {
    "id": "derivadas-10",
    "prompt": "A derivada de f(x) = −3 é…",
    "options": [
      "−3",
      "1",
      "0",
      "x"
    ],
    "answer": 2,
    "explanation": "Constante não muda: taxa de variação zero."
  },
  {
    "id": "derivadas-11",
    "prompt": "A derivada de f(x) = 9 é…",
    "options": [
      "9",
      "0",
      "1",
      "x"
    ],
    "answer": 1,
    "explanation": "Constante não muda: taxa de variação zero."
  },
  {
    "id": "derivadas-12",
    "prompt": "A derivada de f(x) = 12 é…",
    "options": [
      "0",
      "12",
      "1",
      "x"
    ],
    "answer": 0,
    "explanation": "Constante não muda: taxa de variação zero."
  },
  {
    "id": "derivadas-13",
    "prompt": "Posição s(t) = t². A velocidade em t = 3 é…",
    "options": [
      "9 m/s",
      "3 m/s",
      "2 m/s",
      "6 m/s"
    ],
    "answer": 3,
    "explanation": "Velocidade é a derivada da posição: 2t = 6 m/s."
  },
  {
    "id": "derivadas-14",
    "prompt": "Posição s(t) = t². A velocidade em t = 4 é…",
    "options": [
      "16 m/s",
      "4 m/s",
      "8 m/s",
      "2 m/s"
    ],
    "answer": 2,
    "explanation": "Velocidade é a derivada da posição: 2t = 8 m/s."
  },
  {
    "id": "derivadas-15",
    "prompt": "Posição s(t) = t². A velocidade em t = 5 é…",
    "options": [
      "25 m/s",
      "10 m/s",
      "5 m/s",
      "2 m/s"
    ],
    "answer": 1,
    "explanation": "Velocidade é a derivada da posição: 2t = 10 m/s."
  },
  {
    "id": "derivadas-16",
    "prompt": "Posição s(t) = t². A velocidade em t = 6 é…",
    "options": [
      "12 m/s",
      "36 m/s",
      "6 m/s",
      "2 m/s"
    ],
    "answer": 0,
    "explanation": "Velocidade é a derivada da posição: 2t = 12 m/s."
  },
  {
    "id": "derivadas-17",
    "prompt": "A derivada de f(x) = 3x + 2 é…",
    "options": [
      "2",
      "3x",
      "0",
      "3"
    ],
    "answer": 3,
    "explanation": "A derivada da reta é a própria inclinação."
  },
  {
    "id": "derivadas-18",
    "prompt": "A derivada de f(x) = −2x + 5 é…",
    "options": [
      "5",
      "−2x",
      "−2",
      "0"
    ],
    "answer": 2,
    "explanation": "A derivada da reta é a própria inclinação."
  },
  {
    "id": "derivadas-19",
    "prompt": "A derivada de f(x) = 5x − 1 é…",
    "options": [
      "−1",
      "5",
      "5x",
      "0"
    ],
    "answer": 1,
    "explanation": "A derivada da reta é a própria inclinação."
  },
  {
    "id": "derivadas-20",
    "prompt": "A derivada de f(x) = 1x + 7 é…",
    "options": [
      "1",
      "7",
      "1x",
      "0"
    ],
    "answer": 0,
    "explanation": "A derivada da reta é a própria inclinação."
  },
  {
    "id": "derivadas-21",
    "prompt": "A derivada em um ponto é, no gráfico…",
    "options": [
      "A altura da curva",
      "A área sob a curva",
      "O domínio",
      "A inclinação da reta tangente"
    ],
    "answer": 3,
    "explanation": "É a inclinação da tangente naquele ponto."
  },
  {
    "id": "derivadas-22",
    "prompt": "Se a derivada é positiva em um trecho, a função está…",
    "options": [
      "Decrescendo",
      "Constante",
      "Crescendo",
      "Descontínua"
    ],
    "answer": 2,
    "explanation": "Inclinação positiva: a curva sobe."
  },
  {
    "id": "derivadas-23",
    "prompt": "Se a derivada é negativa, a função está…",
    "options": [
      "Crescendo",
      "Decrescendo",
      "Constante",
      "No máximo"
    ],
    "answer": 1,
    "explanation": "Inclinação negativa: a curva desce."
  },
  {
    "id": "derivadas-24",
    "prompt": "No topo de uma curva suave, a derivada vale…",
    "options": [
      "0",
      "1",
      "Infinito",
      "Não existe"
    ],
    "answer": 0,
    "explanation": "Tangente horizontal: inclinação zero."
  },
  {
    "id": "derivadas-25",
    "prompt": "A definição da derivada usa…",
    "options": [
      "Uma soma infinita",
      "Uma integral",
      "Pitágoras",
      "Um limite de taxas médias"
    ],
    "answer": 3,
    "explanation": "Limite de [f(x+h) − f(x)]/h com h → 0."
  },
  {
    "id": "derivadas-26",
    "prompt": "A derivada mede…",
    "options": [
      "Área acumulada",
      "Valor médio",
      "Taxa instantânea de variação",
      "Distância total"
    ],
    "answer": 2,
    "explanation": "É o velocímetro, não a velocidade média."
  },
  {
    "id": "derivadas-27",
    "prompt": "Se f'(2) = 4, perto de x = 2 a função sobe aproximadamente…",
    "options": [
      "2 para cada 1",
      "4 para cada 1 que x avança",
      "1 para cada 4",
      "Nada"
    ],
    "answer": 1,
    "explanation": "A inclinação local é 4."
  },
  {
    "id": "derivadas-28",
    "prompt": "A derivada de x é…",
    "options": [
      "1",
      "0",
      "x",
      "2"
    ],
    "answer": 0,
    "explanation": "A reta y = x tem inclinação 1."
  },
  {
    "id": "derivadas-29",
    "prompt": "Velocidade é a derivada de…",
    "options": [
      "Aceleração",
      "Distância total",
      "Tempo",
      "Posição"
    ],
    "answer": 3,
    "explanation": "s'(t) é a velocidade instantânea."
  },
  {
    "id": "derivadas-30",
    "prompt": "Aceleração é a derivada de…",
    "options": [
      "Posição",
      "Tempo",
      "Velocidade",
      "Massa"
    ],
    "answer": 2,
    "explanation": "v'(t) é a aceleração."
  }
];

export const BANCO_INTEGRAIS: Questao[] = [
  {
    "id": "integrais-1",
    "prompt": "∫ x^1 dx é igual a…",
    "options": [
      "1x^0 + C",
      "x^2 + C",
      "x^1/1 + C",
      "x^2/2 + C"
    ],
    "answer": 3,
    "explanation": "Expoente aumenta 1 e divide por ele, mais o C."
  },
  {
    "id": "integrais-2",
    "prompt": "∫ x^2 dx é igual a…",
    "options": [
      "2x^1 + C",
      "x^3 + C",
      "x^3/3 + C",
      "x^2/2 + C"
    ],
    "answer": 2,
    "explanation": "Expoente aumenta 1 e divide por ele, mais o C."
  },
  {
    "id": "integrais-3",
    "prompt": "∫ x^3 dx é igual a…",
    "options": [
      "3x^2 + C",
      "x^4/4 + C",
      "x^4 + C",
      "x^3/3 + C"
    ],
    "answer": 1,
    "explanation": "Expoente aumenta 1 e divide por ele, mais o C."
  },
  {
    "id": "integrais-4",
    "prompt": "∫ x^4 dx é igual a…",
    "options": [
      "x^5/5 + C",
      "4x^3 + C",
      "x^5 + C",
      "x^4/4 + C"
    ],
    "answer": 0,
    "explanation": "Expoente aumenta 1 e divide por ele, mais o C."
  },
  {
    "id": "integrais-5",
    "prompt": "∫ x^5 dx é igual a…",
    "options": [
      "5x^4 + C",
      "x^6 + C",
      "x^5/5 + C",
      "x^6/6 + C"
    ],
    "answer": 3,
    "explanation": "Expoente aumenta 1 e divide por ele, mais o C."
  },
  {
    "id": "integrais-6",
    "prompt": "∫ x^9 dx é igual a…",
    "options": [
      "9x^8 + C",
      "x^10 + C",
      "x^10/10 + C",
      "x^9/9 + C"
    ],
    "answer": 2,
    "explanation": "Expoente aumenta 1 e divide por ele, mais o C."
  },
  {
    "id": "integrais-7",
    "prompt": "∫ 2 dx é igual a…",
    "options": [
      "2 + C",
      "2x + C",
      "0",
      "x^2 + C"
    ],
    "answer": 1,
    "explanation": "A antiderivada da constante 2 é 2x + C."
  },
  {
    "id": "integrais-8",
    "prompt": "∫ 3 dx é igual a…",
    "options": [
      "3x + C",
      "3 + C",
      "0",
      "x^3 + C"
    ],
    "answer": 0,
    "explanation": "A antiderivada da constante 3 é 3x + C."
  },
  {
    "id": "integrais-9",
    "prompt": "∫ 5 dx é igual a…",
    "options": [
      "5 + C",
      "0",
      "x^5 + C",
      "5x + C"
    ],
    "answer": 3,
    "explanation": "A antiderivada da constante 5 é 5x + C."
  },
  {
    "id": "integrais-10",
    "prompt": "∫ −4 dx é igual a…",
    "options": [
      "−4 + C",
      "0",
      "−4x + C",
      "x + C"
    ],
    "answer": 2,
    "explanation": "A antiderivada da constante −4 é −4x + C."
  },
  {
    "id": "integrais-11",
    "prompt": "∫ de 0 a 2 de x² dx vale…",
    "options": [
      "4",
      "8/3",
      "8",
      "2"
    ],
    "answer": 1,
    "explanation": "F(x) = x³/3; F(2) − F(0) = 8/3."
  },
  {
    "id": "integrais-12",
    "prompt": "∫ de 0 a 3 de x² dx vale…",
    "options": [
      "27/3",
      "9",
      "27",
      "3"
    ],
    "answer": 0,
    "explanation": "F(x) = x³/3; F(3) − F(0) = 27/3."
  },
  {
    "id": "integrais-13",
    "prompt": "∫ de 0 a 4 de x² dx vale…",
    "options": [
      "16",
      "64",
      "4",
      "64/3"
    ],
    "answer": 3,
    "explanation": "F(x) = x³/3; F(4) − F(0) = 64/3."
  },
  {
    "id": "integrais-14",
    "prompt": "∫ de 0 a 1 de 2x dx vale…",
    "options": [
      "3",
      "6",
      "1",
      "10"
    ],
    "answer": 2,
    "explanation": "Antiderivada 1x²; avaliando de 0 a 1: 1."
  },
  {
    "id": "integrais-15",
    "prompt": "∫ de 0 a 2 de 4x dx vale…",
    "options": [
      "10",
      "8",
      "13",
      "17"
    ],
    "answer": 1,
    "explanation": "Antiderivada 2x²; avaliando de 0 a 2: 8."
  },
  {
    "id": "integrais-16",
    "prompt": "∫ de 0 a 1 de 6x dx vale…",
    "options": [
      "3",
      "5",
      "8",
      "12"
    ],
    "answer": 0,
    "explanation": "Antiderivada 3x²; avaliando de 0 a 1: 3."
  },
  {
    "id": "integrais-17",
    "prompt": "∫ de 0 a 3 de 2x dx vale…",
    "options": [
      "11",
      "14",
      "18",
      "9"
    ],
    "answer": 3,
    "explanation": "Antiderivada 1x²; avaliando de 0 a 3: 9."
  },
  {
    "id": "integrais-18",
    "prompt": "Qual função tem derivada 2x^1?",
    "options": [
      "2x^2 + C",
      "x^1 + C",
      "x^2 + C",
      "1x^0 + C"
    ],
    "answer": 2,
    "explanation": "Derivando x^2 + C, volta 2x^1."
  },
  {
    "id": "integrais-19",
    "prompt": "Qual função tem derivada 3x^2?",
    "options": [
      "3x^3 + C",
      "x^3 + C",
      "x^2 + C",
      "2x^1 + C"
    ],
    "answer": 1,
    "explanation": "Derivando x^3 + C, volta 3x^2."
  },
  {
    "id": "integrais-20",
    "prompt": "Qual função tem derivada 4x^3?",
    "options": [
      "x^4 + C",
      "4x^4 + C",
      "x^3 + C",
      "3x^2 + C"
    ],
    "answer": 0,
    "explanation": "Derivando x^4 + C, volta 4x^3."
  },
  {
    "id": "integrais-21",
    "prompt": "O + C existe porque…",
    "options": [
      "É enfeite",
      "Toda função tem constante",
      "O limite exige",
      "Constantes somem ao derivar"
    ],
    "answer": 3,
    "explanation": "A antiderivada é uma família de funções."
  },
  {
    "id": "integrais-22",
    "prompt": "A integral definida representa…",
    "options": [
      "A inclinação da tangente",
      "O comprimento da curva",
      "A área sob a curva",
      "O ponto máximo"
    ],
    "answer": 2,
    "explanation": "Soma das fatias entre a curva e o eixo x."
  },
  {
    "id": "integrais-23",
    "prompt": "Pelo Teorema Fundamental, ∫ de a até b de f(x) dx é…",
    "options": [
      "F(a) − F(b)",
      "F(b) − F(a)",
      "F(b) + F(a)",
      "f(b) − f(a)"
    ],
    "answer": 1,
    "explanation": "Antiderivada no fim menos no início."
  },
  {
    "id": "integrais-24",
    "prompt": "Derivada e integral são…",
    "options": [
      "Operações inversas",
      "A mesma coisa",
      "Sem relação",
      "Só para polinômios"
    ],
    "answer": 0,
    "explanation": "Uma desfaz a outra, a menos da constante."
  },
  {
    "id": "integrais-25",
    "prompt": "∫ de a até a de f(x) dx vale…",
    "options": [
      "f(a)",
      "1",
      "Infinito",
      "0"
    ],
    "answer": 3,
    "explanation": "Intervalo de largura zero: área zero."
  },
  {
    "id": "integrais-26",
    "prompt": "Se f(x) ≥ 0, a integral definida de a até b (a<b) é…",
    "options": [
      "Negativa",
      "Sempre 1",
      "Maior ou igual a zero",
      "Indefinida"
    ],
    "answer": 2,
    "explanation": "Área acima do eixo x não é negativa."
  },
  {
    "id": "integrais-27",
    "prompt": "A integral indefinida resulta em…",
    "options": [
      "Um número",
      "Uma família de funções",
      "Um ponto",
      "Uma reta sempre"
    ],
    "answer": 1,
    "explanation": "Por isso o + C."
  },
  {
    "id": "integrais-28",
    "prompt": "A integral definida resulta em…",
    "options": [
      "Um número",
      "Uma função",
      "Uma família",
      "Um gráfico"
    ],
    "answer": 0,
    "explanation": "É a área: um valor."
  },
  {
    "id": "integrais-29",
    "prompt": "∫ (f(x) + g(x)) dx é igual a…",
    "options": [
      "∫ f(x) dx · ∫ g(x) dx",
      "f(x) + g(x)",
      "0",
      "∫ f(x) dx + ∫ g(x) dx"
    ],
    "answer": 3,
    "explanation": "A integral separa somas."
  },
  {
    "id": "integrais-30",
    "prompt": "Acumular velocidade ao longo do tempo dá…",
    "options": [
      "Aceleração",
      "Posição inicial",
      "Deslocamento",
      "Tempo total"
    ],
    "answer": 2,
    "explanation": "Integral da velocidade é a variação da posição."
  }
];

export const BANCO_EXPONENCIAL_LOGARITMO: Questao[] = [
  { id: "explog-1", prompt: "Se f(x) = 2^x, quanto vale f(3)?", options: ["6", "8", "9", "4"], answer: 1, explanation: "2^3 = 8: multiplicar 2 por ele mesmo 3 vezes." },
  { id: "explog-2", prompt: "Se f(x) = 2^x, quanto vale f(4)?", options: ["8", "16", "16", "8"], answer: 1, explanation: "2^4 = 16: multiplicar 2 por ele mesmo 4 vezes." },
  { id: "explog-3", prompt: "Se f(x) = 2^x, quanto vale f(5)?", options: ["10", "32", "25", "16"], answer: 1, explanation: "2^5 = 32: multiplicar 2 por ele mesmo 5 vezes." },
  { id: "explog-4", prompt: "Se f(x) = 2^x, quanto vale f(6)?", options: ["12", "64", "36", "32"], answer: 1, explanation: "2^6 = 64: multiplicar 2 por ele mesmo 6 vezes." },
  { id: "explog-5", prompt: "log₂ 8 vale…", options: ["2", "4", "3", "4"], answer: 2, explanation: "Logaritmo é o expoente: 2^3 = 8, logo log₂ 8 = 3." },
  { id: "explog-6", prompt: "log₂ 16 vale…", options: ["3", "5", "4", "8"], answer: 2, explanation: "Logaritmo é o expoente: 2^4 = 16, logo log₂ 16 = 4." },
  { id: "explog-7", prompt: "log₂ 32 vale…", options: ["4", "6", "5", "16"], answer: 2, explanation: "Logaritmo é o expoente: 2^5 = 32, logo log₂ 32 = 5." },
  { id: "explog-8", prompt: "log₂ 64 vale…", options: ["5", "7", "6", "32"], answer: 2, explanation: "Logaritmo é o expoente: 2^6 = 64, logo log₂ 64 = 6." },
  { id: "explog-9", prompt: "Se f(x) = 3^x, f(0) vale…", options: ["0", "3", "1", "9"], answer: 2, explanation: "Qualquer base (não nula) elevada a 0 vale 1." },
  { id: "explog-10", prompt: "log₁₀ 1000 vale…", options: ["2", "3", "10", "100"], answer: 1, explanation: "10³ = 1000, então o expoente é 3." },
  { id: "explog-11", prompt: "A função f(x) = 2^x é…", options: ["decrescente", "constante", "crescente", "parábola"], answer: 2, explanation: "Base maior que 1: quanto maior x, maior 2^x." },
  { id: "explog-12", prompt: "A função f(x) = (1/2)^x é…", options: ["crescente", "decrescente", "constante", "reta"], answer: 1, explanation: "Base entre 0 e 1: os valores diminuem quando x cresce." },
  { id: "explog-13", prompt: "log₂ 1 vale…", options: ["1", "2", "0", "não existe"], answer: 2, explanation: "2⁰ = 1, então o expoente é 0." },
  { id: "explog-14", prompt: "Se 2^x = 32, então x vale…", options: ["4", "5", "6", "16"], answer: 1, explanation: "32 = 2⁵, logo x = 5." },
  { id: "explog-15", prompt: "Se 3^x = 81, então x vale…", options: ["3", "4", "9", "27"], answer: 1, explanation: "81 = 3⁴, logo x = 4." },
  { id: "explog-16", prompt: "ln e vale… (ln é log na base e)", options: ["0", "e", "1", "10"], answer: 2, explanation: "e¹ = e, então o expoente é 1." },
  { id: "explog-17", prompt: "log (a·b) é igual a…", options: ["log a · log b", "log a + log b", "log a − log b", "log(a+b)"], answer: 1, explanation: "Logaritmo transforma produto em soma." },
  { id: "explog-18", prompt: "log (a/b) é igual a…", options: ["log a / log b", "log a + log b", "log a − log b", "log(a−b)"], answer: 2, explanation: "Logaritmo transforma divisão em subtração." },
  { id: "explog-19", prompt: "log (a²) é igual a…", options: ["2·log a", "(log a)²", "log a + 2", "log 2a"], answer: 0, explanation: "O expoente desce multiplicando: log(a²) = 2·log a." },
  { id: "explog-20", prompt: "O gráfico de f(x) = 2^x nunca toca…", options: ["o eixo y", "o eixo x", "a origem", "a reta y = 1"], answer: 1, explanation: "2^x é sempre positivo: aproxima-se do eixo x, mas nunca chega a zero." },
  { id: "explog-21", prompt: "Uma população dobra a cada ano. Isso é crescimento…", options: ["linear", "quadrático", "exponencial", "constante"], answer: 2, explanation: "Multiplicar pelo mesmo fator a cada período é crescimento exponencial." },
  { id: "explog-22", prompt: "Se f(x) = 5·2^x, f(2) vale…", options: ["10", "20", "40", "25"], answer: 1, explanation: "f(2) = 5·2² = 5·4 = 20." },
  { id: "explog-23", prompt: "log₃ 27 vale…", options: ["2", "3", "9", "4"], answer: 1, explanation: "3³ = 27, expoente 3." },
  { id: "explog-24", prompt: "Se log₂ x = 4, então x vale…", options: ["8", "12", "16", "2"], answer: 2, explanation: "x = 2⁴ = 16." },
  { id: "explog-25", prompt: "A inversa da função exponencial é a função…", options: ["quadrática", "logarítmica", "afim", "seno"], answer: 1, explanation: "Exponencial e logaritmo desfazem um ao outro." },
  { id: "explog-26", prompt: "2^(−1) vale…", options: ["−2", "1/2", "2", "−1/2"], answer: 1, explanation: "Expoente negativo inverte: 2^(−1) = 1/2." },
  { id: "explog-27", prompt: "Se f(x) = 10^x, f(2) vale…", options: ["20", "100", "1000", "12"], answer: 1, explanation: "10² = 100." },
  { id: "explog-28", prompt: "log₁₀ 0,01 vale…", options: ["2", "−2", "0,1", "−1"], answer: 1, explanation: "10^(−2) = 0,01, expoente −2." },
  { id: "explog-29", prompt: "Se f(x) = 2^x, f(1) vale…", options: ["1", "2", "4", "0"], answer: 1, explanation: "2¹ = 2." },
  { id: "explog-30", prompt: "log₅ 25 vale…", options: ["5", "2", "25", "3"], answer: 1, explanation: "5² = 25, expoente 2." },
];

export const BANCO_APLICACOES_DERIVADA: Questao[] = [
  { id: "aplic-1", prompt: "Se f′(x) > 0 num intervalo, f está...", options: ["crescendo", "decrescendo", "constante", "negativa"], answer: 0, explanation: "Derivada positiva = inclinação positiva = função crescendo." },
  { id: "aplic-2", prompt: "Se f′(x) < 0 num intervalo, f está...", options: ["crescendo", "decrescendo", "no máximo", "no mínimo"], answer: 1, explanation: "Derivada negativa = função decrescendo." },
  { id: "aplic-3", prompt: "Ponto crítico é onde...", options: ["f(x) = 0", "f′(x) = 0 ou não existe", "f(x) é máximo", "x = 0"], answer: 1, explanation: "Candidato a máximo/mínimo: derivada zero ou inexistente." },
  { id: "aplic-4", prompt: "Para f(x) = x² − 4x, o ponto crítico é x = ...", options: ["0", "2", "4", "−2"], answer: 1, explanation: "f′ = 2x − 4 = 0 → x = 2." },
  { id: "aplic-5", prompt: "f(x) = x² − 4x tem em x = 2 um...", options: ["máximo", "mínimo", "ponto de inflexão", "zero"], answer: 1, explanation: "Parábola para cima: vértice é mínimo." },
  { id: "aplic-6", prompt: "Para f(x) = −x² + 6x, o máximo ocorre em x = ...", options: ["3", "6", "0", "−3"], answer: 0, explanation: "f′ = −2x + 6 = 0 → x = 3." },
  { id: "aplic-7", prompt: "O valor máximo de f(x) = −x² + 6x é...", options: ["6", "9", "12", "3"], answer: 1, explanation: "f(3) = −9 + 18 = 9." },
  { id: "aplic-8", prompt: "Se f′ muda de + para − num ponto, ali há...", options: ["mínimo local", "máximo local", "inflexão", "descontinuidade"], answer: 1, explanation: "Subia e passou a descer: topo, máximo local." },
  { id: "aplic-9", prompt: "Se f′ muda de − para + num ponto, ali há...", options: ["máximo local", "mínimo local", "inflexão", "zero"], answer: 1, explanation: "Descia e passou a subir: fundo, mínimo local." },
  { id: "aplic-10", prompt: "Para f(x) = x³ − 3x, os pontos críticos são...", options: ["x = 1 e x = −1", "x = 0", "x = 3", "x = 1 só"], answer: 0, explanation: "f′ = 3x² − 3 = 0 → x² = 1 → x = ±1." },
  { id: "aplic-11", prompt: "Em f(x) = x³ − 3x, x = −1 é...", options: ["mínimo local", "máximo local", "inflexão", "zero"], answer: 1, explanation: "f′ muda de + para − em x = −1: máximo local." },
  { id: "aplic-12", prompt: "Em f(x) = x³ − 3x, x = 1 é...", options: ["máximo local", "mínimo local", "inflexão", "zero"], answer: 1, explanation: "f′ muda de − para + em x = 1: mínimo local." },
  { id: "aplic-13", prompt: "A velocidade é máxima quando a aceleração...", options: ["é máxima", "é zero e muda de + para −", "é negativa", "não existe"], answer: 1, explanation: "Velocidade é derivada da posição; seu máximo ocorre com aceleração zero mudando de sinal." },
  { id: "aplic-14", prompt: "Um retângulo de perímetro 20 tem área máxima quando é...", options: ["10×0", "5×5", "8×2", "6×4"], answer: 1, explanation: "A(x)=x(10−x), A′=10−2x=0 → x=5: quadrado." },
  { id: "aplic-15", prompt: "A área máxima do retângulo de perímetro 20 é...", options: ["20", "25", "16", "100"], answer: 1, explanation: "5×5 = 25." },
  { id: "aplic-16", prompt: "Lucro L(x) = −x² + 20x é máximo vendendo...", options: ["20 unidades", "10 unidades", "5 unidades", "0"], answer: 1, explanation: "L′ = −2x + 20 = 0 → x = 10." },
  { id: "aplic-17", prompt: "O lucro máximo de L(x) = −x² + 20x é...", options: ["100", "200", "400", "20"], answer: 0, explanation: "L(10) = −100 + 200 = 100." },
  { id: "aplic-18", prompt: "f(x) = x² + 2x + 1 tem mínimo em x = ...", options: ["1", "−1", "0", "2"], answer: 1, explanation: "f′ = 2x + 2 = 0 → x = −1." },
  { id: "aplic-19", prompt: "O valor mínimo de f(x) = x² + 2x + 1 é...", options: ["1", "0", "−1", "2"], answer: 1, explanation: "f(−1) = 1 − 2 + 1 = 0." },
  { id: "aplic-20", prompt: "Se f′(x) = 2x − 8, f decresce quando...", options: ["x > 4", "x < 4", "x = 4", "nunca"], answer: 1, explanation: "f′ < 0 → 2x < 8 → x < 4." },
  { id: "aplic-21", prompt: "Se f′(x) = 2x − 8, f cresce quando...", options: ["x < 4", "x > 4", "x = 0", "sempre"], answer: 1, explanation: "f′ > 0 → x > 4." },
  { id: "aplic-22", prompt: "No topo de uma montanha-russa, a tangente é...", options: ["vertical", "horizontal", "inclinada para cima", "não existe"], answer: 1, explanation: "No máximo, derivada zero: tangente horizontal." },
  { id: "aplic-23", prompt: "Para achar o menor custo, o roteiro é...", options: ["derivar e igualar a zero", "integrar", "fazer limite", "fatorar"], answer: 0, explanation: "Monte C(x), derive, iguale a zero e interprete." },
  { id: "aplic-24", prompt: "f(x) = 3x² − 12x + 7 tem ponto crítico em...", options: ["x = 2", "x = 4", "x = −2", "x = 12"], answer: 0, explanation: "f′ = 6x − 12 = 0 → x = 2." },
  { id: "aplic-25", prompt: "Esse ponto crítico de f(x) = 3x² − 12x + 7 é...", options: ["máximo", "mínimo", "inflexão", "zero"], answer: 1, explanation: "Coeficiente positivo: parábola para cima, mínimo." },
  { id: "aplic-26", prompt: "Uma bola lançada tem altura h(t) = −5t² + 20t. Altura máxima em t = ...", options: ["1 s", "2 s", "4 s", "20 s"], answer: 1, explanation: "h′ = −10t + 20 = 0 → t = 2." },
  { id: "aplic-27", prompt: "A altura máxima de h(t) = −5t² + 20t é...", options: ["10 m", "20 m", "40 m", "15 m"], answer: 1, explanation: "h(2) = −20 + 40 = 20." },
  { id: "aplic-28", prompt: "Se f′ não muda de sinal num ponto crítico, ele...", options: ["é máximo", "é mínimo", "não é extremo local", "é zero"], answer: 2, explanation: "Sem mudança de sinal, não há topo nem fundo." },
  { id: "aplic-29", prompt: "Otimização é o nome de problemas de...", options: ["limite", "máximo e mínimo", "integral", "continuidade"], answer: 1, explanation: "Maior área, menor custo, maior lucro: otimização." },
  { id: "aplic-30", prompt: "Para f(x) = x⁴, x = 0 é ponto crítico e...", options: ["máximo", "mínimo", "inflexão com tangente horizontal", "descontinuidade"], answer: 1, explanation: "f′ = 4x³ muda de − para +: mínimo." },
];

export const BANCO_TRIGONOMETRIA: Questao[] = [
  { id: "trig-1", prompt: "sen 30° vale...", options: ["1/2", "√3/2", "√2/2", "1"], answer: 0, explanation: "Ângulo notável: sen 30° = 1/2." },
  { id: "trig-2", prompt: "cos 60° vale...", options: ["√3/2", "1/2", "0", "√2/2"], answer: 1, explanation: "cos 60° = sen 30° = 1/2." },
  { id: "trig-3", prompt: "sen 90° vale...", options: ["0", "1/2", "1", "−1"], answer: 2, explanation: "No topo do círculo, a altura é máxima: 1." },
  { id: "trig-4", prompt: "cos 0° vale...", options: ["0", "1", "1/2", "−1"], answer: 1, explanation: "No início do círculo, x = 1." },
  { id: "trig-5", prompt: "tg 45° vale...", options: ["0", "1/2", "1", "√3"], answer: 2, explanation: "Oposto = adjacente em 45°: tangente 1." },
  { id: "trig-6", prompt: "sen²x + cos²x é sempre...", options: ["0", "1", "2", "sen 2x"], answer: 1, explanation: "Identidade fundamental: vale 1 para todo x." },
  { id: "trig-7", prompt: "Se sen x = 0, cos x pode ser...", options: ["0", "1 ou −1", "1/2", "√2/2"], answer: 1, explanation: "cos²x = 1 − 0 = 1." },
  { id: "trig-8", prompt: "O período da função seno é...", options: ["180°", "360°", "90°", "720°"], answer: 1, explanation: "Uma volta completa: 360° (2π rad)." },
  { id: "trig-9", prompt: "180° em radianos é...", options: ["π/2", "π", "2π", "π/6"], answer: 1, explanation: "Meia volta = π radianos." },
  { id: "trig-10", prompt: "90° em radianos é...", options: ["π/2", "π", "π/4", "2π"], answer: 0, explanation: "Um quarto de volta = π/2." },
  { id: "trig-11", prompt: "30° em radianos é...", options: ["π/3", "π/6", "π/4", "π/2"], answer: 1, explanation: "180/6 = 30: π/6." },
  { id: "trig-12", prompt: "sen 45° vale...", options: ["1/2", "√2/2", "√3/2", "1"], answer: 1, explanation: "Ângulo notável: √2/2." },
  { id: "trig-13", prompt: "cos 30° vale...", options: ["1/2", "√3/2", "√2/2", "0"], answer: 1, explanation: "cos 30° = sen 60° = √3/2." },
  { id: "trig-14", prompt: "No círculo trigonométrico, seno é a coordenada...", options: ["x", "y", "do raio", "do ângulo"], answer: 1, explanation: "Seno = altura do ponto = y." },
  { id: "trig-15", prompt: "No círculo trigonométrico, cosseno é a coordenada...", options: ["y", "x", "do raio", "da tangente"], answer: 1, explanation: "Cosseno = coordenada x do ponto." },
  { id: "trig-16", prompt: "sen 180° vale...", options: ["1", "0", "−1", "1/2"], answer: 1, explanation: "Meia volta: altura zero." },
  { id: "trig-17", prompt: "cos 180° vale...", options: ["1", "0", "−1", "1/2"], answer: 2, explanation: "Meia volta: x = −1." },
  { id: "trig-18", prompt: "sen 270° vale...", options: ["1", "0", "−1", "1/2"], answer: 2, explanation: "Ponto mais baixo do círculo: −1." },
  { id: "trig-19", prompt: "A tangente é definida como...", options: ["sen x · cos x", "sen x / cos x", "cos x / sen x", "1/sen x"], answer: 1, explanation: "tg x = sen x ÷ cos x." },
  { id: "trig-20", prompt: "Se cos x = 3/5 no 1º quadrante, sen x = ...", options: ["4/5", "3/5", "5/3", "1/5"], answer: 0, explanation: "sen²x = 1 − 9/25 = 16/25." },
  { id: "trig-21", prompt: "O seno varia entre...", options: ["0 e 1", "−1 e 1", "−∞ e ∞", "0 e 2"], answer: 1, explanation: "A altura no círculo vai de −1 a 1." },
  { id: "trig-22", prompt: "tg 60° vale...", options: ["1", "√3", "√3/3", "1/2"], answer: 1, explanation: "sen 60/cos 60 = (√3/2)/(1/2) = √3." },
  { id: "trig-23", prompt: "tg 30° vale...", options: ["√3", "1", "√3/3", "1/2"], answer: 2, explanation: "(1/2)/(√3/2) = 1/√3 = √3/3." },
  { id: "trig-24", prompt: "Um triângulo com hipotenusa 10 e ângulo 30° tem cateto oposto...", options: ["10", "5", "8,66", "7,07"], answer: 1, explanation: "sen 30 = oposto/10 = 1/2 → oposto = 5." },
  { id: "trig-25", prompt: "A 10 m de um poste, ângulo de 45° até o topo: altura...", options: ["5 m", "10 m", "20 m", "14 m"], answer: 1, explanation: "tg 45 = altura/10 = 1." },
  { id: "trig-26", prompt: "sen(−x) é igual a...", options: ["sen x", "−sen x", "cos x", "1/sen x"], answer: 1, explanation: "Seno é função ímpar." },
  { id: "trig-27", prompt: "cos(−x) é igual a...", options: ["−cos x", "cos x", "sen x", "−sen x"], answer: 1, explanation: "Cosseno é função par." },
  { id: "trig-28", prompt: "O limite lim (x→0) sen x / x vale (x em radianos)...", options: ["0", "1", "∞", "não existe"], answer: 1, explanation: "Limite fundamental da trigonometria." },
  { id: "trig-29", prompt: "60° em radianos é...", options: ["π/6", "π/3", "π/4", "π/2"], answer: 1, explanation: "180/3 = 60: π/3." },
  { id: "trig-30", prompt: "sen 60° vale...", options: ["1/2", "√2/2", "√3/2", "1"], answer: 2, explanation: "Ângulo notável: √3/2." },
];

export const BANCO_APLICACOES_INTEGRAL: Questao[] = [
  { id: "apint-1", prompt: "A área entre y = x e y = x² de 0 a 1 é...", options: ["1/6", "1/2", "1/3", "1"], answer: 0, explanation: "∫₀¹(x−x²)dx = 1/2−1/3 = 1/6." },
  { id: "apint-2", prompt: "Área entre curvas se calcula com...", options: ["∫(f+g)dx", "∫(f−g)dx", "f·g", "f′−g′"], answer: 1, explanation: "De cima menos a de baixo, integradas." },
  { id: "apint-3", prompt: "O volume de revolução em torno do eixo x é...", options: ["π∫f dx", "π∫f(x)²dx", "∫f² dx", "2π∫f dx"], answer: 1, explanation: "Discos de raio f(x): π∫f²dx." },
  { id: "apint-4", prompt: "Girando y = 2 (0 a 3) em torno de x, o volume é...", options: ["6π", "12π", "4π", "9π"], answer: 1, explanation: "Cilindro raio 2 altura 3: π·4·3 = 12π." },
  { id: "apint-5", prompt: "O valor médio de f em [a,b] é...", options: ["∫f dx", "(1/(b−a))∫f dx", "f(b)−f(a)", "(f(a)+f(b))/2"], answer: 1, explanation: "Integral dividida pelo comprimento." },
  { id: "apint-6", prompt: "Valor médio de f(x)=x em [0,2] é...", options: ["1", "2", "1/2", "4"], answer: 0, explanation: "(1/2)·2 = 1." },
  { id: "apint-7", prompt: "As curvas y=x² e y=x se cruzam em...", options: ["x=0 e x=1", "x=1 e x=2", "x=−1 e x=1", "só x=0"], answer: 0, explanation: "x²=x → x(x−1)=0." },
  { id: "apint-8", prompt: "∫₀¹ x dx vale...", options: ["1", "1/2", "2", "1/3"], answer: 1, explanation: "[x²/2]₀¹ = 1/2." },
  { id: "apint-9", prompt: "Área sob y=3 de 0 a 4 é...", options: ["7", "12", "3", "4"], answer: 1, explanation: "Retângulo 3×4 = 12." },
  { id: "apint-10", prompt: "Girando y=x de 0 a 1 em torno de x: volume...", options: ["π/3", "π", "π/2", "1/3"], answer: 0, explanation: "π∫₀¹x²dx = π/3 (cone)." },
  { id: "apint-11", prompt: "Se f ≥ g, a área entre elas é sempre...", options: ["negativa", "≥ 0", "zero", "infinita"], answer: 1, explanation: "Área é positiva por construção." },
  { id: "apint-12", prompt: "Valor médio de constante f(x)=5 é...", options: ["0", "5", "depende do intervalo", "25"], answer: 1, explanation: "Média de constante é ela mesma." },
  { id: "apint-13", prompt: "∫₁² 2x dx vale...", options: ["2", "3", "4", "6"], answer: 1, explanation: "[x²]₁² = 4−1 = 3." },
  { id: "apint-14", prompt: "O método dos discos usa fatias em forma de...", options: ["quadrado", "círculo", "triângulo", "retângulo"], answer: 1, explanation: "Cada fatia gira e vira um disco." },
  { id: "apint-15", prompt: "Área entre y=4 e y=x² de −2 a 2: a de cima é...", options: ["y=x²", "y=4", "depende", "iguais"], answer: 1, explanation: "A reta y=4 está acima da parábola ali." },
  { id: "apint-16", prompt: "∫₀² (4−x²)dx vale...", options: ["16/3", "8", "4", "32/3"], answer: 0, explanation: "[4x−x³/3]₀² = 8−8/3 = 16/3." },
  { id: "apint-17", prompt: "Trabalho de uma força variável é calculado por...", options: ["derivada", "integral", "limite lateral", "média simples"], answer: 1, explanation: "W = ∫F dx." },
  { id: "apint-18", prompt: "Distância a partir da velocidade v(t) é...", options: ["v′(t)", "∫v dt", "v(t)/t", "lim v"], answer: 1, explanation: "Integrar velocidade dá deslocamento." },
  { id: "apint-19", prompt: "Se v(t)=3t, a distância de 0 a 2 é...", options: ["6", "3", "12", "2"], answer: 0, explanation: "∫₀²3t dt = 6." },
  { id: "apint-20", prompt: "O valor médio de sen x em [0,π] é...", options: ["0", "2/π", "1", "π/2"], answer: 1, explanation: "(1/π)·2 = 2/π." },
  { id: "apint-21", prompt: "Girando y=√x de 0 a 4: V = π∫x dx = ...", options: ["4π", "8π", "2π", "16π"], answer: 1, explanation: "π·[x²/2]₀⁴ = 8π." },
  { id: "apint-22", prompt: "Área entre y=x+2 e y=x² (cruzam −1 e 2) é...", options: ["9/2", "3", "6", "5/2"], answer: 0, explanation: "∫₋₁²(x+2−x²)dx = 9/2." },
  { id: "apint-23", prompt: "Integral definida negativa significa...", options: ["área negativa", "função abaixo do eixo", "erro", "volume"], answer: 1, explanation: "Área com sinal: abaixo conta negativo." },
  { id: "apint-24", prompt: "Para área total com cruzamento no meio, deve-se...", options: ["integrar direto", "dividir nos cruzamentos", "derivar", "ignorar"], answer: 1, explanation: "Separar onde cima/baixo trocam." },
  { id: "apint-25", prompt: "∫₀³ x² dx vale...", options: ["9", "27", "3", "6"], answer: 0, explanation: "[x³/3]₀³ = 9." },
  { id: "apint-26", prompt: "Volume girando y=1 de 0 a 5 em torno de x:", options: ["5π", "π", "25π", "10π"], answer: 0, explanation: "Cilindro raio 1 altura 5." },
  { id: "apint-27", prompt: "Valor médio de f(x)=x² em [0,3] é...", options: ["3", "9", "1", "27"], answer: 0, explanation: "(1/3)·9 = 3." },
  { id: "apint-28", prompt: "A integral acumula...", options: ["taxas", "fatias infinitesimais", "derivadas", "limites"], answer: 1, explanation: "Soma de fatias cada vez mais finas." },
  { id: "apint-29", prompt: "Comprimento de arco usa integral de...", options: ["√(1+(f′)²)", "f²", "1/f", "f′"], answer: 0, explanation: "ds = √(1+(f′)²)dx." },
  { id: "apint-30", prompt: "∫₋₁¹ x³ dx vale...", options: ["0", "2", "1/2", "−1"], answer: 0, explanation: "Função ímpar em intervalo simétrico: 0." },
];
