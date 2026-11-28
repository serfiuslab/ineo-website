/* Educational simulations for the INEO Virtual Laboratory.
 * All four models are qualitative and intentionally not calibrated to real devices.
 */

const labTranslations = {
  pt: {
    eyebrow: 'INEO · LABORATÓRIO VIRTUAL',
    heroTitle: 'A ciência fica mais clara <em>quando você experimenta.</em>',
    heroLead: 'Explore orbitais e conjugação, acenda um OLED, investigue uma célula solar e observe como um biossensor responde. Mude os parâmetros, faça previsões e descubra a física por trás de cada fenômeno.',
    start: 'Começar a investigar', backResearch: 'Conhecer a pesquisa do INEO',
    heroNote: 'Experiências educativas e qualitativas. Nenhum resultado é uma medição ou diagnóstico real.',
    pauseMotion: 'Pausar animações', resumeMotion: 'Retomar animações',
    artCaption: 'MOLÉCULAS · DISPOSITIVOS · IMPACTO', oledIndex: 'EXPERIMENTO 01 · OLED', solarIndex: 'EXPERIMENTO 02 · OPV', sensorIndex: 'EXPERIMENTO 03 · BIOSENSOR',
    chooseLabel: 'ESCOLHA SUA INVESTIGAÇÃO', chooseTitle: 'Quatro fenômenos. Muitas perguntas.',
    chooseDescription: 'Cada experimento possui controles, uma pergunta para testar e uma explicação para aprofundar.',
    oledShort: 'Produzir luz', solarShort: 'Captar luz', sensorShort: 'Detectar moléculas', conjShort: 'Explorar orbitais', openExperiment: 'Abrir experimento',
    oledTitle: 'Como eletricidade pode produzir luz?',
    oledIntro: 'Em um OLED, cargas elétricas injetadas nas camadas orgânicas podem se recombinar e formar estados excitados que emitem luz.',
    optoelectronics: 'OPTOELETRÔNICA', deviceView: 'VISUALIZAÇÃO DO DISPOSITIVO', schematic: 'ESQUEMA CONCEITUAL',
    oledVisualTitle: 'OLED de camadas orgânicas entre dois eletrodos',
    oledVisualDesc: 'Ilustração de cargas opostas atravessando uma camada orgânica e de fótons emitidos acima de um limiar ilustrativo dependente do emissor e dos contatos.',
    upperContact: 'ELETRODO SUPERIOR', lowerContact: 'ELETRODO INFERIOR', organicLayer: 'MATERIAL ORGÂNICO',
    transparentContact: 'CONTATO TRANSPARENTE', photoactiveLayer: 'CAMADA FOTOATIVA', collectingContact: 'CONTATO COLETOR',
    notToScale: 'Ilustração simplificada · sem escala', emissionLabel: 'Emissão luminosa ilustrativa',
    emissionMeterAria: 'Intensidade luminosa relativa', controlPanel: 'PAINEL DE CONTROLE', voltage: 'Tensão aplicada',
    emissionColor: 'Material emissor (cor)', blue: 'Azul', green: 'Verde', red: 'Vermelho',
    oledContactLabel: 'Alinhamento energético nos contatos', oledContactStandard: 'Intermediário', oledContactFavorable: 'Favorável à injeção', oledContactDifficult: 'Barreira de injeção elevada',
    oledWavelength: 'Comprimento de onda', oledPhotonEnergy: 'Energia do fóton', oledOnset: 'Limiar do modelo',
    oledGraphTitle: 'EMISSÃO RELATIVA × TENSÃO', oledGraphAria: 'Curvas ilustrativas de intensidade em função da tensão para três emissores, considerando a condição de injeção selecionada',
    observation: 'O QUE VOCÊ OBSERVA', reset: 'Reiniciar experimento', challenge: 'DESAFIO PARA INVESTIGAR',
    oledChallenge: 'Fixe a tensão e troque o material emissor. Depois mantenha a cor e altere o alinhamento dos contatos. O que mudou?',
    understand: 'Entenda o fenômeno',
    oledExplanation: 'A cor depende da energia da transição emissiva, relacionada ao comprimento de onda (E ≈ 1240/λ em eV e nm). A função trabalho dos eletrodos e o alinhamento com os níveis eletrônicos orgânicos afetam a barreira de injeção. Neste modelo, material e contatos alteram separadamente a curva de emissão. Limiares e intensidades são apenas didáticos: não são medidas, valores universais nem uma relação exata qV = E do fóton.',
    solarTitle: 'Como transformar luz em eletricidade?',
    solarIntro: 'Uma célula solar orgânica absorve luz e pode converter parte da energia recebida em cargas elétricas coletáveis nos contatos.',
    solarEnergy: 'ENERGIA SOLAR',
    solarVisualTitle: 'Célula solar orgânica iluminada',
    solarVisualDesc: 'Fótons atingem o material orgânico, geram excitações e cargas são separadas e transportadas até os eletrodos de coleta.',
    collectionLabel: 'Sinal coletado ilustrativo', collectionMeterAria: 'Sinal relativo coletado',
    illumination: 'Iluminação relativa', collection: 'Coleta de cargas ilustrativa',
    solarChallenge: 'E se houver muita luz, mas poucos portadores de carga chegarem aos eletrodos? Experimente os dois controles.',
    solarExplanation: 'Depois da absorção de fótons, a separação dos estados excitados, o transporte e a coleta de cargas competem com processos de perda. Este modelo mostra qualitativamente duas dependências, sem calcular eficiência de conversão de potência, corrente real ou resposta espectral.',
    sensorTitle: 'Como detectar o que não conseguimos ver?',
    sensorIntro: 'Um biossensor reúne um elemento de reconhecimento e um transdutor. Quando há interação com uma substância de interesse, seu sinal pode mudar.',
    healthEnvironment: 'SAÚDE E AMBIENTE', surfaceView: 'SUPERFÍCIE DO SENSOR',
    sensorVisualTitle: 'Alvos moleculares sobre a superfície de um biossensor',
    sensorVisualDesc: 'Partículas da amostra aparecem na solução, algumas se ligam aos receptores quando há reconhecimento compatível e uma barra ilustra a resposta do sensor.',
    sensorGraphAria: 'Curva ilustrativa da resposta do sensor em função da concentração',
    responseCurve: 'RESPOSTA RELATIVA × CONCENTRAÇÃO', concentration: 'Concentração relativa do alvo',
    recognition: 'Elemento de reconhecimento', matching: 'Compatível com o alvo', nonmatching: 'Não compatível',
    responseSignal: 'Sinal relativo (unidades arbitrárias)',
    sensorChallenge: 'O que acontece quando aumentamos a concentração, mas o receptor não reconhece o alvo? Compare os dois casos.',
    sensorExplanation: 'A curva didática usa uma função saturante simples, inspirada em modelos de ocupação de sítios. A resposta de sensores reais depende de afinidade, interferentes, ruído, arquitetura e calibração. O gráfico não representa limite de detecção nem desempenho de diagnóstico.',
    conjIndex: 'EXPERIMENTO 04 · CONJUGAÇÃO', conjTitle: 'Como a geometria muda a comunicação entre orbitais?',
    conjIntro: 'Em uma cadeia conjugada, carbonos sp² possuem orbitais p não hibridizados que podem se sobrepor. Explore o tamanho do segmento, a geometria cis/trans, a torção e o efeito de um sítio sp³.',
    conjChip: 'ESTRUTURA ELETRÔNICA', conjView: 'CADEIA E ORBITAIS',
    conjVisualTitle: 'Cadeia de carbonos e orbitais p',
    conjVisualDesc: 'Os lobos azuis e verdes representam fases opostas de orbitais p; pontes luminosas ilustram sobreposição entre sítios sp². Um carbono sp³ aparece com orbitais sigma de geometria tetraédrica projetada.',
    conjScaleNote: 'Representação orbital esquemática · sem escala',
    conjLegendP: 'Fases do orbital p (sp²)', conjLegendSigma: 'Orbitais σ (sp³)', conjLegendOverlap: 'Sobreposição π ilustrativa',
    conjLevelsTitle: 'SEPARAÇÃO ENTRE NÍVEIS π / π*', conjLevelsNote: 'Diagrama qualitativo: a distância não corresponde a um gap medido.', conjLevelsAria: 'Separação qualitativa entre níveis ocupados e desocupados',
    conjScoreLabel: 'Indicador didático de conjugação relativa', conjMeterAria: 'Índice didático de conjugação',
    conjLengthLabel: 'Carbonos no segmento', conjGeometryLabel: 'Geometria da cadeia', conjTrans: 'Trans', conjCis: 'Cis',
    conjHybridLabel: 'Hibridização no segmento', conjAllSp2: 'Todos os sítios sp²', conjOneSp3: 'Um sítio sp³ (interrupção)',
    conjTwistLabel: 'Torção entre fragmentos', conjSegmentLabel: 'Maior sequência sp²', conjIndexLabel: 'Índice didático',
    conjStatusLow: 'Fragmentada', conjStatusMedium: 'Parcial', conjStatusHigh: 'Estendida',
    conjObsSp3: 'O carbono sp³ interrompe a sequência de orbitais p contíguos. Os lobos orbitais deste sítio são substituídos por uma representação σ tetraédrica.',
    conjObsTwist: 'A torção reduz a sobreposição π na projeção didática. Em materiais reais, a relação entre torção e conjugação depende de outros detalhes eletrônicos e estruturais.',
    conjObsPlanar: 'Com sítios sp² vizinhos e pouca torção, os orbitais p conseguem se sobrepor ao longo da cadeia. A extensão de conjugação ilustrativa aumenta com o segmento.',
    conjObsIsomer: 'A geometria cis/trans muda a disposição dos substituintes, mas não recebe uma classificação universal de maior ou menor conjugação neste modelo.',
    conjChallenge: 'Compare cis e trans sem tocar nos outros controles. Depois acrescente um carbono sp³ ou torça a cadeia. Qual mudança realmente interrompe os orbitais p contíguos?',
    conjExplanation: 'Um carbono sp² forma ligações σ com orbitais híbridos no plano e mantém um orbital p não hibridizado, que pode participar da conjugação π. Um carbono saturado sp³ apresenta ligações σ aproximadamente tetraédricas e interrompe esse caminho π simples. A geometria cis/trans descreve a disposição ao redor de uma dupla ligação: ambas as formas podem ser conjugadas. A torção tende a reduzir a sobreposição de orbitais p vizinhos, mas os efeitos reais dependem da estrutura e do material. O indicador e a distância π/π* são analogias qualitativas, não cálculos de orbitais moleculares, gaps ou espectros. Os controles comparam estruturas hipotéticas, não simulam uma reação de isomerização.',
    conjReadMore: 'Leitura científica: polímeros conjugados e isomeria',
    notebookKicker: 'MODO INVESTIGAÇÃO', notebookTitle: 'Seu caderno de cientista',
    notebookLead: 'Escreva uma hipótese, registre dois cenários e compare os resultados antes de concluir.',
    notebookHypothesis: 'MINHA HIPÓTESE', notebookHypothesisHint: 'O que eu acho que vai acontecer?',
    notebookTrials: 'REGISTRE DOIS TESTES', notebookTrialHint: 'Ajuste os controles acima e salve o cenário A. Mude apenas uma variável, se possível, e salve o cenário B.',
    notebookTrialA: 'Cenário A', notebookTrialB: 'Cenário B', notebookCaptureA: 'Registrar A', notebookCaptureB: 'Registrar B',
    notebookEmpty: 'Ainda não registrado. Configure o experimento e use o botão acima.', notebookResponse: 'Resposta ilustrativa',
    notebookCompareEmpty: 'Registre A e B para comparar a mudança na resposta do modelo.',
    notebookComparison: 'Diferença B − A:', notebookUnchanged: 'Nenhum controle foi alterado.',
    notebookSingleChange: 'Só uma variável foi alterada:', notebookMultipleChanges: 'Mais de uma variável mudou. Para isolar uma causa, altere apenas uma por vez.',
    notebookConclusion: 'MINHA CONCLUSÃO', notebookConclusionHint: 'A hipótese foi confirmada? O que este modelo não consegue explicar?',
    notebookDownload: 'Baixar relatório (.txt)', notebookClear: 'Limpar caderno',
    notebookPrivacy: 'As anotações ficam nesta página enquanto ela estiver aberta. O relatório é gerado no seu dispositivo, sem enviar respostas ao INEO. Os valores são ilustrativos.',
    notebookReportTitle: 'INEO | Caderno de investigação', notebookNotWritten: '(não preenchido)',
    notebookModelNotice: 'Simulação qualitativa, sem medições reais. Não usar como dado experimental.',
    teacherKicker: 'PARA ALUNOS E PROFESSORES', teacherTitle: 'Leve a investigação <em>para a sala de aula.</em>',
    teacherDescription: 'Comece com uma previsão, varie um parâmetro por vez, registre observações e discuta onde o modelo simplificado deixa de representar um dispositivo real. Os controles também funcionam com teclado e em celulares.',
    teacherStep1: 'Formule uma hipótese', teacherStep2: 'Teste os controles', teacherStep3: 'Compare e explique',
    scienceDisclaimer: 'Estas simulações são recursos didáticos qualitativos desenvolvidos para divulgação científica. Valores, curvas, limiares, seletividade e trajetórias são ilustrativos, não medições do INEO nem previsões validadas para dispositivos reais.',
    readResearch: 'Explorar publicações dos pesquisadores',
    statusNone: 'Sem resposta', statusLow: 'Baixa', statusMedium: 'Moderada', statusHigh: 'Alta',
    solarStatusMedium: 'Moderado', solarStatusLow: 'Baixo', solarStatusHigh: 'Alto',
    oledOff: 'A tensão está abaixo do limiar ilustrativo. O material não emite luz, e o desenho permanece apagado.',
    oledCarriersOnly: 'O modelo indica início de injeção de cargas, mas ainda sem emissão luminosa visível. Injeção e emissão não são o mesmo fenômeno.',
    oledWeak: 'Surge emissão fraca. Troque o material ou os contatos sem alterar a tensão para comparar o resultado.',
    oledBright: 'A emissão aumenta no modelo. Materiais emissores e barreiras de injeção mudam a resposta; os valores não representam OLEDs reais.',
    solarDark: 'Sem iluminação, este modelo não gera sinal fotovoltaico.',
    solarNoCollection: 'Há iluminação, mas a coleta foi ajustada para zero. Sem cargas coletadas, o sinal externo permanece nulo.',
    solarWeak: 'O sinal depende tanto da luz disponível quanto da capacidade de separar e coletar cargas.',
    solarStrong: 'Com iluminação e coleta favoráveis, a resposta ilustrativa aumenta. Isso não equivale à eficiência real da célula.',
    sensorAbsent: 'Com concentração zero, o modelo mostra apenas seu sinal de fundo ilustrativo.',
    sensorWrong: 'A resposta muda pouco porque o elemento de reconhecimento foi definido como não compatível com o alvo.',
    sensorCorrect: 'Aumentar a concentração eleva a ocupação dos receptores e aproxima a resposta de uma saturação ilustrativa.'
  },
  en: {
    eyebrow: 'INEO · VIRTUAL LABORATORY',
    heroTitle: 'Science makes more sense <em>when you experiment.</em>',
    heroLead: 'Explore orbitals and conjugation, light up an OLED, investigate a solar cell and observe how a biosensor responds. Change parameters, make predictions and uncover the physics of each phenomenon.',
    start: 'Start investigating', backResearch: 'Explore INEO research',
    heroNote: 'Educational, qualitative experiences. No result is a real measurement or diagnosis.',
    pauseMotion: 'Pause animations', resumeMotion: 'Resume animations',
    artCaption: 'MOLECULES · DEVICES · IMPACT', oledIndex: 'EXPERIMENT 01 · OLED', solarIndex: 'EXPERIMENT 02 · OPV', sensorIndex: 'EXPERIMENT 03 · BIOSENSOR',
    chooseLabel: 'CHOOSE AN INVESTIGATION', chooseTitle: 'Four phenomena. Many questions.',
    chooseDescription: 'Each experiment includes controls, a testable question and an explanation for deeper learning.',
    oledShort: 'Make light', solarShort: 'Harvest light', sensorShort: 'Detect molecules', conjShort: 'Explore orbitals', openExperiment: 'Open experiment',
    oledTitle: 'How can electricity produce light?',
    oledIntro: 'In an OLED, electrical charges injected into organic layers may recombine to form excited states that emit light.',
    optoelectronics: 'OPTOELECTRONICS', deviceView: 'DEVICE VIEW', schematic: 'CONCEPTUAL SCHEMATIC',
    oledVisualTitle: 'OLED with organic layers between two electrodes',
    oledVisualDesc: 'Opposite charges move through an organic layer and photons appear above an illustrative threshold depending on the emitter and contacts.',
    upperContact: 'UPPER ELECTRODE', lowerContact: 'LOWER ELECTRODE', organicLayer: 'ORGANIC MATERIAL',
    transparentContact: 'TRANSPARENT CONTACT', photoactiveLayer: 'PHOTOACTIVE LAYER', collectingContact: 'COLLECTING CONTACT',
    notToScale: 'Simplified illustration · not to scale', emissionLabel: 'Illustrative light emission',
    emissionMeterAria: 'Relative light intensity', controlPanel: 'CONTROL PANEL', voltage: 'Applied voltage',
    emissionColor: 'Emitting material (color)', blue: 'Blue', green: 'Green', red: 'Red',
    oledContactLabel: 'Energy-level alignment at contacts', oledContactStandard: 'Intermediate', oledContactFavorable: 'Favorable for injection', oledContactDifficult: 'High injection barrier',
    oledWavelength: 'Wavelength', oledPhotonEnergy: 'Photon energy', oledOnset: 'Model onset',
    oledGraphTitle: 'RELATIVE EMISSION × VOLTAGE', oledGraphAria: 'Illustrative intensity versus voltage curves for three emitters with the selected charge injection condition',
    observation: 'WHAT YOU OBSERVE', reset: 'Reset experiment', challenge: 'INVESTIGATION CHALLENGE',
    oledChallenge: 'Keep the voltage fixed and change the emitter. Then keep the color and change contact alignment. What changes?',
    understand: 'Understand the phenomenon',
    oledExplanation: 'Color depends on the energy of the emissive transition, related to wavelength (E ≈ 1240/λ with eV and nm). Electrode work functions and alignment with organic energy levels influence charge injection barriers. Here, emitter and contacts independently change the illustrative emission curve. Thresholds and intensities are educational examples, not measurements, universal values or an exact qV = photon energy relationship.',
    solarTitle: 'How can light become electricity?',
    solarIntro: 'An organic solar cell absorbs light and may convert some of the received energy into electrical charges that can be collected at its contacts.',
    solarEnergy: 'SOLAR ENERGY',
    solarVisualTitle: 'Illuminated organic solar cell',
    solarVisualDesc: 'Photons reach the organic material, generate excitations, and charges separate and move towards collecting electrodes.',
    collectionLabel: 'Illustrative collected signal', collectionMeterAria: 'Relative collected signal',
    illumination: 'Relative illumination', collection: 'Illustrative charge collection',
    solarChallenge: 'What if there is plenty of light but very few charge carriers reach the electrodes? Try both controls.',
    solarExplanation: 'After photons are absorbed, excited-state separation, charge transport and collection compete with loss processes. This model qualitatively shows two dependencies; it does not calculate real power conversion efficiency, current or spectral response.',
    sensorTitle: 'How can we detect what we cannot see?',
    sensorIntro: 'A biosensor combines a recognition element with a transducer. When it interacts with a substance of interest, its signal may change.',
    healthEnvironment: 'HEALTH AND ENVIRONMENT', surfaceView: 'SENSOR SURFACE',
    sensorVisualTitle: 'Target molecules above a biosensor surface',
    sensorVisualDesc: 'Sample particles appear in the solution and some bind to receptors when recognition is compatible, with an illustrative response curve.',
    sensorGraphAria: 'Illustrative sensor response curve versus concentration',
    responseCurve: 'RELATIVE RESPONSE × CONCENTRATION', concentration: 'Relative target concentration',
    recognition: 'Recognition element', matching: 'Matches the target', nonmatching: 'Does not match',
    responseSignal: 'Relative signal (arbitrary units)',
    sensorChallenge: 'What happens when concentration increases but the receptor does not recognize the target? Compare both cases.',
    sensorExplanation: 'The educational curve uses a simple saturating function inspired by site-occupancy models. Real sensor responses depend on affinity, interferents, noise, architecture and calibration. The curve does not represent detection limits or diagnostic performance.',
    conjIndex: 'EXPERIMENT 04 · CONJUGATION', conjTitle: 'How does molecular geometry change orbital communication?',
    conjIntro: 'In a conjugated chain, sp² carbon atoms retain unhybridized p orbitals that may overlap. Explore chain length, cis/trans geometry, twist and the effect of an sp³ site.',
    conjChip: 'ELECTRONIC STRUCTURE', conjView: 'CHAIN AND ORBITALS',
    conjVisualTitle: 'Carbon chain and p orbitals',
    conjVisualDesc: 'Blue and green lobes indicate opposite phases of p orbitals. Glowing bridges illustrate overlap between sp² sites; one sp³ carbon is shown using a projected tetrahedral sigma-bond arrangement.',
    conjScaleNote: 'Schematic orbital representation · not to scale',
    conjLegendP: 'p orbital phases (sp²)', conjLegendSigma: 'σ orbitals (sp³)', conjLegendOverlap: 'Illustrative π overlap',
    conjLevelsTitle: 'SEPARATION BETWEEN π / π* LEVELS', conjLevelsNote: 'Qualitative diagram: the spacing is not a measured gap.', conjLevelsAria: 'Qualitative separation between occupied and unoccupied levels',
    conjScoreLabel: 'Illustrative relative conjugation indicator', conjMeterAria: 'Illustrative conjugation index',
    conjLengthLabel: 'Carbons in the segment', conjGeometryLabel: 'Chain geometry', conjTrans: 'Trans', conjCis: 'Cis',
    conjHybridLabel: 'Hybridization along the segment', conjAllSp2: 'All sp² sites', conjOneSp3: 'One sp³ site (interruption)',
    conjTwistLabel: 'Twist between fragments', conjSegmentLabel: 'Longest sp² sequence', conjIndexLabel: 'Teaching index',
    conjStatusLow: 'Fragmented', conjStatusMedium: 'Partial', conjStatusHigh: 'Extended',
    conjObsSp3: 'The sp³ carbon interrupts contiguous p orbitals. At this site the p lobes are replaced by a projected tetrahedral σ-bond representation.',
    conjObsTwist: 'Twisting reduces π overlap in this teaching projection. In real materials, the relationship between twist and conjugation depends on further structural and electronic details.',
    conjObsPlanar: 'Neighboring sp² sites with little twist allow p orbitals to overlap along the chain. Illustrative delocalization extends with the segment.',
    conjObsIsomer: 'Cis/trans geometry changes substituent arrangement, but the model assigns neither geometry a universal conjugation advantage.',
    conjChallenge: 'Compare cis and trans without moving the other controls. Then add an sp³ carbon or twist the chain. Which change truly interrupts a contiguous set of p orbitals?',
    conjExplanation: 'An sp² carbon forms in-plane σ bonds with hybrid orbitals and retains an unhybridized p orbital that can contribute to π conjugation. A saturated sp³ carbon has approximately tetrahedral σ bonds and interrupts this simple π pathway. Cis/trans describes substituent arrangement around a double bond, and both forms can remain conjugated. Twist often reduces neighboring p-orbital overlap, although the actual impact depends on the material and its structure. The index and π/π* spacing are qualitative analogies, not molecular-orbital calculations, gaps or spectra. Controls compare hypothetical structures rather than simulating a spontaneous isomerization reaction.',
    conjReadMore: 'Scientific reading: conjugated polymers and isomerism',
    notebookKicker: 'INVESTIGATION MODE', notebookTitle: 'Your scientist’s notebook',
    notebookLead: 'Write a hypothesis, record two setups and compare the results before drawing a conclusion.',
    notebookHypothesis: 'MY HYPOTHESIS', notebookHypothesisHint: 'What do I think will happen?',
    notebookTrials: 'RECORD TWO TRIALS', notebookTrialHint: 'Adjust the controls above and save setup A. If possible, change only one variable and save setup B.',
    notebookTrialA: 'Setup A', notebookTrialB: 'Setup B', notebookCaptureA: 'Record A', notebookCaptureB: 'Record B',
    notebookEmpty: 'Not recorded yet. Adjust the experiment and use the button above.', notebookResponse: 'Illustrative response',
    notebookCompareEmpty: 'Record A and B to compare changes in the model response.',
    notebookComparison: 'Difference B − A:', notebookUnchanged: 'No control was changed.',
    notebookSingleChange: 'Only one variable changed:', notebookMultipleChanges: 'More than one variable changed. To isolate a cause, change only one at a time.',
    notebookConclusion: 'MY CONCLUSION', notebookConclusionHint: 'Was the hypothesis supported? What can this model not explain?',
    notebookDownload: 'Download report (.txt)', notebookClear: 'Clear notebook',
    notebookPrivacy: 'Notes stay on this page while it is open. Your device generates the report without sending answers to INEO. All values are illustrative.',
    notebookReportTitle: 'INEO | Investigation notebook', notebookNotWritten: '(not filled in)',
    notebookModelNotice: 'Qualitative simulation, not real measurements. Do not use as experimental data.',
    teacherKicker: 'FOR STUDENTS AND TEACHERS', teacherTitle: 'Bring investigation <em>into the classroom.</em>',
    teacherDescription: 'Start with a prediction, change one parameter at a time, record observations and discuss where the simplified model stops representing a real device. Controls work with keyboards and on phones.',
    teacherStep1: 'Make a hypothesis', teacherStep2: 'Test the controls', teacherStep3: 'Compare and explain',
    scienceDisclaimer: 'These simulations are qualitative educational resources for science outreach. Values, curves, thresholds, selectivity and trajectories are illustrative, not INEO measurements or validated predictions for actual devices.',
    readResearch: 'Browse researcher publications',
    statusNone: 'No response', statusLow: 'Low', statusMedium: 'Moderate', statusHigh: 'High',
    solarStatusMedium: 'Moderate', solarStatusLow: 'Low', solarStatusHigh: 'High',
    oledOff: 'Voltage is below the illustrative threshold. The material emits no light and the figure stays off.',
    oledCarriersOnly: 'The model indicates the beginning of charge injection, but no visible light emission yet. Injection and emission are different phenomena.',
    oledWeak: 'Weak emission appears. Change the material or contacts at the same voltage to compare their response.',
    oledBright: 'Emission grows in the model. Emitters and injection barriers affect the response; these values do not represent actual OLED devices.',
    solarDark: 'Without illumination, this model produces no photovoltaic signal.',
    solarNoCollection: 'There is light, but charge collection is set to zero. With no collected charges, the external signal remains zero.',
    solarWeak: 'The signal depends on both the available light and the ability to separate and collect charges.',
    solarStrong: 'With favorable illumination and collection, the illustrative response increases. This is not the cell’s real efficiency.',
    sensorAbsent: 'With zero target concentration, the model displays only its illustrative background signal.',
    sensorWrong: 'The response changes very little because the recognition element is set to not match the target.',
    sensorCorrect: 'Increasing concentration raises receptor occupancy, approaching an illustrative saturating response.'
  }
};

