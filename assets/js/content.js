/*
  Conteúdo do presente de Natal da Dayse.
  Edite só este arquivo para personalizar textos, ícones e posições.
  Regra: nada de inventar memórias — tudo veio do histórico do casal.
*/
(function (global) {
  'use strict';

  var NATAL_CONTENT = {
    nome: 'Dayse',
    autor: 'Guilhermo',
    aberturaTitulo: 'Feliz Natal',
    aberturaFrase:
      'Preparei uma pequena surpresa de Natal para você, Dayse.',
    aberturaBotao: 'Abrir minha surpresa',

    cartaTitulo: 'Uma carta para a advogada',
    carta: {
      saudacao: 'Minha querida advogada,',
      paragrafos: [
        'Era pra ser só uma mudança de endereço de WhatsApp, em 18 de outubro. O tribunal oficializou, e uma conversa simples virou a história mais bonita do meu ano.',
        'Desde então foram as madrugadas de conversa, os “KKKK” que não acabavam, as partidas de jogo e até a fome que bate de madrugada. Eu admiro o seu empenho.',
        'O seu dia perfeito está registrado nos autos: uma manhã preguiçosa, sem pressa, filme na TV, muito cafuné e comidinhas gostosas. É esse dia que eu quero te dar, com calma e sem pressa nenhuma.',
        'Entre todos os vereditos que eu já dei, o mais absoluto é este: você é a flor mais rara do jardim, a pessoa que ilumina as minhas madrugadas. Feliz Natal, meu amor.'
      ],
      despedida: 'Com amor, sempre,',
      assinatura: 'Guilhermo'
    },

    presentesTitulo: 'Doze presentes, doze pedacinhos de nós',
    presentesNota: 'Toque em cada caixa para abrir. Todos guardam um pedaço do nosso ano.',
    presentes: [
      {
        id: 'chocolate',
        icon: 'ic-choco',
        titulo: 'Chocolate preto',
        ref: 'Confirmado nos autos · 19/12',
        texto:
          'Para a advogada mais doce do mundo — e que tem o melhor gosto para chocolates. Veredito: o doce favorito dela é o chocolate preto, sem recurso que mude isso.'
      },
      {
        id: 'escudo',
        icon: 'ic-shield',
        titulo: 'Escudo anti-barata',
        ref: 'Ação nº 001 · 19/10',
        texto:
          'Protocolo de proteção militar ativado. A partir de hoje, a advogada nunca mais precisa enfrentar um monstro voador sozinha — o Juiz entra na frente e ainda dá um abraço no fim.'
      },
      {
        id: 'cachorro-quente',
        icon: 'ic-hotdog',
        titulo: 'O cachorro-quente',
        ref: 'Ação nº 002 · 31/10',
        texto:
          'Cuidado ao mexer aqui: não vá queimar o lanche conversando comigo outra vez. A única vítima foi o pobre do cachorro-quente — a defesa estava oficialmente comprometida.'
      },
      {
        id: 'martelo',
        icon: 'ic-gavel',
        titulo: 'Martelo do Juiz',
        ref: 'Veredito do dia',
        texto:
          'A ré Dayse é declarada formalmente culpada por roubar o coração do Juiz. Pena: mil abraços, beijos bem demorados e cafuné sem prazo de validade.'
      },
      {
        id: 'primeira-prova',
        icon: 'ic-mic',
        titulo: 'A primeira prova',
        ref: '18/10 · 23h13',
        texto:
          'Um áudio sem texto, reprodução única — o desafio para testar a arrogância de teclado. Foi a primeira vez que eu ouvi a sua voz, e eu guardei esse momento.'
      },
      {
        id: 'sobrancelha',
        icon: 'ic-mirror',
        titulo: 'Veredito da sobrancelha',
        ref: '07 e 10/11',
        texto:
          'Foto enviada para avaliação, sobrancelha fininha, veredito dado na hora: aprovada com louvor. A ré é culpada por ser linda; pena de um beijo de consolo.'
      },
      {
        id: 'figurinhas',
        icon: 'ic-star',
        titulo: 'Figurinhas exclusivas',
        ref: '24/12',
        texto:
          'Uso autorizado exclusivamente para a advogada. E a regra continua valendo: mas só comigo! Se usar, que seja para rir comigo do outro lado da tela.'
      },
      {
        id: 'flor',
        icon: 'ic-flower',
        titulo: 'A mão e a flor',
        ref: '12/11',
        texto:
          '“Fico com as duas: a flor e a dona dela.” Aquela foto da sua mão segurando a flor virou um dos meus gestos favoritos do ano.'
      },
      {
        id: 'jogos',
        icon: 'ic-game',
        titulo: 'Noites de jogo',
        ref: 'Roblox · Minecraft',
        texto:
          'Partidas de madrugada e você fofinha até jogando Minecraft. Jogar com você virou um dos meus horários favoritos do dia.'
      },
      {
        id: 'musica',
        icon: 'ic-music',
        titulo: 'Trilha escondida',
        ref: '05/11',
        texto:
          'Música no ouvido até escondido na aula. Se até a sala vira episódio com trilha sonora sua, imagina o resto do nosso ano.'
      },
      {
        id: 'dia-perfeito',
        icon: 'ic-moon',
        titulo: 'O dia perfeito',
        ref: '14/11 · reafirmado em 23/12',
        texto:
          'Filme na TV, cafuné, comidinha gostosa e preguiça na cama. Está idealizado, repetido e registrado: é o dia que eu quero te dar, sem pressa.'
      },
      {
        id: 'madrugada',
        icon: 'ic-bell',
        titulo: 'Ordem da madrugada',
        ref: '22/10 · 05/12',
        texto:
          'Bateu aquela fome de madrugada? Besteirinha ou um suco, por ordem do Juiz. Cuidar de você — da sua fome ao seu sono — também é processo meu.'
      }
    ],

    arvoreTitulo: 'Uma árvore só nossa',
    arvoreNota: 'Cada enfeite guarda uma palavrinha. Toque nos apagados e veja a árvore acender.',
    /* x / y em % sobre a ilustração da árvore */
    enfeites: [
      { id: 'e-coracao', icon: 'ic-heart', x: 50, y: 20, titulo: 'Meu amor', texto: 'A palavra que virou oficial em 05/11, quando o sono tirou o filtro: desde então é “amor” e “meu bem”, todos os dias.' },
      { id: 'e-estrela', icon: 'ic-star', x: 34, y: 30, titulo: 'Flor mais rara', texto: 'Entre tantos elogios, este ficou: a flor mais rara do jardim. E quem segura essa flor na mão sou eu.' },
      { id: 'e-lua', icon: 'ic-moon', x: 66, y: 33, titulo: 'Madrugadas nossas', texto: 'As melhores conversas aconteceram quando o sono devia estar chamando — e a gente ignorou, rindo.' },
      { id: 'e-livro', icon: 'ic-book', x: 28, y: 45, titulo: 'Advogada exemplar', texto: 'Escola em tempo integral, simulados e provas — e uma defesa impecável do seu futuro. Eu admiro esse empenho.' },
      { id: 'e-musica', icon: 'ic-music', x: 52, y: 47, titulo: 'Sua trilha', texto: 'Música em todo momento do dia, inclusive escondido na aula. O mundo com você tem trilha sonora.' },
      { id: 'e-flor', icon: 'ic-flower', x: 70, y: 50, titulo: 'A dona da flor', texto: '12/11: a mão, a flor e o veredito — fico com as duas.' },
      { id: 'e-jogo', icon: 'ic-game', x: 36, y: 60, titulo: 'Parceira de madrugada', texto: 'Roblox, Minecraft e risadas até tarde. Jogar com você é programa, não passatempo.' },
      { id: 'e-choco', icon: 'ic-choco', x: 60, y: 63, titulo: 'Doce favorito', texto: 'Chocolate preto, confirmado por você em 19/12. Gosto impecável, como tudo que a advogada escolhe.' },
      { id: 'e-hotdog', icon: 'ic-hotdog', x: 26, y: 73, titulo: 'Cuidado com o fogo', texto: 'Em 31/10 a salsicha queimou conversando comigo. Este enfeite é o lembrete fofinho de olhar a panela.' },
      { id: 'e-escudo', icon: 'ic-shield', x: 48, y: 75, titulo: 'Proteção permanente', texto: 'Escudo anti-barata voadora, sempre ativo. Monstro voador nenhum enfrenta a minha advogada sozinha.' },
      { id: 'e-espelho', icon: 'ic-mirror', x: 72, y: 74, titulo: 'Sempre linda', texto: 'Sobrancelha feita, cabelo lavado e secado à noite: veredito permanente de beleza, sem apelação.' },
      { id: 'e-pata', icon: 'ic-paw', x: 50, y: 88, titulo: 'Família pet', texto: 'Um carinho especial da mãe do cachorro e de toda a família — porque quem ama, ama junto.' }
    ],

    finalTitulo: 'Feliz Natal, meu amor!',
    finalTexto:
      'Dayse, este site é só uma pequena amostra digitada de tudo o que eu sinto por você. Que o nosso Natal seja de paz, amor, comida gostosa e muito carinho. O Tribunal do Amor encerra a sessão declarando o nosso amor por tempo indeterminado.',
    finalAssinatura: 'Guilhermo',
    finalBotaoCartao: 'Baixar meu cartão',
    finalBotaoReviver: 'Reviver a noite'
  };

  global.NATAL_CONTENT = NATAL_CONTENT;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = NATAL_CONTENT;
  }
})(typeof window !== 'undefined' ? window : globalThis);
