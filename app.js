/* INEO — bilingual, buildless scientific portal prototype.
 * The UI distinguishes curated records from automated OpenAlex researcher output.
 */

// Limit every publication view to the renewed project's documented start date.
const renewedIneoStartDate = '2025-05-01';

const translations = {
  pt: {
    skip: 'Pular para o conteúdo', navLabel: 'Navegação principal', mobileNavLabel: 'Navegação móvel', openMenu: 'Abrir menu', closeMenu: 'Fechar menu',
    brandHome: 'INEO, início', officialLogoAlt: 'INEO, Instituto Nacional de Eletrônica Orgânica e Sustentável',
    observatoryFeatureTitle: 'Observatório Científico', observatoryFeatureLead: 'Acompanhe a evolução das publicações dos pesquisadores da rede. Explore dados do OpenAlex por ano, polo, instituição e tema, compare indicadores de acesso aberto e exporte o recorte em CSV.',
    thesesTitle: "Teses e dissertações",
    thesesPageTitle: "Teses e dissertações | INEO",
    thesesPageDescription: "Consulte teses e dissertações com vínculo documentado a pesquisadores do INEO.",
    thesesNavigation: "Navegação de Publicações",
    thesesFeature: "Consulte os trabalhos de mestrado e doutorado defendidos desde 1º de maio de 2025 com vínculo a pesquisadores da rede.",
    thesesOpen: "Ver teses e dissertações",
    thesesLead: "Teses de doutorado e dissertações de mestrado defendidas desde 1º de maio de 2025, com autoria, orientação ou coorientação de pesquisadores do INEO.",
    thesesCoverage: "Seleção de registros verificados em fontes institucionais.",
    thesesExport: "Exportar CSV",
    thesesSearch: "Buscar trabalhos",
    thesesPlaceholder: "Buscar título, autor ou pesquisador...",
    thesesFilterLevel: "Filtrar por nível",
    thesesAllLevels: "Todos os níveis",
    thesesDoctorate: "Doutorado",
    thesesMasters: "Mestrado",
    thesesLoading: "Carregando registros…",
    globalFeature: 'Explore no mapa as coautorias internacionais dos pesquisadores da rede e as publicações que sustentam cada conexão.', openGlobal: 'Explorar o INEO Global', globalPageTitle: 'INEO Global | Publicações', globalPageDescription: 'Coautorias internacionais dos pesquisadores da rede INEO no OpenAlex.',
    openObservatory: 'Explorar o Observatório Científico', observatoryPageTitle: 'Observatório Científico | INEO', observatoryPageDescription: 'Explore a produção dos pesquisadores da rede INEO.',
    faqTravelTitle: "Onde consultar as regras de diárias e os modelos de recibo da FAPESP?",
    faqTravelRules: "Regras para diárias nacionais e internacionais",
    faqTravelRates: "Tabela de diárias nacionais e internacionais",
    faqTravelReceipts: "Modelos de recibo da FAPESP",
    faqRequirementsTitle: "Exigências para os orçamentos",
    faqReqItem: "Item",
    faqReqRequirement: "Exigência",
    faqReqCount: "Número de orçamentos",
    faqReqCountValue: "Três para valores superiores a R$ 16.210,00, ou carta de exclusividade",
    faqReqProcess: "Processo FAPESP",
    faqReqProcessValue: "Obrigatoriamente identificado",
    faqReqFreight: "Frete",
    faqReqFreightValue: "Incorporado ao valor do produto, sem aparecer separadamente",
    faqReqPayment: "Pagamento",
    faqReqPaymentValue: "Faturado",
    faqReqAdvance: "Pagamento antecipado",
    faqReqForbidden: "Não permitido",
    faqReqImmediate: "Pagamento à vista",
    faqReqAddress: "Endereço de entrega",
    faqReqAddressValue: "Informado no e-mail de solicitação",
    faqReqApproval: "Autorização prévia da FAFQ",
    faqReqApprovalValue: "Obrigatória, independentemente do valor",
    faqPageTitle: 'Perguntas frequentes',
    faqFundingTitle: 'Quais números de processo devo citar nos agradecimentos?',
    faqFundingLead: 'Inclua os números abaixo conforme o apoio recebido para o trabalho.',
    faqLogoTitle: 'Onde posso baixar o logo do INEO em alta resolução?',
    faqLogoLead: 'Baixe o arquivo original no formato de sua preferência.',
    navFaq: 'FAQ',
    navNews: "Notícias",
    newsPageTitle: "Notícias da rede | INEO",
    newsPageDescription: "Notícias e atividades dos pesquisadores do INEO desde 1º de maio de 2025.",
    newsHeading: "Notícias da rede",
    newsLead: "Premiações, extensão, eventos e reportagens sobre pesquisadores do INEO.",
    newsFrom: "A partir de",
    newsTo: "Até",
    newsScope: "Seleção manual de notícias com fonte identificada, desde 1º de maio de 2025. A cobertura ainda é parcial.",
    newsFilters: "Filtrar notícias",
    newsResearcher: "Nome do pesquisador",
    newsPlaceholder: "Ex.: Ana Flávia Nogueira",
    newsHub: "Polo",
    newsYear: "Ano",
    newsCategory: "Tipo de atividade",
    newsReset: "Limpar filtros",
    newsExport: "Exportar CSV",
    faqPageDescription: 'Processos de financiamento e arquivos oficiais do logo do INEO.',
    navHome: 'Início', navInstitute: 'O Instituto', navResearch: 'Pesquisa', navNetwork: 'A Rede', navPublications: 'Publicações', navActivities: 'Atividades', navExplore: 'Explorar a ciência', navHistory: 'História', navGallery: 'Galeria', navAnnual: 'Workshop INEO 2027', navVirtualLab: 'Laboratório Virtual',
    heroEyebrow: 'CIÊNCIA BRASILEIRA EM REDE', heroTitle: 'O futuro da eletrônica <em>começa nas moléculas.</em>',
    heroLead: 'Uma rede brasileira que conecta materiais avançados, dispositivos e inteligência artificial para investigar soluções em energia, saúde, agricultura e sustentabilidade.',
    heroCtaExplore: 'Conheça as pesquisas', heroCtaInstitute: 'Explore a rede', heroTag1: 'Pesquisa colaborativa', heroTag2: 'Ciência e formação',
    sciencePanelLabel: 'Exploração interativa da eletrônica orgânica', labLabel: 'EXPLORE O INVISÍVEL', pauseMotion: 'Pausar animação', resumeMotion: 'Retomar animação',
    scienceTabsLabel: 'Etapas da explicação', stageStructureTab: 'Estrutura', stageChargeTab: 'Cargas', stageDeviceTab: 'Dispositivos',
    labCaptionKicker: 'DO MICROSCÓPICO AO COTIDIANO', labDisclaimer: 'Ilustração conceitual, não representa dados experimentais.', schemaLabel: 'VISUALIZAÇÃO ESQUEMÁTICA',
    interactiveStamp: 'INEO / INTERATIVO', deviceContact: 'CONTATO', deviceOrganic: 'CAMADA ORGÂNICA', deviceActive: 'CAMADA ATIVA',
    visualTitle: 'Representação esquemática de materiais orgânicos conjugados', visualDesc: 'Estruturas de anéis conectados, cargas móveis e camadas de um dispositivo em três etapas exploráveis.',
    stageStructureTitle: 'Uma estrutura, novas propriedades',
    stageStructureDesc: 'Em materiais orgânicos conjugados, a organização das ligações e dos orbitais eletrônicos influencia como as cargas e a luz interagem com o material.',
    stageChargeTitle: 'Cargas em movimento',
    stageChargeDesc: 'O transporte de cargas depende da estrutura eletrônica, da organização molecular, das interfaces e de mecanismos como salto entre estados localizados.',
    stageDeviceTitle: 'Da molécula ao dispositivo',
    stageDeviceDesc: 'Camadas funcionais, eletrodos e interfaces permitem explorar essas propriedades em OLEDs, células solares orgânicas e transistores. Cada arquitetura tem sua própria física.',
    instituteKicker: 'O INSTITUTO', instituteTitle: 'Conhecimento que conecta <em>pessoas e possibilidades.</em>',
    instituteLead: 'Com sede prevista no IFSC/USP e sete polos regionais, o novo INEO dá continuidade à rede brasileira de eletrônica orgânica. A proposta integra pesquisa, formação e colaboração para investigar tecnologias com menor impacto ambiental ao longo de seu ciclo de vida.',
    visitHistory: 'Conheça a história do INEO', officialIdentity: 'Identidade visual do novo INEO',
    quickResearch: 'Linhas de pesquisa', quickResearchDesc: 'Da escala molecular à aplicação tecnológica',
    quickNetwork: 'Pesquisadores e polos', quickNetworkDesc: 'Uma rede de competências complementares',
    quickGovernance: 'História do INEO', quickGovernanceDesc: 'Da eletrônica orgânica à rede nacional',
    researchKicker: 'NOSSAS FRENTES DE PESQUISA', researchTitle: 'Da matéria fundamental <em>ao mundo real.</em>',
    researchLead: 'O novo projeto organiza suas aplicações em quatro eixos estratégicos. Todos combinam ciência fundamental, desenvolvimento de materiais e avaliação de seu impacto.',
    homeFocusTitle: 'Quatro frentes. <em>Uma ciência em rede.</em>', homeFocusLead: 'Energia, saúde, agricultura e eletrônica sustentável: quatro caminhos para investigar como materiais orgânicos se transformam em tecnologia.',
    homeFocus1Desc: 'Luz, cargas elétricas e novas formas de armazenar energia.', homeFocus2Desc: 'Interfaces sensíveis para monitorar sinais biológicos.',
    homeFocus3Desc: 'Sensores para entender as condições do solo, da água e do ambiente.', homeFocus4Desc: 'Materiais e dispositivos avaliados ao longo de todo o ciclo de vida.',
    homeFocusAction: 'Conheça esta pesquisa', homeFocusAll: 'Explorar as quatro frentes', homeFocusNote: 'Animações científicas conceituais. Explore as perguntas e os métodos por trás de cada frente.',
    homeFocusGridLabel: 'Quatro frentes de pesquisa, deslize horizontalmente no celular',
    research1Category: 'ENERGIA RENOVÁVEL', research1Title: 'Conversão e armazenamento', research1Desc: 'Como transformar luz em eletricidade e armazená-la em dispositivos mais leves? A rede investiga células solares orgânicas (OPV), baterias flexíveis e supercapacitores, relacionando materiais, interfaces e arquitetura ao funcionamento.',
    research2Category: 'SAÚDE', research2Title: 'Biossensores e diagnóstico', research2Desc: 'Como identificar um sinal biológico com um dispositivo portátil? O projeto explora superfícies sensíveis, transdução elétrica e eletrônica vestível para detecção e acompanhamento de marcadores de interesse humano e animal.',
    research3Category: 'AGRICULTURA', research3Title: 'Sensoriamento ambiental', research3Desc: 'Que informações podemos obter diretamente do solo e da água? A proposta investiga sensores de parâmetros ambientais e interfaces com o meio real para apoiar decisões em agricultura de precisão e gestão dos recursos naturais.',
    research4Category: 'ELETRÔNICA SUSTENTÁVEL', research4Title: 'Dispositivos e ciclo de vida', research4Desc: 'Ser orgânico não significa, por si só, ser sustentável. O projeto avalia materiais renováveis, rotas de síntese menos impactantes, dispositivos impressos e flexíveis e alternativas de reuso, biodegradação ou reciclagem.',
    tagBatteries: 'Baterias', tagStorage: 'Armazenamento', tagBiosensors: 'Biossensores', tagWearables: 'Vestíveis',
    tagSensors: 'Sensores', tagMonitoring: 'Monitoramento', tagCircular: 'Circularidade', tagInterfaces: 'Interfaces', tagSoilWater: 'Solo e água',
    researchExplore: 'O que estamos investigando?', researchQuestion: 'QUESTÃO CENTRAL', researchApproach: 'CAMINHOS DE PESQUISA',
    research1Figure: 'Esquema conceitual de conversão fotovoltaica e armazenamento de energia', research1Visual: 'Luz → separação de cargas → armazenamento',
    research1Question: 'Como a estrutura molecular, a morfologia dos filmes e as interfaces influenciam a conversão da luz e o transporte de cargas?',
    research1Approach: 'Síntese e caracterização de materiais ativos, estudo de dispositivos fotovoltaicos e investigação de componentes para armazenamento eletroquímico flexível.',
    research2Figure: 'Esquema de reconhecimento molecular em biossensor e resposta elétrica', research2Visual: 'Reconhecimento molecular → sinal mensurável',
    research2Question: 'Como tornar a interação entre um marcador biológico e uma superfície sensora detectável, seletiva e reprodutível?',
    research2Approach: 'Filmes finos e interfaces biofuncionais, leitura de sinais e integração de sensores a plataformas portáteis ou vestíveis.',
    research3Figure: 'Esquema de sensor no solo com umidade e monitoramento de sinal', research3Visual: 'Ambiente → sensor → dado para análise',
    research3Question: 'Como materiais orgânicos funcionam como interfaces sensíveis a variações físico-químicas no ambiente?',
    research3Approach: 'Caracterização da resposta de sensores, estudo da estabilidade em condições de uso e análise de sinais para monitorar solo, água e ambiente.',
    research4Figure: 'Esquema das etapas de material, fabricação, uso e avaliação de fim de vida', research4Visual: 'Material → fabricação → uso → fim de vida',
    research4Question: 'Como reduzir impactos na obtenção dos materiais, na fabricação e no descarte sem perder de vista o desempenho?',
    research4Approach: 'Eletrônica impressa, OLEDs e transistores orgânicos (OFETs), novas rotas de processamento e análise de alternativas para o fim de vida dos dispositivos.',
    researchFigureNote: 'Animações conceituais e simplificadas: não representam medições, protótipos específicos nem desempenho já obtido pela rede.',
    researchCrosscutting: 'Esses quatro eixos são conectados por síntese e caracterização de materiais, modelagem teórica, inteligência artificial e engenharia de dispositivos.',
    researchSource: 'Conteúdo adaptado da proposta contemplada do novo INEO (Chamada INCT 2024). Metas de pesquisa não representam resultados já alcançados.',
    researchLabKicker: 'INVESTIGUE VOCÊ MESMO', researchLabTitle: 'Laboratório Virtual INEO', researchLabDesc: 'Acenda um OLED, transforme luz em sinal elétrico, explore um biossensor e investigue a conjugação molecular. Quatro experimentos interativos com desafios para estudantes, professores e curiosos.', researchLabCta: 'Abrir o laboratório virtual',
    discoveryKicker: 'CIÊNCIA PARA EXPLORAR', discoveryTitle: 'E se você pudesse <em>enxergar a eletrônica?</em>',
    discoveryLead: 'Uma trilha de descoberta sobre como moléculas, propriedades eletrônicas e arquitetura de dispositivos se relacionam.',
    discover1Title: 'A molécula', discover1Desc: 'Por que a estrutura importa?',
    discover2Title: 'A carga', discover2Desc: 'Como a corrente pode circular?',
    discover3Title: 'O dispositivo', discover3Desc: 'Como uma ideia vira tecnologia?',
    discoverAction: 'Explorar conceito',
    discoveryCaveat: 'Um material orgânico não é automaticamente sustentável. O INEO investiga síntese mais verde, reuso, biodegradabilidade e impactos ao longo do ciclo de vida dos dispositivos.',
    networkKicker: 'UMA REDE, MUITAS PERSPECTIVAS', networkTitle: 'A ciência avança <em>em conexão.</em>',
    networkLead: 'O cadastro recebido reúne pesquisadores de oito polos, conectando universidades, institutos e centros de pesquisa de diferentes regiões do Brasil. Explore os vínculos e descubra quem compõe cada polo.',
    networkRegionalCoordination: 'Coordenação regional', networkGeneralCoordinator: 'Coordenador geral',
    networkFullList: 'Consultar o acervo histórico da rede', networkSelectLabel: 'EXPLORE OS POLOS', networkDetailKicker: 'POLO SELECIONADO',
    networkDetailDesc: 'Cadastro de pesquisadores compartilhado para atualização do portal. Os vínculos informados ainda aguardam conferência institucional.',
    networkPeople: 'Pesquisadores', networkInstitutions: 'Instituições', networkHubs: 'Polos', networkStates: 'Estados de vínculo', networkSnapshotLabel: 'Panorama do cadastro de pesquisadores',
    networkSearchLabel: 'Encontrar pesquisador ou instituição', networkSearchPlaceholder: 'Busque entre os 104 nomes e instituições...',
    networkSearchHint: 'A busca considera todos os polos. Selecione um deles para explorar os resultados.',
    networkRosterNote: 'Cadastro recebido em novembro de 2026. Nomes, vínculos e alocações por polo estão em revisão editorial; não representam coordenações confirmadas.',
    networkDirectoryTitle: 'Pessoas e instituições', networkDirectoryCount: '{shown} de {total} pesquisadores neste polo',
    networkNoResults: 'Nenhum nome ou instituição encontrado neste polo.', networkLoadError: 'Não foi possível carregar a lista da rede nesta visita.',
    networkStateLabel: 'Estados representados', networkMapHint: 'Escolha um polo para ver os estados onde seus pesquisadores atuam.',
    networkMapLoading: 'Carregando os estados do polo…', networkMapEmpty: 'Nenhum estado cadastrado para este polo.',
    homeMapAria: 'Mapa ilustrativo dos polos no Brasil', homeMapTitle: 'Rede de polos no Brasil', homeMapDesc: 'Mapa dos estados do Brasil. O destaque acompanha os estados das instituições dos pesquisadores do polo selecionado.',
    homeMapNote: 'Os destaques usam os estados das instituições no cadastro do polo. Os pinos numerados mostram as cidades de atuação identificadas no cadastro complementar.',
    publicationsKicker: 'CONHECIMENTO COMPARTILHADO', publicationsTitle: 'A produção científica <em>em um só lugar.</em>',
    publicationsLead: 'Explore artigos e revisões publicados desde 1º de maio de 2025, início previsto da nova fase do INEO, recuperados pelo OpenAlex e organizados por ano. O vínculo de cada trabalho com o projeto requer validação.',
    trendKicker: '2000 ATÉ HOJE · OPENALEX', trendTitle: 'A trajetória da produção científica',
    trendLead: 'Explore os artigos e revisões dos pesquisadores consultados, ano a ano. Os marcos históricos mostram as fases do IMMP e do INEO.',
    trendViewLabel: 'Visualização do gráfico', trendAnnual: 'Por ano', trendCumulative: 'Acumulado', trendReplay: 'Reproduzir evolução', trendStop: 'Parar animação',
    trendYearLabel: 'Ano selecionado', trendAnnualLabel: 'Publicações no ano', trendSumLabel: 'Acumulado até o ano',
    trendLoading: 'Carregando histórico bibliográfico...', trendUnavailable: 'Série histórica indisponível nesta atualização. Tente novamente após a próxima sincronização.', trendReady: '{count} artigos e revisões únicos desde 2000 · OpenAlex',
    trendScrollLabel: 'Gráfico de publicações por ano, deslize horizontalmente para explorar', trendChartLabel: 'Selecionar ano de publicação',
    trendMilestonesLabel: 'Marcos históricos da rede', trendMarkImmp: 'IMMP selecionado', trendMarkIneo: 'INEO',
    trendMarkRenewal: 'Edital do INEO', trendMarkNew: 'Nova fase prevista (maio)',
    trendCountLabel: '{count} publicações em {year}', trendCumulativeCountLabel: '{count} publicações acumuladas até {year}',
    trendDisclaimer: 'Série exploratória do OpenAlex: artigos e revisões dos 102 pesquisadores com ORCID informado, entre os 104 nomes da rede. Dois docentes ainda não possuem ORCID localizado. A série inclui trabalhos anteriores ao IMMP/INEO, não mede isoladamente resultados da rede e não comprova vínculo institucional ou financiamento. Trabalhos únicos por DOI ou identificador OpenAlex; o ano atual está incompleto. A lista detalhada permanece restrita ao período a partir de 01/05/2025.',
    catalogTitle: 'Publicações dos pesquisadores', catalogStatus: 'ATUALIZAÇÃO AUTOMÁTICA', catalogPeriod: 'desde 01/05/2025',
    catalogSearchLabel: 'Buscar publicações', catalogPlaceholder: 'Buscar título, autor ou DOI...',
    filterYear: 'Filtrar por ano', filterResearcher: 'Filtrar por pesquisador', catalogAllYears: 'Todos os anos', catalogAllResearchers: 'Todos os pesquisadores',
    catalogEmptyTitle: 'Aguardando a primeira coleta do OpenAlex', catalogEmptyDesc: 'O catálogo será preenchido automaticamente pelo fluxo de publicação do GitHub Pages.',
    catalogNoMatchTitle: 'Nenhuma publicação encontrada', catalogNoMatchDesc: 'Experimente outros termos ou remova os filtros.',
    catalogMethod: 'O recorte começa em 01/05/2025, data de início prevista na proposta aprovada do novo INEO (CNPq 408449/2024-1). São artigos e revisões dos pesquisadores consultados; a presença de um trabalho não comprova vínculo ou financiamento pelo INEO. Metadados e atribuição institucional requerem conferência.',
    catalogArchive: 'Acessar publicações do acervo anterior', catalogRead: 'Ver publicação', catalogViewOpenAlex: 'Ver no OpenAlex',
    catalogCount: '{shown} de {total} publicações encontradas', catalogUpdated: 'Atualizado em {date} · OpenAlex', catalogPartial: 'Alguns perfis necessitam de conferência',
    catalogMore: 'Carregar mais publicações', catalogAutoBadge: 'METADADOS OPENALEX', catalogCuratedBadge: 'REGISTRO VALIDADO',
    catalogMatched: 'Pesquisadores consultados:', catalogOpenAccess: 'Acesso aberto', catalogYearCount: '{count} publicações',
    activitiesKicker: 'A REDE EM MOVIMENTO', activitiesTitle: 'Encontros, formação <em>e troca de ideias.</em>',
    activitiesLead: 'O novo plano prevê workshops anuais, intercâmbio entre laboratórios, ações em escolas e conteúdos digitais para aproximar ciência, estudantes e sociedade.',
    activityTagEvents: 'EVENTOS DA REDE', activity1Title: 'Workshops e encontros científicos', activity1Desc: 'A proposta prevê encontros anuais de integração. Consulte também os registros de workshops da rede anterior.',
    activityTagTraining: 'FORMAÇÃO', activity2Title: 'Minicursos e aprendizado', activity2Desc: 'O plano inclui capacitação de estudantes, intercâmbio entre instituições e ações educativas em escolas.',
    activityTagNews: 'COMUNICAÇÃO', activity3Title: 'Ciência com a sociedade', activity3Desc: 'Vídeos, podcasts, visitas a laboratórios e materiais acessíveis integram as ações de divulgação previstas.', activityLink: 'Explorar acervo',
    closingKicker: 'O CONHECIMENTO NOS CONECTA', closingTitle: 'Da molécula à sociedade. <em>Ciência para uma eletrônica mais sustentável.</em>', closingCta: 'Voltar ao início',
    footerFullName: 'Instituto Nacional de Eletrônica Orgânica e Sustentável', footerNavigate: 'Navegue', footerExplore: 'Descubra', footerLegacy: 'Acervo institucional anterior', footerContact: 'Contato e canais',
    footerPrototype: 'Protótipo de desenvolvimento. Informações institucionais em revisão.', backTop: 'Voltar ao topo',
    pageTitle: 'INEO | Eletrônica Orgânica e Sustentável', pageDescription: 'INEO: uma rede brasileira de pesquisa em eletrônica orgânica e sustentável para energia, saúde, agricultura e novas tecnologias.',
    researchPageTitle: 'Pesquisa | INEO', researchPageDescription: 'Conheça os quatro eixos estratégicos de pesquisa do INEO, suas perguntas científicas e ilustrações interativas.',
    publicationsPageTitle: 'Publicações | INEO', publicationsPageDescription: 'Explore o catálogo bibliográfico dos pesquisadores consultados e a evolução histórica da produção recuperada pelo OpenAlex.',
    historyPageTitle: 'História do INEO | Eletrônica Orgânica', historyPageDescription: 'Conheça as origens da eletrônica orgânica, os polímeros condutores e a trajetória do IMMP ao INEO.',
    galleryPageTitle: 'Galeria de fotos | INEO', galleryPageDescription: 'Fotografias do Encontro INEO 2026 e do acervo histórico da rede.',
    eventPageTitle: 'Encontro INEO Anual | INEO', eventPageDescription: 'Acesse os serviços do Workshop INEO 2027 na Even3 e os anais de edições anteriores.',
    labPageTitle: 'Laboratório Virtual | INEO', labPageDescription: 'Investigue OLEDs, células solares orgânicas e biossensores com simulações interativas bilíngues do INEO.',
    storyKicker: 'NOSSA MEMÓRIA CIENTÍFICA', storyTitle: 'Uma história de ciência <em>feita em rede.</em>',
    storyLead: 'Dos primeiros polímeros condutores à criação do INEO: descubra a trajetória que conecta moléculas, pesquisadores e instituições brasileiras.',
    storyNavigationScience: 'Origens da eletrônica orgânica', storyNavigationInstitute: 'História do INEO', storySource: 'Acervo histórico do INEO, contextualizado para a nova fase do instituto.',
    storyScienceKicker: 'UMA REVOLUÇÃO NOS MATERIAIS', storyScienceTitle: 'Eletrônica Orgânica',
    storyInstituteKicker: 'DO IMMP AO INEO', storyInstituteTitle: 'INEO: Instituto Nacional de Eletrônica Orgânica',
    storyInstituteLead: 'Uma rede construída por décadas de pesquisa, ensino, colaboração e articulação nacional.',
    storyArchiveBadge: 'REGISTRO HISTÓRICO',
    storyArchiveNote: 'Os parágrafos e números abaixo reproduzem o relato do site institucional anterior, referente ao período até 2023. Expressões como “hoje” devem ser lidas nesse contexto, não como dados atuais do INEO renovado.',
    storyReferences: 'Referências da história da Eletrônica Orgânica',
    storyReferenceNote: 'Referências preservadas conforme o material histórico fornecido. A normalização bibliográfica ainda será revisada.',
    storyFutureTitle: 'Uma nova etapa: orgânica e sustentável',
    storyFutureDesc: 'A proposta contemplada do novo INEO amplia o horizonte para energia, saúde, agricultura e eletrônica sustentável, unindo sete polos regionais e diferentes competências científicas. A memória da rede anterior permanece como parte dessa continuidade.',
    storyGalleryCta: 'Explore a galeria histórica', storyBackHome: 'Voltar à página inicial',
    historyMotionKicker: 'MEMÓRIA DAS ATIVIDADES · ACERVO ANTERIOR', historyMotionTitle: 'INEO em Movimento',
    historyMotionLead: 'Notícias, encontros, formação, divulgação e iniciativas de inovação preservadas como registro da rede anterior. Os links apontam para fontes históricas e não representam uma agenda atualizada.',
    historyMotionNewsTag: 'NOTÍCIAS E DEBATE · 2024', historyMotionNewsTitle: 'A ciência no debate público',
    historyMotionNewsDesc: 'O acervo registra a Conferência Livre de CT&I de 2024, dedicada ao papel dos semicondutores na transição energética, e notícias de outras ações do período.',
    historyMotionConferenceLink: 'Conferência de CT&I de 2024', historyMotionNewsLink: 'Notícias do acervo',
    historyMotionEventsTag: 'ENCONTROS DA REDE', historyMotionEventsTitle: 'Workshops e seminários',
    historyMotionEventsDesc: 'Os workshops e as apresentações científicas mantiveram o diálogo entre grupos. A memória do evento de 2023 também está disponível em fotografias.',
    historyMotionEventsLink: 'Histórico dos workshops', historyMotionPhotosLink: 'Galeria do Workshop 2023',
    historyMotionTrainingTag: 'FORMAÇÃO E EXTENSÃO', historyMotionTrainingTitle: 'Ciência que se compartilha',
    historyMotionTrainingDesc: 'A página histórica de minicursos inclui uma atividade sobre caracterização e princípios físicos de células solares de terceira geração.',
    historyMotionTrainingLink: 'Minicursos do acervo', historyMotionInnovationTag: 'INOVAÇÃO · REGISTROS HISTÓRICOS',
    historyMotionInnovationTitle: 'Do laboratório à aplicação',
    historyMotionInnovationDesc: 'O site anterior destacava as iniciativas Blade Innovation/Autocoat e Blatron Tecnologia. Os links preservam esses registros, sem inferir vínculos ou situações empresariais atuais.',
    historyMotionVideoTag: 'VÍDEO DA REDE · ACERVO', historyMotionVideoTitle: 'Assista ao vídeo institucional do INEO',
    historyMotionVideoDesc: 'Um registro audiovisual da rede anterior, disponível no YouTube.', historyMotionVideoCta: 'Abrir vídeo',
    storyDopingCaption: 'Dopagem e condutividade: uma ilustração conceitual', storyDopingOff: 'Sem dopagem', storyDopingOn: 'Com dopagem',
    storyDopingNotice: 'Esquema educacional, não corresponde a uma medida experimental nem a uma simulação quantitativa.',
    storyDopingOffText: 'Em sua forma não dopada, o poliacetileno apresenta comportamento muito menos condutor.',
    storyDopingOnText: 'Nos trabalhos pioneiros, a dopagem química elevou a condutividade em aproximadamente dez ordens de grandeza.',
    storyTimelineLabel: 'Explore marcos da eletrônica orgânica',
    storyTimelineIntro: 'Uma jornada visual dos polímeros condutores à eletrônica flexível, à bioeletrônica e aos fotovoltaicos modernos. Selecione um marco para investigar.',
    storyTimelineIllustrationNote: 'Animação esquemática, não é uma reprodução do experimento original.',
    storyTimelineMechanism: 'O QUE ACONTECE FISICAMENTE', storyTimelineImpact: 'POR QUE ESSE MARCO IMPORTA',
    storyTimelineSource: 'Consultar publicação ou fonte original',
    storyTimelinePrevious: 'Anterior', storyTimelineNext: 'Próximo', storyTimelinePlay: 'Reproduzir evolução', storyTimelinePause: 'Pausar evolução',
    galleryKicker: 'MEMÓRIA EM IMAGENS', galleryTitle: 'Ciência também é feita <em>de encontros.</em>',
    galleryLead: 'Do IMMP em 2002 aos encontros do INEO em 2026: fotografias das pessoas e dos momentos que construíram nossa rede.',
    galleryRecentKicker: 'REGISTROS RECENTES', galleryRecentTitle: 'Encontro INEO 2026',
    gallery2024Kicker: 'ENCONTROS ANTERIORES', gallery2024Title: 'Encontro INEO 2024',
    galleryWorkshopKicker: 'ENCONTROS ANTERIORES', galleryWorkshopTitle: 'Workshop INEO 2023',
    galleryArchiveKicker: 'MEMÓRIA DA REDE', galleryArchiveTitle: 'Acervo histórico',
    gallerySourceNote: 'As fotos coletivas de 2023, 2024 e 2026 e os registros históricos de 2002 (IMMP) e 2010 (INEO) foram fornecidos para a galeria. Os álbuns de 2023, 2024 e 2026 reúnem outras fotografias recebidas da rede; algumas imagens antigas são cópias preservadas do site anterior.',
    galleryOpen: 'Ampliar fotografia', galleryClose: 'Fechar fotografia', galleryPrevious: 'Fotografia anterior', galleryNext: 'Próxima fotografia',
    galleryWorkshopLink: 'Ver álbum original de 2023', galleryArchiveLink: 'Visitar o acervo original', galleryBackHome: 'Voltar à página inicial',
    galleryAlbum2023Link: 'Explorar o álbum completo de 2023',
    galleryAlbum2024Link: 'Explorar o álbum completo de 2024',
    galleryAlbum2026Link: 'Explorar o álbum completo de 2026',
    albumBack: 'Voltar à galeria', album2023Title: 'Encontro INEO <em>2023.</em>',
    album2024Title: 'Encontro INEO <em>2024.</em>',
    album2026Title: 'Encontro INEO <em>2026.</em>',
    album2026PageTitle: 'Encontro INEO 2026 | Galeria de fotos',
    album2026PageDescription: 'Álbum de fotografias do Encontro INEO 2026, com registros das atividades e dos participantes da rede.',
    album2023Lead: 'Um registro coletivo do Workshop INEO 2023, reunindo momentos de ciência, trocas e convivência da nossa rede.',
    album2024Lead: 'Um registro coletivo do Encontro INEO 2024, reunindo momentos de ciência, trocas e convivência da nossa rede.',
    album2026Lead: 'Um registro coletivo do Encontro INEO 2026, reunindo momentos de ciência, trocas e convivência da nossa rede.',
    albumPhotoSection: 'Fotografias do Encontro INEO 2023', albumLoadMore: 'Carregar mais fotos', albumDownload: 'Baixar foto',
    album2024PhotoSection: 'Fotografias do Encontro INEO 2024',
    album2026PhotoSection: 'Fotografias do Encontro INEO 2026',
    even3Title: "Workshop do INEO",
    even3Intro: "Inscrição gratuita, trabalhos e certificados. A Even3 realiza todas as operações do evento.",
    even3Registration: "Inscrição gratuita",
    even3RegistrationText: "Consulte as inscrições e realize seu cadastro no evento.",
    even3Register: "Realizar inscrição",
    even3Submission: "Submissão de trabalhos",
    even3SubmissionText: "Consulte as modalidades e acompanhe seus trabalhos científicos.",
    even3Submit: "Acessar submissões",
    even3Participant: "Área do participante",
    even3ParticipantText: "Entre com sua conta Even3 para acessar o Workshop.",
    even3Login: "Entrar na Even3",
    even3Reviewer: "Área do avaliador",
    even3ReviewerText: "Para avaliadores convidados: entre, selecione o evento e acesse o perfil de avaliador.",
    even3Review: "Acessar como avaliador",
    even3Certificates: "Certificados",
    even3CertificatesText: "Consulte os certificados disponibilizados pela organização.",
    even3CertificateLink: "Consultar certificados",
    even3External: "Os acessos abrem a Even3 em uma nova aba. A disponibilidade depende das configurações e prazos do evento.",
    even3Widget: "Consultar modalidades e áreas temáticas na Even3",
    even3WidgetFallback: "Se a consulta incorporada estiver indisponível, acesse a página oficial do Workshop.",
    even3Event: "Abrir página oficial na Even3",
    workshopDates: "21 a 24 de março de 2027",
    workshopVenue: "Hotel Estância Atibainha – Resort & Convention · Nazaré Paulista, SP, Brasil",
    workshopIntro: "O encontro reúne pesquisadores e estudantes para apresentar resultados, discutir tecnologias e ampliar a colaboração em eletrônica orgânica e sustentável. A comissão organizadora agradece a participação de todos e dos palestrantes convidados.",
    workshopAgendaLink: "Ver programação",
    workshopArchiveLink: "Edições anteriores",
    workshopImportantDates: "Datas importantes",
    workshopDate0: "Inscrições",
    workshopDate1: "Submissão de resumos",
    workshopDate2: "Avaliação dos trabalhos",
    workshopDate3: "Correções dos trabalhos",
    workshopDate4: "Divulgação dos aceites",
    workshopDate5: "Programa final",
    workshopEligibility: "A inscrição é gratuita e depende de confirmação da coordenação do grupo ou polo de origem. O período anunciado no texto termina em 29/03, enquanto a entrada da Even3 indica 24/03. Consulte a disponibilidade na plataforma.",
    workshopRules: "Regras de submissão",
    workshopRuleText: "Os resumos devem ser escritos em inglês. Recomenda-se um trabalho por apresentador, com limite de dois. Autores selecionados para apresentação oral também podem apresentar pôster, mediante comunicação à organização até 20 de março pelo e-mail",
    workshopRulesLink: "Regras completas de submissão",
    workshopTopics: "Áreas temáticas",
    workshopTopicsIntro: "Todas as áreas acolhem abordagens experimentais, teóricas, computacionais e de inteligência artificial, incluindo aplicações em energia, ambiente, agricultura e sustentabilidade.",
    workshopTopic0: "Dispositivos optoeletrônicos",
    workshopTopicDesc0: "Interação luz-matéria em sistemas orgânicos, híbridos e sustentáveis, incluindo fotovoltaicos, OLEDs, transporte e recombinação de cargas, excitons e emissão.",
    workshopTopic1: "Sensores e biossensores",
    workshopTopicDesc1: "Monitoramento ambiental, agrícola, industrial e da saúde humana e animal, incluindo eletrônica impressa, substratos flexíveis, biomateriais, transdução de sinais e integração computacional.",
    workshopTopic2: "Dispositivos eletrônicos, eletroquímicos, supercapacitores e baterias",
    workshopTopicDesc2: "Conversão e armazenamento de energia, dispositivos, processos redox, interfaces eletrodo-eletrólito e eletrodo-biomolécula, transporte eletrônico e iônico, enzimas, proteínas e sistemas híbridos.",
    workshopTopic3: "Materiais e biomateriais",
    workshopTopicDesc3: "Síntese, caracterização e modelagem de materiais orgânicos, inorgânicos e híbridos, polímeros conjugados, materiais bidimensionais, sistemas bioinspirados e renováveis, relacionando estrutura, morfologia e desempenho.",
    workshopTopic4: "Inovação",
    workshopTopicDesc4: "Transferência tecnológica, empreendedorismo, startups e cooperação de pesquisa entre universidades e empresas.",
    workshopTopic5: "Divulgação",
    workshopTopicDesc5: "Comunicação da ciência, formação, educação em diferentes contextos e ações destinadas a ampliar o impacto social da pesquisa.",
    workshopProgram: "Programação",
    workshopPreliminary: "Programação preliminar conforme a Even3. Horários e palestrantes ainda sujeitos a confirmação; a divulgação do programa final está prevista para 18 de março.",
    workshopProgramSource: "Conferir programação atualizada na Even3",
    workshopDay0: "Segunda-feira, 22/03",
    workshopDay1: "Terça-feira, 23/03",
    workshopDay2: "Quarta-feira, 24/03",
    workshopPanel: "Mesa sobre transferência de tecnologia, colaboração industrial, criação de empresas, financiamento e casos de inovação na rede.",
    workshopGuests: "Convidados",
    workshopGuest0: "Professor titular do IFSC-USP, ex-diretor do instituto e coordenador do IMMP e INEO entre 2002 e 2025. Também presidiu a SBPMat.",
    workshopGuest1: "Professora titular da UNIFESP, campus Diadema, com formação em química e pesquisa em polímeros e materiais. Realizou pós-doutorados na França e na USP.",
    workshopGuest2: "Físico do IFSC-USP, doutor pela Universidade de Gales em Bangor, ex-diretor do IFSC e coordenador do INEO.",
    workshopGuest3: "Professor titular da PUC-Rio, com formação em física na Itália e doutorado na PUC-Rio. Sua pesquisa inclui espectroscopia, filmes finos e dispositivos orgânicos.",
    workshopGuestSource: "Currículos completos na página oficial do evento",
    workshopCommittee: "Comissão organizadora",
    workshopLocation: "Local do evento",
    workshopMap: "Consultar localização no mapa",
    workshopPast: "Edições anteriores",
    workshopHistory: "Os encontros começaram no período do IMMP, de 2001 a 2009, e passaram ao INEO em 2010. Após a suspensão dos encontros presenciais em 2014, houve edições virtuais em 2021 e 2022 e retorno presencial em Atibainha em 2023. Em 2025, o evento foi suspenso durante a transição institucional.",
    workshopGallery2023: "Galeria 2023",
    workshopGallery2024: "Galeria 2024",
    workshopGallery2026: "Galeria 2026",
    eventKicker: 'A REDE SE ENCONTRA', eventTitle: 'Encontro <em>INEO Anual.</em>',
    eventLead: 'Um espaço para compartilhar resultados, construir colaborações e aproximar pesquisadores e estudantes da eletrônica orgânica e sustentável.',
    eventProceedingsTitle: 'Anais do Workshop INEO 2026', eventProceedingsText: 'Acesse os trabalhos e registros científicos publicados nos anais do Workshop INEO 2026. Este link é para os anais, não para inscrições em edições futuras.', eventProceedingsCta: 'Consultar os anais na Even3',
    eventHistoryTitle: 'A tradição dos encontros', eventHistoryText: 'Os workshops da rede têm origem no período do IMMP e seguem como espaço de integração científica. Consulte o arquivo institucional para registros de edições anteriores.',
    eventHistoryLink: 'Conhecer o histórico dos workshops', eventBackHome: 'Voltar à página inicial'
  },
  en: {
    skip: 'Skip to content', navLabel: 'Main navigation', mobileNavLabel: 'Mobile navigation', openMenu: 'Open menu', closeMenu: 'Close menu',
    brandHome: 'INEO, home', officialLogoAlt: 'INEO, National Institute of Organic and Sustainable Electronics',
    observatoryFeatureTitle: 'Scientific Observatory', observatoryFeatureLead: 'Track how publications by researchers in the network have evolved. Explore OpenAlex data by year, hub, institution, and topic, compare open-access indicators, and export the filtered data as CSV.',
    thesesTitle: "Theses and dissertations",
    thesesPageTitle: "Theses and dissertations | INEO",
    thesesPageDescription: "Browse theses and dissertations with documented links to INEO researchers.",
    thesesNavigation: "Publications navigation",
    thesesFeature: "Browse master’s and doctoral work defended from May 1, 2025 with links to network researchers.",
    thesesOpen: "View theses and dissertations",
    thesesLead: "PhD theses and master’s dissertations defended from May 1, 2025 whose author, advisor or co-advisor is an INEO researcher.",
    thesesCoverage: "Selection of records verified against institutional sources.",
    thesesExport: "Export CSV",
    thesesSearch: "Search works",
    thesesPlaceholder: "Search by title, author or researcher...",
    thesesFilterLevel: "Filter by degree level",
    thesesAllLevels: "All degree levels",
    thesesDoctorate: "Doctorate",
    thesesMasters: "Master’s",
    thesesLoading: "Loading records…",
    globalFeature: 'Explore the network’s international coauthorships and the works behind each connection.', openGlobal: 'Explore INEO Global', globalPageTitle: 'INEO Global | Publications', globalPageDescription: 'International coauthorships by INEO network researchers in OpenAlex.',
    openObservatory: 'Explore the Scientific Observatory', observatoryPageTitle: 'Scientific Observatory | INEO', observatoryPageDescription: 'Explore research output across the INEO roster.',
    faqTravelTitle: "Where can I find FAPESP travel allowance rules and receipt templates?",
    faqTravelRules: "Rules for domestic and international travel allowances",
    faqTravelRates: "Domestic and international travel allowance rates",
    faqTravelReceipts: "FAPESP receipt templates",
    faqRequirementsTitle: "Quotation requirements",
    faqReqItem: "Item",
    faqReqRequirement: "Requirement",
    faqReqCount: "Number of quotations",
    faqReqCountValue: "Three for amounts above BRL 16,210.00, or a letter of exclusivity",
    faqReqProcess: "FAPESP grant number",
    faqReqProcessValue: "Must be shown",
    faqReqFreight: "Shipping",
    faqReqFreightValue: "Include it in the product price without listing it separately",
    faqReqPayment: "Payment",
    faqReqPaymentValue: "By invoice",
    faqReqAdvance: "Advance payment",
    faqReqForbidden: "Prohibited",
    faqReqImmediate: "Immediate payment",
    faqReqAddress: "Delivery address",
    faqReqAddressValue: "Provided in the request email",
    faqReqApproval: "Prior authorization from FAFQ",
    faqReqApprovalValue: "Required regardless of the amount",
    faqPageTitle: 'Frequently asked questions',
    faqFundingTitle: 'Which grant numbers should I cite in the acknowledgments?',
    faqFundingLead: 'Use the grant numbers below as applicable to the support your work received.',
    faqLogoTitle: 'Where can I download the high-resolution INEO logo?',
    faqLogoLead: 'Download the original file in your preferred format.',
    navFaq: 'FAQ',
    navNews: "News",
    newsPageTitle: "Network News | INEO",
    newsPageDescription: "News and activities involving INEO researchers since May 1, 2025.",
    newsHeading: "Network news",
    newsLead: "Awards, outreach, events and coverage involving INEO researchers.",
    newsFrom: "From",
    newsTo: "Through",
    newsScope: "A manually curated selection of sourced news since May 1, 2025. Coverage is still partial.",
    newsFilters: "Filter news",
    newsResearcher: "Researcher name",
    newsPlaceholder: "E.g. Ana Flávia Nogueira",
    newsHub: "Hub",
    newsYear: "Year",
    newsCategory: "Activity type",
    newsReset: "Clear filters",
    newsExport: "Export CSV",
    faqPageDescription: 'Funding grant numbers and official INEO logo files.',
    navHome: 'Home', navInstitute: 'The Institute', navResearch: 'Research', navNetwork: 'The Network', navPublications: 'Publications', navActivities: 'Activities', navExplore: 'Explore the science', navHistory: 'History', navGallery: 'Gallery', navAnnual: 'INEO Workshop 2027', navVirtualLab: 'Virtual Laboratory',
    heroEyebrow: 'BRAZILIAN SCIENCE, CONNECTED', heroTitle: 'The future of electronics <em>begins with molecules.</em>',
    heroLead: 'A Brazilian research network connecting advanced materials, devices and artificial intelligence to explore solutions for energy, health, agriculture and sustainability.',
    heroCtaExplore: 'Explore our research', heroCtaInstitute: 'Explore the network', heroTag1: 'Collaborative research', heroTag2: 'Science and education',
    sciencePanelLabel: 'Interactive organic electronics exploration', labLabel: 'EXPLORE THE INVISIBLE', pauseMotion: 'Pause animation', resumeMotion: 'Resume animation',
    scienceTabsLabel: 'Explanation stages', stageStructureTab: 'Structure', stageChargeTab: 'Charge', stageDeviceTab: 'Devices',
    labCaptionKicker: 'FROM MOLECULES TO EVERYDAY LIFE', labDisclaimer: 'Conceptual illustration; not experimental data.', schemaLabel: 'SCHEMATIC VISUALIZATION',
    interactiveStamp: 'INEO / INTERACTIVE', deviceContact: 'CONTACT', deviceOrganic: 'ORGANIC LAYER', deviceActive: 'ACTIVE LAYER',
    visualTitle: 'Schematic illustration of conjugated organic materials', visualDesc: 'Connected aromatic rings, moving charges and device layers arranged in three explorable stages.',
    stageStructureTitle: 'Structure shapes properties',
    stageStructureDesc: 'In conjugated organic materials, the arrangement of chemical bonds and electronic orbitals influences how charges and light interact with matter.',
    stageChargeTitle: 'Charges on the move',
    stageChargeDesc: 'Charge transport depends on electronic structure, molecular organization, interfaces and mechanisms such as hopping between localized states.',
    stageDeviceTitle: 'From molecule to device',
    stageDeviceDesc: 'Functional layers, electrodes and interfaces make it possible to harness these properties in OLEDs, organic solar cells and transistors. Each architecture has distinct physics.',
    instituteKicker: 'THE INSTITUTE', instituteTitle: 'Knowledge connecting <em>people and possibilities.</em>',
    instituteLead: 'With its proposed headquarters at IFSC/USP and seven regional hubs, the renewed INEO builds on Brazil’s organic electronics research network. Its proposal combines research, education and collaboration to investigate technologies with a lower environmental impact throughout their life cycle.',
    visitHistory: 'Discover INEO’s history', officialIdentity: 'New INEO visual identity',
    quickResearch: 'Research areas', quickResearchDesc: 'From molecules to technological applications',
    quickNetwork: 'Researchers and hubs', quickNetworkDesc: 'A network of complementary expertise',
    quickGovernance: 'INEO history', quickGovernanceDesc: 'From organic electronics to a national network',
    researchKicker: 'OUR RESEARCH AREAS', researchTitle: 'From fundamental science <em>to the real world.</em>',
    researchLead: 'The renewed project focuses its applications on four strategic areas. Each brings together fundamental science, materials development and impact assessment.',
    homeFocusTitle: 'Four research areas. <em>One connected network.</em>', homeFocusLead: 'Energy, health, agriculture and sustainable electronics: four approaches to investigate how organic materials become technologies.',
    homeFocus1Desc: 'Light, electrical charges and new ways to store energy.', homeFocus2Desc: 'Sensitive interfaces for monitoring biological signals.',
    homeFocus3Desc: 'Sensors to understand soil, water and environmental conditions.', homeFocus4Desc: 'Materials and devices assessed throughout their life cycle.',
    homeFocusAction: 'Explore this research', homeFocusAll: 'Explore all four areas', homeFocusNote: 'Conceptual scientific animations. Discover the research questions and methods behind each area.',
    homeFocusGridLabel: 'Four research areas, swipe horizontally on mobile',
    research1Category: 'RENEWABLE ENERGY', research1Title: 'Conversion and storage', research1Desc: 'How can light be converted into electricity and stored in lighter devices? The network investigates organic solar cells (OPVs), flexible batteries and supercapacitors, connecting materials, interfaces and device architecture to operation.',
    research2Category: 'HEALTH', research2Title: 'Biosensors and diagnostics', research2Desc: 'How can a portable device detect a biological signal? The project explores sensitive surfaces, electrical transduction and wearable electronics to detect and monitor markers relevant to human and animal health.',
    research3Category: 'AGRICULTURE', research3Title: 'Environmental sensing', research3Desc: 'What can we learn directly from soil and water? The proposal investigates sensors of environmental parameters and real-world interfaces to support precision agriculture and responsible management of natural resources.',
    research4Category: 'SUSTAINABLE ELECTRONICS', research4Title: 'Devices and life cycle', research4Desc: 'Being organic does not automatically mean being sustainable. The project evaluates renewable materials, lower-impact synthesis, printed and flexible devices, and options for reuse, biodegradation or recycling.',
    tagBatteries: 'Batteries', tagStorage: 'Storage', tagBiosensors: 'Biosensors', tagWearables: 'Wearables',
    tagSensors: 'Sensors', tagMonitoring: 'Monitoring', tagCircular: 'Circularity', tagInterfaces: 'Interfaces', tagSoilWater: 'Soil and water',
    researchExplore: 'What are we investigating?', researchQuestion: 'CENTRAL QUESTION', researchApproach: 'RESEARCH APPROACH',
    research1Figure: 'Conceptual diagram of photovoltaic conversion and energy storage', research1Visual: 'Light → charge separation → storage',
    research1Question: 'How do molecular structure, film morphology and interfaces affect light conversion and charge transport?',
    research1Approach: 'Synthesis and characterization of active materials, study of photovoltaic devices and investigation of components for flexible electrochemical storage.',
    research2Figure: 'Diagram of molecular recognition in a biosensor and its electrical response', research2Visual: 'Molecular recognition → measurable signal',
    research2Question: 'How can interactions between a biological marker and a sensing surface become detectable, selective and reproducible?',
    research2Approach: 'Thin films and biofunctional interfaces, signal readout and integration of sensors into portable or wearable platforms.',
    research3Figure: 'Diagram of a sensor in soil, moisture and signal monitoring', research3Visual: 'Environment → sensor → data for analysis',
    research3Question: 'How can organic materials act as sensitive interfaces to physicochemical changes in the environment?',
    research3Approach: 'Characterization of sensor response, stability under use conditions and signal analysis for soil, water and environmental monitoring.',
    research4Figure: 'Diagram of material, fabrication, use and end-of-life assessment stages', research4Visual: 'Material → fabrication → use → end of life',
    research4Question: 'How can impacts from sourcing, manufacturing and disposal be reduced while maintaining performance?',
    research4Approach: 'Printed electronics, OLEDs and organic transistors (OFETs), new processing routes and evaluation of end-of-life options for devices.',
    researchFigureNote: 'Conceptual, simplified animations: these are not measurements, specific prototypes or performance already achieved by the network.',
    researchCrosscutting: 'All four areas draw on materials synthesis and characterization, theoretical modelling, artificial intelligence and device engineering.',
    researchSource: 'Content adapted from the approved proposal for the renewed INEO (2024 INCT call). Research targets are not results already achieved.',
    researchLabKicker: 'INVESTIGATE IT YOURSELF', researchLabTitle: 'INEO Virtual Laboratory', researchLabDesc: 'Light up an OLED, turn light into an electrical signal, explore a biosensor and investigate molecular conjugation. Four interactive experiments with challenges for students, teachers and curious minds.', researchLabCta: 'Open the virtual laboratory',
    discoveryKicker: 'SCIENCE TO EXPLORE', discoveryTitle: 'What if you could <em>see electronics?</em>',
    discoveryLead: 'An introduction to how molecules, electronic properties and device architectures connect.',
    discover1Title: 'The molecule', discover1Desc: 'Why does structure matter?',
    discover2Title: 'The charge', discover2Desc: 'How can current flow?',
    discover3Title: 'The device', discover3Desc: 'How does an idea become technology?',
    discoverAction: 'Explore concept',
    discoveryCaveat: 'An organic material is not automatically sustainable. INEO investigates greener synthesis, reuse, biodegradability and environmental impacts across the device life cycle.',
    networkKicker: 'ONE NETWORK, MANY PERSPECTIVES', networkTitle: 'Science moves forward <em>through connections.</em>',
    networkLead: 'The supplied researcher roster lists eight hubs, connecting universities, institutes and research centers across Brazil. Explore affiliations and discover the people associated with each hub.',
    networkRegionalCoordination: 'Regional coordination', networkGeneralCoordinator: 'General coordinator',
    networkFullList: 'Browse the historical network archive', networkSelectLabel: 'EXPLORE THE HUBS', networkDetailKicker: 'SELECTED HUB',
    networkDetailDesc: 'Researcher roster shared for the portal update. Reported affiliations still require institutional review.',
    networkPeople: 'Researchers', networkInstitutions: 'Institutions', networkHubs: 'Hubs', networkStates: 'Affiliation states', networkSnapshotLabel: 'Researcher roster overview',
    networkSearchLabel: 'Find a researcher or institution', networkSearchPlaceholder: 'Search 104 names and institutions...',
    networkSearchHint: 'Search across all hubs. Select a hub to explore its matching researchers.',
    networkRosterNote: 'Roster received in November 2026. Names, affiliations and hub assignments remain under editorial review; no leadership roles are implied.',
    networkDirectoryTitle: 'People and institutions', networkDirectoryCount: '{shown} of {total} researchers in this hub',
    networkNoResults: 'No matching name or institution in this hub.', networkLoadError: 'The network roster could not be loaded during this visit.',
    networkStateLabel: 'States represented', networkMapHint: 'Choose a hub to see the states where its researchers work.',
    networkMapLoading: 'Loading the hub’s states…', networkMapEmpty: 'No states are listed for this hub.',
    homeMapAria: 'Illustrative map of INEO research hubs in Brazil', homeMapTitle: 'Brazil research hubs', homeMapDesc: 'Map of Brazilian states. Highlights follow the institutional states of researchers in the selected hub.',
    homeMapNote: 'Highlights follow the institutional states in the hub roster. Numbered pins show the cities identified in the supplementary directory.',
    publicationsKicker: 'KNOWLEDGE SHARED', publicationsTitle: 'Scientific output <em>in one place.</em>',
    publicationsLead: 'Explore articles and reviews published since May 1, 2025, the planned start of the renewed INEO, retrieved from OpenAlex and grouped by year. Project attribution for each work requires verification.',
    trendKicker: '2000 TO TODAY · OPENALEX', trendTitle: 'The journey of scientific publishing',
    trendLead: 'Explore articles and reviews by the queried researchers, year by year. Historical markers identify the IMMP and INEO phases.',
    trendViewLabel: 'Chart display', trendAnnual: 'Yearly', trendCumulative: 'Cumulative', trendReplay: 'Replay evolution', trendStop: 'Stop animation',
    trendYearLabel: 'Selected year', trendAnnualLabel: 'Publications that year', trendSumLabel: 'Cumulative through year',
    trendLoading: 'Loading the publication history...', trendUnavailable: 'Historical series is unavailable in this update. Please try again after the next sync.', trendReady: '{count} unique articles and reviews since 2000 · OpenAlex',
    trendScrollLabel: 'Publication chart by year; scroll horizontally to explore', trendChartLabel: 'Select publication year',
    trendMilestonesLabel: 'Historical network milestones', trendMarkImmp: 'IMMP selected', trendMarkIneo: 'INEO',
    trendMarkRenewal: 'INEO funding call', trendMarkNew: 'Planned new phase (May)',
    trendCountLabel: '{count} publications in {year}', trendCumulativeCountLabel: '{count} publications accumulated through {year}',
    trendDisclaimer: 'Exploratory OpenAlex trend: articles and reviews by 102 researchers with supplied ORCIDs out of the network’s 104 names. Two researchers still lack an identified ORCID. The series includes work predating IMMP/INEO, does not by itself measure network output, and does not verify project attribution or funding. Works are deduplicated by DOI or OpenAlex ID; the current year is incomplete. The detailed catalogue remains restricted to the period beginning May 1, 2025.',
    catalogTitle: 'Researcher publications', catalogStatus: 'AUTOMATIC UPDATES', catalogPeriod: 'since May 1, 2025',
    catalogSearchLabel: 'Search publications', catalogPlaceholder: 'Search title, author or DOI...',
    filterYear: 'Filter by year', filterResearcher: 'Filter by researcher', catalogAllYears: 'All years', catalogAllResearchers: 'All researchers',
    catalogEmptyTitle: 'Waiting for the first OpenAlex sync', catalogEmptyDesc: 'The GitHub Pages publication workflow will populate the catalogue automatically.',
    catalogNoMatchTitle: 'No publications found', catalogNoMatchDesc: 'Try different terms or clear the filters.',
    catalogMethod: 'The catalogue starts on May 1, 2025, the planned project start stated in the approved renewed INEO proposal (CNPq 408449/2024-1). These are articles and reviews by the queried researchers; inclusion does not establish an INEO project connection or funding. Metadata and attribution require review.',
    catalogArchive: 'Browse the previous publication archive', catalogRead: 'View publication', catalogViewOpenAlex: 'View on OpenAlex',
    catalogCount: '{shown} of {total} publications found', catalogUpdated: 'Updated {date} · OpenAlex', catalogPartial: 'Some researcher profiles need review',
    catalogMore: 'Load more publications', catalogAutoBadge: 'OPENALEX METADATA', catalogCuratedBadge: 'VERIFIED RECORD',
    catalogMatched: 'Researchers queried:', catalogOpenAccess: 'Open access', catalogYearCount: '{count} publications',
    activitiesKicker: 'THE NETWORK IN MOTION', activitiesTitle: 'Meetings, learning <em>and exchanging ideas.</em>',
    activitiesLead: 'The new plan includes annual workshops, exchanges between laboratories, school outreach and digital content to connect researchers, students and society.',
    activityTagEvents: 'NETWORK EVENTS', activity1Title: 'Scientific workshops and meetings', activity1Desc: 'The proposal includes annual network meetings. Records from earlier INEO workshops remain available.',
    activityTagTraining: 'EDUCATION', activity2Title: 'Short courses and learning', activity2Desc: 'Plans include student training, collaboration between institutions and educational activities in schools.',
    activityTagNews: 'COMMUNICATION', activity3Title: 'Science with society', activity3Desc: 'Videos, podcasts, laboratory visits and accessible learning materials are part of the outreach plan.', activityLink: 'Explore the archive',
    closingKicker: 'CONNECTED BY KNOWLEDGE', closingTitle: 'From molecules to society. <em>Science for more sustainable electronics.</em>', closingCta: 'Back to the beginning',
    footerFullName: 'National Institute of Organic and Sustainable Electronics', footerNavigate: 'Navigate', footerExplore: 'Discover', footerLegacy: 'Previous institutional archive', footerContact: 'Contact and channels',
    footerPrototype: 'Development prototype. Institutional information under review.', backTop: 'Back to top',
    pageTitle: 'INEO | Organic and Sustainable Electronics', pageDescription: 'INEO: a Brazilian research network advancing organic and sustainable electronics for energy, health, agriculture and emerging technologies.',
    researchPageTitle: 'Research | INEO', researchPageDescription: 'Explore INEO’s four strategic research areas, their scientific questions and interactive conceptual illustrations.',
    publicationsPageTitle: 'Publications | INEO', publicationsPageDescription: 'Explore the queried researchers’ bibliography and historical OpenAlex publication trends.',
    historyPageTitle: 'INEO History | Organic Electronics', historyPageDescription: 'Explore the origins of organic electronics, conducting polymers and the path from IMMP to INEO.',
    galleryPageTitle: 'Photo Gallery | INEO', galleryPageDescription: 'Photographs from the INEO 2026 Meeting and the network’s historical archive.',
    eventPageTitle: 'INEO Annual Meeting | INEO', eventPageDescription: 'Access INEO Workshop 2027 services on Even3 and proceedings from earlier meetings.',
    labPageTitle: 'Virtual Laboratory | INEO', labPageDescription: 'Explore OLEDs, organic solar cells and biosensors through INEO’s bilingual interactive educational simulations.',
    storyKicker: 'OUR SCIENTIFIC MEMORY', storyTitle: 'A history of science <em>built together.</em>',
    storyLead: 'From the first conducting polymers to the creation of INEO, discover the journey connecting molecules, researchers and Brazilian institutions.',
    storyNavigationScience: 'Origins of organic electronics', storyNavigationInstitute: 'History of INEO', storySource: 'INEO historical archive, placed in context for the renewed institute.',
    storyScienceKicker: 'A MATERIALS REVOLUTION', storyScienceTitle: 'Organic Electronics',
    storyInstituteKicker: 'FROM IMMP TO INEO', storyInstituteTitle: 'INEO: National Institute of Organic Electronics',
    storyInstituteLead: 'A network built through decades of research, teaching, collaboration and national coordination.',
    storyArchiveBadge: 'HISTORICAL RECORD',
    storyArchiveNote: 'The following account and figures reproduce material from the previous institutional site and describe the period up to 2023. Expressions such as “today” refer to that period, not current statistics for the renewed INEO.',
    storyReferences: 'References on the history of Organic Electronics',
    storyReferenceNote: 'References retained from the supplied historical material. Bibliographic formatting is pending review.',
    storyFutureTitle: 'A new chapter: organic and sustainable',
    storyFutureDesc: 'The approved proposal for the renewed INEO brings energy, health, agriculture and sustainable electronics into focus, connecting seven regional hubs and complementary scientific expertise. The earlier network’s history remains central to this continuity.',
    storyGalleryCta: 'Explore the historical gallery', storyBackHome: 'Return to homepage',
    historyMotionKicker: 'ACTIVITY ARCHIVE · EARLIER NETWORK', historyMotionTitle: 'INEO in Motion',
    historyMotionLead: 'News, meetings, education, outreach and innovation initiatives preserved as records of the earlier network. These links lead to historical sources, not an up-to-date events calendar.',
    historyMotionNewsTag: 'NEWS AND DISCUSSION · 2024', historyMotionNewsTitle: 'Science in public debate',
    historyMotionNewsDesc: 'The archive documents the 2024 Free Conference on Science, Technology and Innovation, focused on semiconductors in the energy transition, alongside other news from that period.',
    historyMotionConferenceLink: '2024 Science and Technology Conference', historyMotionNewsLink: 'Archived news',
    historyMotionEventsTag: 'NETWORK MEETINGS', historyMotionEventsTitle: 'Workshops and seminars',
    historyMotionEventsDesc: 'Workshops and scientific presentations fostered discussion between groups. The 2023 event is also preserved in a photographic archive.',
    historyMotionEventsLink: 'Workshop history', historyMotionPhotosLink: '2023 Workshop gallery',
    historyMotionTrainingTag: 'EDUCATION AND OUTREACH', historyMotionTrainingTitle: 'Sharing scientific knowledge',
    historyMotionTrainingDesc: 'The historic short-course archive includes a session on the characterization and physical principles of third-generation solar cells.',
    historyMotionTrainingLink: 'Archived short courses', historyMotionInnovationTag: 'INNOVATION · HISTORICAL RECORDS',
    historyMotionInnovationTitle: 'From laboratory to application',
    historyMotionInnovationDesc: 'The previous website featured Blade Innovation/Autocoat and Blatron Tecnologia. These links preserve that record without claiming any current institutional or business status.',
    historyMotionVideoTag: 'NETWORK VIDEO · ARCHIVE', historyMotionVideoTitle: 'Watch the historical INEO institutional video',
    historyMotionVideoDesc: 'An audiovisual record of the earlier network, available on YouTube.', historyMotionVideoCta: 'Watch video',
    storyDopingCaption: 'Doping and conductivity: a conceptual illustration', storyDopingOff: 'Undoped', storyDopingOn: 'Doped',
    storyDopingNotice: 'Educational schematic, not an experimental measurement or a quantitative simulation.',
    storyDopingOffText: 'In its undoped form, polyacetylene shows substantially lower conductivity.',
    storyDopingOnText: 'In pioneering studies, chemical doping increased its conductivity by approximately ten orders of magnitude.',
    storyTimelineLabel: 'Explore milestones in organic electronics',
    storyTimelineIntro: 'A visual journey from conducting polymers to flexible electronics, bioelectronics and modern organic photovoltaics. Select a milestone to explore.',
    storyTimelineIllustrationNote: 'Schematic animation, not a reconstruction of the original experiment.',
    storyTimelineMechanism: 'WHAT HAPPENS PHYSICALLY', storyTimelineImpact: 'WHY THIS MILESTONE MATTERS',
    storyTimelineSource: 'Read the original paper or source',
    storyTimelinePrevious: 'Previous', storyTimelineNext: 'Next', storyTimelinePlay: 'Play the evolution', storyTimelinePause: 'Pause the evolution',
    galleryKicker: 'MEMORIES IN IMAGES', galleryTitle: 'Science is also made <em>of encounters.</em>',
    galleryLead: 'From the IMMP in 2002 to the INEO meetings in 2026: photographs of the people and moments that built our network.',
    galleryRecentKicker: 'RECENT MOMENTS', galleryRecentTitle: 'INEO Meeting 2026',
    gallery2024Kicker: 'PAST MEETINGS', gallery2024Title: 'INEO Meeting 2024',
    galleryWorkshopKicker: 'PAST MEETINGS', galleryWorkshopTitle: 'INEO Workshop 2023',
    galleryArchiveKicker: 'NETWORK MEMORIES', galleryArchiveTitle: 'Historical archive',
    gallerySourceNote: 'The 2023, 2024 and 2026 group photos and historical records from 2002 (IMMP) and 2010 (INEO) were supplied for this gallery. The 2023, 2024 and 2026 albums contain further photographs shared by the network; some older images are preservation copies from the previous website.',
    galleryOpen: 'Enlarge photograph', galleryClose: 'Close photograph', galleryPrevious: 'Previous photograph', galleryNext: 'Next photograph',
    galleryWorkshopLink: 'View the original 2023 album', galleryArchiveLink: 'Visit the original archive', galleryBackHome: 'Return to homepage',
    galleryAlbum2023Link: 'Explore the full 2023 photo album',
    galleryAlbum2024Link: 'Explore the full 2024 photo album',
    galleryAlbum2026Link: 'Explore the full 2026 photo album',
    albumBack: 'Back to gallery', album2023Title: 'INEO Meeting <em>2023.</em>',
    album2024Title: 'INEO Meeting <em>2024.</em>',
    album2026Title: 'INEO Meeting <em>2026.</em>',
    album2026PageTitle: 'INEO Meeting 2026 | Photo Gallery',
    album2026PageDescription: 'Photo album from INEO Meeting 2026, featuring the activities and participants of the network.',
    album2023Lead: 'Photographs from INEO Workshop 2023, capturing the science, conversations and shared moments of our research network.',
    album2024Lead: 'Photographs from INEO Meeting 2024, capturing the science, conversations and shared moments of our research network.',
    album2026Lead: 'Photographs from INEO Meeting 2026, capturing the science, conversations and shared moments of our research network.',
    albumPhotoSection: 'Photos from INEO Meeting 2023', albumLoadMore: 'Load more photos', albumDownload: 'Download photo',
    album2024PhotoSection: 'Photos from INEO Meeting 2024',
    album2026PhotoSection: 'Photos from INEO Meeting 2026',
    even3Title: "INEO Workshop",
    even3Intro: "Free registration, submissions and certificates. Even3 manages all event operations.",
    even3Registration: "Free registration",
    even3RegistrationText: "View the registration options and register for the event.",
    even3Register: "Register",
    even3Submission: "Scientific submissions",
    even3SubmissionText: "View submission categories and track your scientific contributions.",
    even3Submit: "Access submissions",
    even3Participant: "Participant area",
    even3ParticipantText: "Sign in with your Even3 account to access the Workshop.",
    even3Login: "Sign in to Even3",
    even3Reviewer: "Reviewer area",
    even3ReviewerText: "Invited reviewers can sign in, select the event and switch to the reviewer profile.",
    even3Review: "Access as reviewer",
    even3Certificates: "Certificates",
    even3CertificatesText: "View certificates released by the event organizers.",
    even3CertificateLink: "View certificates",
    even3External: "Links open Even3 in a new tab. Availability depends on the event settings and deadlines.",
    even3Widget: "View submission categories and topics on Even3",
    even3WidgetFallback: "If the embedded view is unavailable, open the official Workshop page.",
    even3Event: "Open official Even3 page",
    workshopDates: "March 21–24, 2027",
    workshopVenue: "Hotel Estância Atibainha – Resort & Convention · Nazaré Paulista, São Paulo, Brazil",
    workshopIntro: "The meeting brings researchers and students together to present results, discuss technologies and strengthen collaboration in organic and sustainable electronics. The organizing committee thanks all participants and invited speakers.",
    workshopAgendaLink: "View schedule",
    workshopArchiveLink: "Previous editions",
    workshopImportantDates: "Important dates",
    workshopDate0: "Registration",
    workshopDate1: "Abstract submission",
    workshopDate2: "Review period",
    workshopDate3: "Revision period",
    workshopDate4: "Acceptance announcements",
    workshopDate5: "Final program",
    workshopEligibility: "Registration is free and requires confirmation by the participant’s group or hub coordinator. The published text gives March 29 as the closing date, while the Even3 ticket indicates March 24. Check availability on the platform.",
    workshopRules: "Submission guidelines",
    workshopRuleText: "Abstracts must be written in English. One contribution per presenter is recommended, with a maximum of two. Authors selected for oral presentations may also present a poster by notifying the organizers by March 20 at",
    workshopRulesLink: "Full submission guidelines",
    workshopTopics: "Research topics",
    workshopTopicsIntro: "All areas welcome experimental, theoretical, computational and AI approaches, including applications in energy, environment, agriculture and sustainability.",
    workshopTopic0: "Optoelectronic devices",
    workshopTopicDesc0: "Light–matter interactions in organic, hybrid and sustainable systems, including photovoltaics, OLEDs, charge transport and recombination, excitons and emission.",
    workshopTopic1: "Sensors and biosensors",
    workshopTopicDesc1: "Environmental, agricultural, industrial and human or animal health monitoring, including printed electronics, flexible substrates, biomaterials, signal transduction and computational integration.",
    workshopTopic2: "Electronic and electrochemical devices, supercapacitors and batteries",
    workshopTopicDesc2: "Energy conversion and storage, devices, redox processes, electrode–electrolyte and electrode–biomolecule interfaces, electronic and ionic transport, enzymes, proteins and hybrid systems.",
    workshopTopic3: "Materials and biomaterials",
    workshopTopicDesc3: "Synthesis, characterization and modeling of organic, inorganic and hybrid materials, conjugated polymers, two-dimensional materials, bioinspired and renewable systems, connecting structure, morphology and performance.",
    workshopTopic4: "Innovation",
    workshopTopicDesc4: "Technology transfer, entrepreneurship, startups and research cooperation between universities and industry.",
    workshopTopic5: "Outreach",
    workshopTopicDesc5: "Science communication, training, education across settings and activities that broaden the social impact of research.",
    workshopProgram: "Schedule",
    workshopPreliminary: "Preliminary schedule from Even3. Times and speakers remain subject to confirmation; the final program is scheduled for March 18.",
    workshopProgramSource: "Check updated schedule on Even3",
    workshopDay0: "Monday, March 22",
    workshopDay1: "Tuesday, March 23",
    workshopDay2: "Wednesday, March 24",
    workshopPanel: "Panel on technology transfer, industry collaboration, startups, funding and innovation cases across the network.",
    workshopGuests: "Invited speakers",
    workshopGuest0: "Full professor at IFSC-USP, former institute director and coordinator of IMMP and INEO from 2002 to 2025. Former president of SBPMat.",
    workshopGuest1: "Full professor at UNIFESP, Diadema campus, trained in chemistry and researching polymers and materials. Completed postdoctoral research in France and at USP.",
    workshopGuest2: "Physicist at IFSC-USP, PhD from the University of Wales, Bangor, former IFSC director and INEO coordinator.",
    workshopGuest3: "Full professor at PUC-Rio, trained in physics in Italy with a PhD from PUC-Rio. His research includes spectroscopy, thin films and organic devices.",
    workshopGuestSource: "Full biographies on the official event page",
    workshopCommittee: "Organizing committee",
    workshopLocation: "Venue",
    workshopMap: "View venue on map",
    workshopPast: "Previous editions",
    workshopHistory: "The meetings began in the IMMP period (2001–2009) and continued under INEO from 2010. After in-person meetings were suspended in 2014, virtual editions took place in 2021 and 2022; in-person meetings returned to Atibainha in 2023. The 2025 edition was paused during the institutional transition.",
    workshopGallery2023: "2023 gallery",
    workshopGallery2024: "2024 gallery",
    workshopGallery2026: "2026 gallery",
    eventKicker: 'THE NETWORK MEETS', eventTitle: 'INEO <em>Annual Meeting.</em>',
    eventLead: 'A space to share research, build collaborations and connect researchers and students working in organic and sustainable electronics.',
    eventProceedingsTitle: 'INEO Workshop 2026 Proceedings', eventProceedingsText: 'Explore the scientific contributions published in the INEO Workshop 2026 proceedings. This link is for the proceedings, not registration for upcoming editions.', eventProceedingsCta: 'View proceedings on Even3',
    eventHistoryTitle: 'A tradition of meeting', eventHistoryText: 'The network’s workshops began in the IMMP era and remain a meeting point for scientific exchange. The institutional archive preserves information about previous editions.',
    eventHistoryLink: 'Browse past workshops', eventBackHome: 'Return to homepage'
  }
};