const labDefaults = Object.freeze({ oledVoltage: 3.5, oledColor: 'blue', oledContact: 'standard', solarLight: 70, solarCollection: 75, sensorConcentration: 50, sensorSpecificity: 'matching', conjLength: 8, conjGeometry: 'trans', conjHybrid: 'sp2', conjTwist: 0 });
const labState = { ...labDefaults, lang: localStorage.getItem('ineo-language') === 'en' ? 'en' : 'pt', paused: matchMedia('(prefers-reduced-motion: reduce)').matches };
const labText = key => labTranslations[labState.lang][key] ?? key;
const labElement = id => document.getElementById(id);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/* Pure, qualitative models. Values below are deliberately pedagogical, not device calibrations.
 * Color is an optical-emitter property; contact alignment is an independent injection property.
 * The illustrative onset is NOT the physical law qV = photon energy. */
const oledEmitters = Object.freeze({
  blue: { wavelength: 460, onset: 3.0, color: '#198ff3' },
  green: { wavelength: 530, onset: 2.55, color: '#159e6b' },
  red: { wavelength: 620, onset: 2.15, color: '#e95d65' }
});
const oledContacts = Object.freeze({
  standard: { shift: 0, gain: 0.88 },
  favorable: { shift: -0.25, gain: 1 },
  difficult: { shift: 0.55, gain: 0.62 }
});
function oledPhotonEnergy(wavelength) { return 1240 / wavelength; }
function oledOnset(color, contact) { return oledEmitters[color].onset + oledContacts[contact].shift; }
function oledIntensity(voltage, color = 'blue', contact = 'standard') {
  const threshold = oledOnset(color, contact);
  const drive = clamp((voltage - threshold) / (5 - threshold), 0, 1);
  return Math.pow(drive, 1.3) * oledContacts[contact].gain;
}
function oledCarrierActivity(voltage, color, contact) {
  const electricalOnset = oledOnset(color, contact) - 0.65;
  return clamp((voltage - electricalOnset) / 1.15, 0, 1) * oledContacts[contact].gain;
}
function solarSignal(light, collection) { return clamp(light / 100, 0, 1) * clamp(collection / 100, 0, 1); }
function sensorSignal(concentration, matching) {
  const occupancy = concentration / (concentration + 30);
  return 0.04 + occupancy * (matching ? 0.95 : 0.065);
}
/* Teaching heuristic, not a tight-binding, DFT, absorption or conductivity model.
 * Both cis and trans polyene arrangements can support pi conjugation. The cis/trans
 * choice changes only the projected geometry, never the score or orbital count.
 * A saturated sp3 site breaks the simple contiguous p-orbital chain, whereas a
 * central torsion in the all-sp2 chain attenuates only interfragment overlap.
 */
