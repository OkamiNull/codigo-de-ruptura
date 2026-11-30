export const dadosComplementares = {
  sociedade: {
    codigo: 'SEC // 01',
    titulo: 'O PRECONCEITO NA SOCIEDADE',
    introducao:
      'Misoginia, homofobia, racismo e transfobia não são desvios isolados: são sistemas históricos de exclusão que moldam quem tem acesso à voz, à segurança e ao poder.',
    pilares: [
      {
        id: 'misoginia',
        etiqueta: '01 / GÊNERO',
        titulo: 'Misoginia',
        significado: 'Aversão, desprezo ou subordinação estrutural dirigida às mulheres.',
        manifestacoes:
          'Desqualificação intelectual, disparidade salarial, assédio moral e sexual, sobrecarga desigual de cuidados e barreiras para cargos de decisão.',
        consequencias:
          'Afastamento precoce de carreiras científicas, menor autonomia econômica e apagamento histórico da autoria feminina.',
      },
      {
        id: 'homofobia',
        etiqueta: '02 / ORIENTAÇÃO SEXUAL',
        titulo: 'Homofobia',
        significado: 'Preconceito, discriminação e violência contra pessoas homossexuais.',
        manifestacoes:
          'Criminalização histórica em legislações nacionais, assédio verbal, humilhação pública, exclusão em ambientes profissionais e estigmatização social.',
        consequencias:
          'Adoecimento mental, ocultação forçada da identidade no trabalho, perda de oportunidades e violência física ou institucional.',
      },
      {
        id: 'racismo',
        etiqueta: '03 / RAÇA E COR',
        titulo: 'Racismo',
        significado: 'Hierarquização e discriminação baseadas em raça, cor ou origem étnica.',
        manifestacoes:
          'Segregação histórica, viés em processos seletivos, estereotipação, sub-remuneração e falta de representatividade em espaços de prestígio.',
        consequencias:
          'Desigualdade intergeracional no acesso à educação e à renda, menor retenção profissional e reprodução de vieses em instituições e sistemas.',
      },
      {
        id: 'transfobia',
        etiqueta: '04 / IDENTIDADE DE GÊNERO',
        titulo: 'Transfobia',
        significado: 'Preconceito, hostilidade e exclusão direcionados a pessoas transgênero e travestis.',
        manifestacoes:
          'Demissão ou recusa de contratação após transição, desrespeito ao nome social e pronomes, insegurança física e apagamento de trajetórias.',
        consequencias:
          'Exclusão severa do mercado formal, evasão escolar forçada, precariedade econômica e perda de talentos para a ciência e a inovação.',
      },
    ],
  },

  tecnologia: {
    codigo: 'SEC // 02',
    titulo: 'O PRECONCEITO NO UNIVERSO TECNOLÓGICO',
    introducao:
      'A tecnologia frequentemente se apresenta como neutra e meritocrática, mas reproduz — e por vezes amplifica — as desigualdades sociais em cada camada do ecossistema.',
    frentes: [
      {
        area: 'Mercado de trabalho e empresas de tecnologia',
        detalhe:
          'Processos seletivos baseados em redes fechadas e avaliações enviesadas limitam a entrada e a promoção de grupos sub-representados. Segundo o relatório Black Tech (Kapor Center, 2022), pessoas negras representam 13% da força de trabalho nos EUA, mas ocupam apenas 3,7% das funções técnicas e 4,0% dos cargos executivos nas maiores empresas de tecnologia.',
        urlFonte: 'https://www.kaporcenter.org/wp-content/uploads/2022/03/KC22001_black-tech-report.final_.pdf',
        nomeFonte: 'Kapor Center (2022)',
      },
      {
        area: 'Desenvolvimento de software e comunidades open source',
        detalhe:
          'Estudo publicado na PeerJ Computer Science (Terrell et al., 2017) analisou milhões de pull requests no GitHub e constatou que contribuições de mulheres tinham taxa de aceitação maior que a de homens quando seu gênero não era identificável — mas menor quando eram identificadas como mulheres por mantenedores externos.',
        urlFonte: 'https://news.ncsu.edu/2017/05/gender-bias-in-programming-2017/',
        nomeFonte: 'NC State / PeerJ (2017)',
      },
      {
        area: 'Cultura organizacional e retenção',
        detalhe:
          'O Tech Leavers Study (Kapor Center, 2017) apontou que tratamento injusto foi o principal motivo citado para deixar empresas de tecnologia (37% da amostra), estimando custo superior a US$ 16 bilhões por ano em rotatividade. Profissionais LGBT relataram os maiores índices de bullying (20%) e humilhação pública (24%).',
        urlFonte: 'https://www.kaporcenter.org/wp-content/uploads/2017/08/TechLeavers2017.pdf',
        nomeFonte: 'Kapor Center Tech Leavers (2017)',
      },
      {
        area: 'Educação tecnológica, pesquisa científica e comunidades',
        detalhe:
          'No Brasil, levantamentos da iniciativa PretaLab (Olabi) mostram que a maioria das mulheres negras mapeadas teve o primeiro contato com tecnologia por meios informais — internet e grupos de apoio — diante das barreiras persistentes no ensino formal e na baixa representatividade em universidades e laboratórios.',
        urlFonte: 'https://www.pretalab.com/report-2018',
        nomeFonte: 'PretaLab / Olabi',
      },
    ],
  },

  impactos: {
    codigo: 'SEC // 03',
    titulo: 'IMPACTOS E CONSEQUÊNCIAS',
    introducao:
      'Quando o preconceito define quem pode programar, pesquisar ou liderar, o prejuízo não é apenas individual: a própria qualidade e justiça do desenvolvimento tecnológico ficam comprometidas.',
    metricas: [
      {
        valor: 'US$ 16B+',
        descricao: 'Custo anual estimado de rotatividade por tratamento injusto no setor tech dos EUA',
        urlFonte: 'https://www.kaporcenter.org/wp-content/uploads/2017/08/TechLeavers2017.pdf',
        nomeFonte: 'Kapor Center (2017)',
      },
      {
        valor: '3,7%',
        descricao: 'Participação de profissionais negros em cargos técnicos nas grandes techs dos EUA',
        urlFonte: 'https://www.kaporcenter.org/wp-content/uploads/2022/03/KC22001_black-tech-report.final_.pdf',
        nomeFonte: 'Kapor Center (2022)',
      },
      {
        valor: '24%',
        descricao: 'Profissionais LGBT que relataram humilhação pública no Tech Leavers Study',
        urlFonte: 'https://www.kaporcenter.org/wp-content/uploads/2017/08/TechLeavers2017.pdf',
        nomeFonte: 'Kapor Center (2017)',
      },
      {
        valor: '1,3%',
        descricao: 'Fatia de capital de risco (VC) recebida por fundadores negros entre 2020 e 2021 nos EUA',
        urlFonte: 'https://www.kaporcenter.org/wp-content/uploads/2022/03/KC22001_black-tech-report.final_.pdf',
        nomeFonte: 'Kapor Center (2022)',
      },
    ],
    dimensoes: [
      {
        titulo: 'Oportunidades profissionais e progressão',
        texto:
          'Barreiras na contratação, níveis salariais iniciais menores e preterição em promoções reduzem drasticamente a presença de mulheres, pessoas negras e pessoas LGBTQIA+ em cargos sênior e conselhos.',
      },
      {
        titulo: 'Acesso à educação e formação técnica',
        texto:
          'Estereótipos precoces, ambientes acadêmicos pouco acolhedores e desigualdade socioeconômica empurram talentos para fora de cursos de computação e engenharia antes mesmo da graduação.',
      },
      {
        titulo: 'Reconhecimento científico e memória histórica',
        texto:
          'O apagamento de pioneiras e pioneiros distorce a percepção de quem pertence à tecnologia, reforçando o ciclo de falta de referências para novas gerações.',
      },
      {
        titulo: 'Qualidade do desenvolvimento tecnológico',
        texto:
          'Equipes homogêneas falham em antecipar riscos e vieses em produtos digitais, algoritmos e plataformas, gerando tecnologias que reproduzem exclusões em escala global.',
      },
    ],
  },

  outrasHistorias: {
    codigo: 'SEC // 04',
    titulo: 'CONHEÇA OUTRAS HISTÓRIAS',
    introducao:
      'A história da computação foi construída por muito mais vozes do que os livros tradicionais costumam registrar. Conheça outras trajetórias documentadas que enfrentaram barreiras sociais e transformaram a tecnologia.',
    pioneiros: [
      {
        nome: 'Dorothy Vaughan',
        periodo: '1910 — 2008',
        eixo: 'Racismo & Misoginia',
        contribuicao:
          'Matemática e programadora que se tornou em 1949 a primeira supervisora negra da NACA (precursora da NASA). Diante da chegada dos computadores eletrônicos, aprendeu FORTRAN por conta própria e capacitou sua equipe.',
        barreira:
          'Atuou na unidade segregada West Area Computing em instalações com banheiros e refeitórios separados por raça; mesmo após a dessegregação, enfrentou limites institucionais para novas promoções gerenciais.',
        urlFonte: 'https://www.nasa.gov/people/dorothy-vaughan/',
        nomeFonte: 'NASA',
      },
      {
        nome: 'Gladys West',
        periodo: '1930 — 2026',
        eixo: 'Racismo & Misoginia',
        contribuicao:
          'Matemática afro-americana contratada pela Marinha dos EUA em 1956. Sua modelagem matemática da forma da Terra (geoide) e o processamento de dados de satélites formaram a base essencial para o sistema GPS.',
        barreira:
          'Iniciou a carreira em uma base naval na Virgínia durante a era da segregação racial, sendo uma das pouquíssimas pessoas negras na equipe científica; seu papel histórico só recebeu reconhecimento amplo décadas após a aposentadoria.',
        urlFonte: 'https://www.britannica.com/biography/Gladys-West',
        nomeFonte: 'Encyclopædia Britannica',
      },
      {
        nome: 'Jerry Lawson',
        periodo: '1940 — 2011',
        eixo: 'Racismo',
        contribuicao:
          'Engenheiro eletrônico que liderou o desenvolvimento do console Fairchild Channel F (1976), primeiro videogame doméstico comercial com cartuchos ROM intercambiáveis, além de fundar a Video-Soft.',
        barreira:
          'Um dos primeiros engenheiros negros no Vale do Silício e o único homem negro nas reuniões do influente Homebrew Computer Club, enfrentou o isolamento racial e o baixo reconhecimento histórico por décadas até ser homenageado pela IGDA em 2011.',
        urlFonte:
          'https://www.thehenryford.org/collections/explore/articles/jerry-lawson-and-the-fairchild-channel-f-video-entertainment-system',
        nomeFonte: 'The Henry Ford',
      },
      {
        nome: 'Sophie Wilson',
        periodo: '1957 — presente',
        eixo: 'Transfobia & Visibilidade Trans',
        contribuicao:
          'Cientista da computação britânica que co-projetou na Acorn Computers o conjunto de instruções da arquitetura ARM — tecnologia presente hoje na imensa maioria dos smartphones e dispositivos móveis do planeta.',
        barreira:
          'Realizou sua transição de gênero nos anos 1990 em uma indústria de semicondutores amplamente conservadora, tornando-se referência histórica de visibilidade trans e excelência em arquitetura de computadores.',
        urlFonte:
          'https://blog.sciencemuseum.org.uk/celebrating-sophie-wilson-and-40-years-of-the-arm-microprocessor/',
        nomeFonte: 'Science Museum UK',
      },
    ],
  },
};