const stages = ['structure', 'charge', 'device'];
const regionNames = [
  { id: 'campinas', pt: 'Campinas', en: 'Campinas' },
  { id: 'north', pt: 'Norte, Nordeste e Centro-Oeste', en: 'North, Northeast & Central-West' },
  { id: 'parana', pt: 'Paraná', en: 'Paraná' },
  { id: 'prudente', pt: 'Presidente Prudente', en: 'Presidente Prudente' },
  { id: 'rio-minas', pt: 'Rio-Minas', en: 'Rio de Janeiro & Minas Gerais' },
  { id: 'sao-carlos', pt: 'São Carlos', en: 'São Carlos' },
  { id: 'santa-catarina', pt: 'Santa Catarina', en: 'Santa Catarina' },
  { id: 'sao-paulo', pt: 'São Paulo', en: 'São Paulo' }
];
const regionalCoordinators = {
  campinas: ['Marystela Ferreira'],
  north: ['Ángel Alberto Hidalgo'],
  parana: ['Karen Wohnrath'],
  prudente: ['Clarissa de Almeida Olivati'],
  'rio-minas': ['Marco Cremona', 'Melissa Fabíola Siqueira Savedra'],
  'sao-carlos': ['Daniel Souza Corrêa'],
  'santa-catarina': ['Ivan Helmuth Bechtold'],
  'sao-paulo': ['Laura Oliveira Péres Philadelphi', 'Marília Junqueira Caldas']
};