function conjugationModel(length, geometry, hybrid, twist) {
  const sites = Math.round(clamp(length, 4, 10));
  const isomer = geometry === 'cis' ? 'cis' : 'trans';
  const interrupted = hybrid === 'sp3';
  const angle = clamp(twist, 0, 90);
  const defectIndex = Math.floor(sites / 2);
  const longestSp2 = interrupted ? Math.max(defectIndex, sites - defectIndex - 1) : sites;
  const largestFragment = Math.ceil(sites / 2);
  const alignment = Math.cos(angle * Math.PI / 180) ** 2;
  const effectiveSites = interrupted ? longestSp2 : largestFragment + (sites - largestFragment) * alignment;
  return { sites, geometry: isomer, interrupted, angle, defectIndex, longestSp2, alignment, effectiveSites, score: clamp((effectiveSites - 1) / 9, 0, 1) };
}
function labScenario(type, values) {
  if (type === 'oled') return { values: { oledVoltage: values.oledVoltage, oledColor: values.oledColor, oledContact: values.oledContact }, score: oledIntensity(values.oledVoltage, values.oledColor, values.oledContact) };
  if (type === 'solar') return { values: { solarLight: values.solarLight, solarCollection: values.solarCollection }, score: solarSignal(values.solarLight, values.solarCollection) };
  if (type === 'sensor') return { values: { sensorConcentration: values.sensorConcentration, sensorSpecificity: values.sensorSpecificity }, score: sensorSignal(values.sensorConcentration, values.sensorSpecificity === 'matching') };
  if (type === 'conj') return { values: { conjLength: values.conjLength, conjGeometry: values.conjGeometry, conjHybrid: values.conjHybrid, conjTwist: values.conjTwist }, score: conjugationModel(values.conjLength, values.conjGeometry, values.conjHybrid, values.conjTwist).score };
  throw new Error('Unknown laboratory experiment');
}

