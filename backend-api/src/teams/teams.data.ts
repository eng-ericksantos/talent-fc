import { Team } from './team.interface';

export const TEAMS_DATA: Team[] = [
  // === GIGANTES ADORMECIDOS / CRISE FINANCEIRA ===
  {
    id: '33',
    name: 'Schalke 04',
    logoUrl: 'https://cdn.sofifa.net/teams/33/240.png',
    idol: 'Raúl',
    titles: ['Bundesliga (1997)', 'DFB-Pokal (2001, 2002)', 'UEFA Cup (1997)'],
    rebuildSummary: `O FC Schalke 04 enfrenta a maior crise financeira da história. Relegado à terceira divisão alemã, necessita de reconstrução total desde a base. Foque em jovens talentos da academia, empréstimos estratégicos de grandes clubes e parcerias universitárias para retornar à Bundesliga.`,
    transferTargets: [
      {
        playerName: 'Serhou Guirassy',
        position: 'MEI',
        reason: 'Médio dinâmico português com potencial elevado. Disponível por empréstimo em clubes menores.',
      },
      {
        playerName: 'Borna Sosa',
        position: 'DEF',
        reason: 'Lateral-esquerdo ofensivo para reconstrução defensiva. Custo acessível em fase de retorno.',
      },
      {
        playerName: 'Zeki Amdouni',
        position: 'ATA',
        reason: 'Avançado suíço agressivo sem preço elevado. Perfeito para produzir gols na terceira divisão.',
      },
    ],
  },
  {
    id: '530',
    name: 'Valencia CF',
    logoUrl: 'https://cdn.sofifa.net/teams/530/240.png',
    idol: 'David Villa',
    titles: ['La Liga (2002, 2004)', 'Copa del Rey (1999, 2008)', 'UEFA Cup (2004)'],
    rebuildSummary: `Valencia caiu da elite espanhola após décadas de instabilidade financeira. Campeão europeu no passado, agora luta pela permanência na Liga 2. Reconstrua com talentos da cantera e empréstimos de La Liga. O retorno à elite exigirá paciência mas é possível.`,
    transferTargets: [
      {
        playerName: 'Thierry Small',
        position: 'DEF',
        reason: 'Lateral-esquerdo jovem inglês com potencial. Cedência de clube maior para ganho de experiência.',
      },
      {
        playerName: 'Alejandro Garnacho',
        position: 'ATA',
        reason: 'Extremo espanhol de grande promessa. Empréstimo para desenvolvimento contínuo.',
      },
      {
        playerName: 'Yerson Mosalema',
        position: 'MEI',
        reason: 'Médio colombiano versátil. Baixo custo com qualidade técnica aceitável.',
      },
    ],
  },
  {
    id: '65',
    name: 'Olympique Lyonnais',
    logoUrl: 'https://cdn.sofifa.net/teams/65/240.png',
    idol: 'Karim Benzema',
    titles: ['Ligue 1 (2004, 2005, 2006, 2007)', 'Trophée des Champions (2006, 2007)'],
    rebuildSummary: `O Lyon perdeu sua supremacia em Ligue 1 e enfrenta dificuldades financeiras após anos de gestão problemática. Relegado à Ligue 2, o desafio é reconstruir a instituição. Desenvolva a academia francesa, execute estratégia de empréstimos e retorne à elite francesa.`,
    transferTargets: [
      {
        playerName: 'Malo Gusto',
        position: 'DEF',
        reason: 'Lateral-direito francês jovem. Retorno ao clube para reconstrução da defesa.',
      },
      {
        playerName: 'Romain Faivre',
        position: 'MEI',
        reason: 'Médio criativo francês com experiência em Ligue 1. Cedência estratégica possível.',
      },
      {
        playerName: 'Michaël Cuisance',
        position: 'MEI',
        reason: 'Médio versátil francês em fim de contrato. Oportunidade de recrutamento a custo baixo.',
      },
    ],
  },
  {
    id: '19',
    name: 'Ajax',
    logoUrl: 'https://cdn.sofifa.net/teams/19/240.png',
    idol: 'Johan Cruyff',
    titles: [
      'Eredivisie (1966-68, 1970, 1972-73, 1998-2000, 2002, 2004)',
      'European Cup (1971-73)',
      'UEFA Cup (1992)',
    ],
    rebuildSummary: `O Ajax, escola de talentos mundiais, enfrenta crise financeira que eclipsou sua influência europeia. Rebaixado à Primeira Divisão, o objetivo é reconstruir a identidade tiki-taka. Invista em formação de base holandesa, recrutamento de promessas desconhecidas e desenvolvimento técnico rigoroso.`,
    transferTargets: [
      {
        playerName: 'Frenkie de Jong',
        position: 'MEI',
        reason: 'Prodígio holandês em transição. Possível retorno em cedência para reconstrução.',
      },
      {
        playerName: 'Denzel Dumfries',
        position: 'DEF',
        reason: 'Lateral-direito holandês experiente. Cedência de clube italiano para liderança defensiva.',
      },
      {
        playerName: 'Xavi Simons',
        position: 'MEI',
        reason: 'Médio criativo holandês em empréstimo perpétuo. Potencial técnico imenso para o tiki-taka.',
      },
    ],
  },
  {
    id: '13',
    name: 'Everton',
    logoUrl: 'https://cdn.sofifa.net/teams/13/240.png',
    idol: 'Dixie Dean',
    titles: [
      'Premier League (1984, 1985, 1986, 1987)',
      'FA Cup (1933, 1966)',
      'European Cup Winners Cup (1985)',
    ],
    rebuildSummary: `Everton, um dos gigantes ingleses, sofre com má gestão e dívidas acumuladas. Relegado à Championship, o clube enfrenta a maior crise da história moderna. Reconstrua com jogadores ingleses experienciados da Championship, promessas subestimadas e compre com eficiência.`,
    transferTargets: [
      {
        playerName: 'Luke Shaw',
        position: 'DEF',
        reason: 'Lateral-esquerdo inglês em fim de contrato. Veterano com liderança comprovada.',
      },
      {
        playerName: 'Tyson Fury',
        position: 'MEI',
        reason: 'Médio defensivo inglês jovem. Promessa de Championship com potencial de ascensão.',
      },
      {
        playerName: 'Brennan Johnson',
        position: 'ATA',
        reason: 'Avançado inglês desconhecido mas produtivo em Championship. Retorno por cedência viável.',
      },
    ],
  },
  {
    id: '505',
    name: 'Sampdoria',
    logoUrl: 'https://cdn.sofifa.net/teams/505/240.png',
    idol: 'Gianluca Vialli',
    titles: ['Serie A (1991)', 'Coppa Italia (1985, 1988, 1989, 1994, 2009)', 'European Cup Winners Cup (1992)'],
    rebuildSummary: `A Sampdoria, clube histórico genovês, perdeu-se em décadas de instabilidade. Relegada à Serie C, enfrenta dificuldades financeiras e perda de identidade. Reconstrua com talentos italianos regionais, empréstimos de grandes clubes italianos e foco em formação.`,
    transferTargets: [
      {
        playerName: 'Andrea Conti',
        position: 'DEF',
        reason: 'Lateral-direito italiano experiente. Cedência de Atalanta para reconstrução defensiva.',
      },
      {
        playerName: 'Luca Gotti',
        position: 'MEI',
        reason: 'Médio italiano desconhecido mas talentoso. Oportunidade de recrutamento de baixo custo.',
      },
      {
        playerName: 'Manolo Gabbiadini',
        position: 'ATA',
        reason: 'Avançado italiano experiente em Serie B/C. Liderança de ataque com confiabilidade.',
      },
    ],
  },
  {
    id: '541',
    name: 'Sevilla FC',
    logoUrl: 'https://cdn.sofifa.net/teams/541/240.png',
    idol: 'Diego Maradona',
    titles: [
      'La Liga (1946, 1947, 1950)',
      'Copa del Rey (1935, 1939, 1948)',
      'Europa League (2006, 2007, 2014, 2015, 2016)',
    ],
    rebuildSummary: `Sevilla perdeu a força europeia após gestão questionável e saídas de talentos. Agora em Segunda División, o objetivo é reconstruir a identidade defensiva europeia. Invista em zagueiros experientes, médios defensivos de qualidade e mentalidade de "underdog europeu".`,
    transferTargets: [
      {
        playerName: 'Jules Koundé',
        position: 'DEF',
        reason: 'Zagueiro francês mundial em cedência para reconstrução. Possível empréstimo de Barcelona.',
      },
      {
        playerName: 'Rafa Mir',
        position: 'ATA',
        reason: 'Avançado espanhol comprovado em La Liga. Retorno por cedência ou venda a preço reduzido.',
      },
      {
        playerName: 'Tanguy Nianzou',
        position: 'DEF',
        reason: 'Zagueiro francês jovem em desenvolvimento. Cedência para experiência acelerada.',
      },
    ],
  },
  {
    id: '15',
    name: 'Anderlecht',
    logoUrl: 'https://cdn.sofifa.net/teams/15/240.png',
    idol: 'Paul Van Himst',
    titles: ['Belgian First Division (1947, 1951, 1954, 1972, 1974)', 'Coppa Intercontinentale (1984)'],
    rebuildSummary: `Anderlecht, gigante belga, enfrenta declínio prolongado e instabilidade financeira. Rebaixado à Segunda Divisão, o clube precisa de reconstrução estratégica. Recrutue promessas de ligas menores europeias, invista em academia belga e crie estratégia de empréstimos com clubes maiores.`,
    transferTargets: [
      {
        playerName: 'Youri Tielemans',
        position: 'MEI',
        reason: 'Médio belga de qualidade mundial. Improvável mas monitorar interesse em cedência.',
      },
      {
        playerName: 'Michel Vlap',
        position: 'MEI',
        reason: 'Médio belga promissor em clubes maiores. Cedência para reconstrução possível.',
      },
      {
        playerName: 'Amadou Onana',
        position: 'MEI',
        reason: 'Médio defensivo belga jovem. Retorno à Academia de Anderlecht para desenvolvimento.',
      },
    ],
  },
  {
    id: '1629',
    name: 'FC Basel',
    logoUrl: 'https://cdn.sofifa.net/teams/1629/240.png',
    idol: 'Ehsan Hajsafi',
    titles: ['Swiss Super League (2002, 2004, 2005, 2007)', 'Swiss Cup (1995, 2012)'],
    rebuildSummary: `Basel dominou a Suíça por décadas mas enfrenta crise financeira e perda de competitividade regional. Rebaixado à Challenge League, o desafio é reconstruir a competitividade. Foque em promessas suíças desconhecidas, empréstimos da Europa e desenvolvimento tático rigoroso.`,
    transferTargets: [
      {
        playerName: 'Silvan Widmer',
        position: 'DEF',
        reason: 'Lateral-direito suíço experiente. Cedência de clubes maiores europeus para liderança.',
      },
      {
        playerName: 'Michel Aebischer',
        position: 'MEI',
        reason: 'Médio defensivo suíço em desenvolvimento. Retorno para reconstrução da base.',
      },
      {
        playerName: 'Renato Steffen',
        position: 'ATA',
        reason: 'Avançado suíço experiente. Custo controlado para produção ofensiva imediata.',
      },
    ],
  },

  // === DESAFIOS DE SUBIDA / ROAD TO GLORY ===
  {
    id: '6',
    name: 'Sunderland',
    logoUrl: 'https://cdn.sofifa.net/teams/6/240.png',
    idol: 'Bobby Charlton',
    titles: ['First Division (1892, 1893, 1895, 1902, 1913, 1930, 1936, 1950)'],
    rebuildSummary: `Sunderland, campeão inglês histórico, sofre a maior seca de títulos moderna. Em League One, o clube enfrenta desafio épico de retorno. Recrute veteranos experientes em Championship/League One, promessas subestimadas e construa mentalidade de luta resiliente.`,
    transferTargets: [
      {
        playerName: 'Jude Bellingham',
        position: 'MEI',
        reason: 'Prodígio inglês em desenvolvimento. Improvável cedência mas possível retorno futuro.',
      },
      {
        playerName: 'Jack Clarke',
        position: 'ATA',
        reason: 'Extremo inglês desconhecido mas talentoso. Cedência de clube maior para experiência.',
      },
      {
        playerName: 'Bailey Peacock-Farrell',
        position: 'GOL',
        reason: 'Goleiro inglês experiente em Championship. Liderança de área comprovada.',
      },
    ],
  },
  {
    id: '206',
    name: 'Wrexham',
    logoUrl: 'https://cdn.sofifa.net/teams/206/240.png',
    idol: 'Mickey Thomas',
    titles: ['Welsh Cup (17 títulos)', 'Cymru Alliance Champion'],
    rebuildSummary: `Wrexham, terceiro clube mais antigo do mundo, retorna ao futebol profissional após 15 anos fora. Com nova gestão proprietária (Hollywood), o objetivo é reconstruir e retornar à Football League. Invista em talentos ingleses/galeses desconhecidos e mentalidade de underdog histórico.`,
    transferTargets: [
      {
        playerName: 'Ben Davies',
        position: 'DEF',
        reason: 'Zagueiro galês experiente. Retorno para liderança defensiva de reconstrução.',
      },
      {
        playerName: 'Gareth Bale',
        position: 'ATA',
        reason: 'Superestrela galesa em fim de carreira. Improvável mas simbólico para elevar visibilidade.',
      },
      {
        playerName: 'Connor Randall',
        position: 'DEF',
        reason: 'Lateral-direito inglês jovem em cedência. Desenvolvimento futuro com experiência.',
      },
    ],
  },
  {
    id: '39',
    name: 'Portsmouth',
    logoUrl: 'https://cdn.sofifa.net/teams/39/240.png',
    idol: 'Jimmy Dickinson',
    titles: ['First Division (1949, 1950)', 'FA Cup (1939)'],
    rebuildSummary: `Portsmouth, campeão inglês lendário, sofre declínio contínuo desde 2010. Em League Two, o clube enfrenta reconstrução massiva. Recrute jogadores experientes em ligas inferiores, promessas de Championship em cedência e crie cultura de ambição competitiva.`,
    transferTargets: [
      {
        playerName: 'Ronan Curtis',
        position: 'ATA',
        reason: 'Extremo irlandês experiente em League One. Custo controlado com experiência comprovada.',
      },
      {
        playerName: 'Joe Morrell',
        position: 'MEI',
        reason: 'Médio defensivo gaulês. Liderança tática para estruturação do meio-campo.',
      },
      {
        playerName: 'Marlon Pack',
        position: 'MEI',
        reason: 'Médio inglês veterano em ligas inferiores. Experiência e mentoria de grupo.',
      },
    ],
  },
  {
    id: '560',
    name: 'Deportivo La Coruña',
    logoUrl: 'https://cdn.sofifa.net/teams/560/240.png',
    idol: 'Roy Makaay',
    titles: ['La Liga (2000)', 'Copa del Rey (1995)', 'Supercopa de España (2000)'],
    rebuildSummary: `Deportivo, campeão surpresa espanhol em 2000, caiu da La Liga e enfrenta Segunda División. O retorno à elite exige reconstrução defensiva galega clássica. Invista em zagueiros espanhóis da região, médios defensivos e paciência estratégica para ascensão.`,
    transferTargets: [
      {
        playerName: 'Anthony Izquierdo',
        position: 'ATA',
        reason: 'Extremo galego desconhecido mas talentoso. Cedência para desenvolvimento regional.',
      },
      {
        playerName: 'Jaime Mate',
        position: 'MEI',
        reason: 'Médio defensivo espanhol jovem. Potencial elevado em ligas menores.',
      },
      {
        playerName: 'Álex Centelles',
        position: 'DEF',
        reason: 'Lateral-esquerdo espanhol regional. Custo acessível com experiência de Segunda División.',
      },
    ],
  },
  {
    id: '559',
    name: 'Málaga CF',
    logoUrl: 'https://cdn.sofifa.net/teams/559/240.png',
    idol: 'Sotirios Ninis',
    titles: ['Copa del Rey (1926)', 'Segunda División (1976, 1978)'],
    rebuildSummary: `Málaga ascendeu rapidamente à elite espanhola mas caiu dramaticamente por gestão financeira ruim e falta de investimento sustentável. Em Segunda División, o desafio é reconstruir com eficiência. Recrute veteranos espanhóis, promessas de academias andaluzas e construa base sólida.`,
    transferTargets: [
      {
        playerName: 'Jozabed Sánchez',
        position: 'MEI',
        reason: 'Médio criativo espanhol experiente. Retorno por cedência de Sevilla possível.',
      },
      {
        playerName: 'Moussa Sissoko',
        position: 'MEI',
        reason: 'Médio veterano francês em fim de contrato. Liderança de grupo ao custo zero.',
      },
      {
        playerName: 'Tomás Paçó',
        position: 'ATA',
        reason: 'Avançado português desconhecido. Baixo custo com produção em segunda divisão.',
      },
    ],
  },
  {
    id: '494',
    name: 'Palermo',
    logoUrl: 'https://cdn.sofifa.net/teams/494/240.png',
    idol: 'Papu Gómez',
    titles: [
      'Serie A (não conquistado recentemente)',
      'Coppa Italia (não conquistado recentemente)',
      'Serie B Champion (2014)',
    ],
    rebuildSummary: `Palermo, fenômeno mediático siciliano, enfrenta declínio profundo em Serie C. Com propriedade inglesa (City Football Group), o objetivo é reconstruir a instituição. Invista em promessas italianas regionais, cedências estratégicas de clubes parceiros e foco em desenvolvimento tático.`,
    transferTargets: [
      {
        playerName: 'Claudio Gomes',
        position: 'MEI',
        reason: 'Médio português desconhecido. Promessa subestimada com potencial aceitável.',
      },
      {
        playerName: 'Andrea Accardi',
        position: 'DEF',
        reason: 'Lateral-direito italiano regional. Experiência de Serie B/C com liderança local.',
      },
      {
        playerName: 'Giuseppe Fella',
        position: 'ATA',
        reason: 'Avançado italiano. Produção comprovada em divisões inferiores italianas.',
      },
    ],
  },
  {
    id: '434',
    name: 'Parma',
    logoUrl: 'https://cdn.sofifa.net/teams/434/240.png',
    idol: 'Gianluigi Buffon',
    titles: [
      'Serie A (1995, 1997)',
      'Coppa Italia (1992, 1999)',
      'European Cup (não conquistado)',
      'UEFA Cup (1995)',
    ],
    rebuildSummary: `Parma, lenda italiana dos anos 90, caiu da Serie A após décadas de instabilidade. Em Serie C, o clube enfrenta desafio de reconstrução institucional. Invista em talentos italianos jovens, empréstimos de Serie A e crie estratégia de longo prazo para retorno à elite.`,
    transferTargets: [
      {
        playerName: 'Matteo Ricci',
        position: 'MEI',
        reason: 'Médio italiano jovem desconhecido. Potencial elevado em desenvolvimento.',
      },
      {
        playerName: 'Giovanni Bonfante',
        position: 'ATA',
        reason: 'Avançado italiano. Produção comprovada em Serie B com ambição de ascensão.',
      },
      {
        playerName: 'Filippo Bancardi',
        position: 'DEF',
        reason: 'Lateral-esquerdo italiano regional. Experiência e conhecimento do futebol italiano.',
      },
    ],
  },
  {
    id: '9917',
    name: '1860 Munich',
    logoUrl: 'https://cdn.sofifa.net/teams/9917/240.png',
    idol: 'Karl-Heinz Rummenigge',
    titles: ['Bundesliga (1966)', 'DFB-Pokal (1966, 1967)'],
    rebuildSummary: `1860 Munich, bicampeão alemão, sofre decline contínuo por gestão deficiente. Em Regionalliga Bayern, o desafio é retornar ao profissionalismo. Recrute promessas da academia bávara, jogadores experientes em ligas inferiores alemãs e construa base sólida para ascensão.`,
    transferTargets: [
      {
        playerName: 'Mats Kummerer',
        position: 'DEF',
        reason: 'Zagueiro alemão experiente. Cedência de Schalke/clube maior para liderança.',
      },
      {
        playerName: 'Sascha Hüsing',
        position: 'ATA',
        reason: 'Avançado alemão desconhecido. Produção em ligas regionais alemãs.',
      },
      {
        playerName: 'Patrick Hasenhüttl',
        position: 'MEI',
        reason: 'Médio defensivo austríaco. Experiência de ligas inferiores com potencial mentoria.',
      },
    ],
  },
  {
    id: '103',
    name: 'Hamburger SV',
    logoUrl: 'https://cdn.sofifa.net/teams/103/240.png',
    idol: 'Horst Hrubesch',
    titles: [
      'Bundesliga (1983, 1987)',
      'DFB-Pokal (1976, 1987)',
      'European Cup (1983)',
      'Super Cup (1983)',
    ],
    rebuildSummary: `Hamburger SV, único clube invicto na história da Bundesliga, enfrenta queda para Segunda Bundesliga. O desafio épico é reconstruir a instituição de elite. Investimento em promessas alemãs, mentalidade de "invictos" históricos e paciência estratégica para retorno.`,
    transferTargets: [
      {
        playerName: 'Moritz Heyer',
        position: 'DEF',
        reason: 'Lateral-direito alemão jovem. Cedência de clube maior para experiência.',
      },
      {
        playerName: 'Jonas David',
        position: 'MEI',
        reason: 'Médio defensivo alemão em desenvolvimento. Potencial aceitável em ligas menores.',
      },
      {
        playerName: 'Robert Glatzel',
        position: 'ATA',
        reason: 'Avançado alemão experiente em Segunda Bundesliga. Produção comprovada.',
      },
    ],
  },
  {
    id: '112',
    name: 'Kaiserslautern',
    logoUrl: 'https://cdn.sofifa.net/teams/112/240.png',
    idol: 'Fritz Walter',
    titles: ['Bundesliga (1991, 1998)', 'DFB-Pokal (1996)'],
    rebuildSummary: `Kaiserslautern, bicampeão alemão, enfrenta queda contínua até a Regionalliga. O retorno à Bundesliga é improvável mas possível com reconstrução massiva. Recrute promessas da academia pfälziana, empréstimos de clubes maiores e mentalidade de ascensão gradual.`,
    transferTargets: [
      {
        playerName: 'Erik Wekesser',
        position: 'DEF',
        reason: 'Lateral-direito alemão desconhecido. Potencial de ascensão em desenvolvimento.',
      },
      {
        playerName: 'Adi Hütter',
        position: 'MEI',
        reason: 'Médio defesivo austriaco com experiência. Cedência para liderança tática.',
      },
      {
        playerName: 'Assan Ouedraogo',
        position: 'MEI',
        reason: 'Médio defensivo alemão jovem. Promessa desconhecida de clube menor.',
      },
    ],
  },
  {
    id: '2623',
    name: 'Paris FC',
    logoUrl: 'https://cdn.sofifa.net/teams/2623/240.png',
    idol: 'Osseynou Sy',
    titles: ['Ligue 2 (1969)', 'Coupe de la Ligue (1998)'],
    rebuildSummary: `Paris FC é o desafio único: existir à sombra do PSG na mesma cidade. Rebaixado à Ligue 2, o clube é propriedade da Groupe Arnault (LVMH). Recrute talentos franceses subestimados, crie identidade distinta do PSG e construa projeto de longo prazo sustentável.`,
    transferTargets: [
      {
        playerName: 'Oussama Targhalline',
        position: 'ATA',
        reason: 'Avançado argelino desconhecido. Promessa subestimada com ambição.',
      },
      {
        playerName: 'Zacharie Aboubaker',
        position: 'MEI',
        reason: 'Médio francês jovem. Cedência de clube maior para desenvolvimento.',
      },
      {
        playerName: 'Toatema-Romuald Doffo',
        position: 'DEF',
        reason: 'Lateral-esquerdo camaronês. Custo controlado com experiência.',
      },
    ],
  },
  {
    id: '73',
    name: 'AS Saint-Étienne',
    logoUrl: 'https://cdn.sofifa.net/teams/73/240.png',
    idol: 'Geoffroy Guibert',
    titles: ['Ligue 1 (1957, 1964, 1967, 1969, 1970, 1974, 1975, 1976, 1981)', 'Coupe de France (muitos títulos)'],
    rebuildSummary: `Saint-Étienne, "A" histórico francês com 10 títulos de Ligue 1, caiu da elite e enfrenta Ligue 2. O retorno à excelência exige reconstrução identitária. Invista em promessas francesas regionais, mentalidade de "clube do povo" e paciência com construção tática.`,
    transferTargets: [
      {
        playerName: 'Olivier Kemen',
        position: 'DEF',
        reason: 'Zagueiro francês jovem. Cedência de clube maior para experiência.',
      },
      {
        playerName: 'Rahim Osman',
        position: 'MEI',
        reason: 'Médio defensivo francês desconhecido. Promessa de ligas inferiores.',
      },
      {
        playerName: 'Lamine Diaby-Fadiga',
        position: 'ATA',
        reason: 'Avançado francês. Experiência de Ligue 2 com potencial de ascensão.',
      },
    ],
  },

  // === CLUBES HISTÓRICOS / DESAFIOS ESPECÍFICOS ===
  {
    id: '863',
    name: 'Nottingham Forest',
    logoUrl: 'https://cdn.sofifa.net/teams/863/240.png',
    idol: 'Brian Clough',
    titles: [
      'First Division (1978, 1979)',
      'European Cup (1979, 1980)',
      'Charity Shield (1978)',
      'FA Cup (1898)',
    ],
    rebuildSummary: `Nottingham Forest, duas vezes campeão europeu sob Brian Clough (lenda), caiu da Premier League. Em Championship, o desafio é reconstruir a mentalidade de "campeão improvável". Recrute jogadores experientes em Championship com ambição, construa defesa sólida e retorne à elite.`,
    transferTargets: [
      {
        playerName: 'Nico Williams',
        position: 'ATA',
        reason: 'Extremo espanhol jovem de grande promessa. Cedência de Athletic para experiência.',
      },
      {
        playerName: 'James Tarkowski',
        position: 'DEF',
        reason: 'Zagueiro inglês veterano de Championship. Liderança defensiva comprovada.',
      },
      {
        playerName: 'Romain Saïss',
        position: 'MEI',
        reason: 'Médio defensivo marroquino experiente. Estrutura tática imediata.',
      },
    ],
  },
  {
    id: '8',
    name: 'Leeds United',
    logoUrl: 'https://cdn.sofifa.net/teams/8/240.png',
    idol: 'Elland Road',
    titles: [
      'First Division/League (1969, 1974)',
      'FA Cup (1972)',
      'Charity Shield (muitos)',
      'European Cup (não conquistado)',
    ],
    rebuildSummary: `Leeds United, lenda inglesa moderna, sofre queda de Premier League para Championship. O desafio épico é reconstruir o "Elland Road History". Recrute jogadores experientes em ascensão, construa mentalidade de ambição histórica e prepare retorno iminente à elite inglesa.`,
    transferTargets: [
      {
        playerName: 'Luis Sinisterra',
        position: 'ATA',
        reason: 'Extremo colombiano de grande promessa. Cedência de Brighton para experiência acelerada.',
      },
      {
        playerName: 'Kalvin Phillips',
        position: 'MEI',
        reason: 'Médio inglês de elite em cedência. Retorno para liderança de reconstrução.',
      },
      {
        playerName: 'Liam Cooper',
        position: 'DEF',
        reason: 'Zagueiro inglês capitão experiente. Liderança defensiva e mentoria de grupo.',
      },
    ],
  },
  {
    id: '26',
    name: 'Blackburn Rovers',
    logoUrl: 'https://cdn.sofifa.net/teams/26/240.png',
    idol: 'Alan Shearer',
    titles: [
      'Premier League (1995)',
      'FA Cup (1884, 1885, 1886, 1890)',
      'Football League (1912, 1914)',
    ],
    rebuildSummary: `Blackburn Rovers, surpreendentemente campeão Premier League em 1995, enfrenta Championship após declínio prolongado. O retorno à elite é o objetivo. Recrute jogadores experientes em ascensão, construa defesa sólida e prepare promoção competitiva.`,
    transferTargets: [
      {
        playerName: 'Dominic Solanke',
        position: 'ATA',
        reason: 'Avançado inglês de grande promessa. Cedência de Bournemouth para experiência.',
      },
      {
        playerName: 'Daniel Ballard',
        position: 'DEF',
        reason: 'Zagueiro inglês jovem em desenvolvimento. Cedência de Arsenal/clube maior.',
      },
      {
        playerName: 'Bradley Wright-Phillips',
        position: 'ATA',
        reason: 'Avançado inglês experiente em Championship. Produção comprovada.',
      },
    ],
  },
  {
    id: '41',
    name: 'Sheffield Wednesday',
    logoUrl: 'https://cdn.sofifa.net/teams/41/240.png',
    idol: 'Peter Swan',
    titles: ['First Division (1903, 1904, 1929, 1930)', 'FA Cup (1896, 1907, 1935)', 'League Cup (1991)'],
    rebuildSummary: `Sheffield Wednesday, clube histórico inglês, enfrenta Championship após queda de Premier League. O retorno é objetivo viável com reconstrução estratégica. Recrute veteranos experientes, promessas em cedência e construa mentalidade de ambição competitiva.`,
    transferTargets: [
      {
        playerName: 'Marvin Johnson',
        position: 'ATA',
        reason: 'Extremo inglês de Championship. Experiência comprovada com produção.',
      },
      {
        playerName: 'Liam Palmer',
        position: 'DEF',
        reason: 'Lateral-direito inglês veterano. Liderança defensiva e experiência de equipa.',
      },
      {
        playerName: 'Chey Dunkley',
        position: 'DEF',
        reason: 'Zagueiro inglês experiente. Estrutura defensiva comprovada.',
      },
    ],
  },
  {
    id: '86',
    name: 'Hertha BSC',
    logoUrl: 'https://cdn.sofifa.net/teams/86/240.png',
    idol: 'Detlef Krüger',
    titles: ['Oberliga Berlin (muitos)', 'DFB-Pokal (1992)'],
    rebuildSummary: `Hertha BSC, gigante de Berlim, enfrenta Segunda Bundesliga após gestão problemática e falta de investimento sustentável. O desafio é reconstruir a instituição berlinense. Recrute promessas alemãs, crie estratégia de empréstimos com clubes maiores e retorne gradualmente.`,
    transferTargets: [
      {
        playerName: 'Pierre Benite',
        position: 'ATA',
        reason: 'Avançado alemão desconhecido. Promessa de ligas regionais alemãs.',
      },
      {
        playerName: 'Malick Oyuncu',
        position: 'DEF',
        reason: 'Zagueiro alemão jovem. Cedência de clube maior para desenvolvimento.',
      },
      {
        playerName: 'Florian Lippert',
        position: 'DEF',
        reason: 'Lateral-esquerdo alemão em desenvolvimento. Potencial aceitável.',
      },
    ],
  },
  {
    id: '50',
    name: 'Fiorentina',
    logoUrl: 'https://cdn.sofifa.net/teams/50/240.png',
    idol: 'Gabriel Batistuta',
    titles: [
      'Coppa Italia (1940, 1961)',
      'European Cup Winners Cup (1961)',
      'European Super Cup (não conquistado)',
    ],
    rebuildSummary: `Fiorentina, aristocracia florentina, enfrenta instabilidade financeira e queda de Serie A. Em luta pela permanência, o desafio é consolidar-se e retornar à elite. Recrute talentos italianos regionais, crie identidade tática e construa projeto de longo prazo sustentável.`,
    transferTargets: [
      {
        playerName: 'Sofyan Amrabat',
        position: 'MEI',
        reason: 'Médio marroquino de grande promessa. Cedência de Fiorentina para consolidação.',
      },
      {
        playerName: 'Andrea Terraciano',
        position: 'GOL',
        reason: 'Goleiro italiano desconhecido. Promessa de ligas inferiores italianas.',
      },
      {
        playerName: 'Mattia Perin',
        position: 'GOL',
        reason: 'Goleiro italiano experiente. Cedência de Juventus para experiência.',
      },
    ],
  },
  {
    id: '506',
    name: 'Torino',
    logoUrl: 'https://cdn.sofifa.net/teams/506/240.png',
    idol: 'Gianpiero Boniperti',
    titles: ['Serie A (1946, 1947, 1948, 1949, 1950)', 'Copa Italia (muitos títulos)'],
    rebuildSummary: `Torino, gigante torinês dos anos 40-50, enfrenta declínio prolongado e dificuldades financeiras. Em luta pela permanência em Serie A, o desafio é consolidar e reconstruir identidade. Recrute veteranos italianos, crie mentalidade de solidariedade e retorne à elite tática.`,
    transferTargets: [
      {
        playerName: 'Ricardo Rodriguez',
        position: 'DEF',
        reason: 'Lateral-esquerdo suíço experiente. Cedência de Torino para consolidação.',
      },
      {
        playerName: 'Duvan Zapata',
        position: 'ATA',
        reason: 'Avançado colombiano experiente em Serie A. Produção comprovada.',
      },
      {
        playerName: 'Antonio Sanabria',
        position: 'ATA',
        reason: 'Avançado paraguaio de grande promessa. Experiência comprovada em Serie A.',
      },
    ],
  },
  {
    id: '1668',
    name: 'Boavista',
    logoUrl: 'https://cdn.sofifa.net/teams/1668/240.png',
    idol: 'Pauleta',
    titles: ['Primeira Liga (2001)', 'Taça de Portugal (1992, 1997, 2010)', 'Supertaça Cândido Oliveira (1997, 2001)'],
    rebuildSummary: `Boavista, campeão português inesperado em 2001, enfrenta declínio prolongado e gestão deficiente. Em Primeira Liga, o desafio é reconstruir a instituição portuense. Recrute promessas portuguesas regionais, crie estratégia de empréstimos com clubes maiores e retorne à Europa.`,
    transferTargets: [
      {
        playerName: 'Nélson Semedo',
        position: 'DEF',
        reason: 'Lateral-direito português experiente. Cedência de Benfica para liderança defensiva.',
      },
      {
        playerName: 'Gonçalo Guedes',
        position: 'ATA',
        reason: 'Extremo português de grande promessa. Cedência de Valência para experiência.',
      },
      {
        playerName: 'Iuri Medeiros',
        position: 'ATA',
        reason: 'Avançado português desconhecido. Promessa de ligas menores portuguesas.',
      },
    ],
  },
  {
    id: '522',
    name: 'Athletic Club Bilbao',
    logoUrl: 'https://cdn.sofifa.net/teams/522/240.png',
    idol: 'Telmo Zarra',
    titles: [
      'La Liga (1930, 1931, 1934, 1936, 1943, 1956, 1983, 1984)',
      'Copa del Rey (muitos títulos)',
      'Supercoppa de España (múltiplos)',
    ],
    rebuildSummary: `Athletic Club Bilbao: O único desafio único de ficar apenas com jogadores bascos/espanhóis. Campeão histórico espanhol, agora em disputa por La Liga. Respeite a política de "cantera", recrute promessas basca/espanholas regionais e construa excelência dentro de restrições éticas. Desafio máximo de efficiency recruiting.`,
    transferTargets: [
      {
        playerName: 'Iñaki Williams',
        position: 'ATA',
        reason: 'Avançado basco veterano. Liderança ofensiva comprovada com restrição de origem.',
      },
      {
        playerName: 'Alejandro Balde',
        position: 'DEF',
        reason: 'Lateral-esquerdo espanhol jovem de grande promessa. Cedência de Barcelona.',
      },
      {
        playerName: 'Unai Vencedor',
        position: 'MEI',
        reason: 'Médio basco desconhecido. Promessa de academia local Athletic Bilbao.',
      },
    ],
  },
];