// City centers represented in the campus directory. Coordinates are longitude and latitude.
const networkMapCities = {
  campinas: [['Araras', -47.38, -22.36], ['Campinas', -47.06, -22.91], ['São José dos Campos', -45.89, -23.19], ['Sorocaba', -47.46, -23.50]],
  north: [['Araguaína', -48.21, -7.19], ['Cuiabá', -56.10, -15.60], ['Salvador', -38.50, -12.97], ['Teresina', -42.80, -5.09], ['Uberlândia', -48.28, -18.92]],
  parana: [['Curitiba', -49.27, -25.43], ['Londrina', -51.17, -23.31], ['Ponta Grossa', -50.16, -25.10], ['Toledo', -53.74, -24.71]],
  prudente: [['Assis', -50.41, -22.66], ['Bauru', -49.06, -22.32], ['Ilha Solteira', -51.35, -20.43], ['Presidente Prudente', -51.39, -22.13]],
  'rio-minas': [['Juiz de Fora', -43.35, -21.76], ['Lavras', -45.00, -21.25], ['Ouro Branco', -43.69, -20.52], ['Ouro Preto', -43.50, -20.39], ['Rio de Janeiro', -43.21, -22.90]],
  'sao-carlos': [['Rio Claro', -47.56, -22.41], ['São Carlos', -47.89, -22.02], ['São José do Rio Preto', -49.38, -20.81]],
  'santa-catarina': [['Florianópolis', -48.55, -27.59], ['Ouro Preto', -43.50, -20.39]],
  'sao-paulo': [['Curitiba', -49.27, -25.43], ['Diadema', -46.62, -23.69], ['Matão', -48.37, -21.60], ['São Paulo', -46.63, -23.55], ['Uberaba', -47.93, -19.75]]
};