const number = (value, digits) => new Intl.NumberFormat(labState.lang === 'pt' ? 'pt-BR' : 'en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
const labNotebooks = new Map();

function scenarioParameters(type, values) {
  if (type === 'oled') return [
    [labText('voltage'), `${number(values.oledVoltage, 1)} V`],
    [labText('emissionColor'), labText(values.oledColor)],
    [labText('oledContactLabel'), labText(`oledContact${values.oledContact[0].toUpperCase()}${values.oledContact.slice(1)}`)]
  ];
  if (type === 'solar') return [
    [labText('illumination'), `${values.solarLight}%`],
    [labText('collection'), `${values.solarCollection}%`]
  ];
  if (type === 'conj') return [
    [labText('conjLengthLabel'), String(values.conjLength)],
    [labText('conjGeometryLabel'), labText(values.conjGeometry === 'cis' ? 'conjCis' : 'conjTrans')],
    [labText('conjHybridLabel'), labText(values.conjHybrid === 'sp3' ? 'conjOneSp3' : 'conjAllSp2')],
    [labText('conjTwistLabel'), `${values.conjTwist}°`]
  ];
  return [
    [labText('concentration'), String(values.sensorConcentration)],
    [labText('recognition'), labText(values.sensorSpecificity)]
  ];
}

function scenarioResult(type, score) {
  return type === 'sensor' ? `${number(score, 2)} ${labState.lang === 'pt' ? 'u.a.' : 'a.u.'}` : `${number(score * 100, 1)}%`;
}

function notebookComparison(type, a, b) {
  if (!a || !b) return labText('notebookCompareEmpty');
  const changeKeys = Object.keys(a.values).filter(key => a.values[key] !== b.values[key]);
  const delta = b.score - a.score;
  const magnitude = type === 'sensor' ? number(Math.abs(delta), 2) : number(Math.abs(delta) * 100, 1);
  const units = type === 'sensor' ? (labState.lang === 'pt' ? 'u.a.' : 'a.u.') : (labState.lang === 'pt' ? 'pontos percentuais' : 'percentage points');
  let explanation = labText('notebookMultipleChanges');
  if (changeKeys.length === 0) explanation = labText('notebookUnchanged');
  if (changeKeys.length === 1) {
    const index = Object.keys(b.values).indexOf(changeKeys[0]);
    const changed = scenarioParameters(type, b.values)[index];
    explanation = `${labText('notebookSingleChange')} ${changed?.[0] ?? changeKeys[0]}.`;
  }
  return `${labText('notebookComparison')} ${delta < -0.000001 ? '−' : delta > 0.000001 ? '+' : ''}${magnitude} ${units}${units.endsWith('.') ? '' : '.'} ${explanation}`;
}

function renderNotebook(type) {
  const notebook = labNotebooks.get(type);
  const { node, trials } = notebook;
  for (const slot of ['a', 'b']) {
    const target = node.querySelector(`[data-trial="${slot}"]`);
    const trial = trials[slot];
    target.replaceChildren();
    if (!trial) { target.textContent = labText('notebookEmpty'); continue; }
    const list = document.createElement('dl');
    for (const [label, value] of scenarioParameters(type, trial.values)) {
      const item = document.createElement('div');
      const term = document.createElement('dt');
      const detail = document.createElement('dd');
      term.textContent = label;
      detail.textContent = value;
      item.append(term, detail);
      list.append(item);
    }
    const result = document.createElement('p');
    result.className = 'lab-trial-score';
    result.textContent = `${labText('notebookResponse')}: ${scenarioResult(type, trial.score)}`;
    target.append(list, result);
  }
  node.querySelector('.lab-comparison').textContent = notebookComparison(type, trials.a, trials.b);
}

function notebookReport(type) {
  const { node, trials, section } = labNotebooks.get(type);
  const report = [labText('notebookReportTitle'), section.querySelector('h2').textContent.trim(), '',
    labText('notebookHypothesis'), node.querySelector('.lab-hypothesis').value.trim() || labText('notebookNotWritten'), ''];
  for (const slot of ['a', 'b']) {
    report.push(labText(slot === 'a' ? 'notebookTrialA' : 'notebookTrialB'));
    const trial = trials[slot];
    if (!trial) { report.push(labText('notebookEmpty'), ''); continue; }
    report.push(...scenarioParameters(type, trial.values).map(([label, value]) => `${label}: ${value}`));
    report.push(`${labText('notebookResponse')}: ${scenarioResult(type, trial.score)}`, '');
  }
  report.push(notebookComparison(type, trials.a, trials.b), '', labText('notebookConclusion'),
    node.querySelector('.lab-conclusion').value.trim() || labText('notebookNotWritten'), '', labText('notebookModelNotice'));
  return report.join('\n');
}

function initLabNotebooks() {
  const template = labElement('lab-notebook-template');
  for (const [sectionId, type] of [['oled', 'oled'], ['solar', 'solar'], ['biossensor', 'sensor'], ['conjugacao', 'conj']]) {
    const section = labElement(sectionId);
    const node = template.content.firstElementChild.cloneNode(true);
    section.append(node);
    const trials = { a: null, b: null };
    labNotebooks.set(type, { node, trials, section });
    node.querySelectorAll('[data-capture]').forEach(button => button.addEventListener('click', () => {
      trials[button.dataset.capture] = labScenario(type, labState);
      renderNotebook(type);
    }));
    node.querySelector('.lab-clear').addEventListener('click', () => {
      trials.a = null;
      trials.b = null;
      node.querySelectorAll('textarea').forEach(field => { field.value = ''; });
      renderNotebook(type);
    });
    node.querySelector('.lab-download').addEventListener('click', () => {
      const blob = new Blob([notebookReport(type)], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ineo-investigacao-${type}.txt`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }
}

function initLabMobileFeedback() {
  for (const [type, sectionId] of [['oled', 'oled'], ['solar', 'solar'], ['sensor', 'biossensor'], ['conj', 'conjugacao']]) {
    const controls = labElement(sectionId).querySelector('.experiment-controls');
    const feedback = document.createElement('div');
    feedback.className = 'lab-mobile-feedback';
    feedback.innerHTML = '<span data-lab="notebookResponse"></span><strong aria-live="polite"></strong>';
    feedback.dataset.mobileFeedback = type;
    controls.insertBefore(feedback, controls.querySelector('.control-kicker').nextSibling);
  }
}

function updateMobileFeedback(type, score) {
  const feedback = document.querySelector(`[data-mobile-feedback="${type}"] strong`);
  if (feedback) feedback.textContent = scenarioResult(type, score);
}

function updateOled() {
  const { oledVoltage: voltage, oledColor: color, oledContact: contact } = labState;
  const emitter = oledEmitters[color];
  const value = oledIntensity(voltage, color, contact);
  const carriers = oledCarrierActivity(voltage, color, contact);
  const active = value > .001;
  updateMobileFeedback('oled', value);
  labElement('oled-voltage-output').textContent = `${number(labState.oledVoltage, 1)} V`;
  labElement('oled-meter').style.width = `${Math.round(100 * value)}%`;
  labElement('oled-photons').style.opacity = String(active ? Math.min(1, .15 + value * 1.1) : 0);
  labElement('oled-photons').classList.toggle('is-on', active);
  labElement('oled-carriers').style.opacity = String(carriers);
  labElement('oled-carriers').classList.toggle('is-on', carriers > .01);
  labElement('oled-glow').setAttribute('fill', emitter.color);
  labElement('oled-glow').setAttribute('opacity', String(.2 + .67 * value));
  labElement('oled-active-layer').setAttribute('fill', active ? emitter.color : '#b7cbd6');
  labElement('oled-active-layer').setAttribute('opacity', String(active ? .22 + .65 * value : .8));
  labElement('oled').style.setProperty('--emission', emitter.color);
  labElement('oled-wavelength').textContent = `${emitter.wavelength} nm`;
  labElement('oled-photon-energy').textContent = `${number(oledPhotonEnergy(emitter.wavelength), 2)} eV`;
  labElement('oled-onset').textContent = `${number(oledOnset(color, contact), 2)} V`;
  const plotX = v => 42 + v / 5 * 291;
  const plotY = intensity => 128 - intensity * 110;
  for (const name of Object.keys(oledEmitters)) {
    const points = Array.from({ length: 51 }, (_, index) => {
      const v = index / 10;
      return `${index === 0 ? 'M' : 'L'}${plotX(v).toFixed(1)} ${plotY(oledIntensity(v, name, contact)).toFixed(1)}`;
    });
    const curve = labElement(`oled-curve-${name}`);
    curve.setAttribute('d', points.join(' '));
    curve.setAttribute('opacity', name === color ? '1' : '.27');
    curve.setAttribute('stroke-width', name === color ? '3.5' : '2.2');
  }
  labElement('oled-voltage-line').setAttribute('d', `M${plotX(voltage).toFixed(1)} 18 V128`);
  labElement('oled-plot-point').setAttribute('cx', String(plotX(voltage)));
  labElement('oled-plot-point').setAttribute('cy', String(plotY(value)));
  labElement('oled-plot-point').setAttribute('fill', emitter.color);
  labElement('oled-status').textContent = !active ? labText('statusNone') : value < .25 ? labText('statusLow') : value < .7 ? labText('statusMedium') : labText('statusHigh');
  labElement('oled-observation').textContent = !active ? labText(carriers > .01 ? 'oledCarriersOnly' : 'oledOff') : value < .25 ? labText('oledWeak') : labText('oledBright');
}

function updateSolar() {
  const signal = solarSignal(labState.solarLight, labState.solarCollection);
  updateMobileFeedback('solar', signal);
  labElement('solar-light-output').textContent = `${labState.solarLight}%`;
  labElement('solar-collection-output').textContent = `${labState.solarCollection}%`;
  labElement('solar-meter').style.width = `${Math.round(signal * 100)}%`;
  labElement('solar-beam').style.opacity = String(.05 + labState.solarLight / 100 * .95);
  labElement('solar-beam').classList.toggle('is-on', labState.solarLight > 0);
  labElement('solar-charges').style.opacity = String(.08 + signal * .92);
  labElement('solar-charges').classList.toggle('is-on', signal > .001);
  labElement('solar-status').textContent = signal < .01 ? labText('statusNone') : signal < .25 ? labText('solarStatusLow') : signal < .65 ? labText('solarStatusMedium') : labText('solarStatusHigh');
  labElement('solar-observation').textContent = labState.solarLight === 0 ? labText('solarDark') : labState.solarCollection === 0 ? labText('solarNoCollection') : signal < .45 ? labText('solarWeak') : labText('solarStrong');
}

function updateSensor() {
  const matching = labState.sensorSpecificity === 'matching';
  const concentration = labState.sensorConcentration;
  const signal = sensorSignal(concentration, matching);
  updateMobileFeedback('sensor', signal);
  const occupancy = concentration / (concentration + 30);
  labElement('sensor-concentration-output').textContent = String(concentration);
  labElement('sensor-readout').textContent = number(signal, 2);
  labElement('sensor-targets').querySelectorAll('circle').forEach((node, index) => { node.style.opacity = index < Math.round(12 * concentration / 100) ? '1' : '0'; });
  labElement('sensor-binding').querySelectorAll('circle').forEach((node, index) => { node.style.opacity = matching && concentration > 0 && index < Math.round(occupancy * 5) ? '1' : '0'; });
  const plotX = value => 33 + value / 100 * 306;
  const plotY = value => 118 - value * 106;
  const curve = Array.from({ length: 51 }, (_, index) => {
    const concentrationAtPoint = index * 2;
    return `${index === 0 ? 'M' : 'L'}${plotX(concentrationAtPoint).toFixed(2)} ${plotY(sensorSignal(concentrationAtPoint, matching)).toFixed(2)}`;
  }).join(' ');
  labElement('sensor-curve').setAttribute('d', curve);
  labElement('sensor-plot-point').setAttribute('cx', String(plotX(concentration)));
  labElement('sensor-plot-point').setAttribute('cy', String(plotY(signal)));
  labElement('sensor-observation').textContent = concentration === 0 ? labText('sensorAbsent') : !matching ? labText('sensorWrong') : labText('sensorCorrect');
}

const svgNamespace = 'http://www.w3.org/2000/svg';
function conjSvgNode(parent, tag, attributes = {}, textContent) {
  const node = document.createElementNS(svgNamespace, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
  if (textContent !== undefined) node.textContent = textContent;
  parent.append(node);
  return node;
}

function renderConjugationOrbitals(model) {
  const guides = labElement('conj-guides');
  const bonds = labElement('conj-bonds');
  const overlaps = labElement('conj-overlap');
  const orbitals = labElement('conj-orbitals');
  const isomer = labElement('conj-isomer');
  [guides, bonds, overlaps, orbitals, isomer].forEach(group => group.replaceChildren());

  const middleBond = Math.floor((model.sites - 1) / 2);
  const points = Array.from({ length: model.sites }, (_, index) => ({
    x: 42 + index * 496 / (model.sites - 1),
    y: model.geometry === 'trans' ? 151 + (index % 2 ? 16 : -16) : 151 + Math.sin(index * Math.PI / 2) * 25
  }));

  // Alternating short/long skeletal bonds: a polyene teaching sketch, not
  // optimized cis-/trans-polyacetylene atomic coordinates or molecular orbitals.
  for (let index = 0; index < points.length - 1; index++) {
    const a = points[index];
    const b = points[index + 1];
    const touchesDefect = model.interrupted && (index === model.defectIndex || index + 1 === model.defectIndex);
    const double = index % 2 === 0 && !touchesDefect;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const distance = Math.hypot(dx, dy);
    const normalX = -dy / distance;
    const normalY = dx / distance;
    for (const offset of (double ? [-3, 3] : [0])) {
      conjSvgNode(bonds, 'line', {
        x1: a.x + normalX * offset, y1: a.y + normalY * offset,
        x2: b.x + normalX * offset, y2: b.y + normalY * offset,
        stroke: touchesDefect ? '#d5a15f' : '#7496a9', 'stroke-width': double ? 2.8 : 3.6, 'stroke-linecap': 'round'
      });
    }
    if (!touchesDefect) {
      const weight = index === middleBond ? model.alignment : 1;
      const opacity = .1 + .67 * weight;
      const path = `M${a.x} ${a.y - 37} Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 - 48} ${b.x} ${b.y - 37}`;
      conjSvgNode(overlaps, 'path', { d: path, stroke: '#46c8a4', 'stroke-width': 17, opacity: opacity * .3, fill: 'none', 'stroke-linecap': 'round' });
      conjSvgNode(overlaps, 'path', { d: path, stroke: '#39aeca', 'stroke-width': 3.5, opacity, fill: 'none', 'stroke-dasharray': '5 9', class: weight > .05 ? 'conj-overlap-flow' : '' });
    }
  }

  for (let index = 0; index < points.length; index++) {
    const { x, y } = points[index];
    const isSp3 = model.interrupted && index === model.defectIndex;
    if (isSp3) {
      conjSvgNode(orbitals, 'circle', { cx: x, cy: y, r: 36, fill: '#ffe8b9', opacity: .35 });
      // Four equivalent sp3 hybrid lobes in a 2D projection of tetrahedral axes.
      for (const angle of [35, 145, 225, 315]) {
        const radians = angle * Math.PI / 180;
        conjSvgNode(orbitals, 'ellipse', { cx: x + Math.cos(radians) * 22, cy: y + Math.sin(radians) * 22,
          rx: 10, ry: 21, transform: `rotate(${angle - 90} ${x + Math.cos(radians) * 22} ${y + Math.sin(radians) * 22})`,
          fill: 'url(#conj-sp3-gradient)', stroke: '#d89434', 'stroke-width': 1.1, opacity: .9 });
      }
    } else {
      // A torsional change is visualized as a projection of the p lobes on
      // the right fragment, not as a change in p-orbital radial wavefunction.
      const projected = index >= Math.ceil(model.sites / 2) ? model.alignment : 1;
      const width = 7 + 8 * Math.sqrt(projected);
      const tilt = index >= Math.ceil(model.sites / 2) ? model.angle * .27 : 0;
      const group = conjSvgNode(orbitals, 'g', { transform: `rotate(${tilt} ${x} ${y})` });
      conjSvgNode(group, 'ellipse', { cx: x, cy: y - 36, rx: width, ry: 32, fill: 'url(#conj-p-blue)', stroke: '#1869ae', 'stroke-width': 1.3, opacity: .92 });
      conjSvgNode(group, 'ellipse', { cx: x, cy: y + 36, rx: width, ry: 32, fill: 'url(#conj-p-green)', stroke: '#18825e', 'stroke-width': 1.3, opacity: .92 });
      conjSvgNode(group, 'ellipse', { cx: x - 3, cy: y - 46, rx: Math.max(2, width / 4), ry: 10, fill: '#fff', opacity: .35 });
    }
    conjSvgNode(orbitals, 'circle', { cx: x, cy: y, r: 15, fill: isSp3 ? '#f6c67c' : '#f5fbff', stroke: isSp3 ? '#be8033' : '#3d89b4', 'stroke-width': 2.3 });
    conjSvgNode(orbitals, 'text', { x, y: y + 5, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: '#164c72' }, 'C');
    if (isSp3) conjSvgNode(orbitals, 'text', { x, y: y + 59, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: '#ad742a' }, 'sp³');
  }

  // Separate stereochemical inset: substituents R lie on the same side (cis)
  // or opposite sides (trans) of a C=C bond. Cis/trans alone changes no score.
  const xLeft = 246;
  const xRight = 334;
  const centerY = 279;
  conjSvgNode(isomer, 'rect', { x: 180, y: 241, width: 222, height: 69, rx: 11, fill: '#fff', stroke: '#cbdfea', 'stroke-width': 1.3, opacity: .93 });
  for (const offset of [-4, 4]) conjSvgNode(isomer, 'line', { x1: xLeft + 12, y1: centerY + offset, x2: xRight - 12, y2: centerY + offset, stroke: '#315f7e', 'stroke-width': 2.4 });
  const cis = model.geometry === 'cis';
  const leftBranches = [['R', xLeft - 23, centerY - 23], ['H', xLeft - 23, centerY + 24]];
  const rightBranches = cis ? [['R', xRight + 25, centerY - 23], ['H', xRight + 25, centerY + 24]] : [['H', xRight + 25, centerY - 23], ['R', xRight + 25, centerY + 24]];
  for (const [atomX, branches, direction] of [[xLeft, leftBranches, -1], [xRight, rightBranches, 1]]) {
    conjSvgNode(isomer, 'text', { x: atomX, y: centerY + 5, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: '#174a71' }, 'C');
    for (const [symbol, tx, ty] of branches) {
      conjSvgNode(isomer, 'line', { x1: atomX + direction * 5, y1: centerY + (ty < centerY ? -9 : 9), x2: tx - direction * 8, y2: ty + (ty < centerY ? 7 : -7), stroke: '#769baa', 'stroke-width': 2 });
      conjSvgNode(isomer, 'text', { x: tx, y: ty + 5, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: symbol === 'R' ? '#0876be' : '#8297a5' }, symbol);
    }
  }
  conjSvgNode(guides, 'text', { x: 290, y: 232, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: '#326a91' }, model.geometry.toUpperCase());
}

function updateConjugation() {
  const model = conjugationModel(labState.conjLength, labState.conjGeometry, labState.conjHybrid, labState.conjTwist);
  renderConjugationOrbitals(model);
  updateMobileFeedback('conj', model.score);
  labElement('conj-length-output').textContent = String(model.sites);
  labElement('conj-twist-output').textContent = `${model.angle}°`;
  labElement('conj-segment').textContent = String(model.longestSp2);
  labElement('conj-index-readout').textContent = scenarioResult('conj', model.score);
  labElement('conj-meter').style.width = `${Math.round(100 * model.score)}%`;
  labElement('conj-status').textContent = model.score < .25 ? labText('conjStatusLow') : model.score < .6 ? labText('conjStatusMedium') : labText('conjStatusHigh');
  const observationKey = model.interrupted ? 'conjObsSp3' : model.angle > 25 ? 'conjObsTwist' : 'conjObsPlanar';
  labElement('conj-observation').textContent = `${labText(observationKey)} ${labText('conjObsIsomer')}`;
  const gap = 75 - 47 * model.score;
  const upperY = 67 - gap / 2;
  const lowerY = 67 + gap / 2;
  for (const [id, y] of [['conj-upper-level', upperY], ['conj-lower-level', lowerY]]) {
    const line = labElement(id);
    line.setAttribute('y1', String(y)); line.setAttribute('y2', String(y));
  }
  labElement('conj-upper-label').setAttribute('y', String(upperY + 5));
  labElement('conj-lower-label').setAttribute('y', String(lowerY + 5));
  labElement('conj-gap-line').setAttribute('d', `M127 ${upperY + 6} V${lowerY - 6}`);
}

function updateAllExperiments() { updateOled(); updateSolar(); updateSensor(); updateConjugation(); }

function setLabLanguage(language) {
  if (!labTranslations[language]) return;
  labState.lang = language;
  document.querySelectorAll('[data-lab]').forEach(node => { node.textContent = labText(node.dataset.lab); });
  document.querySelectorAll('[data-lab-html]').forEach(node => { node.innerHTML = labText(node.dataset.labHtml); });
  document.querySelectorAll('[data-lab-aria]').forEach(node => { node.setAttribute('aria-label', labText(node.dataset.labAria)); });
  document.querySelectorAll('[data-lab-placeholder]').forEach(node => { node.setAttribute('placeholder', labText(node.dataset.labPlaceholder)); });
  labElement('lab-motion').textContent = labText(labState.paused ? 'resumeMotion' : 'pauseMotion');
  updateAllExperiments();
  for (const type of labNotebooks.keys()) renderNotebook(type);
}

function updateMotion() {
  document.body.classList.toggle('lab-paused', labState.paused);
  labElement('lab-motion').setAttribute('aria-pressed', String(labState.paused));
  labElement('lab-motion').textContent = labText(labState.paused ? 'resumeMotion' : 'pauseMotion');
}

function initLaboratory() {
  initLabNotebooks();
  initLabMobileFeedback();
  const bindSlider = (id, field, update) => labElement(id).addEventListener('input', event => {
    labState[field] = Number(event.target.value);
    update();
  });
  bindSlider('oled-voltage', 'oledVoltage', updateOled);
  bindSlider('solar-light', 'solarLight', updateSolar);
  bindSlider('solar-collection', 'solarCollection', updateSolar);
  bindSlider('sensor-concentration', 'sensorConcentration', updateSensor);
  bindSlider('conj-length', 'conjLength', updateConjugation);
  bindSlider('conj-twist', 'conjTwist', updateConjugation);
  labElement('oled-color').addEventListener('change', event => { labState.oledColor = event.target.value; updateOled(); });
  labElement('oled-contact').addEventListener('change', event => { labState.oledContact = event.target.value; updateOled(); });
  labElement('sensor-specificity').addEventListener('change', event => { labState.sensorSpecificity = event.target.value; updateSensor(); });
  labElement('conj-geometry').addEventListener('change', event => { labState.conjGeometry = event.target.value; updateConjugation(); });
  labElement('conj-hybrid').addEventListener('change', event => { labState.conjHybrid = event.target.value; updateConjugation(); });

  const fields = {
    oled: { oledVoltage: 'oled-voltage', oledColor: 'oled-color', oledContact: 'oled-contact' },
    solar: { solarLight: 'solar-light', solarCollection: 'solar-collection' },
    sensor: { sensorConcentration: 'sensor-concentration', sensorSpecificity: 'sensor-specificity' },
    conj: { conjLength: 'conj-length', conjGeometry: 'conj-geometry', conjHybrid: 'conj-hybrid', conjTwist: 'conj-twist' }
  };
  document.querySelectorAll('[data-reset]').forEach(button => button.addEventListener('click', () => {
    for (const [name, control] of Object.entries(fields[button.dataset.reset])) {
      labState[name] = labDefaults[name];
      labElement(control).value = labDefaults[name];
    }
    updateAllExperiments();
  }));
  labElement('lab-motion').addEventListener('click', () => { labState.paused = !labState.paused; updateMotion(); });
  window.addEventListener('ineo:language', event => setLabLanguage(event.detail.lang));
  setLabLanguage(labState.lang);
  updateMotion();
}

initLaboratory();