const state = {
  lang: localStorage.getItem('ineo-language') === 'en' ? 'en' : 'pt',
  stage: 'structure',
  region: 0,
  network: null,
  networkQuery: '',
  networkLoading: true,
  paused: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  publications: [],
  researchers: [],
  syncGeneratedAt: null,
  syncUnresolved: [],
  shownPublications: 16,
  historicalTrend: null,
  trendMode: 'annual',
  trendSelectedYear: null
};

const $ = (selector) => document.querySelector(selector);
const t = (key) => translations[state.lang][key] ?? key;

function setLanguage(lang) {
  if (!translations[lang]) return;
  state.lang = lang;
  localStorage.setItem('ineo-language', lang);
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  const page = document.body.dataset.page ?? 'home';
  const titleKey = page === 'home' ? 'pageTitle' : `${page}PageTitle`;
  const descriptionKey = page === 'home' ? 'pageDescription' : `${page}PageDescription`;
  document.title = t(titleKey);
  const descriptionMeta = $('meta[name="description"]');
  if (descriptionMeta) descriptionMeta.content = t(descriptionKey);
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(node => { node.innerHTML = t(node.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => { node.placeholder = t(node.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-aria]').forEach(node => { node.setAttribute('aria-label', t(node.dataset.i18nAria)); });
  document.querySelectorAll('[data-i18n-alt]').forEach(node => { node.alt = t(node.dataset.i18nAlt); });
  document.querySelectorAll('[data-i18n-svg]').forEach(node => { node.textContent = t(node.dataset.i18nSvg); });
  document.querySelectorAll('[data-lang]').forEach(button => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  if ($('#science-visual')) { updateStage(state.stage); updateMotionLabel(); }
  if ($('#network-list')) renderRegions();
  if ($('#publication-results')) renderPublications();
  if ($('#trend-chart')) renderTrend();
  window.dispatchEvent(new CustomEvent('ineo:language', { detail: { lang } }));
}

function updateStage(stage, focusTab = false) {
  if (!stages.includes(stage)) return;
  state.stage = stage;
  $('#science-visual').dataset.stage = stage;
  const mapping = { structure: 'Structure', charge: 'Charge', device: 'Device' };
  $('#stage-title').textContent = t(`stage${mapping[stage]}Title`);
  $('#stage-description').textContent = t(`stage${mapping[stage]}Desc`);
  $('#panel-step').textContent = `${String(stages.indexOf(stage) + 1).padStart(2, '0')} / 03`;
  stages.forEach(item => {
    const button = $(`#tab-${item}`);
    const active = item === stage;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    if (active && focusTab) button.focus();
  });
  $('#science-caption').setAttribute('aria-labelledby', `tab-${stage}`);
}

function updateMotionLabel() {
  $('#science-visual').classList.toggle('is-paused', state.paused);
  const button = $('#motion-toggle');
  button.textContent = t(state.paused ? 'resumeMotion' : 'pauseMotion');
  button.setAttribute('aria-pressed', String(state.paused));
}

function renderRegions() {
  const list = $('#network-list');
  list.replaceChildren();
  const query = normalize(state.networkQuery);
  const roster = state.network?.researchers ?? [];
  regionNames.forEach((region, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'network-item' + (index === state.region ? ' is-selected' : '');
    const label = document.createElement('span');
    label.className = 'network-item-label';
    label.textContent = region[state.lang];
    const count = document.createElement('span');
    count.className = 'network-item-count';
    const matching = roster.filter(person => person.hub === region.id &&
      (!query || normalize(`${person.name} ${person.institution} ${person.unit ?? ''} ${person.state}`).includes(query)));
    count.textContent = state.network ? String(matching.length).padStart(2, '0') : '··';
    button.classList.toggle('has-no-matches', Boolean(query && !matching.length));
    button.append(label, count);
    button.setAttribute('aria-pressed', String(index === state.region));
    button.addEventListener('click', () => { state.region = index; renderRegions(); });
    list.appendChild(button);
  });
  const selected = regionNames[state.region];
  const people = roster.filter(person => person.hub === selected.id);
  const states = [...new Set(people.map(person => person.state))].sort();
  renderRegionDetail(selected, people, states);
  renderNetworkMap(selected.id, states);
}

function renderNetworkStats() {
  if (!state.network) return;
  $('#network-total-people').textContent = String(state.network.researchers.length);
  $('#network-total-hubs').textContent = String(regionNames.length);
  $('#network-hub-count').textContent = String(regionNames.length).padStart(2, '0');
  $('#network-total-institutions').textContent = String(new Set(state.network.researchers.map(person => person.institution)).size);
}

function renderRegionDetail(selected, people, states) {
  const detail = $('#network-detail');
  detail.replaceChildren();
  const filtered = people.filter(person => !state.networkQuery ||
    normalize(`${person.name} ${person.institution} ${person.unit ?? ''} ${person.state}`).includes(normalize(state.networkQuery)));
  const kicker = document.createElement('small');
  kicker.textContent = t('networkDetailKicker');
  const title = document.createElement('h3');
  title.textContent = selected[state.lang];
  detail.append(kicker, title);
  const coordination = document.createElement('div');
  coordination.className = 'network-coordination';
  const coordinationTitle = document.createElement('h4');
  coordinationTitle.textContent = t('networkRegionalCoordination');
  const coordinatorList = document.createElement('ul');
  for (const name of regionalCoordinators[selected.id]) {
    const coordinator = document.createElement('li');
    coordinator.textContent = name;
    coordinatorList.append(coordinator);
  }
  coordination.append(coordinationTitle, coordinatorList);
  detail.append(coordination);
  if (!state.network) {
    const message = document.createElement('p');
    message.textContent = state.networkLoading ? t('networkDetailDesc') : t('networkLoadError');
    detail.append(message);
    return;
  }

  const institutions = [...new Set(people.map(person => person.institution))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const summary = document.createElement('div');
  summary.className = 'network-detail-summary';
  for (const [count, label] of [[people.length, 'networkPeople'], [institutions.length, 'networkInstitutions'], [states.length, 'networkStates']]) {
    const metric = document.createElement('div');
    const number = document.createElement('strong');
    number.textContent = count;
    const caption = document.createElement('span');
    caption.textContent = t(label);
    metric.append(number, caption);
    summary.append(metric);
  }
  detail.append(summary);

  const directory = document.createElement('div');
  directory.className = 'network-directory';
  const heading = document.createElement('h4');
  heading.textContent = t('networkDirectoryTitle');
  const resultCount = document.createElement('p');
  resultCount.className = 'network-directory-count';
  resultCount.setAttribute('role', 'status');
  resultCount.textContent = t('networkDirectoryCount').replace('{shown}', filtered.length).replace('{total}', people.length);
  directory.append(heading, resultCount);

  const scroll = document.createElement('div');
  scroll.className = 'network-member-scroll';
  scroll.tabIndex = 0;
  scroll.setAttribute('role', 'region');
  scroll.setAttribute('aria-label', t('networkDirectoryTitle'));
  if (!filtered.length) {
    const empty = document.createElement('p');
    empty.className = 'network-empty';
    empty.textContent = t('networkNoResults');
    scroll.append(empty);
  } else {
    const collator = new Intl.Collator(state.lang === 'pt' ? 'pt-BR' : 'en', { sensitivity: 'base' });
    const names = [...filtered].sort((a, b) => collator.compare(a.name, b.name));
    const groups = new Map();
    for (const person of names) {
      if (!groups.has(person.institution)) groups.set(person.institution, []);
      groups.get(person.institution).push(person);
    }
    for (const institution of [...groups.keys()].sort(collator.compare)) {
      const group = document.createElement('section');
      group.className = 'network-institution-group';
      const label = document.createElement('h5');
      label.textContent = institution;
      const number = document.createElement('span');
      number.textContent = groups.get(institution).length;
      label.append(number);
      const members = document.createElement('ul');
      for (const person of groups.get(institution)) {
        const member = document.createElement('li');
        const name = document.createElement('span');
        name.textContent = person.name;
        const stateCode = document.createElement('span');
        stateCode.className = 'network-member-state';
        stateCode.textContent = person.state;
        member.append(name, stateCode);
        members.append(member);
      }
      group.append(label, members);
      scroll.append(group);
    }
  }
  directory.append(scroll);
  detail.append(directory);
}

async function loadNetwork() {
  try {
    const response = await fetch('content/network.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Roster HTTP ${response.status}`);
    const data = await response.json();
    if (data.schemaVersion !== 1 || !Array.isArray(data.researchers) ||
      !data.researchers.every(person => typeof person.name === 'string' &&
        typeof person.institution === 'string' && /^[A-Z]{2}$/.test(person.state) &&
        regionNames.some(hub => hub.id === person.hub))) throw new Error('Invalid network roster');
    state.network = data;
    renderNetworkStats();
  } catch (error) {
    console.warn('Network directory unavailable:', error);
  } finally {
    state.networkLoading = false;
    renderRegions();
  }
}

function renderNetworkMap(hub, states) {
  const markers = $('#home-map-pins');
  if (!markers) return;
  const activeStates = new Set(states);
  const stateLabel = $('#network-map-states');
  if (stateLabel) {
    if (states.length) {
      stateLabel.textContent = `${t('networkStateLabel')}: ${states.join(' · ')}`;
    } else {
      const message = state.networkLoading ? 'networkMapLoading' : state.network ? 'networkMapEmpty' : 'networkLoadError';
      stateLabel.textContent = t(message);
    }
  }
  document.querySelectorAll('.home-map-state').forEach(path => {
    path.classList.toggle('is-highlighted', activeStates.has(path.dataset.uf));
  });
  markers.replaceChildren();
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = (tag, attrs) => {
    const node = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    return node;
  };
  const cityList = $('#network-map-cities');
  cityList.replaceChildren();
  const pinHeads = [];
  networkMapCities[hub].forEach(([city, lon, lat], index) => {
    const x = 100 + (lon + 73.9856) * 18.4;
    const y = 50 + (5.2673 - lat) * 18.4;
    let headY = -24;
    while (pinHeads.some(([prevX, prevY]) => Math.hypot(x - prevX, y + headY - prevY) < 30)) headY -= 30;
    pinHeads.push([x, y + headY]);
    const item = document.createElement('li');
    item.textContent = city;
    cityList.append(item);
    const marker = svg('g', { class: 'home-map-pin', transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` });
    const glyph = svg('g', { class: 'home-map-pin-glyph', style: `animation-delay:${index * 140}ms` });
    glyph.append(
      svg('circle', { class: 'home-map-pin-wave', cx: 0, cy: 0, r: 16 }),
      svg('circle', { class: 'home-map-pin-anchor', cx: 0, cy: 0, r: 7 }),
      svg('line', { x1: 0, y1: -7, x2: 0, y2: headY, class: 'home-map-pin-stem' }),
      svg('circle', { class: 'home-map-pin-head', cx: 0, cy: headY, r: 14 })
    );
    const label = svg('text', { class: 'home-map-pin-label', x: 0, y: headY, 'text-anchor': 'middle', 'dominant-baseline': 'central' });
    label.textContent = String(index + 1);
    const title = svg('title', {});
    title.textContent = city;
    marker.append(title);
    glyph.append(label);
    marker.append(glyph);
    markers.append(marker);
  });
}

function normalize(text) {
  return String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function renderPublicationOptions() {
  const years = [...new Set(state.publications.map(item => Number(item.year)).filter(Number.isFinite))].sort((a, b) => b - a);
  const yearSelect = $('#publication-year');
  const researcherSelect = $('#publication-researcher');
  const previousYear = yearSelect.value;
  const previousResearcher = researcherSelect.value;
  yearSelect.replaceChildren(new Option(t('catalogAllYears'), 'all'));
  researcherSelect.replaceChildren(new Option(t('catalogAllResearchers'), 'all'));
  years.forEach(year => yearSelect.add(new Option(String(year), String(year))));
  state.researchers.forEach(person => researcherSelect.add(new Option(`${person.name} · ${person.institution}`, person.orcid)));
  yearSelect.value = years.some(year => String(year) === previousYear) ? previousYear : 'all';
  researcherSelect.value = state.researchers.some(person => person.orcid === previousResearcher) ? previousResearcher : 'all';
}

function renderPublications() {
  renderPublicationOptions();
  const query = normalize($('#publication-search').value.trim());
  const year = $('#publication-year').value;
  const researcher = $('#publication-researcher').value;
  const peopleByOrcid = new Map(state.researchers.map(person => [person.orcid, person.name]));
  const records = state.publications.filter(item => {
    const selected = (item.matchedResearchers ?? []).map(orcid => peopleByOrcid.get(orcid) ?? '').join(' ');
    const matchText = normalize([item.title, ...(item.authors ?? []), item.doi, item.topic, selected].join(' ')).includes(query);
    return matchText && (year === 'all' || String(item.year) === year)
      && (researcher === 'all' || (item.matchedResearchers ?? []).includes(researcher));
  });
  records.sort((a, b) => Number(b.year) - Number(a.year) || String(b.date ?? '').localeCompare(String(a.date ?? '')) || a.title.localeCompare(b.title));
  const container = $('#publication-results');
  container.replaceChildren();
  const format = (key, fields) => t(key).replace(/\{(\w+)\}/g, (_, name) => String(fields[name] ?? ''));
  const count = $('#publication-status');
  const date = state.syncGeneratedAt ? new Date(state.syncGeneratedAt) : null;
  const dateLabel = date && Number.isFinite(date.getTime())
    ? format('catalogUpdated', { date: date.toLocaleDateString(state.lang === 'pt' ? 'pt-BR' : 'en-US') }) : '';
  count.textContent = [format('catalogCount', { shown: Math.min(records.length, state.shownPublications), total: records.length }), dateLabel,
    state.syncUnresolved.length ? t('catalogPartial') : ''].filter(Boolean).join(' · ');
  const more = $('#publication-load-more');
  more.hidden = records.length <= state.shownPublications;
  more.parentElement.hidden = more.hidden;
  if (!records.length) {
    const empty = document.createElement('div');
    empty.className = 'publication-empty';
    const icon = document.createElement('div');
    icon.className = 'publication-empty-symbol';
    icon.textContent = '⌕';
    icon.setAttribute('aria-hidden', 'true');
    const title = document.createElement('h3');
    title.textContent = t(state.publications.length ? 'catalogNoMatchTitle' : 'catalogEmptyTitle');
    const detail = document.createElement('p');
    detail.textContent = t(state.publications.length ? 'catalogNoMatchDesc' : 'catalogEmptyDesc');
    empty.append(icon, title, detail);
    container.appendChild(empty);
    return;
  }
  const countsByYear = new Map();
  records.forEach(item => countsByYear.set(item.year, (countsByYear.get(item.year) ?? 0) + 1));
  const visible = records.slice(0, state.shownPublications);
  const years = new Map();
  visible.forEach(item => {
    if (!years.has(item.year)) years.set(item.year, []);
    years.get(item.year).push(item);
  });
  for (const [publicationYear, group] of years) {
    const section = document.createElement('section');
    section.className = 'publication-year-group';
    section.setAttribute('aria-label', String(publicationYear));
    const heading = document.createElement('h3');
    heading.className = 'publication-year-heading';
    heading.append(document.createTextNode(String(publicationYear)));
    const total = document.createElement('span');
    total.textContent = format('catalogYearCount', { count: countsByYear.get(publicationYear) });
    heading.append(total);
    section.append(heading);
    for (const item of group) {
    const article = document.createElement('article');
    article.className = 'publication-item';
    const meta = document.createElement('p');
    meta.className = 'publication-meta';
    meta.textContent = [item.journal, item.topic].filter(Boolean).join(' · ');
    const title = document.createElement('h4');
    title.textContent = item.title;
    const authors = document.createElement('p');
    const names = item.authors ?? [];
    authors.textContent = names.slice(0, 7).join(', ') + (names.length > 7 ? ' et al.' : '');
    const badge = document.createElement('span');
    badge.className = 'publication-source-badge';
    badge.textContent = t(item.verified === true ? 'catalogCuratedBadge' : 'catalogAutoBadge');
    article.append(meta, title, authors, badge);
    if (item.openAccess) {
      const access = document.createElement('span');
      access.className = 'publication-access-badge';
      access.textContent = t('catalogOpenAccess');
      article.append(access);
    }
    const matched = (item.matchedResearchers ?? []).map(orcid => peopleByOrcid.get(orcid)).filter(Boolean);
    if (matched.length) {
      const related = document.createElement('p');
      related.className = 'publication-matched';
      related.textContent = `${t('catalogMatched')} ${matched.join(', ')}`;
      article.append(related);
    }
    if (typeof item.doi === 'string' && /^10\.\d{4,9}\/.+/.test(item.doi)) {
      const link = document.createElement('a');
      link.href = `https://doi.org/${encodeURI(item.doi)}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = t('catalogRead');
      article.appendChild(link);
    } else if (/^https:\/\/openalex\.org\/W\d+$/.test(item.openalexId ?? '')) {
      const link = document.createElement('a');
      link.href = item.openalexId;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = t('catalogViewOpenAlex');
      article.appendChild(link);
    }
    section.append(article);
    }
    container.append(section);
  }
}

const trendMilestoneYears = new Set([2001, 2010, 2014, 2025]);
let trendLoadingComplete = false;
let trendPlayback = null;

function trendFormat(key, fields) {
  return t(key).replace(/\{(\w+)\}/g, (_, name) => String(fields[name] ?? ''));
}

function stopTrendPlayback() {
  if (trendPlayback !== null) window.clearInterval(trendPlayback);
  trendPlayback = null;
  $('#trend-chart')?.classList.remove('is-playing');
  document.querySelectorAll('.trend-year-bar.is-future').forEach(button => button.classList.remove('is-future'));
  const button = $('#trend-replay');
  if (button) {
    button.textContent = t('trendReplay');
    button.setAttribute('aria-pressed', 'false');
  }
}

function focusTrendYear(year, { announce = false, follow = false } = {}) {
  if (!state.historicalTrend) return;
  const item = state.historicalTrend.years.find(row => row.year === year);
  if (!item) return;
  state.trendSelectedYear = year;
  const formatter = new Intl.NumberFormat(state.lang === 'pt' ? 'pt-BR' : 'en-US');
  $('#trend-focus-year').textContent = String(year);
  $('#trend-focus-annual').textContent = formatter.format(item.count);
  $('#trend-focus-total').textContent = formatter.format(item.cumulative);
  document.querySelectorAll('.trend-year-bar').forEach(button => {
    const selected = Number(button.dataset.year) === year;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
    button.classList.toggle('is-future', $('#trend-chart').classList.contains('is-playing') && Number(button.dataset.year) > year);
    if (selected && follow) {
      const scroll = $('.trend-chart-scroll');
      if (scroll.scrollWidth > scroll.clientWidth) {
        scroll.scrollTo({ left: Math.max(0, button.offsetLeft - scroll.clientWidth / 2), behavior: 'auto' });
      }
    }
  });
  if (announce) $('#trend-feedback').textContent = trendFormat('trendCountLabel', { count: formatter.format(item.count), year });
}

function renderTrend() {
  const chart = $('#trend-chart');
  if (!chart) return;
  chart.replaceChildren();
  const historical = state.historicalTrend;
  $('#trend-feedback').textContent = t(trendLoadingComplete ? 'trendUnavailable' : 'trendLoading');
  document.querySelectorAll('[data-trend-mode]').forEach(button => {
    const selected = button.dataset.trendMode === state.trendMode;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  $('#trend-replay').disabled = !historical;
  $('#trend-replay').textContent = t(trendPlayback ? 'trendStop' : 'trendReplay');
  if (!historical) return;

  const values = historical.years.map(item => state.trendMode === 'annual' ? item.count : item.cumulative);
  const max = Math.max(1, ...values);
  const formatter = new Intl.NumberFormat(state.lang === 'pt' ? 'pt-BR' : 'en-US');
  historical.years.forEach((item, index) => {
    const value = values[index];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'trend-year-bar' + (trendMilestoneYears.has(item.year) ? ' is-milestone' : '');
    button.dataset.year = String(item.year);
    button.setAttribute('aria-label', trendFormat(state.trendMode === 'annual' ? 'trendCountLabel' : 'trendCumulativeCountLabel', { count: formatter.format(value), year: item.year }));
    button.setAttribute('aria-pressed', 'false');
    const track = document.createElement('span'); track.className = 'trend-bar-track';
    const bar = document.createElement('span'); bar.className = 'trend-bar-fill';
    bar.style.height = `${value ? Math.max(2, value / max * 100) : 0}%`;
    bar.style.transitionDelay = `${Math.min(index * 24, 450)}ms`;
    track.append(bar);
    const label = document.createElement('span'); label.className = 'trend-bar-year'; label.textContent = String(item.year);
    const number = document.createElement('span'); number.className = 'trend-bar-number'; number.textContent = formatter.format(value);
    button.append(number, track, label);
    button.addEventListener('click', () => { stopTrendPlayback(); focusTrendYear(item.year, { announce: true }); });
    chart.append(button);
  });
  $('#trend-feedback').textContent = trendFormat('trendReady', { count: formatter.format(historical.total) });
  const selected = historical.years.some(row => row.year === state.trendSelectedYear)
    ? state.trendSelectedYear : historical.years.at(-1).year;
  focusTrendYear(selected);
}

function toggleTrendPlayback() {
  if (trendPlayback !== null) { stopTrendPlayback(); return; }
  if (!state.historicalTrend) return;
  const years = state.historicalTrend.years.map(item => item.year);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    focusTrendYear(years.at(-1), { announce: true });
    return;
  }
  let index = 0;
  $('#trend-chart').classList.add('is-playing');
  focusTrendYear(years[index], { follow: true });
  const button = $('#trend-replay');
  button.textContent = t('trendStop');
  button.setAttribute('aria-pressed', 'true');
  trendPlayback = window.setInterval(() => {
    index++;
    if (index >= years.length) { stopTrendPlayback(); return; }
    focusTrendYear(years[index], { follow: true });
  }, 320);
}

async function loadPublications() {
  const inRenewedPeriod = item => {
    const year = Number(item.year);
    if (!Number.isInteger(year)) return false;
    const date = /^\d{4}-\d{2}-\d{2}$/.test(item.date ?? '') ? item.date : `${year}-01-01`;
    return date >= renewedIneoStartDate;
  };
  const readJson = async file => {
    const response = await fetch(file, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status} ${file}`);
    return response.json();
  };
  const [curatedResult, openalexResult, rosterResult] = await Promise.allSettled([
    readJson('content/publications.json'), readJson('content/openalex.json'), readJson('content/researchers.json')
  ]);
  const curated = curatedResult.status === 'fulfilled' && Array.isArray(curatedResult.value.publications)
    ? curatedResult.value.publications.filter(item => item.verified === true && typeof item.title === 'string' && inRenewedPeriod(item)) : [];
  const openalex = openalexResult.status === 'fulfilled' ? openalexResult.value : {};
  const candidates = Array.isArray(openalex.publications)
    ? openalex.publications.filter(item => item.source === 'openalex' && item.verified === false && typeof item.title === 'string' && inRenewedPeriod(item)) : [];
  if (openalexResult.status === 'rejected') console.warn('OpenAlex catalogue unavailable:', openalexResult.reason);
  const roster = rosterResult.status === 'fulfilled' ? rosterResult.value.researchers : [];
  const currentPeople = new Map((roster ?? []).map(person => [person.orcid, person]));
  state.researchers = (openalex.researchers ?? []).map(person => ({ ...person, ...currentPeople.get(person.orcid) }));
  state.syncGeneratedAt = openalex.generatedAt ?? null;
  state.syncUnresolved = Array.isArray(openalex.unresolved) ? openalex.unresolved : [];
  const historical = openalex.historicalTrend;
  const years = Array.isArray(historical?.years) ? historical.years : [];
  let historicalSum = 0;
  const saneSeries = historical?.periodStart === '2000-01-01' && years.length > 0 &&
    years[0]?.year === 2000 && years.every((row, index) => {
      if (!Number.isInteger(row.count) || row.count < 0) return false;
      historicalSum += row.count;
      return Number.isInteger(row.year) && row.year === 2000 + index && row.cumulative === historicalSum;
    }) && historical.total === historicalSum;
  state.historicalTrend = saneSeries ? historical : null;
  trendLoadingComplete = true;
  if ($('#trend-chart')) renderTrend();
  const curatedKeys = new Set(curated.map(item => item.doi ? `doi:${item.doi.toLowerCase()}` : `openalex:${item.openalexId}`));
  state.publications = [...curated, ...candidates.filter(item => !curatedKeys.has(item.doi ? `doi:${item.doi.toLowerCase()}` : `openalex:${item.openalexId}`))];
  renderPublications();
}

function initNavigation() {
  const toggle = $('#menu-toggle');
  const nav = $('#mobile-nav');
  function closeMenu() {
    nav.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', t('openMenu'));
  }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    nav.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', t(open ? 'closeMenu' : 'openMenu'));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1130) closeMenu(); });

  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.desktop-nav a');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) links.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: '-25% 0px -65% 0px' });
  sections.forEach(section => observer.observe(section));

  let scheduled = false;
  window.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      const page = document.documentElement;
      const max = page.scrollHeight - window.innerHeight;
      $('#reading-progress-bar').style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      scheduled = false;
    });
  }, { passive: true });
}

function initInteractions() {
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  if ($('#network-search')) $('#network-search').addEventListener('input', event => {
    state.networkQuery = event.target.value;
    const query = normalize(state.networkQuery);
    if (state.network && query) {
      const matches = regionNames.map((hub, index) => ({ index, count: state.network.researchers.filter(person =>
        person.hub === hub.id && normalize(`${person.name} ${person.institution} ${person.unit ?? ''} ${person.state}`).includes(query)).length }));
      if (!matches[state.region].count) state.region = matches.find(hub => hub.count > 0)?.index ?? state.region;
    }
    renderRegions();
  });
  const researchCards = document.querySelectorAll('.research-card');
  if (researchCards.length) {
    if ('IntersectionObserver' in window) {
      const researchObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting));
      }, { threshold: 0.12 });
      researchCards.forEach(card => researchObserver.observe(card));
    } else {
      researchCards.forEach(card => card.classList.add('is-visible'));
    }
  }
  document.querySelectorAll('[data-stage-target]').forEach(button => {
    button.addEventListener('click', () => updateStage(button.dataset.stageTarget));
    button.addEventListener('keydown', event => {
      const currentIndex = stages.indexOf(button.dataset.stageTarget);
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        updateStage(stages[(currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + stages.length) % stages.length], true);
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        updateStage(event.key === 'Home' ? stages[0] : stages[stages.length - 1], true);
      }
    });
  });
  if ($('#motion-toggle')) $('#motion-toggle').addEventListener('click', () => { state.paused = !state.paused; updateMotionLabel(); });
  const resetPublicationPage = () => { state.shownPublications = 16; renderPublications(); };
  if ($('#publication-search')) $('#publication-search').addEventListener('input', resetPublicationPage);
  if ($('#publication-year')) $('#publication-year').addEventListener('change', resetPublicationPage);
  if ($('#publication-researcher')) $('#publication-researcher').addEventListener('change', resetPublicationPage);
  if ($('#publication-load-more')) $('#publication-load-more').addEventListener('click', () => {
    state.shownPublications += 16;
    renderPublications();
  });
  document.querySelectorAll('[data-trend-mode]').forEach(button => button.addEventListener('click', () => {
    stopTrendPlayback();
    state.trendMode = button.dataset.trendMode;
    renderTrend();
  }));
  if ($('#trend-replay')) $('#trend-replay').addEventListener('click', toggleTrendPlayback);
  if ($('#trend-chart')) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) $('#trend-chart').classList.add('is-visible');
    }, { threshold: 0.12 });
    observer.observe($('#trend-chart'));
  }
  document.querySelectorAll('.discovery-step').forEach((link, index) => {
    link.addEventListener('click', () => updateStage(stages[index]));
  });
}

$('#current-year').textContent = new Date().getFullYear();
initNavigation();
initInteractions();
setLanguage(state.lang);
if ($('#network-list')) loadNetwork();
if ($('#publication-results')) loadPublications();
