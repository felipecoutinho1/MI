const DOENCAS = {
  "staphylococcus_aureus": {
    "nome": "Staphylococcus aureus",
    "grupo": "Estafilococcias",
    "agenteCurto": "S. aureus",
    "agente": "Staphylococcus aureus, coco Gram-positivo pertencente à família Staphylococcaceae, principal espécie patogênica do gênero Staphylococcus.",
    "transmissao": "Contato direto com indivíduos colonizados ou infectados, autoinoculação a partir da microbiota, contato indireto por fômites, alimentos contaminados por enterotoxinas e transmissão relacionada aos serviços de saúde.",
    "orgaos": "Pele, tecido subcutâneo, mucosas, pulmões, ossos, articulações, corrente sanguínea, válvulas cardíacas e praticamente qualquer órgão por disseminação hematogênica.",
    "diagnostico": "Coloração de Gram, cultura, catalase, coagulase, DNase, hemoculturas, antibiograma e testes moleculares para detecção de resistência.",
    "laboratorio": "Leucocitose com neutrofilia, elevação de PCR e VHS, hemoculturas positivas nas formas invasivas.",
    "complicacoes": "Bacteremia, sepse, endocardite, pneumonia necrosante, osteomielite, abscessos metastáticos e síndrome do choque tóxico.",
    "sintomas": [
      {
        "nome": "coagulase positiva",
        "peso": 5
      },
      {
        "nome": "catalase positiva",
        "peso": 5
      },
      {
        "nome": "proteína A",
        "peso": 5
      },
      {
        "nome": "abscesso",
        "peso": 5
      },
      {
        "nome": "furúnculo",
        "peso": 5
      },
      {
        "nome": "foliculite",
        "peso": 4
      },
      {
        "nome": "impetigo bolhoso",
        "peso": 4
      },
      {
        "nome": "celulite",
        "peso": 4
      },
      {
        "nome": "osteomielite",
        "peso": 4
      },
      {
        "nome": "endocardite",
        "peso": 4
      },
      {
        "nome": "pneumonia",
        "peso": 4
      },
      {
        "nome": "MRSA",
        "peso": 4
      },
      {
        "nome": "TSST-1",
        "peso": 4
      },
      {
        "nome": "enterotoxina",
        "peso": 4
      },
      {
        "nome": "toxina esfoliativa",
        "peso": 4
      },
      {
        "nome": "biofilme",
        "peso": 3
      },
      {
        "nome": "sepse",
        "peso": 3
      },
      {
        "nome": "bacteremia",
        "peso": 3
      },
      {
        "nome": "pus",
        "peso": 2
      },
      {
        "nome": "neutrófilos",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": [
        "Staphylococcus aureus é a principal espécie patogênica do gênero Staphylococcus e uma das bactérias mais importantes da prática médica.",
        "Capaz de colonizar indivíduos saudáveis e produzir doenças que variam desde infecções cutâneas superficiais até sepse, endocardite e choque tóxico.",
        "Diferentemente de muitos outros patógenos, pode causar doença tanto pela invasão direta dos tecidos quanto exclusivamente pela ação de toxinas previamente produzidas.",
      ],
      "Agente etiológico": [
        "Staphylococcus aureus pertence à família Staphylococcaceae.",
        "Cresce facilmente em meios de cultura comuns, suporta altas concentrações de sal e produz colônias geralmente douradas em decorrência do pigmento estafiloxantina, responsável também por proteção contra espécies reativas de oxigênio.",
      ],
      "Características microbiológicas": [
        "Coco Gram-positivo.",
        "Disposição em cachos de uva.",
        "Catalase positivo.",
        "Coagulase positivo.",
        "DNase positivo.",
        "Anaeróbio facultativo.",
        "Não esporulado.",
        "Imóvel.",
        "Halotolerante, crescendo em meios com elevada concentração de NaCl.",
        "Fermenta manitol, característica utilizada em meio de ágar manitol salgado.",
        "Produz pigmento estafiloxantina responsável pela coloração dourada das colônias e proteção contra radicais livres.",
        "Integra a microbiota normal principalmente das narinas anteriores, pele, períneo e axilas."
      ],
      "Estruturas importantes": [
        "Parede celular espessa composta por peptidoglicano e ácidos teicoicos, responsáveis pela rigidez estrutural e pela intensa ativação inflamatória via TLR2.",
        "Membrana citoplasmática contendo proteínas transportadoras, enzimas respiratórias e proteínas ligadoras de penicilina (PBPs), fundamentais para síntese da parede celular.",
        "Cápsula polissacarídica presente em muitas cepas, reduzindo a fagocitose e dificultando a deposição de complemento.",
        "Proteína A ancorada na parede celular, principal fator de evasão imune ao ligar-se à região Fc da IgG (ligação satura Fc, ativador do Sistema Complemento).",
        "MSCRAMMs (Microbial Surface Components Recognizing Adhesive Matrix Molecules), conjunto de proteínas de superfície capazes de aderir à fibronectina, fibrinogênio, colágeno, elastina e laminina, permitindo colonização de tecidos e dispositivos médicos.",
        "Biofilme constituído por matriz extracelular rica em polissacarídeos, DNA extracelular e proteínas, favorecendo persistência em próteses, cateteres e válvulas cardíacas.",
        "Pigmento estafiloxantina, antioxidante que reduz o dano provocado pelo burst oxidativo dos neutrófilos."
      ],
      "Principais fatores de virulência": [
        "A capacidade de causar doença depende da combinação entre mecanismos de adesão, evasão imune, invasão tecidual e produção de toxinas. Inicialmente, proteínas de superfície (MSCRAMMs) permitem forte adesão à pele, mucosas, matriz extracelular e biomateriais como próteses e cateteres.",
        "Após aderir ao tecido, a proteína A liga-se à região Fc da IgG, invertendo sua orientação e dificultando o reconhecimento pelos receptores Fc dos fagócitos, reduzindo significativamente a opsonização.",
        "A cápsula polissacarídica complementa esse mecanismo ao dificultar a deposição de C3b e limitar a fagocitose pelos neutrófilos.",
        "A coagulase converte fibrinogênio em fibrina ao redor da bactéria, formando uma barreira protetora que isola o foco infeccioso e favorece a formação dos abscessos característicos do S. aureus.",
        "Diversas enzimas extracelulares, como hialuronidase, lipases, proteases, nucleases e estafiloquinase, degradam componentes dos tecidos e facilitam disseminação local.",
        "As hemolisinas e a α-toxina formam poros nas membranas celulares, causando lise de hemácias, leucócitos e outras células do hospedeiro.",
        "A leucocidina de Panton-Valentine (PVL), presente principalmente em cepas comunitárias, destrói neutrófilos e macrófagos, estando associada à formação de abscessos extensos e pneumonia necrosante.",
        "As enterotoxinas atuam como superantígenos resistentes ao calor e às enzimas digestivas, sendo responsáveis pela intoxicação alimentar de início abrupto.",
        "As toxinas esfoliativas ETA e ETB clivam a desmogleína-1 da epiderme, produzindo descolamento intraepidérmico característico da síndrome da pele escaldada.",
        "A TSST-1 também atua como superantígeno, promovendo ativação policlonal maciça de linfócitos T, intensa liberação de citocinas e desenvolvimento da síndrome do choque tóxico."
      ],
      "Formas de infecção": "S. aureus coloniza principalmente a mucosa nasal e a pele. A infecção ocorre após ruptura da barreira cutânea ou mucosa, por autoinoculação, contato direto, fômites ou procedimentos invasivos. Também pode causar intoxicação alimentar pela ingestão de enterotoxinas pré-formadas presentes em alimentos contaminados.",
      "Epidemiologia e fatores de risco": [
        "Cerca de 20-30% da população apresenta colonização nasal persistente por S. aureus, enquanto outros indivíduos apresentam colonização intermitente.",
        "Colonização prévia representa importante fator de risco para infecções futuras.",
        "Internação hospitalar prolongada aumenta significativamente a chance de aquisição de MRSA.",
        "Diabetes mellitus favorece infecções cutâneas recorrentes devido à redução da função neutrofílica e alterações microvasculares.",
        "Hemodiálise, cateteres venosos centrais, próteses ortopédicas e próteses valvares aumentam o risco de infecções associadas a biofilme.",
        "Uso de drogas intravenosas constitui importante fator predisponente para endocardite direita.",
        "Queimaduras, grandes feridas cirúrgicas, imunossupressão e neutropenia aumentam a susceptibilidade às formas invasivas."
      ],
      "Ciclo de vida": [
        "Colonização da pele ou, principalmente, da mucosa nasal. Fica assintomática de meses a anos.",
        "Transmissão por contato direto entre pessoas, autoinoculação das próprias narinas para outras regiões do corpo, contato indireto por objetos contaminados ou pela ingestão de alimentos contendo enterotoxinas pré-formadas.",
        "Quando ocorre ruptura da barreira cutânea, presença de corpo estranho, queimadura, procedimento cirúrgico ou queda das defesas do hospedeiro, a bactéria utiliza proteínas de adesão para fixar-se ao tecido lesionado.",
        "Após aderir, inicia intensa multiplicação local, produz enzimas e toxinas que facilitam invasão dos tecidos e desencadeiam resposta inflamatória predominantemente neutrofílica.",
        "A formação de fibrina pela coagulase e a intensa infiltração de neutrófilos culminam na formação do abscesso, principal lesão produzida pelo S. aureus.",
        "Caso ultrapasse as barreiras locais, a bactéria invade vasos sanguíneos, produz bacteremia e pode disseminar-se para pulmões, ossos, articulações, coração, rins, cérebro e outros órgãos, originando abscessos metastáticos.",
        "Em dispositivos médicos e próteses, forma biofilmes que dificultam a ação do sistema imune e dos antibióticos, favorecendo infecções persistentes e recorrentes.",
        "A resolução depende da ação coordenada de neutrófilos, complemento, anticorpos e tratamento antimicrobiano adequado."
      ],
      "Patogênese": [
        "A patogênese do S. aureus inicia-se pela colonização assintomática da pele ou, principalmente, das narinas anteriores. Essa colonização representa um importante reservatório para futuras infecções e constitui a principal fonte de autoinoculação do próprio indivíduo.",
        "Quando ocorre ruptura da barreira cutânea ou mucosa, a bactéria entra em contato com proteínas da matriz extracelular expostas, como fibronectina, fibrinogênio, colágeno e laminina.",
        "Proteínas de superfície conhecidas como MSCRAMMs ligam-se especificamente a esses componentes da matriz, permitindo firme adesão ao tecido lesionado e impedindo que a bactéria seja removida mecanicamente.",
        "Após a adesão, inicia-se intensa multiplicação bacteriana acompanhada da produção de enzimas extracelulares, como hialuronidase, lipases, proteases, nucleases e estafiloquinase, que degradam tecidos e facilitam a disseminação local.",
        "Simultaneamente, componentes da parede celular, principalmente peptidoglicano e ácidos teicoicos, são reconhecidos por TLR2 presentes em macrófagos, células dendríticas e neutrófilos, iniciando forte resposta inflamatória inata.",
        "A ativação dessas células promove produção de IL-1β, IL-6, TNF-α e diversas quimiocinas responsáveis pelo recrutamento maciço de neutrófilos para o foco infeccioso.",
        "Os neutrófilos constituem a principal defesa contra S. aureus. A intensa migração dessas células, associada à necrose tecidual provocada pelas toxinas bacterianas, origina o pus característico das infecções estafilocócicas.",
        "Durante esse processo, a coagulase converte fibrinogênio em fibrina ao redor do foco infeccioso, formando uma cápsula fibrinosa que protege parcialmente a bactéria da fagocitose e contribui para a organização do abscesso.",
        "Os abscessos representam a lesão típica do S. aureus e são constituídos por grande quantidade de neutrófilos degenerados, restos celulares, fibrina, proteínas plasmáticas e inúmeras bactérias viáveis em seu interior.",
        "Em algumas cepas, especialmente aquelas produtoras da PVL, ocorre lise direta dos neutrófilos após a fagocitose. A destruição dessas células libera enzimas lisossômicas para o tecido, aumentando ainda mais a necrose local e favorecendo a expansão do abscesso.",
        "Caso o sistema imune consiga conter a infecção, forma-se tecido de granulação seguido por reparo e cicatrização.",
        "Quando o controle local falha, a bactéria invade vasos linfáticos ou sanguíneos, produzindo bacteremia transitória ou persistente.",
        "Durante a bacteremia, S. aureus pode aderir ao endotélio lesionado ou às válvulas cardíacas através de proteínas ligadoras de fibrinogênio e fibronectina, originando endocardite infecciosa.",
        "A disseminação hematogênica também permite colonização de ossos, articulações, pulmões, rins, fígado, cérebro e músculos, formando múltiplos abscessos metastáticos.",
        "Nas infecções relacionadas a próteses e cateteres, a produção de biofilme torna-se o principal mecanismo patogênico. A matriz extracelular protege a bactéria da ação de neutrófilos, anticorpos e antibióticos, favorecendo infecções crônicas e recorrentes.",
        "Em determinadas doenças, como intoxicação alimentar, síndrome da pele escaldada e síndrome do choque tóxico, o quadro clínico decorre predominantemente da ação de toxinas, podendo ocorrer mesmo na ausência de invasão bacteriana significativa."
      ],
      "Órgãos e células afetados": "S. aureus acomete principalmente pele, folículos pilosos, tecido subcutâneo e mucosas, mas pode disseminar-se para pulmões, ossos, articulações, músculos, corrente sanguínea, válvulas cardíacas, sistema nervoso central, rins e praticamente qualquer órgão. Os principais alvos celulares da resposta imune são neutrófilos, macrófagos, células dendríticas e linfócitos Th17. A bactéria também interage intensamente com células epiteliais, fibroblastos, osteoblastos, células endoteliais e plaquetas durante a progressão da infecção.",
      "Doenças associadas": [
        "Foliculite: infecção superficial limitada ao folículo piloso, caracterizada por pequenas pústulas centradas por um pelo, geralmente restritas à epiderme e de evolução benigna.",
        {
          "tipo": "imagem",
          "src": "assets/Foliculite.png",
        },
        "Furúnculo: extensão da infecção para regiões profundas do folículo piloso, formando abscesso doloroso, endurecido e rico em neutrófilos, frequentemente acompanhado por necrose central.",
        {
          "tipo": "imagem",
          "src": "assets/Furunculo.png",
        },
        "Carbúnculo: confluência de múltiplos furúnculos interligados por trajetos fistulosos, produzindo extensa destruição do tecido subcutâneo e maior risco de bacteremia.",
        {
          "tipo": "imagem",
          "src": "assets/Carbunculo.png",
        },
        "Impetigo bolhoso: infecção superficial causada por cepas produtoras das toxinas esfoliativas ETA e ETB, caracterizada por bolhas flácidas que se rompem facilmente deixando erosões superficiais.",
        {
          "tipo": "imagem",
          "src": "assets/Impetigo_bolhoso.png",
        },
        "Celulite: infecção da derme profunda e tecido subcutâneo, produzindo eritema, calor, dor e edema difusos, geralmente com limites pouco definidos.",
        "Abscessos cutâneos: coleção localizada de pus delimitada por cápsula fibrinosa, representando a manifestação clássica das infecções estafilocócicas.",
        "Pneumonia estafilocócica: pneumonia frequentemente grave, muitas vezes pós-influenza, caracterizada por necrose pulmonar, múltiplos abscessos, cavitações e pneumatoceles.",
        "Osteomielite: infecção óssea geralmente adquirida por disseminação hematogênica ou inoculação direta, cursando com destruição progressiva do osso e intensa resposta inflamatória.",
        "Artrite séptica: infecção da cavidade articular que provoca intensa destruição da cartilagem por enzimas inflamatórias liberadas durante a resposta neutrofílica.",
        "Endocardite infecciosa: infecção das válvulas cardíacas com formação de vegetações compostas por fibrina, plaquetas e bactérias, podendo evoluir com embolizações sépticas e insuficiência valvar.",
        "Bacteremia e sepse: invasão da corrente sanguínea com disseminação sistêmica da bactéria, podendo desencadear resposta inflamatória sistêmica, choque séptico e falência múltipla de órgãos.",
        "Intoxicação alimentar: doença causada exclusivamente pela ingestão de enterotoxinas termoestáveis previamente produzidas em alimentos contaminados, caracterizada por vômitos intensos de início abrupto e curta duração.",
        "Síndrome da pele escaldada: doença mediada pelas toxinas esfoliativas que promovem separação intraepidérmica através da clivagem da desmogleína-1, produzindo extensa descamação da pele.",
        "Síndrome do choque tóxico: doença sistêmica causada principalmente pela toxina TSST-1, que atua como superantígeno promovendo ativação maciça de linfócitos T, intensa liberação de citocinas, hipotensão e falência de múltiplos órgãos."
      ],
      "Manifestações clínicas": [
        "As manifestações clínicas dependem do local acometido, da presença de toxinas e da resposta imune do hospedeiro.",
        "Nas infecções cutâneas predominam dor, calor, rubor, edema, formação de pus e abscessos.",
        "As infecções profundas podem cursar com febre alta, bacteremia, hipotensão e sinais de sepse.",
        "A pneumonia estafilocócica frequentemente apresenta febre elevada, tosse produtiva, dispneia e rápida destruição do parênquima pulmonar.",
        "Na osteomielite predominam dor óssea localizada, febre e limitação funcional.",
        "A endocardite manifesta-se por febre persistente, sopro cardíaco novo, embolizações sépticas e insuficiência cardíaca.",
        "A intoxicação alimentar caracteriza-se por náuseas intensas, vômitos abruptos, cólicas e diarreia poucas horas após ingestão do alimento contaminado.",
        "A síndrome da pele escaldada apresenta eritema difuso, formação de bolhas flácidas e descamação extensa com sinal de Nikolsky positivo.",
        "A síndrome do choque tóxico cursa com febre alta, hipotensão, exantema difuso, hiperemia de mucosas, insuficiência renal, alterações hepáticas e falência de múltiplos órgãos."
      ],
      "Achados para suspeita diagnóstica": [
        "Coco Gram-positivo em cachos.",
        "Catalase positiva.",
        "Coagulase positiva.",
        "DNase positiva.",
        "Colonização nasal.",
        "Infecções recorrentes da pele.",
        "Abscessos com abundante pus.",
        "Furunculose recorrente.",
        "Infecção associada a cateteres ou próteses.",
        "Pneumonia necrosante pós-influenza.",
        "Endocardite em usuário de drogas intravenosas.",
        "Intoxicação alimentar de início abrupto.",
        "Síndrome da pele escaldada.",
        "Síndrome do choque tóxico.",
        "MRSA hospitalar ou comunitário."
      ],
      "Diagnóstico": [
        "O diagnóstico é baseado na correlação entre quadro clínico, exames microbiológicos e identificação do foco infeccioso.",
        "A coloração de Gram demonstra cocos Gram-positivos agrupados em cachos, sendo um dos primeiros indícios laboratoriais da infecção.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png",
        },
        "A cultura permanece como padrão-ouro para confirmação diagnóstica, podendo ser realizada a partir de secreções, pus, sangue, líquor, escarro, líquido articular ou fragmentos teciduais, conforme o sítio acometido.",
        "O teste da catalase diferencia Staphylococcus (catalase positivo) de Streptococcus (catalase negativo).",
        "O teste da coagulase diferencia S. aureus dos estafilococos coagulase negativos, representando uma das principais provas de identificação laboratorial.",
        "O crescimento em ágar manitol salgado demonstra fermentação do manitol, característica frequente do S. aureus.",
        "A pesquisa de DNase auxilia na identificação da espécie devido à produção dessa enzima.",
        "O antibiograma é obrigatório para orientar o tratamento e detectar resistência aos antimicrobianos.",
        "A pesquisa molecular do gene mecA ou da proteína PBP2a confirma cepas MRSA quando disponível.",
        "Nas bacteremias, devem ser coletadas múltiplas hemoculturas antes do início da antibioticoterapia.",
        "Na endocardite infecciosa, a ecocardiografia permite identificar vegetações valvares e complicações associadas.",
        "Na osteomielite, radiografia, tomografia, ressonância magnética e cultura óssea auxiliam na confirmação diagnóstica.",
        "Na pneumonia estafilocócica, radiografia e tomografia evidenciam consolidações, cavitações, abscessos pulmonares e pneumatoceles.",
        "Na intoxicação alimentar o diagnóstico é predominantemente clínico e epidemiológico, sendo raramente necessária confirmação laboratorial da enterotoxina."
      ],
      "Achados histológicos": [
        "Abscesso piogênico composto por extensa coleção de neutrófilos degenerados, bactérias, restos celulares e fibrina, circundados por tecido de granulação em organização.",
        "Necrose liquefativa intensa decorrente da ação de enzimas liberadas pelos neutrófilos e pelas toxinas bacterianas.",
        "Infiltrado inflamatório predominantemente neutrofílico, característica marcante das infecções estafilocócicas agudas.",
        "Grande quantidade de cocos Gram-positivos agrupados em cachos pode ser identificada por colorações especiais em áreas de necrose.",
        "Na osteomielite, observa-se necrose óssea, destruição de trabéculas, infiltrado neutrofílico e formação de sequestros ósseos.",
        "Na endocardite infecciosa, as vegetações são constituídas por fibrina, plaquetas, neutrófilos e inúmeras colônias bacterianas aderidas à superfície valvar.",
        "Na pneumonia necrosante, observam-se áreas extensas de necrose hemorrágica, destruição dos septos alveolares e formação de microabscessos.",
        "Na síndrome da pele escaldada, ocorre clivagem intraepidérmica logo abaixo do estrato granuloso, sem necrose significativa e praticamente sem infiltrado inflamatório, pois a lesão é exclusivamente mediada pela toxina esfoliativa."
      ],
      "Lâminas clássicas": [
        "Abscesso cutâneo rico em neutrófilos contendo cocos Gram-positivos agrupados em cachos.",
        "Folículo piloso destruído por infiltrado neutrofílico formando furúnculo.",
        "Vegetação valvar contendo fibrina, plaquetas e colônias bacterianas na endocardite infecciosa.",
        "Osso com necrose trabecular, infiltrado neutrofílico intenso e sequestro ósseo na osteomielite.",
        "Pulmão com múltiplos microabscessos e necrose parenquimatosa na pneumonia estafilocócica.",
        "Epiderme apresentando clivagem ao nível do estrato granuloso na síndrome da pele escaldada."
      ],
      "Alterações laboratoriais": [
        "Leucocitose com neutrofilia: reflete intensa resposta inflamatória aguda e recrutamento maciço de neutrófilos para o foco infeccioso.",
        "Desvio à esquerda: aumento de bastonetes indicando maior produção medular de neutrófilos durante infecções bacterianas agudas.",
        "PCR elevada: resultado da produção hepática estimulada principalmente por IL-6, correlacionando-se com intensidade da inflamação.",
        "VHS elevada: consequência do aumento das proteínas de fase aguda, especialmente fibrinogênio, favorecendo agregação das hemácias.",
        "Procalcitonina elevada: pode indicar infecção bacteriana sistêmica e auxiliar na diferenciação entre infecção bacteriana e viral.",
        "Hemoculturas positivas: indicam bacteremia e possuem especial importância em pacientes com suspeita de endocardite, osteomielite ou sepse.",
        "Culturas de secreções ou abscessos positivas: confirmam a presença do agente e permitem realização do antibiograma.",
        "Elevação de creatinina: pode ocorrer na sepse, choque tóxico ou lesão renal secundária.",
        "Alterações das enzimas hepáticas: podem acompanhar quadros graves de sepse ou síndrome do choque tóxico.",
        "Coagulopatia e aumento do lactato sérico: sugerem evolução para sepse grave e hipoperfusão tecidual."
      ],
      "Complicações": [
        "Bacteremia persistente.",
        "Sepse e choque séptico.",
        "Endocardite infecciosa.",
        "Abscessos metastáticos em múltiplos órgãos.",
        "Osteomielite crônica.",
        "Artrite séptica com destruição articular.",
        "Pneumonia necrosante.",
        "Empiema pleural.",
        "Insuficiência respiratória.",
        "Falência múltipla de órgãos.",
        "Síndrome do choque tóxico.",
        "Recorrência relacionada à persistência de colonização nasal ou biofilme."
      ],
      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_coco_gram_positivo.png",
        }
      ],
      "Imunologia detalhada": [
        "A resposta imune inicia-se imediatamente após o contato entre componentes da parede bacteriana e receptores de reconhecimento padrão (PRRs) presentes nas células da imunidade inata.",
        "O peptidoglicano e os ácidos teicoicos ativam principalmente TLR2, desencadeando sinalização intracelular dependente de MyD88 e ativação de NF-κB.",
        "Macrófagos residentes liberam IL-1β, TNF-α, IL-6, CXCL8 (IL-8) e outras quimiocinas que aumentam a permeabilidade vascular e recrutam neutrófilos.",
        "Neutrófilos migram rapidamente ao foco infeccioso, fagocitam bactérias opsonizadas por IgG e C3b e realizam burst oxidativo através da NADPH oxidase.",
        "Além da fagocitose, neutrófilos liberam NETs (Neutrophil Extracellular Traps), estruturas formadas por DNA extracelular recoberto por proteínas antimicrobianas capazes de aprisionar bactérias.",
        "Células dendríticas apresentam antígenos bacterianos aos linfócitos T CD4+, favorecendo diferenciação principalmente para perfil Th17.",
        "IL-17 estimula produção de G-CSF e diversas quimiocinas, aumentando a produção medular de neutrófilos e seu recrutamento para os tecidos infectados.",
        "IL-22 fortalece barreiras epiteliais e estimula síntese de defensinas e outros peptídeos antimicrobianos.",
        "A resposta humoral produz IgG contra múltiplos antígenos bacterianos, favorecendo opsonização e ativação do complemento.",
        "Pacientes com neutropenia, deficiência da NADPH oxidase (doença granulomatosa crônica) ou defeitos na via Th17 apresentam maior susceptibilidade às infecções recorrentes por S. aureus."
      ],
      "Evasão imune": [
        "Estratégia: evitar eliminação por neutrófilos.",
        {
          "tipo": "imagem",
          "src": "assets/Evasao_Imune_coco_gram_positivo.png",
        },
        "1) Ig é formado pelas porções Fab (porção do IgG que se liga ao antígeno) e FC (porção do IgG reconhecida por neutrófilo, que fagocita a bactéria). Proteína A liga-se à porção Fc do IgG, bloqueando o sítio do neutrófilo, reduzindo significativamente a opsonização e a fagocitose.",
        "2) A cápsula polissacarídica dificulta a deposição de C3b pelo complemento, diminuindo ainda mais o reconhecimento pelos neutrófilos e macrófagos.",
        "3) A produção de catalase degrada o peróxido de hidrogênio formado durante o burst oxidativo dos neutrófilos, reduzindo o dano oxidativo à bactéria.",
        "4) O pigmento estafiloxantina atua como antioxidante, neutralizando espécies reativas de oxigênio produzidas durante a fagocitose e aumentando a resistência ao estresse oxidativo.",
        "5) A nuclease produzida pela bactéria degrada as NETs (Neutrophil Extracellular Traps), permitindo que S. aureus escape das armadilhas extracelulares formadas pelos neutrófilos.",
        "A coagulase converte fibrinogênio em fibrina ao redor das bactérias, formando uma cápsula de fibrina que isola parcialmente o foco infeccioso da resposta imune.",
        "O biofilme representa um dos principais mecanismos de persistência da infecção. A matriz extracelular impede a penetração eficiente de neutrófilos, anticorpos, complemento e diversos antibióticos, favorecendo infecções crônicas em próteses e cateteres.",
        
        "A leucocidina de Panton-Valentine (PVL) forma poros na membrana de neutrófilos, monócitos e macrófagos, levando à lise dessas células e liberando enzimas lisossômicas que aumentam a necrose tecidual.",
        
        "Diversas proteases secretadas degradam imunoglobulinas, proteínas do complemento e componentes da matriz extracelular, favorecendo disseminação local.",
        "Algumas cepas conseguem sobreviver temporariamente no interior de macrófagos e células epiteliais, protegendo-se parcialmente da ação dos antibióticos e da resposta humoral.",
        "A grande variabilidade antigênica das proteínas de superfície dificulta o desenvolvimento de resposta imune esterilizante, motivo pelo qual infecções recorrentes são relativamente frequentes."
      ],
      "Vigilância": [
        "S. aureus é um dos principais agentes monitorados pelos serviços de controle de infecção hospitalar devido à elevada frequência de infecções relacionadas à assistência à saúde.",
        "A vigilância epidemiológica concentra-se principalmente na identificação precoce de cepas MRSA, acompanhamento de surtos hospitalares e monitoramento do perfil local de resistência antimicrobiana.",
        "Pacientes internados em unidades de terapia intensiva, hemodiálise, transplante e grandes queimados frequentemente são submetidos à pesquisa de colonização nasal por MRSA.",
        "O isolamento de pacientes colonizados ou infectados por MRSA reduz significativamente a transmissão cruzada no ambiente hospitalar.",
        "Programas de stewardship antimicrobiano são fundamentais para reduzir pressão seletiva e limitar o surgimento de cepas multirresistentes.",
        "O monitoramento contínuo das taxas de bacteremia associada a cateter, infecção de sítio cirúrgico e pneumonia associada à ventilação mecânica constitui importante indicador de qualidade assistencial."
      ],
      "Prevenção e controle": [
        "A higienização adequada das mãos permanece a medida isolada mais eficaz para prevenir a transmissão de S. aureus em hospitais e na comunidade.",
        "Cuidados rigorosos com cateteres, próteses e dispositivos invasivos reduzem significativamente a ocorrência de infecções associadas ao biofilme.",
        "A limpeza adequada da pele antes de procedimentos cirúrgicos diminui a carga bacteriana local e reduz infecções de sítio cirúrgico.",
        "A descolonização nasal com mupirocina e banhos com clorexidina pode ser indicada em pacientes selecionados com elevado risco cirúrgico ou durante surtos hospitalares.",
        "Feridas devem permanecer limpas, cobertas e adequadamente drenadas quando houver formação de abscessos.",
        "Objetos pessoais potencialmente contaminados, como toalhas, lâminas de barbear e roupas esportivas, não devem ser compartilhados.",
        "Alimentos devem ser manipulados sob condições adequadas de higiene e refrigeração, evitando produção de enterotoxinas termoestáveis.",
        "Até o momento não existe vacina eficaz disponível para prevenção das infecções por S. aureus."
      ],
      "Tratamento": [
        "O tratamento depende do local da infecção, da gravidade do quadro e do perfil de sensibilidade da cepa isolada.",
        "A drenagem cirúrgica constitui parte fundamental do tratamento dos abscessos, pois antibióticos isoladamente apresentam baixa eficácia na presença de grandes coleções purulentas.",
        "Infecções causadas por cepas MSSA são tratadas preferencialmente com oxacilina ou cefazolina, antibióticos com excelente atividade contra S. aureus sensível à meticilina.",
        "Infecções cutâneas leves podem ser tratadas com cefalexina ou dicloxacilina por via oral, conforme o perfil epidemiológico local.",
        "Nas infecções por MRSA comunitário podem ser utilizados sulfametoxazol-trimetoprim, doxiciclina, clindamicina ou linezolida, dependendo da gravidade e do antibiograma.",
        "Nas infecções invasivas por MRSA hospitalar, a vancomicina permanece como principal opção terapêutica.",
        "Daptomicina constitui excelente alternativa para bacteremia e endocardite por MRSA, porém não deve ser utilizada em pneumonia por ser inativada pelo surfactante pulmonar.",
        "Linezolida apresenta boa penetração pulmonar e pode ser utilizada em pneumonia causada por MRSA.",
        "Ceftarolina representa um dos poucos β-lactâmicos ativos contra MRSA devido à elevada afinidade pela PBP2a.",
        "A duração do tratamento varia conforme o sítio infeccioso, podendo ser de poucos dias nas infecções cutâneas simples até seis semanas ou mais nas endocardites e osteomielites.",
        "A remoção de próteses, cateteres ou outros dispositivos infectados frequentemente é necessária para obtenção da cura definitiva."
      ],
      "Resistência medicamentosa": [
        "A maioria das cepas atuais produz penicilinase (β-lactamase), tornando-se resistente à penicilina G.",
        "O principal mecanismo de resistência aos β-lactâmicos é a aquisição do gene mecA, localizado no elemento cromossômico móvel SCCmec.",
        "O gene mecA codifica a proteína PBP2a, uma proteína ligadora de penicilina com baixa afinidade pelos antibióticos β-lactâmicos.",
        "Como consequência, praticamente todas as penicilinas, cefalosporinas e carbapenêmicos tornam-se ineficazes contra MRSA, com exceção de ceftarolina e ceftobiprole.",
        "Cepas VISA apresentam espessamento da parede celular que reduz a penetração da vancomicina.",
        "Cepas VRSA adquirem genes van provenientes de Enterococcus, tornando-se altamente resistentes também à vancomicina.",
        "A formação de biofilme reduz significativamente a eficácia de diversos antimicrobianos, favorecendo persistência da infecção mesmo quando a cepa é considerada sensível in vitro."
      ],
    },
    "diferenciais": [
      [
        "Streptococcus pyogenes",
        "erisipela, celulite e fasciíte necrotizante"
      ],
      [
        "Pseudomonas aeruginosa",
        "foliculite de piscina e queimaduras infectadas"
      ],
      [
        "Bacilos Gram-negativos em infecções hospitalares",
        "Diagnóstico diferencial clínico, microbiológico e epidemiológico."
      ],
      [
        "Micobactérias não tuberculosas em infecções cutâneas crônicas",
        "Diagnóstico diferencial clínico, microbiológico e epidemiológico."
      ],
      [
        "Actinomyces spp",
        "Diagnóstico diferencial clínico, microbiológico e epidemiológico."
      ],
      [
        "Nocardia spp",
        "Diagnóstico diferencial clínico, microbiológico e epidemiológico."
      ],
      [
        "Dermatofitoses e outras micoses superficiais",
        "Diagnóstico diferencial clínico, microbiológico e epidemiológico."
      ],
      [
        "Acne vulgar",
        "Diagnóstico diferencial clínico, microbiológico e epidemiológico."
      ],
      [
        "Hidradenite supurativa",
        "Diagnóstico diferencial clínico, microbiológico e epidemiológico."
      ],
      [
        "Celulite não infecciosa secundária à insuficiência venosa ou linfedema",
        "Diagnóstico diferencial clínico, microbiológico e epidemiológico."
      ]
    ],
    "tags": [
      "#Grampositivo",
      "#Cocosemcachos",
      "#Catalasepositiva",
      "#Coagulasepositiva",
      "#DNasepositiva",
      "#MSCRAMMs",
      "#ProteinaA",
      "#Capsula",
      "#Coagulase",
      "#Biofilme",
      "#PVL",
      "#TSST1",
      "#ETA",
      "#ETB",
      "#Enterotoxinas",
      "#MRSA",
      "#MSSA",
      "#mecA",
      "#PBP2a",
      "#SCCmec",
      "#Abscesso",
      "#Neutrofilos",
      "#Th17",
      "#Opsonizacao",
      "#Complemento",
      "#Endocardite",
      "#Osteomielite",
      "#Pneumonianecrosante",
      "#Choquetoxico",
      "#Peleescaldada",
      "#Intoxicacaoalimentar",
      "#Bacteremia",
      "#Sepse",
      "#Cateter",
      "#Protese",
      "#Colonizacaonasal"
    ]
  },
  "staphylococcus_coagulase_negativa": {
    "nome": "Staphylococcus coagulase negativa",
    "grupo": "Estafilococcias",
    "agenteCurto": "ECN",
    "agente": "Estafilococos coagulase negativos, principalmente Staphylococcus epidermidis e Staphylococcus saprophyticus, cocos Gram-positivos catalase positivos e coagulase negativos.",
    "transmissao": "Colonização da pele e mucosas, autoinoculação, contaminação de cateteres, próteses e dispositivos médicos, além de infecção urinária por S. saprophyticus em mulheres jovens.",
    "orgaos": "Pele, corrente sanguínea, cateteres, próteses, válvulas cardíacas, articulações, trato urinário e, em recém-nascidos ou imunossuprimidos, diversos sítios invasivos.",
    "diagnostico": "Coloração de Gram, cultura, catalase positiva, coagulase negativa, identificação da espécie, correlação clínica para diferenciar colonização de infecção verdadeira e antibiograma.",
    "laboratorio": "Hemoculturas positivas em infecções associadas a cateteres ou próteses, leucocitose discreta ou ausente, PCR e VHS elevados em infecções invasivas ou associadas a dispositivos.",
    "complicacoes": "Bacteremia relacionada a cateter, endocardite em prótese valvar, infecção de próteses ortopédicas, sepse em imunossuprimidos, infecção urinária por S. saprophyticus e recorrência por biofilme.",
    "sintomas": [
      {
        "nome": "coagulase negativa",
        "peso": 5
      },
      {
        "nome": "catalase positiva",
        "peso": 5
      },
      {
        "nome": "biofilme",
        "peso": 5
      },
      {
        "nome": "infecção de cateter",
        "peso": 5
      },
      {
        "nome": "infecção de prótese",
        "peso": 5
      },
      {
        "nome": "hemocultura positiva em paciente com cateter",
        "peso": 5
      },
      {
        "nome": "Staphylococcus epidermidis",
        "peso": 5
      },
      {
        "nome": "Staphylococcus saprophyticus",
        "peso": 5
      },
      {
        "nome": "prótese valvar",
        "peso": 4
      },
      {
        "nome": "prótese ortopédica",
        "peso": 4
      },
      {
        "nome": "endocardite em prótese",
        "peso": 4
      },
      {
        "nome": "cistite em mulher jovem",
        "peso": 4
      },
      {
        "nome": "disúria",
        "peso": 3
      },
      {
        "nome": "polaciúria",
        "peso": 3
      },
      {
        "nome": "febre baixa",
        "peso": 3
      },
      {
        "nome": "bacteremia persistente",
        "peso": 3
      },
      {
        "nome": "imunossupressão",
        "peso": 3
      },
      {
        "nome": "neonato",
        "peso": 3
      },
      {
        "nome": "contaminação de hemocultura",
        "peso": 3
      },
      {
        "nome": "infecção hospitalar",
        "peso": 3
      },
      {
        "nome": "dor em prótese",
        "peso": 2
      },
      {
        "nome": "sinais inflamatórios discretos",
        "peso": 2
      },
      {
        "nome": "sepse",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": [
        "Os estafilococos coagulase negativos são cocos Gram-positivos catalase positivos e coagulase negativos que fazem parte da microbiota normal da pele e mucosas. Em geral, são menos virulentos que Staphylococcus aureus, mas possuem grande importância clínica por causarem infecções oportunistas relacionadas a cateteres, próteses, válvulas cardíacas artificiais e outros dispositivos médicos. O principal representante é Staphylococcus epidermidis, associado a biofilme e infecções hospitalares. Staphylococcus saprophyticus é importante causa de infecção urinária em mulheres jovens.",
      ],
      "Agente etiológico": "Os principais agentes são Staphylococcus epidermidis, Staphylococcus saprophyticus, Staphylococcus haemolyticus, Staphylococcus lugdunensis e outras espécies de estafilococos coagulase negativos. S. epidermidis está ligado a infecções de dispositivos e biofilme. S. saprophyticus está ligado principalmente à cistite não complicada em mulheres jovens. S. lugdunensis, embora coagulase negativo, pode produzir infecções mais agressivas, semelhantes às causadas por S. aureus.",
      "Características microbiológicas": [
        "Cocos Gram-positivos.",
        "Disposição em cachos de uva.",
        "Catalase positivos.",
        "Coagulase negativos.",
        "Anaeróbios facultativos.",
        "Não esporulados.",
        "Imóveis.",
        "Integrantes da microbiota normal da pele, narinas, axilas, períneo e mucosas.",
        "Menos virulentos que S. aureus, mas muito adaptados à persistência em superfícies artificiais.",
        "S. epidermidis é novobiocina sensível.",
        "S. saprophyticus é novobiocina resistente.",
        "A formação de biofilme é a principal característica patogênica do grupo."
      ],
      "Fatores de virulência": [
        "O principal fator de virulência dos estafilococos coagulase negativos é a capacidade de formar biofilme sobre superfícies artificiais, como cateteres, próteses ortopédicas, válvulas cardíacas, shunts e dispositivos intravasculares.",
        "O biofilme é uma matriz extracelular composta por polissacarídeos, proteínas e DNA extracelular que permite adesão firme ao dispositivo e protege as bactérias contra antibióticos, complemento, anticorpos e fagócitos.",
        "S. epidermidis possui adesinas de superfície que favorecem ligação a plásticos, metais e proteínas plasmáticas depositadas sobre dispositivos médicos.",
        "A produção de polissacarídeo intercelular adesivo favorece agregação bacteriana e maturação do biofilme.",
        "A baixa produção de toxinas explica por que as infecções costumam ser menos exuberantes, mais arrastadas e com sinais inflamatórios discretos.",
        "A resistência antimicrobiana é frequente, especialmente em cepas hospitalares, dificultando o tratamento.",
        "S. saprophyticus possui adesinas que favorecem fixação ao uroepitélio, explicando sua associação com cistite em mulheres jovens.",
        "S. lugdunensis pode produzir infecções mais destrutivas por apresentar maior capacidade invasiva que outros estafilococos coagulase negativos."
      ],
      "Formas de infecção": "A infecção geralmente ocorre por autoinoculação da microbiota da pele durante inserção de cateteres, cirurgias, implantação de próteses ou manipulação de dispositivos médicos. Após aderir à superfície artificial, a bactéria forma biofilme e passa a persistir no local. S. saprophyticus infecta o trato urinário por colonização periuretral e ascensão pela uretra, principalmente em mulheres jovens sexualmente ativas.",
      "Epidemiologia e fatores de risco": [
        "Internação hospitalar prolongada.",
        "Uso de cateter venoso central.",
        "Hemodiálise.",
        "Próteses ortopédicas.",
        "Próteses valvares cardíacas.",
        "Shunts ventriculares.",
        "Marcapassos e dispositivos cardíacos implantáveis.",
        "Neonatos, especialmente prematuros em UTI neonatal.",
        "Imunossupressão.",
        "Neutropenia.",
        "Nutrição parenteral.",
        "Cirurgias recentes.",
        "Uso prévio de antibióticos.",
        "Mulheres jovens sexualmente ativas no caso de S. saprophyticus."
      ],
      "Patogênese": [
        "A patogênese dos estafilococos coagulase negativos é baseada principalmente na transição de bactéria comensal da pele para patógeno oportunista associado a dispositivos médicos.",
        "Durante a inserção de cateteres, próteses ou outros materiais, bactérias da pele podem ser introduzidas no local cirúrgico ou aderir à superfície do dispositivo.",
        "Proteínas plasmáticas do hospedeiro, como fibrinogênio, fibronectina e colágeno, revestem o biomaterial e criam uma superfície favorável para adesão bacteriana.",
        "Após a adesão inicial, as bactérias multiplicam-se e produzem matriz extracelular, formando biofilme.",
        "Dentro do biofilme, as bactérias ficam metabolicamente menos ativas e menos acessíveis aos antibióticos e células imunes.",
        "Fragmentos do biofilme podem se desprender, causando bacteremia intermitente ou persistente.",
        "Como a resposta inflamatória costuma ser menos intensa que nas infecções por S. aureus, o quadro pode ser insidioso, com febre baixa, mal-estar e sinais locais discretos.",
        "Em próteses ortopédicas, o biofilme causa dor, afrouxamento do material, inflamação crônica e falha progressiva da prótese.",
        "Em próteses valvares, pode causar endocardite protética, frequentemente de evolução subaguda e difícil erradicação sem retirada do material infectado.",
        "Em cateteres, pode causar bacteremia relacionada à assistência à saúde, especialmente em pacientes imunossuprimidos ou internados em UTI.",
        "No trato urinário, S. saprophyticus adere ao uroepitélio, ascende pela uretra e provoca cistite aguda."
      ],
      "Órgãos e células afetados": "Os principais locais afetados são pele, corrente sanguínea, cateteres, próteses, válvulas cardíacas, articulações protéticas, shunts, dispositivos cardíacos implantáveis e trato urinário. A resposta imune envolve neutrófilos, macrófagos, complemento, anticorpos e células endoteliais, mas a presença de biofilme reduz a eficiência desses mecanismos.",
      "Manifestações clínicas": [
        "As infecções por estafilococos coagulase negativos geralmente têm evolução mais lenta e menos exuberante que as infecções por S. aureus.",
        "Na bacteremia relacionada a cateter pode haver febre, calafrios durante infusão, mal-estar, hipotensão em casos graves e hemoculturas repetidamente positivas.",
        "Na infecção de prótese ortopédica pode ocorrer dor persistente, edema, calor local discreto, limitação funcional, drenagem crônica e afrouxamento da prótese.",
        "Na endocardite de prótese valvar pode haver febre prolongada, sopro, insuficiência valvar, embolizações e sinais de infecção sistêmica.",
        "Em neonatos e imunossuprimidos, pode causar sepse com instabilidade térmica, apneia, letargia, piora clínica inespecífica e necessidade de suporte intensivo.",
        "Na infecção urinária por S. saprophyticus predominam disúria, urgência urinária, polaciúria, dor suprapúbica e, geralmente, ausência de sinais sistêmicos importantes.",
        "S. lugdunensis pode causar endocardite e infecções de pele mais agressivas, devendo ser interpretado com maior cautela quando isolado em cultura."
      ],
      "Achados para suspeita diagnóstica": [
        "Coco Gram-positivo em cachos com catalase positiva e coagulase negativa.",
        "Hemoculturas positivas em paciente com cateter venoso central.",
        "Mais de uma hemocultura positiva para o mesmo estafilococo coagulase negativo.",
        "Infecção associada a prótese ou dispositivo médico.",
        "Febre persistente sem foco evidente em paciente internado.",
        "Dor crônica ou falha de prótese ortopédica.",
        "Endocardite em prótese valvar.",
        "Cistite em mulher jovem com S. saprophyticus.",
        "Isolamento de S. epidermidis em contexto de biomaterial.",
        "Sinais inflamatórios discretos apesar de infecção persistente.",
        "Recorrência após tratamento sem retirada do dispositivo."
      ],
      "Diagnóstico": [
        "O diagnóstico exige correlação clínica rigorosa, pois estafilococos coagulase negativos são causas frequentes de contaminação de culturas por pertencerem à microbiota da pele.",
        "A coloração de Gram mostra cocos Gram-positivos em cachos.",
        "O teste da catalase positivo diferencia Staphylococcus de Streptococcus.",
        "O teste da coagulase negativo diferencia esse grupo de S. aureus.",
        "A identificação da espécie ajuda a interpretar o significado clínico, principalmente para diferenciar S. epidermidis, S. saprophyticus e S. lugdunensis.",
        "Hemoculturas repetidamente positivas para a mesma espécie aumentam a probabilidade de infecção verdadeira.",
        "Hemocultura positiva isolada, especialmente sem sintomas e sem dispositivo, pode representar contaminação.",
        "Culturas de ponta de cateter, líquido periprotético, secreção de ferida, tecido cirúrgico ou material de prótese podem confirmar infecção associada a dispositivo.",
        "O antibiograma é fundamental, pois a resistência à oxacilina é frequente.",
        "Na suspeita de endocardite protética, ecocardiografia transesofágica é geralmente mais sensível que a transtorácica.",
        "Na infecção de prótese ortopédica, análise do líquido articular, cultura, PCR, VHS e exames de imagem podem auxiliar.",
        "Na cistite por S. saprophyticus, urocultura confirma o agente quando indicada."
      ],
      "Achados histológicos": [
        "Inflamação supurativa ou crônica ao redor de dispositivos infectados.",
        "Biofilme aderido à superfície de próteses, cateteres ou biomateriais, geralmente difícil de visualizar em lâminas comuns.",
        "Infiltrado neutrofílico pode estar presente, mas costuma ser menos exuberante que nas infecções por S. aureus.",
        "Em próteses ortopédicas pode haver tecido de granulação, inflamação crônica, fibrose e áreas de necrose.",
        "Na endocardite protética podem ser observadas vegetações compostas por fibrina, plaquetas, células inflamatórias e colônias bacterianas.",
        "Na cistite por S. saprophyticus pode haver inflamação aguda da mucosa vesical, com neutrófilos no urotélio e na urina."
      ],
      "Lâminas clássicas": [
        "Material de prótese ou cateter com biofilme bacteriano aderido à superfície.",
        "Vegetação de endocardite protética contendo fibrina, plaquetas e colônias bacterianas.",
        "Tecido periprotético com inflamação crônica, tecido de granulação e focos neutrofílicos.",
        "Sedimento urinário com piúria em infecção urinária por S. saprophyticus."
      ],
      "Alterações laboratoriais": [
        "Hemoculturas positivas: sugerem bacteremia verdadeira quando há mais de uma amostra positiva com a mesma espécie e contexto clínico compatível.",
        "Cultura de ponta de cateter positiva: sugere infecção relacionada a cateter quando associada a febre, bacteremia ou melhora após retirada do dispositivo.",
        "Leucocitose discreta ou ausente: reflete a menor virulência do grupo e a evolução mais indolente das infecções.",
        "PCR elevada: indica inflamação sistêmica e pode ser útil no seguimento de infecções de próteses ou endocardite.",
        "VHS elevada: costuma indicar inflamação persistente, especialmente em infecções osteoarticulares e de próteses.",
        "Piúria: sugere inflamação do trato urinário nas infecções por S. saprophyticus.",
        "Urocultura positiva para S. saprophyticus: confirma etiologia quando associada a sintomas urinários.",
        "Antibiograma com resistência à oxacilina: indica presença provável de mecA e necessidade de tratamento com drogas ativas contra estafilococos resistentes."
      ],
      "Complicações": [
        "Bacteremia persistente.",
        "Sepse associada a cateter.",
        "Endocardite de prótese valvar.",
        "Infecção crônica de prótese ortopédica.",
        "Afrouxamento e perda de prótese.",
        "Infecção de marcapasso ou desfibrilador implantável.",
        "Meningite ou ventriculite associada a shunts.",
        "Recorrência após tratamento incompleto.",
        "Falha terapêutica quando o dispositivo infectado não é removido.",
        "Pielonefrite por S. saprophyticus em casos menos comuns."
      ],
      "Imunologia": [
        "A resposta imune contra estafilococos coagulase negativos depende principalmente de complemento, opsonização e fagocitose por neutrófilos.",
        "Componentes da parede celular, como peptidoglicano e ácidos teicoicos, ativam receptores de reconhecimento padrão, especialmente TLR2.",
        "A ativação de macrófagos e células dendríticas induz produção de IL-1, IL-6, TNF e quimiocinas.",
        "Essas citocinas promovem recrutamento de neutrófilos para o local infectado.",
        "A resposta tende a ser menos intensa que nas infecções por S. aureus porque os estafilococos coagulase negativos produzem menos toxinas e enzimas destrutivas.",
        "O biofilme reduz contato entre bactéria e células imunes, limitando opsonização, fagocitose e ativação efetiva do complemento.",
        "Em pacientes imunossuprimidos, neonatos e portadores de cateteres, a defesa local é insuficiente para eliminar a bactéria aderida ao dispositivo.",
        "A persistência do biofilme mantém estimulação inflamatória crônica e favorece bacteremia intermitente."
      ],
      "Evasão imune": [
        "A principal forma de evasão imune é o biofilme, que cria uma barreira física e metabólica contra células imunes e antibióticos.",
        "Dentro do biofilme, as bactérias ficam menos expostas a anticorpos, complemento e neutrófilos.",
        "A redução da atividade metabólica no biofilme diminui a ação de antibióticos dependentes de crescimento bacteriano ativo.",
        "A matriz extracelular dificulta a penetração de antimicrobianos.",
        "A adesão a biomateriais permite persistência em locais onde a imunidade local é menos eficiente.",
        "A produção limitada de toxinas pode retardar o reconhecimento clínico da infecção, permitindo evolução subaguda.",
        "A resistência antimicrobiana frequente aumenta a chance de persistência bacteriana.",
        "A contaminação recorrente a partir da própria pele facilita reinfecção de dispositivos."
      ],
      "Vigilância, prevenção e controle": [
        "Higienização das mãos é a medida mais importante para reduzir transmissão hospitalar.",
        "Técnica asséptica rigorosa deve ser usada na inserção de cateteres e próteses.",
        "Cateteres devem ser removidos assim que não forem mais necessários.",
        "Cuidados com curativos e manipulação mínima de dispositivos reduzem bacteremia associada a cateter.",
        "Protocolos de prevenção de infecção de corrente sanguínea associada a cateter são fundamentais em UTI.",
        "Controle de infecção hospitalar deve monitorar bacteremias associadas a dispositivos.",
        "Em cirurgias com próteses, profilaxia antimicrobiana adequada reduz risco de infecção.",
        "Na suspeita de infecção de prótese ou cateter, a retirada do dispositivo deve ser considerada para erradicação do biofilme.",
        "No caso de S. saprophyticus, medidas gerais de prevenção de ITU incluem hidratação, micção após relação sexual e manejo adequado de fatores predisponentes."
      ],
      "Tratamento": [
        "O tratamento depende da espécie, do sítio infeccioso, da presença de dispositivo e do perfil de sensibilidade.",
        "Quando o isolamento representa contaminação de cultura, não há necessidade de antibiótico.",
        "Em bacteremia relacionada a cateter, a retirada do cateter é frequentemente necessária, especialmente se houver persistência da bacteremia.",
        "Vancomicina é frequentemente utilizada em infecções invasivas por estafilococos coagulase negativos resistentes à oxacilina.",
        "Cepas sensíveis à oxacilina podem ser tratadas com oxacilina ou cefazolina.",
        "Infecções de próteses geralmente exigem abordagem combinada com antibióticos prolongados e remoção ou troca do material infectado.",
        "Rifampicina pode ser usada em associação em algumas infecções de próteses por sua atividade contra bactérias em biofilme, nunca devendo ser usada isoladamente.",
        "Infecção urinária por S. saprophyticus pode ser tratada com nitrofurantoína, sulfametoxazol-trimetoprim ou outro antibiótico conforme sensibilidade e contexto clínico.",
        "Endocardite protética exige tratamento prolongado e, em muitos casos, avaliação cirúrgica."
      ],
      "Resistência medicamentosa": [
        "A resistência à oxacilina é muito frequente em estafilococos coagulase negativos hospitalares.",
        "O mecanismo mais importante é a presença do gene mecA, que codifica a PBP2a, proteína ligadora de penicilina com baixa afinidade por β-lactâmicos.",
        "Cepas resistentes à oxacilina devem ser consideradas resistentes à maioria dos β-lactâmicos.",
        "A resistência a macrolídeos, clindamicina, fluoroquinolonas e aminoglicosídeos também é comum em cepas hospitalares.",
        "O biofilme reduz a eficácia terapêutica mesmo quando o antibiograma mostra sensibilidade in vitro.",
        "A vancomicina permanece uma opção importante para infecções invasivas por cepas resistentes.",
        "O uso inadequado de antibióticos favorece seleção de cepas multirresistentes em ambiente hospitalar."
      ]
    },
    "diferenciais": [
      [
        "Staphylococcus aureus",
        "Também é catalase positivo, mas é coagulase positivo, costuma ser mais virulento, produz abscessos exuberantes e causa mais toxinas sistêmicas."
      ],
      [
        "Streptococcus pyogenes",
        "É catalase negativo, cresce em cadeias e causa faringite, erisipela, celulite e fasciíte necrotizante com padrão clínico diferente."
      ],
      [
        "Contaminação de hemocultura",
        "Estafilococos coagulase negativos podem contaminar amostras; infecção verdadeira é sugerida por múltiplas culturas positivas e contexto com cateter ou prótese."
      ],
      [
        "Enterococcus spp.",
        "Cocos Gram-positivos em cadeias ou pares, associados a trato gastrointestinal, ITU e endocardite, não apresentam o mesmo padrão de biofilme cutâneo típico dos ECN."
      ],
      [
        "Bacilos Gram-negativos hospitalares",
        "Podem causar bacteremia associada a cateter e sepse, mas a coloração de Gram, cultura e perfil epidemiológico diferenciam."
      ],
      [
        "Candida spp.",
        "Pode causar infecção de cateter em pacientes críticos ou em nutrição parenteral; cultura mostra fungo e não coco Gram-positivo."
      ],
      [
        "Cistite por Escherichia coli",
        "É a causa mais comum de ITU; urocultura mostra bacilo Gram-negativo, enquanto S. saprophyticus é coco Gram-positivo coagulase negativo e novobiocina resistente."
      ]
    ],
    "tags": [
      "#ECN",
      "#CoagulaseNegativa",
      "#StaphylococcusEpidermidis",
      "#StaphylococcusSaprophyticus",
      "#Biofilme",
      "#Cateter",
      "#Protese",
      "#EndocarditeProtetica",
      "#Bacteremia",
      "#Hemocultura",
      "#Contaminacao",
      "#Novobiocina",
      "#ITU",
      "#Cistite",
      "#Dispositivo",
      "#MecA",
      "#PBP2a",
      "#Vancomicina",
      "#InfeccaoHospitalar",
      "#GramPositivo",
      "#CatalasePositiva"
    ]
  },
  "streptococcus_pyogenes": {
    "nome": "Streptococcus pyogenes",
    "grupo": "Estreptococcias",
    "agenteCurto": "EGA",
    "agente": "Streptococcus pyogenes, estreptococo β-hemolítico do grupo A de Lancefield, principal agente das infecções estreptocócicas humanas e responsável por doenças supurativas, mediadas por toxinas e complicações imunológicas pós-infecciosas.",
    "transmissao": "Contato direto com secreções respiratórias, gotículas, contato com lesões cutâneas infectadas e, menos frequentemente, por fômites contaminados.",
    "orgaos": "Orofaringe, pele, tecido subcutâneo, fáscias, corrente sanguínea, coração, rins e praticamente qualquer órgão em infecções invasivas.",
    "diagnostico": "Coloração de Gram, cultura, teste rápido para antígeno estreptocócico, sorologias (ASLO e anti-DNase B), hemoculturas em infecções invasivas e exames de imagem conforme o foco infeccioso.",
    "laboratorio": "Leucocitose com neutrofilia, PCR e VHS elevados, ASLO e anti-DNase B elevados nas complicações imunológicas, hemoculturas positivas nas formas invasivas.",
    "complicacoes": "Febre reumática, glomerulonefrite pós-estreptocócica, fasciíte necrotizante, síndrome do choque tóxico estreptocócico, bacteremia, sepse e falência múltipla de órgãos.",
    "sintomas": [
      {
        "nome": "estreptococo grupo A",
        "peso": 5
      },
      {
        "nome": "beta hemolise",
        "peso": 5
      },
      {
        "nome": "proteina M",
        "peso": 5
      },
      {
        "nome": "faringite",
        "peso": 5
      },
      {
        "nome": "escarlatina",
        "peso": 5
      },
      {
        "nome": "erisipela",
        "peso": 5
      },
      {
        "nome": "fasciite necrotizante",
        "peso": 5
      },
      {
        "nome": "febre reumatica",
        "peso": 5
      },
      {
        "nome": "glomerulonefrite pos estreptococica",
        "peso": 5
      },
      {
        "nome": "ASLO elevada",
        "peso": 4
      },
      {
        "nome": "anti DNase B",
        "peso": 4
      },
      {
        "nome": "choque toxico estreptococico",
        "peso": 4
      },
      {
        "nome": "impetigo",
        "peso": 4
      },
      {
        "nome": "amigdalite purulenta",
        "peso": 4
      },
      {
        "nome": "exantema escarlatiniforme",
        "peso": 4
      },
      {
        "nome": "lingua em morango",
        "peso": 4
      },
      {
        "nome": "linfangite",
        "peso": 3
      },
      {
        "nome": "adenite cervical",
        "peso": 3
      },
      {
        "nome": "febre",
        "peso": 2
      },
      {
        "nome": "odinofagia",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Streptococcus pyogenes é um estreptococo β-hemolítico pertencente ao grupo A de Lancefield (EGA), considerado um dos principais patógenos humanos. É responsável por infecções supurativas da orofaringe e da pele, doenças invasivas graves mediadas por toxinas e importantes complicações imunológicas pós-infecciosas, como febre reumática e glomerulonefrite pós-estreptocócica. Sua elevada capacidade de disseminação, produção de toxinas e evasão imune fazem dele uma das bactérias mais relevantes da infectologia.",
      "Agente etiológico": "Streptococcus pyogenes pertence à família Streptococcaceae. É um coco Gram-positivo disposto em cadeias, anaeróbio facultativo, catalase negativo, β-hemolítico e classificado no grupo A de Lancefield pela presença do carboidrato C específico em sua parede celular.",
      "Nomenclatura": [
        "Streptococcus deriva do grego streptos (corrente) e kokkos (grão), descrevendo sua disposição em cadeias.",
        "Pyogenes significa 'formador de pus', refletindo sua intensa capacidade de produzir infecções supurativas.",
        "EGA significa Estreptococo β-hemolítico do Grupo A.",
        "GAS (Group A Streptococcus) corresponde à nomenclatura internacional equivalente ao EGA."
      ],
      "Características microbiológicas": [
        "Coco Gram-positivo.",
        "Disposição em cadeias.",
        "Catalase negativo.",
        "β-hemolítico em ágar sangue.",
        "Anaeróbio facultativo.",
        "Não esporulado.",
        "Imóvel.",
        "Grupo A de Lancefield.",
        "Sensível à bacitracina.",
        "Produz cápsula de ácido hialurônico.",
        "Possui proteína M como principal fator de virulência."
      ],
      "Estruturas importantes": [
        "Parede celular rica em peptidoglicano e ácido lipoteicoico.",
        "Carboidrato C específico do grupo A utilizado na classificação de Lancefield.",
        "Cápsula composta por ácido hialurônico, semelhante ao tecido conjuntivo humano.",
        "Proteína M inserida na parede celular, principal fator de virulência e importante marcador sorológico.",
        "Proteínas F e outras adesinas responsáveis pela aderência ao epitélio faríngeo e cutâneo.",
        "Membrana citoplasmática contendo PBPs envolvidas na síntese da parede celular."
      ],
      "Fatores de virulência": [
        "A patogenicidade do S. pyogenes depende da combinação entre mecanismos de adesão, evasão da fagocitose, destruição tecidual e produção de exotoxinas.",
        "A proteína M representa o principal fator de virulência, inibindo a deposição de complemento sobre a superfície bacteriana e reduzindo a fagocitose pelos neutrófilos.",
        "A cápsula de ácido hialurônico mimetiza componentes do tecido conjuntivo humano, dificultando o reconhecimento pelo sistema imune.",
        "Proteínas F e outras adesinas permitem aderência firme ao epitélio respiratório e à pele.",
        "A estreptolisina O é uma hemolisina oxigênio-lábil altamente imunogênica responsável pela formação de anticorpos ASLO.",
        "A estreptolisina S é oxigênio-estável e responsável pela β-hemólise observada em cultura.",
        "As exotoxinas pirogênicas estreptocócicas (SpeA, SpeC e outras) atuam como superantígenos, sendo responsáveis pela escarlatina e pela síndrome do choque tóxico estreptocócico.",
        "A estreptoquinase converte plasminogênio em plasmina, favorecendo disseminação pelos tecidos.",
        "A hialuronidase degrada ácido hialurônico da matriz extracelular, facilitando invasão.",
        "As DNases degradam DNA liberado pelos neutrófilos e reduzem a eficácia das NETs.",
        "As C5a-peptidases degradam C5a do complemento, reduzindo o recrutamento de neutrófilos para o foco infeccioso."
      ],
      "Formas de infecção": "A transmissão ocorre principalmente por gotículas respiratórias durante contato próximo com indivíduos infectados, especialmente em casos de faringite. Também pode ocorrer por contato direto com lesões cutâneas infectadas ou por autoinoculação. Após aderir ao epitélio da orofaringe ou da pele, a bactéria multiplica-se localmente e pode permanecer restrita ao sítio inicial, disseminar-se pelos tecidos ou desencadear doenças mediadas por toxinas e respostas imunológicas.",
      "Epidemiologia e fatores de risco": [
        "Maior incidência em crianças entre 5 e 15 anos.",
        "Transmissão favorecida por escolas, creches, quartéis e ambientes fechados.",
        "Maior frequência durante inverno e início da primavera.",
        "Traumas cutâneos favorecem impetigo e erisipela.",
        "Varicela aumenta risco de fasciíte necrotizante.",
        "Diabetes mellitus favorece infecções invasivas.",
        "Imunossupressão aumenta risco de bacteremia.",
        "Idosos apresentam maior risco de doença invasiva.",
        "Condições socioeconômicas desfavoráveis favorecem transmissão."
      ],
      "Ciclo de vida": [
        "O ciclo inicia-se pela transmissão através de gotículas respiratórias ou contato direto com secreções e lesões infectadas.",
        "A bactéria adere ao epitélio faríngeo ou à pele utilizando proteínas de adesão como proteína F e ácido lipoteicoico.",
        "Após aderir, multiplica-se localmente formando focos de infecção supurativa, principalmente na orofaringe ou pele.",
        "A resposta inflamatória recruta neutrófilos, produzindo exsudato purulento característico das amigdalites estreptocócicas.",
        "Dependendo da cepa, exotoxinas podem disseminar-se sistemicamente produzindo escarlatina ou choque tóxico.",
        "Em algumas infecções profundas, enzimas extracelulares permitem rápida disseminação pela fáscia, originando fasciíte necrotizante.",
        "Após resolução da infecção, fragmentos antigênicos da bactéria podem desencadear resposta autoimune responsável pela febre reumática ou formação de imunocomplexos que culminam na glomerulonefrite pós-estreptocócica.",
        "Na maioria dos indivíduos ocorre eliminação completa da bactéria após resposta imune e tratamento adequado."
      ],
      "Patogênese": [
        "A infecção inicia-se quando S. pyogenes entra em contato com o epitélio da orofaringe ou com áreas de pele lesionada. Proteínas de adesão, principalmente proteína F, ácido lipoteicoico e outras adesinas de superfície, ligam-se à fibronectina da matriz extracelular, promovendo firme aderência ao tecido hospedeiro.",
        "Após a colonização, ocorre intensa multiplicação bacteriana na superfície epitelial, acompanhada da produção de diversos fatores de virulência que facilitam a invasão local e dificultam a eliminação pela resposta imune.",
        "A cápsula de ácido hialurônico, estruturalmente semelhante ao ácido hialurônico humano, reduz o reconhecimento imunológico por mimetismo molecular e dificulta a fagocitose.",
        "A proteína M bloqueia a deposição de C3b sobre a superfície bacteriana ao recrutar fator H do complemento, reduzindo significativamente a opsonização pelos neutrófilos.",
        "Peptidoglicano e ácido lipoteicoico ativam receptores Toll-like, principalmente TLR2, presentes em macrófagos e células dendríticas, iniciando intensa resposta inflamatória local.",
        "Macrófagos produzem IL-1β, TNF-α, IL-6 e diversas quimiocinas que promovem vasodilatação, aumento da permeabilidade vascular e recrutamento maciço de neutrófilos.",
        "A intensa infiltração neutrofílica explica a formação do exsudato purulento típico das amigdalites estreptocócicas.",
        "A estreptolisina O e a estreptolisina S promovem lise de hemácias, leucócitos e plaquetas, contribuindo para destruição tecidual e progressão da infecção.",
        "A estreptoquinase converte plasminogênio em plasmina, degradando coágulos de fibrina e facilitando disseminação pelos tecidos.",
        "A hialuronidase rompe a matriz extracelular rica em ácido hialurônico, permitindo avanço rápido entre os planos fasciais.",
        "DNases degradam o DNA liberado pelos neutrófilos durante a formação das NETs, reduzindo um importante mecanismo de defesa da imunidade inata.",
        "Algumas cepas produzem exotoxinas pirogênicas (SpeA, SpeC e outras) que atuam como superantígenos, ativando grande quantidade de linfócitos T independentemente do reconhecimento específico de antígenos.",
        "Essa ativação policlonal desencadeia intensa liberação de IL-2, IFN-γ, TNF-α e outras citocinas pró-inflamatórias, podendo culminar na síndrome do choque tóxico estreptocócico.",
        "Nas cepas produtoras de toxina eritrogênica ocorre vasodilatação difusa da pele, originando o exantema característico da escarlatina.",
        "Na fasciíte necrotizante, a combinação entre rápida disseminação pelos planos fasciais, intensa produção de enzimas extracelulares e resposta inflamatória exuberante leva à extensa necrose de tecidos profundos.",
        "Após resolução da infecção, componentes bacterianos podem desencadear complicações imunológicas tardias. Na febre reumática ocorre reação cruzada entre anticorpos contra proteína M e tecidos cardíacos, articulares e neurológicos. Na glomerulonefrite pós-estreptocócica ocorre deposição de imunocomplexos nos glomérulos renais."
      ],
      "Órgãos e células afetados": "Os principais órgãos acometidos são orofaringe, pele, tecido subcutâneo, fáscias, linfonodos regionais e corrente sanguínea. Nas formas invasivas pode atingir pulmões, músculos, coração, rins, cérebro e praticamente qualquer órgão. As principais células envolvidas na resposta imune são neutrófilos, macrófagos, células dendríticas, linfócitos Th17, células B produtoras de IgG e células endoteliais. Nas complicações imunológicas ocorre acometimento secundário de cardiomiócitos, válvulas cardíacas, glomérulos renais e tecido sinovial.",
      "Manifestações clínicas": [
        "As manifestações clínicas variam conforme o local acometido, a produção de toxinas e a resposta imunológica do hospedeiro.",
        "A faringite estreptocócica caracteriza-se por início súbito de febre, odinofagia intensa, hiperemia faríngea, exsudato purulento sobre as amígdalas, petéquias em palato e adenite cervical anterior dolorosa.",
        "A escarlatina corresponde à faringite causada por cepas produtoras de exotoxinas eritrogênicas, cursando com exantema puntiforme difuso, língua em morango, palidez perioral e descamação tardia.",
        "O impetigo caracteriza-se por vesículas e pústulas superficiais que evoluem para crostas melicéricas, predominando em crianças.",
        "A erisipela produz placa eritematosa elevada, brilhante, dolorosa e bem delimitada, geralmente associada à linfangite.",
        "A celulite acomete planos mais profundos, produzindo edema, dor e eritema difuso com limites pouco definidos.",
        "A fasciíte necrotizante apresenta dor intensa desproporcional ao exame físico inicial, edema rapidamente progressivo, necrose cutânea, bolhas hemorrágicas, crepitação ocasional e rápida evolução para choque séptico.",
        "A síndrome do choque tóxico estreptocócico cursa com hipotensão, insuficiência renal aguda, coagulopatia, lesão hepática, síndrome da angústia respiratória aguda e falência múltipla de órgãos.",
        "A febre reumática manifesta-se semanas após a faringite por cardite, poliartrite migratória, coreia de Sydenham, nódulos subcutâneos e eritema marginado.",
        "A glomerulonefrite pós-estreptocócica caracteriza-se por hematúria, edema, hipertensão arterial e redução transitória da função renal."
      ],
      "Doenças associadas": [
        "Faringite estreptocócica: principal causa bacteriana de faringite aguda, caracterizada por inflamação purulenta das amígdalas e da orofaringe, importante principalmente pelo risco de febre reumática quando não tratada adequadamente.",
        "Escarlatina: manifestação toxigênica decorrente da ação das exotoxinas pirogênicas estreptocócicas, cursando com exantema difuso, língua em morango e descamação cutânea.",
        "Impetigo: infecção superficial da epiderme caracterizada por vesículas que evoluem para crostas melicéricas, predominando em crianças e podendo preceder glomerulonefrite pós-estreptocócica.",
        "Erisipela: infecção aguda da derme superficial e vasos linfáticos, produzindo placa eritematosa brilhante, dolorosa e bem delimitada.",
        "Celulite: infecção da derme profunda e tecido subcutâneo, geralmente menos delimitada que a erisipela e frequentemente acompanhada de edema importante.",
        "Fasciíte necrotizante: infecção rapidamente progressiva dos planos fasciais com necrose extensa, elevada mortalidade e necessidade de tratamento cirúrgico imediato.",
        "Síndrome do choque tóxico estreptocócico: doença sistêmica mediada por superantígenos, caracterizada por tempestade de citocinas, hipotensão e falência múltipla de órgãos.",
        "Linfangite: inflamação dos vasos linfáticos produzindo estrias eritematosas ascendentes em membros acometidos.",
        "Bacteremia e sepse: disseminação hematogênica da bactéria podendo originar infecções metastáticas e choque séptico.",
        "Febre reumática: complicação autoimune pós-faringite causada por reação cruzada entre proteína M e tecidos do hospedeiro.",
        "Glomerulonefrite pós-estreptocócica: complicação imunológica decorrente da deposição de imunocomplexos nos glomérulos após infecção faríngea ou cutânea."
      ],
      "Achados para suspeita diagnóstica": [
        "β-hemólise em ágar sangue.",
        "Grupo A de Lancefield.",
        "Catalase negativa.",
        "Sensibilidade à bacitracina.",
        "Proteína M.",
        "Faringite purulenta sem tosse.",
        "Exsudato amigdaliano.",
        "Petéquias em palato.",
        "Língua em morango.",
        "Exantema escarlatiniforme.",
        "Erisipela bem delimitada.",
        "Dor desproporcional sugerindo fasciíte necrotizante.",
        "ASLO elevada após faringite.",
        "Anti-DNase B elevada após impetigo.",
        "História recente de faringite antes de febre reumática.",
        "Hematúria após infecção estreptocócica.",
        "Choque rapidamente progressivo associado a infecção de partes moles."
      ],
      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, exames microbiológicos e investigação das possíveis complicações imunológicas.",
        "A coloração de Gram demonstra cocos Gram-positivos dispostos em cadeias, característica típica dos estreptococos.",
        "A cultura em ágar sangue evidencia β-hemólise completa ao redor das colônias, resultado da ação da estreptolisina S.",
        "O teste da catalase negativo diferencia Streptococcus de Staphylococcus.",
        "A identificação do carboidrato C do grupo A ou métodos automatizados permitem confirmação da espécie.",
        "O teste rápido de detecção de antígeno estreptocócico (RADT) possui alta especificidade e fornece resultado em poucos minutos, sendo amplamente utilizado na faringite aguda.",
        "Resultado positivo no teste rápido confirma o diagnóstico de faringite estreptocócica. Em crianças, um resultado negativo deve ser confirmado por cultura devido à menor sensibilidade do teste.",
        "A cultura da orofaringe permanece o padrão-ouro para confirmação da faringite causada por S. pyogenes.",
        "Nas infecções invasivas devem ser realizadas hemoculturas, culturas de tecidos profundos, líquido articular ou secreções, conforme o foco infeccioso.",
        "Na fasciíte necrotizante, tomografia e principalmente ressonância magnética podem demonstrar espessamento fascial, edema profundo e presença de gás quando associado a infecção polimicrobiana.",
        "Na síndrome do choque tóxico estreptocócico, exames laboratoriais avaliam falência orgânica e culturas identificam o agente.",
        "Febre reumática é diagnosticada pelos critérios de Jones associados à comprovação de infecção estreptocócica prévia.",
        "A glomerulonefrite pós-estreptocócica é sugerida pela história clínica e confirmada por exames laboratoriais, incluindo redução do complemento C3 e evidência sorológica de infecção recente.",
        {
          "Sorologia": {
            "ASLO": "Detecta anticorpos contra estreptolisina O. Eleva-se principalmente após faringite estreptocócica, atingindo pico entre 3 e 5 semanas. Auxilia no diagnóstico retrospectivo da febre reumática.",
            "Anti-DNase B": "Detecta anticorpos contra DNase B. Eleva-se tanto após infecções faríngeas quanto cutâneas, sendo especialmente útil na investigação da glomerulonefrite pós-estreptocócica após impetigo.",
            "Outros anticorpos": "Anti-hialuronidase e anti-estreptoquinase podem complementar a investigação quando necessário, embora sejam menos utilizados na prática clínica."
          }
        }
      ],
      "Achados histológicos": [
        "Faringite: infiltrado inflamatório predominantemente neutrofílico envolvendo epitélio e tecido linfoide das amígdalas, frequentemente associado a exsudato fibrinopurulento superficial.",
        "Impetigo: vesículas ou pústulas intraepidérmicas preenchidas por neutrófilos, fibrina e numerosas bactérias.",
        "Erisipela: intenso infiltrado neutrofílico na derme superficial acompanhado por edema e dilatação dos vasos linfáticos.",
        "Celulite: inflamação neutrofílica difusa acometendo derme profunda e tecido celular subcutâneo.",
        "Fasciíte necrotizante: extensa necrose da fáscia superficial e profunda, trombose de pequenos vasos, edema intenso e relativamente poucas bactérias visíveis nas fases iniciais, apesar da destruição tecidual exuberante.",
        "Endocardite estreptocócica: vegetações compostas por fibrina, plaquetas, neutrófilos e colônias bacterianas aderidas às válvulas.",
        "Febre reumática: presença dos nódulos de Aschoff no miocárdio, constituídos por infiltrado inflamatório granulomatoso contendo linfócitos T, plasmócitos e macrófagos ativados (células de Anitschkow).",
        "Glomerulonefrite pós-estreptocócica: glomérulos difusamente hipercelulares por proliferação endocapilar e infiltração de neutrófilos, associados à deposição granular de imunocomplexos contendo IgG e C3."
      ],
      "Lâminas clássicas": [
        "Ágar sangue demonstrando β-hemólise completa ao redor das colônias de S. pyogenes.",
        "Coloração de Gram mostrando cocos Gram-positivos organizados em cadeias.",
        "Amígdala com exsudato purulento rico em neutrófilos na faringite estreptocócica.",
        "Pele com infiltrado neutrofílico superficial na erisipela.",
        "Fáscia profunda com necrose extensa na fasciíte necrotizante.",
        "Vegetações valvares contendo fibrina e colônias bacterianas.",
        "Nódulo de Aschoff no miocárdio na febre reumática.",
        "Glomérulo hipercelular com depósitos granulares de IgG e C3 na glomerulonefrite pós-estreptocócica."
      ],
      "Alterações laboratoriais": [
        "Leucocitose com neutrofilia: reflete intensa resposta inflamatória contra bactéria extracelular.",
        "Desvio à esquerda: indica aumento da produção medular de neutrófilos durante infecção aguda.",
        "PCR elevada: consequência da intensa produção hepática estimulada principalmente por IL-6.",
        "VHS elevada: acompanha o aumento das proteínas de fase aguda e correlaciona-se com atividade inflamatória.",
        "ASLO elevada: demonstra infecção recente por cepas produtoras de estreptolisina O, sendo útil principalmente na febre reumática.",
        "Anti-DNase B elevada: sugere infecção estreptocócica prévia, principalmente após impetigo.",
        "Hemoculturas positivas: confirmam bacteremia nas formas invasivas.",
        "Redução do complemento C3: característica da glomerulonefrite pós-estreptocócica devido ao consumo do complemento pelos imunocomplexos.",
        "Proteinúria e hematúria: refletem lesão glomerular na glomerulonefrite.",
        "Elevação de ureia e creatinina: indicam comprometimento da função renal quando presente.",
        "Lactato elevado: sugere hipoperfusão tecidual em choque séptico.",
        "Coagulopatia e plaquetopenia: podem ocorrer na síndrome do choque tóxico estreptocócico."
      ],
      "Complicações": [
        "Abscesso periamigdaliano.",
        "Abscesso retrofaríngeo.",
        "Otite média aguda.",
        "Sinusite bacteriana.",
        "Mastoidite.",
        "Linfadenite cervical supurativa.",
        "Bacteremia.",
        "Sepse.",
        "Fasciíte necrotizante.",
        "Síndrome do choque tóxico estreptocócico.",
        "Miosite estreptocócica.",
        "Pneumonia invasiva.",
        "Endocardite.",
        "Febre reumática aguda.",
        "Doença cardíaca reumática crônica.",
        "Glomerulonefrite pós-estreptocócica.",
        "Falência múltipla de órgãos.",
        "Óbito nas formas invasivas."
      ],
      "Imunologia": [
        "A resposta imune inicia-se pelo reconhecimento do peptidoglicano e do ácido lipoteicoico pelos receptores TLR2 presentes em macrófagos, células dendríticas e neutrófilos.",
        "A ativação desses receptores desencadeia sinalização via MyD88 e NF-κB, culminando na produção de IL-1β, TNF-α, IL-6 e diversas quimiocinas inflamatórias.",
        "Essas citocinas promovem intensa migração de neutrófilos para o foco infeccioso, característica marcante das infecções estreptocócicas supurativas.",
        "O sistema complemento deposita C3b sobre a superfície bacteriana, facilitando opsonização e fagocitose.",
        "Células dendríticas apresentam antígenos bacterianos aos linfócitos T CD4+, induzindo principalmente resposta Th17.",
        "IL-17 estimula produção de G-CSF e recrutamento adicional de neutrófilos.",
        "IL-22 fortalece a barreira epitelial e aumenta a produção de peptídeos antimicrobianos.",
        "Anticorpos IgG neutralizam toxinas e favorecem opsonização das bactérias.",
        "Na febre reumática ocorre resposta autoimune mediada principalmente por mimetismo molecular entre proteína M e proteínas cardíacas.",
        "Na glomerulonefrite pós-estreptocócica ocorre deposição de imunocomplexos contendo antígenos estreptocócicos, IgG e complemento nos glomérulos renais."
      ],
      "Evasão imune": [
        "A principal estratégia de evasão imune de S. pyogenes é impedir a opsonização e a fagocitose pelos neutrófilos, principais células responsáveis pela eliminação da bactéria.",
        "A proteína M liga-se ao fator H do complemento, acelerando a degradação de C3b e reduzindo significativamente a deposição desse importante opsonino sobre a superfície bacteriana.",
        "A cápsula de ácido hialurônico apresenta composição semelhante ao ácido hialurônico presente na matriz extracelular humana, funcionando como mecanismo de mimetismo molecular e dificultando o reconhecimento pelo sistema imune.",
        "A proteína M também interfere diretamente na fagocitose, reduzindo a aderência dos neutrófilos à superfície bacteriana.",
        "A C5a-peptidase degrada C5a, um dos principais fatores quimiotáticos do complemento, diminuindo o recrutamento de neutrófilos para o foco infeccioso.",
        "As DNases degradam o DNA extracelular liberado pelos neutrófilos durante a formação das NETs (Neutrophil Extracellular Traps), permitindo que a bactéria escape dessas armadilhas.",
        "A estreptolisina O e a estreptolisina S lisam neutrófilos, macrófagos e outras células da resposta imune, reduzindo a eficiência da defesa local.",
        "A rápida disseminação pelos tecidos, favorecida por estreptoquinase e hialuronidase, permite que a bactéria ultrapasse as barreiras antes que a resposta inflamatória consiga contê-la.",
        "Os superantígenos estreptocócicos ativam simultaneamente grande número de linfócitos T, produzindo intensa liberação de citocinas. Apesar da resposta inflamatória exuberante, essa ativação é inespecífica e pouco eficiente para eliminar a bactéria, contribuindo para choque tóxico.",
        "A elevada variabilidade antigênica da proteína M, com mais de 250 sorotipos descritos, dificulta o desenvolvimento de imunidade protetora duradoura, permitindo reinfecções ao longo da vida."
      ],
      "Vigilância, prevenção e controle": [
        "O diagnóstico precoce e o tratamento adequado da faringite estreptocócica constituem a principal medida para prevenir febre reumática.",
        "Pacientes com faringite devem permanecer afastados de atividades escolares ou laborais por pelo menos 24 horas após o início da antibioticoterapia.",
        "Higienização frequente das mãos reduz significativamente a transmissão por secreções respiratórias.",
        "Cobrir boca e nariz durante tosse ou espirros diminui a disseminação por gotículas.",
        "Objetos compartilhados, utensílios e brinquedos devem ser higienizados em ambientes com surtos.",
        "O tratamento adequado das infecções cutâneas reduz a ocorrência de glomerulonefrite pós-estreptocócica.",
        "Em casos de fasciíte necrotizante, o reconhecimento precoce e o desbridamento cirúrgico imediato são fundamentais para reduzir mortalidade.",
        "Pacientes com doença invasiva devem ser monitorados quanto ao desenvolvimento de choque séptico e falência de múltiplos órgãos.",
        "Não existe vacina aprovada para prevenção de infecções por Streptococcus pyogenes devido à grande variabilidade antigênica da proteína M.",
        "Pacientes com história de febre reumática devem receber profilaxia secundária prolongada com penicilina benzatina para prevenir novos episódios de faringite e recorrência da doença."
      ],
      "Tratamento": [
        "A penicilina permanece o tratamento de escolha para praticamente todas as infecções por Streptococcus pyogenes, pois não há resistência clínica significativa descrita.",
        "Na faringite estreptocócica, penicilina benzatina em dose única intramuscular ou penicilina V/amoxicilina por via oral durante 10 dias constituem o tratamento padrão.",
        "Pacientes alérgicos à penicilina podem receber macrolídeos ou clindamicina, considerando o perfil local de resistência.",
        "A escarlatina recebe o mesmo tratamento da faringite, pois representa manifestação toxigênica da mesma infecção.",
        "Erisipela e celulite leves podem ser tratadas com penicilinas ou cefalosporinas de primeira geração.",
        "Infecções invasivas exigem antibioticoterapia intravenosa, geralmente com penicilina cristalina em altas doses.",
        "Na fasciíte necrotizante e na síndrome do choque tóxico estreptocócico recomenda-se associação entre penicilina cristalina e clindamicina.",
        "A clindamicina reduz a síntese de proteínas bacterianas, diminuindo rapidamente a produção de exotoxinas e mantendo atividade mesmo durante fases de baixo crescimento bacteriano.",
        "O tratamento cirúrgico é obrigatório na fasciíte necrotizante, com desbridamento amplo e repetido sempre que necessário.",
        "Choque tóxico estreptocócico exige suporte intensivo, reposição volêmica, drogas vasoativas quando indicadas e controle do foco infeccioso.",
        "Na febre reumática, além da erradicação da bactéria, utiliza-se tratamento anti-inflamatório e profilaxia secundária prolongada com penicilina benzatina.",
        "Na glomerulonefrite pós-estreptocócica o tratamento é predominantemente de suporte, incluindo controle da hipertensão, do edema e da função renal."
      ],
      "Resistência medicamentosa": [
        "Diferentemente de diversos outros cocos Gram-positivos, Streptococcus pyogenes permanece universalmente sensível à penicilina desde sua introdução na prática clínica.",
        "Até o momento não há descrição consistente de resistência clínica mediada por alteração das proteínas ligadoras de penicilina (PBPs).",
        "Resistência a macrolídeos pode ocorrer por metilação do RNA ribossômico (genes erm) ou por bombas de efluxo (genes mef), apresentando distribuição variável conforme a região geográfica.",
        "Também existem cepas resistentes à clindamicina, principalmente quando associadas ao fenótipo MLSB induzível.",
        "O uso racional de antibióticos permanece importante para evitar expansão dessas cepas resistentes.",
        "Como não há resistência significativa à penicilina, esse antibiótico continua sendo a terapia de primeira linha para infecções estreptocócicas."
      ]
    },
    "diferenciais": [
      [
        "Faringite viral",
        "Costuma apresentar tosse, coriza, conjuntivite, rouquidão e úlceras orais, achados incomuns na faringite estreptocócica."
      ],
      [
        "Mononucleose infecciosa",
        "Produz exsudato amigdaliano semelhante, porém associa-se a linfadenomegalia generalizada, hepatoesplenomegalia e linfócitos atípicos."
      ],
      [
        "Staphylococcus aureus",
        "Produz principalmente abscessos e infecções purulentas localizadas; não está relacionado à febre reumática nem à glomerulonefrite pós-faringite."
      ],
      [
        "Streptococcus agalactiae",
        "Pertence ao grupo B de Lancefield e está associado principalmente à sepse e meningite neonatal."
      ],
      [
        "Arcanobacterium haemolyticum",
        "Pode causar faringite com exantema semelhante à escarlatina, porém ocorre principalmente em adolescentes e apresenta características microbiológicas diferentes."
      ],
      [
        "Corynebacterium diphtheriae",
        "Forma pseudomembranas aderentes e produz toxina diftérica, diferentemente do exsudato facilmente removível da faringite estreptocócica."
      ],
      [
        "Neisseria gonorrhoeae",
        "Pode causar faringite em indivíduos sexualmente ativos, sendo diferenciada por cultura, PCR ou teste molecular."
      ]
    ],
    "tags": [
      "#StreptococcusPyogenes",
      "#EGA",
      "#GAS",
      "#GrupoA",
      "#BetaHemolitico",
      "#ProteinaM",
      "#Faringite",
      "#Escarlatina",
      "#Impetigo",
      "#Erisipela",
      "#Celulite",
      "#FasciiteNecrotizante",
      "#ChoqueToxico",
      "#FebreReumatica",
      "#Glomerulonefrite",
      "#ASLO",
      "#AntiDNaseB",
      "#StreptolisinaO",
      "#StreptolisinaS",
      "#Streptoquinase",
      "#Hialuronidase",
      "#Superantigeno",
      "#Penicilina",
      "#Clindamicina",
      "#CatalaseNegativa",
      "#GramPositivo",
      "#CocosEmCadeia"
    ]
  },
  "streptococcus_agalactiae": {
    "nome": "Streptococcus agalactiae",
    "grupo": "Estreptococcias",
    "agenteCurto": "EGB",
    "agente": "Streptococcus agalactiae, estreptococo β-hemolítico do grupo B de Lancefield, principal agente de sepse e meningite neonatal e importante causa de infecções em gestantes, idosos e imunossuprimidos.",
    "transmissao": "Transmissão vertical durante o trabalho de parto por colonização materna do trato genital, além de transmissão horizontal por contato com secreções colonizadas e infecções oportunistas em adultos.",
    "orgaos": "Trato genital feminino, trato urinário, pulmões, corrente sanguínea, meninges, ossos, articulações, pele e tecidos moles.",
    "diagnostico": "Cultura, coloração de Gram, pesquisa de colonização vaginal e retal em gestantes, hemoculturas, líquor, antibiograma e exames de imagem conforme o foco infeccioso.",
    "laboratorio": "Leucocitose com neutrofilia, PCR elevada, hemoculturas positivas, culturas vaginais positivas em gestantes colonizadas e líquor alterado na meningite neonatal.",
    "complicacoes": "Sepse neonatal precoce, meningite neonatal, pneumonia neonatal, óbito neonatal, bacteremia materna, corioamnionite, endometrite puerperal e infecções invasivas em adultos.",
    "sintomas": [
      {
        "nome": "grupo B de Lancefield",
        "peso": 5
      },
      {
        "nome": "sepse neonatal",
        "peso": 5
      },
      {
        "nome": "meningite neonatal",
        "peso": 5
      },
      {
        "nome": "colonizacao vaginal",
        "peso": 5
      },
      {
        "nome": "profilaxia intraparto",
        "peso": 5
      },
      {
        "nome": "transmissao vertical",
        "peso": 5
      },
      {
        "nome": "pneumonia neonatal",
        "peso": 4
      },
      {
        "nome": "corioamnionite",
        "peso": 4
      },
      {
        "nome": "endometrite puerperal",
        "peso": 4
      },
      {
        "nome": "bacteremia",
        "peso": 4
      },
      {
        "nome": "prematuridade",
        "peso": 3
      },
      {
        "nome": "ruptura prolongada de membranas",
        "peso": 3
      },
      {
        "nome": "febre materna",
        "peso": 3
      },
      {
        "nome": "desconforto respiratorio neonatal",
        "peso": 3
      },
      {
        "nome": "hipotonia neonatal",
        "peso": 2
      },
      {
        "nome": "letargia",
        "peso": 2
      },
      {
        "nome": "recem nascido",
        "peso": 2
      },
      {
        "nome": "diabetes",
        "peso": 2
      },
      {
        "nome": "idoso",
        "peso": 1
      },
      {
        "nome": "imunossupressao",
        "peso": 1
      }
    ],
    "resumo": {
      "Identificação": "Streptococcus agalactiae é o estreptococo β-hemolítico do grupo B de Lancefield (EGB). Coloniza frequentemente o trato gastrointestinal e genital feminino de forma assintomática, mas constitui a principal causa de sepse, pneumonia e meningite neonatal. Também pode causar infecções invasivas em gestantes, idosos e indivíduos imunossuprimidos.",
      "Agente etiológico": "Streptococcus agalactiae pertence à família Streptococcaceae. É um coco Gram-positivo disposto em cadeias, catalase negativo, β-hemolítico e classificado no grupo B de Lancefield pelo carboidrato específico presente em sua parede celular.",
      "Nomenclatura": [
        "Streptococcus refere-se ao crescimento em cadeias.",
        "Agalactiae significa 'sem leite', denominação histórica relacionada à mastite bovina.",
        "EGB significa Estreptococo β-hemolítico do Grupo B.",
        "GBS (Group B Streptococcus) corresponde à nomenclatura internacional."
      ],
      "Características microbiológicas": [
        "Coco Gram-positivo.",
        "Disposição em cadeias.",
        "Catalase negativo.",
        "β-hemolítico.",
        "Grupo B de Lancefield.",
        "Anaeróbio facultativo.",
        "Não esporulado.",
        "Imóvel.",
        "Teste CAMP positivo.",
        "Hidrólise do hipurato positiva.",
        "Coloniza trato gastrointestinal e genital."
      ],
      "Estruturas importantes": [
        "Parede celular rica em peptidoglicano e ácido lipoteicoico.",
        "Cápsula polissacarídica rica em ácido siálico, principal fator de virulência.",
        "Proteínas de adesão que facilitam colonização do epitélio vaginal e respiratório.",
        "Pili envolvidos na aderência e formação de biofilme.",
        "β-hemolisina/citolisina com atividade citotóxica."
      ],
      "Fatores de virulência": [
        "A cápsula polissacarídica rica em ácido siálico reduz a ativação do complemento e dificulta a fagocitose.",
        "Proteínas de superfície promovem aderência ao epitélio vaginal, intestinal e respiratório.",
        "A β-hemolisina/citolisina lesiona células epiteliais, endoteliais e fagócitos.",
        "Pili favorecem colonização persistente e invasão dos tecidos.",
        "Proteases e enzimas extracelulares facilitam disseminação local.",
        "A capacidade de sobreviver na corrente sanguínea favorece bacteremia e disseminação hematogênica para o sistema nervoso central neonatal."
      ],
      "Formas de infecção": "A maioria dos adultos colonizados permanece assintomática. Durante o trabalho de parto ou após ruptura das membranas ovulares, o recém-nascido entra em contato com secreções vaginais contendo a bactéria, adquirindo colonização da pele, trato respiratório e trato gastrointestinal. Em adultos, a infecção geralmente ocorre por translocação da microbiota ou como infecção oportunista.",
      "Epidemiologia e fatores de risco": [
        "Colonização vaginal ocorre em aproximadamente 15–30% das gestantes.",
        "Prematuridade.",
        "Ruptura de membranas superior a 18 horas.",
        "Febre intraparto.",
        "História prévia de recém-nascido com doença por EGB.",
        "Bacteriúria por EGB durante a gestação.",
        "Diabetes mellitus.",
        "Idosos.",
        "Doença hepática.",
        "Neoplasias.",
        "Imunossupressão."
      ],
      "Ciclo de vida": [
        "A bactéria coloniza inicialmente o trato gastrointestinal humano, considerado seu reservatório natural.",
        "A partir do intestino pode colonizar o períneo e o trato genital feminino sem produzir sintomas.",
        "Durante a gestação essa colonização geralmente permanece assintomática.",
        "No momento do parto, especialmente após ruptura das membranas, o recém-nascido entra em contato direto com secreções vaginais colonizadas.",
        "A bactéria adere ao epitélio respiratório e gastrointestinal do neonato utilizando proteínas de adesão e pili.",
        "Nos recém-nascidos suscetíveis, principalmente prematuros, ocorre invasão da corrente sanguínea, produzindo sepse precoce.",
        "A disseminação hematogênica permite acometimento pulmonar, meninges e outros órgãos.",
        "Nos adultos imunocomprometidos, a infecção pode surgir a partir da colonização do próprio trato gastrointestinal ou genital, evoluindo para bacteremia, infecção urinária, pele, partes moles ou osteoarticulares."
      ],
      "Patogênese": [
        "Após aderir ao epitélio vaginal ou respiratório, S. agalactiae multiplica-se localmente e utiliza sua cápsula rica em ácido siálico para evitar a ativação do complemento.",
        "O ácido siálico liga-se ao fator H, reduzindo a deposição de C3b e dificultando a fagocitose pelos neutrófilos.",
        "A β-hemolisina/citolisina provoca lesão das células epiteliais e endoteliais, favorecendo invasão tecidual.",
        "Nos recém-nascidos, a imaturidade da resposta imune, a menor atividade do complemento e a baixa concentração de anticorpos maternos específicos facilitam a bacteremia.",
        "Após atingir a circulação, a bactéria pode atravessar a barreira hematoencefálica, originando meningite neonatal.",
        "Em adultos, o mecanismo patogênico é semelhante, porém geralmente depende da presença de doenças de base que comprometam a imunidade."
      ],
      "Órgãos e células afetados": "O principal reservatório é o trato gastrointestinal, seguido do trato genital feminino. A bactéria acomete pulmões, corrente sanguínea e meninges em neonatos. Em adultos pode infectar trato urinário, pele, partes moles, ossos, articulações e válvulas cardíacas. Neutrófilos, macrófagos, complemento e anticorpos IgG constituem os principais mecanismos de defesa.",
      "Manifestações clínicas": [
        "Sepse neonatal precoce nas primeiras 24–48 horas de vida com desconforto respiratório, letargia, hipotonia, dificuldade alimentar, instabilidade térmica e choque.",
        "Pneumonia neonatal caracterizada por insuficiência respiratória precoce.",
        "Meningite neonatal, geralmente de início tardio, cursando com irritabilidade, convulsões, abaulamento de fontanela e alteração do nível de consciência.",
        "Corioamnionite durante a gestação.",
        "Endometrite puerperal.",
        "Infecção urinária durante a gestação.",
        "Bacteremia em idosos e imunossuprimidos.",
        "Infecção de pele e partes moles.",
        "Artrite séptica e osteomielite.",
        "Endocardite infecciosa, menos frequente."
      ],
      "Achados para suspeita diagnóstica": [
        "Recém-nascido com sepse nas primeiras 48 horas de vida.",
        "Gestante colonizada por EGB.",
        "Teste CAMP positivo.",
        "Grupo B de Lancefield.",
        "Cultura vaginal positiva no rastreamento entre 35 e 37 semanas.",
        "Prematuridade associada à sepse.",
        "Ruptura prolongada de membranas.",
        "Bacteriúria por EGB durante a gestação.",
        "Meningite neonatal."
      ],
      "Diagnóstico": [
        "O diagnóstico depende da correlação entre quadro clínico, cultura e fatores de risco obstétricos ou neonatais.",
        "A coloração de Gram demonstra cocos Gram-positivos dispostos em cadeias.",
        "A cultura permanece como padrão-ouro para identificação da bactéria em sangue, líquor, urina, secreções vaginais, placenta ou outros materiais clínicos.",
        "O rastreamento universal da colonização materna é realizado por cultura de swab vaginal e retal entre 35 e 37 semanas de gestação.",
        "A presença de bacteriúria por EGB em qualquer momento da gestação indica colonização intensa e constitui indicação de profilaxia intraparto, independentemente do resultado do swab.",
        "O teste CAMP é positivo e auxilia na identificação laboratorial da espécie.",
        "A hidrólise do hipurato também auxilia na identificação microbiológica.",
        "Hemoculturas são fundamentais nos casos de bacteremia neonatal ou infecção invasiva em adultos.",
        "Na meningite neonatal, o líquor demonstra pleocitose neutrofílica, hiperproteinorraquia, hipoglicorraquia e cultura positiva.",
        "Métodos moleculares, como PCR, podem ser utilizados quando a cultura é negativa ou quando há necessidade de diagnóstico rápido.",
        "Radiografia de tórax pode demonstrar infiltrado difuso nos casos de pneumonia neonatal.",
        "Ecocardiografia é indicada quando há suspeita de endocardite."
      ],
      "Achados histológicos": [
        "Pulmões: infiltrado neutrofílico difuso preenchendo alvéolos, edema intersticial e áreas de consolidação na pneumonia neonatal.",
        "Meninges: intenso infiltrado neutrofílico envolvendo leptomeninges, congestão vascular e edema cerebral na meningite neonatal.",
        "Placenta: corioamnionite aguda caracterizada por infiltrado neutrofílico nas membranas ovulares.",
        "Cordão umbilical: funisite com infiltrado neutrofílico ao redor dos vasos umbilicais.",
        "Pele e partes moles: infiltrado neutrofílico difuso com necrose variável nas infecções invasivas.",
        "Endocárdio: vegetações compostas por fibrina, plaquetas e colônias bacterianas nos casos de endocardite.",
        "Não há lesões histológicas específicas exclusivas de Streptococcus agalactiae; os achados refletem inflamação supurativa aguda."
      ],
      "Lâminas clássicas": [
        "Coloração de Gram mostrando cocos Gram-positivos em cadeias.",
        "Ágar sangue demonstrando β-hemólise.",
        "Teste CAMP positivo com intensificação da hemólise próxima ao S. aureus.",
        "Placenta com corioamnionite aguda.",
        "Pulmão neonatal com pneumonia supurativa difusa.",
        "Meninges com infiltrado neutrofílico intenso na meningite neonatal."
      ],
      "Alterações laboratoriais": [
        "Leucocitose com neutrofilia: indica resposta inflamatória bacteriana aguda.",
        "Leucopenia neonatal: pode ocorrer nos quadros sépticos graves e associa-se a pior prognóstico.",
        "PCR elevada: reflete resposta inflamatória sistêmica induzida principalmente por IL-6.",
        "Procalcitonina elevada: auxilia na suspeita de sepse bacteriana neonatal.",
        "Hemoculturas positivas: confirmam bacteremia e orientam o tratamento.",
        "Líquor com aumento de proteínas: indica aumento da permeabilidade da barreira hematoencefálica na meningite.",
        "Hipoglicorraquia: consequência do consumo de glicose por bactérias e células inflamatórias.",
        "Pleocitose neutrofílica no líquor: característica da meningite bacteriana.",
        "Cultura vaginal positiva: demonstra colonização materna e orienta profilaxia intraparto.",
        "Urocultura positiva durante a gestação: indica colonização intensa e maior risco de transmissão neonatal."
      ],
      "Complicações": [
        "Sepse neonatal precoce.",
        "Sepse neonatal tardia.",
        "Pneumonia neonatal.",
        "Meningite neonatal.",
        "Choque séptico.",
        "Insuficiência respiratória.",
        "Convulsões.",
        "Hidrocefalia pós-meningite.",
        "Perda auditiva neurossensorial.",
        "Déficits neurológicos permanentes.",
        "Óbito neonatal.",
        "Corioamnionite.",
        "Endometrite puerperal.",
        "Parto prematuro.",
        "Bacteremia materna.",
        "Osteomielite.",
        "Artrite séptica.",
        "Endocardite."
      ],
      "Imunologia": [
        "Peptidoglicano e ácido lipoteicoico são reconhecidos principalmente por TLR2 em macrófagos e células dendríticas.",
        "A ativação desses receptores desencadeia sinalização via MyD88 e NF-κB, induzindo produção de IL-1β, TNF-α e IL-6.",
        "Essas citocinas promovem recrutamento de neutrófilos para o foco infeccioso.",
        "O complemento representa um dos principais mecanismos de defesa contra S. agalactiae.",
        "A deposição de C3b facilita opsonização e fagocitose pelos neutrófilos.",
        "A resposta humoral é particularmente importante, sendo os anticorpos maternos IgG transferidos pela placenta fundamentais para proteção neonatal.",
        "Prematuros apresentam menor transferência placentária de IgG e, consequentemente, maior suscetibilidade à doença invasiva.",
        "A deficiência funcional do complemento e a menor atividade dos neutrófilos no período neonatal aumentam significativamente o risco de bacteremia e meningite."
      ],
      "Evasão imune": [
        "O principal mecanismo de evasão imune de Streptococcus agalactiae é sua cápsula polissacarídica rica em ácido siálico, que mimetiza glicoconjugados presentes nas células humanas.",
        "O ácido siálico liga-se ao fator H do complemento, reduzindo a ativação da via alternativa e diminuindo a deposição de C3b sobre a superfície bacteriana.",
        "A redução da opsonização dificulta significativamente a fagocitose pelos neutrófilos e macrófagos.",
        "A β-hemolisina/citolisina promove lise de neutrófilos, macrófagos e células epiteliais, favorecendo invasão tecidual.",
        "Proteases extracelulares degradam componentes da matriz extracelular e facilitam disseminação local.",
        "Algumas cepas produzem biofilme, aumentando a persistência no trato genital feminino e em dispositivos médicos.",
        "A aderência eficiente ao epitélio vaginal permite colonização prolongada sem desencadear resposta inflamatória intensa.",
        "Nos recém-nascidos, a imaturidade da resposta imune representa importante fator para a sobrevivência bacteriana, uma vez que há menor atividade do complemento, menor capacidade de opsonização e função neutrofílica reduzida.",
        "A baixa concentração de anticorpos maternos específicos contra os sorotipos capsulares aumenta ainda mais a suscetibilidade neonatal à infecção invasiva."
      ],
      "Vigilância, prevenção e controle": [
        "A principal estratégia de prevenção consiste no rastreamento universal da colonização por EGB entre 35 e 37 semanas de gestação através de swab vaginal e retal.",
        "Gestantes com cultura positiva devem receber antibioticoprofilaxia intraparto para reduzir a transmissão vertical.",
        "Penicilina G intravenosa constitui o esquema de escolha para profilaxia intraparto.",
        "Ampicilina é alternativa igualmente eficaz quando a penicilina não está disponível.",
        "Gestantes alérgicas à penicilina podem receber cefazolina, clindamicina ou vancomicina conforme o tipo de alergia e o perfil de sensibilidade da cepa.",
        "A profilaxia intraparto reduz drasticamente a incidência de sepse neonatal precoce, mas não previne a doença de início tardio.",
        "Bacteriúria por Streptococcus agalactiae durante qualquer momento da gestação indica colonização intensa e constitui indicação automática de profilaxia intraparto.",
        "Gestantes com filho anterior acometido por doença invasiva causada por EGB também devem receber profilaxia independentemente do resultado do rastreamento.",
        "A identificação precoce de sinais de sepse neonatal permite início imediato da antibioticoterapia e melhora significativa do prognóstico.",
        "Diversas vacinas capsulares conjugadas encontram-se em desenvolvimento visando aumentar a transferência placentária de anticorpos protetores ao recém-nascido, porém nenhuma encontra-se disponível para uso rotineiro."
      ],
      "Tratamento": [
        "Penicilina G permanece como antibiótico de escolha para praticamente todas as infecções causadas por Streptococcus agalactiae.",
        "Ampicilina é amplamente utilizada principalmente em neonatos devido ao excelente perfil de segurança.",
        "Na suspeita de sepse neonatal, recomenda-se tratamento empírico inicial com ampicilina associada a um aminoglicosídeo, geralmente gentamicina, até confirmação microbiológica.",
        "Após identificação do agente, a terapia pode ser ajustada para penicilina G isoladamente nos casos sensíveis.",
        "Na meningite neonatal utiliza-se penicilina G ou ampicilina em doses elevadas por período prolongado, geralmente entre 14 e 21 dias.",
        "Infecções osteoarticulares e endocardite exigem tratamento prolongado, frequentemente superior a quatro semanas.",
        "Pacientes alérgicos à penicilina podem receber cefazolina quando a alergia não for imediata ou vancomicina nas hipersensibilidades graves.",
        "A antibioticoterapia intraparto possui finalidade exclusivamente preventiva e não substitui o tratamento da gestante quando houver infecção clínica estabelecida.",
        "O suporte intensivo neonatal, incluindo ventilação mecânica, reposição volêmica e drogas vasoativas quando necessárias, constitui parte essencial do tratamento das formas graves."
      ],
      "Resistência medicamentosa": [
        "Streptococcus agalactiae permanece altamente sensível à penicilina, que continua sendo o tratamento de primeira escolha.",
        "Pequenos aumentos da concentração inibitória mínima para β-lactâmicos foram descritos em algumas cepas, porém a resistência clínica permanece extremamente rara.",
        "Resistência a eritromicina e clindamicina tem aumentado progressivamente em diversos países, principalmente pela aquisição dos genes erm e mef.",
        "Antes da utilização de clindamicina como profilaxia intraparto em pacientes alérgicas, recomenda-se avaliação da sensibilidade da cepa.",
        "Vancomicina mantém excelente atividade contra cepas resistentes aos macrolídeos.",
        "O uso racional de antibióticos durante a gestação e em ambiente hospitalar é importante para evitar seleção de cepas resistentes."
      ]
    },
    "diferenciais": [
      [
        "Streptococcus pyogenes",
        "Pertence ao grupo A de Lancefield e está relacionado principalmente à faringite, escarlatina, erisipela e febre reumática."
      ],
      [
        "Streptococcus pneumoniae",
        "É α-hemolítico, encapsulado e principal agente de pneumonia, meningite e otite média, não estando associado à transmissão vertical."
      ],
      [
        "Escherichia coli",
        "Outra importante causa de sepse neonatal; diferencia-se por ser bacilo Gram-negativo e por características microbiológicas distintas."
      ],
      [
        "Listeria monocytogenes",
        "Pode causar sepse e meningite neonatal por transmissão vertical, porém é um bacilo Gram-positivo intracelular facultativo."
      ],
      [
        "Enterococcus spp.",
        "Cocos Gram-positivos geralmente γ-hemolíticos, associados principalmente a infecções urinárias e hospitalares."
      ],
      [
        "Staphylococcus aureus",
        "Produz infecções purulentas e abscessos, sendo catalase positivo e coagulase positivo."
      ],
      [
        "Staphylococcus epidermidis",
        "Importante agente de sepse neonatal relacionada a cateter, porém coagulase negativo e fortemente associado à formação de biofilme."
      ]
    ],
    "tags": [
      "#StreptococcusAgalactiae",
      "#EGB",
      "#GBS",
      "#GrupoB",
      "#BetaHemolitico",
      "#SepseNeonatal",
      "#MeningiteNeonatal",
      "#PneumoniaNeonatal",
      "#ColonizacaoMaterna",
      "#TransmissaoVertical",
      "#ProfilaxiaIntraparto",
      "#SwabVaginal",
      "#TesteCAMP",
      "#Hipurato",
      "#Capsula",
      "#AcidoSialico",
      "#Penicilina",
      "#Ampicilina",
      "#Gentamicina",
      "#Corioamnionite",
      "#Endometrite",
      "#Prematuridade",
      "#GramPositivo",
      "#CocosEmCadeia"
    ]
  },
  "streptococcus_pneumoniae": {
    "nome": "Streptococcus pneumoniae",
    "grupo": "Estreptococcias",
    "agenteCurto": "Pneumococo",
    "agente": "Streptococcus pneumoniae, diplococo Gram-positivo encapsulado, α-hemolítico, principal agente de pneumonia adquirida na comunidade, meningite bacteriana e otite média aguda.",
    "transmissao": "Gotículas respiratórias e contato próximo com indivíduos colonizados. A doença geralmente decorre da colonização da nasofaringe seguida de disseminação para sítios estéreis.",
    "orgaos": "Nasofaringe, pulmões, ouvido médio, seios paranasais, meninges, corrente sanguínea e, menos frequentemente, articulações, peritônio e endocárdio.",
    "diagnostico": "Coloração de Gram, cultura, teste de sensibilidade à optoquina, solubilidade em bile, pesquisa de antígeno pneumocócico e PCR conforme o sítio da infecção.",
    "laboratorio": "Leucocitose com neutrofilia, PCR elevada, hemoculturas positivas nas formas invasivas, antígeno urinário positivo em adultos com pneumonia invasiva e líquor compatível com meningite bacteriana.",
    "complicacoes": "Meningite, bacteremia, sepse, empiema, abscesso pulmonar, mastoidite, perda auditiva, choque séptico e óbito.",
    "sintomas": [
      {
        "nome": "diplococo lancetado",
        "peso": 5
      },
      {
        "nome": "capsula",
        "peso": 5
      },
      {
        "nome": "alfa hemolise",
        "peso": 5
      },
      {
        "nome": "optoquina sensivel",
        "peso": 5
      },
      {
        "nome": "solubilidade em bile",
        "peso": 5
      },
      {
        "nome": "pneumonia lobar",
        "peso": 5
      },
      {
        "nome": "otite media aguda",
        "peso": 5
      },
      {
        "nome": "meningite bacteriana",
        "peso": 5
      },
      {
        "nome": "sinusite",
        "peso": 4
      },
      {
        "nome": "esplenectomia",
        "peso": 4
      },
      {
        "nome": "corpos de Howell-Jolly",
        "peso": 4
      },
      {
        "nome": "escarro ferruginoso",
        "peso": 4
      },
      {
        "nome": "bacteremia",
        "peso": 4
      },
      {
        "nome": "vacina pneumococica",
        "peso": 4
      },
      {
        "nome": "asplenia",
        "peso": 3
      },
      {
        "nome": "idoso",
        "peso": 3
      },
      {
        "nome": "alcoolismo",
        "peso": 2
      },
      {
        "nome": "DPOC",
        "peso": 2
      },
      {
        "nome": "febre",
        "peso": 2
      },
      {
        "nome": "tosse produtiva",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Streptococcus pneumoniae, conhecido como pneumococo, é um diplococo Gram-positivo encapsulado pertencente ao grupo dos estreptococos α-hemolíticos. É a principal causa de pneumonia adquirida na comunidade, otite média aguda, sinusite e meningite bacteriana em adultos, além de importante agente de bacteremia e sepse. A cápsula polissacarídica constitui seu principal fator de virulência e determina mais de 100 sorotipos conhecidos.",
      "Agente etiológico": "Streptococcus pneumoniae pertence à família Streptococcaceae. Apresenta-se como diplococos Gram-positivos em forma de lança, α-hemolíticos, catalase negativos, anaeróbios facultativos e encapsulados.",
      "Nomenclatura": [
        "Streptococcus refere-se ao crescimento em cadeias ou pares.",
        "Pneumoniae faz referência à forte associação histórica com pneumonia.",
        "Pneumococo é a denominação clínica tradicional.",
        "É classificado como estreptococo α-hemolítico devido à hemólise parcial observada em ágar sangue."
      ],
      "Características microbiológicas": [
        "Diplococo Gram-positivo em forma de lança.",
        "α-hemolítico.",
        "Catalase negativo.",
        "Anaeróbio facultativo.",
        "Encapsulado.",
        "Sensível à optoquina.",
        "Solúvel em bile.",
        "Coloniza a nasofaringe.",
        "Mais de 100 sorotipos capsulares descritos.",
        "Principal agente de doença pneumocócica invasiva."
      ],
      "Estruturas importantes": [
        "Cápsula polissacarídica, principal fator de virulência.",
        "Parede celular rica em peptidoglicano e ácido teicoico.",
        "Pneumolisina.",
        "Autolisina (LytA).",
        "Proteínas ligadoras de colina.",
        "Proteínas de adesão ao epitélio respiratório.",
        "IgA1 protease."
      ],
      "Fatores de virulência": [
        "A cápsula polissacarídica constitui o principal fator de virulência por impedir a fagocitose pelos neutrófilos e macrófagos.",
        "A pneumolisina forma poros na membrana das células do hospedeiro, lesando epitélio respiratório, endotélio, neutrófilos e células ciliadas.",
        "A autolisina promove lise bacteriana, liberando pneumolisina e componentes da parede celular que amplificam a resposta inflamatória.",
        "A IgA1 protease degrada imunoglobulinas presentes nas mucosas, favorecendo colonização persistente da nasofaringe.",
        "Proteínas de adesão permitem ligação firme ao epitélio respiratório e início da colonização.",
        "Proteínas ligadoras de colina contribuem para adesão, evasão imune e invasão dos tecidos.",
        "A elevada diversidade de sorotipos capsulares dificulta o desenvolvimento de imunidade protetora universal."
      ],
      "Formas de infecção": "A transmissão ocorre principalmente por gotículas respiratórias. Após colonizar a nasofaringe, o pneumococo pode permanecer como microbiota transitória ou disseminar-se para ouvido médio, seios da face, pulmões ou corrente sanguínea. A doença geralmente surge quando há redução das defesas locais, como após infecções virais respiratórias, tabagismo, DPOC, alcoolismo ou imunossupressão.",
      "Epidemiologia e fatores de risco": [
        "Colonização frequente em crianças pequenas.",
        "Maior incidência durante inverno.",
        "Infecção viral respiratória prévia.",
        "Idade inferior a 2 anos.",
        "Idosos.",
        "Asplenia anatômica ou funcional.",
        "Anemia falciforme.",
        "Alcoolismo.",
        "Tabagismo.",
        "DPOC.",
        "Doença renal crônica.",
        "Diabetes mellitus.",
        "Imunossupressão.",
        "Infecção pelo HIV.",
        "Implante coclear.",
        "Fístula liquórica."
      ],
      "Ciclo de vida": [
        "O ciclo inicia-se pela transmissão através de gotículas respiratórias provenientes de indivíduos colonizados.",
        "Após atingir a nasofaringe, o pneumococo adere ao epitélio respiratório por proteínas de adesão específicas.",
        "Grande parte dos indivíduos permanece apenas colonizada, sem desenvolver doença clínica.",
        "Quando ocorre redução das defesas do hospedeiro, especialmente após infecções virais respiratórias, a bactéria prolifera intensamente.",
        "A partir da nasofaringe pode ascender pela tuba auditiva causando otite média ou atingir os seios paranasais produzindo sinusite.",
        "Microaspiração de secreções colonizadas permite que alcance os alvéolos pulmonares, produzindo pneumonia.",
        "Nas formas invasivas, atravessa o epitélio alveolar, invade a corrente sanguínea e dissemina-se para meninges, articulações, endocárdio e outros órgãos.",
        "A eliminação depende principalmente da ação do complemento, anticorpos anticapsulares e fagocitose pelos neutrófilos."
      ],
      "Patogênese": [
        "Após aderir ao epitélio respiratório, o pneumococo inicia multiplicação local utilizando proteínas de adesão e enzimas que favorecem colonização da mucosa.",
        "A cápsula polissacarídica impede a deposição eficiente de complemento e reduz significativamente a fagocitose.",
        "A pneumolisina lesa diretamente células epiteliais ciliadas, reduzindo o clearance mucociliar e facilitando disseminação da bactéria.",
        "Componentes da parede celular ativam TLR2 e outros receptores de reconhecimento padrão, induzindo intensa resposta inflamatória.",
        "Macrófagos alveolares liberam IL-1β, TNF-α e IL-6, promovendo recrutamento maciço de neutrófilos.",
        "O preenchimento dos alvéolos por neutrófilos, fibrina, proteínas plasmáticas e exsudato caracteriza a consolidação lobar típica da pneumonia pneumocócica.",
        "Quando invade a corrente sanguínea, o pneumococo pode atingir meninges e produzir meningite, ou desencadear bacteremia e sepse.",
        "A resposta inflamatória exuberante é responsável por grande parte do dano tecidual observado durante a doença."
      ],
      "Órgãos e células afetados": "O pneumococo coloniza inicialmente a nasofaringe, podendo disseminar-se para ouvido médio, seios paranasais, pulmões, corrente sanguínea e meninges. Nas formas invasivas também pode acometer articulações, peritônio, endocárdio e outros órgãos. As principais células envolvidas na resposta imune são macrófagos alveolares, neutrófilos, células dendríticas, linfócitos B produtores de anticorpos anticapsulares e células epiteliais respiratórias.",
      "Manifestações clínicas": [
        "A apresentação clínica depende do sítio acometido, da idade do paciente e da presença de fatores predisponentes.",
        "A pneumonia pneumocócica caracteriza-se por início súbito de febre alta, calafrios, tosse produtiva, dor torácica pleurítica, dispneia e escarro ferruginoso decorrente da presença de hemácias no exsudato alveolar.",
        "Ao exame físico podem ser observados macicez à percussão, aumento do frêmito tóraco-vocal, sopro tubário e estertores crepitantes sobre a área de consolidação.",
        "A otite média aguda cursa com otalgia intensa, febre, redução da audição e abaulamento hiperemiado da membrana timpânica.",
        "A sinusite pneumocócica provoca dor facial, congestão nasal, secreção purulenta e cefaleia.",
        "A meningite manifesta-se por febre, cefaleia intensa, vômitos, rigidez de nuca, alteração do nível de consciência, convulsões e sinais de hipertensão intracraniana.",
        "A bacteremia pode ocorrer mesmo sem foco aparente, especialmente em crianças pequenas e indivíduos asplênicos.",
        "Pacientes idosos frequentemente apresentam manifestações inespecíficas como confusão mental, sonolência e piora funcional.",
        "Nas formas invasivas pode evoluir rapidamente para sepse, choque séptico e falência múltipla de órgãos."
      ],
      "Achados para suspeita diagnóstica": [
        "Diplococos Gram-positivos em forma de lança.",
        "α-hemólise em ágar sangue.",
        "Sensibilidade à optoquina.",
        "Solubilidade em bile.",
        "Pneumonia lobar com consolidação.",
        "Escarro ferruginoso.",
        "Otite média aguda recorrente.",
        "Sinusite bacteriana.",
        "Meningite bacteriana em adulto.",
        "Bacteremia sem foco evidente em paciente asplênico.",
        "Corpos de Howell-Jolly sugerindo asplenia funcional.",
        "Antígeno pneumocócico urinário positivo.",
        "História de infecção viral respiratória prévia.",
        "Paciente não vacinado pertencente a grupo de risco."
      ],
      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, exames microbiológicos e métodos de imagem.",
        "A coloração de Gram evidencia diplococos Gram-positivos em forma de lança, frequentemente envolvidos por cápsula.",
        "A cultura em ágar sangue demonstra α-hemólise característica.",
        "O teste de sensibilidade à optoquina diferencia S. pneumoniae da maioria dos estreptococos do grupo Viridans.",
        "O teste de solubilidade em bile confirma a identificação da espécie.",
        "Hemoculturas devem ser coletadas nas formas invasivas antes do início da antibioticoterapia.",
        "O antígeno pneumocócico urinário apresenta boa especificidade em adultos com pneumonia pneumocócica invasiva.",
        "PCR pode identificar DNA bacteriano em sangue, líquor ou secreções respiratórias.",
        "Na meningite, a análise do líquor demonstra padrão típico de meningite bacteriana e permite cultura ou PCR.",
        "Radiografia de tórax demonstra consolidação lobar na pneumonia clássica, enquanto a tomografia pode identificar complicações como abscesso ou empiema.",
        "Na otite média e sinusite o diagnóstico costuma ser predominantemente clínico."
      ],
      "Achados histológicos": [
        "Pulmão: alvéolos preenchidos por neutrófilos, fibrina, hemácias e exsudato proteico, produzindo consolidação lobar característica.",
        "Pleura: infiltrado inflamatório neutrofílico quando ocorre pleurite ou empiema.",
        "Meninges: intenso infiltrado neutrofílico envolvendo leptomeninges, edema cerebral e congestão vascular.",
        "Ouvido médio: exsudato purulento preenchendo a cavidade timpânica.",
        "Seios paranasais: mucosa intensamente infiltrada por neutrófilos com acúmulo de secreção purulenta.",
        "Não existem achados histológicos exclusivos do pneumococo, predominando padrão de inflamação supurativa aguda."
      ],
      "Lâminas clássicas": [
        "Diplococos Gram-positivos encapsulados em forma de lança.",
        "Ágar sangue demonstrando α-hemólise.",
        "Teste de optoquina positivo.",
        "Pulmão com consolidação lobar rica em neutrófilos e fibrina.",
        "Meninges com infiltrado neutrofílico difuso.",
        "Coloração demonstrando cápsula polissacarídica."
      ],
      "Alterações laboratoriais": [
        "Leucocitose com neutrofilia: reflete intensa resposta inflamatória contra bactéria extracelular.",
        "Desvio à esquerda: indica aumento da produção medular de neutrófilos durante infecção aguda.",
        "PCR elevada: correlaciona-se com atividade inflamatória e costuma reduzir após tratamento eficaz.",
        "Procalcitonina elevada: auxilia na diferenciação entre pneumonia bacteriana e viral.",
        "Hemoculturas positivas: indicam doença pneumocócica invasiva.",
        "Antígeno pneumocócico urinário positivo: sugere pneumonia invasiva em adultos.",
        "Líquor com hipoglicorraquia, hiperproteinorraquia e pleocitose neutrofílica: caracteriza meningite bacteriana.",
        "Gasometria pode demonstrar hipoxemia nas pneumonias extensas.",
        "Lactato elevado pode indicar sepse ou choque séptico."
      ],
      "Complicações": [
        "Empiema pleural.",
        "Abscesso pulmonar.",
        "Insuficiência respiratória.",
        "Bacteremia.",
        "Sepse.",
        "Choque séptico.",
        "Meningite.",
        "Perda auditiva permanente após meningite.",
        "Mastoidite.",
        "Labirintite.",
        "Artrite séptica.",
        "Pericardite.",
        "Endocardite.",
        "Óbito, especialmente em idosos e pacientes imunossuprimidos."
      ],
      "Imunologia": [
        "Macrófagos alveolares reconhecem peptidoglicano e ácido teicoico principalmente através de TLR2.",
        "A ativação dessas células promove produção de IL-1β, TNF-α e IL-6.",
        "Essas citocinas induzem recrutamento maciço de neutrófilos para os alvéolos.",
        "O complemento exerce papel fundamental na opsonização da cápsula pneumocócica.",
        "Anticorpos IgG anticapsulares são essenciais para facilitar a fagocitose.",
        "O baço possui papel central na remoção de pneumococos encapsulados da circulação.",
        "Pacientes asplênicos apresentam risco extremamente elevado de doença pneumocócica invasiva.",
        "A resposta humoral constitui o principal mecanismo protetor e fundamenta a eficácia das vacinas pneumocócicas."
      ],
      "Evasão imune": [
        "A cápsula polissacarídica constitui o principal mecanismo de evasão imune do pneumococo, impedindo a deposição eficiente de C3b e reduzindo a fagocitose pelos neutrófilos.",
        "Os diferentes sorotipos capsulares apresentam estruturas antigênicas distintas, permitindo reinfecções ao longo da vida por sorotipos diferentes.",
        "A IgA1 protease degrada imunoglobulina A presente nas mucosas respiratórias, reduzindo a neutralização bacteriana durante a colonização da nasofaringe.",
        "A pneumolisina provoca lise de células epiteliais, macrófagos, neutrófilos e células ciliadas, prejudicando a depuração mucociliar e favorecendo a disseminação local.",
        "A autolisina promove lise controlada da própria bactéria, liberando pneumolisina e fragmentos da parede celular que amplificam a resposta inflamatória e contribuem para lesão tecidual.",
        "Proteínas ligadoras de colina interferem na ativação do complemento e aumentam a capacidade de adesão ao epitélio respiratório.",
        "A formação de biofilme na nasofaringe favorece colonização persistente e dificulta a eliminação completa pela resposta imune.",
        "A variabilidade capsular dificulta o desenvolvimento de imunidade esterilizante e explica a necessidade de vacinas contendo múltiplos sorotipos.",
        "Pacientes asplênicos apresentam grande dificuldade para eliminar pneumococos encapsulados, tornando-se extremamente suscetíveis à bacteremia fulminante."
      ],
      "Vigilância, prevenção e controle": [
        "A vacinação representa a principal medida de prevenção da doença pneumocócica invasiva.",
        "As vacinas pneumocócicas conjugadas (PCV10, PCV13, PCV15 e PCV20) induzem resposta dependente de linfócitos T, produzindo memória imunológica duradoura.",
        "A vacina pneumocócica polissacarídica (PPSV23) amplia a cobertura contra sorotipos adicionais, sendo indicada para diversos grupos de risco.",
        "Crianças menores de cinco anos fazem parte do calendário vacinal rotineiro devido à elevada incidência de colonização e doença invasiva.",
        "Idosos, pacientes com DPOC, diabetes, doença renal crônica, alcoolismo, imunossupressão e asplenia devem manter vacinação atualizada.",
        "Pacientes submetidos à esplenectomia devem receber vacinação preferencialmente antes da cirurgia eletiva.",
        "O tratamento adequado das infecções virais respiratórias e a cessação do tabagismo reduzem o risco de pneumonia pneumocócica.",
        "Higienização das mãos, etiqueta respiratória e redução da transmissão por gotículas contribuem para diminuir a disseminação da bactéria.",
        "A vigilância epidemiológica acompanha principalmente casos de doença pneumocócica invasiva e a distribuição dos sorotipos circulantes, permitindo atualização das vacinas."
      ],
      "Tratamento": [
        "O tratamento depende do sítio acometido, da gravidade clínica e do perfil local de resistência.",
        "Amoxicilina permanece como tratamento de primeira linha para a maioria das pneumonias adquiridas na comunidade e otites médias causadas por cepas sensíveis.",
        "Nas formas graves hospitalizadas utilizam-se ceftriaxona ou cefotaxima, frequentemente associadas a macrolídeos quando há necessidade de cobertura empírica ampliada.",
        "Na meningite bacteriana o tratamento empírico inicial inclui ceftriaxona ou cefotaxima associadas à vancomicina até que o perfil de sensibilidade esteja disponível.",
        "Após confirmação de cepa totalmente sensível, o tratamento pode ser direcionado para penicilina G ou ceftriaxona.",
        "Dexametasona administrada antes ou junto à primeira dose de antibiótico reduz a resposta inflamatória meníngea e diminui o risco de sequelas neurológicas, principalmente perda auditiva.",
        "Empiema pleural, mastoidite e abscessos frequentemente necessitam de drenagem cirúrgica associada ao tratamento antimicrobiano.",
        "Pacientes com choque séptico requerem suporte intensivo, reposição volêmica, drogas vasoativas quando indicadas e controle adequado do foco infeccioso."
      ],
      "Resistência medicamentosa": [
        "O principal mecanismo de resistência aos β-lactâmicos ocorre por alterações nas proteínas ligadoras de penicilina (PBPs), reduzindo sua afinidade pelos antibióticos.",
        "Diferentemente de Staphylococcus aureus, o pneumococo não produz resistência importante por β-lactamases.",
        "Resistência intermediária ou elevada à penicilina pode exigir utilização de cefalosporinas de terceira geração ou vancomicina nas formas graves.",
        "Resistência aos macrolídeos ocorre principalmente pelos genes ermB, responsáveis por metilação do ribossomo, e mefA, relacionados a bombas de efluxo.",
        "Também existem cepas resistentes a tetraciclinas e sulfametoxazol-trimetoprim em diversas regiões do mundo.",
        "A vigilância contínua dos sorotipos e dos perfis de resistência é fundamental para orientar esquemas terapêuticos empíricos."
      ]
    },
    "diferenciais": [
      [
        "Haemophilus influenzae",
        "Pode causar pneumonia, otite, sinusite e meningite, porém é um cocobacilo Gram-negativo e necessita dos fatores X e V para crescimento."
      ],
      [
        "Moraxella catarrhalis",
        "Importante agente de otite e sinusite, principalmente em crianças e pacientes com DPOC, sendo diplococo Gram-negativo."
      ],
      [
        "Staphylococcus aureus",
        "Costuma produzir pneumonia necrosante com múltiplos abscessos e pneumatoceles, diferentemente da consolidação lobar clássica do pneumococo."
      ],
      [
        "Klebsiella pneumoniae",
        "Produz pneumonia lobar grave com escarro em geleia de groselha, predominando em alcoólatras e pacientes debilitados."
      ],
      [
        "Mycoplasma pneumoniae",
        "Causa pneumonia atípica, geralmente sem consolidação lobar e sem visualização ao Gram por ausência de parede celular."
      ],
      [
        "Streptococcus viridans",
        "Também é α-hemolítico, porém é resistente à optoquina, insolúvel em bile e associado principalmente à endocardite subaguda."
      ],
      [
        "Neisseria meningitidis",
        "Importante causa de meningite bacteriana, porém é diplococo Gram-negativo e apresenta epidemiologia distinta."
      ]
    ],
    "tags": [
      "#StreptococcusPneumoniae",
      "#Pneumococo",
      "#Diplococo",
      "#GramPositivo",
      "#AlfaHemolitico",
      "#Capsula",
      "#Pneumolisina",
      "#IgAProtease",
      "#Optoquina",
      "#SolubilidadeEmBile",
      "#Pneumonia",
      "#PneumoniaLobar",
      "#OtiteMedia",
      "#Sinusite",
      "#Meningite",
      "#Bacteremia",
      "#Empiema",
      "#Asplenia",
      "#HowellJolly",
      "#PCV10",
      "#PCV13",
      "#PCV20",
      "#PPSV23",
      "#VacinaPneumococica",
      "#Penicilina",
      "#Ceftriaxona",
      "#Vancomicina"
    ]
  },
  "streptococcus_grupo_viridans": {
    "nome": "Estreptococos do grupo Viridans",
    "grupo": "Estreptococcias",
    "agenteCurto": "Grupo Viridans",
    "agente": "Grupo heterogêneo de estreptococos α-hemolíticos ou não hemolíticos, composto principalmente por Streptococcus mutans, S. sanguinis, S. mitis, S. salivarius, S. anginosus e espécies relacionadas. Fazem parte da microbiota normal da cavidade oral e constituem importante causa de cárie dentária, abscessos profundos e endocardite infecciosa subaguda.",
    "transmissao": "Colonização natural da cavidade oral e trato respiratório superior. A doença geralmente ocorre por translocação após manipulação odontológica, trauma da mucosa, higiene oral inadequada ou disseminação de infecções locais.",
    "orgaos": "Cavidade oral, dentes, gengivas, válvulas cardíacas, corrente sanguínea, cérebro, fígado, pulmões, cavidade abdominal e tecidos profundos.",
    "diagnostico": "Coloração de Gram, cultura, identificação microbiológica, hemoculturas, ecocardiografia quando há suspeita de endocardite e exames de imagem para pesquisa de abscessos.",
    "laboratorio": "Hemoculturas positivas, leucocitose variável, PCR elevada, VHS elevada e culturas positivas do material purulento em abscessos.",
    "complicacoes": "Endocardite infecciosa subaguda, abscessos cerebrais, abscessos hepáticos, bacteremia persistente, insuficiência valvar, embolizações sépticas e sepse.",
    "sintomas": [
      {
        "nome": "grupo viridans",
        "peso": 5
      },
      {
        "nome": "endocardite subaguda",
        "peso": 5
      },
      {
        "nome": "carie dentaria",
        "peso": 5
      },
      {
        "nome": "streptococcus mutans",
        "peso": 5
      },
      {
        "nome": "streptococcus sanguinis",
        "peso": 5
      },
      {
        "nome": "procedimento odontologico",
        "peso": 5
      },
      {
        "nome": "vegetacao valvar",
        "peso": 5
      },
      {
        "nome": "hemocultura positiva",
        "peso": 4
      },
      {
        "nome": "abscesso cerebral",
        "peso": 4
      },
      {
        "nome": "placa bacteriana",
        "peso": 4
      },
      {
        "nome": "bacteremia",
        "peso": 4
      },
      {
        "nome": "sopro cardiaco",
        "peso": 3
      },
      {
        "nome": "febre prolongada",
        "peso": 3
      },
      {
        "nome": "perda de peso",
        "peso": 2
      },
      {
        "nome": "fadiga",
        "peso": 2
      },
      {
        "nome": "petequias",
        "peso": 2
      },
      {
        "nome": "nodos de osler",
        "peso": 2
      },
      {
        "nome": "lesoes de janeway",
        "peso": 2
      },
      {
        "nome": "hematuria",
        "peso": 2
      },
      {
        "nome": "abscesso",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Os estreptococos do grupo Viridans constituem um grupo heterogêneo de cocos Gram-positivos que colonizam normalmente a cavidade oral, trato respiratório superior, trato gastrointestinal e trato genital feminino. São α-hemolíticos na maioria das vezes, embora algumas espécies sejam não hemolíticas. Possuem baixa virulência em indivíduos saudáveis, porém são importantes agentes de cárie dentária, endocardite infecciosa subaguda e abscessos profundos após bacteremia.",
      "Agente etiológico": "O grupo inclui principalmente Streptococcus mutans, Streptococcus sanguinis, Streptococcus mitis, Streptococcus salivarius, Streptococcus anginosus, Streptococcus constellatus, Streptococcus intermedius e outras espécies relacionadas.",
      "Nomenclatura": [
        "Viridans deriva do latim viridis (verde), em referência ao halo esverdeado produzido pela α-hemólise em ágar sangue.",
        "Não pertencem ao sistema de classificação de Lancefield.",
        "São chamados coletivamente de estreptococos do grupo Viridans por apresentarem características microbiológicas semelhantes."
      ],
      "Características microbiológicas": [
        "Cocos Gram-positivos.",
        "Dispostos em cadeias.",
        "Catalase negativos.",
        "Predominantemente α-hemolíticos.",
        "Algumas espécies são γ-hemolíticas.",
        "Anaeróbios facultativos.",
        "Não encapsulados na maioria das espécies.",
        "Resistentes à optoquina.",
        "Insolúveis em bile.",
        "Habitam normalmente a cavidade oral."
      ],
      "Estruturas importantes": [
        "Parede celular rica em peptidoglicano.",
        "Ácido lipoteicoico.",
        "Proteínas de adesão ao esmalte dentário.",
        "Polissacarídeos extracelulares produzidos a partir da sacarose.",
        "Glucanos insolúveis que compõem a placa bacteriana.",
        "Adesinas para fibrina, fibronectina e plaquetas."
      ],
      "Fatores de virulência": [
        "O principal fator de virulência dos estreptococos do grupo Viridans é sua elevada capacidade de aderência às superfícies dentárias e às válvulas cardíacas previamente lesionadas.",
        "Streptococcus mutans produz glucosiltransferases que convertem sacarose em glucanos insolúveis, permitindo formação da placa bacteriana.",
        "A fermentação de carboidratos produz ácido lático, reduzindo o pH local e promovendo desmineralização do esmalte dentário.",
        "Diversas espécies sintetizam dextranos que favorecem aderência às vegetações ricas em fibrina e plaquetas presentes nas válvulas cardíacas.",
        "O grupo Streptococcus anginosus apresenta elevada capacidade de formação de abscessos devido à produção de enzimas hidrolíticas e invasão dos tecidos profundos.",
        "Proteínas de adesão facilitam ligação ao colágeno, fibronectina e matriz extracelular.",
        "Algumas espécies formam biofilmes extremamente organizados que aumentam sua persistência na cavidade oral."
      ],
      "Formas de infecção": "Os estreptococos do grupo Viridans fazem parte da microbiota normal da cavidade oral. A doença geralmente ocorre quando lesões da mucosa, manipulações odontológicas, doença periodontal ou higiene oral inadequada permitem sua entrada na corrente sanguínea. Após bacteremia transitória, podem aderir a válvulas cardíacas previamente lesionadas ou disseminar-se para diferentes órgãos formando abscessos.",
      "Epidemiologia e fatores de risco": [
        "Má higiene oral.",
        "Cárie dentária.",
        "Doença periodontal.",
        "Manipulações odontológicas.",
        "Próteses valvares.",
        "Valvopatias prévias.",
        "Cardiopatias congênitas.",
        "Uso de drogas intravenosas.",
        "Neutropenia.",
        "Imunossupressão.",
        "Neoplasias.",
        "Diabetes mellitus."
      ],
      "Ciclo de vida": [
        "Os estreptococos do grupo Viridans colonizam precocemente a cavidade oral humana após o nascimento.",
        "A aderência inicial ocorre sobre a película adquirida do esmalte dentário através de proteínas específicas de superfície.",
        "Na presença de sacarose, especialmente S. mutans produz glucanos insolúveis que permitem formação da placa bacteriana.",
        "Dentro do biofilme ocorre intensa fermentação dos carboidratos da dieta com produção de ácido lático.",
        "A acidificação contínua provoca desmineralização progressiva do esmalte, originando cáries dentárias.",
        "Lesões da mucosa oral ou procedimentos odontológicos permitem bacteremia transitória.",
        "Quando existem válvulas cardíacas previamente lesionadas, as bactérias aderem ao trombo estéril formado por fibrina e plaquetas, iniciando endocardite infecciosa subaguda.",
        "Espécies do grupo anginosus podem disseminar-se para tecidos profundos formando abscessos cerebrais, hepáticos ou pulmonares."
      ],
      "Patogênese": [
        "A patogênese varia conforme a espécie e o sítio acometido.",
        "Na cavidade oral, Streptococcus mutans adere firmemente ao esmalte dentário por proteínas específicas de adesão e produção de glucanos.",
        "O metabolismo dos carboidratos produz ácido lático, reduzindo o pH abaixo do nível crítico para desmineralização da hidroxiapatita, iniciando a formação da cárie.",
        "A persistência do biofilme favorece progressão para dentina e polpa dentária.",
        "Durante bacteremia transitória, proteínas de adesão reconhecem fibrina e plaquetas depositadas sobre válvulas cardíacas previamente lesionadas.",
        "Após aderência ocorre intensa multiplicação bacteriana protegida pela vegetação fibrinoplaquetária, dificultando a ação dos neutrófilos e dos antibióticos.",
        "As vegetações aumentam progressivamente, podendo destruir válvulas cardíacas e originar embolizações sépticas.",
        "Espécies do grupo anginosus apresentam tropismo por tecidos profundos e elevada capacidade de formação de abscessos."
      ],
      "Órgãos e células afetados": "Os estreptococos do grupo Viridans colonizam principalmente a cavidade oral, especialmente dentes, gengivas e língua. Nas infecções invasivas podem acometer válvulas cardíacas, corrente sanguínea, cérebro, fígado, pulmões, cavidade abdominal e outros tecidos profundos. Os principais componentes da resposta imune são neutrófilos, macrófagos, complemento, células dendríticas e anticorpos IgG.",
      "Manifestações clínicas": [
        "As manifestações clínicas variam conforme a espécie envolvida e o sítio acometido.",
        "Streptococcus mutans é o principal agente da cárie dentária, caracterizada por desmineralização progressiva do esmalte e formação de cavidades.",
        "A progressão da cárie pode levar à pulpite, necrose pulpar e abscesso odontogênico.",
        "A endocardite infecciosa subaguda apresenta febre baixa prolongada, fadiga, perda ponderal, sudorese noturna, sopro cardíaco novo ou agravado e manifestações embólicas.",
        "Podem ocorrer petéquias, hemorragias em estilhaço, nódulos de Osler, lesões de Janeway e manchas de Roth.",
        "O grupo Streptococcus anginosus frequentemente produz abscessos cerebrais, hepáticos, pulmonares e intra-abdominais.",
        "Abscessos profundos costumam cursar com febre persistente, dor localizada e sintomas relacionados ao órgão acometido.",
        "Pacientes neutropênicos podem desenvolver bacteremia grave sem foco evidente.",
        "A evolução geralmente é lenta quando comparada à endocardite causada por Staphylococcus aureus."
      ],
      "Achados para suspeita diagnóstica": [
        "Diplococos ou cocos Gram-positivos em cadeias.",
        "α-hemólise.",
        "Resistência à optoquina.",
        "Insolubilidade em bile.",
        "Procedimento odontológico recente.",
        "Má higiene oral.",
        "Valvopatia prévia.",
        "Prótese valvar.",
        "Febre prolongada com hemoculturas positivas.",
        "Vegetações ao ecocardiograma.",
        "Abscesso cerebral sem causa evidente.",
        "Cáries múltiplas.",
        "Doença periodontal importante."
      ],
      "Diagnóstico": [
        "O diagnóstico depende do local da infecção e da correlação entre quadro clínico e exames microbiológicos.",
        "A coloração de Gram demonstra cocos Gram-positivos dispostos em cadeias.",
        "A cultura evidencia α-hemólise na maioria das espécies.",
        "Os estreptococos do grupo Viridans são resistentes à optoquina e insolúveis em bile, permitindo diferenciação do pneumococo.",
        "Hemoculturas constituem exame fundamental na suspeita de endocardite infecciosa.",
        "Na endocardite, a ecocardiografia transtorácica ou preferencialmente transesofágica permite identificar vegetações valvares.",
        "Os critérios modificados de Duke permanecem o principal sistema diagnóstico para endocardite infecciosa.",
        "Abscessos profundos devem ser avaliados por tomografia computadorizada ou ressonância magnética, associadas à cultura do material drenado.",
        "Na doença odontológica o diagnóstico é predominantemente clínico associado ao exame radiográfico odontológico."
      ],
      "Achados histológicos": [
        "Cárie dentária com desmineralização progressiva do esmalte e destruição da dentina.",
        "Polpa dentária apresentando infiltrado inflamatório agudo ou crônico conforme a evolução.",
        "Vegetações valvares constituídas por fibrina, plaquetas, colônias bacterianas e infiltrado inflamatório.",
        "Abscessos contendo grande quantidade de neutrófilos, necrose liquefativa e colônias bacterianas.",
        "Granulação e fibrose podem estar presentes em endocardite subaguda de longa evolução."
      ],
      "Lâminas clássicas": [
        "Coloração de Gram mostrando cocos Gram-positivos em cadeias.",
        "Ágar sangue demonstrando α-hemólise.",
        "Vegetação valvar contendo colônias bacterianas.",
        "Pulpa dentária destruída por processo inflamatório.",
        "Abscesso cerebral rico em neutrófilos e necrose liquefativa."
      ],
      "Alterações laboratoriais": [
        "Leucocitose com neutrofilia: indica resposta inflamatória bacteriana aguda.",
        "PCR elevada: acompanha atividade inflamatória sistêmica.",
        "VHS elevada: frequentemente elevada na endocardite subaguda devido ao aumento das proteínas de fase aguda.",
        "Hemoculturas positivas: principal exame microbiológico na endocardite infecciosa.",
        "Anemia da doença crônica: pode ocorrer em infecções prolongadas como endocardite subaguda.",
        "Fator reumatoide positivo: pode surgir por estimulação policlonal crônica durante a endocardite.",
        "Micro-hematúria: consequência de glomerulonefrite por imunocomplexos ou embolização renal.",
        "Proteinúria discreta: pode acompanhar acometimento renal secundário à endocardite."
      ],
      "Complicações": [
        "Endocardite infecciosa subaguda.",
        "Insuficiência valvar.",
        "Abscesso perivalvar.",
        "Insuficiência cardíaca.",
        "Embolização séptica.",
        "Acidente vascular cerebral.",
        "Abscesso cerebral.",
        "Abscesso hepático.",
        "Abscesso pulmonar.",
        "Sepse.",
        "Glomerulonefrite por imunocomplexos.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos e células dendríticas reconhecem peptidoglicano e ácido lipoteicoico principalmente através de TLR2.",
        "A ativação dessas células promove produção de IL-1β, TNF-α e IL-6.",
        "Neutrófilos constituem as principais células efetoras contra as infecções invasivas.",
        "O complemento facilita opsonização através da deposição de C3b.",
        "Anticorpos IgG favorecem fagocitose das bactérias circulantes.",
        "Na endocardite prolongada ocorre formação de imunocomplexos circulantes que podem depositar-se nos rins, produzindo glomerulonefrite.",
        "A resposta inflamatória na placa dentária contribui tanto para controle bacteriano quanto para destruição dos tecidos periodontais."
      ],
      "Evasão imune": [
        "A principal forma de evasão imune dos estreptococos do grupo Viridans é a formação de biofilme, especialmente na placa bacteriana e nas vegetações valvares.",
        "Na cavidade oral, o biofilme protege as bactérias contra saliva, anticorpos, complemento e remoção mecânica parcial.",
        "Nas válvulas cardíacas, a vegetação formada por fibrina e plaquetas cria uma barreira física que dificulta a penetração de neutrófilos e antimicrobianos.",
        "A localização dentro da vegetação permite multiplicação bacteriana protegida em ambiente relativamente pobre em células inflamatórias.",
        "A produção de dextranos e outros polissacarídeos extracelulares aumenta a aderência e dificulta a fagocitose.",
        "Algumas espécies conseguem sobreviver em ambientes de baixo pH, especialmente S. mutans, favorecendo persistência na placa dentária.",
        "A baixa virulência relativa permite evolução subaguda e prolongada, retardando o reconhecimento clínico.",
        "A bacteremia transitória recorrente a partir da cavidade oral favorece reinoculação em válvulas previamente lesionadas."
      ],
      "Vigilância, prevenção e controle": [
        "A higiene oral adequada é a principal medida para reduzir colonização excessiva, cáries, doença periodontal e bacteremias transitórias.",
        "Escovação regular, uso de fio dental e acompanhamento odontológico reduzem a carga bacteriana da placa dentária.",
        "Redução do consumo frequente de sacarose diminui a produção de ácido por S. mutans e reduz risco de cárie dentária.",
        "Tratamento precoce de cáries, periodontite e abscessos odontogênicos reduz o risco de bacteremia.",
        "Profilaxia antibiótica antes de procedimentos odontológicos é indicada apenas para pacientes de alto risco para endocardite, como portadores de prótese valvar, endocardite prévia, algumas cardiopatias congênitas e transplante cardíaco com valvopatia.",
        "A profilaxia não é indicada rotineiramente para todos os pacientes com sopro ou valvopatia simples.",
        "Em pacientes neutropênicos, febre persistente deve levantar suspeita de bacteremia por estreptococos do grupo Viridans, especialmente quando há mucosite oral.",
        "Controle de infecções odontológicas antes de cirurgias valvares reduz risco de endocardite posterior.",
        "Não há vacina disponível contra estreptococos do grupo Viridans."
      ],
      "Tratamento": [
        "O tratamento depende do sítio acometido, da espécie envolvida, do perfil de sensibilidade e da presença de endocardite ou abscesso profundo.",
        "Cárie dentária exige remoção mecânica do tecido afetado, restauração odontológica, controle da placa bacteriana e redução da exposição frequente a açúcares.",
        "Abscessos odontogênicos ou profundos geralmente necessitam de drenagem associada a antibioticoterapia.",
        "Na endocardite infecciosa por estreptococos do grupo Viridans sensíveis à penicilina, utiliza-se penicilina G cristalina ou ceftriaxona por período prolongado.",
        "Gentamicina pode ser associada em alguns esquemas para efeito sinérgico, especialmente em tratamentos mais curtos ou cepas com sensibilidade intermediária.",
        "Vancomicina é alternativa para pacientes com alergia grave a β-lactâmicos.",
        "Abscessos cerebrais, hepáticos ou pulmonares exigem antibioticoterapia prolongada e, frequentemente, drenagem guiada por imagem ou cirurgia.",
        "Endocardite complicada por insuficiência valvar, abscesso perivalvar, embolizações recorrentes ou falha terapêutica pode exigir tratamento cirúrgico."
      ],
      "Resistência medicamentosa": [
        "A sensibilidade à penicilina varia entre as espécies do grupo Viridans.",
        "Algumas cepas apresentam resistência intermediária ou elevada à penicilina por alterações nas proteínas ligadoras de penicilina.",
        "Resistência a macrolídeos e clindamicina pode ocorrer, especialmente em cepas expostas previamente a antimicrobianos.",
        "O antibiograma é essencial nas infecções invasivas, principalmente endocardite e abscessos profundos.",
        "A presença de biofilme e vegetações reduz a penetração dos antimicrobianos e exige tratamento prolongado.",
        "O uso inadequado de antibióticos em infecções odontológicas pode selecionar cepas menos sensíveis."
      ]
    },
    "diferenciais": [
      [
        "Streptococcus pneumoniae",
        "Também é α-hemolítico, mas é sensível à optoquina, solúvel em bile, encapsulado e associado principalmente a pneumonia, otite, sinusite e meningite."
      ],
      [
        "Enterococcus spp.",
        "Pode causar endocardite, mas costuma ser mais associado ao trato gastrointestinal e urinário, além de apresentar maior resistência antimicrobiana."
      ],
      [
        "Staphylococcus aureus",
        "Causa endocardite mais aguda, destrutiva e associada a abscessos, bacteremia intensa e uso de drogas intravenosas."
      ],
      [
        "Staphylococcus epidermidis",
        "Está mais associado à endocardite de prótese valvar e dispositivos, especialmente por biofilme em material artificial."
      ],
      [
        "HACEK",
        "Grupo de bacilos Gram-negativos orais que também causa endocardite subaguda, diferenciado por cultura, identificação microbiológica e epidemiologia."
      ],
      [
        "Candida spp.",
        "Pode causar endocardite em usuários de drogas, imunossuprimidos ou portadores de dispositivos; cultura e achados micológicos diferenciam."
      ],
      [
        "Abscesso por anaeróbios orais",
        "Frequentemente polimicrobiano, associado a odor fétido e crescimento de anaeróbios em cultura apropriada."
      ]
    ],
    "tags": [
      "#Viridans",
      "#StreptococcusViridans",
      "#AlfaHemolitico",
      "#OptoquinaResistente",
      "#InsoluvelEmBile",
      "#MicrobiotaOral",
      "#Carie",
      "#StreptococcusMutans",
      "#PlacaBacteriana",
      "#Biofilme",
      "#EndocarditeSubaguda",
      "#ProcedimentoOdontologico",
      "#Valvopatia",
      "#Vegetacao",
      "#Hemocultura",
      "#Duke",
      "#AbscessoCerebral",
      "#GrupoAnginosus",
      "#Penicilina",
      "#Ceftriaxona",
      "#Gentamicina"
    ]
  },
  "enterovirus": {
    "nome": "Enterovírus",
    "grupo": "Meningites",
    "agenteCurto": "Enterovírus",
    "agente": "Grupo de vírus pertencentes à família Picornaviridae, incluindo principalmente Echovírus e Coxsackievírus. Representam aproximadamente 95% das meningites virais confirmadas e constituem a principal causa de meningite asséptica em todo o mundo.",
    "transmissao": "Via fecal-oral, principalmente por água, alimentos, mãos e objetos contaminados. Também pode ocorrer transmissão por secreções respiratórias e contato direto entre indivíduos.",
    "orgaos": "Epitélio intestinal, linfonodos mesentéricos, corrente sanguínea, meninges, sistema nervoso central e, dependendo do sorotipo, miocárdio, pele e músculos.",
    "diagnostico": "PCR do líquor é o exame de escolha. Pode ser complementado por PCR em fezes ou secreções respiratórias, análise do líquor e exclusão de meningite bacteriana.",
    "laboratorio": "Líquor com predomínio linfocitário, proteínas normais ou discretamente elevadas, glicose normal e PCR positiva para enterovírus.",
    "complicacoes": "Meningoencefalite, encefalite, mielite, paralisia flácida aguda, miocardite, pericardite e óbito em casos raros.",
    "sintomas": [
      {
        "nome": "meningite viral",
        "peso": 5
      },
      {
        "nome": "enterovirus",
        "peso": 5
      },
      {
        "nome": "echovirus",
        "peso": 5
      },
      {
        "nome": "coxsackievirus",
        "peso": 5
      },
      {
        "nome": "liquor linfocitario",
        "peso": 5
      },
      {
        "nome": "cefaleia",
        "peso": 4
      },
      {
        "nome": "rigidez de nuca",
        "peso": 4
      },
      {
        "nome": "febre",
        "peso": 4
      },
      {
        "nome": "fotofobia",
        "peso": 3
      },
      {
        "nome": "vomitos",
        "peso": 3
      },
      {
        "nome": "nauseas",
        "peso": 2
      },
      {
        "nome": "mialgia",
        "peso": 2
      },
      {
        "nome": "prostracao",
        "peso": 2
      },
      {
        "nome": "rash",
        "peso": 2
      },
      {
        "nome": "diarreia",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Os enterovírus constituem a principal causa de meningite viral (asséptica), sendo responsáveis por aproximadamente 95% dos casos confirmados. A doença geralmente apresenta evolução benigna e autolimitada, embora alguns sorotipos possam causar encefalite, mielite e outras manifestações neurológicas.",
      "Agente etiológico": "Família Picornaviridae, gênero Enterovirus. Os principais agentes são Echovírus e Coxsackievírus, embora diversos outros enterovírus humanos possam acometer o sistema nervoso central.",
      "Nomenclatura": [
        "Entero = intestino.",
        "Vírus inicialmente classificados pelo tropismo intestinal, embora possam acometer diversos órgãos.",
        "Os poliovírus também pertencem ao gênero Enterovirus, porém atualmente são estudados separadamente."
      ],
      "Características microbiológicas": [
        "Vírus RNA fita simples de sentido positivo.",
        "Não envelopados.",
        "Capsídeo icosaédrico.",
        "Alta resistência ao ambiente devido à ausência de envelope lipídico.",
        "Resistentes ao pH ácido do estômago.",
        "Replicação citoplasmática.",
        "Grande diversidade de sorotipos."
      ],
      "Estruturas importantes": [
        "Capsídeo formado pelas proteínas VP1, VP2, VP3 e VP4.",
        "Proteína VP1 responsável por importante reconhecimento antigênico.",
        "RNA positivo que funciona diretamente como mRNA após entrar na célula."
      ],
      "Fatores de virulência": [
        "Resistência ao ambiente e ao pH gástrico favorece transmissão fecal-oral.",
        "Grande capacidade de replicação no epitélio intestinal.",
        "Viremia permite disseminação para múltiplos órgãos.",
        "Marcado neurotropismo em determinados sorotipos.",
        "Capacidade de atravessar a barreira hematoencefálica.",
        "Possibilidade de utilizar leucócitos como 'cavalo de Troia' para atingir o SNC.",
        "Elevada variabilidade genética favorece circulação contínua na população."
      ],
      "Formas de infecção": "A infecção ocorre principalmente pela via fecal-oral através da ingestão de água, alimentos ou objetos contaminados por fezes humanas. Também pode ocorrer transmissão por secreções respiratórias e contato interpessoal, especialmente em creches e escolas.",
      "Epidemiologia e fatores de risco": [
        "Principal causa de meningite viral.",
        "Maior incidência em crianças.",
        "Surtos em creches e escolas.",
        "Más condições sanitárias.",
        "Contaminação fecal de água e alimentos.",
        "Verão e início do outono em regiões temperadas.",
        "Imunossupressão aumenta risco de formas graves."
      ],
      "Ciclo de vida": [
        "O vírus é ingerido pela via fecal-oral.",
        "Resiste ao ambiente ácido do estômago graças à ausência de envelope.",
        "Infecta inicialmente o epitélio intestinal, onde ocorre intensa replicação viral.",
        "Posteriormente alcança os linfonodos mesentéricos, produzindo viremia primária.",
        "A disseminação hematogênica permite atingir diferentes órgãos, incluindo o sistema nervoso central.",
        "O acesso ao SNC pode ocorrer por passagem através da barreira hematoencefálica, transporte no interior de leucócitos ou disseminação neural em alguns sorotipos.",
        "Nas meninges ocorre nova replicação viral, desencadeando resposta inflamatória predominantemente linfocitária.",
        "Após controle imunológico, o vírus é eliminado, sendo excretado nas fezes por vários dias ou semanas."
      ],
      "Patogênese": [
        "Após infecção intestinal ocorre replicação local seguida por viremia.",
        "A maioria das infecções permanece assintomática ou limitada ao trato gastrointestinal.",
        "Nos indivíduos que desenvolvem doença neurológica, o vírus alcança o SNC através da circulação.",
        "A infecção das meninges induz resposta inflamatória predominantemente mediada por linfócitos.",
        "Diferentemente das meningites bacterianas, ocorre menor recrutamento de neutrófilos e pouca destruição da barreira hematoencefálica.",
        "O edema cerebral costuma ser discreto e a evolução geralmente é autolimitada.",
        "Alguns sorotipos apresentam maior neurovirulência, podendo acometer neurônios, medula espinal ou encéfalo."
      ],
      "Órgãos e células afetados": "Os enterovírus replicam-se inicialmente no epitélio intestinal e nos linfonodos mesentéricos. Após viremia podem atingir meninges, encéfalo, medula espinal, músculos, miocárdio e pele, dependendo do sorotipo. As principais células envolvidas na resposta imune são células epiteliais intestinais, macrófagos, células dendríticas, linfócitos T, linfócitos B e neurônios nas formas neuroinvasivas.",
      "Manifestações clínicas": [
        "A maioria das infecções é assintomática ou provoca apenas quadro febril inespecífico.",
        "A meningite viral caracteriza-se por febre, cefaleia intensa, rigidez de nuca, fotofobia, náuseas, vômitos e sinais de irritação meníngea.",
        "O nível de consciência costuma permanecer preservado, diferentemente das encefalites e de muitas meningites bacterianas.",
        "Pode ocorrer exantema maculopapular, principalmente em crianças.",
        "Alguns pacientes apresentam diarreia, dor abdominal ou sintomas respiratórios antes do quadro neurológico.",
        "Coxsackievírus podem causar herpangina, doença mão-pé-boca, miocardite e pericardite.",
        "Alguns enterovírus apresentam neurotropismo importante, podendo produzir encefalite, mielite ou paralisia flácida aguda.",
        "Em recém-nascidos e imunossuprimidos a evolução pode ser grave, com sepse viral e acometimento multissistêmico."
      ],
      "Achados para suspeita diagnóstica": [
        "Meningite com líquor linfocitário.",
        "Glicose normal no líquor.",
        "PCR para enterovírus positiva.",
        "Febre e cefaleia de evolução aguda.",
        "Rigidez de nuca.",
        "Exantema associado.",
        "Quadro gastrointestinal prévio.",
        "Surto em creche ou escola.",
        "Verão ou início do outono.",
        "Ausência de sinais importantes de toxemia.",
        "Boa evolução clínica espontânea na maioria dos pacientes."
      ],
      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, análise do líquor e métodos de biologia molecular.",
        "A punção lombar constitui o exame mais importante na investigação inicial.",
        "O líquor apresenta pleocitose predominantemente linfocitária, proteínas normais ou discretamente elevadas e glicose preservada.",
        "Nas primeiras 24 horas pode haver predomínio transitório de neutrófilos.",
        "A PCR em tempo real realizada no líquor representa o exame de escolha por apresentar elevada sensibilidade e especificidade.",
        "PCR em fezes ou secreções respiratórias pode auxiliar quando o líquor é negativo.",
        "Culturas virais possuem baixa sensibilidade e raramente são utilizadas na prática clínica.",
        "Tomografia computadorizada geralmente é normal e serve principalmente para excluir contraindicações à punção lombar.",
        "Ressonância magnética pode demonstrar alterações quando há encefalite ou mielite associadas."
      ],
      "Achados histológicos": [
        "Meninges com infiltrado inflamatório predominantemente linfocitário.",
        "Edema discreto das leptomeninges.",
        "Congestão vascular leve.",
        "Ausência de exsudato purulento exuberante típico das meningites bacterianas.",
        "Nas encefalites pode haver infiltrado perivascular linfocitário, gliose e neuronofagia.",
        "Não existem achados histológicos exclusivos para enterovírus."
      ],
      "Lâminas clássicas": [
        "Leptomeninges com infiltrado linfocitário.",
        "Espaços perivasculares contendo linfócitos.",
        "Edema discreto das meninges.",
        "Ausência de exsudato neutrofílico intenso.",
        "Neurônios acometidos por neuronofagia nas formas encefalíticas."
      ],
      "Alterações laboratoriais": [
        "Pleocitose linfocitária no líquor: reflete resposta antiviral mediada principalmente por linfócitos T.",
        "Proteínas discretamente elevadas no líquor: consequência do aumento moderado da permeabilidade meníngea.",
        "Glicose normal: diferencia a maioria das meningites virais das bacterianas e fúngicas.",
        "PCR para enterovírus positiva no líquor: confirma o diagnóstico etiológico.",
        "Leucograma geralmente normal ou com discreta leucocitose.",
        "PCR sérica discretamente elevada ou normal.",
        "Hemoculturas permanecem negativas."
      ],
      "Complicações": [
        "Encefalite.",
        "Meningoencefalite.",
        "Mielite.",
        "Paralisia flácida aguda.",
        "Miocardite.",
        "Pericardite.",
        "Convulsões.",
        "Sepse viral neonatal.",
        "Óbito em imunossuprimidos ou recém-nascidos, embora raro."
      ],
      "Imunologia": [
        "As células infectadas reconhecem o RNA viral através de TLR3, TLR7, RIG-I e MDA-5.",
        "A ativação desses receptores induz intensa produção de interferons tipo I (IFN-α e IFN-β).",
        "Os interferons limitam a replicação viral nas células vizinhas e aumentam a expressão de MHC classe I.",
        "Macrófagos e células dendríticas produzem IL-1β, TNF-α e IL-6, iniciando a resposta inflamatória.",
        "Linfócitos NK participam precocemente da eliminação das células infectadas.",
        "Posteriormente desenvolve-se resposta mediada por linfócitos T CD8+, responsáveis pela destruição das células infectadas.",
        "Anticorpos neutralizantes produzidos pelos linfócitos B impedem novas infecções e conferem proteção específica contra o sorotipo responsável.",
        "Como existem numerosos sorotipos, a imunidade adquirida não protege contra todos os enterovírus."
      ],
      "Evasão imune": [
        "Os enterovírus apresentam elevada variabilidade genética devido à RNA polimerase viral sem mecanismo eficiente de correção de erros, favorecendo o surgimento contínuo de variantes.",
        "A grande diversidade de sorotipos permite reinfecções ao longo da vida, uma vez que a imunidade adquirida costuma ser específica para cada sorotipo.",
        "A rápida replicação viral permite que o vírus atinja a corrente sanguínea antes do estabelecimento completo da resposta adaptativa.",
        "Proteínas virais inibem a síntese de proteínas da célula hospedeira, reduzindo a produção de mediadores antivirais.",
        "Algumas proteínas não estruturais interferem na produção e na sinalização dos interferons tipo I, diminuindo o estado antiviral das células infectadas.",
        "A replicação predominantemente citoplasmática reduz a exposição do genoma viral aos mecanismos nucleares de defesa celular.",
        "A elevada excreção fecal durante semanas após a infecção favorece a manutenção da transmissão comunitária, mesmo após resolução clínica.",
        "Nos imunossuprimidos, a eliminação viral pode ser prolongada, aumentando o risco de disseminação e doença persistente."
      ],
      "Vigilância, prevenção e controle": [
        "A prevenção baseia-se principalmente em medidas de saneamento básico e higiene pessoal.",
        "Lavagem adequada das mãos após usar o banheiro e antes das refeições reduz significativamente a transmissão fecal-oral.",
        "Tratamento adequado da água e manejo correto de esgoto diminuem a circulação dos enterovírus.",
        "Higienização de brinquedos, superfícies e objetos compartilhados é especialmente importante em creches e escolas.",
        "Pacientes com meningite viral devem manter cuidados de higiene para reduzir transmissão domiciliar.",
        "Não existe vacina de uso rotineiro contra os enterovírus não pólio responsáveis pela maioria das meningites virais.",
        "A vigilância epidemiológica permite identificação de surtos e monitoramento da circulação dos diferentes sorotipos.",
        "Em ambientes hospitalares devem ser adotadas precauções de contato, principalmente em unidades neonatais."
      ],
      "Tratamento": [
        "O tratamento da meningite por enterovírus é predominantemente de suporte.",
        "Repouso, hidratação adequada e controle da febre constituem as principais medidas terapêuticas.",
        "Analgésicos e antipiréticos aliviam cefaleia, mialgia e febre.",
        "Antieméticos podem ser utilizados quando há náuseas ou vômitos importantes.",
        "Na maioria dos pacientes imunocompetentes ocorre recuperação completa em poucos dias sem necessidade de antivirais específicos.",
        "Recém-nascidos, imunossuprimidos e pacientes com manifestações neurológicas graves podem necessitar de internação hospitalar e suporte intensivo.",
        "Imunoglobulina intravenosa pode ser considerada em casos selecionados de imunodeficiência grave ou infecção disseminada, embora as evidências sejam limitadas.",
        "Até o momento não existem antivirais específicos aprovados para tratamento rotineiro das meningites por enterovírus."
      ],
      "Resistência medicamentosa": [
        "Não se aplica da mesma forma que nas bactérias, pois não existe antiviral específico de uso rotineiro para meningite por enterovírus.",
        "A elevada taxa de mutação do RNA viral favorece o surgimento de variantes resistentes durante o desenvolvimento de antivirais experimentais.",
        "Diversos antivirais foram estudados, porém nenhum demonstrou benefício clínico suficiente para uso rotineiro.",
        "O tratamento permanece baseado principalmente em suporte clínico até resolução espontânea da infecção."
      ]
    },
    "diferenciais": [
      [
        "Meningite meningocócica",
        "Apresenta líquor neutrofílico, glicose reduzida, evolução mais grave e pode cursar com petéquias e choque."
      ],
      [
        "Meningite pneumocócica",
        "Produz intensa resposta neutrofílica, hipoglicorraquia importante e elevada mortalidade quando comparada à meningite viral."
      ],
      [
        "Meningite por HSV-2",
        "Pode apresentar meningite recorrente, PCR positiva para herpesvírus e, ocasionalmente, lesões herpéticas associadas."
      ],
      [
        "Encefalite por HSV-1",
        "Predomina alteração do nível de consciência, convulsões e acometimento temporal à ressonância magnética."
      ],
      [
        "Meningite tuberculosa",
        "Evolução subaguda, líquor com proteínas muito elevadas, glicose reduzida e predomínio linfocitário."
      ],
      [
        "Meningite criptocócica",
        "Mais comum em imunossuprimidos, apresenta hipertensão intracraniana importante e pesquisa positiva para Cryptococcus."
      ],
      [
        "Arboviroses neuroinvasivas",
        "Frequentemente associadas a exposição vetorial, manifestações sistêmicas e contexto epidemiológico compatível."
      ]
    ],
    "tags": [
      "#Enterovirus",
      "#MeningiteViral",
      "#MeningiteAsseptica",
      "#Picornaviridae",
      "#Echovirus",
      "#Coxsackievirus",
      "#RNA",
      "#NaoEnvelopado",
      "#FecalOral",
      "#PCRLiquor",
      "#LiquorLinfocitario",
      "#Interferon",
      "#Meningoencefalite",
      "#Mielite",
      "#ParalisiaFlacida",
      "#Miocardite",
      "#Pericardite",
      "#Neurotropismo",
      "#Creches",
      "#Saneamento"
    ]
  },
  "arbovirus": {
    "nome": "Arbovírus",
    "grupo": "Meningites",
    "agenteCurto": "Arbovírus",
    "agente": "Grupo de vírus transmitidos por artrópodes hematófagos, principalmente mosquitos e carrapatos. Diversos arbovírus podem causar meningite, meningoencefalite ou encefalite, destacando-se vírus da Dengue, Zika, Chikungunya, Febre do Nilo Ocidental, Encefalite de Saint Louis e outros flavivírus e alfavírus.",
    "transmissao": "Picada de artrópodes infectados, principalmente mosquitos dos gêneros Aedes e Culex. Alguns arbovírus também podem ser transmitidos verticalmente, por transfusão sanguínea ou transplante de órgãos.",
    "orgaos": "Pele, sistema linfático, corrente sanguínea, endotélio vascular, sistema nervoso central, meninges, encéfalo, medula espinal, fígado, músculos e articulações, conforme o vírus envolvido.",
    "diagnostico": "PCR, sorologia (IgM e IgG), pesquisa de anticorpos no líquor, análise do líquor, exames de imagem quando há encefalite e investigação epidemiológica compatível.",
    "laboratorio": "Líquor com predomínio linfocitário, proteínas discretamente elevadas, glicose normal, PCR ou IgM específicos positivos conforme o vírus envolvido.",
    "complicacoes": "Meningoencefalite, encefalite, mielite, síndrome de Guillain-Barré, déficits neurológicos permanentes, convulsões, hipertensão intracraniana e óbito nas formas graves.",
    "sintomas": [
      {
        "nome": "arbovirus",
        "peso": 5
      },
      {
        "nome": "meningite viral",
        "peso": 5
      },
      {
        "nome": "meningoencefalite",
        "peso": 5
      },
      {
        "nome": "picada de mosquito",
        "peso": 5
      },
      {
        "nome": "Aedes",
        "peso": 4
      },
      {
        "nome": "Culex",
        "peso": 4
      },
      {
        "nome": "cefaleia",
        "peso": 4
      },
      {
        "nome": "rigidez de nuca",
        "peso": 4
      },
      {
        "nome": "febre",
        "peso": 4
      },
      {
        "nome": "alteracao neurologica",
        "peso": 4
      },
      {
        "nome": "convulsoes",
        "peso": 3
      },
      {
        "nome": "fotofobia",
        "peso": 3
      },
      {
        "nome": "rash",
        "peso": 3
      },
      {
        "nome": "artralgia",
        "peso": 2
      },
      {
        "nome": "mialgia",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Os arbovírus (Arthropod-borne viruses) constituem um grupo de vírus transmitidos por artrópodes hematófagos. Embora a maioria provoque doenças febris autolimitadas, alguns apresentam importante neurotropismo, podendo causar meningite viral, meningoencefalite, encefalite ou mielite. No Brasil destacam-se principalmente Dengue, Zika e Chikungunya, enquanto mundialmente também possuem importância vírus da Febre do Nilo Ocidental, Encefalite de Saint Louis, Encefalite Japonesa e outros flavivírus.",
      "Agente etiológico": "Diversos vírus pertencentes principalmente às famílias Flaviviridae, Togaviridae (Alphavirus), Peribunyaviridae e Reoviridae. Os principais agentes neuroinvasivos variam conforme a região geográfica.",
      "Nomenclatura": [
        "Arbo deriva de Arthropod-borne (transmitido por artrópodes).",
        "Inclui flavivírus, alfavírus e outros vírus transmitidos por mosquitos ou carrapatos.",
        "Não representa uma classificação taxonômica, mas epidemiológica."
      ],
      "Características microbiológicas": [
        "Vírus RNA.",
        "Maioria envelopada.",
        "Replicação citoplasmática.",
        "Dependem de artrópodes para transmissão natural.",
        "Apresentam reservatórios animais em diversos ciclos silvestres.",
        "Grande diversidade genética.",
        "Alguns apresentam importante neurotropismo."
      ],
      "Estruturas importantes": [
        "Envelope lipídico contendo glicoproteínas responsáveis pela entrada celular.",
        "Capsídeo proteico envolvendo RNA viral.",
        "Proteínas não estruturais responsáveis pela replicação viral.",
        "Glicoproteínas de superfície determinam tropismo celular e resposta imune."
      ],
      "Fatores de virulência": [
        "Capacidade de produzir viremia suficiente para disseminação sistêmica.",
        "Neurotropismo em determinados vírus, permitindo invasão do sistema nervoso central.",
        "Capacidade de atravessar a barreira hematoencefálica durante a viremia.",
        "Replicação eficiente em células dendríticas e monócitos após inoculação pelo mosquito.",
        "Alguns vírus infectam diretamente neurônios e células gliais.",
        "Elevada variabilidade genética favorece adaptação a diferentes vetores e hospedeiros."
      ],
      "Formas de infecção": "A infecção inicia-se pela picada de mosquito infectado, que inocula partículas virais na pele juntamente com sua saliva. O vírus replica-se inicialmente em células dendríticas e tecidos locais, alcança os linfonodos regionais e posteriormente produz viremia. Em parte dos pacientes ocorre disseminação para o sistema nervoso central, resultando em meningite, meningoencefalite ou encefalite.",
      "Epidemiologia e fatores de risco": [
        "Áreas endêmicas para arboviroses.",
        "Exposição frequente a mosquitos.",
        "Períodos chuvosos.",
        "Ambientes urbanos com Aedes.",
        "Áreas rurais com ciclos silvestres.",
        "Idosos.",
        "Imunossupressão.",
        "Doenças crônicas.",
        "Ausência de imunidade prévia."
      ],
      "Ciclo de vida": [
        "O mosquito adquire o vírus ao alimentar-se de um hospedeiro virêmico.",
        "O vírus replica-se inicialmente no intestino do vetor, dissemina-se para as glândulas salivares e permanece apto para transmissão durante toda a vida do artrópode.",
        "Durante nova picada, partículas virais são inoculadas juntamente com a saliva do mosquito.",
        "No hospedeiro humano ocorre replicação inicial em células dendríticas, macrófagos e tecidos cutâneos.",
        "O vírus alcança os linfonodos regionais produzindo viremia primária.",
        "A disseminação hematogênica permite atingir diversos órgãos, incluindo o sistema nervoso central em vírus neuroinvasivos.",
        "Nas meninges ocorre resposta inflamatória predominantemente linfocitária.",
        "Após resposta imune eficaz, a maioria dos pacientes elimina completamente o vírus."
      ],
      "Patogênese": [
        "Após a inoculação pelo mosquito ocorre infecção inicial das células dendríticas da pele.",
        "Essas células migram para os linfonodos, amplificando a replicação viral.",
        "A viremia permite disseminação para múltiplos tecidos.",
        "Nos vírus neuroinvasivos ocorre invasão do sistema nervoso central através da circulação ou por transporte em leucócitos infectados.",
        "Macrófagos, células dendríticas e células da microglia produzem citocinas inflamatórias como IL-1β, TNF-α e IL-6.",
        "Predomina infiltrado linfocitário nas meninges, diferentemente das meningites bacterianas.",
        "Nas formas encefalíticas ocorre infecção direta de neurônios, edema cerebral e intensa resposta inflamatória local.",
        "Grande parte das manifestações neurológicas decorre tanto da replicação viral quanto da resposta imune do hospedeiro."
      ],
      "Órgãos e células afetados": "Os arbovírus replicam-se inicialmente na pele, células dendríticas e linfonodos regionais. Após viremia podem acometer meninges, encéfalo, medula espinal, endotélio vascular, fígado, músculos, articulações e outros órgãos, dependendo do vírus. As principais células envolvidas na resposta imune são células dendríticas, macrófagos, monócitos, células NK, linfócitos T CD8+, linfócitos B, neurônios, astrócitos e micróglia.",
      "Manifestações clínicas": [
        "A maioria das arboviroses inicia-se como síndrome febril aguda com cefaleia, mialgia, artralgia e mal-estar.",
        "Quando há acometimento meníngeo surgem cefaleia intensa, febre, rigidez de nuca, fotofobia, náuseas e vômitos.",
        "O nível de consciência geralmente permanece preservado na meningite isolada, mas altera-se quando há encefalite associada.",
        "Pacientes com meningoencefalite podem apresentar confusão mental, sonolência, convulsões, déficits focais e alterações comportamentais.",
        "Dependendo do arbovírus podem ocorrer exantema, conjuntivite, artralgias intensas, edema articular ou manifestações hemorrágicas.",
        "A infecção pelo vírus do Nilo Ocidental pode cursar com meningite, encefalite ou paralisia flácida aguda.",
        "Zika vírus pode associar-se à síndrome de Guillain-Barré e outras manifestações neurológicas.",
        "Em idosos, imunossuprimidos e pacientes com doenças crônicas há maior risco de formas neuroinvasivas graves."
      ],
      "Achados para suspeita diagnóstica": [
        "Meningite com líquor linfocitário.",
        "História recente de picadas de mosquitos.",
        "Residência ou viagem para área endêmica.",
        "Sazonalidade compatível com surtos de arboviroses.",
        "Febre acompanhada de exantema ou artralgia.",
        "PCR ou IgM positiva para arbovírus.",
        "Ausência de hipoglicorraquia importante.",
        "Quadro neurológico após síndrome febril viral.",
        "Boa correlação epidemiológica com circulação viral regional."
      ],
      "Diagnóstico": [
        "O diagnóstico depende da associação entre quadro clínico, contexto epidemiológico e exames laboratoriais específicos.",
        "A punção lombar é fundamental para excluir meningite bacteriana e caracterizar meningite viral.",
        "O líquor geralmente apresenta pleocitose linfocitária, proteínas discretamente elevadas e glicose normal.",
        "PCR em sangue ou líquor pode confirmar infecção durante a fase aguda para alguns arbovírus.",
        "Sorologia IgM específica em soro ou líquor é amplamente utilizada quando a fase virêmica já terminou.",
        "A demonstração de IgM no líquor sugere produção intratecal de anticorpos e acometimento do sistema nervoso central.",
        "Ressonância magnética pode evidenciar áreas de encefalite, mielite ou edema cerebral quando presentes.",
        "O diagnóstico definitivo varia conforme o vírus envolvido e o tempo de evolução da doença."
      ],
      "Achados histológicos": [
        "Leptomeninges com infiltrado inflamatório predominantemente linfocitário.",
        "Manguitos linfocitários perivasculares no encéfalo.",
        "Ativação da micróglia.",
        "Neuronofagia nas áreas encefalíticas.",
        "Gliose reacional.",
        "Edema cerebral variável nas formas graves.",
        "Não existem achados histológicos exclusivos comuns a todos os arbovírus."
      ],
      "Lâminas clássicas": [
        "Leptomeninges com infiltrado linfocitário.",
        "Manguitos perivasculares de linfócitos.",
        "Micróglia ativada formando nódulos microgliais.",
        "Neuronofagia nas encefalites virais.",
        "Edema cerebral discreto a moderado."
      ],
      "Alterações laboratoriais": [
        "Pleocitose linfocitária no líquor: indica resposta antiviral predominante por linfócitos.",
        "Proteínas discretamente elevadas: refletem aumento moderado da permeabilidade meníngea.",
        "Glicose normal no líquor: característica da maioria das meningites virais.",
        "PCR positiva para o arbovírus: confirma a infecção durante a fase de maior replicação viral.",
        "IgM específica positiva: demonstra resposta imune recente contra o vírus.",
        "Leucograma pode apresentar leucopenia ou discreta leucocitose dependendo do arbovírus.",
        "Plaquetopenia pode ocorrer principalmente na dengue.",
        "Elevação de transaminases pode acompanhar arboviroses sistêmicas."
      ],
      "Complicações": [
        "Meningoencefalite.",
        "Encefalite.",
        "Mielite.",
        "Paralisia flácida aguda.",
        "Síndrome de Guillain-Barré.",
        "Convulsões.",
        "Hipertensão intracraniana.",
        "Déficits neurológicos permanentes.",
        "Coma.",
        "Óbito nas formas neuroinvasivas graves."
      ],
      "Imunologia": [
        "O RNA viral é reconhecido principalmente por TLR3, TLR7, RIG-I e MDA-5.",
        "A ativação desses receptores induz produção de interferons tipo I (IFN-α e IFN-β), fundamentais para limitar a replicação viral.",
        "Macrófagos e células dendríticas produzem IL-1β, TNF-α, IL-6 e diversas quimiocinas inflamatórias.",
        "Células NK participam da eliminação precoce das células infectadas.",
        "Linfócitos T CD8+ eliminam células infectadas no sistema nervoso central.",
        "Linfócitos B produzem anticorpos neutralizantes específicos para cada vírus.",
        "A resposta imune controla a maioria das infecções, porém também participa da lesão neuronal nas formas neuroinvasivas."
      ],
      "Evasão imune": [
        "Os arbovírus inibem a produção e a sinalização dos interferons tipo I, reduzindo o estabelecimento do estado antiviral nas células infectadas.",
        "Proteínas não estruturais de diversos flavivírus bloqueiam vias intracelulares de reconhecimento viral, como RIG-I, MDA-5 e JAK-STAT.",
        "A replicação rápida durante a fase virêmica permite disseminação antes do desenvolvimento completo da resposta adaptativa.",
        "Alguns arbovírus utilizam monócitos e macrófagos como células-alvo, favorecendo disseminação sistêmica e eventual acesso ao sistema nervoso central.",
        "A elevada taxa de mutação do genoma de RNA favorece o surgimento de variantes capazes de escapar parcialmente da resposta humoral.",
        "Em alguns vírus, como o da dengue, anticorpos não neutralizantes podem facilitar a entrada viral em monócitos através de receptores Fc (fenômeno de ADE), aumentando a replicação viral. Esse mecanismo não é comum a todos os arbovírus.",
        "A infecção de células do sistema nervoso central ocorre em ambiente relativamente protegido da resposta imune sistêmica, favorecendo persistência da inflamação local.",
        "A capacidade de estabelecer ciclos zoonóticos em aves, primatas e outros reservatórios permite manutenção contínua da circulação viral na natureza."
      ],
      "Vigilância, prevenção e controle": [
        "O controle dos vetores constitui a principal medida para prevenção das arboviroses.",
        "Eliminação de criadouros de mosquitos reduz significativamente a transmissão urbana.",
        "Uso de repelentes, roupas de mangas longas, telas em portas e janelas e mosquiteiros diminui a exposição às picadas.",
        "Aplicação de inseticidas pode ser indicada durante surtos conforme orientação das autoridades sanitárias.",
        "A vigilância epidemiológica monitora circulação viral, densidade vetorial e ocorrência de casos neuroinvasivos.",
        "Em áreas endêmicas, pacientes com síndrome meníngea associada à febre devem ser investigados para arboviroses conforme o contexto epidemiológico.",
        "Existem vacinas apenas para alguns arbovírus específicos, como encefalite japonesa, encefalite transmitida por carrapatos e, em situações específicas, dengue. Não existe vacina disponível para a maioria dos arbovírus neuroinvasivos.",
        "Notificação compulsória pode ser necessária conforme o arbovírus e a legislação vigente."
      ],
      "Tratamento": [
        "O tratamento das meningites causadas por arbovírus é predominantemente de suporte.",
        "Repouso, hidratação adequada e controle da febre constituem as principais medidas terapêuticas.",
        "Analgésicos e antipiréticos são utilizados para controle da cefaleia e febre.",
        "Pacientes com encefalite, convulsões ou rebaixamento do nível de consciência necessitam de internação hospitalar e monitorização intensiva.",
        "Anticonvulsivantes são indicados quando ocorrem crises epilépticas.",
        "Controle da pressão intracraniana pode ser necessário nas formas graves.",
        "Até o momento não existem antivirais específicos de eficácia comprovada para a maioria das meningites por arbovírus.",
        "A abordagem inclui tratamento das complicações sistêmicas específicas de cada arbovirose, como choque, manifestações hemorrágicas ou insuficiência orgânica quando presentes."
      ],
      "Resistência medicamentosa": [
        "Não se aplica da mesma forma que nas bactérias, pois não existem antivirais específicos utilizados rotineiramente para meningites causadas por arbovírus.",
        "A elevada variabilidade genética dos vírus RNA representa desafio para o desenvolvimento de antivirais e vacinas universais.",
        "Até o momento o tratamento permanece predominantemente de suporte clínico."
      ]
    },
    "diferenciais": [
      [
        "Enterovírus",
        "Principal causa de meningite viral; transmissão fecal-oral e ausência de relação com vetores artrópodes."
      ],
      [
        "Herpesvírus",
        "Pode causar meningite e encefalite, porém apresenta latência, reativação e diagnóstico por PCR específico para HSV, VZV ou outros herpesvírus."
      ],
      [
        "Meningite meningocócica",
        "Apresenta líquor neutrofílico, hipoglicorraquia, evolução rapidamente progressiva e pode associar-se a petéquias e choque."
      ],
      [
        "Meningite pneumocócica",
        "Costuma apresentar consolidação pulmonar associada, líquor purulento e elevada mortalidade."
      ],
      [
        "Meningite tuberculosa",
        "Evolução subaguda, proteínas muito elevadas, glicose reduzida e acometimento da base do encéfalo."
      ],
      [
        "Meningite criptocócica",
        "Predomina em imunossuprimidos, apresenta hipertensão intracraniana importante e pesquisa positiva para Cryptococcus no líquor."
      ],
      [
        "Leptospirose",
        "Pode produzir meningite asséptica associada a icterícia, insuficiência renal e exposição à água contaminada por urina de animais."
      ]
    ],
    "tags": [
      "#Arbovirus",
      "#MeningiteViral",
      "#Meningoencefalite",
      "#Flavivirus",
      "#Alfavirus",
      "#Aedes",
      "#Culex",
      "#Dengue",
      "#Zika",
      "#Chikungunya",
      "#WestNile",
      "#SaintLouis",
      "#PCRLiquor",
      "#IgM",
      "#LiquorLinfocitario",
      "#Interferon",
      "#Neurotropismo",
      "#Mosquito",
      "#Vetor",
      "#Arbovirose"
    ]
  },
  "herpesvirus": {
    "nome": "Herpesvírus",
    "grupo": "Meningites",
    "agenteCurto": "Herpesvírus",
    "agente": "Família Herpesviridae composta por vírus DNA envelopados capazes de estabelecer latência permanente no organismo. Os principais agentes de meningite são HSV-2 e HSV-1, podendo também ocorrer acometimento por VZV, EBV, CMV e HHV-6, especialmente em imunossuprimidos.",
    "transmissao": "Contato direto com secreções orais, saliva, secreções genitais ou lesões cutâneo-mucosas. Após a infecção primária, o vírus estabelece latência nos gânglios sensitivos, podendo reativar-se posteriormente.",
    "orgaos": "Mucosas, pele, gânglios sensitivos, meninges, encéfalo, nervos cranianos, retina e outros órgãos conforme o herpesvírus envolvido.",
    "diagnostico": "PCR do líquor é o exame de escolha. Pode ser complementado por sorologia, PCR em lesões cutâneas, ressonância magnética e eletroencefalograma quando há encefalite.",
    "laboratorio": "Líquor com predomínio linfocitário, proteínas discretamente elevadas, glicose geralmente normal e PCR positiva para herpesvírus.",
    "complicacoes": "Encefalite herpética, meningoencefalite, mielite, radiculite, convulsões, déficits neurológicos permanentes, perda cognitiva e óbito nas formas graves.",
    "sintomas": [
      {
        "nome": "HSV-2",
        "peso": 5
      },
      {
        "nome": "HSV-1",
        "peso": 5
      },
      {
        "nome": "PCR positiva no liquor",
        "peso": 5
      },
      {
        "nome": "encefalite temporal",
        "peso": 5
      },
      {
        "nome": "meningite recorrente",
        "peso": 5
      },
      {
        "nome": "Mollaret",
        "peso": 5
      },
      {
        "nome": "liquor linfocitario",
        "peso": 5
      },
      {
        "nome": "vesiculas herpeticas",
        "peso": 4
      },
      {
        "nome": "cefaleia",
        "peso": 4
      },
      {
        "nome": "rigidez de nuca",
        "peso": 4
      },
      {
        "nome": "fotofobia",
        "peso": 3
      },
      {
        "nome": "alteracao do comportamento",
        "peso": 3
      },
      {
        "nome": "convulsoes",
        "peso": 3
      },
      {
        "nome": "febre",
        "peso": 3
      },
      {
        "nome": "confusao mental",
        "peso": 3
      }
    ],
    "resumo": {
      "Identificação": "Os herpesvírus constituem uma família de vírus DNA envelopados capazes de estabelecer infecção latente permanente. HSV-2 é a principal causa de meningite herpética, enquanto HSV-1 é o principal agente da encefalite viral esporádica. Outros membros da família, como VZV, CMV, EBV e HHV-6, também podem causar meningite, especialmente em imunossuprimidos.",
      "Agente etiológico": "Família Herpesviridae. Os principais agentes são Herpes simplex vírus tipo 1 (HSV-1), Herpes simplex vírus tipo 2 (HSV-2), Varicella-zoster vírus (VZV), Citomegalovírus (CMV), Epstein-Barr vírus (EBV) e Herpesvírus humano tipo 6 (HHV-6).",
      "Nomenclatura": [
        "HSV-1: Herpes simplex vírus tipo 1.",
        "HSV-2: Herpes simplex vírus tipo 2.",
        "VZV: Varicella-zoster vírus.",
        "CMV: Citomegalovírus.",
        "EBV: Epstein-Barr vírus.",
        "HHV-6: Herpesvírus humano tipo 6."
      ],
      "Características microbiológicas": [
        "Vírus DNA dupla fita.",
        "Envelopados.",
        "Capsídeo icosaédrico.",
        "Replicação nuclear.",
        "Capacidade de estabelecer latência permanente.",
        "Reativação periódica.",
        "Envelope sensível à dessecação e detergentes."
      ],
      "Estruturas importantes": [
        "Envelope lipídico contendo glicoproteínas responsáveis pela entrada celular.",
        "Capsídeo icosaédrico.",
        "Tegumento contendo proteínas reguladoras da replicação viral.",
        "DNA dupla fita linear."
      ],
      "Fatores de virulência": [
        "Capacidade de estabelecer latência por toda a vida nos gânglios sensitivos.",
        "Reativação periódica durante imunossupressão, estresse ou outras condições desencadeantes.",
        "Disseminação neuronal através do transporte axonal.",
        "Inibição da apresentação de antígenos por MHC classe I.",
        "Produção de proteínas que interferem na resposta ao interferon.",
        "Capacidade de infectar neurônios sem provocar lise imediata.",
        "Neurotropismo acentuado, especialmente do HSV-1."
      ],
      "Formas de infecção": "A infecção primária ocorre por contato direto com saliva, secreções genitais ou lesões herpéticas. Após replicação nas mucosas, o vírus invade terminações nervosas sensitivas, migra por transporte axonal retrógrado até os gânglios sensitivos e estabelece latência permanente. Episódios de reativação permitem nova replicação viral e, ocasionalmente, disseminação para as meninges ou encéfalo.",
      "Epidemiologia e fatores de risco": [
        "Infecção extremamente prevalente na população.",
        "HSV-2 associado principalmente à transmissão sexual.",
        "HSV-1 adquirido predominantemente na infância.",
        "Imunossupressão.",
        "Transplantes.",
        "Infecção pelo HIV.",
        "Uso de imunossupressores.",
        "Neoplasias hematológicas.",
        "Reativação viral durante estresse intenso."
      ],
      "Ciclo de vida": [
        "O vírus entra em contato com mucosas ou pele lesionada.",
        "Ocorre replicação inicial nas células epiteliais.",
        "As partículas virais invadem terminações nervosas sensitivas.",
        "Por transporte axonal retrógrado atingem os gânglios sensitivos, onde estabelecem latência permanente.",
        "Durante períodos de imunossupressão ou estresse ocorre reativação viral.",
        "O vírus migra novamente pelos axônios até pele ou mucosas, produzindo lesões recorrentes.",
        "Em alguns pacientes ocorre disseminação para meninges ou encéfalo, desencadeando meningite ou encefalite.",
        "Após controle imunológico o vírus retorna ao estado latente, permanecendo no organismo por toda a vida."
      ],
      "Patogênese": [
        "Após replicação inicial nas mucosas, o vírus invade terminações nervosas e alcança os gânglios sensitivos.",
        "A latência caracteriza-se pela permanência do DNA viral nos neurônios com mínima expressão gênica.",
        "A reativação permite intensa replicação viral e disseminação para tecidos periféricos ou sistema nervoso central.",
        "Na meningite ocorre inflamação predominantemente linfocitária das leptomeninges.",
        "Na encefalite por HSV-1 há predileção pelos lobos temporais e regiões límbicas, produzindo necrose hemorrágica e edema cerebral.",
        "Grande parte do dano neurológico resulta tanto da replicação viral quanto da intensa resposta inflamatória desencadeada pelo hospedeiro."
      ],
      "Órgãos e células afetados": "Os herpesvírus infectam inicialmente células epiteliais das mucosas e, posteriormente, neurônios sensitivos, onde estabelecem latência permanente. Nas formas neuroinvasivas acometem meninges, lobos temporais, sistema límbico, tronco encefálico, medula espinal e raízes nervosas, dependendo do vírus envolvido. As principais células da resposta imune incluem células dendríticas, macrófagos, linfócitos T CD8+, linfócitos T CD4+, células NK, neurônios, astrócitos e micróglia.",
      "Manifestações clínicas": [
        "A meningite herpética apresenta febre, cefaleia intensa, rigidez de nuca, fotofobia, náuseas e vômitos, geralmente com preservação do nível de consciência.",
        "HSV-2 é a principal causa de meningite herpética recorrente (meningite de Mollaret).",
        "A encefalite por HSV-1 cursa com febre, cefaleia, alteração do comportamento, confusão mental, déficit focal, afasia, crises epilépticas e redução progressiva do nível de consciência.",
        "VZV pode causar meningite isolada, encefalite, vasculite cerebral ou acometimento de nervos cranianos, frequentemente associado ao herpes-zóster.",
        "CMV acomete principalmente imunossuprimidos, produzindo ventriculoencefalite, meningite ou polirradiculomielite.",
        "EBV e HHV-6 podem causar meningite ou encefalite, principalmente em pacientes imunodeprimidos.",
        "Lesões herpéticas cutâneo-mucosas podem estar presentes, mas sua ausência não exclui acometimento do sistema nervoso central."
      ],
      "Achados para suspeita diagnóstica": [
        "Meningite com líquor linfocitário.",
        "PCR positiva para HSV no líquor.",
        "Meningite recorrente (Mollaret).",
        "Lesões herpéticas orais ou genitais.",
        "Alteração comportamental sugerindo encefalite temporal.",
        "Convulsões precoces.",
        "Ressonância com acometimento dos lobos temporais.",
        "Imunossupressão.",
        "Herpes-zóster associado ao quadro neurológico."
      ],
      "Diagnóstico": [
        "A punção lombar representa o exame inicial mais importante na suspeita de meningite ou encefalite herpética.",
        "O líquor apresenta pleocitose predominantemente linfocitária, proteínas discretamente elevadas e glicose geralmente normal.",
        "A PCR para HSV-1 e HSV-2 no líquor constitui o padrão-ouro para confirmação diagnóstica, apresentando elevada sensibilidade e especificidade.",
        "PCR específica também pode ser realizada para VZV, CMV, EBV e HHV-6 quando houver suspeita clínica.",
        "Na encefalite por HSV-1, a ressonância magnética evidencia hiperintensidade nos lobos temporais mediais e sistema límbico, sendo mais sensível que a tomografia.",
        "O eletroencefalograma frequentemente demonstra descargas periódicas temporais na encefalite herpética.",
        "Sorologia possui papel limitado no diagnóstico da infecção aguda do sistema nervoso central, sendo utilizada principalmente em situações específicas.",
        "O tratamento com aciclovir deve ser iniciado imediatamente diante da suspeita clínica, sem aguardar confirmação laboratorial."
      ],
      "Achados histológicos": [
        "Leptomeninges com infiltrado inflamatório predominantemente linfocitário.",
        "Manguitos perivasculares linfocitários no encéfalo.",
        "Necrose hemorrágica dos lobos temporais na encefalite por HSV-1.",
        "Neuronofagia e gliose reacional.",
        "Inclusões intranucleares eosinofílicas (Cowdry tipo A) em células infectadas.",
        "Edema cerebral variável conforme a gravidade.",
        "Microgliose e ativação de astrócitos."
      ],
      "Lâminas clássicas": [
        "Inclusões intranucleares de Cowdry tipo A.",
        "Necrose hemorrágica do lobo temporal.",
        "Manguitos linfocitários perivasculares.",
        "Neuronofagia.",
        "Gliose reacional.",
        "Leptomeninges com infiltrado linfocitário."
      ],
      "Alterações laboratoriais": [
        "Pleocitose linfocitária no líquor: reflete resposta antiviral mediada por linfócitos.",
        "Proteínas discretamente elevadas: decorrem do aumento moderado da permeabilidade meníngea.",
        "Glicose geralmente normal: diferencia a maioria das meningites herpéticas das bacterianas.",
        "PCR positiva para HSV, VZV, CMV ou outros herpesvírus: confirma o agente etiológico.",
        "Hemácias no líquor podem estar presentes na encefalite por HSV-1 devido à necrose hemorrágica dos lobos temporais.",
        "Leucograma frequentemente normal ou com discreta leucocitose.",
        "Transaminases podem elevar-se em infecções disseminadas por HSV neonatal ou CMV."
      ],
      "Complicações": [
        "Encefalite herpética.",
        "Meningoencefalite.",
        "Mielite.",
        "Radiculomielite.",
        "Vasculite cerebral.",
        "Convulsões.",
        "Edema cerebral.",
        "Hipertensão intracraniana.",
        "Déficits cognitivos permanentes.",
        "Epilepsia pós-encefalite.",
        "Perda de memória.",
        "Óbito."
      ],
      "Imunologia": [
        "O DNA viral é reconhecido principalmente por TLR9 e sensores intracelulares como cGAS-STING.",
        "A ativação dessas vias induz produção de interferons tipo I (IFN-α e IFN-β), fundamentais para limitar a replicação viral.",
        "Células NK participam precocemente da destruição das células infectadas.",
        "Linfócitos T CD8+ constituem o principal mecanismo de controle da infecção latente e das reativações.",
        "Linfócitos T CD4+ coordenam a resposta adaptativa e estimulam produção de anticorpos.",
        "Anticorpos neutralizantes limitam disseminação extracelular, embora não eliminem o vírus latente.",
        "A micróglia desempenha importante papel na resposta inflamatória do sistema nervoso central."
      ],
      "Evasão imune": [
        "A principal estratégia de evasão imune dos herpesvírus é o estabelecimento de latência permanente nos neurônios, onde o vírus permanece metabolicamente pouco ativo e praticamente invisível ao sistema imune.",
        "Durante a latência ocorre expressão extremamente limitada de proteínas virais, reduzindo a apresentação de antígenos aos linfócitos T.",
        "Diversos herpesvírus produzem proteínas que reduzem a expressão de MHC classe I na superfície celular, dificultando o reconhecimento pelos linfócitos T CD8+.",
        "Proteínas virais também interferem na sinalização dos interferons tipo I, reduzindo o estado antiviral das células infectadas.",
        "Alguns herpesvírus inibem apoptose das células infectadas, prolongando sua sobrevivência e favorecendo a persistência viral.",
        "A disseminação através dos axônios permite que o vírus alcance o sistema nervoso sem exposição prolongada aos anticorpos circulantes.",
        "Durante episódios de imunossupressão, estresse, trauma, febre ou exposição intensa à radiação ultravioleta ocorre reativação viral, permitindo nova replicação e disseminação.",
        "A permanência do vírus em gânglios sensitivos explica a recorrência das manifestações clínicas ao longo da vida."
      ],
      "Vigilância, prevenção e controle": [
        "Evitar contato direto com lesões herpéticas ativas reduz significativamente a transmissão.",
        "Uso de preservativos diminui, mas não elimina completamente, a transmissão do HSV-2.",
        "Gestantes com herpes genital ativo próximo ao parto devem ser avaliadas para cesariana, reduzindo o risco de herpes neonatal.",
        "Pacientes imunossuprimidos podem necessitar de profilaxia antiviral prolongada conforme o risco clínico.",
        "O reconhecimento precoce de encefalite herpética é fundamental, pois o atraso no início do tratamento aumenta significativamente mortalidade e sequelas neurológicas.",
        "Profissionais de saúde devem iniciar aciclovir imediatamente diante da suspeita clínica de encefalite por HSV, mesmo antes da confirmação laboratorial.",
        "Existe vacina contra o vírus Varicella-zoster para prevenção da varicela e do herpes-zóster, porém não existem vacinas aprovadas para HSV-1 ou HSV-2.",
        "A vigilância epidemiológica concentra-se principalmente nos casos graves, encefalites e infecções neonatais."
      ],
      "Tratamento": [
        "Aciclovir intravenoso constitui o tratamento de escolha para meningite e encefalite causadas por HSV-1 e HSV-2.",
        "O tratamento deve ser iniciado imediatamente diante da suspeita clínica, sem aguardar o resultado da PCR do líquor.",
        "Valaciclovir e fanciclovir podem ser utilizados em situações específicas, principalmente no tratamento ambulatorial de infecções mucocutâneas e algumas meningites menos graves.",
        "Infecções por VZV envolvendo o sistema nervoso central também são tratadas preferencialmente com aciclovir intravenoso.",
        "Meningites ou encefalites por CMV em pacientes imunossuprimidos geralmente requerem ganciclovir intravenoso, podendo ser associado ao foscarnete nos casos resistentes.",
        "Pacientes com encefalite necessitam frequentemente de internação em unidade de terapia intensiva para monitorização neurológica.",
        "Controle das convulsões, manejo da hipertensão intracraniana e suporte clínico constituem medidas fundamentais nas formas graves.",
        "O tratamento precoce reduz significativamente mortalidade e sequelas permanentes, especialmente na encefalite por HSV-1."
      ],
      "Resistência medicamentosa": [
        "A resistência ao aciclovir ocorre principalmente em pacientes imunossuprimidos submetidos a uso prolongado do antiviral.",
        "O mecanismo mais comum consiste em mutações da timidina quinase viral, impedindo a ativação do aciclovir.",
        "Mais raramente podem ocorrer mutações da DNA polimerase viral.",
        "Cepas resistentes ao aciclovir geralmente permanecem sensíveis ao foscarnete, que não depende da timidina quinase para sua ativação.",
        "Resistência ao ganciclovir pode ocorrer principalmente em infecções por CMV através de mutações nos genes UL97 ou UL54.",
        "O uso racional dos antivirais reduz a seleção de variantes resistentes."
      ]
    },
    "diferenciais": [
      [
        "Enterovírus",
        "Principal causa de meningite viral, transmitido pela via fecal-oral, sem latência ou recorrência."
      ],
      [
        "Arbovírus",
        "Associam-se à exposição a mosquitos e contexto epidemiológico compatível, frequentemente acompanhados de exantema, artralgia ou manifestações sistêmicas."
      ],
      [
        "Meningite meningocócica",
        "Apresenta líquor neutrofílico, hipoglicorraquia importante, evolução rápida e pode cursar com petéquias e choque."
      ],
      [
        "Meningite pneumocócica",
        "Produz intensa resposta neutrofílica, elevada mortalidade e frequentemente associa-se à pneumonia ou otite."
      ],
      [
        "Meningite tuberculosa",
        "Evolução subaguda, proteínas muito elevadas, glicose reduzida e acometimento predominante da base do encéfalo."
      ],
      [
        "Meningite criptocócica",
        "Mais comum em imunossuprimidos, caracteriza-se por hipertensão intracraniana e pesquisa positiva para Cryptococcus no líquor."
      ],
      [
        "Encefalite autoimune",
        "Pode simular encefalite herpética, porém apresenta autoanticorpos específicos e ausência de PCR viral positiva."
      ]
    ],
    "tags": [
      "#Herpesvirus",
      "#HSV1",
      "#HSV2",
      "#VZV",
      "#CMV",
      "#EBV",
      "#HHV6",
      "#Meningite",
      "#Encefalite",
      "#Meningoencefalite",
      "#Mollaret",
      "#LoboTemporal",
      "#CowdryA",
      "#PCRLiquor",
      "#Aciclovir",
      "#Valaciclovir",
      "#Ganciclovir",
      "#Foscarnete",
      "#Latencia",
      "#Reativacao",
      "#DNA",
      "#Interferon",
      "#Neurotropismo"
    ]
  },
  "neisseria_meningitidis": {
    "nome": "Neisseria meningitidis",
    "grupo": "Meningites",
    "agenteCurto": "Meningococo",
    "agente": "Neisseria meningitidis, diplococo Gram-negativo encapsulado, principal agente da meningite meningocócica e da doença meningocócica invasiva, capaz de causar meningite, meningococcemia, choque séptico e síndrome de Waterhouse-Friderichsen.",
    "transmissao": "Transmissão por gotículas respiratórias e contato próximo com secreções orofaríngeas de indivíduos colonizados ou doentes. O ser humano é o único reservatório conhecido.",
    "orgaos": "Nasofaringe, corrente sanguínea, meninges, endotélio vascular, glândulas suprarrenais, pele e múltiplos órgãos nas formas sépticas.",
    "diagnostico": "Punção lombar, coloração de Gram, cultura, PCR, pesquisa de antígeno capsular, hemoculturas e exames de imagem quando indicados.",
    "laboratorio": "Líquor purulento com neutrófilos, proteínas elevadas, glicose reduzida, diplococos Gram-negativos intracelulares, PCR positiva e hemoculturas frequentemente positivas.",
    "complicacoes": "Meningococcemia, choque séptico, coagulação intravascular disseminada, púrpura fulminante, síndrome de Waterhouse-Friderichsen, amputações, déficits neurológicos permanentes e óbito.",
    "sintomas": [
      {
        "nome": "petequias",
        "peso": 5
      },
      {
        "nome": "purpura",
        "peso": 5
      },
      {
        "nome": "meningococcemia",
        "peso": 5
      },
      {
        "nome": "Waterhouse-Friderichsen",
        "peso": 5
      },
      {
        "nome": "diplococo Gram-negativo",
        "peso": 5
      },
      {
        "nome": "capsula",
        "peso": 5
      },
      {
        "nome": "rigidez de nuca",
        "peso": 5
      },
      {
        "nome": "cefaleia intensa",
        "peso": 4
      },
      {
        "nome": "febre alta",
        "peso": 4
      },
      {
        "nome": "fotofobia",
        "peso": 4
      },
      {
        "nome": "choque septico",
        "peso": 4
      },
      {
        "nome": "alteracao da consciencia",
        "peso": 4
      },
      {
        "nome": "vomitos",
        "peso": 3
      },
      {
        "nome": "convulsoes",
        "peso": 3
      },
      {
        "nome": "rash petequial",
        "peso": 3
      }
    ],
    "resumo": {
      "Identificação": "Neisseria meningitidis é um diplococo Gram-negativo encapsulado que coloniza a nasofaringe humana e representa a principal causa de meningite bacteriana epidêmica. Além da meningite, pode produzir meningococcemia fulminante, caracterizada por sepse rapidamente progressiva, coagulação intravascular disseminada, choque séptico e elevada mortalidade.",
      "Agente etiológico": "Neisseria meningitidis pertence à família Neisseriaceae. É um diplococo Gram-negativo, oxidase positivo, encapsulado e estritamente humano. Os sorogrupos A, B, C, W, X e Y são responsáveis pela maioria dos casos de doença invasiva.",
      "Nomenclatura": [
        "Neisseria homenageia Albert Neisser.",
        "Meningitidis refere-se ao tropismo pelo sistema nervoso central.",
        "Também conhecido como meningococo.",
        "Os sorogrupos são definidos pela composição da cápsula polissacarídica."
      ],
      "Características microbiológicas": [
        "Diplococo Gram-negativo.",
        "Formato em grão de café.",
        "Oxidase positivo.",
        "Catalase positivo.",
        "Encapsulado.",
        "Aeróbio.",
        "Fermenta glicose e maltose.",
        "Exigente nutricionalmente.",
        "Coloniza a nasofaringe humana.",
        "Ser humano é o único reservatório."
      ],
      "Estruturas importantes": [
        "Cápsula polissacarídica.",
        "Lipooligossacarídeo (LOS).",
        "Pili tipo IV.",
        "Proteínas Opa.",
        "Proteínas Opc.",
        "Proteínas PorA e PorB.",
        "IgA1 protease."
      ],
      "Fatores de virulência": [
        "A cápsula polissacarídica constitui o principal fator de virulência, protegendo a bactéria contra fagocitose e ação do complemento.",
        "Os pili tipo IV promovem aderência firme ao epitélio da nasofaringe e iniciam a colonização.",
        "Proteínas Opa e Opc facilitam adesão às células epiteliais e invasão da mucosa.",
        "A IgA1 protease degrada IgA secretora das mucosas, favorecendo persistência na nasofaringe.",
        "O lipooligossacarídeo (LOS) atua como endotoxina extremamente potente, desencadeando intensa resposta inflamatória sistêmica.",
        "PorA e PorB participam da interação com células do hospedeiro e contribuem para evasão da resposta imune.",
        "A capacidade de sobreviver na corrente sanguínea permite bacteremia e disseminação para meninges e múltiplos órgãos."
      ],
      "Formas de infecção": "A transmissão ocorre por gotículas respiratórias provenientes de indivíduos colonizados ou doentes. Após colonizar a nasofaringe, a bactéria pode permanecer assintomática ou atravessar o epitélio respiratório, alcançar a circulação sanguínea e disseminar-se para meninges, pele, suprarrenais e outros órgãos.",
      "Epidemiologia e fatores de risco": [
        "Crianças menores de cinco anos.",
        "Adolescentes e adultos jovens.",
        "Aglomerações (quartéis, dormitórios, creches).",
        "Contato domiciliar com caso confirmado.",
        "Asplenia.",
        "Deficiência dos componentes terminais do complemento (C5-C9).",
        "Uso de eculizumabe ou ravulizumabe.",
        "Tabagismo.",
        "Infecções virais respiratórias prévias.",
        "Baixa cobertura vacinal."
      ],
      "Ciclo de vida": [
        "A bactéria é transmitida por gotículas respiratórias entre indivíduos.",
        "Após atingir a nasofaringe, adere ao epitélio utilizando pili tipo IV e proteínas de adesão.",
        "Grande parte dos indivíduos permanece apenas colonizada, sem desenvolver doença clínica.",
        "Em indivíduos suscetíveis ocorre invasão da mucosa respiratória e entrada na corrente sanguínea.",
        "A cápsula permite sobrevivência durante a bacteremia ao dificultar fagocitose e ativação do complemento.",
        "A disseminação hematogênica possibilita atravessar a barreira hematoencefálica, produzindo meningite bacteriana.",
        "Nas formas mais graves ocorre intensa meningococcemia com liberação maciça de endotoxina (LOS), evoluindo para choque séptico, coagulação intravascular disseminada e falência múltipla de órgãos.",
        "Após eliminação pela resposta imune ou antibioticoterapia adequada, a infecção é resolvida, não havendo estado de latência."
      ],
      "Patogênese": [
        "A colonização inicia-se pela aderência à mucosa da nasofaringe mediada principalmente pelos pili tipo IV.",
        "Proteínas Opa e Opc fortalecem a adesão e favorecem invasão das células epiteliais.",
        "Após atravessar o epitélio respiratório, a bactéria alcança a circulação sanguínea.",
        "A cápsula polissacarídica protege contra a fagocitose e contra a ação do complemento, permitindo intensa bacteremia.",
        "O lipooligossacarídeo (LOS) ativa macrófagos e células endoteliais, induzindo produção maciça de TNF-α, IL-1β, IL-6 e outras citocinas pró-inflamatórias.",
        "A resposta inflamatória intensa provoca vasodilatação, aumento da permeabilidade vascular, hipotensão, coagulação intravascular disseminada e lesão endotelial difusa.",
        "A travessia da barreira hematoencefálica permite infecção das leptomeninges, resultando em intenso infiltrado neutrofílico e exsudato purulento.",
        "Nas formas fulminantes ocorre púrpura, necrose hemorrágica das suprarrenais (síndrome de Waterhouse-Friderichsen), choque séptico e falência múltipla de órgãos."
      ],
      "Órgãos e células afetados": "A bactéria coloniza inicialmente a nasofaringe e, nas formas invasivas, dissemina-se para corrente sanguínea, meninges, endotélio vascular, pele, glândulas suprarrenais, articulações e múltiplos órgãos. As principais células envolvidas na resposta imune são neutrófilos, macrófagos, células dendríticas, células endoteliais, linfócitos B produtores de anticorpos anticapsulares e componentes do sistema complemento.",
      "Manifestações clínicas": [
        "A doença pode manifestar-se como meningite, meningococcemia isolada ou associação de ambas.",
        "A meningite caracteriza-se por início abrupto de febre alta, cefaleia intensa, rigidez de nuca, náuseas, vômitos, fotofobia e alteração do nível de consciência.",
        "Podem ocorrer sinais meníngeos como Kernig e Brudzinski positivos.",
        "Convulsões e déficits neurológicos podem surgir nas formas graves.",
        "A meningococcemia apresenta febre alta, calafrios, taquicardia e rápida evolução para choque séptico.",
        "O exantema petequial constitui achado clássico e pode evoluir para púrpura palpável e púrpura fulminante.",
        "A coagulação intravascular disseminada provoca necrose cutânea extensa e pode resultar em amputações.",
        "A síndrome de Waterhouse-Friderichsen caracteriza-se por hemorragia adrenal bilateral, insuficiência adrenal aguda, hipotensão refratária e elevada mortalidade.",
        "Em lactentes os sinais podem ser inespecíficos, incluindo irritabilidade, recusa alimentar, abaulamento de fontanela, hipotonia e letargia."
      ],
      "Achados para suspeita diagnóstica": [
        "Diplococos Gram-negativos intracelulares.",
        "Meningite associada a petéquias.",
        "Púrpura fulminante.",
        "Choque séptico rapidamente progressivo.",
        "Rigidez de nuca.",
        "Febre alta de início súbito.",
        "Contato próximo com caso confirmado.",
        "Deficiência do complemento terminal.",
        "Uso de eculizumabe.",
        "Líquor purulento.",
        "Hemocultura positiva.",
        "Síndrome de Waterhouse-Friderichsen."
      ],
      "Diagnóstico": [
        "O diagnóstico deve ser realizado rapidamente devido à elevada mortalidade da doença meningocócica invasiva.",
        "A punção lombar constitui o principal exame quando não há contraindicação clínica.",
        "O líquor apresenta aspecto turvo, pleocitose neutrofílica intensa, proteínas elevadas e glicose reduzida.",
        "A coloração de Gram pode demonstrar diplococos Gram-negativos intracelulares em neutrófilos.",
        "A cultura do líquor permanece como método padrão para confirmação microbiológica.",
        "Hemoculturas devem ser coletadas antes da antibioticoterapia sempre que possível.",
        "A PCR apresenta elevada sensibilidade e continua positiva mesmo após início dos antibióticos.",
        "Testes de aglutinação em látex podem detectar antígenos capsulares em situações específicas.",
        "Tomografia computadorizada é indicada antes da punção lombar apenas quando houver sinais de hipertensão intracraniana ou risco de herniação.",
        "Durante surtos, a confirmação laboratorial permite identificação do sorogrupo e orientação das medidas de saúde pública."
      ],
      "Achados histológicos": [
        "Leptomeninges com intenso infiltrado neutrofílico e abundante exsudato purulento.",
        "Espaço subaracnoide preenchido por neutrófilos, fibrina e colônias bacterianas.",
        "Vasculite e trombose de pequenos vasos.",
        "Necrose hemorrágica bilateral das glândulas suprarrenais na síndrome de Waterhouse-Friderichsen.",
        "Microtrombos disseminados em múltiplos órgãos durante coagulação intravascular disseminada.",
        "Necrose cutânea isquêmica nas áreas de púrpura fulminante."
      ],
      "Lâminas clássicas": [
        "Diplococos Gram-negativos em forma de grão de café.",
        "Diplococos intracelulares dentro de neutrófilos.",
        "Leptomeninges com exsudato purulento abundante.",
        "Hemorragia adrenal bilateral.",
        "Microtrombos vasculares associados à coagulação intravascular disseminada.",
        "Necrose hemorrágica cutânea da púrpura fulminante."
      ],
      "Alterações laboratoriais": [
        "Pleocitose neutrofílica intensa no líquor: consequência da resposta inflamatória bacteriana aguda.",
        "Proteínas muito elevadas no líquor: refletem importante aumento da permeabilidade da barreira hematoencefálica.",
        "Hipoglicorraquia: decorre do consumo de glicose por bactérias e neutrófilos.",
        "Diplococos Gram-negativos intracelulares: altamente sugestivos de meningococo.",
        "Hemoculturas positivas: confirmam meningococcemia nas formas invasivas.",
        "PCR positiva para N. meningitidis: confirma o diagnóstico mesmo após início da antibioticoterapia.",
        "Leucocitose com neutrofilia: representa intensa resposta inflamatória sistêmica.",
        "PCR e procalcitonina elevadas: indicam infecção bacteriana grave.",
        "Plaquetopenia, aumento do TP, TTPa e D-dímero: refletem coagulação intravascular disseminada.",
        "Lactato elevado: indica hipoperfusão tecidual e choque séptico."
      ],
      "Complicações": [
        "Meningococcemia.",
        "Choque séptico.",
        "Coagulação intravascular disseminada.",
        "Púrpura fulminante.",
        "Síndrome de Waterhouse-Friderichsen.",
        "Insuficiência adrenal aguda.",
        "Edema cerebral.",
        "Hidrocefalia.",
        "Perda auditiva neurossensorial.",
        "Déficits neurológicos permanentes.",
        "Amputações.",
        "Insuficiência renal aguda.",
        "Falência múltipla de órgãos.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos e células dendríticas reconhecem LOS através principalmente de TLR4.",
        "A ativação desses receptores desencadeia intensa produção de TNF-α, IL-1β, IL-6 e outras citocinas pró-inflamatórias.",
        "Neutrófilos constituem as principais células efetoras durante a meningite bacteriana.",
        "O sistema complemento exerce papel fundamental na eliminação do meningococo encapsulado.",
        "A via terminal do complemento (C5-C9) forma o complexo de ataque à membrana, essencial para lise da bactéria.",
        "Deficiências hereditárias dos componentes terminais do complemento aumentam drasticamente o risco de doença meningocócica invasiva.",
        "Anticorpos anticapsulares promovem opsonização e ativação eficiente do complemento.",
        "O baço participa da remoção de bactérias encapsuladas da circulação."
      ],
      "Evasão imune": [
        "A cápsula polissacarídica constitui o principal mecanismo de evasão imune, reduzindo significativamente a fagocitose e a deposição de complemento sobre a superfície bacteriana.",
        "A bactéria recruta fator H do complemento através da proteína ligadora de fator H (fHbp), inibindo a ativação da via alternativa do complemento.",
        "A IgA1 protease degrada a imunoglobulina A presente nas mucosas respiratórias, favorecendo colonização persistente da nasofaringe.",
        "A elevada variabilidade antigênica das proteínas de superfície, especialmente pili, Opa e PorA, dificulta o reconhecimento pelos anticorpos previamente produzidos.",
        "A modificação estrutural do lipooligossacarídeo (LOS) reduz parcialmente o reconhecimento imunológico.",
        "A sobrevivência intracirculatória é favorecida pela resistência à ação do complemento, permitindo bacteremia intensa.",
        "A rápida multiplicação durante a meningococcemia possibilita grande liberação de endotoxina (LOS), desencadeando choque antes da eliminação completa pela resposta imune.",
        "Indivíduos com deficiência do complemento terminal apresentam importante incapacidade de eliminar o meningococo encapsulado, favorecendo infecções recorrentes."
      ],
      "Vigilância, prevenção e controle": [
        "A vacinação representa a principal medida de prevenção da doença meningocócica invasiva.",
        "Existem vacinas contra os sorogrupos A, C, W e Y (vacinas conjugadas ACWY) e vacinas específicas contra o sorogrupo B.",
        "No Brasil, a vacina meningocócica C integra o calendário nacional infantil, enquanto a ACWY é recomendada para adolescentes e grupos específicos.",
        "Pacientes com asplenia, deficiência do complemento, uso de eculizumabe ou ravulizumabe e imunodeficiências devem receber esquemas vacinais específicos.",
        "Todo caso suspeito deve ser considerado emergência médica e comunicado imediatamente às autoridades de vigilância epidemiológica.",
        "A doença meningocócica é de notificação compulsória imediata.",
        "Contactantes íntimos devem receber quimioprofilaxia o mais precocemente possível, idealmente nas primeiras 24 horas após identificação do caso.",
        "As principais opções para quimioprofilaxia são rifampicina, ciprofloxacino ou ceftriaxona, conforme idade, gestação e contraindicações.",
        "Pacientes hospitalizados permanecem sob precaução para gotículas até 24 horas após início da antibioticoterapia eficaz.",
        "A identificação do sorogrupo é importante para monitoramento epidemiológico e estratégias vacinais."
      ],
      "Tratamento": [
        "A antibioticoterapia deve ser iniciada imediatamente diante da suspeita clínica, sem aguardar confirmação laboratorial.",
        "Ceftriaxona ou cefotaxima constituem os antibióticos de escolha para tratamento empírico inicial da meningite meningocócica.",
        "Após confirmação de sensibilidade, pode-se utilizar penicilina G cristalina em cepas totalmente sensíveis.",
        "Dexametasona pode ser utilizada no tratamento empírico inicial das meningites bacterianas, embora seu benefício seja mais bem estabelecido na meningite por Streptococcus pneumoniae.",
        "Pacientes com meningococcemia necessitam de suporte intensivo, incluindo reposição volêmica agressiva, drogas vasoativas e tratamento do choque séptico.",
        "Coagulação intravascular disseminada exige correção das alterações hemostáticas conforme necessidade clínica.",
        "Necrose extensa de extremidades pode exigir desbridamento cirúrgico ou amputações.",
        "A insuficiência adrenal aguda da síndrome de Waterhouse-Friderichsen deve ser tratada com reposição imediata de corticosteroides associada ao tratamento do choque."
      ],
      "Resistência medicamentosa": [
        "A maioria das cepas permanece altamente sensível às cefalosporinas de terceira geração.",
        "Resistência à penicilina pode ocorrer por alterações nas proteínas ligadoras de penicilina (PBPs), elevando a concentração inibitória mínima.",
        "Produção de β-lactamase é rara em Neisseria meningitidis.",
        "Casos esporádicos de resistência à ciprofloxacina e rifampicina já foram descritos, exigindo vigilância microbiológica.",
        "O monitoramento contínuo da susceptibilidade antimicrobiana orienta tanto o tratamento quanto a escolha da quimioprofilaxia dos contactantes."
      ]
    },
    "diferenciais": [
      [
        "Streptococcus pneumoniae",
        "Diplococo Gram-positivo encapsulado, α-hemolítico, associado à pneumonia, otite e meningite, sem petéquias ou meningococcemia fulminante."
      ],
      [
        "Haemophilus influenzae tipo b",
        "Cocobacilo Gram-negativo encapsulado, importante causa de meningite infantil antes da vacinação em massa."
      ],
      [
        "Listeria monocytogenes",
        "Bacilo Gram-positivo intracelular facultativo, acomete principalmente neonatos, idosos, gestantes e imunossuprimidos."
      ],
      [
        "Enterovírus",
        "Principal causa de meningite viral; líquor linfocitário, glicose normal e evolução geralmente benigna."
      ],
      [
        "Cryptococcus neoformans",
        "Predomina em imunossuprimidos, evolução subaguda, hipertensão intracraniana e pesquisa positiva para antígeno criptocócico."
      ],
      [
        "Mycobacterium tuberculosis",
        "Produz meningite subaguda com acometimento da base do encéfalo, proteínas elevadas e glicose reduzida."
      ],
      [
        "Neisseria gonorrhoeae",
        "Também pertence ao gênero Neisseria, porém está associada principalmente a infecções sexualmente transmissíveis e raramente causa meningite."
      ]
    ],
    "tags": [
      "#NeisseriaMeningitidis",
      "#Meningococo",
      "#DoencaMeningococica",
      "#Meningococcemia",
      "#MeningiteBacteriana",
      "#DiplococoGramNegativo",
      "#Capsula",
      "#LOS",
      "#Endotoxina",
      "#Petequias",
      "#PurpuraFulminante",
      "#WaterhouseFriderichsen",
      "#CID",
      "#ChoqueSeptico",
      "#Complemento",
      "#fHbp",
      "#Ceftriaxona",
      "#Cefotaxima",
      "#Penicilina",
      "#Rifampicina",
      "#Ciprofloxacino",
      "#VacinaACWY",
      "#VacinaMenB"
    ]
  },
  "haemophilus_influenzae": {
    "nome": "Haemophilus influenzae",
    "grupo": "Meningites",
    "agenteCurto": "Hib",
    "agente": "Haemophilus influenzae, cocobacilo Gram-negativo pleomórfico. O sorotipo b encapsulado (Hib) foi historicamente uma das principais causas de meningite bacteriana infantil antes da introdução da vacinação.",
    "transmissao": "Transmissão por gotículas respiratórias e contato direto com secreções da nasofaringe de indivíduos colonizados ou doentes.",
    "orgaos": "Nasofaringe, ouvido médio, seios paranasais, epiglote, pulmões, corrente sanguínea, meninges e articulações.",
    "diagnostico": "Punção lombar, coloração de Gram, cultura em ágar chocolate, PCR, pesquisa de antígeno capsular e hemoculturas.",
    "laboratorio": "Líquor purulento com neutrófilos, proteínas elevadas, glicose reduzida, cocobacilos Gram-negativos e PCR positiva.",
    "complicacoes": "Meningite, bacteremia, sepse, epiglotite, perda auditiva, hidrocefalia, déficits neurológicos permanentes e óbito.",
    "sintomas": [
      {
        "nome": "Haemophilus influenzae tipo b",
        "peso": 5
      },
      {
        "nome": "Hib",
        "peso": 5
      },
      {
        "nome": "fatores X e V",
        "peso": 5
      },
      {
        "nome": "epiglotite",
        "peso": 5
      },
      {
        "nome": "cocobacilo Gram-negativo",
        "peso": 5
      },
      {
        "nome": "capsula PRP",
        "peso": 5
      },
      {
        "nome": "meningite bacteriana",
        "peso": 5
      },
      {
        "nome": "rigidez de nuca",
        "peso": 4
      },
      {
        "nome": "febre alta",
        "peso": 4
      },
      {
        "nome": "cefaleia",
        "peso": 4
      },
      {
        "nome": "fotofobia",
        "peso": 3
      },
      {
        "nome": "vomitos",
        "peso": 3
      },
      {
        "nome": "alteracao da consciencia",
        "peso": 3
      },
      {
        "nome": "otite media",
        "peso": 2
      },
      {
        "nome": "sinusite",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Haemophilus influenzae é um cocobacilo Gram-negativo pleomórfico que coloniza a nasofaringe humana. O sorotipo b encapsulado (Hib) foi uma das principais causas de meningite bacteriana em crianças antes da introdução da vacinação conjugada. Atualmente, a incidência caiu drasticamente nos países com alta cobertura vacinal.",
      "Agente etiológico": "Haemophilus influenzae pertence à família Pasteurellaceae. Pode ser encapsulado (sorotipos a-f) ou não tipável (NTHi). O sorotipo b apresenta maior potencial invasivo devido à cápsula polissacarídica PRP (polirribosil-ribitol-fosfato).",
      "Nomenclatura": [
        "Haemophilus significa 'afinidade por sangue'.",
        "Influenzae recebeu esse nome por ter sido inicialmente confundido com o agente da influenza.",
        "Hib corresponde ao sorotipo b encapsulado.",
        "NTHi refere-se às cepas não tipáveis (não encapsuladas)."
      ],
      "Características microbiológicas": [
        "Cocobacilo Gram-negativo pleomórfico.",
        "Imóvel.",
        "Não esporulado.",
        "Anaeróbio facultativo.",
        "Oxidase positivo.",
        "Catalase positivo.",
        "Necessita dos fatores X (hemina) e V (NAD) para crescimento.",
        "Cresce em ágar chocolate.",
        "Pode apresentar cápsula polissacarídica.",
        "Coloniza a nasofaringe."
      ],
      "Estruturas importantes": [
        "Cápsula PRP.",
        "Lipooligossacarídeo (LOS).",
        "Pili.",
        "Proteínas de membrana externa.",
        "IgA1 protease."
      ],
      "Fatores de virulência": [
        "A cápsula PRP constitui o principal fator de virulência do Hib, protegendo contra fagocitose e ação do complemento.",
        "Os pili promovem aderência ao epitélio respiratório.",
        "A IgA1 protease degrada imunoglobulina A das mucosas, favorecendo colonização persistente.",
        "O lipooligossacarídeo (LOS) desencadeia intensa resposta inflamatória e lesão endotelial.",
        "Proteínas de membrana externa participam da invasão tecidual e da sobrevivência bacteriana.",
        "As cepas não tipáveis apresentam elevada capacidade de formação de biofilme nas vias respiratórias."
      ],
      "Formas de infecção": "A transmissão ocorre por gotículas respiratórias. Após colonizar a nasofaringe, a bactéria pode permanecer assintomática ou atravessar a mucosa respiratória, alcançando a corrente sanguínea e disseminando-se para meninges, epiglote, pulmões, ouvido médio e outros órgãos.",
      "Epidemiologia e fatores de risco": [
        "Crianças menores de cinco anos.",
        "Ausência de vacinação.",
        "Creches.",
        "Imunodeficiências.",
        "Asplenia.",
        "Infecção pelo HIV.",
        "Baixo nível socioeconômico.",
        "Tabagismo passivo.",
        "Contato domiciliar com indivíduos colonizados."
      ],
      "Ciclo de vida": [
        "A bactéria é transmitida por secreções respiratórias.",
        "Coloniza inicialmente a nasofaringe utilizando pili e proteínas de adesão.",
        "Em indivíduos suscetíveis atravessa o epitélio respiratório.",
        "A cápsula permite sobrevivência durante a bacteremia.",
        "A disseminação hematogênica possibilita atingir meninges, epiglote, pulmões e articulações.",
        "Nas meninges ocorre intensa resposta inflamatória neutrofílica com formação de exsudato purulento.",
        "A eliminação depende principalmente de anticorpos anticapsulares e da ativação eficiente do complemento."
      ],
      "Patogênese": [
        "A colonização inicia-se pela aderência ao epitélio respiratório.",
        "A IgA1 protease reduz a ação da imunidade de mucosa.",
        "Após invasão da circulação, a cápsula PRP dificulta a fagocitose.",
        "A bacteremia permite disseminação para o sistema nervoso central.",
        "A travessia da barreira hematoencefálica resulta em intensa inflamação das leptomeninges.",
        "Macrófagos ativados pelo LOS produzem TNF-α, IL-1β e IL-6, promovendo recrutamento maciço de neutrófilos.",
        "O exsudato purulento aumenta a pressão intracraniana e pode comprometer a circulação do líquor."
      ],
      "Órgãos e células afetados": "Haemophilus influenzae coloniza inicialmente a nasofaringe e, nas formas invasivas, dissemina-se para corrente sanguínea, meninges, ouvido médio, seios paranasais, epiglote, pulmões, articulações e outros órgãos. As principais células envolvidas na resposta imune são neutrófilos, macrófagos, células dendríticas, células epiteliais respiratórias, linfócitos B produtores de anticorpos anticapsulares e componentes do sistema complemento.",
      "Manifestações clínicas": [
        "A meningite por Hib apresenta início agudo com febre alta, cefaleia intensa, rigidez de nuca, vômitos, fotofobia e alteração do nível de consciência.",
        "Lactentes podem apresentar irritabilidade, recusa alimentar, letargia, abaulamento de fontanela e convulsões.",
        "A epiglotite aguda caracteriza-se por febre alta, odinofagia intensa, disfagia, sialorreia, voz abafada, estridor inspiratório e risco iminente de obstrução das vias aéreas.",
        "Pode causar pneumonia bacteriana, principalmente em crianças e idosos.",
        "Otite média aguda e sinusite são manifestações frequentes, especialmente pelas cepas não tipáveis.",
        "Artrite séptica, celulite e bacteremia podem ocorrer nas formas invasivas.",
        "Pacientes imunossuprimidos apresentam maior risco de disseminação hematogênica e sepse."
      ],
      "Achados para suspeita diagnóstica": [
        "Cocobacilos Gram-negativos.",
        "Necessidade dos fatores X e V para crescimento.",
        "Crescimento em ágar chocolate.",
        "Meningite em criança não vacinada.",
        "Epiglotite aguda.",
        "Líquor purulento.",
        "Hipoglicorraquia.",
        "Hemocultura positiva.",
        "PCR positiva para Hib.",
        "Ausência de vacinação contra Hib."
      ],
      "Diagnóstico": [
        "A punção lombar constitui o principal exame para investigação da meningite.",
        "O líquor apresenta aspecto turvo, pleocitose neutrofílica intensa, proteínas elevadas e glicose reduzida.",
        "A coloração de Gram evidencia cocobacilos Gram-negativos pleomórficos.",
        "A cultura deve ser realizada em ágar chocolate suplementado com os fatores X (hemina) e V (NAD).",
        "A PCR apresenta elevada sensibilidade, inclusive após início da antibioticoterapia.",
        "A pesquisa de antígeno capsular pode auxiliar em situações específicas.",
        "Hemoculturas devem ser coletadas antes do início do tratamento sempre que possível.",
        "Radiografia de tórax pode ser indicada quando houver suspeita de pneumonia associada.",
        "Na epiglotite, o diagnóstico é predominantemente clínico e a manipulação das vias aéreas deve ser realizada com cautela devido ao risco de obstrução."
      ],
      "Achados histológicos": [
        "Leptomeninges preenchidas por intenso infiltrado neutrofílico.",
        "Exsudato purulento abundante no espaço subaracnoide.",
        "Congestão vascular e edema cerebral.",
        "Vasculite e trombose de pequenos vasos podem ocorrer.",
        "Na epiglote observa-se intenso edema, infiltrado neutrofílico e congestão vascular.",
        "Não existem achados histológicos exclusivos da infecção por Hib."
      ],
      "Lâminas clássicas": [
        "Cocobacilos Gram-negativos pleomórficos.",
        "Leptomeninges com exsudato purulento.",
        "Epiglote intensamente edemaciada.",
        "Neutrófilos abundantes no espaço subaracnoide.",
        "Coloração demonstrando crescimento típico em ágar chocolate."
      ],
      "Alterações laboratoriais": [
        "Pleocitose neutrofílica intensa no líquor: representa resposta inflamatória bacteriana aguda.",
        "Proteínas elevadas no líquor: refletem aumento importante da permeabilidade da barreira hematoencefálica.",
        "Hipoglicorraquia: decorre do consumo de glicose por bactérias e neutrófilos.",
        "Leucocitose com neutrofilia: indica intensa resposta inflamatória sistêmica.",
        "PCR e procalcitonina elevadas: sugerem infecção bacteriana invasiva.",
        "Hemoculturas positivas: confirmam bacteremia quando presente.",
        "PCR para H. influenzae positiva: identifica rapidamente o agente etiológico.",
        "Cultura positiva apenas em meios contendo fatores X e V: característica microbiológica importante para identificação."
      ],
      "Complicações": [
        "Meningite bacteriana.",
        "Sepse.",
        "Perda auditiva neurossensorial.",
        "Hidrocefalia.",
        "Edema cerebral.",
        "Convulsões.",
        "Déficits neurológicos permanentes.",
        "Epiglotite com obstrução aguda das vias aéreas.",
        "Artrite séptica.",
        "Pneumonia.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos reconhecem o lipooligossacarídeo (LOS) principalmente através do TLR4.",
        "A ativação dessas células promove produção de TNF-α, IL-1β, IL-6 e outras citocinas pró-inflamatórias.",
        "Neutrófilos constituem as principais células efetoras durante a meningite bacteriana.",
        "Anticorpos dirigidos contra a cápsula PRP promovem intensa opsonização e ativação do complemento.",
        "A resposta humoral é fundamental para proteção contra doença invasiva.",
        "Lactentes apresentam maior suscetibilidade devido à imaturidade da resposta contra antígenos polissacarídicos.",
        "As vacinas conjugadas transformam a resposta em dependente de linfócitos T, produzindo memória imunológica duradoura."
      ],
      "Evasão imune": [
        "A cápsula polissacarídica PRP constitui o principal mecanismo de evasão imune, reduzindo a deposição de complemento e dificultando a fagocitose pelos neutrófilos.",
        "A IgA1 protease degrada a imunoglobulina A secretora presente nas mucosas respiratórias, favorecendo colonização persistente da nasofaringe.",
        "O biofilme produzido principalmente pelas cepas não tipáveis aumenta a persistência no trato respiratório e reduz a ação de anticorpos e antimicrobianos.",
        "Proteínas de membrana externa apresentam variação antigênica, dificultando o reconhecimento pelo sistema imune.",
        "A sobrevivência na corrente sanguínea é favorecida pela cápsula e pela resistência parcial à ação do complemento.",
        "A rápida disseminação hematogênica permite que a bactéria alcance as meninges antes da eliminação completa pela resposta imune.",
        "A colonização assintomática da nasofaringe facilita a transmissão contínua entre indivíduos.",
        "Pacientes com deficiência de anticorpos ou asplenia apresentam maior dificuldade para eliminar cepas encapsuladas."
      ],
      "Vigilância, prevenção e controle": [
        "A vacinação contra Hib constitui a principal medida de prevenção da doença invasiva.",
        "A vacina conjugada contra o polissacarídeo PRP integra o calendário vacinal infantil e reduziu drasticamente a incidência de meningite por Hib.",
        "A conjugação do polissacarídeo a uma proteína transportadora induz resposta dependente de linfócitos T, promovendo memória imunológica.",
        "Contactantes domiciliares de casos confirmados podem necessitar de quimioprofilaxia com rifampicina, especialmente quando houver crianças pequenas não completamente vacinadas ou imunodeprimidos no domicílio.",
        "Todo caso de doença invasiva deve ser notificado às autoridades de vigilância epidemiológica conforme a legislação vigente.",
        "Higienização das mãos e etiqueta respiratória reduzem a transmissão por gotículas.",
        "O tratamento precoce dos casos reduz a transmissão e a ocorrência de complicações.",
        "Pacientes hospitalizados devem permanecer sob precaução para gotículas durante as primeiras 24 horas após início da antibioticoterapia eficaz."
      ],
      "Tratamento": [
        "A antibioticoterapia deve ser iniciada imediatamente após suspeita clínica de meningite bacteriana.",
        "Ceftriaxona ou cefotaxima constituem o tratamento empírico de escolha para meningite por Haemophilus influenzae.",
        "Após confirmação microbiológica e avaliação da sensibilidade, o esquema pode ser ajustado conforme o perfil da cepa.",
        "Dexametasona administrada antes ou juntamente com a primeira dose de antibiótico reduz a resposta inflamatória meníngea e diminui o risco de perda auditiva permanente em crianças.",
        "Pacientes com sepse necessitam de suporte intensivo, reposição volêmica, controle hemodinâmico e tratamento das complicações.",
        "Na epiglotite, a prioridade inicial é garantir a permeabilidade das vias aéreas antes da manipulação diagnóstica.",
        "Otite, sinusite e outras infecções localizadas podem exigir drenagem quando indicado, associada ao tratamento antimicrobiano."
      ],
      "Resistência medicamentosa": [
        "O principal mecanismo de resistência aos β-lactâmicos consiste na produção de β-lactamases, especialmente TEM-1 e ROB-1, que hidrolisam ampicilina e amoxicilina.",
        "Algumas cepas apresentam resistência por alterações das proteínas ligadoras de penicilina (BLNAR), mesmo sem produção de β-lactamase.",
        "As cefalosporinas de terceira geração permanecem altamente eficazes para meningite invasiva na maioria das cepas.",
        "A vigilância microbiológica é importante devido ao aumento gradual de cepas resistentes em diferentes regiões.",
        "O antibiograma orienta o ajuste definitivo da antibioticoterapia."
      ]
    },
    "diferenciais": [
      [
        "Neisseria meningitidis",
        "Diplococo Gram-negativo encapsulado associado a petéquias, meningococcemia, púrpura fulminante e síndrome de Waterhouse-Friderichsen."
      ],
      [
        "Streptococcus pneumoniae",
        "Diplococo Gram-positivo α-hemolítico encapsulado, sensível à optoquina e frequentemente associado à pneumonia e otite."
      ],
      [
        "Listeria monocytogenes",
        "Bacilo Gram-positivo intracelular facultativo que acomete principalmente neonatos, idosos, gestantes e imunossuprimidos."
      ],
      [
        "Enterovírus",
        "Principal causa de meningite viral, caracterizada por líquor linfocitário, glicose normal e evolução geralmente benigna."
      ],
      [
        "Cryptococcus neoformans",
        "Meningite subaguda em imunossuprimidos com hipertensão intracraniana e pesquisa positiva para antígeno criptocócico."
      ],
      [
        "Moraxella catarrhalis",
        "Importante causa de otite e sinusite, porém raramente provoca meningite invasiva."
      ],
      [
        "Haemophilus influenzae não tipável (NTHi)",
        "Geralmente causa otite, sinusite e exacerbações respiratórias, apresentando muito menor capacidade de provocar doença invasiva do que o sorotipo b encapsulado."
      ]
    ],
    "tags": [
      "#HaemophilusInfluenzae",
      "#Hib",
      "#Meningite",
      "#MeningiteBacteriana",
      "#CocobaciloGramNegativo",
      "#PRP",
      "#Capsula",
      "#FatoresXeV",
      "#AgarChocolate",
      "#Epiglotite",
      "#OtiteMedia",
      "#Sinusite",
      "#IgAProtease",
      "#LOS",
      "#Biofilme",
      "#Ceftriaxona",
      "#Cefotaxima",
      "#Dexametasona",
      "#Rifampicina",
      "#VacinaHib"
    ]
  },
  "streptococcus_pneumoniae_meningite": {
    "nome": "Streptococcus pneumoniae",
    "grupo": "Meningites",
    "agenteCurto": "Pneumococo",
    "agente": "Streptococcus pneumoniae, diplococo Gram-positivo encapsulado, α-hemolítico, principal causa de meningite bacteriana em adultos e importante agente em crianças e idosos. Também é a principal causa de pneumonia adquirida na comunidade, otite média e sinusite.",
    "transmissao": "Transmissão por gotículas respiratórias e contato próximo com secreções respiratórias de indivíduos colonizados.",
    "orgaos": "Nasofaringe, ouvido médio, seios paranasais, pulmões, corrente sanguínea, meninges, articulações e outros órgãos nas formas invasivas.",
    "diagnostico": "Punção lombar, coloração de Gram, cultura, PCR, pesquisa de antígeno pneumocócico e hemoculturas.",
    "laboratorio": "Líquor purulento com neutrófilos, proteínas elevadas, glicose reduzida, diplococos Gram-positivos encapsulados, PCR positiva e hemoculturas frequentemente positivas.",
    "complicacoes": "Edema cerebral, hidrocefalia, perda auditiva, convulsões, abscesso cerebral, sepse, déficits neurológicos permanentes e óbito.",
    "sintomas": [
      {
        "nome": "Streptococcus pneumoniae",
        "peso": 5
      },
      {
        "nome": "pneumococo",
        "peso": 5
      },
      {
        "nome": "diplococo Gram-positivo",
        "peso": 5
      },
      {
        "nome": "capsula",
        "peso": 5
      },
      {
        "nome": "optoquina sensivel",
        "peso": 5
      },
      {
        "nome": "solubilidade em bile",
        "peso": 5
      },
      {
        "nome": "meningite bacteriana",
        "peso": 5
      },
      {
        "nome": "rigidez de nuca",
        "peso": 4
      },
      {
        "nome": "cefaleia intensa",
        "peso": 4
      },
      {
        "nome": "febre alta",
        "peso": 4
      },
      {
        "nome": "alteracao da consciencia",
        "peso": 4
      },
      {
        "nome": "convulsoes",
        "peso": 3
      },
      {
        "nome": "otite",
        "peso": 3
      },
      {
        "nome": "sinusite",
        "peso": 3
      },
      {
        "nome": "pneumonia",
        "peso": 3
      }
    ],
    "resumo": {
      "Identificação": "Streptococcus pneumoniae é um diplococo Gram-positivo encapsulado e a principal causa de meningite bacteriana em adultos. Frequentemente a meningite ocorre após disseminação hematogênica a partir de pneumonia, sinusite, otite média ou bacteremia. Apresenta elevada mortalidade e importante risco de sequelas neurológicas.",
      "Agente etiológico": "Streptococcus pneumoniae, bactéria pertencente ao grupo dos estreptococos α-hemolíticos. Possui mais de 100 sorotipos capsulares, sendo a cápsula polissacarídica o principal fator de virulência.",
      "Nomenclatura": [
        "Também conhecido como pneumococo.",
        "Pertence ao grupo dos estreptococos α-hemolíticos.",
        "Os sorotipos são definidos pela composição da cápsula polissacarídica."
      ],
      "Características microbiológicas": [
        "Diplococo Gram-positivo.",
        "Formato lanceolado.",
        "α-hemolítico.",
        "Catalase negativo.",
        "Sensível à optoquina.",
        "Solúvel em bile.",
        "Encapsulado.",
        "Anaeróbio facultativo.",
        "Coloniza a nasofaringe."
      ],
      "Estruturas importantes": [
        "Cápsula polissacarídica.",
        "Pneumolisina.",
        "Autolisina.",
        "IgA1 protease.",
        "Proteínas ligadoras de colina.",
        "Ácido teicoico e peptidoglicano."
      ],
      "Fatores de virulência": [
        "A cápsula polissacarídica impede a fagocitose e constitui o principal fator de virulência.",
        "A pneumolisina provoca lise celular, dano ao epitélio respiratório e intensa resposta inflamatória.",
        "A autolisina promove lise bacteriana com liberação de pneumolisina e componentes inflamatórios da parede celular.",
        "A IgA1 protease favorece colonização da nasofaringe ao degradar IgA secretora.",
        "Proteínas ligadoras de colina aumentam aderência ao epitélio e interferem na ativação do complemento.",
        "A formação de biofilme favorece colonização persistente da nasofaringe."
      ],
      "Formas de infecção": "A transmissão ocorre por gotículas respiratórias. Após colonizar a nasofaringe, a bactéria pode disseminar-se para ouvido médio, seios paranasais ou pulmões. Em indivíduos suscetíveis ocorre bacteremia, permitindo atravessar a barreira hematoencefálica e produzir meningite.",
      "Epidemiologia e fatores de risco": [
        "Extremos de idade.",
        "Asplenia.",
        "Imunossupressão.",
        "Alcoolismo.",
        "Diabetes mellitus.",
        "Doença pulmonar crônica.",
        "Otite média.",
        "Sinusite.",
        "Pneumonia pneumocócica.",
        "Traumatismo craniano com fístula liquórica.",
        "Ausência de vacinação."
      ],
      "Ciclo de vida": [
        "A bactéria é transmitida por gotículas respiratórias.",
        "Coloniza inicialmente a nasofaringe.",
        "Pode permanecer como colonização assintomática por semanas ou meses.",
        "Quando ocorre quebra das defesas locais, dissemina-se para ouvido médio, seios da face ou pulmões.",
        "A bacteremia permite atingir diversos órgãos, incluindo as meninges.",
        "Após atravessar a barreira hematoencefálica instala-se intensa inflamação purulenta do espaço subaracnoide.",
        "O tratamento adequado elimina a bactéria, porém a intensa resposta inflamatória pode deixar sequelas neurológicas."
      ],
      "Patogênese": [
        "A colonização inicia-se na nasofaringe por adesão ao epitélio respiratório.",
        "A IgA1 protease facilita persistência nas mucosas.",
        "A cápsula permite sobrevivência durante a bacteremia.",
        "Após atingir o sistema nervoso central ocorre intensa ativação inflamatória mediada por peptidoglicano, ácido teicoico e pneumolisina.",
        "Macrófagos liberam TNF-α, IL-1β e IL-6, promovendo intenso recrutamento de neutrófilos.",
        "Forma-se abundante exsudato purulento nas leptomeninges.",
        "O edema cerebral, a vasculite e o aumento da pressão intracraniana são responsáveis por grande parte das complicações neurológicas."
      ],
      "Órgãos e células afetados": "O pneumococo coloniza inicialmente a nasofaringe e, nas formas invasivas, dissemina-se para pulmões, ouvido médio, seios paranasais, corrente sanguínea e meninges. Também pode acometer articulações, endocárdio e peritônio. As principais células envolvidas na resposta imune são neutrófilos, macrófagos, células dendríticas, células endoteliais, linfócitos B produtores de anticorpos anticapsulares e componentes do sistema complemento.",
      "Manifestações clínicas": [
        "A meningite pneumocócica apresenta início agudo com febre alta, cefaleia intensa, rigidez de nuca, náuseas, vômitos e fotofobia.",
        "Alteração do nível de consciência ocorre precocemente e tende a ser mais frequente que em outras meningites bacterianas.",
        "Convulsões são relativamente comuns, especialmente em crianças e idosos.",
        "Déficits neurológicos focais podem surgir devido à vasculite cerebral ou infartos isquêmicos.",
        "Pode coexistir com pneumonia, sinusite, otite média ou mastoidite.",
        "Lactentes podem apresentar irritabilidade, abaulamento de fontanela, recusa alimentar e letargia.",
        "A evolução costuma ser rápida, com elevada mortalidade e importante risco de sequelas neurológicas permanentes."
      ],
      "Achados para suspeita diagnóstica": [
        "Diplococos Gram-positivos em forma de lança.",
        "α-hemólise.",
        "Sensibilidade à optoquina.",
        "Solubilidade em bile.",
        "Meningite associada à pneumonia.",
        "Otite ou sinusite prévias.",
        "Líquor purulento.",
        "Hipoglicorraquia.",
        "Hemocultura positiva.",
        "Paciente asplênico ou não vacinado."
      ],
      "Diagnóstico": [
        "A punção lombar constitui o principal exame para confirmação da meningite pneumocócica.",
        "O líquor apresenta aspecto turvo, intensa pleocitose neutrofílica, proteínas elevadas e glicose reduzida.",
        "A coloração de Gram frequentemente demonstra diplococos Gram-positivos encapsulados em forma de lança.",
        "A cultura do líquor confirma o diagnóstico microbiológico e permite realização de antibiograma.",
        "Hemoculturas devem ser coletadas antes do início da antibioticoterapia.",
        "A PCR apresenta elevada sensibilidade mesmo após administração de antibióticos.",
        "O antígeno pneumocócico pode ser pesquisado no líquor e na urina em situações específicas.",
        "Tomografia computadorizada é indicada antes da punção lombar apenas quando houver sinais de hipertensão intracraniana ou risco de herniação.",
        "A ressonância magnética auxilia na identificação de complicações como abscessos, ventriculite e infartos cerebrais."
      ],
      "Achados histológicos": [
        "Leptomeninges intensamente infiltradas por neutrófilos.",
        "Exsudato purulento abundante preenchendo o espaço subaracnoide.",
        "Edema cerebral difuso.",
        "Vasculite e trombose de pequenos vasos.",
        "Infartos cerebrais secundários à vasculite.",
        "Ventriculite nas formas complicadas."
      ],
      "Lâminas clássicas": [
        "Diplococos Gram-positivos encapsulados em forma de lança.",
        "Leptomeninges com intenso exsudato purulento.",
        "Neutrófilos abundantes no espaço subaracnoide.",
        "Vasculite cerebral.",
        "Edema cerebral difuso."
      ],
      "Alterações laboratoriais": [
        "Pleocitose neutrofílica intensa no líquor: representa resposta inflamatória bacteriana aguda.",
        "Proteínas muito elevadas no líquor: refletem importante ruptura da barreira hematoencefálica.",
        "Hipoglicorraquia: consequência do consumo de glicose por bactérias e neutrófilos.",
        "Diplococos Gram-positivos encapsulados ao Gram: altamente sugestivos de pneumococo.",
        "Hemoculturas positivas: indicam bacteremia pneumocócica invasiva.",
        "PCR positiva para Streptococcus pneumoniae: confirma rapidamente o diagnóstico.",
        "Leucocitose com neutrofilia: traduz intensa resposta inflamatória sistêmica.",
        "PCR e procalcitonina elevadas: sugerem infecção bacteriana invasiva.",
        "Hiponatremia pode ocorrer secundariamente à SIADH associada à meningite."
      ],
      "Complicações": [
        "Edema cerebral.",
        "Hipertensão intracraniana.",
        "Hidrocefalia.",
        "Ventriculite.",
        "Abscesso cerebral.",
        "Infarto cerebral.",
        "Vasculite cerebral.",
        "Convulsões.",
        "Perda auditiva neurossensorial.",
        "Déficits cognitivos permanentes.",
        "Sepse.",
        "Choque séptico.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos reconhecem peptidoglicano, ácido teicoico e pneumolisina principalmente através de TLR2.",
        "A ativação dessas células induz produção de TNF-α, IL-1β, IL-6 e diversas quimiocinas inflamatórias.",
        "Neutrófilos constituem as principais células efetoras durante a meningite pneumocócica.",
        "A ativação do complemento promove deposição de C3b e intensa opsonização da bactéria encapsulada.",
        "Anticorpos anticapsulares produzidos pelos linfócitos B são fundamentais para eliminação do pneumococo.",
        "Pacientes asplênicos apresentam elevado risco de doença pneumocócica invasiva devido à menor depuração de bactérias encapsuladas.",
        "Grande parte da lesão neurológica resulta da intensa resposta inflamatória desencadeada após lise bacteriana."
      ],
      "Evasão imune": [
        "A cápsula polissacarídica constitui o principal mecanismo de evasão imune do pneumococo, dificultando a deposição de C3b e reduzindo significativamente a fagocitose pelos neutrófilos.",
        "A existência de mais de 100 sorotipos capsulares permite reinfecções ao longo da vida e dificulta o desenvolvimento de imunidade universal.",
        "A IgA1 protease degrada a imunoglobulina A secretora das mucosas respiratórias, favorecendo colonização persistente da nasofaringe.",
        "A pneumolisina lesiona células epiteliais, neutrófilos e células ciliadas, prejudicando a depuração mucociliar e facilitando invasão tecidual.",
        "A autolisina promove lise controlada da própria bactéria, liberando pneumolisina e componentes da parede celular que amplificam a resposta inflamatória e contribuem para lesão do sistema nervoso central.",
        "Proteínas ligadoras de colina interferem na ativação do complemento e aumentam a aderência ao epitélio respiratório.",
        "A formação de biofilme favorece colonização persistente da nasofaringe e dificulta a eliminação pelo sistema imune.",
        "Pacientes asplênicos apresentam dificuldade importante para eliminar bactérias encapsuladas, favorecendo doença pneumocócica invasiva."
      ],
      "Vigilância, prevenção e controle": [
        "A vacinação representa a principal medida para prevenção da doença pneumocócica invasiva.",
        "As vacinas conjugadas (PCV10, PCV13, PCV15 e PCV20) induzem resposta dependente de linfócitos T e memória imunológica duradoura.",
        "A vacina polissacarídica PPSV23 amplia a cobertura contra sorotipos adicionais em grupos de risco.",
        "Crianças, idosos, pacientes asplênicos, imunossuprimidos e portadores de doenças crônicas devem manter esquema vacinal atualizado.",
        "Otites, sinusites e pneumonias devem ser tratadas adequadamente para reduzir risco de disseminação hematogênica.",
        "Pacientes com fístula liquórica ou implante coclear apresentam maior risco para meningite pneumocócica e devem ser vacinados.",
        "A doença pneumocócica invasiva é de notificação em diversos sistemas de vigilância epidemiológica conforme protocolos locais.",
        "Higiene das mãos, etiqueta respiratória e redução da transmissão de infecções respiratórias auxiliam na prevenção."
      ],
      "Tratamento": [
        "A antibioticoterapia deve ser iniciada imediatamente diante da suspeita de meningite bacteriana.",
        "Vancomicina associada à ceftriaxona ou cefotaxima constitui o esquema empírico inicial devido ao aumento da resistência à penicilina.",
        "Após resultado do antibiograma, o tratamento pode ser direcionado conforme a sensibilidade da cepa.",
        "Penicilina G cristalina pode ser utilizada apenas em cepas comprovadamente sensíveis.",
        "Dexametasona administrada antes ou juntamente com a primeira dose de antibiótico reduz a resposta inflamatória meníngea e diminui principalmente o risco de sequelas neurológicas e perda auditiva.",
        "Pacientes graves necessitam de suporte intensivo, controle da hipertensão intracraniana, tratamento das convulsões e monitorização neurológica.",
        "Complicações como hidrocefalia, abscessos e ventriculite podem exigir abordagem neurocirúrgica."
      ],
      "Resistência medicamentosa": [
        "O principal mecanismo de resistência aos β-lactâmicos ocorre por alterações das proteínas ligadoras de penicilina (PBPs), reduzindo a afinidade pela penicilina e outras cefalosporinas.",
        "Diferentemente de muitas bactérias Gram-negativas, o pneumococo raramente utiliza β-lactamases como mecanismo de resistência.",
        "Também podem ocorrer cepas resistentes aos macrolídeos por metilação ribossomal (ermB) ou bombas de efluxo (mefA).",
        "Resistência à tetraciclina e ao sulfametoxazol-trimetoprim também pode ser observada em algumas regiões.",
        "A realização do antibiograma é fundamental para adequação da antibioticoterapia definitiva."
      ]
    },
    "diferenciais": [
      [
        "Neisseria meningitidis",
        "Diplococo Gram-negativo associado a petéquias, meningococcemia, púrpura fulminante e síndrome de Waterhouse-Friderichsen."
      ],
      [
        "Haemophilus influenzae tipo b",
        "Cocobacilo Gram-negativo encapsulado que necessita dos fatores X e V para crescimento em ágar chocolate."
      ],
      [
        "Listeria monocytogenes",
        "Bacilo Gram-positivo intracelular facultativo que acomete principalmente neonatos, idosos, gestantes e imunossuprimidos."
      ],
      [
        "Enterovírus",
        "Principal causa de meningite viral, com líquor linfocitário, glicose normal e evolução geralmente autolimitada."
      ],
      [
        "Cryptococcus neoformans",
        "Meningite subaguda em imunossuprimidos com hipertensão intracraniana e pesquisa positiva para antígeno criptocócico."
      ],
      [
        "Mycobacterium tuberculosis",
        "Meningite de evolução subaguda, proteínas muito elevadas, hipoglicorraquia e acometimento da base do encéfalo."
      ],
      [
        "Streptococcus do grupo Viridans",
        "Também é α-hemolítico, porém é resistente à optoquina, insolúvel em bile e raramente causa meningite primária."
      ]
    ],
    "tags": [
      "#StreptococcusPneumoniae",
      "#Pneumococo",
      "#Meningite",
      "#MeningiteBacteriana",
      "#DiplococoGramPositivo",
      "#AlfaHemolitico",
      "#Capsula",
      "#Pneumolisina",
      "#IgAProtease",
      "#Optoquina",
      "#SolubilidadeEmBile",
      "#Hipoglicorraquia",
      "#LiquorPurulento",
      "#Vancomicina",
      "#Ceftriaxona",
      "#Cefotaxima",
      "#Dexametasona",
      "#PCV13",
      "#PCV20",
      "#PPSV23"
    ]
  },
  "streptococcus_agalactiae_meningite": {
    "nome": "Streptococcus agalactiae",
    "grupo": "Meningites",
    "agenteCurto": "EGB",
    "agente": "Streptococcus agalactiae (Estreptococo do Grupo B), coco Gram-positivo β-hemolítico encapsulado, principal causa de sepse e meningite neonatal. Também pode causar infecções invasivas em gestantes, idosos e imunossuprimidos.",
    "transmissao": "Principalmente transmissão vertical durante o parto por colonização materna do trato genital. Menos frequentemente ocorre transmissão ascendente durante a gestação, infecção nosocomial ou doença em adultos por colonização própria.",
    "orgaos": "Trato genital materno, pulmões, corrente sanguínea, meninges, sistema nervoso central, ossos, articulações e trato urinário.",
    "diagnostico": "Punção lombar, coloração de Gram, cultura, PCR, hemoculturas e rastreamento materno por cultura vaginal e retal entre 35-37 semanas de gestação.",
    "laboratorio": "Líquor purulento com neutrófilos, proteínas elevadas, glicose reduzida, cocos Gram-positivos em cadeias, hemoculturas frequentemente positivas e PCR positiva.",
    "complicacoes": "Sepse neonatal, meningite, pneumonia neonatal, hidrocefalia, perda auditiva, déficits neurológicos permanentes, convulsões e óbito.",
    "sintomas": [
      {
        "nome": "Streptococcus agalactiae",
        "peso": 5
      },
      {
        "nome": "estreptococo grupo B",
        "peso": 5
      },
      {
        "nome": "EGB",
        "peso": 5
      },
      {
        "nome": "transmissao vertical",
        "peso": 5
      },
      {
        "nome": "meningite neonatal",
        "peso": 5
      },
      {
        "nome": "sepse neonatal",
        "peso": 5
      },
      {
        "nome": "gestante colonizada",
        "peso": 5
      },
      {
        "nome": "abaulamento da fontanela",
        "peso": 4
      },
      {
        "nome": "letargia neonatal",
        "peso": 4
      },
      {
        "nome": "recusa alimentar",
        "peso": 4
      },
      {
        "nome": "convulsoes",
        "peso": 3
      },
      {
        "nome": "febre",
        "peso": 3
      },
      {
        "nome": "hipotermia",
        "peso": 3
      },
      {
        "nome": "irritabilidade",
        "peso": 3
      },
      {
        "nome": "desconforto respiratorio",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Streptococcus agalactiae é um coco Gram-positivo β-hemolítico encapsulado pertencente ao grupo B de Lancefield. É a principal causa de sepse neonatal precoce e meningite bacteriana neonatal, podendo também causar infecções invasivas em gestantes, idosos e indivíduos imunossuprimidos.",
      "Agente etiológico": "Streptococcus agalactiae, bactéria pertencente ao grupo B de Lancefield, β-hemolítica, catalase negativa e encapsulada. A cápsula rica em ácido siálico constitui seu principal fator de virulência.",
      "Nomenclatura": [
        "Também denominado Estreptococo do Grupo B (EGB ou GBS - Group B Streptococcus).",
        "Agalactiae refere-se originalmente à mastite bovina associada à redução da produção de leite.",
        "Pertence ao grupo B da classificação de Lancefield."
      ],
      "Características microbiológicas": [
        "Cocos Gram-positivos.",
        "Dispostos em cadeias.",
        "β-hemolíticos.",
        "Catalase negativos.",
        "Encapsulados.",
        "Anaeróbios facultativos.",
        "Grupo B de Lancefield.",
        "Teste CAMP positivo.",
        "Hidrólise do hipurato positiva.",
        "Colonizam trato gastrointestinal e trato genital feminino."
      ],
      "Estruturas importantes": [
        "Cápsula rica em ácido siálico.",
        "Peptidoglicano.",
        "Ácido lipoteicoico.",
        "Pili.",
        "Proteínas de adesão.",
        "β-hemolisina/citolisina.",
        "Fator CAMP."
      ],
      "Fatores de virulência": [
        "A cápsula rica em ácido siálico impede a ativação eficiente do complemento e reduz a fagocitose.",
        "A β-hemolisina/citolisina promove lesão das células epiteliais e facilita invasão tecidual.",
        "Os pili favorecem aderência ao epitélio vaginal, intestinal e às células endoteliais.",
        "Proteínas de adesão facilitam colonização da mucosa e invasão da barreira hematoencefálica.",
        "O fator CAMP potencializa hemólise na presença da β-toxina produzida por Staphylococcus aureus.",
        "A capacidade de sobreviver na corrente sanguínea favorece bacteremia e disseminação para o sistema nervoso central."
      ],
      "Formas de infecção": "A principal forma de infecção ocorre durante o parto vaginal, quando o recém-nascido entra em contato com secreções vaginais colonizadas. Também pode ocorrer transmissão ascendente durante a gestação, ocasionando corioamnionite, parto prematuro e infecção fetal. Em adultos, a doença invasiva geralmente resulta da própria colonização do trato gastrointestinal ou genital.",
      "Epidemiologia e fatores de risco": [
        "Colonização materna pelo EGB.",
        "Parto prematuro.",
        "Ruptura prolongada das membranas (>18 horas).",
        "Febre intraparto.",
        "Bacteriúria por EGB durante a gestação.",
        "Recém-nascido de mãe previamente com filho acometido por doença invasiva.",
        "Idosos.",
        "Diabetes mellitus.",
        "Neoplasias.",
        "Imunossupressão."
      ],
      "Ciclo de vida": [
        "A bactéria coloniza o trato gastrointestinal humano e pode alcançar o trato genital feminino.",
        "Durante a gestação permanece frequentemente assintomática na mãe.",
        "No parto vaginal o recém-nascido entra em contato com secreções colonizadas.",
        "A bactéria coloniza inicialmente pele, mucosas e trato respiratório do neonato.",
        "Em recém-nascidos suscetíveis ocorre invasão da corrente sanguínea.",
        "A bacteremia permite disseminação para pulmões e meninges.",
        "Nas meninges desenvolve-se intensa resposta inflamatória neutrofílica responsável pela meningite neonatal.",
        "A profilaxia antibiótica intraparto interrompe esse ciclo e reduz drasticamente a transmissão vertical."
      ],
      "Patogênese": [
        "Após colonização do recém-nascido, proteínas de adesão promovem fixação ao epitélio respiratório.",
        "A β-hemolisina lesiona as barreiras epiteliais facilitando invasão da circulação.",
        "A cápsula rica em ácido siálico reduz a ativação do complemento e dificulta a fagocitose.",
        "A bacteremia permite atravessar a barreira hematoencefálica.",
        "Macrófagos reconhecem peptidoglicano e ácido lipoteicoico através principalmente de TLR2.",
        "A produção de TNF-α, IL-1β e IL-6 promove intenso recrutamento de neutrófilos.",
        "Forma-se exsudato purulento nas leptomeninges, podendo ocorrer edema cerebral, aumento da pressão intracraniana e sequelas neurológicas."
      ],
      "Órgãos e células afetados": "Streptococcus agalactiae coloniza inicialmente o trato genital materno e o trato gastrointestinal. Após transmissão vertical, pode acometer pulmões, corrente sanguínea, meninges, cérebro, ossos, articulações e trato urinário do recém-nascido. As principais células envolvidas na resposta imune são neutrófilos, macrófagos, células dendríticas, células endoteliais, linfócitos B e componentes do sistema complemento.",
      "Manifestações clínicas": [
        "A doença neonatal precoce manifesta-se nas primeiras 24 a 48 horas de vida, predominando sepse, pneumonia e insuficiência respiratória.",
        "A doença neonatal tardia ocorre entre 7 e 90 dias de vida, sendo a meningite sua principal manifestação.",
        "Os recém-nascidos apresentam febre ou hipotermia, irritabilidade, letargia, recusa alimentar, sucção fraca e choro inconsolável.",
        "Podem ocorrer abaulamento da fontanela, convulsões, apneia, hipotonia e alteração do nível de consciência.",
        "A sepse pode evoluir rapidamente para choque séptico e insuficiência de múltiplos órgãos.",
        "Em adultos, a infecção pode causar bacteremia, infecção urinária, artrite séptica, osteomielite, endocardite e infecções de pele e partes moles.",
        "Gestantes podem apresentar corioamnionite, endometrite puerperal e bacteriúria por Streptococcus agalactiae."
      ],
      "Achados para suspeita diagnóstica": [
        "Recém-nascido com sepse precoce.",
        "Meningite em lactente menor de três meses.",
        "Mãe colonizada por estreptococo do grupo B.",
        "Ruptura prolongada de membranas.",
        "Febre intraparto.",
        "Bacteriúria por EGB durante a gestação.",
        "Teste CAMP positivo.",
        "Hidrólise do hipurato positiva.",
        "Cocos Gram-positivos em cadeias.",
        "Líquor purulento."
      ],
      "Diagnóstico": [
        "A punção lombar é fundamental na suspeita de meningite neonatal.",
        "O líquor apresenta pleocitose neutrofílica, proteínas elevadas e glicose reduzida.",
        "A coloração de Gram demonstra cocos Gram-positivos em cadeias.",
        "A cultura do líquor e das hemoculturas confirma o diagnóstico microbiológico.",
        "PCR pode aumentar a sensibilidade diagnóstica, especialmente após início da antibioticoterapia.",
        "Durante a gestação recomenda-se rastreamento universal entre 35 e 37 semanas por cultura vaginal e retal.",
        "O teste CAMP e a hidrólise do hipurato auxiliam na identificação laboratorial da bactéria.",
        "A bacteriúria por Streptococcus agalactiae durante a gestação indica colonização intensa e necessidade de profilaxia intraparto."
      ],
      "Achados histológicos": [
        "Leptomeninges com intenso infiltrado neutrofílico.",
        "Exsudato purulento abundante no espaço subaracnoide.",
        "Edema cerebral difuso.",
        "Vasculite de pequenos vasos.",
        "Congestão vascular.",
        "Necrose neuronal nas formas graves."
      ],
      "Lâminas clássicas": [
        "Cocos Gram-positivos em cadeias.",
        "Leptomeninges com exsudato purulento.",
        "Neutrófilos abundantes no espaço subaracnoide.",
        "β-hemólise em ágar sangue.",
        "Teste CAMP positivo."
      ],
      "Alterações laboratoriais": [
        "Pleocitose neutrofílica no líquor: representa intensa resposta inflamatória bacteriana.",
        "Proteínas elevadas no líquor: refletem aumento da permeabilidade da barreira hematoencefálica.",
        "Hipoglicorraquia: consequência do consumo de glicose por bactérias e neutrófilos.",
        "Leucocitose ou leucopenia neonatal: podem indicar sepse grave, especialmente nos recém-nascidos.",
        "PCR e procalcitonina elevadas: sugerem infecção bacteriana invasiva.",
        "Hemoculturas positivas: confirmam bacteremia neonatal.",
        "Cultura vaginal e retal positiva na gestante: demonstra colonização materna e indica profilaxia intraparto."
      ],
      "Complicações": [
        "Sepse neonatal.",
        "Choque séptico.",
        "Meningite.",
        "Edema cerebral.",
        "Hidrocefalia.",
        "Convulsões.",
        "Perda auditiva neurossensorial.",
        "Atraso do desenvolvimento neuropsicomotor.",
        "Paralisia cerebral.",
        "Déficits cognitivos permanentes.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos reconhecem peptidoglicano e ácido lipoteicoico principalmente através do TLR2.",
        "A ativação dessas células promove produção de TNF-α, IL-1β, IL-6 e quimiocinas pró-inflamatórias.",
        "Neutrófilos constituem as principais células efetoras contra Streptococcus agalactiae.",
        "A cápsula rica em ácido siálico reduz a deposição de C3b sobre a superfície bacteriana.",
        "Anticorpos maternos IgG transferidos pela placenta oferecem importante proteção ao recém-nascido.",
        "Prematuros apresentam maior susceptibilidade devido à menor transferência transplacentária de anticorpos.",
        "A ativação do complemento é essencial para opsonização e eliminação da bactéria."
      ],
      "Evasão imune": [
        "A cápsula rica em ácido siálico constitui o principal mecanismo de evasão imune, inibindo a deposição de C3b sobre a superfície bacteriana e reduzindo a fagocitose.",
        "O ácido siálico da cápsula mimetiza moléculas do hospedeiro, dificultando o reconhecimento pelo sistema imune inato.",
        "A β-hemolisina/citolisina lesiona células epiteliais, endoteliais e fagócitos, favorecendo invasão tecidual.",
        "Os pili aumentam a aderência ao epitélio e facilitam a travessia de barreiras biológicas, incluindo a barreira hematoencefálica.",
        "Proteínas de superfície ligam-se à fibronectina e outros componentes da matriz extracelular, favorecendo disseminação.",
        "A capacidade de sobreviver na circulação permite bacteremia prolongada e disseminação para o sistema nervoso central.",
        "A colonização assintomática do trato genital feminino favorece transmissão vertical sem manifestação clínica materna.",
        "Prematuros apresentam menor quantidade de anticorpos maternos transferidos pela placenta, favorecendo infecção invasiva."
      ],
      "Vigilância, prevenção e controle": [
        "O rastreamento universal de gestantes entre 35 e 37 semanas por cultura vaginal e retal constitui a principal estratégia preventiva.",
        "Gestantes colonizadas devem receber profilaxia antibiótica intraparto para reduzir a transmissão vertical.",
        "Penicilina G intravenosa é o esquema de escolha para profilaxia intraparto, podendo ser utilizada ampicilina como alternativa.",
        "Gestantes com bacteriúria por Streptococcus agalactiae durante qualquer período da gestação devem receber profilaxia intraparto independentemente do resultado da cultura tardia.",
        "História prévia de recém-nascido com doença invasiva por EGB também indica profilaxia obrigatória nas gestações seguintes.",
        "A adequada assistência obstétrica reduz significativamente a incidência da doença neonatal precoce.",
        "Atualmente não existe vacina licenciada para uso rotineiro, embora diversas vacinas maternas estejam em desenvolvimento.",
        "A vigilância epidemiológica monitora principalmente doença invasiva neonatal e resistência antimicrobiana."
      ],
      "Tratamento": [
        "Penicilina G permanece como antibiótico de escolha para infecções invasivas por Streptococcus agalactiae.",
        "Ampicilina constitui alternativa equivalente e é amplamente utilizada na meningite e sepse neonatal.",
        "No tratamento empírico da sepse neonatal precoce recomenda-se associação de ampicilina com gentamicina até identificação do agente etiológico.",
        "Após confirmação de meningite por EGB, mantém-se geralmente ampicilina em altas doses por período prolongado.",
        "Pacientes alérgicos à penicilina podem receber cefalosporinas quando apropriado ou vancomicina em situações específicas, conforme o perfil de sensibilidade.",
        "Recém-nascidos graves necessitam de suporte intensivo, controle hemodinâmico, ventilação mecânica quando indicada e tratamento das complicações neurológicas.",
        "Convulsões, hipertensão intracraniana e hidrocefalia devem ser tratadas conforme protocolos específicos."
      ],
      "Resistência medicamentosa": [
        "A maioria das cepas permanece altamente sensível à penicilina e à ampicilina.",
        "Resistência clínica relevante aos β-lactâmicos permanece rara.",
        "Resistência aos macrolídeos e à clindamicina vem aumentando em diversas regiões, principalmente por genes erm e mef.",
        "O antibiograma é recomendado quando há necessidade de utilizar alternativas à penicilina, especialmente em gestantes alérgicas.",
        "A vigilância da resistência é importante para orientar esquemas profiláticos e terapêuticos."
      ]
    },
    "diferenciais": [
      [
        "Escherichia coli (K1)",
        "Outra importante causa de meningite neonatal, porém é um bacilo Gram-negativo e frequentemente associa-se à sepse neonatal precoce."
      ],
      [
        "Listeria monocytogenes",
        "Bacilo Gram-positivo intracelular facultativo que também acomete neonatos, gestantes e idosos, apresentando motilidade característica."
      ],
      [
        "Streptococcus pneumoniae",
        "Principal causa de meningite em adultos; diplococo Gram-positivo α-hemolítico sensível à optoquina."
      ],
      [
        "Neisseria meningitidis",
        "Diplococo Gram-negativo encapsulado associado a petéquias, meningococcemia e surtos epidêmicos."
      ],
      [
        "Haemophilus influenzae tipo b",
        "Cocobacilo Gram-negativo encapsulado, atualmente menos frequente devido à vacinação infantil."
      ],
      [
        "Enterovírus",
        "Principal causa de meningite viral neonatal, apresentando líquor linfocitário e evolução geralmente mais benigna."
      ],
      [
        "Herpes simplex vírus",
        "Pode causar meningoencefalite neonatal grave, frequentemente associado a lesões cutâneas e PCR viral positiva."
      ]
    ],
    "tags": [
      "#StreptococcusAgalactiae",
      "#GrupoB",
      "#EGB",
      "#GBS",
      "#MeningiteNeonatal",
      "#SepseNeonatal",
      "#TransmissaoVertical",
      "#Gestante",
      "#ProfilaxiaIntraparto",
      "#Penicilina",
      "#Ampicilina",
      "#Gentamicina",
      "#Capsula",
      "#AcidoSialico",
      "#CAMP",
      "#Hipurato",
      "#BetaHemolitico",
      "#RecemNascido",
      "#Fontanela",
      "#TLR2"
    ]
  },
  "listeria_monocytogenes": {
    "nome": "Listeria monocytogenes",
    "grupo": "Meningites",
    "agenteCurto": "Listeria",
    "agente": "Listeria monocytogenes, bacilo Gram-positivo intracelular facultativo, principal causa de meningite em gestantes, recém-nascidos, idosos e imunossuprimidos. Possui capacidade única de sobreviver e multiplicar-se no interior dos fagócitos e disseminar-se diretamente entre células.",
    "transmissao": "Ingestão de alimentos contaminados, principalmente leite não pasteurizado, queijos moles, carnes processadas, embutidos, pescados defumados e vegetais contaminados. Também ocorre transmissão transplacentária e durante o parto.",
    "orgaos": "Trato gastrointestinal, fígado, baço, corrente sanguínea, placenta, sistema nervoso central, meninges e tronco encefálico.",
    "diagnostico": "Punção lombar, hemoculturas, cultura do líquor, PCR, coloração de Gram e exames de imagem quando há encefalite ou romboencefalite.",
    "laboratorio": "Líquor com predomínio de neutrófilos ou perfil misto, proteínas elevadas, glicose reduzida, bacilos Gram-positivos e hemoculturas frequentemente positivas.",
    "complicacoes": "Sepse, meningite, romboencefalite, abscesso cerebral, hidrocefalia, aborto, natimorto, sepse neonatal, déficits neurológicos permanentes e óbito.",
    "sintomas": [
      {
        "nome": "Listeria monocytogenes",
        "peso": 5
      },
      {
        "nome": "bacilo Gram-positivo",
        "peso": 5
      },
      {
        "nome": "intracelular facultativo",
        "peso": 5
      },
      {
        "nome": "romboencefalite",
        "peso": 5
      },
      {
        "nome": "gestante",
        "peso": 5
      },
      {
        "nome": "idoso",
        "peso": 5
      },
      {
        "nome": "imunossuprimido",
        "peso": 5
      },
      {
        "nome": "consumo de queijo nao pasteurizado",
        "peso": 4
      },
      {
        "nome": "febre",
        "peso": 4
      },
      {
        "nome": "rigidez de nuca",
        "peso": 4
      },
      {
        "nome": "cefaleia",
        "peso": 4
      },
      {
        "nome": "alteracao da consciencia",
        "peso": 3
      },
      {
        "nome": "paresia de nervos cranianos",
        "peso": 3
      },
      {
        "nome": "ataxia",
        "peso": 3
      },
      {
        "nome": "convulsoes",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Listeria monocytogenes é um bacilo Gram-positivo intracelular facultativo transmitido principalmente por alimentos contaminados. Constitui importante causa de meningite em recém-nascidos, gestantes, idosos e pacientes imunossuprimidos. Diferentemente da maioria das bactérias causadoras de meningite, apresenta capacidade de sobreviver dentro de macrófagos e disseminar-se diretamente entre células.",
      "Agente etiológico": "Listeria monocytogenes pertence à família Listeriaceae. É um bacilo Gram-positivo móvel, intracelular facultativo, catalase positivo e β-hemolítico discreto.",
      "Nomenclatura": [
        "Listeria homenageia Joseph Lister.",
        "Monocytogenes refere-se ao aumento de monócitos observado nos primeiros estudos experimentais.",
        "É o principal representante patogênico do gênero Listeria em humanos."
      ],
      "Características microbiológicas": [
        "Bacilo Gram-positivo.",
        "Intracelular facultativo.",
        "Catalase positivo.",
        "β-hemólise discreta.",
        "Anaeróbio facultativo.",
        "Móvel por flagelos em temperaturas inferiores a 30°C.",
        "Apresenta motilidade em 'guarda-chuva' em meio semissólido.",
        "Cresce em temperaturas de refrigeração (4°C).",
        "Não forma esporos.",
        "Resiste a elevadas concentrações de sal."
      ],
      "Estruturas importantes": [
        "Internalinas (InlA e InlB).",
        "Listeriolisina O (LLO).",
        "Fosfolipases PlcA e PlcB.",
        "Proteína ActA.",
        "Flagelos.",
        "Peptidoglicano."
      ],
      "Fatores de virulência": [
        "As internalinas promovem invasão de células epiteliais e fagócitos.",
        "A listeriolisina O rompe o fagossomo, permitindo escape para o citoplasma antes da fusão com o lisossomo.",
        "As fosfolipases auxiliam na ruptura das membranas celulares durante a disseminação.",
        "A proteína ActA induz polimerização de actina do hospedeiro, formando 'caudas de actina' que impulsionam a bactéria diretamente para células vizinhas.",
        "A disseminação célula a célula evita exposição aos anticorpos e ao complemento.",
        "A sobrevivência intracelular permite persistência durante a bacteremia e invasão do sistema nervoso central."
      ],
      "Formas de infecção": "A infecção ocorre principalmente pela ingestão de alimentos contaminados. Após atravessar o epitélio intestinal, a bactéria dissemina-se pela corrente sanguínea para fígado e baço. Em indivíduos suscetíveis ocorre bacteremia persistente, permitindo invasão das meninges, do tronco encefálico ou da placenta durante a gestação.",
      "Epidemiologia e fatores de risco": [
        "Gestantes.",
        "Recém-nascidos.",
        "Idosos.",
        "Imunossupressão.",
        "Transplantes.",
        "Neoplasias hematológicas.",
        "Uso prolongado de corticoides.",
        "Infecção pelo HIV.",
        "Consumo de leite não pasteurizado.",
        "Queijos moles.",
        "Carnes processadas.",
        "Alimentos refrigerados contaminados."
      ],
      "Ciclo de vida": [
        "A bactéria é ingerida juntamente com alimentos contaminados.",
        "Sobrevive ao ambiente ácido do estômago e alcança o intestino delgado.",
        "As internalinas promovem invasão das células epiteliais intestinais.",
        "Após fagocitose por macrófagos, a listeriolisina O rompe o fagossomo antes da fusão com o lisossomo.",
        "No citoplasma ocorre intensa multiplicação bacteriana.",
        "A proteína ActA promove polimerização de actina, permitindo movimentação intracelular e disseminação direta para células vizinhas sem exposição ao meio extracelular.",
        "Durante a bacteremia pode atingir placenta, meninges e tronco encefálico.",
        "A resposta imune celular controla a infecção na maioria dos indivíduos imunocompetentes."
      ],
      "Patogênese": [
        "Após invasão intestinal ocorre disseminação para fígado e baço.",
        "A sobrevivência intracelular impede destruição pelos fagócitos.",
        "A disseminação célula a célula evita ação de anticorpos e complemento.",
        "A bacteremia permite atravessar a barreira hematoencefálica e infectar meninges ou tronco encefálico.",
        "Macrófagos ativados produzem TNF-α, IL-1β e IL-12, estimulando intensa resposta Th1.",
        "Linfócitos T CD8+ tornam-se fundamentais para eliminação das células infectadas.",
        "A resposta inflamatória leva à formação de exsudato meníngeo, edema cerebral e, ocasionalmente, abscessos."
      ],
      "Órgãos e células afetados": "Listeria monocytogenes acomete inicialmente o epitélio intestinal, disseminando-se posteriormente para fígado, baço, corrente sanguínea, placenta, meninges, tronco encefálico e cérebro. As principais células envolvidas incluem enterócitos, hepatócitos, macrófagos, células dendríticas, neutrófilos, linfócitos T CD4+, linfócitos T CD8+, células NK e neurônios.",
      "Manifestações clínicas": [
        "A infecção inicia-se frequentemente como gastroenterite febril autolimitada após ingestão de alimentos contaminados.",
        "Em idosos, gestantes e imunossuprimidos pode evoluir para bacteremia e meningite.",
        "A meningite apresenta febre, cefaleia intensa, rigidez de nuca, náuseas, vômitos e alteração do nível de consciência.",
        "A romboencefalite caracteriza-se por acometimento do tronco encefálico com paresia de nervos cranianos, diplopia, disfagia, ataxia e sinais cerebelares.",
        "Convulsões podem ocorrer nas formas encefalíticas.",
        "Gestantes geralmente apresentam quadro semelhante à síndrome gripal, porém a infecção fetal pode resultar em aborto, parto prematuro, natimorto ou sepse neonatal.",
        "Recém-nascidos podem apresentar sepse precoce, pneumonia, meningite e insuficiência respiratória.",
        "Abscessos cerebrais podem ocorrer principalmente em pacientes imunossuprimidos."
      ],
      "Achados para suspeita diagnóstica": [
        "Meningite em gestantes.",
        "Meningite em idosos.",
        "Meningite em imunossuprimidos.",
        "Consumo recente de leite não pasteurizado ou queijos moles.",
        "Bacilos Gram-positivos no líquor.",
        "Romboencefalite.",
        "Paresia de nervos cranianos.",
        "Ataxia.",
        "Hemoculturas positivas.",
        "Ausência de resposta adequada às cefalosporinas."
      ],
      "Diagnóstico": [
        "A punção lombar constitui o principal exame na suspeita de meningite.",
        "O líquor geralmente apresenta pleocitose predominantemente neutrofílica, proteínas elevadas e glicose reduzida, podendo ocasionalmente apresentar predomínio linfocitário.",
        "A coloração de Gram pode demonstrar bacilos Gram-positivos curtos.",
        "A cultura do líquor e das hemoculturas confirma o diagnóstico microbiológico.",
        "A PCR aumenta a sensibilidade diagnóstica, principalmente após início da antibioticoterapia.",
        "A ressonância magnética é particularmente útil nos casos de romboencefalite e abscessos cerebrais.",
        "O isolamento da bactéria em sangue ou líquor confirma definitivamente o diagnóstico.",
        "A investigação epidemiológica deve incluir consumo recente de alimentos de risco."
      ],
      "Achados histológicos": [
        "Leptomeninges com infiltrado neutrofílico.",
        "Microabscessos cerebrais.",
        "Necrose focal do tronco encefálico na romboencefalite.",
        "Infiltrado mononuclear em fígado e baço.",
        "Microabscessos hepáticos.",
        "Placentite com infiltrado inflamatório em gestantes."
      ],
      "Lâminas clássicas": [
        "Bacilos Gram-positivos curtos.",
        "Microabscessos cerebrais.",
        "Leptomeninges com exsudato purulento.",
        "Necrose do tronco encefálico.",
        "Microabscessos hepáticos."
      ],
      "Alterações laboratoriais": [
        "Pleocitose no líquor, geralmente neutrofílica: indica resposta inflamatória bacteriana, podendo tornar-se linfocitária em fases mais tardias.",
        "Proteínas elevadas no líquor: refletem aumento da permeabilidade da barreira hematoencefálica.",
        "Hipoglicorraquia: decorre do consumo de glicose por bactérias e células inflamatórias.",
        "Hemoculturas frequentemente positivas: demonstram bacteremia, muito comum na listeriose invasiva.",
        "Bacilos Gram-positivos no Gram: sugerem fortemente Listeria em pacientes de risco.",
        "PCR positiva para Listeria: confirma rapidamente o diagnóstico.",
        "Leucocitose com neutrofilia: representa intensa resposta inflamatória sistêmica.",
        "Elevação de PCR e procalcitonina: compatível com infecção bacteriana invasiva."
      ],
      "Complicações": [
        "Sepse.",
        "Choque séptico.",
        "Meningite.",
        "Romboencefalite.",
        "Abscesso cerebral.",
        "Hidrocefalia.",
        "Convulsões.",
        "Déficits neurológicos permanentes.",
        "Aborto espontâneo.",
        "Natimorto.",
        "Parto prematuro.",
        "Sepse neonatal.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos reconhecem Listeria principalmente através de TLR2 e receptores citoplasmáticos como STING e NOD.",
        "A produção de IL-12 estimula resposta Th1 intensa.",
        "IFN-γ produzido por células NK e linfócitos T ativa macrófagos, aumentando sua capacidade bactericida.",
        "Como a bactéria permanece predominantemente intracelular, a imunidade celular é muito mais importante que os anticorpos.",
        "Linfócitos T CD8+ eliminam células infectadas contendo bactérias intracitoplasmáticas.",
        "Neutrófilos participam principalmente do controle inicial da bacteremia.",
        "Pacientes com deficiência da imunidade celular apresentam elevado risco de doença invasiva."
      ],
      "Evasão imune": [
        "A listeriolisina O rompe o fagossomo logo após a fagocitose, permitindo que a bactéria escape para o citoplasma antes da fusão com o lisossomo.",
        "A permanência intracitoplasmática impede grande parte da ação dos anticorpos e do sistema complemento.",
        "A proteína ActA induz a polimerização da actina do hospedeiro, formando 'caudas de actina' que impulsionam a bactéria diretamente para células vizinhas, evitando exposição ao meio extracelular.",
        "A disseminação célula a célula reduz significativamente a necessidade de passagem pela circulação, dificultando a neutralização pela resposta humoral.",
        "A capacidade de sobreviver e multiplicar-se no interior de macrófagos favorece bacteremia prolongada e disseminação para o sistema nervoso central e placenta.",
        "A modulação da resposta inflamatória inicial permite persistência intracelular antes da ativação completa da imunidade celular.",
        "Gestantes apresentam redução fisiológica da imunidade celular durante a gravidez, aumentando a suscetibilidade à infecção invasiva.",
        "Pacientes imunossuprimidos apresentam menor atividade de linfócitos T, favorecendo persistência bacteriana e disseminação sistêmica."
      ],
      "Vigilância, prevenção e controle": [
        "A principal medida preventiva consiste na segurança alimentar e no consumo de alimentos adequadamente preparados.",
        "Gestantes, idosos e imunossuprimidos devem evitar leite cru, queijos produzidos com leite não pasteurizado, carnes processadas refrigeradas, pescados defumados e alimentos de maior risco para Listeria.",
        "Os alimentos devem ser mantidos sob adequada refrigeração, embora a bactéria seja capaz de crescer em temperaturas próximas de 4°C.",
        "O aquecimento adequado dos alimentos elimina a bactéria antes do consumo.",
        "A indústria alimentícia realiza monitoramento microbiológico contínuo para evitar surtos relacionados a alimentos contaminados.",
        "Surtos alimentares devem ser imediatamente investigados pelas autoridades sanitárias para identificação da fonte de contaminação.",
        "Gestantes com quadro febril compatível e história epidemiológica sugestiva devem ser prontamente investigadas para reduzir risco fetal.",
        "Não existe vacina disponível para prevenção da listeriose."
      ],
      "Tratamento": [
        "Ampicilina em altas doses constitui o tratamento de escolha para meningite e sepse por Listeria monocytogenes.",
        "A associação de ampicilina com gentamicina produz efeito sinérgico e é frequentemente utilizada nas formas graves.",
        "Pacientes com alergia grave aos β-lactâmicos podem ser tratados com sulfametoxazol-trimetoprim.",
        "A duração do tratamento costuma ser maior do que em outras meningites bacterianas devido ao comportamento intracelular da bactéria.",
        "Cefalosporinas não apresentam atividade clínica adequada contra Listeria e não devem ser utilizadas como monoterapia.",
        "Pacientes com meningite ou romboencefalite frequentemente necessitam de suporte intensivo, controle da hipertensão intracraniana e tratamento das complicações neurológicas.",
        "Gestantes devem receber tratamento precoce para reduzir o risco de transmissão fetal e complicações obstétricas."
      ],
      "Resistência medicamentosa": [
        "A Listeria apresenta resistência intrínseca às cefalosporinas devido à baixa afinidade das proteínas ligadoras de penicilina (PBPs) por essa classe de antibióticos.",
        "Essa resistência explica por que toda meningite em idosos, gestantes e imunossuprimidos deve receber ampicilina no esquema empírico.",
        "A resistência adquirida à ampicilina permanece rara.",
        "Cepas resistentes ao sulfametoxazol-trimetoprim são incomuns, mantendo essa droga como alternativa em pacientes alérgicos aos β-lactâmicos.",
        "O uso racional dos antimicrobianos e a vigilância microbiológica contribuem para manutenção da elevada sensibilidade da bactéria."
      ]
    },
    "diferenciais": [
      [
        "Streptococcus agalactiae",
        "Principal causa de meningite neonatal por transmissão vertical, porém é um coco Gram-positivo β-hemolítico e extracelular."
      ],
      [
        "Escherichia coli K1",
        "Importante causa de meningite neonatal; trata-se de um bacilo Gram-negativo encapsulado."
      ],
      [
        "Streptococcus pneumoniae",
        "Principal causa de meningite em adultos; diplococo Gram-positivo α-hemolítico encapsulado."
      ],
      [
        "Neisseria meningitidis",
        "Diplococo Gram-negativo associado a petéquias, meningococcemia e surtos epidêmicos."
      ],
      [
        "Haemophilus influenzae tipo b",
        "Cocobacilo Gram-negativo encapsulado que necessita dos fatores X e V para crescimento."
      ],
      [
        "Cryptococcus neoformans",
        "Meningite subaguda em imunossuprimidos, causada por fungo encapsulado com antígeno criptocócico positivo."
      ],
      [
        "Tuberculose meníngea",
        "Evolução subaguda, predomínio linfocitário no líquor e granulomas na base do encéfalo."
      ]
    ],
    "tags": [
      "#ListeriaMonocytogenes",
      "#Listeria",
      "#Meningite",
      "#MeningiteBacteriana",
      "#Romboencefalite",
      "#BaciloGramPositivo",
      "#Intracelular",
      "#ListeriolisinaO",
      "#ActA",
      "#Internalinas",
      "#Gestante",
      "#RecemNascido",
      "#Idoso",
      "#Imunossuprimido",
      "#Ampicilina",
      "#Gentamicina",
      "#SMXTMP",
      "#CefalosporinaNao",
      "#QueijoNaoPasteurizado",
      "#SegurancaAlimentar"
    ]
  },
  "escherichia_coli_meningite": {
    "nome": "Escherichia coli",
    "grupo": "Meningites",
    "agenteCurto": "E. coli K1",
    "agente": "Escherichia coli K1, bacilo Gram-negativo encapsulado, principal causa de meningite neonatal por bacilos Gram-negativos. A cepa K1 apresenta cápsula rica em ácido siálico, responsável por sua elevada capacidade invasiva e neurotropismo.",
    "transmissao": "Principalmente transmissão vertical durante o parto por colonização materna do trato gastrointestinal e genital. Também pode ocorrer infecção hospitalar, bacteremia secundária ou disseminação hematogênica em imunossuprimidos.",
    "orgaos": "Trato gastrointestinal, corrente sanguínea, meninges, cérebro, trato urinário, pulmões e outros órgãos nas formas sépticas.",
    "diagnostico": "Punção lombar, hemoculturas, cultura do líquor, PCR, coloração de Gram e identificação microbiológica da cepa.",
    "laboratorio": "Líquor purulento com neutrófilos, proteínas elevadas, glicose reduzida, bacilos Gram-negativos e hemoculturas frequentemente positivas.",
    "complicacoes": "Sepse neonatal, meningite, ventriculite, hidrocefalia, abscesso cerebral, convulsões, déficits neurológicos permanentes e óbito.",
    "sintomas": [
      {
        "nome": "Escherichia coli K1",
        "peso": 5
      },
      {
        "nome": "capsula K1",
        "peso": 5
      },
      {
        "nome": "meningite neonatal",
        "peso": 5
      },
      {
        "nome": "bacilo Gram-negativo",
        "peso": 5
      },
      {
        "nome": "sepse neonatal",
        "peso": 5
      },
      {
        "nome": "transmissao vertical",
        "peso": 5
      },
      {
        "nome": "liquor purulento",
        "peso": 4
      },
      {
        "nome": "abaulamento da fontanela",
        "peso": 4
      },
      {
        "nome": "letargia",
        "peso": 4
      },
      {
        "nome": "recusa alimentar",
        "peso": 4
      },
      {
        "nome": "convulsoes",
        "peso": 3
      },
      {
        "nome": "febre",
        "peso": 3
      },
      {
        "nome": "hipotermia",
        "peso": 3
      },
      {
        "nome": "irritabilidade",
        "peso": 3
      },
      {
        "nome": "desconforto respiratorio",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Escherichia coli K1 é um bacilo Gram-negativo encapsulado pertencente à família Enterobacteriaceae e constitui uma das principais causas de meningite neonatal, especialmente nas primeiras semanas de vida. A cápsula K1 apresenta estrutura semelhante ao ácido polisiálico humano, favorecendo invasão do sistema nervoso central.",
      "Agente etiológico": "Escherichia coli K1, cepa extraintestinal (ExPEC) encapsulada, pertencente à espécie Escherichia coli. A cápsula K1 representa o principal determinante de neurovirulência.",
      "Nomenclatura": [
        "Escherichia homenageia Theodor Escherich.",
        "A cápsula K1 corresponde ao sorotipo mais frequentemente associado à meningite neonatal.",
        "Pertence ao grupo das ExPEC (Extraintestinal Pathogenic Escherichia coli)."
      ],
      "Características microbiológicas": [
        "Bacilo Gram-negativo.",
        "Anaeróbio facultativo.",
        "Fermentador de lactose.",
        "Oxidase negativo.",
        "Catalase positivo.",
        "Móvel por flagelos na maioria das cepas.",
        "Pertence à família Enterobacteriaceae.",
        "Encapsulado (cepas K1).",
        "Componente normal da microbiota intestinal."
      ],
      "Estruturas importantes": [
        "Cápsula K1.",
        "Lipopolissacarídeo (LPS).",
        "Fímbrias tipo 1.",
        "Fímbrias S.",
        "Outer membrane protein A (OmpA).",
        "Flagelos."
      ],
      "Fatores de virulência": [
        "A cápsula K1 impede a fagocitose e reduz a ativação do complemento.",
        "O lipopolissacarídeo (LPS) desencadeia intensa resposta inflamatória sistêmica.",
        "As fímbrias tipo 1 e S promovem aderência ao epitélio e às células endoteliais cerebrais.",
        "A proteína OmpA facilita adesão e travessia da barreira hematoencefálica.",
        "Sideróforos aumentam a captação de ferro durante a infecção.",
        "A capacidade de sobreviver durante a bacteremia favorece disseminação para as meninges."
      ],
      "Formas de infecção": "A infecção ocorre principalmente durante o parto, quando o recém-nascido entra em contato com cepas maternas colonizando o trato genital ou gastrointestinal. Após colonização inicial, a bactéria invade a corrente sanguínea e, por disseminação hematogênica, atravessa a barreira hematoencefálica produzindo meningite.",
      "Epidemiologia e fatores de risco": [
        "Recém-nascidos.",
        "Prematuridade.",
        "Baixo peso ao nascer.",
        "Ruptura prolongada de membranas.",
        "Sepse neonatal.",
        "Colonização materna.",
        "Internação em UTI neonatal.",
        "Imunossupressão.",
        "Extremos de idade."
      ],
      "Ciclo de vida": [
        "A bactéria coloniza naturalmente o trato gastrointestinal materno.",
        "Durante o parto ocorre transmissão para o recém-nascido.",
        "Inicialmente coloniza pele, trato gastrointestinal e vias respiratórias.",
        "Em recém-nascidos suscetíveis ocorre invasão da corrente sanguínea.",
        "A cápsula K1 permite sobrevivência durante a bacteremia.",
        "Proteínas de superfície promovem adesão ao endotélio cerebral e travessia da barreira hematoencefálica.",
        "Nas meninges ocorre intensa resposta inflamatória neutrofílica com formação de exsudato purulento.",
        "O tratamento precoce interrompe a bacteremia e limita a progressão da infecção."
      ],
      "Patogênese": [
        "Após colonização neonatal ocorre invasão da mucosa intestinal ou respiratória.",
        "A cápsula K1 protege contra fagocitose e ação do complemento.",
        "A bacteremia persistente permite disseminação sistêmica.",
        "A proteína OmpA e outras adesinas facilitam invasão das células endoteliais cerebrais.",
        "Após atravessar a barreira hematoencefálica desenvolve-se intensa inflamação das leptomeninges.",
        "Macrófagos ativados pelo LPS produzem TNF-α, IL-1β e IL-6, promovendo recrutamento maciço de neutrófilos.",
        "O edema cerebral, ventriculite e hidrocefalia constituem importantes mecanismos de morbidade."
      ],
      "Órgãos e células afetados": "Escherichia coli K1 acomete inicialmente o trato gastrointestinal do recém-nascido e, após bacteremia, dissemina-se para meninges, cérebro, ventrículos cerebrais, trato urinário, pulmões e corrente sanguínea. As principais células envolvidas são enterócitos, células endoteliais cerebrais, neutrófilos, macrófagos, células dendríticas, linfócitos B, linfócitos T e componentes do sistema complemento.",
      "Manifestações clínicas": [
        "A meningite ocorre principalmente nas primeiras semanas de vida, frequentemente associada à sepse neonatal.",
        "Os recém-nascidos apresentam febre ou hipotermia, letargia, irritabilidade, recusa alimentar e sucção fraca.",
        "Podem ocorrer abaulamento da fontanela, choro inconsolável, hipotonia e apneia.",
        "Convulsões são relativamente frequentes nas formas graves.",
        "A evolução pode ser rapidamente progressiva para choque séptico e insuficiência de múltiplos órgãos.",
        "Prematuros frequentemente apresentam manifestações inespecíficas, dificultando o diagnóstico precoce.",
        "Em adultos, meningite por E. coli ocorre principalmente após neurocirurgias, traumatismos, bacteremia urinária ou imunossupressão."
      ],
      "Achados para suspeita diagnóstica": [
        "Meningite em recém-nascido.",
        "Sepse neonatal.",
        "Bacilos Gram-negativos no líquor.",
        "Prematuridade.",
        "Baixo peso ao nascer.",
        "Ruptura prolongada das membranas.",
        "Hemocultura positiva para E. coli.",
        "Líquor purulento.",
        "Fontanela abaulada.",
        "Bacteremia neonatal."
      ],
      "Diagnóstico": [
        "A punção lombar é fundamental para confirmação da meningite neonatal.",
        "O líquor apresenta pleocitose neutrofílica, proteínas elevadas e glicose reduzida.",
        "A coloração de Gram evidencia bacilos Gram-negativos.",
        "A cultura do líquor identifica Escherichia coli e permite realização do antibiograma.",
        "Hemoculturas frequentemente são positivas devido à bacteremia associada.",
        "PCR pode aumentar a sensibilidade diagnóstica quando disponível.",
        "Ultrassonografia transfontanelar e ressonância magnética auxiliam na identificação de ventriculite, hidrocefalia e abscessos cerebrais.",
        "A investigação deve incluir pesquisa do foco primário da bacteremia."
      ],
      "Achados histológicos": [
        "Leptomeninges com intenso infiltrado neutrofílico.",
        "Exsudato purulento abundante.",
        "Edema cerebral difuso.",
        "Ventriculite nas formas complicadas.",
        "Vasculite de pequenos vasos.",
        "Necrose focal do tecido cerebral."
      ],
      "Lâminas clássicas": [
        "Bacilos Gram-negativos.",
        "Leptomeninges com exsudato purulento.",
        "Neutrófilos abundantes no espaço subaracnoide.",
        "Ventriculite.",
        "Edema cerebral."
      ],
      "Alterações laboratoriais": [
        "Pleocitose neutrofílica intensa no líquor: representa resposta inflamatória bacteriana aguda.",
        "Proteínas elevadas no líquor: refletem ruptura da barreira hematoencefálica.",
        "Hipoglicorraquia: consequência do consumo de glicose por bactérias e neutrófilos.",
        "Bacilos Gram-negativos ao Gram: sugerem enterobactérias como agente etiológico.",
        "Hemoculturas positivas: demonstram bacteremia, frequentemente presente na meningite neonatal por E. coli.",
        "PCR positiva para Escherichia coli: confirma rapidamente o diagnóstico.",
        "Leucocitose ou leucopenia neonatal: podem indicar sepse grave.",
        "PCR e procalcitonina elevadas: compatíveis com infecção bacteriana invasiva."
      ],
      "Complicações": [
        "Sepse neonatal.",
        "Choque séptico.",
        "Meningite.",
        "Ventriculite.",
        "Hidrocefalia.",
        "Abscesso cerebral.",
        "Edema cerebral.",
        "Convulsões.",
        "Perda auditiva.",
        "Atraso do desenvolvimento neuropsicomotor.",
        "Déficits neurológicos permanentes.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos reconhecem o lipopolissacarídeo (LPS) principalmente através do TLR4.",
        "A ativação dessas células promove intensa produção de TNF-α, IL-1β, IL-6 e outras citocinas pró-inflamatórias.",
        "Neutrófilos representam as principais células efetoras durante a meningite bacteriana.",
        "A cápsula K1 reduz a deposição de complemento e dificulta a opsonização.",
        "Anticorpos maternos transferidos pela placenta auxiliam na proteção neonatal, porém prematuros recebem menor quantidade de IgG.",
        "A imaturidade da resposta imune neonatal favorece bacteremia prolongada e disseminação para o sistema nervoso central.",
        "O complemento exerce papel importante na eliminação das bactérias extracelulares durante a bacteremia."
      ],
      "Evasão imune": [
        "A cápsula K1 rica em ácido siálico constitui o principal mecanismo de evasão imune, mimetizando moléculas presentes nas células humanas e reduzindo o reconhecimento pelo sistema imunológico.",
        "A cápsula diminui significativamente a deposição de C3b sobre a superfície bacteriana, dificultando a opsonização e a fagocitose.",
        "A proteína OmpA favorece adesão às células endoteliais cerebrais e facilita a travessia da barreira hematoencefálica.",
        "As fímbrias promovem aderência às mucosas e ao endotélio vascular, aumentando a capacidade de disseminação.",
        "A produção de sideróforos permite captação eficiente de ferro mesmo durante a resposta inflamatória do hospedeiro.",
        "A elevada resistência ao efeito bactericida do soro favorece bacteremia prolongada.",
        "A rápida multiplicação durante a bacteremia aumenta a probabilidade de invasão do sistema nervoso central.",
        "A imaturidade imunológica dos recém-nascidos favorece persistência bacteriana e progressão para meningite."
      ],
      "Vigilância, prevenção e controle": [
        "A adequada assistência pré-natal reduz fatores de risco para sepse neonatal.",
        "Boas práticas obstétricas e neonatais diminuem a transmissão vertical e infecções hospitalares.",
        "Controle rigoroso das infecções relacionadas à assistência em UTIs neonatais reduz a incidência de meningite por E. coli.",
        "Higienização adequada das mãos representa uma das principais medidas preventivas em ambiente hospitalar.",
        "Identificação e tratamento precoces da sepse neonatal reduzem significativamente a mortalidade.",
        "Gestantes devem receber acompanhamento adequado para identificação de fatores de risco obstétricos.",
        "Não existe vacina licenciada para prevenção da meningite causada por Escherichia coli K1.",
        "A vigilância microbiológica é importante devido ao aumento mundial da resistência entre enterobactérias."
      ],
      "Tratamento": [
        "O tratamento deve ser iniciado imediatamente diante da suspeita de meningite neonatal.",
        "O esquema empírico neonatal geralmente associa ampicilina e um aminoglicosídeo, podendo incluir cefotaxima quando houver forte suspeita de meningite por bacilos Gram-negativos.",
        "Após confirmação de Escherichia coli, a antibioticoterapia deve ser ajustada conforme o antibiograma.",
        "Cefotaxima permanece uma das principais opções para cepas sensíveis em meningite neonatal.",
        "Ceftriaxona deve ser evitada em recém-nascidos pequenos devido ao risco de deslocamento da bilirrubina da albumina.",
        "Cepas produtoras de ESBL podem exigir tratamento com carbapenêmicos, como meropenem.",
        "Pacientes graves necessitam de suporte intensivo, controle da hipertensão intracraniana, tratamento das convulsões e manejo da sepse.",
        "Complicações como hidrocefalia e ventriculite podem exigir intervenção neurocirúrgica."
      ],
      "Resistência medicamentosa": [
        "A produção de β-lactamases de espectro estendido (ESBL) representa atualmente um dos principais mecanismos de resistência da Escherichia coli.",
        "Algumas cepas produzem carbapenemases, reduzindo também a eficácia dos carbapenêmicos.",
        "Alterações de porinas e bombas de efluxo contribuem para resistência a múltiplas classes de antibióticos.",
        "A resistência às quinolonas geralmente decorre de mutações na DNA girase e topoisomerase IV, além de bombas de efluxo.",
        "O antibiograma é indispensável para direcionar a antibioticoterapia definitiva devido à elevada variabilidade dos perfis de resistência."
      ]
    },
    "diferenciais": [
      [
        "Streptococcus agalactiae",
        "Principal causa de meningite neonatal por coco Gram-positivo β-hemolítico transmitido verticalmente."
      ],
      [
        "Listeria monocytogenes",
        "Bacilo Gram-positivo intracelular facultativo que acomete principalmente gestantes, recém-nascidos, idosos e imunossuprimidos."
      ],
      [
        "Klebsiella pneumoniae",
        "Outro bacilo Gram-negativo que pode causar meningite neonatal e hospitalar, frequentemente associado a cepas multirresistentes."
      ],
      [
        "Neisseria meningitidis",
        "Diplococo Gram-negativo encapsulado associado a petéquias, meningococcemia e surtos epidêmicos."
      ],
      [
        "Streptococcus pneumoniae",
        "Diplococo Gram-positivo encapsulado, principal causa de meningite bacteriana em adultos."
      ],
      [
        "Haemophilus influenzae tipo b",
        "Cocobacilo Gram-negativo encapsulado, atualmente menos frequente devido à vacinação infantil."
      ],
      [
        "Enterovírus",
        "Principal causa de meningite viral neonatal, geralmente com líquor linfocitário e evolução mais benigna."
      ]
    ],
    "tags": [
      "#EscherichiaColi",
      "#EColiK1",
      "#MeningiteNeonatal",
      "#SepseNeonatal",
      "#BaciloGramNegativo",
      "#CapsulaK1",
      "#OmpA",
      "#LPS",
      "#TLR4",
      "#ESBL",
      "#Carbapenemase",
      "#Cefotaxima",
      "#Meropenem",
      "#Ampicilina",
      "#Gentamicina",
      "#Ventriculite",
      "#Hidrocefalia",
      "#Prematuro",
      "#TransmissaoVertical",
      "#Enterobacteriaceae"
    ]
  },
  "mycobacterias_meningite": {
    "nome": "Mycobactérias (Meningite Tuberculosa)",
    "grupo": "Meningites",
    "agenteCurto": "Mycobacterium tuberculosis",
    "agente": "Mycobacterium tuberculosis, bacilo álcool-ácido resistente (BAAR), intracelular facultativo, causador da meningite tuberculosa, a forma extrapulmonar mais grave da tuberculose.",
    "transmissao": "Inalação de aerossóis contendo Mycobacterium tuberculosis. A meningite não é transmitida diretamente; resulta da disseminação hematogênica de uma infecção pulmonar primária ou de reativação de focos latentes.",
    "orgaos": "Pulmões, linfonodos, corrente sanguínea, meninges basais, cérebro, vasos cerebrais, nervos cranianos e ventrículos.",
    "diagnostico": "Punção lombar, baciloscopia, cultura, TRM-TB (GeneXpert), PCR, neuroimagem e investigação de tuberculose pulmonar associada.",
    "laboratorio": "Líquor com predomínio linfocitário, proteínas muito elevadas, glicose reduzida, cloretos reduzidos em alguns casos, ADA elevada e TRM-TB positivo quando detectável.",
    "complicacoes": "Hidrocefalia, vasculite cerebral, infartos cerebrais, paresias de nervos cranianos, tuberculomas, convulsões, déficits neurológicos permanentes e óbito.",
    "sintomas": [
      {
        "nome": "meningite tuberculosa",
        "peso": 5
      },
      {
        "nome": "TRM-TB positivo",
        "peso": 5
      },
      {
        "nome": "BAAR",
        "peso": 5
      },
      {
        "nome": "liquor linfocitario",
        "peso": 5
      },
      {
        "nome": "hipoglicorraquia",
        "peso": 5
      },
      {
        "nome": "proteinas elevadas no liquor",
        "peso": 5
      },
      {
        "nome": "evolucao subaguda",
        "peso": 5
      },
      {
        "nome": "paresia de nervos cranianos",
        "peso": 4
      },
      {
        "nome": "hidrocefalia",
        "peso": 4
      },
      {
        "nome": "cefaleia progressiva",
        "peso": 4
      },
      {
        "nome": "febre prolongada",
        "peso": 4
      },
      {
        "nome": "rigidez de nuca",
        "peso": 4
      },
      {
        "nome": "alteracao da consciencia",
        "peso": 4
      },
      {
        "nome": "vasculite cerebral",
        "peso": 3
      },
      {
        "nome": "tuberculoma",
        "peso": 3
      }
    ],
    "resumo": {
      "Identificação": "A meningite tuberculosa é a forma extrapulmonar mais grave da tuberculose. Desenvolve-se pela disseminação hematogênica do Mycobacterium tuberculosis para o sistema nervoso central, formando pequenos focos (focos de Rich) que posteriormente se rompem para o espaço subaracnoide. Possui evolução subaguda e elevada mortalidade quando o tratamento é tardio.",
      "Agente etiológico": "Mycobacterium tuberculosis, bacilo álcool-ácido resistente pertencente ao Complexo Mycobacterium tuberculosis. É um bacilo intracelular facultativo, aeróbio estrito e de crescimento lento.",
      "Nomenclatura": [
        "Também denominada meningite tuberculosa ou neurotuberculose.",
        "BAAR significa Bacilo Álcool-Ácido Resistente.",
        "Foco de Rich corresponde ao pequeno granuloma formado no SNC antes da ruptura para as meninges."
      ],
      "Características microbiológicas": [
        "Bacilo Gram-positivo atípico (não cora adequadamente pelo Gram).",
        "Álcool-ácido resistente.",
        "Intracelular facultativo.",
        "Aeróbio estrito.",
        "Crescimento extremamente lento.",
        "Parede celular rica em ácidos micólicos.",
        "Não produz esporos.",
        "Não possui cápsula verdadeira.",
        "Coloração de Ziehl-Neelsen positiva."
      ],
      "Estruturas importantes": [
        "Ácidos micólicos.",
        "LAM (Lipoarabinomanana).",
        "Arabinogalactano.",
        "Cord factor (TDM).",
        "Sistema de secreção ESX-1.",
        "Proteínas ESAT-6 e CFP-10.",
        "PDIM."
      ],
      "Fatores de virulência": [
        "A parede rica em ácidos micólicos aumenta resistência à destruição intracelular.",
        "LAM inibe ativação dos macrófagos e modula a resposta inflamatória.",
        "O sistema ESX-1 rompe o fagossomo e interfere na resposta imune.",
        "ESAT-6 e CFP-10 participam da lesão tecidual e disseminação.",
        "O cord factor induz formação de granulomas e intensa resposta inflamatória.",
        "A sobrevivência prolongada dentro dos macrófagos permite persistência e disseminação hematogênica."
      ],
      "Formas de infecção": "A infecção inicia-se pela inalação de aerossóis contendo Mycobacterium tuberculosis. Após instalação da tuberculose pulmonar primária, bacilos podem disseminar-se pela corrente sanguínea formando pequenos granulomas (focos de Rich) nas meninges ou parênquima cerebral. Meses ou anos depois esses focos podem romper-se para o espaço subaracnoide, desencadeando meningite tuberculosa.",
      "Epidemiologia e fatores de risco": [
        "Infecção pelo HIV.",
        "Extremos de idade.",
        "Imunossupressão.",
        "Desnutrição.",
        "Diabetes mellitus.",
        "Uso de anti-TNF.",
        "Tuberculose pulmonar ativa.",
        "Contato com paciente bacilífero.",
        "Baixa cobertura vacinal com BCG."
      ],
      "Ciclo de vida": [
        "A infecção inicia-se pela inalação dos bacilos presentes em aerossóis.",
        "Os bacilos alcançam os alvéolos e são fagocitados por macrófagos.",
        "Sobrevivem intracelularmente impedindo a fusão do fagossomo com o lisossomo.",
        "A disseminação hematogênica leva bacilos para diversos órgãos, incluindo o sistema nervoso central.",
        "Formam-se pequenos granulomas subependimários ou subpiais (focos de Rich).",
        "Posteriormente esses focos rompem-se para o espaço subaracnoide.",
        "Desenvolve-se intensa inflamação granulomatosa predominando na base do encéfalo.",
        "A resposta inflamatória leva à vasculite, hidrocefalia e acometimento de nervos cranianos."
      ],
      "Patogênese": [
        "Após disseminação hematogênica ocorre implantação dos bacilos nas meninges e parênquima cerebral.",
        "A ruptura dos focos de Rich libera bacilos no líquor.",
        "Macrófagos e células dendríticas reconhecem os bacilos e iniciam resposta inflamatória granulomatosa.",
        "Linfócitos Th1 produzem IFN-γ, ativando macrófagos infectados.",
        "Forma-se abundante exsudato granulomatoso na base do encéfalo.",
        "A inflamação provoca arterite, trombose e infartos cerebrais.",
        "O bloqueio da circulação liquórica leva ao desenvolvimento de hidrocefalia comunicante."
      ],
      "Órgãos e células afetados": "A meningite tuberculosa acomete predominantemente as meninges basais, vasos cerebrais, nervos cranianos, ventrículos e parênquima cerebral. Os bacilos sobrevivem principalmente no interior de macrófagos. As principais células envolvidas na resposta imune são macrófagos, células dendríticas, linfócitos Th1, linfócitos T CD8+, células NK, células gigantes de Langhans e células epitelioides dos granulomas.",
      "Manifestações clínicas": [
        "A evolução é tipicamente subaguda, desenvolvendo-se ao longo de dias ou semanas.",
        "Os sintomas iniciais incluem febre prolongada, cefaleia progressiva, mal-estar, anorexia e perda de peso.",
        "Com a progressão surgem rigidez de nuca, vômitos, sonolência e alteração do nível de consciência.",
        "O acometimento dos nervos cranianos, especialmente III, VI e VII pares, é frequente devido ao exsudato inflamatório na base do encéfalo.",
        "Podem ocorrer convulsões, hemiparesia, déficits focais e alterações cognitivas secundárias à vasculite cerebral.",
        "A hidrocefalia manifesta-se por hipertensão intracraniana, cefaleia intensa, vômitos e rebaixamento progressivo da consciência.",
        "Tuberculomas intracranianos podem coexistir com a meningite, produzindo sintomas focais conforme sua localização.",
        "Sem tratamento, a evolução costuma ser progressiva e frequentemente fatal."
      ],
      "Achados para suspeita diagnóstica": [
        "Evolução subaguda.",
        "História de tuberculose pulmonar ou contato com paciente bacilífero.",
        "Líquor com predomínio linfocitário.",
        "Proteínas muito elevadas no líquor.",
        "Hipoglicorraquia importante.",
        "TRM-TB positivo.",
        "ADA elevada no líquor.",
        "Paralisia de nervos cranianos.",
        "Hidrocefalia.",
        "Exsudato basal na neuroimagem.",
        "Tuberculomas intracranianos.",
        "Infartos em múltiplos territórios vasculares."
      ],
      "Diagnóstico": [
        "A punção lombar constitui exame fundamental para o diagnóstico.",
        "O líquor apresenta pleocitose predominantemente linfocitária, proteínas muito elevadas e glicose reduzida.",
        "A baciloscopia possui baixa sensibilidade devido ao pequeno número de bacilos presentes no líquor.",
        "A cultura permanece como padrão definitivo, embora exija várias semanas para crescimento.",
        "O TRM-TB (GeneXpert) aumenta significativamente a rapidez diagnóstica e também detecta resistência à rifampicina.",
        "A PCR pode auxiliar quando disponível.",
        "A ressonância magnética evidencia exsudato basal, hidrocefalia, tuberculomas e infartos cerebrais com maior sensibilidade que a tomografia.",
        "Radiografia ou tomografia de tórax podem identificar foco pulmonar associado.",
        "O diagnóstico frequentemente baseia-se na combinação de dados clínicos, laboratoriais e radiológicos, mesmo antes da confirmação microbiológica."
      ],
      "Achados histológicos": [
        "Granulomas caseosos.",
        "Necrose caseosa central.",
        "Macrófagos epitelioides.",
        "Células gigantes multinucleadas de Langhans.",
        "Infiltrado linfocitário periférico.",
        "Exsudato inflamatório granulomatoso predominando na base do encéfalo.",
        "Arterite granulomatosa.",
        "Tuberculomas cerebrais."
      ],
      "Lâminas clássicas": [
        "Granuloma com necrose caseosa.",
        "Células gigantes de Langhans.",
        "Macrófagos epitelioides.",
        "BAAR pela coloração de Ziehl-Neelsen.",
        "Exsudato granulomatoso basal.",
        "Tuberculoma cerebral."
      ],
      "Alterações laboratoriais": [
        "Pleocitose linfocitária: representa resposta imune celular característica da tuberculose.",
        "Proteínas muito elevadas no líquor: refletem intensa inflamação granulomatosa e aumento importante da permeabilidade da barreira hematoencefálica.",
        "Hipoglicorraquia: resulta do consumo de glicose por células inflamatórias e do comprometimento do transporte através da barreira hematoencefálica.",
        "ADA elevada no líquor: indica intensa ativação dos linfócitos T durante a resposta imune celular.",
        "TRM-TB positivo: identifica DNA do Mycobacterium tuberculosis e pesquisa resistência à rifampicina.",
        "Cultura positiva: confirma definitivamente o diagnóstico, embora seja lenta.",
        "PCR elevada e VHS elevada: refletem inflamação sistêmica crônica.",
        "Hiponatremia pode ocorrer por SIADH ou síndrome perdedora de sal cerebral associadas à meningite tuberculosa."
      ],
      "Complicações": [
        "Hidrocefalia comunicante.",
        "Vasculite cerebral.",
        "Infartos cerebrais.",
        "Paresias de nervos cranianos.",
        "Tuberculomas.",
        "Abscessos tuberculosos.",
        "Convulsões.",
        "Déficits cognitivos permanentes.",
        "Perda visual.",
        "Hemiparesia.",
        "Coma.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos reconhecem componentes da parede micobacteriana por TLR2, TLR4, receptores de manose e NOD2.",
        "A produção de IL-12 promove diferenciação de linfócitos Th1.",
        "Linfócitos Th1 secretam IFN-γ, principal citocina responsável pela ativação dos macrófagos.",
        "Macrófagos ativados aumentam produção de óxido nítrico e espécies reativas de oxigênio, porém frequentemente não conseguem eliminar completamente os bacilos.",
        "TNF-α é essencial para manutenção dos granulomas e contenção da infecção.",
        "Linfócitos T CD8+ auxiliam na destruição de células infectadas.",
        "A formação do granuloma representa o principal mecanismo de contenção da infecção, mas também contribui para lesão tecidual."
      ],
      "Evasão imune": [
        "A parede celular rica em ácidos micólicos dificulta a destruição intracelular pelos fagócitos e reduz a penetração de diversos antimicrobianos.",
        "A lipoarabinomanana (LAM) modula negativamente a ativação dos macrófagos, reduzindo a produção de citocinas microbicidas.",
        "O Mycobacterium tuberculosis impede a fusão do fagossomo com o lisossomo, sobrevivendo e multiplicando-se no interior dos macrófagos.",
        "O sistema de secreção ESX-1 e proteínas como ESAT-6 lesionam a membrana do fagossomo, favorecendo persistência intracelular.",
        "A formação do granuloma protege parcialmente os bacilos da resposta imune e da ação dos antimicrobianos, permitindo estado de latência.",
        "A multiplicação lenta reduz a eficácia de mecanismos imunológicos e de antibióticos que atuam preferencialmente sobre bactérias em divisão ativa.",
        "A capacidade de permanecer latente por anos favorece reativação quando ocorre imunossupressão.",
        "A resposta inflamatória granulomatosa, embora contenha a infecção, também contribui para grande parte da lesão neurológica."
      ],
      "Vigilância, prevenção e controle": [
        "O diagnóstico precoce da tuberculose pulmonar reduz a disseminação da doença e previne formas extrapulmonares, incluindo meningite.",
        "A vacinação com BCG reduz significativamente o risco de meningite tuberculosa e tuberculose miliar em crianças, embora não impeça completamente a infecção pulmonar.",
        "Todo caso de tuberculose deve ser notificado aos sistemas de vigilância epidemiológica.",
        "A investigação e o tratamento dos contatos constituem medidas fundamentais para interromper a cadeia de transmissão.",
        "Pacientes com infecção latente pertencentes a grupos de risco devem receber tratamento preventivo quando indicado.",
        "O uso adequado de máscaras, ambientes ventilados e isolamento respiratório de pacientes bacilíferos reduz a transmissão da tuberculose pulmonar.",
        "Pacientes vivendo com HIV devem ser rastreados regularmente para tuberculose devido ao elevado risco de doença disseminada.",
        "A adesão completa ao tratamento reduz recidivas e diminui o surgimento de cepas resistentes."
      ],
      "Tratamento": [
        "O tratamento deve ser iniciado imediatamente diante da suspeita clínica, sem aguardar confirmação microbiológica quando a probabilidade diagnóstica for elevada.",
        "O esquema inicial utiliza rifampicina, isoniazida, pirazinamida e etambutol (RHZE), seguido de fase de manutenção com rifampicina e isoniazida (RH), geralmente por período prolongado em relação à tuberculose pulmonar.",
        "Corticosteroides, principalmente dexametasona ou prednisona, reduzem a resposta inflamatória meníngea, diminuem mortalidade e reduzem sequelas neurológicas.",
        "Pacientes com hidrocefalia podem necessitar de derivação ventricular externa ou derivação ventrículo-peritoneal.",
        "Convulsões, hipertensão intracraniana e distúrbios hidroeletrolíticos devem ser tratados conforme protocolos específicos.",
        "Coinfecção pelo HIV exige manejo conjunto da terapia antituberculose e antirretroviral, considerando risco de síndrome inflamatória de reconstituição imune (IRIS).",
        "O acompanhamento clínico e radiológico prolongado é fundamental devido ao elevado risco de sequelas."
      ],
      "Resistência medicamentosa": [
        "A resistência surge principalmente por mutações cromossômicas espontâneas selecionadas durante tratamentos inadequados, irregulares ou incompletos.",
        "A resistência à rifampicina geralmente decorre de mutações no gene rpoB, enquanto a resistência à isoniazida relaciona-se principalmente aos genes katG e inhA.",
        "A tuberculose multirresistente (MDR-TB) apresenta resistência simultânea à rifampicina e à isoniazida.",
        "A tuberculose extensivamente resistente (XDR-TB) associa resistência adicional a fluoroquinolonas e outros fármacos de segunda linha.",
        "O TRM-TB (GeneXpert) permite detectar rapidamente resistência à rifampicina, orientando o tratamento inicial.",
        "A adesão adequada ao tratamento constitui a principal medida para prevenir o surgimento de resistência."
      ]
    },
    "diferenciais": [
      [
        "Cryptococcus neoformans",
        "Meningite subaguda em imunossuprimidos, porém causada por fungo encapsulado, com tinta da China e antígeno criptocócico positivos."
      ],
      [
        "Listeria monocytogenes",
        "Acomete idosos, gestantes e imunossuprimidos, porém apresenta evolução mais aguda e bacilos Gram-positivos nas culturas."
      ],
      [
        "Neisseria meningitidis",
        "Meningite aguda com líquor neutrofílico, petéquias, meningococcemia e evolução rapidamente progressiva."
      ],
      [
        "Streptococcus pneumoniae",
        "Meningite bacteriana aguda frequentemente associada à pneumonia, otite ou sinusite, com diplococos Gram-positivos."
      ],
      [
        "Enterovírus",
        "Principal causa de meningite viral, geralmente autolimitada, com líquor linfocitário, porém glicose normal."
      ],
      [
        "Neurocisticercose",
        "Pode causar hidrocefalia e hipertensão intracraniana, porém apresenta cistos característicos na neuroimagem e eosinofilia ocasional no líquor."
      ],
      [
        "Carcinomatose meníngea",
        "Pode produzir meningite crônica com hipoglicorraquia, porém a citologia do líquor identifica células neoplásicas."
      ]
    ],
    "tags": [
      "#MycobacteriumTuberculosis",
      "#Tuberculose",
      "#MeningiteTuberculosa",
      "#Neurotuberculose",
      "#BAAR",
      "#TRMTB",
      "#GeneXpert",
      "#Granuloma",
      "#FocoDeRich",
      "#AcidosMicolicos",
      "#LAM",
      "#ESAT6",
      "#CFP10",
      "#Hidrocefalia",
      "#Vasculite",
      "#Tuberculoma",
      "#RHZE",
      "#Rifampicina",
      "#Isoniazida",
      "#BCG"
    ]
  },
  "leptospira_interrogans_meningite": {
    "nome": "Leptospira interrogans",
    "grupo": "Meningites",
    "agenteCurto": "Leptospira",
    "agente": "Leptospira interrogans, espiroqueta Gram-negativa muito fina e móvel, causadora da leptospirose. Pode provocar meningite asséptica durante a fase imune da doença, além de formas graves como a síndrome de Weil.",
    "transmissao": "Contato da pele lesionada ou mucosas com água, lama ou solo contaminados por urina de animais infectados, principalmente ratos. A transmissão pessoa a pessoa é extremamente rara.",
    "orgaos": "Pele, corrente sanguínea, fígado, rins, pulmões, endotélio vascular, meninges e músculos.",
    "diagnostico": "Sorologia (MAT), ELISA IgM, PCR, cultura em meios especiais, análise do líquor e investigação epidemiológica.",
    "laboratorio": "Líquor geralmente linfocitário com proteínas discretamente elevadas e glicose normal. Sorologia IgM ou MAT positivos. PCR positiva na fase precoce.",
    "complicacoes": "Meningite asséptica, síndrome de Weil, insuficiência renal aguda, hemorragia pulmonar, choque, miocardite, insuficiência hepática funcional e óbito.",
    "sintomas": [
      {
        "nome": "leptospirose",
        "peso": 5
      },
      {
        "nome": "Leptospira interrogans",
        "peso": 5
      },
      {
        "nome": "contato com enchente",
        "peso": 5
      },
      {
        "nome": "agua contaminada",
        "peso": 5
      },
      {
        "nome": "mialgia em panturrilhas",
        "peso": 5
      },
      {
        "nome": "sufusao conjuntival",
        "peso": 5
      },
      {
        "nome": "meningite asseptica",
        "peso": 5
      },
      {
        "nome": "ictericia",
        "peso": 4
      },
      {
        "nome": "insuficiencia renal",
        "peso": 4
      },
      {
        "nome": "cefaleia",
        "peso": 4
      },
      {
        "nome": "rigidez de nuca",
        "peso": 3
      },
      {
        "nome": "febre",
        "peso": 3
      },
      {
        "nome": "fotofobia",
        "peso": 3
      },
      {
        "nome": "proteinuria",
        "peso": 2
      },
      {
        "nome": "hemorragia pulmonar",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "A meningite por Leptospira interrogans corresponde à manifestação neurológica da leptospirose, ocorrendo principalmente durante a fase imune da doença. Trata-se de uma meningite asséptica, geralmente autolimitada, porém pode acompanhar formas graves com insuficiência renal, hemorragia pulmonar e síndrome de Weil.",
      "Agente etiológico": "Leptospira interrogans, espiroqueta Gram-negativa pertencente à família Leptospiraceae. Possui formato helicoidal fino, elevada motilidade e extremidades em forma de gancho.",
      "Nomenclatura": [
        "Leptospira significa 'espira fina'.",
        "Interrogans refere-se ao formato em ponto de interrogação observado nas extremidades.",
        "Existem numerosos sorovares distribuídos mundialmente."
      ],
      "Características microbiológicas": [
        "Espiroqueta Gram-negativa.",
        "Muito fina.",
        "Altamente móvel.",
        "Possui endoflagelos (filamentos axiais).",
        "Aeróbia obrigatória.",
        "Crescimento lento.",
        "Visualização preferencial por microscopia de campo escuro.",
        "Necessita meios especiais para cultivo."
      ],
      "Estruturas importantes": [
        "Endoflagelos.",
        "Lipoproteínas de membrana externa.",
        "Lipopolissacarídeo atípico.",
        "Proteínas LigA e LigB.",
        "Hemolisinas.",
        "Proteínas de adesão."
      ],
      "Fatores de virulência": [
        "A elevada motilidade facilita penetração através de pequenas lesões cutâneas e mucosas.",
        "As proteínas LigA e LigB promovem adesão ao endotélio e à matriz extracelular.",
        "Hemolisinas e fosfolipases contribuem para lesão celular.",
        "A capacidade de aderir ao endotélio favorece vasculite disseminada.",
        "A disseminação hematogênica permite acometimento simultâneo de múltiplos órgãos.",
        "A resposta inflamatória do hospedeiro participa intensamente da lesão tecidual."
      ],
      "Formas de infecção": "A infecção ocorre quando água ou lama contaminadas por urina de animais infectados entram em contato com pele lesionada ou mucosas. Após penetrar no organismo, a bactéria dissemina-se rapidamente pela corrente sanguínea, atingindo diversos órgãos. A meningite geralmente surge durante a fase imune da doença, quando a leptospiremia diminui e a resposta inflamatória torna-se predominante.",
      "Epidemiologia e fatores de risco": [
        "Enchentes.",
        "Saneamento precário.",
        "Contato ocupacional com animais.",
        "Trabalhadores rurais.",
        "Veterinários.",
        "Coletores de lixo.",
        "Controle inadequado de roedores.",
        "Áreas urbanas alagadas.",
        "Práticas esportivas em água doce contaminada."
      ],
      "Ciclo de vida": [
        "A bactéria é eliminada na urina de animais infectados, principalmente roedores.",
        "Permanece viável por semanas em água doce e solo úmido.",
        "Penetra através de pele lesionada ou mucosas.",
        "Dissemina-se rapidamente pela corrente sanguínea durante a fase leptospirêmica.",
        "Coloniza rins, fígado, músculos, endotélio vascular e outros órgãos.",
        "Na fase imune ocorre intensa produção de anticorpos e eliminação progressiva das leptospiras da circulação.",
        "Durante essa fase pode surgir meningite asséptica por resposta inflamatória nas meninges.",
        "Nos rins, algumas leptospiras podem persistir sendo eliminadas pela urina."
      ],
      "Patogênese": [
        "Após penetração, ocorre leptospiremia com disseminação sistêmica.",
        "A bactéria adere ao endotélio vascular provocando vasculite difusa.",
        "A lesão endotelial aumenta a permeabilidade vascular e favorece hemorragias.",
        "Na fase imune ocorre intensa produção de anticorpos e ativação inflamatória.",
        "A meningite decorre principalmente da resposta inflamatória desencadeada nas meninges.",
        "Macrófagos produzem TNF-α, IL-1β e IL-6, recrutando células inflamatórias.",
        "Nas formas graves ocorre disfunção renal, hepática e pulmonar secundária à lesão vascular difusa."
      ],
      "Órgãos e células afetados": "Leptospira interrogans acomete inicialmente a corrente sanguínea e posteriormente endotélio vascular, rins, fígado, pulmões, músculos, meninges e olhos. As principais células envolvidas na resposta imune são células endoteliais, macrófagos, neutrófilos, células dendríticas, linfócitos T, linfócitos B e componentes do sistema complemento.",
      "Manifestações clínicas": [
        "A doença apresenta evolução bifásica na maioria dos pacientes.",
        "A fase leptospirêmica caracteriza-se por febre alta, cefaleia intensa, mialgia importante (predominando em panturrilhas e região lombar), náuseas, vômitos e sufusão conjuntival.",
        "A fase imune pode cursar com meningite asséptica, fotofobia, rigidez de nuca e persistência da cefaleia.",
        "A síndrome de Weil associa icterícia intensa, insuficiência renal aguda, manifestações hemorrágicas e hipotensão.",
        "Hemorragia alveolar maciça constitui uma das principais causas de óbito nas formas graves.",
        "Miocardite, arritmias, pancreatite e uveíte podem ocorrer durante a evolução.",
        "A meningite costuma apresentar evolução benigna quando isolada, porém pode coexistir com insuficiência de múltiplos órgãos."
      ],
      "Achados para suspeita diagnóstica": [
        "Contato recente com enchentes.",
        "Exposição à água contaminada por urina de ratos.",
        "Mialgia intensa em panturrilhas.",
        "Sufusão conjuntival.",
        "Icterícia com transaminases discretamente elevadas.",
        "Insuficiência renal aguda.",
        "Meningite asséptica.",
        "Hemorragia pulmonar.",
        "Leucocitose.",
        "Sorologia positiva."
      ],
      "Diagnóstico": [
        "A suspeita clínica depende fortemente da história epidemiológica de exposição.",
        "A PCR apresenta maior sensibilidade durante a fase leptospirêmica inicial.",
        "A sorologia IgM torna-se positiva a partir da primeira semana de sintomas.",
        "O teste de microaglutinação (MAT) constitui o padrão de referência sorológico.",
        "O líquor apresenta perfil compatível com meningite asséptica, geralmente com predomínio linfocitário, proteínas discretamente elevadas e glicose normal.",
        "A cultura pode ser realizada em meios especiais, porém possui crescimento lento e baixa aplicabilidade clínica.",
        "Hemograma, função renal, bilirrubinas, eletrólitos e enzimas musculares auxiliam na avaliação da gravidade.",
        "Radiografia ou tomografia de tórax podem identificar hemorragia alveolar."
      ],
      "Achados histológicos": [
        "Vasculite difusa de pequenos vasos.",
        "Edema intersticial.",
        "Hemorragias focais.",
        "Nefrite túbulo-intersticial.",
        "Necrose tubular aguda.",
        "Inflamação discreta das leptomeninges.",
        "Não ocorre formação de granulomas."
      ],
      "Lâminas clássicas": [
        "Espiroquetas visualizadas por impregnação pela prata.",
        "Microscopia de campo escuro.",
        "Vasculite difusa.",
        "Nefrite túbulo-intersticial.",
        "Hemorragia alveolar difusa."
      ],
      "Alterações laboratoriais": [
        "Leucocitose com neutrofilia: representa resposta inflamatória sistêmica à infecção.",
        "Trombocitopenia: resulta do consumo periférico e associa-se às formas graves e hemorrágicas.",
        "Creatinina elevada: indica lesão renal aguda causada por nefrite túbulo-intersticial e necrose tubular.",
        "Hipocalemia inicial: decorre de perda tubular renal característica da leptospirose.",
        "CPK elevada: reflete intensa lesão muscular responsável pela mialgia em panturrilhas.",
        "Bilirrubina muito elevada com discreta elevação das transaminases: traduz importante colestase funcional e lesão hepatocelular relativamente discreta.",
        "Líquor com pleocitose linfocitária, proteínas discretamente elevadas e glicose normal: caracteriza meningite asséptica da fase imune.",
        "MAT ou IgM positivos: confirmam resposta imunológica contra Leptospira.",
        "PCR positiva: identifica DNA bacteriano principalmente durante a fase inicial da doença."
      ],
      "Complicações": [
        "Síndrome de Weil.",
        "Insuficiência renal aguda.",
        "Hemorragia pulmonar maciça.",
        "Síndrome do desconforto respiratório agudo.",
        "Choque.",
        "Miocardite.",
        "Arritmias.",
        "Pancreatite.",
        "Meningite asséptica.",
        "Uveíte.",
        "Falência de múltiplos órgãos.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos reconhecem lipoproteínas da Leptospira principalmente através do TLR2, com menor participação do TLR4.",
        "A ativação dessas células promove produção de TNF-α, IL-1β, IL-6 e diversas quimiocinas inflamatórias.",
        "Neutrófilos participam da resposta inicial durante a leptospiremia.",
        "A produção de anticorpos IgM inicia a eliminação das leptospiras da circulação durante a fase imune.",
        "A ativação do complemento contribui para a destruição das bactérias circulantes.",
        "Grande parte da lesão tecidual resulta da resposta inflamatória do hospedeiro sobre o endotélio vascular.",
        "A meningite geralmente ocorre quando a resposta humoral já está estabelecida e a bacteremia encontra-se em regressão."
      ],
      "Evasão imune": [
        "A elevada motilidade proporcionada pelos endoflagelos permite rápida disseminação pelos tecidos antes do estabelecimento da resposta imune adaptativa.",
        "Proteínas de superfície ligam-se ao fator H do complemento, reduzindo a ativação da via alternativa e dificultando a opsonização.",
        "A bactéria pode aderir à fibronectina, laminina e colágeno, favorecendo persistência nos tecidos.",
        "Algumas proteínas de membrana externa apresentam variação antigênica, dificultando o reconhecimento pelos anticorpos.",
        "A baixa atividade endotóxica do lipopolissacarídeo da Leptospira reduz a ativação inicial da resposta inflamatória em comparação com outras bactérias Gram-negativas.",
        "A colonização dos túbulos renais permite persistência prolongada e eliminação urinária por semanas ou meses em reservatórios animais.",
        "A disseminação hematogênica precoce possibilita acometimento multissistêmico antes da produção significativa de anticorpos.",
        "Grande parte da lesão clínica decorre da resposta imunológica do hospedeiro, especialmente durante a fase imune."
      ],
      "Vigilância, prevenção e controle": [
        "O controle de roedores constitui uma das principais medidas para redução da transmissão.",
        "Saneamento básico adequado reduz significativamente a contaminação ambiental por urina de animais infectados.",
        "Evitar contato com água ou lama de enchentes é a principal medida preventiva individual.",
        "Equipamentos de proteção individual devem ser utilizados por trabalhadores expostos à água contaminada ou animais potencialmente infectados.",
        "Ferimentos cutâneos devem ser protegidos durante atividades em áreas alagadas.",
        "A leptospirose é doença de notificação compulsória em diversos países, incluindo o Brasil.",
        "A investigação epidemiológica permite identificar surtos relacionados a enchentes e ambientes contaminados.",
        "A doxiciclina pode ser utilizada como quimioprofilaxia em situações específicas de exposição de alto risco, conforme protocolos de saúde pública.",
        "Vacinas veterinárias reduzem a infecção em animais domésticos, porém não conferem proteção completa contra todos os sorovares.",
        "Atualmente não existe vacina humana amplamente utilizada e disponível para prevenção da leptospirose no Brasil."
      ],
      "Tratamento": [
        "O tratamento deve ser iniciado o mais precocemente possível, idealmente durante a primeira semana de sintomas.",
        "Casos leves podem ser tratados com doxiciclina, amoxicilina ou ampicilina por via oral.",
        "Casos moderados e graves devem receber penicilina G cristalina, ceftriaxona ou cefotaxima por via intravenosa.",
        "Pacientes com síndrome de Weil frequentemente necessitam de suporte intensivo, reposição volêmica, correção hidroeletrolítica e monitorização hemodinâmica.",
        "Insuficiência renal aguda pode exigir terapia dialítica temporária.",
        "Hemorragia pulmonar grave pode necessitar de ventilação mecânica e suporte intensivo.",
        "A meningite asséptica geralmente melhora com o tratamento da infecção sistêmica e medidas de suporte."
      ],
      "Resistência medicamentosa": [
        "A resistência clínica significativa da Leptospira aos antibióticos habitualmente utilizados permanece incomum.",
        "Penicilinas, cefalosporinas e tetraciclinas continuam apresentando elevada eficácia contra a maioria dos sorovares.",
        "O tratamento precoce reduz significativamente a duração da doença e a ocorrência de complicações.",
        "Até o momento não existe impacto clínico relevante de resistência antimicrobiana comparável ao observado em outras bactérias invasivas.",
        "A vigilância microbiológica permanece importante para identificação precoce de possíveis alterações no perfil de susceptibilidade."
      ]
    },
    "diferenciais": [
      [
        "Meningite viral por enterovírus",
        "Também cursa com meningite asséptica e líquor linfocitário, porém não apresenta exposição a enchentes, sufusão conjuntival, mialgia intensa em panturrilhas ou insuficiência renal."
      ],
      [
        "Meningite tuberculosa",
        "Evolução subaguda, exsudato granulomatoso, proteínas muito elevadas, hipoglicorraquia importante e TRM-TB positivo."
      ],
      [
        "Neisseria meningitidis",
        "Meningite bacteriana aguda com líquor purulento, petéquias e meningococcemia, diferente da meningite asséptica da leptospirose."
      ],
      [
        "Streptococcus pneumoniae",
        "Principal causa de meningite bacteriana em adultos, geralmente associada à pneumonia, otite ou sinusite."
      ],
      [
        "Hantavirose",
        "Pode ocorrer após contato com roedores, porém predomina síndrome cardiopulmonar e não meningite asséptica."
      ],
      [
        "Dengue",
        "Febre, mialgia e manifestações hemorrágicas podem ser semelhantes, porém a sufusão conjuntival e a insuficiência renal são mais características da leptospirose."
      ],
      [
        "Febre maculosa brasileira",
        "Também cursa com febre e vasculite, porém apresenta exantema característico, história de carrapato e sorologia específica."
      ]
    ],
    "tags": [
      "#Leptospira",
      "#LeptospiraInterrogans",
      "#Leptospirose",
      "#MeningiteAsseptica",
      "#SindromeDeWeil",
      "#Espiroqueta",
      "#SufusaoConjuntival",
      "#Panturrilhas",
      "#Enchente",
      "#UrinaDeRato",
      "#InsuficienciaRenal",
      "#HemorragiaPulmonar",
      "#MAT",
      "#IgM",
      "#PCR",
      "#Penicilina",
      "#Ceftriaxona",
      "#Doxiciclina",
      "#TLR2",
      "#Vasculite"
    ]
  },
  "cryptococcus_neoformans": {
    "nome": "Cryptococcus neoformans",
    "grupo": "Meningites",
    "agenteCurto": "Cryptococcus",
    "agente": "Cryptococcus neoformans, levedura encapsulada oportunista, principal causa de meningite fúngica em pacientes imunossuprimidos, especialmente indivíduos com HIV/AIDS avançado.",
    "transmissao": "Inalação de propágulos fúngicos presentes em solo contaminado por fezes de pombos e outras aves. Não há transmissão pessoa a pessoa. A meningite resulta da disseminação hematogênica após infecção pulmonar.",
    "orgaos": "Pulmões, corrente sanguínea, sistema nervoso central, meninges, cérebro, olhos e pele.",
    "diagnostico": "Punção lombar, pesquisa de antígeno criptocócico (CrAg), tinta da China, cultura, histopatologia e exames de imagem.",
    "laboratorio": "Líquor com pleocitose linfocitária, proteínas elevadas, glicose reduzida, pressão de abertura elevada, antígeno criptocócico positivo, tinta da China positiva e cultura positiva.",
    "complicacoes": "Hipertensão intracraniana, hidrocefalia, perda visual, déficits neurológicos permanentes, criptococomas, síndrome inflamatória de reconstituição imune (IRIS) e óbito.",
    "sintomas": [
      {
        "nome": "Cryptococcus neoformans",
        "peso": 5
      },
      {
        "nome": "antigeno criptococico positivo",
        "peso": 5
      },
      {
        "nome": "tinta da China positiva",
        "peso": 5
      },
      {
        "nome": "capsula polissacaridica",
        "peso": 5
      },
      {
        "nome": "meningite fungica",
        "peso": 5
      },
      {
        "nome": "HIV avancado",
        "peso": 5
      },
      {
        "nome": "pressao intracraniana elevada",
        "peso": 5
      },
      {
        "nome": "cefaleia progressiva",
        "peso": 4
      },
      {
        "nome": "febre",
        "peso": 4
      },
      {
        "nome": "alteracao da consciencia",
        "peso": 4
      },
      {
        "nome": "papiledema",
        "peso": 4
      },
      {
        "nome": "rigidez de nuca",
        "peso": 3
      },
      {
        "nome": "fotofobia",
        "peso": 3
      },
      {
        "nome": "visao borrada",
        "peso": 3
      },
      {
        "nome": "convulsoes",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Cryptococcus neoformans é uma levedura encapsulada oportunista responsável pela principal causa de meningite fúngica em pacientes imunossuprimidos, especialmente portadores de HIV com contagem de CD4 inferior a 100 células/mm³. A doença apresenta evolução subaguda e elevada mortalidade quando não tratada.",
      "Agente etiológico": "Cryptococcus neoformans pertence ao filo Basidiomycota. É uma levedura encapsulada, urease positiva, reproduz-se por brotamento e apresenta tropismo marcante pelo sistema nervoso central.",
      "Nomenclatura": [
        "Cryptococcus significa 'célula oculta', em referência à cápsula espessa.",
        "Neoformans refere-se à capacidade de formar novas estruturas durante o crescimento.",
        "As espécies mais importantes em humanos são Cryptococcus neoformans e Cryptococcus gattii."
      ],
      "Características microbiológicas": [
        "Levedura encapsulada.",
        "Gram-positiva fraca.",
        "Reprodução por brotamento.",
        "Urease positiva.",
        "Produz melanina.",
        "Não forma hifas em tecidos humanos.",
        "Crescimento em ágar Sabouraud.",
        "Cápsula espessa rica em polissacarídeos.",
        "Tropismo pelo sistema nervoso central."
      ],
      "Estruturas importantes": [
        "Cápsula polissacarídica.",
        "Melanina.",
        "Urease.",
        "Parede celular rica em glucanos.",
        "Manoproteínas.",
        "Fosfolipase B."
      ],
      "Fatores de virulência": [
        "A cápsula polissacarídica representa o principal fator de virulência, dificultando fagocitose e ativação do complemento.",
        "A produção de melanina protege o fungo contra espécies reativas de oxigênio produzidas pelos fagócitos.",
        "A urease facilita a travessia da barreira hematoencefálica.",
        "A fosfolipase B promove invasão tecidual e disseminação.",
        "A sobrevivência intracelular em macrófagos permite transporte para o sistema nervoso central.",
        "O tropismo pelo SNC favorece meningite e meningoencefalite."
      ],
      "Formas de infecção": "A infecção ocorre pela inalação de leveduras ou basidiósporos presentes no ambiente, principalmente em solo contaminado por fezes de pombos. Após infecção pulmonar inicial, geralmente assintomática, pode ocorrer disseminação hematogênica para o sistema nervoso central, especialmente em indivíduos com deficiência da imunidade celular.",
      "Epidemiologia e fatores de risco": [
        "Infecção pelo HIV/AIDS.",
        "CD4 inferior a 100 células/mm³.",
        "Transplante de órgãos.",
        "Uso prolongado de corticoides.",
        "Imunossupressores.",
        "Neoplasias hematológicas.",
        "Sarcoidose.",
        "Contato ambiental com fezes de pombos.",
        "Cryptococcus gattii pode acometer imunocompetentes."
      ],
      "Ciclo de vida": [
        "O fungo permanece no ambiente, principalmente em solo contaminado por fezes de aves.",
        "Basidiósporos ou leveduras são inalados e alcançam os alvéolos pulmonares.",
        "Nos imunocompetentes a infecção costuma permanecer localizada ou latente.",
        "Nos imunossuprimidos ocorre multiplicação pulmonar e disseminação hematogênica.",
        "O fungo atravessa a barreira hematoencefálica utilizando mecanismos transcelulares, paracelulares e transporte no interior de macrófagos ('Cavalo de Troia').",
        "Nas meninges e no cérebro multiplica-se lentamente, produzindo grande quantidade de cápsula polissacarídica.",
        "O aumento progressivo da carga fúngica leva à hipertensão intracraniana característica da doença."
      ],
      "Patogênese": [
        "Após inalação ocorre infecção pulmonar inicial.",
        "A deficiência da imunidade celular permite disseminação hematogênica.",
        "Macrófagos fagocitam parte das leveduras, porém muitas sobrevivem intracelularmente.",
        "O fungo alcança o sistema nervoso central através da barreira hematoencefálica.",
        "A cápsula polissacarídica reduz a resposta inflamatória inicial.",
        "A multiplicação lenta produz exsudato gelatinoso nas meninges e espaços perivasculares.",
        "O aumento da pressão intracraniana representa importante mecanismo de morbidade e mortalidade."
      ],
      "Órgãos e células afetados": "Cryptococcus neoformans acomete inicialmente os pulmões e, após disseminação hematogênica, apresenta intenso tropismo pelo sistema nervoso central, afetando meninges, cérebro, espaços perivasculares, nervo óptico e olhos. As principais células envolvidas incluem macrófagos alveolares, células dendríticas, micróglia, astrócitos, linfócitos T CD4+, linfócitos T CD8+, células NK e neutrófilos.",
      "Manifestações clínicas": [
        "A meningite criptocócica apresenta evolução subaguda, desenvolvendo-se ao longo de dias ou semanas.",
        "Os sintomas iniciais incluem cefaleia progressiva, febre, mal-estar e fadiga.",
        "Rigidez de nuca pode estar ausente, principalmente em pacientes com imunossupressão grave.",
        "O aumento progressivo da pressão intracraniana provoca náuseas, vômitos, papiledema e visão borrada.",
        "Alteração do nível de consciência, confusão mental e sonolência surgem com a progressão da doença.",
        "Convulsões, déficits focais e paresias de nervos cranianos podem ocorrer nas formas avançadas.",
        "Criptococomas cerebrais são mais frequentes em infecções por Cryptococcus gattii.",
        "Lesões cutâneas, pneumonia e fungemia podem coexistir com a meningite."
      ],
      "Achados para suspeita diagnóstica": [
        "Paciente com HIV e CD4 inferior a 100 células/mm³.",
        "Cefaleia subaguda persistente.",
        "Pressão de abertura elevada na punção lombar.",
        "Antígeno criptocócico positivo.",
        "Tinta da China positiva.",
        "Leveduras encapsuladas no líquor.",
        "Papiledema.",
        "Visão borrada.",
        "Líquor linfocitário.",
        "Contato com fezes de pombos (embora nem sempre presente)."
      ],
      "Diagnóstico": [
        "A punção lombar é fundamental tanto para diagnóstico quanto para avaliação da pressão intracraniana.",
        "A pressão de abertura frequentemente encontra-se muito elevada.",
        "O líquor apresenta pleocitose predominantemente linfocitária, proteínas elevadas e glicose reduzida.",
        "A pesquisa do antígeno criptocócico (CrAg) no líquor ou no soro apresenta alta sensibilidade e especificidade, sendo atualmente o principal exame diagnóstico.",
        "A tinta da China demonstra leveduras encapsuladas, especialmente em pacientes com elevada carga fúngica.",
        "A cultura do líquor em ágar Sabouraud confirma definitivamente o diagnóstico.",
        "Hemoculturas podem ser positivas em pacientes imunossuprimidos.",
        "A ressonância magnética pode demonstrar criptococomas, dilatação dos espaços perivasculares e hidrocefalia."
      ],
      "Achados histológicos": [
        "Leveduras encapsuladas arredondadas.",
        "Espaços perivasculares preenchidos por material mucinoso.",
        "Exsudato gelatinoso nas meninges.",
        "Resposta granulomatosa discreta ou ausente em pacientes imunossuprimidos.",
        "Criptococomas em pacientes imunocompetentes ou por C. gattii."
      ],
      "Lâminas clássicas": [
        "Leveduras encapsuladas pela tinta da China.",
        "Coloração pelo mucicarmim evidenciando cápsula.",
        "Coloração PAS positiva.",
        "Coloração Grocott-GMS positiva.",
        "Espaços perivasculares dilatados contendo leveduras."
      ],
      "Alterações laboratoriais": [
        "Pleocitose linfocitária: representa resposta inflamatória crônica típica das meningites fúngicas.",
        "Proteínas elevadas no líquor: refletem aumento da permeabilidade da barreira hematoencefálica.",
        "Hipoglicorraquia: resulta do consumo de glicose pelo fungo e pelas células inflamatórias.",
        "Pressão de abertura muito elevada: decorre do acúmulo de cápsula polissacarídica que dificulta a reabsorção do líquor.",
        "Antígeno criptocócico positivo (CrAg): detecta polissacarídeos capsulares circulantes com elevada sensibilidade.",
        "Tinta da China positiva: evidencia diretamente a cápsula espessa das leveduras.",
        "Cultura positiva: confirma definitivamente o diagnóstico.",
        "CD4 muito reduzido: representa importante fator predisponente para doença invasiva."
      ],
      "Complicações": [
        "Hipertensão intracraniana.",
        "Hidrocefalia.",
        "Perda visual.",
        "Papiledema.",
        "Criptococomas.",
        "Convulsões.",
        "Déficits neurológicos permanentes.",
        "IRIS após início da terapia antirretroviral.",
        "Sepse fúngica.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos e células dendríticas reconhecem componentes da parede fúngica através de receptores como Dectin-1, TLR2, TLR4 e receptores de manose.",
        "A resposta Th1 é fundamental para o controle da infecção, principalmente pela produção de IFN-γ e IL-12.",
        "Macrófagos ativados tornam-se mais eficientes na destruição intracelular das leveduras.",
        "Linfócitos T CD4+ desempenham papel central na imunidade protetora, explicando a elevada incidência da doença em pacientes com AIDS avançada.",
        "A resposta Th2 excessiva associa-se a pior controle da infecção.",
        "Células NK também contribuem para destruição das leveduras.",
        "A imunidade humoral possui papel secundário em comparação com a imunidade celular."
      ],
      "Evasão imune": [
        "A cápsula polissacarídica, composta principalmente por glucuronoxilomanana (GXM), constitui o principal fator de evasão imune, dificultando a fagocitose e reduzindo a ativação do complemento.",
        "A cápsula libera continuamente polissacarídeos solúveis que deprimem a resposta imune, reduzem a produção de citocinas pró-inflamatórias e induzem apoptose de linfócitos T.",
        "A produção de melanina protege o fungo contra espécies reativas de oxigênio e nitrogênio produzidas pelos fagócitos.",
        "Cryptococcus sobrevive e pode multiplicar-se no interior dos macrófagos, utilizando-os como mecanismo de disseminação ('Cavalo de Troia') até o sistema nervoso central.",
        "A urease facilita a travessia da barreira hematoencefálica, favorecendo neuroinvasão.",
        "A fosfolipase B promove invasão tecidual e dano às membranas celulares.",
        "A baixa intensidade da resposta inflamatória em pacientes imunossuprimidos permite elevada carga fúngica antes do aparecimento dos sintomas.",
        "A resposta inflamatória exacerbada após início da terapia antirretroviral pode desencadear síndrome inflamatória de reconstituição imune (IRIS)."
      ],
      "Vigilância, prevenção e controle": [
        "Pacientes vivendo com HIV devem realizar acompanhamento regular da contagem de linfócitos CD4.",
        "Em indivíduos com CD4 inferior a 100 células/mm³ recomenda-se rastreamento com antígeno criptocócico sérico (CrAg) em populações de risco, conforme protocolos locais.",
        "O início precoce da terapia antirretroviral reduz significativamente a incidência de meningite criptocócica.",
        "Pacientes com CrAg positivo podem receber tratamento antifúngico antes do aparecimento da doença invasiva.",
        "Imunossupressores devem ser utilizados com monitorização adequada em pacientes de risco.",
        "Não existe vacina disponível contra Cryptococcus.",
        "Embora o fungo esteja associado às fezes de pombos, não ocorre transmissão pessoa a pessoa.",
        "A vigilância epidemiológica concentra-se principalmente nos casos associados ao HIV e em surtos ocasionais por Cryptococcus gattii."
      ],
      "Tratamento": [
        "O tratamento é dividido em três fases: indução, consolidação e manutenção.",
        "A fase de indução utiliza anfotericina B associada à flucitosina, quando disponível, por pelo menos duas semanas.",
        "Na ausência de flucitosina, pode-se associar anfotericina B ao fluconazol em altas doses.",
        "A fase de consolidação é realizada com fluconazol por aproximadamente oito semanas.",
        "A fase de manutenção utiliza fluconazol por período prolongado, especialmente em pacientes com HIV, até recuperação imunológica sustentada.",
        "Punções lombares seriadas constituem parte fundamental do tratamento quando há hipertensão intracraniana importante.",
        "O início da terapia antirretroviral deve ser cuidadosamente programado para reduzir o risco de síndrome inflamatória de reconstituição imune (IRIS).",
        "Criptococomas volumosos podem necessitar de abordagem neurocirúrgica em situações selecionadas."
      ],
      "Resistência medicamentosa": [
        "A resistência primária aos antifúngicos permanece relativamente incomum, porém vem aumentando em algumas regiões.",
        "Resistência ao fluconazol pode ocorrer por superexpressão de bombas de efluxo e alterações na enzima-alvo da síntese do ergosterol.",
        "A anfotericina B mantém elevada atividade contra a maioria das cepas clínicas.",
        "O uso prolongado de fluconazol como terapia de manutenção pode selecionar cepas com menor sensibilidade.",
        "A cultura com teste de susceptibilidade antifúngica pode ser indicada em casos de falha terapêutica ou recaída."
      ]
    },
    "diferenciais": [
      [
        "Meningite tuberculosa",
        "Também apresenta evolução subaguda e líquor linfocitário, porém caracteriza-se por granulomas, TRM-TB positivo e exsudato basal."
      ],
      [
        "Listeria monocytogenes",
        "Ocorre em idosos, gestantes e imunossuprimidos, mas apresenta bacilos Gram-positivos e evolução geralmente mais aguda."
      ],
      [
        "Neisseria meningitidis",
        "Meningite bacteriana aguda com líquor purulento, petéquias e meningococcemia."
      ],
      [
        "Streptococcus pneumoniae",
        "Principal causa de meningite bacteriana em adultos, com diplococos Gram-positivos encapsulados e evolução aguda."
      ],
      [
        "Histoplasmose do SNC",
        "Micose oportunista que pode acometer meninges, porém geralmente apresenta leveduras intracelulares pequenas em macrófagos."
      ],
      [
        "Neurotoxoplasmose",
        "Pacientes com HIV apresentam lesões expansivas múltiplas na neuroimagem, diferentemente da meningite criptocócica difusa."
      ],
      [
        "Carcinomatose meníngea",
        "Pode produzir meningite crônica com hipoglicorraquia, porém a citologia do líquor demonstra células neoplásicas."
      ]
    ],
    "tags": [
      "#CryptococcusNeoformans",
      "#CryptococcusGattii",
      "#MeningiteCriptococica",
      "#MeningiteFungica",
      "#HIV",
      "#AIDS",
      "#CD4",
      "#Capsula",
      "#AntigenoCriptococico",
      "#CrAg",
      "#TintaDaChina",
      "#Mucicarmim",
      "#AnfotericinaB",
      "#Flucitosina",
      "#Fluconazol",
      "#HipertensaoIntracraniana",
      "#IRIS",
      "#Melanina",
      "#Urease",
      "#CavaloDeTroia"
    ]
  },
  "virus_influenza": {
    "nome": "Vírus Influenza",
    "grupo": "Vírus Respiratórios",
    "agenteCurto": "Influenza A, B e C",
    "agente": "Vírus Influenza, pertencente à família Orthomyxoviridae. Os vírus Influenza A, B e C infectam seres humanos, sendo o Influenza A responsável pela maioria das epidemias e praticamente todas as pandemias. O Influenza D infecta principalmente bovinos.",
    "transmissao": "Gotículas respiratórias, aerossóis, contato direto com secreções respiratórias e fômites contaminados.",
    "orgaos": "Epitélio respiratório das vias aéreas superiores e inferiores, podendo acometer pulmões e causar manifestações sistêmicas.",
    "diagnostico": "RT-PCR, testes rápidos de antígeno, imunocromatografia, imunofluorescência, isolamento viral e cultura.",
    "laboratorio": "Leucopenia ou leucocitose, neutrofilia, elevação de CPK, LDH, transaminases e PCR nos casos graves.",
    "complicacoes": "Pneumonia viral primária, pneumonia bacteriana secundária, SRAG, insuficiência respiratória, sepse, miocardite, encefalite, miosite, rabdomiólise e óbito.",
    "sintomas": [
      {
        "nome": "Febre de início súbito",
        "peso": 5
      },
      {
        "nome": "Mialgia intensa",
        "peso": 5
      },
      {
        "nome": "Cefaleia intensa",
        "peso": 5
      },
      {
        "nome": "Calafrios",
        "peso": 4
      },
      {
        "nome": "Prostração importante",
        "peso": 4
      },
      {
        "nome": "Tosse seca",
        "peso": 4
      },
      {
        "nome": "Artralgia",
        "peso": 3
      },
      {
        "nome": "Dor de garganta",
        "peso": 3
      },
      {
        "nome": "Coriza",
        "peso": 2
      },
      {
        "nome": "Congestão nasal",
        "peso": 2
      },
      {
        "nome": "Dispneia",
        "peso": 4
      },
      {
        "nome": "Hipoxemia",
        "peso": 5
      },
      {
        "nome": "Taquipneia",
        "peso": 4
      },
      {
        "nome": "Fadiga",
        "peso": 3
      },
      {
        "nome": "Náuseas",
        "peso": 2
      },
      {
        "nome": "Vômitos",
        "peso": 2
      },
      {
        "nome": "Diarreia",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "Infecção respiratória aguda causada pelos vírus Influenza, importante causa mundial de epidemias sazonais e pandemias. Caracteriza-se por início abrupto de febre, mialgia intensa e sintomas respiratórios. O Influenza A é responsável pelas pandemias devido à capacidade de sofrer rearranjos antigênicos. ",
      "Agente etiológico": "Vírus Influenza A, B e C da família Orthomyxoviridae. O Influenza A apresenta diversos subtipos definidos pelas proteínas hemaglutinina (H) e neuraminidase (N). ",
      "Características microbiológicas": [
        "Família Orthomyxoviridae.",
        "Vírus envelopado.",
        "RNA fita simples de sentido negativo.",
        "Genoma segmentado.",
        "Influenza A e B possuem oito segmentos de RNA.",
        "Influenza C possui sete segmentos.",
        "Replicação ocorre predominantemente no núcleo da célula hospedeira, diferentemente da maioria dos vírus de RNA.",
        "Envelope contém hemaglutinina (HA), neuraminidase (NA) e canal iônico M2.",
        "Existem pelo menos 18 hemaglutininas e 11 neuraminidases descritas para Influenza A."
      ],
      "Fatores de virulência": [
        "Hemaglutinina promove ligação aos receptores de ácido siálico do epitélio respiratório.",
        "Neuraminidase facilita a liberação das partículas virais recém-formadas.",
        "Proteína M2 promove acidificação do interior do vírus durante a infecção.",
        "Genoma segmentado favorece rearranjo genético.",
        "RNA polimerase viral sem atividade de revisão gera elevada taxa de mutações.",
        "Cap-snatching permite utilizar fragmentos de RNA mensageiro celular para iniciar a transcrição viral."
      ],
      "Formas de infecção": "Transmissão por gotículas respiratórias, aerossóis, contato direto com secreções respiratórias e superfícies contaminadas. A transmissão inicia aproximadamente um dia antes dos sintomas e pode persistir por cerca de sete dias, sendo mais prolongada em crianças e imunossuprimidos. ",
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Principal causa viral de síndrome gripal durante o inverno.",
        "Epidemias anuais principalmente pelos vírus Influenza A e B.",
        "Pandemias associadas ao Influenza A.",
        "Reservatórios naturais incluem aves aquáticas.",
        "Suínos funcionam como importantes hospedeiros intermediários.",
        "Maior risco de formas graves em idosos.",
        "Maior risco em gestantes e puérperas.",
        "Maior risco em crianças pequenas, especialmente menores de dois anos.",
        "Maior risco em portadores de cardiopatias, pneumopatias, diabetes, obesidade, imunossupressão e doença renal.",
        "Profissionais da saúde apresentam maior exposição."
      ],
      "Patogênese": [
        "Inalação de partículas virais.",
        "Ligação da hemaglutinina ao ácido siálico do epitélio respiratório.",
        "Endocitose da partícula viral.",
        "Acidificação mediada pelo canal M2.",
        "Liberação do RNA viral.",
        "Migração para o núcleo.",
        "Transcrição utilizando cap-snatching.",
        "Replicação do RNA viral.",
        "Síntese das proteínas virais.",
        "Montagem de novas partículas.",
        "Neuraminidase promove liberação dos vírions.",
        "Lesão direta do epitélio respiratório.",
        "Resposta inflamatória intensa responsável pelos sintomas sistêmicos.",
        "Perda do clearance mucociliar favorece infecções bacterianas secundárias."
      ],
      "Órgãos e células afetados": "Epitélio ciliado da nasofaringe, traqueia, brônquios, bronquíolos e alvéolos. Infecta principalmente células epiteliais respiratórias ciliadas, pneumócitos, macrófagos alveolares e células dendríticas, desencadeando intensa resposta inflamatória.",
      "Manifestações clínicas": [
        "Início abrupto com febre alta, calafrios e prostração importante.",
        "Cefaleia intensa, mialgia e artralgia são características marcantes da síndrome gripal.",
        "Tosse inicialmente seca, podendo tornar-se produtiva durante a evolução.",
        "Dor de garganta, coriza e congestão nasal são frequentes.",
        "Fadiga intensa pode persistir por semanas após a resolução da infecção.",
        "Náuseas, vômitos e diarreia podem ocorrer, principalmente em crianças.",
        "Nos idosos, a febre pode ser menos evidente, predominando letargia e piora funcional.",
        "Casos graves evoluem com dispneia, taquipneia, hipoxemia e insuficiência respiratória.",
        "Pode ocorrer pneumonia viral primária ou pneumonia bacteriana secundária.",
        "SRAG desenvolve-se principalmente em indivíduos pertencentes aos grupos de risco."
      ],
      "Achados para suspeita diagnóstica": [
        "Febre de início súbito.",
        "Mialgia intensa.",
        "Cefaleia importante.",
        "Prostração desproporcional.",
        "Tosse seca.",
        "Síndrome gripal durante período sazonal.",
        "Contato com caso confirmado.",
        "Dispneia.",
        "Hipoxemia.",
        "Piora clínica após melhora inicial sugerindo infecção bacteriana secundária."
      ],
      "Diagnóstico": [
        "O RT-PCR constitui o padrão-ouro para confirmação diagnóstica, principalmente em pacientes hospitalizados.",
        "Testes rápidos por imunocromatografia detectam antígenos virais, apresentando alta especificidade e sensibilidade variável.",
        "Imunofluorescência pode detectar antígenos virais em secreções respiratórias.",
        "O isolamento viral permite identificação do subtipo e monitoramento epidemiológico.",
        "A cultura viral possui maior utilização em pesquisa e vigilância.",
        "Radiografia ou tomografia de tórax auxiliam na avaliação das complicações pulmonares.",
        "A coleta ideal é realizada entre o terceiro e o sétimo dia após o início dos sintomas utilizando swab nasofaríngeo."
      ],
      "Achados histológicos": [
        "Necrose do epitélio respiratório.",
        "Descamação das células ciliadas.",
        "Edema da mucosa.",
        "Infiltrado inflamatório predominantemente mononuclear.",
        "Dano alveolar difuso nos casos graves.",
        "Membranas hialinas na síndrome do desconforto respiratório agudo.",
        "Hemorragia alveolar ocasional."
      ],
      "Lâminas clássicas": [
        "Necrose do epitélio respiratório.",
        "Descamação de células ciliadas.",
        "Dano alveolar difuso.",
        "Membranas hialinas.",
        "Pneumonia intersticial viral."
      ],
      "Alterações laboratoriais": [
        "Leucopenia: resulta da resposta viral sistêmica.",
        "Leucocitose: pode indicar infecção bacteriana secundária.",
        "Neutrofilia: frequentemente associada às complicações bacterianas.",
        "PCR elevada: reflete inflamação sistêmica.",
        "CPK elevada: evidencia lesão muscular associada à miosite viral.",
        "LDH elevada: indica dano tecidual.",
        "Transaminases discretamente elevadas: refletem inflamação sistêmica.",
        "Hipoxemia: indica acometimento pulmonar grave."
      ],
      "Complicações": [
        "Pneumonia viral primária.",
        "Pneumonia bacteriana secundária, principalmente por Streptococcus pneumoniae, Staphylococcus aureus e Haemophilus influenzae.",
        "Síndrome respiratória aguda grave (SRAG).",
        "Insuficiência respiratória.",
        "Síndrome do desconforto respiratório agudo (SDRA).",
        "Sepse.",
        "Miocardite.",
        "Pericardite.",
        "Encefalite.",
        "Meningite.",
        "Miosite.",
        "Rabdomiólise.",
        "Otite média.",
        "Sinusite.",
        "Descompensação de doenças crônicas.",
        "Óbito."
      ],
      "Imunologia": [
        "A imunidade inata inicia-se pelo reconhecimento do RNA viral por TLR3, TLR7, RIG-I e MDA5.",
        "Há produção de interferons tipo I que limitam precocemente a replicação viral.",
        "Macrófagos, células dendríticas e células NK participam do controle inicial da infecção.",
        "A resposta adaptativa depende principalmente de linfócitos T CD8+, responsáveis pela eliminação das células infectadas.",
        "Linfócitos T CD4+ auxiliam na ativação de linfócitos B e na produção de anticorpos.",
        "Anticorpos neutralizantes dirigidos contra hemaglutinina impedem novas infecções.",
        "Anticorpos contra neuraminidase reduzem a disseminação viral.",
        "A imunidade adquirida é específica para os antígenos circulantes, sendo parcialmente perdida após deriva antigênica."
      ],
      "Evasão imune": [
        "A proteína NS1 inibe a produção de interferons tipo I, reduzindo a resposta antiviral inicial.",
        "A elevada taxa de mutação da hemaglutinina (HA) e da neuraminidase (NA) promove deriva antigênica (antigenic drift), permitindo reinfecções frequentes.",
        "O genoma segmentado possibilita rearranjo gênico (antigenic shift) quando dois vírus Influenza A infectam simultaneamente a mesma célula, originando novos subtipos potencialmente pandêmicos.",
        "A replicação intracelular protege temporariamente o vírus da ação dos anticorpos circulantes.",
        "A proteína NS1 também reduz a ativação de proteínas antivirais celulares induzidas por interferon.",
        "A rápida multiplicação viral precede o desenvolvimento da resposta adaptativa específica.",
        "A variabilidade antigênica dificulta a imunidade duradoura e exige atualização anual das vacinas.",
        "A perda do epitélio ciliado compromete o clearance mucociliar e favorece colonização bacteriana secundária."
      ],
      "Vigilância, prevenção e controle": [
        "A vacinação anual representa a principal medida preventiva contra Influenza.",
        "A composição da vacina é atualizada anualmente conforme os vírus circulantes monitorados pela Organização Mundial da Saúde.",
        "No Brasil, a vacinação é recomendada prioritariamente para idosos, gestantes, puérperas, crianças pequenas, imunossuprimidos, portadores de doenças crônicas e profissionais da saúde.",
        "Higienização frequente das mãos reduz a transmissão indireta.",
        "Etiqueta respiratória, uso de máscaras durante surtos e isolamento de pacientes sintomáticos diminuem a disseminação viral.",
        "Ambientes bem ventilados reduzem a transmissão por aerossóis.",
        "A vigilância epidemiológica monitora continuamente variantes circulantes, surtos e resistência aos antivirais.",
        "O diagnóstico precoce permite tratamento oportuno e redução das complicações em pacientes de risco."
      ],
      "Tratamento": [
        "Casos leves recebem tratamento sintomático com hidratação, repouso e antitérmicos.",
        "Oseltamivir é o antiviral de primeira escolha e apresenta maior benefício quando iniciado nas primeiras 48 horas de sintomas, embora também possa beneficiar pacientes graves após esse período.",
        "Zanamivir constitui alternativa em pacientes selecionados, administrado por via inalatória.",
        "Baloxavir marboxil inibe a endonuclease da RNA polimerase viral, reduzindo a replicação após dose única em situações específicas.",
        "Pacientes hospitalizados ou com SRAG devem receber antiviral independentemente do tempo de evolução clínica.",
        "Complicações bacterianas secundárias devem ser tratadas com antibióticos apropriados.",
        "Casos graves podem necessitar de oxigenoterapia, ventilação mecânica, suporte intensivo e tratamento das complicações sistêmicas."
      ],
      "Resistência medicamentosa": [
        "A resistência aos adamantanos (amantadina e rimantadina) tornou-se extremamente frequente devido a mutações na proteína M2, motivo pelo qual esses medicamentos não são mais recomendados rotineiramente.",
        "Resistência ao oseltamivir pode ocorrer por mutações na neuraminidase, principalmente H275Y em alguns subtipos de Influenza A.",
        "A vigilância global monitora continuamente variantes resistentes aos antivirais.",
        "A resistência ao baloxavir pode surgir por mutações na subunidade PA da RNA polimerase viral.",
        "O uso racional dos antivirais reduz a seleção de cepas resistentes."
      ]
    },
    "diferenciais": [
      [
        "Rinovírus",
        "Predomina rinorreia, congestão nasal e sintomas leves, geralmente sem febre alta ou mialgia intensa."
      ],
      [
        "SARS-CoV-2",
        "Pode apresentar anosmia, ageusia e maior acometimento pulmonar, sendo confirmado por RT-PCR específico."
      ],
      [
        "Vírus Sincicial Respiratório",
        "Predomina bronquiolite em lactentes com sibilância e desconforto respiratório."
      ],
      [
        "Metapneumovírus",
        "Quadro semelhante ao VSR, principalmente em crianças pequenas e idosos."
      ],
      [
        "Parainfluenza",
        "Caracteristicamente associado ao crupe (laringotraqueíte) com tosse metálica e estridor."
      ],
      [
        "Adenovírus",
        "Frequentemente cursa com faringoconjuntivite, conjuntivite e febre prolongada."
      ],
      [
        "Pneumonia bacteriana",
        "Apresenta febre persistente, escarro purulento, consolidação lobar e leucocitose importante."
      ]
    ],
    "tags": [
      "#Influenza",
      "#Orthomyxoviridae",
      "#InfluenzaA",
      "#InfluenzaB",
      "#Hemaglutinina",
      "#Neuraminidase",
      "#AntigenicDrift",
      "#AntigenicShift",
      "#Oseltamivir",
      "#Zanamivir",
      "#Baloxavir",
      "#M2",
      "#NS1",
      "#SRAG",
      "#SDRA",
      "#VacinaInfluenza",
      "#Gripe",
      "#RNAnegativo",
      "#CapSnatching",
      "#VirusRespiratorio"
    ]
  },
  "virus_sincicial_respiratorio": {
    "nome": "Vírus Sincicial Respiratório",
    "grupo": "Vírus Respiratórios",
    "agenteCurto": "VSR (RSV)",
    "agente": "Vírus Sincicial Respiratório (RSV), pertencente à família Pneumoviridae, gênero Orthopneumovirus. É a principal causa mundial de bronquiolite e pneumonia viral em lactentes e uma importante causa de infecção respiratória em idosos e imunossuprimidos.",
    "transmissao": "Contato direto com secreções respiratórias, gotículas, fômites e autoinoculação pelas mucosas nasal e ocular.",
    "orgaos": "Epitélio respiratório das vias aéreas superiores e inferiores, bronquíolos, alvéolos e pulmões.",
    "diagnostico": "RT-PCR, testes rápidos de antígeno, imunofluorescência, cultura viral e exames de imagem quando indicados.",
    "laboratorio": "Diagnóstico principalmente molecular. Hemograma geralmente inespecífico. Casos graves podem apresentar hipoxemia e alterações gasométricas.",
    "complicacoes": "Bronquiolite grave, pneumonia, insuficiência respiratória, apneia, atelectasia, infecção bacteriana secundária, exacerbação de asma e DPOC, necessidade de ventilação mecânica e óbito.",
    "sintomas": [
      {
        "nome": "bronquiolite",
        "peso": 5
      },
      {
        "nome": "virus sincicial respiratorio",
        "peso": 5
      },
      {
        "nome": "VSR",
        "peso": 5
      },
      {
        "nome": "sibilancia",
        "peso": 5
      },
      {
        "nome": "lactente menor de dois anos",
        "peso": 5
      },
      {
        "nome": "taquipneia",
        "peso": 4
      },
      {
        "nome": "tiragem intercostal",
        "peso": 4
      },
      {
        "nome": "hipoxemia",
        "peso": 4
      },
      {
        "nome": "apneia",
        "peso": 4
      },
      {
        "nome": "tosse",
        "peso": 3
      },
      {
        "nome": "coriza",
        "peso": 3
      },
      {
        "nome": "febre",
        "peso": 3
      },
      {
        "nome": "estertores",
        "peso": 3
      },
      {
        "nome": "recusa alimentar",
        "peso": 3
      },
      {
        "nome": "desconforto respiratorio",
        "peso": 4
      }
    ],
    "resumo": {
      "Identificação": "O Vírus Sincicial Respiratório (VSR) é a principal causa de bronquiolite e pneumonia viral em lactentes. Também provoca infecções respiratórias importantes em idosos, imunossuprimidos e portadores de doenças cardiopulmonares crônicas. Caracteriza-se por intensa inflamação dos bronquíolos, produção de muco e obstrução das pequenas vias aéreas.",
      "Agente etiológico": "Vírus Sincicial Respiratório humano (RSV), pertencente à família Pneumoviridae, gênero Orthopneumovirus. Existem dois principais subgrupos antigênicos: RSV-A e RSV-B.",
      "Nomenclatura": [
        "RSV deriva do inglês Respiratory Syncytial Virus.",
        "Recebe esse nome pela capacidade de formar sincícios entre células infectadas.",
        "É o principal agente etiológico da bronquiolite viral."
      ],
      "Características microbiológicas": [
        "Família Pneumoviridae.",
        "Gênero Orthopneumovirus.",
        "Vírus envelopado.",
        "RNA fita simples de sentido negativo.",
        "Genoma não segmentado.",
        "Replicação totalmente citoplasmática.",
        "Proteínas F, G e SH presentes no envelope.",
        "Alta instabilidade ambiental devido ao envelope lipídico."
      ],
      "Fatores de virulência": [
        "A proteína G promove adesão ao epitélio respiratório.",
        "A proteína F induz fusão entre células vizinhas formando sincícios.",
        "A proteína NS1 reduz a produção de interferons tipo I.",
        "A proteína NS2 também interfere na resposta antiviral inata.",
        "A intensa produção de muco contribui para obstrução bronquiolar.",
        "A necrose do epitélio ciliado reduz o clearance mucociliar."
      ],
      "Formas de infecção": "A transmissão ocorre por contato direto com secreções respiratórias, gotículas e superfícies contaminadas. Após inoculação nas vias aéreas superiores, o vírus dissemina-se para os bronquíolos, onde desencadeia intensa inflamação, edema e produção de muco.",
      "Epidemiologia e fatores de risco": [
        "Principal causa de bronquiolite em lactentes.",
        "Maior incidência em menores de dois anos.",
        "Prematuridade.",
        "Displasia broncopulmonar.",
        "Cardiopatias congênitas.",
        "Imunossupressão.",
        "Síndrome de Down.",
        "Idosos.",
        "Doença pulmonar crônica.",
        "Circulação predominante durante o inverno."
      ],
      "Patogênese": [
        "Inalação ou contato com secreções respiratórias.",
        "Infecção inicial do epitélio nasal.",
        "Disseminação para bronquíolos.",
        "Replicação viral intracelular.",
        "Formação de sincícios mediada pela proteína F.",
        "Necrose do epitélio respiratório.",
        "Edema intenso da parede bronquiolar.",
        "Produção abundante de muco.",
        "Acúmulo de debris celulares.",
        "Obstrução parcial ou completa dos bronquíolos.",
        "Aprisionamento aéreo e atelectasias.",
        "Hipoxemia e desconforto respiratório."
      ],
      "Órgãos e células afetados": "O VSR infecta principalmente células epiteliais ciliadas da nasofaringe, traqueia, brônquios e bronquíolos. Nos casos graves pode atingir os alvéolos. As principais células envolvidas são células epiteliais respiratórias, pneumócitos, macrófagos alveolares, neutrófilos, eosinófilos, células dendríticas e linfócitos T.",
      "Manifestações clínicas": [
        "O quadro inicia-se como infecção de vias aéreas superiores com coriza, espirros, febre baixa e tosse.",
        "Após alguns dias ocorre progressão para bronquiolite, principalmente em lactentes.",
        "Taquipneia, sibilância difusa, tiragens intercostais e batimento de asas do nariz indicam acometimento das vias aéreas inferiores.",
        "Hipoxemia e dificuldade alimentar são comuns nos casos moderados e graves.",
        "Apneia pode ser a manifestação inicial em prematuros e recém-nascidos pequenos.",
        "Estertores finos e sibilos são frequentes na ausculta pulmonar.",
        "Idosos podem apresentar exacerbação de DPOC e insuficiência cardíaca.",
        "Imunossuprimidos apresentam maior risco de pneumonia extensa e insuficiência respiratória."
      ],
      "Achados para suspeita diagnóstica": [
        "Lactente menor de dois anos.",
        "Bronquiolite.",
        "Primeiro episódio de sibilância.",
        "Taquipneia.",
        "Hipoxemia.",
        "Tiragem intercostal.",
        "Apneia em recém-nascido.",
        "Epidemia sazonal de VSR.",
        "Contato domiciliar com criança infectada.",
        "RT-PCR positivo."
      ],
      "Diagnóstico": [
        "O diagnóstico é predominantemente clínico nos casos típicos de bronquiolite.",
        "RT-PCR em secreção nasofaríngea apresenta maior sensibilidade e especificidade.",
        "Testes rápidos de antígeno podem ser utilizados principalmente em crianças.",
        "Imunofluorescência direta também identifica antígenos virais.",
        "Radiografia de tórax não é necessária rotineiramente, sendo reservada para suspeita de complicações.",
        "Gasometria arterial pode ser indicada nos pacientes com insuficiência respiratória.",
        "Oximetria de pulso é importante para avaliação da gravidade."
      ],
      "Achados histológicos": [
        "Necrose do epitélio bronquiolar.",
        "Descamação das células ciliadas.",
        "Edema intenso da parede bronquiolar.",
        "Infiltrado linfomononuclear.",
        "Rolhas de muco e debris celulares obstruindo bronquíolos.",
        "Formação de sincícios multinucleados."
      ],
      "Lâminas clássicas": [
        "Sincícios multinucleados.",
        "Bronquiolite com obstrução por muco.",
        "Necrose do epitélio bronquiolar.",
        "Edema bronquiolar.",
        "Descamação epitelial."
      ],
      "Alterações laboratoriais": [
        "RT-PCR positivo: confirma a infecção viral.",
        "Teste rápido de antígeno positivo: evidencia proteínas virais respiratórias.",
        "Hipoxemia: resulta da obstrução bronquiolar e da alteração da relação ventilação-perfusão.",
        "Gasometria com retenção de CO₂: indica fadiga respiratória nas formas graves.",
        "Hemograma geralmente normal ou com discreta linfocitose: compatível com infecção viral.",
        "Radiografia com hiperinsuflação pulmonar: decorre do aprisionamento aéreo causado pela obstrução dos bronquíolos.",
        "Atelectasias: resultam da obstrução completa de pequenos bronquíolos por muco e debris celulares."
      ],
      "Complicações": [
        "Bronquiolite grave.",
        "Pneumonia viral.",
        "Atelectasia.",
        "Insuficiência respiratória.",
        "Apneia.",
        "Necessidade de ventilação mecânica.",
        "Infecção bacteriana secundária.",
        "Exacerbação de asma.",
        "Exacerbação de DPOC.",
        "Óbito."
      ],
      "Imunologia": [
        "O RNA viral é reconhecido por TLR3, TLR7, RIG-I e MDA5, desencadeando produção de interferons tipo I.",
        "Macrófagos alveolares e células dendríticas iniciam a resposta imune inata.",
        "Neutrófilos constituem grande parte do infiltrado inflamatório presente na bronquiolite.",
        "Linfócitos T CD8+ eliminam células infectadas.",
        "A resposta Th2 excessiva pode contribuir para hiper-reatividade brônquica e maior produção de muco.",
        "Anticorpos neutralizantes dirigidos principalmente contra a proteína F reduzem reinfecções graves, embora não impeçam novas infecções.",
        "A imunidade após infecção é incompleta, permitindo reinfecções durante toda a vida."
      ],
      "Evasão imune": [
        "A proteína NS1 inibe a produção de interferons tipo I, reduzindo a resposta antiviral inicial.",
        "A proteína NS2 interfere na sinalização intracelular induzida pelos interferons, favorecendo maior replicação viral.",
        "A proteína G atua como um receptor-cebo para quimiocinas, reduzindo o recrutamento eficiente de células inflamatórias.",
        "A proteína F promove fusão célula-célula formando sincícios, permitindo disseminação direta sem necessidade de exposição ao meio extracelular.",
        "A infecção permanece predominantemente restrita ao epitélio respiratório, reduzindo a exposição aos anticorpos circulantes.",
        "A imunidade induzida pelo VSR é incompleta e pouco duradoura, favorecendo reinfecções ao longo da vida.",
        "A elevada variabilidade antigênica da proteína G dificulta o reconhecimento pelos anticorpos neutralizantes.",
        "A resposta inflamatória intensa do hospedeiro contribui significativamente para a obstrução bronquiolar e para a gravidade clínica."
      ],
      "Vigilância, prevenção e controle": [
        "Higienização frequente das mãos constitui a principal medida para interromper a transmissão.",
        "Contato próximo entre lactentes e pessoas com sintomas respiratórios deve ser evitado durante períodos epidêmicos.",
        "Medidas de isolamento por contato são recomendadas em ambiente hospitalar.",
        "A limpeza de brinquedos, superfícies e objetos reduz a transmissão indireta.",
        "Prematuros e crianças de alto risco podem receber imunoprofilaxia com anticorpos monoclonais.",
        "Nirsevimabe é atualmente recomendado para prevenção em lactentes, proporcionando proteção durante a estação do VSR.",
        "Palivizumabe permanece indicado para grupos específicos de alto risco conforme protocolos nacionais.",
        "Vacinas contra o VSR já estão disponíveis para idosos e para gestantes em diversos países, reduzindo doença grave em idosos e protegendo recém-nascidos por transferência transplacentária de anticorpos.",
        "A vigilância epidemiológica monitora sazonalidade, surtos e circulação dos subgrupos RSV-A e RSV-B."
      ],
      "Tratamento": [
        "O tratamento é predominantemente de suporte.",
        "Hidratação adequada, aspiração de secreções nasais e manutenção da oxigenação representam as principais medidas terapêuticas.",
        "Oxigenoterapia está indicada quando ocorre hipoxemia.",
        "Ventilação não invasiva ou ventilação mecânica podem ser necessárias nas formas graves.",
        "Broncodilatadores, corticosteroides e antibióticos não são recomendados rotineiramente, sendo reservados para situações específicas.",
        "Ribavirina possui uso bastante restrito, principalmente em pacientes imunossuprimidos selecionados.",
        "Prematuros e crianças pequenas devem ser monitorados quanto ao risco de apneia e insuficiência respiratória."
      ],
      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana, pois trata-se de um vírus.",
        "A ribavirina apresenta uso limitado e a resistência clínica possui baixa relevância na prática.",
        "Novos antivirais específicos contra o VSR encontram-se em desenvolvimento ou início de utilização clínica.",
        "O principal desafio terapêutico permanece a ausência de antivirais amplamente eficazes para uso rotineiro.",
        "A prevenção por imunização passiva e vacinação representa atualmente a estratégia de maior impacto na redução da doença grave."
      ]
    },
    "diferenciais": [
      [
        "Influenza",
        "Início abrupto com febre alta, mialgia intensa e síndrome gripal predominante; bronquiolite é incomum."
      ],
      [
        "Metapneumovírus",
        "Produz quadro muito semelhante ao VSR, porém costuma acometer crianças um pouco maiores e idosos."
      ],
      [
        "Parainfluenza",
        "Principal agente do crupe, caracterizado por tosse metálica, rouquidão e estridor inspiratório."
      ],
      [
        "Rinovírus",
        "Predomina rinorreia e congestão nasal, geralmente sem bronquiolite grave."
      ],
      [
        "Adenovírus",
        "Frequentemente associado a conjuntivite, faringite exsudativa e febre prolongada."
      ],
      [
        "Asma",
        "Sibilância recorrente sem infecção viral obrigatória e com melhor resposta aos broncodilatadores."
      ],
      [
        "Bronquiolite por bocavírus ou coronavírus",
        "Quadro semelhante, sendo necessária confirmação laboratorial para diferenciação etiológica."
      ]
    ],
    "tags": [
      "#VSR",
      "#VirusSincicialRespiratorio",
      "#RSV",
      "#Bronquiolite",
      "#Pneumoviridae",
      "#Orthopneumovirus",
      "#ProteinaF",
      "#ProteinaG",
      "#NS1",
      "#NS2",
      "#Sincicios",
      "#Lactente",
      "#Prematuro",
      "#Palivizumabe",
      "#Nirsevimabe",
      "#VacinaVSR",
      "#Hipoxemia",
      "#Bronquiolos",
      "#VirusRespiratorio",
      "#PneumoniaViral"
    ]
  },
  "virus_parainfluenza": {
    "nome": "Vírus Parainfluenza",
    "grupo": "Vírus Respiratórios",
    "agenteCurto": "HPIV",
    "agente": "Vírus Parainfluenza Humano (HPIV), pertencente à família Paramyxoviridae, gênero Respirovirus (HPIV-1 e HPIV-3) e Rubulavirus/Orthorubulavirus (HPIV-2 e HPIV-4). É uma das principais causas de laringotraqueíte (crupe), bronquiolite e pneumonia em crianças.",
    "transmissao": "Gotículas respiratórias, contato direto com secreções respiratórias e fômites contaminados.",
    "orgaos": "Epitélio respiratório das vias aéreas superiores e inferiores, especialmente laringe, traqueia, brônquios e bronquíolos.",
    "diagnostico": "RT-PCR, painel molecular para vírus respiratórios, imunofluorescência, testes de antígeno e cultura viral.",
    "laboratorio": "Hemograma geralmente inespecífico. Diagnóstico realizado principalmente por RT-PCR ou painel molecular respiratório.",
    "complicacoes": "Crupe grave, bronquiolite, pneumonia, insuficiência respiratória, apneia, exacerbação de asma, infecção bacteriana secundária e óbito em imunossuprimidos.",
    "sintomas": [
      {
        "nome": "crupe",
        "peso": 5
      },
      {
        "nome": "laringotraqueite",
        "peso": 5
      },
      {
        "nome": "tosse metalica",
        "peso": 5
      },
      {
        "nome": "estridor inspiratorio",
        "peso": 5
      },
      {
        "nome": "rouquidao",
        "peso": 5
      },
      {
        "nome": "virus parainfluenza",
        "peso": 5
      },
      {
        "nome": "HPIV",
        "peso": 5
      },
      {
        "nome": "febre",
        "peso": 3
      },
      {
        "nome": "coriza",
        "peso": 3
      },
      {
        "nome": "tosse",
        "peso": 3
      },
      {
        "nome": "dispneia",
        "peso": 4
      },
      {
        "nome": "tiragem",
        "peso": 4
      },
      {
        "nome": "sibilancia",
        "peso": 3
      },
      {
        "nome": "bronquiolite",
        "peso": 3
      },
      {
        "nome": "pneumonia",
        "peso": 3
      }
    ],
    "resumo": {
      "Identificação": "Os vírus Parainfluenza humano (HPIV) constituem importante causa de infecções respiratórias, principalmente em crianças pequenas. São os principais agentes etiológicos da laringotraqueíte viral (crupe), caracterizada por tosse metálica, rouquidão e estridor inspiratório. Também podem causar bronquiolite e pneumonia.",
      "Agente etiológico": "Vírus Parainfluenza Humano tipos 1, 2, 3 e 4 (HPIV-1, HPIV-2, HPIV-3 e HPIV-4), pertencentes à família Paramyxoviridae.",
      "Nomenclatura": [
        "HPIV significa Human Parainfluenza Virus.",
        "HPIV-1 e HPIV-2 são as principais causas de crupe.",
        "HPIV-3 associa-se mais frequentemente à bronquiolite e pneumonia.",
        "HPIV-4 geralmente provoca doença mais leve."
      ],
      "Características microbiológicas": [
        "Família Paramyxoviridae.",
        "Vírus envelopado.",
        "RNA fita simples de sentido negativo.",
        "Genoma não segmentado.",
        "Replicação citoplasmática.",
        "Proteínas HN (hemaglutinina-neuraminidase) e F presentes no envelope.",
        "Instável fora do organismo devido ao envelope lipídico."
      ],
      "Fatores de virulência": [
        "A proteína HN promove adesão ao ácido siálico das células respiratórias.",
        "A proteína F promove fusão entre células vizinhas formando sincícios.",
        "A proteína F também facilita entrada do vírus na célula hospedeira.",
        "A destruição do epitélio respiratório reduz o clearance mucociliar.",
        "A intensa resposta inflamatória produz edema subglótico característico do crupe.",
        "A produção de muco favorece obstrução das vias aéreas."
      ],
      "Formas de infecção": "A transmissão ocorre por gotículas respiratórias, secreções contaminadas e contato com superfícies. Após infecção inicial da nasofaringe, o vírus dissemina-se para laringe, traqueia e brônquios, produzindo inflamação local.",
      "Epidemiologia e fatores de risco": [
        "Principal causa viral de crupe.",
        "Maior incidência entre 6 meses e 5 anos.",
        "HPIV-1 causa epidemias bienais no outono.",
        "HPIV-2 produz surtos menores.",
        "HPIV-3 circula durante praticamente todo o ano.",
        "Prematuridade.",
        "Imunossupressão.",
        "Doença pulmonar crônica.",
        "Cardiopatias congênitas."
      ],
      "Patogênese": [
        "Inalação de partículas virais.",
        "Infecção inicial da mucosa respiratória.",
        "Replicação no epitélio respiratório.",
        "Disseminação para laringe, traqueia e brônquios.",
        "Formação de sincícios pela proteína F.",
        "Necrose do epitélio respiratório.",
        "Edema subglótico importante.",
        "Produção de muco.",
        "Estreitamento das vias aéreas superiores.",
        "Estridor inspiratório e tosse metálica característicos do crupe."
      ],
      "Órgãos e células afetados": "Os vírus Parainfluenza infectam principalmente células epiteliais ciliadas da nasofaringe, laringe, traqueia, brônquios e bronquíolos. Nos casos graves podem atingir o parênquima pulmonar. Participam da resposta imune células epiteliais respiratórias, macrófagos alveolares, células dendríticas, neutrófilos, linfócitos T e células NK.",
      "Manifestações clínicas": [
        "A infecção inicia-se com coriza, febre baixa, tosse e odinofagia.",
        "O crupe caracteriza-se por tosse metálica ('tosse de cachorro'), rouquidão e estridor inspiratório.",
        "Os sintomas geralmente pioram à noite devido ao aumento do edema subglótico.",
        "Casos moderados apresentam tiragem intercostal, taquipneia e desconforto respiratório.",
        "HPIV-3 frequentemente causa bronquiolite e pneumonia, principalmente em lactentes.",
        "Sibilância pode ocorrer quando há acometimento das vias aéreas inferiores.",
        "Em adultos imunocompetentes a doença costuma ser autolimitada.",
        "Imunossuprimidos apresentam maior risco de pneumonia grave e insuficiência respiratória."
      ],
      "Achados para suspeita diagnóstica": [
        "Tosse metálica.",
        "Estridor inspiratório.",
        "Rouquidão.",
        "Crupe.",
        "Piora noturna dos sintomas.",
        "Lactente ou pré-escolar.",
        "Edema subglótico.",
        "RT-PCR positivo.",
        "Bronquiolite por HPIV-3.",
        "Sazonalidade compatível."
      ],
      "Diagnóstico": [
        "O diagnóstico do crupe é predominantemente clínico.",
        "RT-PCR em secreção respiratória constitui o método laboratorial mais sensível.",
        "Painéis moleculares respiratórios identificam simultaneamente diversos vírus respiratórios.",
        "Imunofluorescência direta pode detectar antígenos virais.",
        "Radiografia cervical pode demonstrar estreitamento subglótico (sinal da torre ou steeple sign), embora não seja necessária rotineiramente.",
        "Radiografia de tórax é reservada para suspeita de pneumonia ou complicações.",
        "Oximetria de pulso auxilia na avaliação da gravidade."
      ],
      "Achados histológicos": [
        "Necrose do epitélio respiratório.",
        "Edema subglótico.",
        "Descamação das células ciliadas.",
        "Infiltrado inflamatório mononuclear.",
        "Formação de sincícios.",
        "Bronquiolite nas infecções por HPIV-3."
      ],
      "Lâminas clássicas": [
        "Sincícios multinucleados.",
        "Edema subglótico.",
        "Necrose do epitélio respiratório.",
        "Bronquiolite viral.",
        "Descamação epitelial."
      ],
      "Alterações laboratoriais": [
        "RT-PCR positivo: confirma a infecção pelo vírus Parainfluenza.",
        "Hemograma geralmente normal ou discretamente alterado: compatível com infecção viral.",
        "Hipoxemia: indica acometimento importante das vias aéreas inferiores ou insuficiência respiratória.",
        "Gasometria com retenção de CO₂: evidencia fadiga respiratória nos casos graves.",
        "Radiografia cervical com estreitamento subglótico (steeple sign): representa edema da região subglótica característico do crupe.",
        "Radiografia de tórax pode mostrar hiperinsuflação ou infiltrados quando há bronquiolite ou pneumonia."
      ],
      "Complicações": [
        "Crupe grave.",
        "Obstrução aguda das vias aéreas.",
        "Bronquiolite.",
        "Pneumonia viral.",
        "Insuficiência respiratória.",
        "Apneia.",
        "Atelectasia.",
        "Infecção bacteriana secundária.",
        "Exacerbação de asma.",
        "Necessidade de ventilação mecânica.",
        "Óbito em pacientes imunossuprimidos."
      ],
      "Imunologia": [
        "O RNA viral é reconhecido por TLR3, TLR7, RIG-I e MDA5, induzindo produção de interferons tipo I.",
        "Macrófagos e células dendríticas iniciam a resposta imune inata.",
        "Células NK participam da destruição precoce das células infectadas.",
        "Linfócitos T CD8+ eliminam células infectadas pelo vírus.",
        "Linfócitos T CD4+ estimulam produção de anticorpos neutralizantes.",
        "Anticorpos dirigidos principalmente contra as proteínas HN e F reduzem a gravidade das reinfecções.",
        "A imunidade é incompleta, permitindo novas infecções durante a vida."
      ],
      "Evasão imune": [
        "A proteína C interfere na produção e na sinalização dos interferons tipo I, reduzindo a resposta antiviral inicial.",
        "A proteína V bloqueia vias de sinalização intracelular induzidas pelos interferons, favorecendo maior replicação viral.",
        "A proteína F promove fusão entre células vizinhas formando sincícios, permitindo disseminação direta sem necessidade de exposição ao meio extracelular.",
        "A replicação permanece predominantemente restrita ao epitélio respiratório, reduzindo a exposição aos anticorpos circulantes.",
        "A resposta inflamatória local contribui significativamente para o edema subglótico característico do crupe.",
        "A imunidade adquirida é incompleta, permitindo reinfecções ao longo da vida.",
        "Existem quatro sorotipos com imunidade cruzada limitada, favorecendo novas infecções por diferentes tipos.",
        "A destruição do epitélio ciliado favorece infecções bacterianas secundárias."
      ],
      "Vigilância, prevenção e controle": [
        "Higienização frequente das mãos reduz significativamente a transmissão.",
        "Etiqueta respiratória e isolamento de pacientes sintomáticos diminuem a disseminação viral.",
        "Limpeza de superfícies e brinquedos é importante em creches e enfermarias pediátricas.",
        "Evitar contato próximo entre crianças doentes e lactentes durante surtos reduz a transmissão.",
        "Não existe vacina licenciada para prevenção do vírus Parainfluenza.",
        "Não há imunoprofilaxia passiva disponível para uso rotineiro.",
        "A vigilância epidemiológica monitora sazonalidade e circulação dos diferentes sorotipos.",
        "O diagnóstico precoce evita uso desnecessário de antibióticos e orienta medidas de isolamento."
      ],
      "Tratamento": [
        "O tratamento é predominantemente de suporte.",
        "Casos leves recebem hidratação, controle da febre e observação clínica.",
        "No crupe moderado ou grave recomenda-se dexametasona por via oral, intramuscular ou intravenosa.",
        "Nebulização com adrenalina é indicada quando há estridor importante em repouso ou desconforto respiratório significativo.",
        "Oxigenoterapia deve ser instituída nos pacientes com hipoxemia.",
        "Bronquiolite e pneumonia recebem suporte semelhante ao utilizado para outras infecções virais respiratórias.",
        "Não existem antivirais específicos aprovados para tratamento rotineiro da infecção por Parainfluenza.",
        "Pacientes graves podem necessitar de ventilação mecânica e suporte intensivo."
      ],
      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana por tratar-se de um vírus.",
        "Como não há antivirais específicos amplamente utilizados, resistência antiviral possui pouca relevância clínica atualmente.",
        "Novos antivirais e anticorpos monoclonais encontram-se em investigação.",
        "O tratamento permanece baseado principalmente em medidas de suporte e controle da obstrução das vias aéreas.",
        "O uso racional de antibióticos evita seleção de bactérias resistentes em infecções virais."
      ]
    },
    "diferenciais": [
      [
        "Vírus Sincicial Respiratório",
        "Principal causa de bronquiolite em lactentes, com sibilância predominante e menor acometimento laríngeo."
      ],
      [
        "Influenza",
        "Início abrupto com febre alta, mialgia intensa e síndrome gripal sistêmica, diferentemente do crupe."
      ],
      [
        "Metapneumovírus",
        "Pode causar bronquiolite semelhante ao VSR, porém o crupe é menos frequente."
      ],
      [
        "Adenovírus",
        "Frequentemente provoca faringite exsudativa e conjuntivite, além de febre mais prolongada."
      ],
      [
        "Epiglotite",
        "Evolui com disfagia, sialorreia, voz abafada e ausência de tosse metálica, constituindo emergência médica."
      ],
      [
        "Laringite bacteriana",
        "Apresenta toxemia importante, febre elevada e secreção purulenta nas vias aéreas."
      ],
      [
        "Aspiração de corpo estranho",
        "Instalação súbita de estridor sem pródromos infecciosos, geralmente após episódio de engasgo."
      ]
    ],
    "tags": [
      "#Parainfluenza",
      "#HPIV",
      "#Crupe",
      "#Laringotraqueite",
      "#TosseMetalica",
      "#Estridor",
      "#Rouquidao",
      "#Paramyxoviridae",
      "#ProteinaF",
      "#ProteinaHN",
      "#Sincicios",
      "#Bronquiolite",
      "#PneumoniaViral",
      "#Dexametasona",
      "#AdrenalinaNebulizada",
      "#SteepleSign",
      "#VirusRespiratorio",
      "#Lactente",
      "#PreEscolar",
      "#ObstrucaoSubglotica"
    ]
  },
  "metapneumovirus_humano": {
    "nome": "Metapneumovírus Humano",
    "grupo": "Vírus Respiratórios",
    "agenteCurto": "hMPV",
    "agente": "Metapneumovírus Humano (hMPV), pertencente à família Pneumoviridae, gênero Metapneumovirus. É importante causa de bronquiolite, pneumonia e exacerbações de doenças respiratórias em crianças, idosos e imunossuprimidos.",
    "transmissao": "Gotículas respiratórias, contato direto com secreções respiratórias e fômites contaminados.",
    "orgaos": "Epitélio respiratório das vias aéreas superiores e inferiores, bronquíolos, alvéolos e pulmões.",
    "diagnostico": "RT-PCR, painel molecular para vírus respiratórios, imunofluorescência, testes de antígeno e cultura viral.",
    "laboratorio": "Hemograma geralmente inespecífico. Diagnóstico principalmente molecular por RT-PCR.",
    "complicacoes": "Bronquiolite, pneumonia viral, insuficiência respiratória, exacerbação de asma e DPOC, atelectasia, necessidade de ventilação mecânica e óbito em pacientes vulneráveis.",
    "sintomas": [
      {
        "nome": "metapneumovirus humano",
        "peso": 5
      },
      {
        "nome": "hMPV",
        "peso": 5
      },
      {
        "nome": "bronquiolite",
        "peso": 5
      },
      {
        "nome": "pneumonia viral",
        "peso": 5
      },
      {
        "nome": "sibilancia",
        "peso": 4
      },
      {
        "nome": "tosse",
        "peso": 4
      },
      {
        "nome": "taquipneia",
        "peso": 4
      },
      {
        "nome": "hipoxemia",
        "peso": 4
      },
      {
        "nome": "febre",
        "peso": 3
      },
      {
        "nome": "coriza",
        "peso": 3
      },
      {
        "nome": "dispneia",
        "peso": 3
      },
      {
        "nome": "tiragem intercostal",
        "peso": 3
      },
      {
        "nome": "estertores",
        "peso": 3
      },
      {
        "nome": "recusa alimentar",
        "peso": 2
      },
      {
        "nome": "fadiga",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "O Metapneumovírus Humano (hMPV) é um importante vírus respiratório descoberto em 2001. Produz quadro clínico semelhante ao VSR, sendo causa frequente de bronquiolite, pneumonia e exacerbações de doenças respiratórias crônicas. Acomete principalmente crianças pequenas, idosos e imunossuprimidos.",
      "Agente etiológico": "Metapneumovírus Humano (Human Metapneumovirus - hMPV), pertencente à família Pneumoviridae, gênero Metapneumovirus.",
      "Nomenclatura": [
        "hMPV significa Human Metapneumovirus.",
        "Pertence à mesma família do Vírus Sincicial Respiratório.",
        "Existem dois principais grupos genéticos (A e B), subdivididos em diferentes linhagens."
      ],
      "Características microbiológicas": [
        "Família Pneumoviridae.",
        "Gênero Metapneumovirus.",
        "Vírus envelopado.",
        "RNA fita simples de sentido negativo.",
        "Genoma não segmentado.",
        "Replicação citoplasmática.",
        "Possui proteínas F, G e SH.",
        "Elevada sensibilidade à dessecação e aos desinfetantes devido ao envelope lipídico."
      ],
      "Fatores de virulência": [
        "A proteína F promove fusão viral e formação de sincícios.",
        "A proteína G participa da adesão às células respiratórias.",
        "A proteína SH modula a resposta inflamatória do hospedeiro.",
        "A destruição do epitélio respiratório reduz o clearance mucociliar.",
        "A intensa resposta inflamatória favorece obstrução bronquiolar.",
        "A replicação viral leva à necrose das células ciliadas."
      ],
      "Formas de infecção": "A transmissão ocorre por gotículas respiratórias, secreções contaminadas e contato direto. Após infecção inicial da nasofaringe, o vírus dissemina-se para as vias aéreas inferiores, causando inflamação bronquiolar e pulmonar.",
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência em crianças menores de cinco anos.",
        "Quase todos os indivíduos são infectados na infância.",
        "Idosos apresentam maior risco de doença grave.",
        "Imunossuprimidos apresentam maior morbidade.",
        "Pacientes com asma e DPOC apresentam exacerbações frequentes.",
        "Circulação predominante no final do inverno e início da primavera.",
        "Coinfecções com outros vírus respiratórios podem ocorrer."
      ],
      "Patogênese": [
        "Inalação de partículas virais.",
        "Infecção do epitélio respiratório superior.",
        "Replicação citoplasmática.",
        "Disseminação para bronquíolos.",
        "Formação de sincícios mediada pela proteína F.",
        "Necrose do epitélio ciliado.",
        "Edema bronquiolar.",
        "Produção aumentada de muco.",
        "Obstrução parcial dos bronquíolos.",
        "Hipoxemia por alteração da ventilação-perfusão."
      ],
      "Órgãos e células afetados": "O metapneumovírus humano infecta principalmente células epiteliais ciliadas da nasofaringe, brônquios, bronquíolos e alvéolos. As principais células envolvidas na resposta imune incluem macrófagos alveolares, células dendríticas, neutrófilos, células NK, linfócitos T CD4+, linfócitos T CD8+ e pneumócitos.",
      "Manifestações clínicas": [
        "A infecção inicia-se com coriza, congestão nasal, febre baixa e tosse.",
        "A progressão para as vias aéreas inferiores pode causar bronquiolite e pneumonia.",
        "Sibilância é frequente, principalmente em lactentes.",
        "Taquipneia, tiragens intercostais e hipoxemia indicam acometimento pulmonar importante.",
        "Estertores finos podem ser observados na ausculta pulmonar.",
        "Crianças pequenas podem apresentar dificuldade alimentar e irritabilidade.",
        "Idosos frequentemente evoluem com pneumonia ou exacerbação de DPOC e insuficiência cardíaca.",
        "Pacientes imunossuprimidos apresentam maior risco de insuficiência respiratória grave."
      ],
      "Achados para suspeita diagnóstica": [
        "Bronquiolite em lactente.",
        "Pneumonia viral.",
        "Sibilância recorrente durante período sazonal.",
        "RT-PCR positivo para hMPV.",
        "Hipoxemia.",
        "Taquipneia.",
        "Coinfecção viral.",
        "Idoso com exacerbação respiratória.",
        "Imunossupressão.",
        "Quadro semelhante ao VSR."
      ],
      "Diagnóstico": [
        "O RT-PCR em secreção respiratória constitui o método diagnóstico de maior sensibilidade.",
        "Painéis moleculares respiratórios identificam simultaneamente o hMPV e outros vírus respiratórios.",
        "Imunofluorescência pode detectar antígenos virais em secreções respiratórias.",
        "A cultura viral possui utilização principalmente em pesquisa.",
        "Radiografia de tórax auxilia na avaliação de pneumonia e complicações.",
        "Oximetria de pulso é importante para avaliação da gravidade clínica.",
        "Gasometria arterial pode ser necessária nos pacientes com insuficiência respiratória."
      ],
      "Achados histológicos": [
        "Necrose do epitélio respiratório.",
        "Descamação das células ciliadas.",
        "Bronquiolite com edema da parede bronquiolar.",
        "Infiltrado inflamatório mononuclear.",
        "Formação de sincícios.",
        "Dano alveolar difuso nos casos graves."
      ],
      "Lâminas clássicas": [
        "Sincícios multinucleados.",
        "Bronquiolite viral.",
        "Necrose do epitélio respiratório.",
        "Edema bronquiolar.",
        "Pneumonia intersticial viral."
      ],
      "Alterações laboratoriais": [
        "RT-PCR positivo: confirma a infecção pelo metapneumovírus.",
        "Hemograma geralmente normal ou discretamente alterado: compatível com infecção viral.",
        "Hipoxemia: consequência da obstrução bronquiolar e do acometimento pulmonar.",
        "Gasometria com retenção de CO₂: indica insuficiência respiratória grave.",
        "Radiografia de tórax com hiperinsuflação: resulta do aprisionamento aéreo provocado pela bronquiolite.",
        "Infiltrados intersticiais ou peribrônquicos: refletem inflamação viral do parênquima pulmonar."
      ],
      "Complicações": [
        "Bronquiolite grave.",
        "Pneumonia viral.",
        "Insuficiência respiratória.",
        "Atelectasia.",
        "Apneia.",
        "Exacerbação de asma.",
        "Exacerbação de DPOC.",
        "Necessidade de ventilação mecânica.",
        "Infecção bacteriana secundária.",
        "Óbito."
      ],
      "Imunologia": [
        "O RNA viral é reconhecido por TLR3, TLR7, RIG-I e MDA5, induzindo produção de interferons tipo I.",
        "Macrófagos alveolares iniciam a resposta inflamatória produzindo TNF-α, IL-1β e IL-6.",
        "Neutrófilos participam intensamente da bronquiolite e da obstrução das pequenas vias aéreas.",
        "Linfócitos T CD8+ eliminam células infectadas.",
        "Linfócitos T CD4+ auxiliam na produção de anticorpos neutralizantes.",
        "Anticorpos dirigidos principalmente contra a proteína F reduzem a gravidade das reinfecções.",
        "A imunidade adquirida é parcial, permitindo múltiplas reinfecções durante a vida."
      ],
      "Evasão imune": [
        "A proteína G interfere na quimiotaxia de leucócitos, reduzindo o recrutamento inicial de células inflamatórias.",
        "A proteína SH modula a ativação dos macrófagos e reduz parte da resposta inflamatória antiviral.",
        "A proteína F promove fusão entre células adjacentes, formando sincícios que permitem disseminação viral direta sem exposição ao meio extracelular.",
        "A replicação intracelular protege temporariamente o vírus da ação dos anticorpos neutralizantes.",
        "A resposta de interferons tipo I é parcialmente inibida durante a infecção, favorecendo maior replicação viral.",
        "A imunidade gerada após a infecção é incompleta e pouco duradoura, permitindo reinfecções frequentes ao longo da vida.",
        "A variabilidade genética entre os grupos A e B reduz parcialmente a proteção conferida por infecções prévias.",
        "Grande parte da obstrução bronquiolar resulta da resposta inflamatória do hospedeiro, e não apenas do efeito citopático viral."
      ],
      "Vigilância, prevenção e controle": [
        "Higienização frequente das mãos reduz significativamente a transmissão.",
        "Etiqueta respiratória e isolamento de pacientes sintomáticos diminuem a disseminação viral.",
        "Limpeza de brinquedos, superfícies e equipamentos reduz a transmissão indireta em creches e hospitais.",
        "Pacientes hospitalizados devem permanecer sob precauções de contato e gotículas.",
        "Não existe vacina licenciada para uso rotineiro contra o metapneumovírus humano.",
        "Também não há imunoprofilaxia passiva aprovada semelhante ao palivizumabe para VSR.",
        "A vigilância epidemiológica monitora circulação sazonal e coinfecções com outros vírus respiratórios.",
        "O diagnóstico molecular permite melhor monitoramento epidemiológico e redução do uso desnecessário de antibióticos."
      ],
      "Tratamento": [
        "O tratamento é predominantemente de suporte.",
        "Hidratação adequada, lavagem nasal e controle da febre constituem as principais medidas nos casos leves.",
        "Oxigenoterapia está indicada quando ocorre hipoxemia.",
        "Ventilação não invasiva ou ventilação mecânica podem ser necessárias nas formas graves.",
        "Broncodilatadores podem ser utilizados apenas em pacientes selecionados com broncoespasmo importante.",
        "Corticosteroides não são recomendados rotineiramente, exceto quando houver outra indicação clínica, como exacerbação de asma.",
        "Não existem antivirais específicos aprovados para uso rotineiro contra o metapneumovírus humano.",
        "Pacientes imunossuprimidos ou com insuficiência respiratória necessitam de monitorização intensiva."
      ],
      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana por tratar-se de um vírus.",
        "Como não há antivirais específicos aprovados para tratamento rotineiro, resistência antiviral possui pouca relevância clínica.",
        "Estudos envolvendo anticorpos monoclonais e antivirais específicos ainda estão em desenvolvimento.",
        "O principal tratamento permanece baseado em medidas de suporte clínico.",
        "O uso racional de antibióticos evita seleção de bactérias resistentes durante infecções virais."
      ]
    },
    "diferenciais": [
      [
        "Vírus Sincicial Respiratório",
        "Principal causa de bronquiolite em lactentes; quadro muito semelhante, porém geralmente acomete crianças mais jovens e possui maior frequência de apneia."
      ],
      [
        "Parainfluenza",
        "Principal agente do crupe, caracterizado por tosse metálica, rouquidão e estridor inspiratório."
      ],
      [
        "Influenza",
        "Início abrupto, febre alta e mialgia intensa predominam sobre bronquiolite."
      ],
      [
        "Rinovírus",
        "Predomina rinorreia e congestão nasal, com menor acometimento das vias aéreas inferiores."
      ],
      [
        "Adenovírus",
        "Frequentemente associado à conjuntivite e faringite exsudativa, além de febre prolongada."
      ],
      [
        "Coronavírus",
        "Pode produzir pneumonia viral semelhante, sendo necessária confirmação laboratorial por RT-PCR."
      ],
      [
        "Asma",
        "Apresenta episódios recorrentes de broncoespasmo sem infecção viral obrigatória e melhor resposta aos broncodilatadores."
      ]
    ],
    "tags": [
      "#Metapneumovirus",
      "#hMPV",
      "#Pneumoviridae",
      "#Bronquiolite",
      "#PneumoniaViral",
      "#VirusRespiratorio",
      "#ProteinaF",
      "#ProteinaG",
      "#ProteinaSH",
      "#Sincicios",
      "#Lactente",
      "#Idoso",
      "#Imunossuprimido",
      "#Hipoxemia",
      "#RTPCR",
      "#Bronquiolos",
      "#VentilacaoMecanica",
      "#Asma",
      "#DPOC",
      "#InfeccaoRespiratoria"
    ]
  },
  "coronavirus": {
    "nome": "Coronavírus",
    "grupo": "Vírus Respiratórios",
    "agenteCurto": "Coronavírus Humanos",
    "agente": "Coronavírus humanos pertencentes à família Coronaviridae, subfamília Orthocoronavirinae. Incluem os coronavírus sazonais (229E, NL63, OC43 e HKU1) e os altamente patogênicos SARS-CoV, MERS-CoV e SARS-CoV-2.",
    "transmissao": "Gotículas respiratórias, aerossóis, contato direto com secreções respiratórias e fômites contaminados.",
    "orgaos": "Epitélio respiratório das vias aéreas superiores e inferiores, pulmões e, nos vírus altamente patogênicos, diversos órgãos extrapulmonares.",
    "diagnostico": "RT-PCR, testes rápidos de antígeno, sorologia em situações específicas, painel molecular respiratório e exames de imagem.",
    "laboratorio": "Linfopenia, elevação de PCR, LDH, ferritina, D-dímero e transaminases podem ocorrer, principalmente nas formas graves.",
    "complicacoes": "Pneumonia viral, insuficiência respiratória, SDRA, tromboembolismo, miocardite, encefalite, insuficiência renal aguda, sepse e óbito.",
    "sintomas": [
      {
        "nome": "coronavirus",
        "peso": 5
      },
      {
        "nome": "SARS-CoV-2",
        "peso": 5
      },
      {
        "nome": "COVID-19",
        "peso": 5
      },
      {
        "nome": "anosmia",
        "peso": 5
      },
      {
        "nome": "ageusia",
        "peso": 5
      },
      {
        "nome": "pneumonia viral",
        "peso": 5
      },
      {
        "nome": "febre",
        "peso": 4
      },
      {
        "nome": "tosse",
        "peso": 4
      },
      {
        "nome": "dispneia",
        "peso": 4
      },
      {
        "nome": "hipoxemia",
        "peso": 4
      },
      {
        "nome": "dor de garganta",
        "peso": 3
      },
      {
        "nome": "coriza",
        "peso": 3
      },
      {
        "nome": "cefaleia",
        "peso": 3
      },
      {
        "nome": "fadiga",
        "peso": 3
      },
      {
        "nome": "mialgia",
        "peso": 3
      }
    ],
    "resumo": {
      "Identificação": "Os coronavírus humanos causam infecções respiratórias que variam desde resfriados comuns até pneumonias graves. Os coronavírus sazonais geralmente provocam doença leve, enquanto SARS-CoV, MERS-CoV e principalmente SARS-CoV-2 podem causar síndrome respiratória aguda grave e acometimento multissistêmico.",
      "Agente etiológico": "Coronavírus pertencentes à família Coronaviridae, incluindo HCoV-229E, HCoV-NL63, HCoV-OC43, HCoV-HKU1, SARS-CoV, MERS-CoV e SARS-CoV-2.",
      "Nomenclatura": [
        "Corona refere-se ao aspecto de coroa formado pelas proteínas Spike na superfície viral.",
        "SARS significa Severe Acute Respiratory Syndrome.",
        "MERS significa Middle East Respiratory Syndrome.",
        "COVID-19 corresponde à doença causada pelo SARS-CoV-2."
      ],
      "Características microbiológicas": [
        "Família Coronaviridae.",
        "Vírus envelopado.",
        "RNA fita simples de sentido positivo.",
        "Maior genoma conhecido entre os vírus de RNA.",
        "Replicação citoplasmática.",
        "Proteínas estruturais Spike (S), Membrana (M), Envelope (E) e Nucleocapsídeo (N).",
        "Possui atividade de proofreading pela exonuclease viral, reduzindo a taxa de mutações em comparação com outros vírus de RNA."
      ],
      "Fatores de virulência": [
        "A proteína Spike medeia ligação ao receptor celular e entrada viral.",
        "A proteína S do SARS-CoV-2 liga-se principalmente ao receptor ACE2.",
        "Proteases celulares como TMPRSS2 facilitam a fusão viral.",
        "Proteínas não estruturais inibem a produção de interferons tipo I.",
        "Elevada eficiência de replicação favorece alta carga viral inicial.",
        "Resposta inflamatória exacerbada participa da lesão pulmonar grave."
      ],
      "Formas de infecção": "A transmissão ocorre principalmente por gotículas respiratórias, aerossóis e contato com secreções contaminadas. Após atingir o epitélio respiratório, o vírus replica-se inicialmente nas vias aéreas superiores e pode disseminar-se para os pulmões e outros órgãos.",
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Coronavírus sazonais circulam anualmente.",
        "SARS-CoV-2 tornou-se pandêmico em 2020.",
        "Maior risco em idosos.",
        "Obesidade.",
        "Diabetes mellitus.",
        "Cardiopatias.",
        "Doença pulmonar crônica.",
        "Imunossupressão.",
        "Doença renal crônica.",
        "Gestação."
      ],
      "Patogênese": [
        "Inalação de partículas virais.",
        "Ligação da proteína Spike aos receptores celulares.",
        "Entrada viral mediada por fusão de membranas.",
        "Liberação do RNA viral no citoplasma.",
        "Síntese das proteínas virais.",
        "Replicação do RNA.",
        "Montagem de novos vírions.",
        "Liberação por exocitose.",
        "Lesão do epitélio respiratório.",
        "Resposta inflamatória local e sistêmica.",
        "Nos casos graves ocorre dano alveolar difuso, endoteliopatia e microtrombose."
      ],
      "Órgãos e células afetados": "Os coronavírus infectam principalmente células epiteliais ciliadas da nasofaringe, traqueia, brônquios, bronquíolos e pneumócitos tipo II. Nas formas graves, especialmente por SARS-CoV-2, ocorre acometimento do endotélio vascular, coração, rins, intestino, sistema nervoso central e diversos outros órgãos. Participam da resposta imune macrófagos, células dendríticas, neutrófilos, linfócitos T CD4+, T CD8+, células NK e células endoteliais.",
      "Manifestações clínicas": [
        "As infecções por coronavírus sazonais geralmente produzem resfriado comum com coriza, congestão nasal, tosse e febre baixa.",
        "SARS-CoV-2 pode causar febre, tosse seca, fadiga, cefaleia, mialgia e dor de garganta.",
        "Anosmia e ageusia são manifestações relativamente características da COVID-19.",
        "Dispneia e hipoxemia indicam acometimento pulmonar importante.",
        "Pneumonia viral pode evoluir para síndrome respiratória aguda grave (SRAG).",
        "Diarreia, náuseas e dor abdominal ocorrem em parte dos pacientes devido ao acometimento gastrointestinal.",
        "Pacientes idosos e imunossuprimidos apresentam maior risco de insuficiência respiratória e complicações sistêmicas.",
        "Alguns pacientes desenvolvem manifestações cardiovasculares, neurológicas, renais e tromboembólicas."
      ],
      "Achados para suspeita diagnóstica": [
        "Síndrome gripal durante circulação comunitária.",
        "Anosmia.",
        "Ageusia.",
        "Contato com caso confirmado.",
        "Hipoxemia.",
        "Dispneia progressiva.",
        "Pneumonia bilateral.",
        "Linfopenia.",
        "RT-PCR positivo.",
        "Teste rápido de antígeno positivo."
      ],
      "Diagnóstico": [
        "RT-PCR em secreção respiratória constitui o padrão-ouro para confirmação da infecção aguda.",
        "Testes rápidos de antígeno permitem diagnóstico rápido, principalmente nos primeiros dias de sintomas.",
        "Painéis moleculares respiratórios identificam simultaneamente coronavírus e outros vírus respiratórios.",
        "Sorologia possui maior utilidade para avaliação de infecção prévia e estudos epidemiológicos.",
        "Radiografia e tomografia computadorizada de tórax auxiliam na avaliação da extensão do acometimento pulmonar.",
        "Oximetria de pulso é fundamental para estratificação da gravidade.",
        "Gasometria arterial pode ser necessária em pacientes com insuficiência respiratória."
      ],
      "Achados histológicos": [
        "Dano alveolar difuso.",
        "Membranas hialinas.",
        "Pneumonia intersticial viral.",
        "Edema alveolar.",
        "Infiltrado inflamatório mononuclear.",
        "Microtrombose vascular.",
        "Endotelite."
      ],
      "Lâminas clássicas": [
        "Dano alveolar difuso.",
        "Membranas hialinas.",
        "Pneumonia intersticial.",
        "Microtrombos pulmonares.",
        "Endotelite."
      ],
      "Alterações laboratoriais": [
        "Linfopenia: resulta da intensa resposta inflamatória e da redistribuição dos linfócitos.",
        "PCR elevada: indica inflamação sistêmica.",
        "Ferritina elevada: reflete intensa ativação inflamatória.",
        "D-dímero elevado: evidencia ativação da coagulação e maior risco tromboembólico.",
        "LDH elevada: representa dano tecidual, especialmente pulmonar.",
        "Transaminases discretamente elevadas: refletem inflamação sistêmica ou acometimento hepático.",
        "Hipoxemia: indica comprometimento importante da troca gasosa.",
        "RT-PCR positivo: confirma a presença do RNA viral."
      ],
      "Complicações": [
        "Pneumonia viral.",
        "Síndrome respiratória aguda grave (SRAG).",
        "Síndrome do desconforto respiratório agudo (SDRA).",
        "Insuficiência respiratória.",
        "Tromboembolismo venoso.",
        "Microtrombose sistêmica.",
        "Miocardite.",
        "Pericardite.",
        "Insuficiência renal aguda.",
        "Encefalite.",
        "Acidente vascular cerebral.",
        "Sepse.",
        "COVID longa.",
        "Óbito."
      ],
      "Imunologia": [
        "O RNA viral é reconhecido por TLR3, TLR7, RIG-I e MDA5, desencadeando produção de interferons tipo I.",
        "Macrófagos e células dendríticas iniciam a resposta inflamatória produzindo IL-1β, IL-6 e TNF-α.",
        "Células NK participam do controle precoce da infecção.",
        "Linfócitos T CD8+ eliminam células infectadas.",
        "Linfócitos T CD4+ coordenam a resposta adaptativa e estimulam a produção de anticorpos.",
        "Anticorpos neutralizantes dirigidos contra a proteína Spike impedem a entrada viral nas células.",
        "Nas formas graves pode ocorrer resposta inflamatória exacerbada com produção excessiva de citocinas e importante lesão pulmonar."
      ],
      "Evasão imune": [
        "Proteínas não estruturais do coronavírus inibem a produção e a sinalização dos interferons tipo I, retardando a resposta antiviral inicial.",
        "A replicação ocorre em vesículas de dupla membrana no citoplasma, dificultando o reconhecimento do RNA viral pelos sensores intracelulares.",
        "A proteína N interfere em vias da imunidade inata, reduzindo a ativação de mecanismos antivirais.",
        "A proteína Spike sofre mutações frequentes, principalmente no SARS-CoV-2, favorecendo escape parcial dos anticorpos neutralizantes.",
        "A glicosilação intensa da proteína Spike mascara epítopos importantes, reduzindo o reconhecimento pelo sistema imune.",
        "A infecção pode induzir exaustão funcional de linfócitos T nas formas graves.",
        "A elevada carga viral inicial permite ampla disseminação antes do desenvolvimento da resposta adaptativa.",
        "A resposta inflamatória exacerbada do hospedeiro contribui significativamente para a lesão pulmonar e sistêmica."
      ],
      "Vigilância, prevenção e controle": [
        "A vacinação permanece a principal medida para prevenção das formas graves de COVID-19.",
        "As vacinas estimulam principalmente resposta contra a proteína Spike do SARS-CoV-2.",
        "Higienização frequente das mãos reduz a transmissão indireta.",
        "Etiqueta respiratória diminui a disseminação por gotículas.",
        "Ambientes bem ventilados reduzem significativamente a transmissão por aerossóis.",
        "Máscaras apresentam maior benefício em ambientes fechados, durante surtos e para indivíduos vulneráveis.",
        "Pacientes sintomáticos devem evitar contato próximo com outras pessoas até redução do período de transmissibilidade.",
        "A vigilância genômica permite identificar rapidamente novas variantes e monitorar sua disseminação.",
        "A notificação dos casos de interesse em saúde pública auxilia no monitoramento epidemiológico."
      ],
      "Tratamento": [
        "Casos leves recebem tratamento sintomático com hidratação, repouso e antitérmicos.",
        "Pacientes pertencentes aos grupos de risco podem receber antivirais específicos quando iniciados precocemente, conforme protocolos vigentes.",
        "Nirmatrelvir associado ao ritonavir constitui uma das principais opções para pacientes ambulatoriais de alto risco.",
        "Remdesivir pode ser utilizado em situações específicas, principalmente em pacientes hospitalizados ou de alto risco.",
        "Pacientes com hipoxemia recebem oxigenoterapia conforme necessidade clínica.",
        "Dexametasona reduz mortalidade em pacientes que necessitam de oxigênio suplementar ou ventilação mecânica.",
        "Anticoagulação é indicada conforme protocolos para prevenção ou tratamento de eventos tromboembólicos.",
        "Casos críticos podem necessitar de ventilação mecânica, suporte intensivo e tratamento das complicações sistêmicas."
      ],
      "Resistência medicamentosa": [
        "Mutações na proteína Spike podem reduzir parcialmente a eficácia de anticorpos neutralizantes e de alguns anticorpos monoclonais.",
        "Mutações na RNA polimerase viral ou na protease principal podem reduzir a sensibilidade a antivirais específicos, embora ainda sejam relativamente incomuns.",
        "A vigilância genômica é fundamental para monitorar variantes com potencial escape imunológico ou resistência terapêutica.",
        "A atualização periódica das vacinas acompanha a evolução das variantes circulantes.",
        "O uso racional dos antivirais reduz a pressão seletiva para surgimento de cepas resistentes."
      ]
    },
    "diferenciais": [
      [
        "Influenza",
        "Início mais abrupto, febre alta e mialgia intensa predominam; anosmia e ageusia são menos frequentes."
      ],
      [
        "Rinovírus",
        "Predomina resfriado comum com rinorreia e congestão nasal, geralmente sem acometimento pulmonar importante."
      ],
      [
        "Vírus Sincicial Respiratório",
        "Principal causa de bronquiolite em lactentes, com sibilância predominante."
      ],
      [
        "Metapneumovírus",
        "Produz quadro semelhante ao VSR, principalmente em crianças pequenas e idosos."
      ],
      [
        "Parainfluenza",
        "Caracteriza-se principalmente por crupe, com tosse metálica e estridor inspiratório."
      ],
      [
        "Adenovírus",
        "Frequentemente cursa com conjuntivite e faringite exsudativa, além de febre prolongada."
      ],
      [
        "Pneumonia bacteriana",
        "Apresenta consolidação lobar, leucocitose importante, escarro purulento e melhor resposta aos antibióticos."
      ]
    ],
    "tags": [
      "#Coronavirus",
      "#COVID19",
      "#SARSCoV2",
      "#SARS",
      "#MERS",
      "#Coronaviridae",
      "#Spike",
      "#ACE2",
      "#TMPRSS2",
      "#RTPCR",
      "#Anosmia",
      "#Ageusia",
      "#SDRA",
      "#SRAG",
      "#Dexametasona",
      "#Remdesivir",
      "#Nirmatrelvir",
      "#Ritonavir",
      "#VacinaCOVID",
      "#VirusRespiratorio"
    ]
  },
  "rinovirus": {
    "nome": "Rinovírus",
    "grupo": "Vírus Respiratórios",
    "agenteCurto": "Rinovírus",
    "agente": "Rinovírus humano (HRV), pertencente à família Picornaviridae, gênero Enterovirus. É o principal agente etiológico do resfriado comum e uma importante causa de exacerbações de asma e DPOC.",
    "transmissao": "Contato direto com secreções respiratórias, gotículas, aerossóis de curta distância e fômites contaminados.",
    "orgaos": "Epitélio respiratório das vias aéreas superiores, podendo acometer vias aéreas inferiores em indivíduos suscetíveis.",
    "diagnostico": "Diagnóstico clínico na maioria dos casos. RT-PCR e painel molecular respiratório quando necessário.",
    "laboratorio": "Exames laboratoriais geralmente não são necessários. RT-PCR confirma a infecção quando indicado.",
    "complicacoes": "Sinusite, otite média, exacerbação de asma, exacerbação de DPOC, bronquiolite, pneumonia em pacientes vulneráveis e infecção bacteriana secundária.",
    "sintomas": [
      {
        "nome": "resfriado comum",
        "peso": 5
      },
      {
        "nome": "rinovirus",
        "peso": 5
      },
      {
        "nome": "rinorreia",
        "peso": 5
      },
      {
        "nome": "espirros",
        "peso": 5
      },
      {
        "nome": "congestao nasal",
        "peso": 5
      },
      {
        "nome": "odinofagia",
        "peso": 4
      },
      {
        "nome": "tosse",
        "peso": 4
      },
      {
        "nome": "febre baixa",
        "peso": 3
      },
      {
        "nome": "cefaleia",
        "peso": 3
      },
      {
        "nome": "rouquidao",
        "peso": 3
      },
      {
        "nome": "sibilancia",
        "peso": 3
      },
      {
        "nome": "anosmia transitória",
        "peso": 2
      },
      {
        "nome": "fadiga",
        "peso": 2
      },
      {
        "nome": "otite media",
        "peso": 2
      },
      {
        "nome": "sinusite",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "O rinovírus é a principal causa do resfriado comum em todas as faixas etárias. Geralmente produz infecção autolimitada das vias aéreas superiores, porém pode desencadear exacerbações de asma, DPOC e bronquiolite em crianças pequenas.",
      "Agente etiológico": "Rinovírus humano (Human Rhinovirus - HRV), pertencente à família Picornaviridae, gênero Enterovirus. Existem mais de 160 sorotipos distribuídos em três espécies principais: HRV-A, HRV-B e HRV-C.",
      "Nomenclatura": [
        "Rino deriva do grego 'rhinos', significando nariz.",
        "HRV significa Human Rhinovirus.",
        "Os principais grupos são HRV-A, HRV-B e HRV-C."
      ],
      "Características microbiológicas": [
        "Família Picornaviridae.",
        "Gênero Enterovirus.",
        "Vírus não envelopado.",
        "RNA fita simples de sentido positivo.",
        "Capsídeo icosaédrico.",
        "Genoma não segmentado.",
        "Replicação citoplasmática.",
        "Alta resistência ambiental devido à ausência de envelope.",
        "Melhor replicação entre 33 °C e 35 °C, temperatura das vias aéreas superiores."
      ],
      "Fatores de virulência": [
        "Ligação aos receptores ICAM-1 ou LDLR presentes nas células epiteliais respiratórias.",
        "Alta diversidade antigênica dificulta imunidade duradoura.",
        "Replicação rápida no epitélio nasal.",
        "Produção intensa de mediadores inflamatórios responsáveis pelos sintomas.",
        "Lesão discreta do epitélio, com sintomas decorrentes principalmente da resposta inflamatória.",
        "Grande estabilidade ambiental facilita transmissão indireta."
      ],
      "Formas de infecção": "A transmissão ocorre principalmente pelo contato direto com secreções respiratórias contaminadas, fômites e gotículas. Após atingir a mucosa nasal, o vírus replica-se rapidamente no epitélio respiratório superior, desencadeando resposta inflamatória local.",
      "Epidemiologia e fatores de risco": [
        "Principal causa mundial de resfriado comum.",
        "Distribuição universal.",
        "Maior incidência em crianças.",
        "Reinfecções frequentes durante toda a vida.",
        "Circula durante todo o ano, predominando no outono e primavera.",
        "Creches e escolas favorecem transmissão.",
        "Asma.",
        "DPOC.",
        "Imunossupressão.",
        "Tabagismo."
      ],
      "Patogênese": [
        "Inalação ou contato com secreções contaminadas.",
        "Ligação aos receptores ICAM-1 das células epiteliais.",
        "Endocitose da partícula viral.",
        "Replicação citoplasmática.",
        "Liberação de novos vírions.",
        "Produção local de IL-1, IL-6, IL-8, bradicinina e prostaglandinas.",
        "Vasodilatação da mucosa nasal.",
        "Hipersecreção de muco.",
        "Edema da mucosa.",
        "Estimulação das terminações nervosas produzindo espirros e rinorreia."
      ],
      "Órgãos e células afetados": "O rinovírus infecta principalmente células epiteliais ciliadas da cavidade nasal, nasofaringe e vias aéreas superiores. Em indivíduos suscetíveis pode acometer brônquios e bronquíolos, desencadeando exacerbações de asma e DPOC. Participam da resposta imune células epiteliais respiratórias, macrófagos, células dendríticas, neutrófilos, células NK e linfócitos T.",
      "Manifestações clínicas": [
        "O quadro inicia-se após incubação de um a três dias.",
        "Rinorreia aquosa e congestão nasal constituem as manifestações predominantes.",
        "Espirros frequentes e irritação nasal são característicos.",
        "Dor de garganta costuma ocorrer no início da infecção.",
        "Tosse geralmente aparece após alguns dias devido ao gotejamento pós-nasal.",
        "Febre é incomum em adultos, sendo mais frequente em crianças.",
        "Cefaleia leve, rouquidão e mal-estar podem estar presentes.",
        "Pacientes asmáticos ou portadores de DPOC frequentemente apresentam exacerbação da doença respiratória de base.",
        "Os sintomas costumam durar de cinco a dez dias, embora a tosse possa persistir por mais tempo."
      ],
      "Achados para suspeita diagnóstica": [
        "Resfriado comum.",
        "Rinorreia intensa.",
        "Congestão nasal.",
        "Espirros frequentes.",
        "Febre ausente ou baixa.",
        "Quadro autolimitado.",
        "Circulação comunitária.",
        "Exacerbação de asma após sintomas de resfriado.",
        "RT-PCR positivo.",
        "Contato próximo com indivíduos sintomáticos."
      ],
      "Diagnóstico": [
        "O diagnóstico é predominantemente clínico.",
        "RT-PCR apresenta elevada sensibilidade quando a confirmação laboratorial é necessária.",
        "Painéis moleculares respiratórios identificam simultaneamente diversos vírus respiratórios.",
        "Exames laboratoriais geralmente não são indicados em pacientes imunocompetentes com quadro típico.",
        "Radiografia de tórax somente está indicada quando houver suspeita de pneumonia ou outras complicações.",
        "A diferenciação de outros vírus respiratórios baseia-se principalmente na apresentação clínica e nos testes moleculares."
      ],
      "Achados histológicos": [
        "Edema da mucosa nasal.",
        "Vasodilatação.",
        "Infiltrado inflamatório mononuclear.",
        "Descamação discreta do epitélio respiratório.",
        "Hipersecreção de muco.",
        "Ausência de destruição extensa do epitélio."
      ],
      "Lâminas clássicas": [
        "Edema da mucosa nasal.",
        "Congestão vascular.",
        "Infiltrado inflamatório leve.",
        "Hipersecreção mucosa."
      ],
      "Alterações laboratoriais": [
        "RT-PCR positivo: confirma a infecção pelo rinovírus.",
        "Hemograma geralmente normal: compatível com infecção viral leve.",
        "PCR discretamente elevada: reflete inflamação limitada da mucosa respiratória.",
        "Painel molecular positivo: identifica simultaneamente outros vírus respiratórios quando presentes.",
        "Não existem alterações laboratoriais específicas características do rinovírus."
      ],
      "Complicações": [
        "Sinusite aguda.",
        "Otite média aguda.",
        "Exacerbação de asma.",
        "Exacerbação de DPOC.",
        "Bronquiolite em lactentes.",
        "Pneumonia em imunossuprimidos.",
        "Infecção bacteriana secundária.",
        "Raramente insuficiência respiratória em pacientes vulneráveis."
      ],
      "Imunologia": [
        "O RNA viral é reconhecido por TLR3, TLR7, RIG-I e MDA5, desencadeando produção de interferons tipo I.",
        "Macrófagos e células epiteliais produzem IL-1, IL-6, IL-8 e TNF-α.",
        "A IL-8 promove intenso recrutamento de neutrófilos para a mucosa nasal.",
        "Linfócitos T CD8+ eliminam células infectadas.",
        "Anticorpos neutralizantes são produzidos contra o capsídeo viral.",
        "A proteção imunológica é limitada devido ao grande número de sorotipos existentes.",
        "Grande parte dos sintomas resulta da resposta inflamatória local e não da destruição direta das células pelo vírus."
      ],
      "Evasão imune": [
        "A grande diversidade antigênica, com mais de 160 sorotipos, impede o desenvolvimento de imunidade protetora duradoura.",
        "Mutações frequentes nas proteínas do capsídeo favorecem escape parcial dos anticorpos neutralizantes.",
        "A replicação extremamente rápida permite elevada produção viral antes da resposta adaptativa.",
        "A infecção permanece predominantemente restrita ao epitélio respiratório, reduzindo a exposição do vírus aos mecanismos imunológicos sistêmicos.",
        "Algumas proteínas virais interferem na produção e na sinalização dos interferons tipo I, favorecendo maior replicação.",
        "A baixa destruição celular direta reduz a intensidade inicial da resposta imune.",
        "A proteção conferida por infecção prévia é praticamente restrita ao sorotipo responsável pela infecção.",
        "As reinfecções são frequentes durante toda a vida devido à enorme variabilidade antigênica."
      ],
      "Vigilância, prevenção e controle": [
        "Higienização frequente das mãos constitui a principal medida preventiva.",
        "Evitar tocar olhos, nariz e boca reduz a autoinoculação viral.",
        "Etiqueta respiratória diminui a transmissão por gotículas.",
        "Limpeza de superfícies frequentemente manipuladas reduz a transmissão indireta.",
        "Ambientes ventilados diminuem a disseminação viral.",
        "Não existe vacina disponível devido ao elevado número de sorotipos.",
        "Pacientes sintomáticos devem evitar contato próximo com indivíduos vulneráveis.",
        "A vigilância epidemiológica é realizada principalmente por painéis moleculares respiratórios em surtos e estudos populacionais."
      ],
      "Tratamento": [
        "O tratamento é exclusivamente sintomático na grande maioria dos casos.",
        "Repouso, hidratação adequada e lavagem nasal com solução salina auxiliam no alívio dos sintomas.",
        "Analgésicos e antitérmicos podem ser utilizados conforme necessidade clínica.",
        "Descongestionantes nasais podem proporcionar alívio temporário, devendo ser utilizados por curto período.",
        "Antibióticos não possuem indicação, exceto quando ocorre infecção bacteriana secundária comprovada.",
        "Pacientes com exacerbação de asma ou DPOC devem receber tratamento específico para a doença de base.",
        "Não existem antivirais específicos aprovados para uso rotineiro contra o rinovírus."
      ],
      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana por tratar-se de um vírus.",
        "Como não há antivirais específicos aprovados para tratamento rotineiro, resistência antiviral apresenta pouca relevância clínica.",
        "Diversos antivirais experimentais já foram estudados, porém nenhum demonstrou benefício suficiente para uso clínico amplo.",
        "A principal estratégia permanece baseada em prevenção e tratamento de suporte.",
        "O uso racional de antibióticos evita resistência bacteriana desnecessária em infecções virais."
      ]
    },
    "diferenciais": [
      [
        "Influenza",
        "Início abrupto, febre alta, mialgia intensa e prostração importante, diferentemente do resfriado comum."
      ],
      [
        "Coronavírus sazonais",
        "Produzem quadro semelhante, sendo necessária confirmação laboratorial quando indicada."
      ],
      [
        "Adenovírus",
        "Frequentemente associado à conjuntivite, febre prolongada e faringite exsudativa."
      ],
      [
        "Parainfluenza",
        "Caracteriza-se principalmente por crupe, com tosse metálica e estridor inspiratório."
      ],
      [
        "Vírus Sincicial Respiratório",
        "Predomina bronquiolite em lactentes com sibilância e desconforto respiratório."
      ],
      [
        "Metapneumovírus",
        "Semelhante ao VSR, causando principalmente bronquiolite e pneumonia em crianças pequenas."
      ],
      [
        "Rinite alérgica",
        "Apresenta espirros e rinorreia, porém sem infecção viral, febre ou evolução autolimitada típica."
      ]
    ],
    "tags": [
      "#Rinovirus",
      "#HRV",
      "#Picornaviridae",
      "#Enterovirus",
      "#ResfriadoComum",
      "#Rinorreia",
      "#CongestaoNasal",
      "#Espirros",
      "#ICAM1",
      "#RNApositivo",
      "#VirusNaoEnvelopado",
      "#Asma",
      "#DPOC",
      "#Sinusite",
      "#OtiteMedia",
      "#RTPCR",
      "#VirusRespiratorio",
      "#Fomites",
      "#Resfriado",
      "#ViasAereasSuperiores"
    ]
  },
  "adenovirus": {
    "nome": "Adenovírus",
    "grupo": "Vírus Respiratórios",
    "agenteCurto": "Adenovírus Humano",
    "agente": "Adenovírus humano (Human Adenovirus - HAdV), pertencente à família Adenoviridae, gênero Mastadenovirus. Existem mais de 100 genótipos descritos, responsáveis por infecções respiratórias, oculares, gastrointestinais e urinárias.",
    "transmissao": "Gotículas respiratórias, contato direto com secreções, fômites, via fecal-oral, piscinas contaminadas e autoinoculação conjuntival.",
    "orgaos": "Vias aéreas superiores e inferiores, conjuntiva, trato gastrointestinal, trato urinário e tecido linfoide.",
    "diagnostico": "RT-PCR, painel molecular respiratório, testes de antígeno, cultura viral e imunofluorescência.",
    "laboratorio": "Diagnóstico principalmente molecular. Hemograma geralmente inespecífico. Casos graves podem apresentar elevação de PCR e transaminases.",
    "complicacoes": "Pneumonia grave, bronquiolite, insuficiência respiratória, conjuntivite epidêmica, ceratoconjuntivite, miocardite, encefalite, hepatite, cistite hemorrágica e óbito em imunossuprimidos.",
    "sintomas": [
      {
        "nome": "faringoconjuntivite",
        "peso": 5
      },
      {
        "nome": "conjuntivite folicular",
        "peso": 5
      },
      {
        "nome": "febre faringoconjuntival",
        "peso": 5
      },
      {
        "nome": "adenovirus",
        "peso": 5
      },
      {
        "nome": "ceratoconjuntivite epidemica",
        "peso": 5
      },
      {
        "nome": "faringite",
        "peso": 4
      },
      {
        "nome": "febre prolongada",
        "peso": 4
      },
      {
        "nome": "tosse",
        "peso": 3
      },
      {
        "nome": "coriza",
        "peso": 3
      },
      {
        "nome": "linfadenopatia cervical",
        "peso": 3
      },
      {
        "nome": "pneumonia",
        "peso": 3
      },
      {
        "nome": "diarreia",
        "peso": 3
      },
      {
        "nome": "cistite hemorragica",
        "peso": 4
      },
      {
        "nome": "conjuntivite",
        "peso": 4
      },
      {
        "nome": "dispneia",
        "peso": 3
      }
    ],
    "resumo": {
      "Identificação": "Os adenovírus humanos são importantes agentes de infecções respiratórias, conjuntivites, gastroenterites e infecções urinárias. Em crianças produzem principalmente faringite, febre faringoconjuntival e pneumonia. Em imunossuprimidos podem causar doença disseminada grave.",
      "Agente etiológico": "Adenovírus humano (Human Adenovirus - HAdV), pertencente à família Adenoviridae, gênero Mastadenovirus. Diversos sorotipos apresentam tropismo por diferentes tecidos.",
      "Nomenclatura": [
        "HAdV significa Human Adenovirus.",
        "Existem sete espécies principais (A a G).",
        "Os sorotipos 3, 4, 7, 14 e 21 estão frequentemente associados às infecções respiratórias.",
        "Os sorotipos 8, 19 e 37 relacionam-se à ceratoconjuntivite epidêmica."
      ],
      "Características microbiológicas": [
        "Família Adenoviridae.",
        "Gênero Mastadenovirus.",
        "Vírus não envelopado.",
        "DNA dupla fita linear.",
        "Capsídeo icosaédrico.",
        "Fibras (fibers) projetam-se dos vértices do capsídeo.",
        "Alta resistência ambiental.",
        "Resistente à dessecação, detergentes e diversos desinfetantes.",
        "Replicação ocorre no núcleo da célula hospedeira."
      ],
      "Fatores de virulência": [
        "Proteína Fiber promove adesão aos receptores celulares (CAR e CD46).",
        "Proteína Penton facilita internalização viral.",
        "Proteínas E1A e E1B modulam o ciclo celular e favorecem replicação viral.",
        "Proteínas E3 reduzem reconhecimento pelo sistema imune.",
        "Grande estabilidade ambiental favorece transmissão por fômites.",
        "Capacidade de persistência em tecido linfoide favorece infecções recorrentes."
      ],
      "Formas de infecção": "A transmissão ocorre por gotículas respiratórias, contato direto, superfícies contaminadas, via fecal-oral e água contaminada de piscinas. Após infectar o epitélio respiratório ou conjuntival, o vírus replica-se no núcleo celular e pode permanecer em latência no tecido linfoide.",
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência em crianças.",
        "Surtos em creches, escolas, quartéis e hospitais.",
        "Alta transmissão em piscinas inadequadamente tratadas.",
        "Imunossupressão.",
        "Transplantados.",
        "Doença pulmonar crônica.",
        "Contato próximo em ambientes fechados.",
        "Circulação durante todo o ano."
      ],
      "Patogênese": [
        "Entrada pelas mucosas respiratórias, conjuntivais ou digestivas.",
        "Ligação da proteína Fiber aos receptores celulares.",
        "Endocitose do vírus.",
        "Migração do capsídeo até o núcleo.",
        "Replicação do DNA viral.",
        "Síntese de proteínas estruturais.",
        "Montagem de novos vírions.",
        "Lise celular com liberação das partículas virais.",
        "Resposta inflamatória local.",
        "Persistência viral em tecido linfoide em alguns indivíduos."
      ],
      "Órgãos e células afetados": "O adenovírus infecta principalmente células epiteliais da nasofaringe, orofaringe, traqueia, brônquios, pulmões, conjuntiva, trato gastrointestinal, trato urinário e tecido linfoide (amígdalas e adenoides). Participam da resposta imune células epiteliais, macrófagos, células dendríticas, linfócitos T CD4+, linfócitos T CD8+, células NK e neutrófilos.",
      "Manifestações clínicas": [
        "Faringite febril frequentemente acompanhada de odinofagia importante.",
        "Febre faringoconjuntival caracterizada por febre, faringite e conjuntivite folicular.",
        "Conjuntivite folicular unilateral ou bilateral, podendo evoluir para ceratoconjuntivite epidêmica.",
        "Coriza, tosse e congestão nasal são comuns nas infecções respiratórias.",
        "Pneumonia pode ocorrer principalmente em crianças pequenas e imunossuprimidos.",
        "Gastroenterite com diarreia e vômitos ocorre principalmente pelos sorotipos entéricos.",
        "Cistite hemorrágica pode acometer especialmente crianças e pacientes imunossuprimidos.",
        "Transplantados podem desenvolver doença disseminada grave envolvendo múltiplos órgãos."
      ],
      "Achados para suspeita diagnóstica": [
        "Febre faringoconjuntival.",
        "Conjuntivite folicular.",
        "Ceratoconjuntivite epidêmica.",
        "Faringite com febre prolongada.",
        "Surto em creches, escolas ou quartéis.",
        "Contato com piscina contaminada.",
        "Pneumonia em imunossuprimido.",
        "RT-PCR positivo.",
        "Linfadenopatia cervical.",
        "Cistite hemorrágica."
      ],
      "Diagnóstico": [
        "RT-PCR constitui o exame de maior sensibilidade para secreções respiratórias.",
        "Painéis moleculares respiratórios identificam adenovírus juntamente com outros vírus respiratórios.",
        "Imunofluorescência e testes rápidos de antígeno podem ser utilizados em situações específicas.",
        "A cultura viral permanece útil para vigilância epidemiológica e pesquisa.",
        "Na conjuntivite, a suspeita é predominantemente clínica.",
        "Pacientes imunossuprimidos podem necessitar quantificação de carga viral por PCR.",
        "Radiografia ou tomografia de tórax auxiliam na investigação de pneumonia."
      ],
      "Achados histológicos": [
        "Necrose do epitélio respiratório.",
        "Inclusões intranucleares basofílicas.",
        "Células aumentadas com aspecto em 'smudge cells'.",
        "Infiltrado inflamatório mononuclear.",
        "Pneumonia necrosante em casos graves."
      ],
      "Lâminas clássicas": [
        "Inclusões intranucleares basofílicas.",
        "Smudge cells.",
        "Necrose epitelial.",
        "Conjuntivite folicular.",
        "Pneumonia viral."
      ],
      "Alterações laboratoriais": [
        "RT-PCR positivo: confirma infecção pelo adenovírus.",
        "Hemograma geralmente normal ou com discreta leucocitose: compatível com infecção viral.",
        "PCR elevada: representa resposta inflamatória, podendo simular infecção bacteriana.",
        "Transaminases discretamente elevadas: podem ocorrer em infecção sistêmica.",
        "Hematúria na cistite hemorrágica: resulta da lesão direta do urotélio.",
        "Radiografia de tórax com infiltrados intersticiais ou consolidações: evidencia acometimento pulmonar."
      ],
      "Complicações": [
        "Pneumonia grave.",
        "Bronquiolite.",
        "Insuficiência respiratória.",
        "Ceratoconjuntivite epidêmica.",
        "Cicatrizes corneanas.",
        "Cistite hemorrágica.",
        "Miocardite.",
        "Encefalite.",
        "Hepatite.",
        "Doença disseminada em imunossuprimidos.",
        "Óbito."
      ],
      "Imunologia": [
        "O DNA viral é reconhecido por TLR9 e sensores citoplasmáticos como cGAS-STING.",
        "Macrófagos e células dendríticas iniciam a resposta imune produzindo interferons tipo I, IL-1β, IL-6 e TNF-α.",
        "Células NK participam do controle inicial da infecção.",
        "Linfócitos T CD8+ exercem papel fundamental na eliminação das células infectadas.",
        "Linfócitos T CD4+ estimulam a produção de anticorpos neutralizantes.",
        "Anticorpos contra proteínas do capsídeo conferem proteção principalmente contra o sorotipo específico.",
        "A imunidade é duradoura para o sorotipo infectante, porém limitada contra os numerosos outros sorotipos."
      ],
      "Evasão imune": [
        "As proteínas E3 reduzem a expressão de moléculas do MHC classe I na superfície celular, dificultando o reconhecimento pelos linfócitos T CD8+.",
        "Proteínas virais inibem apoptose das células infectadas, prolongando o tempo disponível para replicação viral.",
        "O adenovírus interfere na produção e na sinalização dos interferons tipo I, reduzindo a resposta antiviral inicial.",
        "A persistência em tecido linfoide permite infecção latente e eliminação viral prolongada.",
        "A elevada estabilidade ambiental aumenta a transmissão antes do desenvolvimento da resposta imune da população.",
        "Existem numerosos sorotipos com baixa imunidade cruzada, favorecendo reinfecções ao longo da vida.",
        "A replicação nuclear ocorre antes do estabelecimento da resposta adaptativa específica.",
        "A modulação da resposta inflamatória permite maior sobrevivência viral durante a fase aguda."
      ],
      "Vigilância, prevenção e controle": [
        "Higienização frequente das mãos reduz a transmissão por contato e fômites.",
        "Desinfecção adequada de superfícies é fundamental devido à elevada resistência ambiental do adenovírus.",
        "Piscinas devem receber cloração adequada para prevenir surtos de conjuntivite e febre faringoconjuntival.",
        "Pacientes com conjuntivite adenoviral devem evitar compartilhamento de toalhas, cosméticos e objetos pessoais.",
        "Precauções de contato e gotículas são recomendadas em ambiente hospitalar.",
        "Não existe vacina disponível para uso rotineiro na população geral.",
        "Vacinas orais contra adenovírus tipos 4 e 7 são utilizadas em militares de alguns países para prevenção de surtos.",
        "A vigilância epidemiológica monitora surtos respiratórios, oftalmológicos e infecções em pacientes imunossuprimidos."
      ],
      "Tratamento": [
        "O tratamento é predominantemente de suporte.",
        "Hidratação, antitérmicos e analgésicos são suficientes para a maioria das infecções respiratórias.",
        "Conjuntivites recebem tratamento sintomático com higiene ocular e lágrimas artificiais.",
        "Antibióticos não possuem indicação, exceto quando houver infecção bacteriana secundária comprovada.",
        "Pacientes imunossuprimidos com doença disseminada podem receber cidofovir em situações selecionadas.",
        "Brincidofovir encontra-se disponível em situações específicas e apresenta menor nefrotoxicidade que o cidofovir.",
        "Casos graves podem necessitar de suporte intensivo e ventilação mecânica."
      ],
      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana por tratar-se de um vírus.",
        "Como não há antivirais específicos amplamente utilizados, resistência antiviral apresenta baixa relevância clínica.",
        "Cepas resistentes ao cidofovir podem surgir por mutações na DNA polimerase viral, porém são incomuns.",
        "A principal abordagem permanece baseada em tratamento de suporte e controle da imunossupressão quando possível.",
        "O uso racional de antibióticos evita seleção de bactérias resistentes durante infecções virais."
      ]
    },
    "diferenciais": [
      [
        "Influenza",
        "Início abrupto com febre alta e mialgia intensa, diferentemente da febre prolongada e faringoconjuntivite do adenovírus."
      ],
      [
        "Rinovírus",
        "Predomina resfriado comum com rinorreia e congestão nasal, sem conjuntivite folicular importante."
      ],
      [
        "Coronavírus",
        "Pode causar pneumonia semelhante, porém conjuntivite e cistite hemorrágica são menos frequentes."
      ],
      [
        "Parainfluenza",
        "Principal causa de crupe, caracterizado por tosse metálica e estridor inspiratório."
      ],
      [
        "Vírus Sincicial Respiratório",
        "Principal causa de bronquiolite em lactentes, com menor acometimento ocular."
      ],
      [
        "Enterovírus",
        "Pode causar faringite e conjuntivite, porém frequentemente associa-se à doença mão-pé-boca ou meningite asséptica."
      ],
      [
        "Conjuntivite bacteriana",
        "Produz secreção purulenta abundante, enquanto a adenoviral geralmente apresenta secreção aquosa e folículos conjuntivais."
      ]
    ],
    "tags": [
      "#Adenovirus",
      "#HAdV",
      "#Adenoviridae",
      "#Mastadenovirus",
      "#Faringoconjuntivite",
      "#FebreFaringoconjuntival",
      "#Conjuntivite",
      "#Ceratoconjuntivite",
      "#SmudgeCells",
      "#InclusoesIntranucleares",
      "#Fiber",
      "#Penton",
      "#DNAduplaFita",
      "#VirusNaoEnvelopado",
      "#CistiteHemorragica",
      "#PCR",
      "#VirusRespiratorio",
      "#Piscina",
      "#Cidofovir",
      "#Brincidofovir"
    ]
  },
  "bocavirus_humano": {
    "nome": "Bocavírus Humano",
    "grupo": "Vírus Respiratórios",
    "agenteCurto": "HBoV",
    "agente": "Bocavírus Humano (Human Bocavirus - HBoV), pertencente à família Parvoviridae, subfamília Parvovirinae, gênero Bocaparvovirus. É um importante agente de infecções respiratórias em crianças pequenas e também pode causar gastroenterite.",
    "transmissao": "Gotículas respiratórias, contato direto com secreções respiratórias, fômites e provável transmissão fecal-oral.",
    "orgaos": "Epitélio respiratório das vias aéreas superiores e inferiores e trato gastrointestinal.",
    "diagnostico": "RT-PCR, painel molecular para vírus respiratórios e PCR em secreções respiratórias.",
    "laboratorio": "Diagnóstico principalmente molecular. Hemograma geralmente inespecífico.",
    "complicacoes": "Bronquiolite, pneumonia, insuficiência respiratória, exacerbação de asma, infecção bacteriana secundária e hospitalização em lactentes.",
    "sintomas": [
      {
        "nome": "bocavirus humano",
        "peso": 5
      },
      {
        "nome": "HBoV",
        "peso": 5
      },
      {
        "nome": "bronquiolite",
        "peso": 5
      },
      {
        "nome": "crianca menor de dois anos",
        "peso": 4
      },
      {
        "nome": "tosse",
        "peso": 4
      },
      {
        "nome": "sibilancia",
        "peso": 4
      },
      {
        "nome": "febre",
        "peso": 3
      },
      {
        "nome": "coriza",
        "peso": 3
      },
      {
        "nome": "dispneia",
        "peso": 3
      },
      {
        "nome": "taquipneia",
        "peso": 3
      },
      {
        "nome": "hipoxemia",
        "peso": 3
      },
      {
        "nome": "otite media",
        "peso": 2
      },
      {
        "nome": "diarreia",
        "peso": 2
      },
      {
        "nome": "vomitos",
        "peso": 2
      },
      {
        "nome": "pneumonia",
        "peso": 3
      }
    ],
    "resumo": {
      "Identificação": "O Bocavírus Humano (HBoV) é um vírus respiratório identificado em 2005 e reconhecido como importante causa de infecções respiratórias em lactentes e crianças pequenas. Está frequentemente associado à bronquiolite, pneumonia e episódios de sibilância, podendo também provocar manifestações gastrointestinais.",
      "Agente etiológico": "Human Bocavirus (HBoV), pertencente à família Parvoviridae, subfamília Parvovirinae, gênero Bocaparvovirus. O HBoV-1 está principalmente relacionado às infecções respiratórias, enquanto HBoV-2, 3 e 4 são mais frequentemente detectados em amostras fecais.",
      "Nomenclatura": [
        "HBoV significa Human Bocavirus.",
        "O nome Bocavirus deriva da semelhança genética com os vírus bovinos (Bovine) e caninos (Canine).",
        "HBoV-1 é o principal subtipo respiratório."
      ],
      "Características microbiológicas": [
        "Família Parvoviridae.",
        "Gênero Bocaparvovirus.",
        "Vírus não envelopado.",
        "DNA fita simples linear.",
        "Capsídeo icosaédrico.",
        "Elevada resistência ambiental.",
        "Replicação ocorre no núcleo celular.",
        "Necessita de células em divisão para replicação eficiente."
      ],
      "Fatores de virulência": [
        "Elevada afinidade pelo epitélio respiratório.",
        "Replicação em células epiteliais respiratórias.",
        "Persistência prolongada do DNA viral nas vias aéreas.",
        "Capacidade de causar coinfecções com diversos vírus respiratórios.",
        "Resposta inflamatória intensa favorece bronquiolite e sibilância.",
        "Resistência ambiental facilita transmissão."
      ],
      "Formas de infecção": "A transmissão ocorre principalmente por gotículas respiratórias, contato direto e fômites. Após infectar a mucosa respiratória, o vírus replica-se nas células epiteliais das vias aéreas superiores e pode disseminar-se para bronquíolos e pulmões. A presença frequente do vírus nas fezes sugere possível transmissão fecal-oral.",
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência entre seis meses e dois anos de idade.",
        "Creches favorecem transmissão.",
        "Coinfecção com outros vírus respiratórios é frequente.",
        "Prematuridade.",
        "Doença pulmonar crônica.",
        "Asma.",
        "Imunossupressão.",
        "Maior circulação durante inverno e primavera."
      ],
      "Patogênese": [
        "Inalação de partículas virais.",
        "Infecção inicial do epitélio respiratório.",
        "Replicação nuclear nas células infectadas.",
        "Resposta inflamatória local.",
        "Edema da mucosa respiratória.",
        "Produção aumentada de muco.",
        "Obstrução bronquiolar.",
        "Hipoxemia nos casos moderados e graves.",
        "Persistência do DNA viral por semanas após a infecção aguda."
      ],
      "Órgãos e células afetados": "O HBoV infecta principalmente células epiteliais ciliadas da nasofaringe, traqueia, brônquios e bronquíolos. Em alguns pacientes também acomete o trato gastrointestinal. Participam da resposta imune células epiteliais respiratórias, macrófagos alveolares, células dendríticas, neutrófilos, linfócitos T CD4+, linfócitos T CD8+ e células NK.",
      "Manifestações clínicas": [
        "A infecção inicia-se com coriza, congestão nasal, febre e tosse.",
        "Bronquiolite constitui uma das manifestações mais frequentes em lactentes.",
        "Sibilância recorrente é comum, especialmente em crianças predispostas à asma.",
        "Taquipneia, dispneia e tiragens indicam acometimento das vias aéreas inferiores.",
        "Pneumonia viral pode ocorrer em crianças pequenas e imunossuprimidos.",
        "Otite média aguda e sinusite podem surgir como complicações.",
        "Alguns pacientes apresentam diarreia, vômitos e dor abdominal.",
        "Coinfecções com VSR, rinovírus, adenovírus e influenza são frequentes, dificultando estabelecer o papel etiológico exclusivo do HBoV."
      ],
      "Achados para suspeita diagnóstica": [
        "Bronquiolite em lactente.",
        "Sibilância recorrente.",
        "Pneumonia viral.",
        "Coinfecção viral.",
        "RT-PCR positivo para HBoV.",
        "Criança menor de dois anos.",
        "Hipoxemia.",
        "Taquipneia.",
        "Quadro respiratório prolongado.",
        "Circulação sazonal."
      ],
      "Diagnóstico": [
        "RT-PCR em secreção respiratória constitui o principal método diagnóstico.",
        "Painéis moleculares respiratórios identificam simultaneamente o HBoV e outros vírus respiratórios.",
        "A interpretação do RT-PCR deve considerar que o DNA viral pode permanecer detectável por semanas após a infecção.",
        "A carga viral elevada aumenta a probabilidade de infecção ativa.",
        "Radiografia de tórax auxilia na investigação de pneumonia.",
        "O diagnóstico é obtido pela associação entre quadro clínico, epidemiologia e métodos moleculares."
      ],
      "Achados histológicos": [
        "Necrose discreta do epitélio respiratório.",
        "Edema bronquiolar.",
        "Infiltrado inflamatório mononuclear.",
        "Descamação das células ciliadas.",
        "Bronquiolite viral."
      ],
      "Lâminas clássicas": [
        "Bronquiolite viral.",
        "Edema bronquiolar.",
        "Necrose do epitélio respiratório.",
        "Infiltrado inflamatório mononuclear."
      ],
      "Alterações laboratoriais": [
        "RT-PCR positivo: confirma a presença do DNA do bocavírus.",
        "Hemograma geralmente normal: compatível com infecção viral.",
        "PCR discretamente elevada: reflete resposta inflamatória das vias respiratórias.",
        "Hipoxemia: ocorre nos pacientes com bronquiolite ou pneumonia importantes.",
        "Radiografia de tórax pode demonstrar hiperinsuflação, infiltrados peribrônquicos ou infiltrados intersticiais."
      ],
      "Complicações": [
        "Bronquiolite grave.",
        "Pneumonia viral.",
        "Insuficiência respiratória.",
        "Atelectasia.",
        "Exacerbação de asma.",
        "Otite média.",
        "Infecção bacteriana secundária.",
        "Necessidade de ventilação mecânica.",
        "Hospitalização prolongada.",
        "Óbito em pacientes imunossuprimidos."
      ],
      "Imunologia": [
        "O DNA viral é reconhecido por TLR9 e outros sensores intracelulares de DNA.",
        "Macrófagos e células dendríticas iniciam a produção de interferons tipo I e citocinas inflamatórias.",
        "Neutrófilos participam da inflamação bronquiolar.",
        "Linfócitos T CD8+ eliminam células infectadas.",
        "Linfócitos T CD4+ estimulam a produção de anticorpos neutralizantes.",
        "A resposta imune limita a infecção aguda, porém o DNA viral pode permanecer detectável por período prolongado.",
        "A imunidade adquirida parece incompleta, permitindo reinfecções."
      ],
      "Evasão imune": [
        "A persistência prolongada do DNA viral nas vias respiratórias permite detecção mesmo após resolução clínica da infecção.",
        "A replicação intracelular protege temporariamente o vírus da ação dos anticorpos neutralizantes.",
        "O HBoV interfere parcialmente na produção de interferons tipo I, favorecendo maior replicação viral.",
        "A elevada frequência de coinfecções dificulta a eliminação viral e pode prolongar a permanência do vírus no trato respiratório.",
        "A resposta imune desenvolvida após a infecção não é completamente protetora, permitindo reinfecções ao longo da vida.",
        "A variabilidade genética entre os diferentes genótipos reduz parcialmente a proteção cruzada.",
        "A resposta inflamatória do hospedeiro contribui significativamente para a bronquiolite e para a obstrução das pequenas vias aéreas.",
        "O vírus pode permanecer em tecido respiratório por semanas, dificultando distinguir infecção ativa de eliminação viral prolongada."
      ],
      "Vigilância, prevenção e controle": [
        "Higienização frequente das mãos reduz a transmissão por contato.",
        "Etiqueta respiratória diminui a disseminação por gotículas.",
        "Limpeza de brinquedos, superfícies e objetos compartilhados reduz a transmissão em creches e enfermarias pediátricas.",
        "Crianças sintomáticas devem evitar frequentar ambientes coletivos até melhora clínica.",
        "Não existe vacina disponível contra o bocavírus humano.",
        "Também não há imunoprofilaxia passiva específica.",
        "A vigilância epidemiológica é realizada principalmente por painéis moleculares de vírus respiratórios.",
        "A interpretação dos testes deve considerar a possibilidade de persistência prolongada do DNA viral e de coinfecções."
      ],
      "Tratamento": [
        "O tratamento é predominantemente de suporte.",
        "Hidratação adequada, lavagem nasal e controle da febre constituem as principais medidas terapêuticas.",
        "Oxigenoterapia está indicada quando ocorre hipoxemia.",
        "Pacientes com bronquiolite grave podem necessitar de ventilação não invasiva ou ventilação mecânica.",
        "Broncodilatadores podem ser utilizados em pacientes selecionados com broncoespasmo importante.",
        "Antibióticos não são indicados, exceto quando houver infecção bacteriana secundária comprovada.",
        "Não existem antivirais específicos aprovados para tratamento do bocavírus humano."
      ],
      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana por tratar-se de um vírus.",
        "Como não há antivirais específicos aprovados, resistência antiviral possui pouca relevância clínica.",
        "O tratamento permanece baseado principalmente em medidas de suporte clínico.",
        "O uso racional de antibióticos evita seleção de bactérias resistentes em infecções virais."
      ]
    },
    "diferenciais": [
      [
        "Vírus Sincicial Respiratório",
        "Principal causa de bronquiolite em lactentes, geralmente acometendo crianças mais jovens e com maior frequência de apneia."
      ],
      [
        "Metapneumovírus Humano",
        "Produz quadro muito semelhante ao HBoV, sendo necessária confirmação por RT-PCR."
      ],
      [
        "Rinovírus",
        "Predomina infecção das vias aéreas superiores, com menor frequência de bronquiolite e pneumonia."
      ],
      [
        "Influenza",
        "Início abrupto, febre alta e mialgia intensa predominam sobre bronquiolite."
      ],
      [
        "Adenovírus",
        "Frequentemente cursa com conjuntivite e faringite exsudativa, além de febre prolongada."
      ],
      [
        "Parainfluenza",
        "Principal causa de crupe, caracterizado por tosse metálica e estridor inspiratório."
      ],
      [
        "Coronavírus",
        "Pode causar pneumonia viral semelhante, principalmente em pacientes vulneráveis, sendo diferenciados por RT-PCR."
      ]
    ],
    "tags": [
      "#HBoV",
      "#BocavirusHumano",
      "#Bocaparvovirus",
      "#Parvoviridae",
      "#Bronquiolite",
      "#PneumoniaViral",
      "#Sibilancia",
      "#Lactente",
      "#Coinfeccao",
      "#VirusRespiratorio",
      "#DNAFitaSimples",
      "#VirusNaoEnvelopado",
      "#RTPCR",
      "#Hipoxemia",
      "#Asma",
      "#OtiteMedia",
      "#Gastroenterite",
      "#Creche",
      "#ViasAereasInferiores",
      "#Bronquiolos"
    ]
  },
  "polyomavirus_humano_wu_ki": {
    "nome": "Poliomavírus Humano WU e KI",
    "grupo": "Vírus Respiratórios",
    "agenteCurto": "WUPyV e KIPyV",
    "agente": "Poliomavírus Humano WU (WUPyV) e KI (KIPyV), pertencentes à família Polyomaviridae. São vírus de DNA frequentemente detectados em secreções respiratórias, principalmente de crianças pequenas, embora seu papel como agentes etiológicos primários ainda seja motivo de debate.",
    "transmissao": "Provavelmente por gotículas respiratórias, contato direto com secreções respiratórias e fômites contaminados.",
    "orgaos": "Epitélio respiratório das vias aéreas superiores e inferiores.",
    "diagnostico": "RT-PCR, PCR convencional e painel molecular para vírus respiratórios.",
    "laboratorio": "Diagnóstico principalmente molecular. Hemograma geralmente inespecífico.",
    "complicacoes": "Bronquiolite, pneumonia, insuficiência respiratória em pacientes vulneráveis e exacerbação de doenças respiratórias crônicas.",
    "sintomas": [
      {
        "nome": "WU polyomavirus",
        "peso": 5
      },
      {
        "nome": "KI polyomavirus",
        "peso": 5
      },
      {
        "nome": "WUPyV",
        "peso": 5
      },
      {
        "nome": "KIPyV",
        "peso": 5
      },
      {
        "nome": "tosse",
        "peso": 4
      },
      {
        "nome": "bronquiolite",
        "peso": 4
      },
      {
        "nome": "pneumonia viral",
        "peso": 4
      },
      {
        "nome": "febre",
        "peso": 3
      },
      {
        "nome": "coriza",
        "peso": 3
      },
      {
        "nome": "sibilancia",
        "peso": 3
      },
      {
        "nome": "taquipneia",
        "peso": 3
      },
      {
        "nome": "dispneia",
        "peso": 3
      },
      {
        "nome": "hipoxemia",
        "peso": 3
      },
      {
        "nome": "coinfeccao viral",
        "peso": 3
      },
      {
        "nome": "crianca pequena",
        "peso": 3
      }
    ],
    "resumo": {
      "Identificação": "Os Poliomavírus Humanos WU (WUPyV) e KI (KIPyV) foram identificados em 2007 durante estudos moleculares de secreções respiratórias. São frequentemente detectados em crianças pequenas com infecções respiratórias, porém seu papel como agentes etiológicos primários permanece controverso devido à elevada frequência de coinfecções com outros vírus respiratórios.",
      "Agente etiológico": "WU Polyomavirus (WUPyV) e KI Polyomavirus (KIPyV), pertencentes à família Polyomaviridae.",
      "Nomenclatura": [
        "WUPyV foi descoberto na Universidade de Washington (WU).",
        "KIPyV recebeu esse nome a partir das iniciais do paciente em que foi inicialmente identificado.",
        "Ambos pertencem ao gênero Betapolyomavirus."
      ],
      "Características microbiológicas": [
        "Família Polyomaviridae.",
        "Vírus não envelopados.",
        "DNA dupla fita circular.",
        "Capsídeo icosaédrico.",
        "Alta resistência ambiental.",
        "Replicação ocorre no núcleo celular.",
        "Expressam proteínas T-antígeno grande (Large T) e pequeno (Small T).",
        "Genoma relativamente pequeno, com aproximadamente 5 kb."
      ],
      "Fatores de virulência": [
        "Proteína Large T regula replicação do DNA viral.",
        "Small T modula vias celulares favorecendo replicação.",
        "Persistência viral pode ocorrer após infecção inicial.",
        "Resistência ambiental facilita transmissão indireta.",
        "Capacidade de coinfecção com diversos vírus respiratórios."
      ],
      "Formas de infecção": "A transmissão provavelmente ocorre por gotículas respiratórias, secreções contaminadas e contato interpessoal. Após atingir o epitélio respiratório, o vírus replica-se nas células epiteliais das vias aéreas.",
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência em crianças menores de cinco anos.",
        "Infecção geralmente adquirida na primeira infância.",
        "Coinfecções respiratórias são muito frequentes.",
        "Imunossupressão pode favorecer doença mais grave.",
        "Circulação durante todo o ano."
      ],
      "Patogênese": [
        "Inalação de partículas virais.",
        "Infecção das células epiteliais respiratórias.",
        "Replicação nuclear do DNA viral.",
        "Resposta inflamatória local.",
        "Edema da mucosa respiratória.",
        "Produção de secreções.",
        "Bronquiolite ou pneumonia em pacientes suscetíveis.",
        "Persistência viral após resolução clínica em alguns indivíduos."
      ],
      "Órgãos e células afetados": "Os poliomavírus WU e KI infectam principalmente células epiteliais das vias aéreas superiores e inferiores. As principais células envolvidas incluem epitélio respiratório ciliado, macrófagos alveolares, células dendríticas, linfócitos T e células NK. O tropismo por outros órgãos permanece pouco definido.",
      "Manifestações clínicas": [
        "Grande parte das infecções é assintomática.",
        "Quando sintomática, a doença inicia-se com coriza, tosse e febre baixa.",
        "Bronquiolite pode ocorrer principalmente em lactentes.",
        "Sibilância é frequente em crianças pequenas.",
        "Pneumonia viral pode ocorrer em pacientes imunossuprimidos.",
        "Taquipneia, dispneia e hipoxemia aparecem nas formas mais graves.",
        "Coinfecções com outros vírus respiratórios são extremamente comuns.",
        "A maioria dos casos evolui favoravelmente com resolução espontânea."
      ],
      "Achados para suspeita diagnóstica": [
        "Infecção respiratória viral em criança pequena.",
        "Bronquiolite sem agente etiológico identificado.",
        "Pneumonia viral.",
        "Coinfecção respiratória.",
        "RT-PCR positivo para WUPyV ou KIPyV.",
        "Paciente imunossuprimido.",
        "Quadro respiratório recorrente.",
        "Painel molecular positivo."
      ],
      "Diagnóstico": [
        "RT-PCR em secreções respiratórias constitui o principal método diagnóstico.",
        "Painéis moleculares respiratórios permitem identificar simultaneamente diversos vírus respiratórios.",
        "A interpretação do resultado deve considerar a elevada frequência de coinfecções.",
        "A simples detecção do DNA viral não confirma necessariamente relação causal com o quadro clínico.",
        "O diagnóstico definitivo depende da correlação entre quadro clínico, epidemiologia e resultados laboratoriais."
      ],
      "Achados histológicos": [
        "Pouco caracterizados na literatura.",
        "Inflamação inespecífica do epitélio respiratório.",
        "Edema da mucosa.",
        "Bronquiolite viral quando presente."
      ],
      "Lâminas clássicas": [
        "Não existem alterações histológicas clássicas específicas."
      ],
      "Alterações laboratoriais": [
        "RT-PCR positivo: detecta DNA viral em secreções respiratórias.",
        "Hemograma geralmente normal ou discretamente alterado.",
        "PCR discretamente elevada: pode refletir inflamação respiratória.",
        "Hipoxemia: ocorre apenas nas formas pulmonares graves.",
        "Coinfecção com outros vírus é frequente nos painéis moleculares."
      ],
      "Complicações": [
        "Bronquiolite.",
        "Pneumonia viral.",
        "Insuficiência respiratória em pacientes vulneráveis.",
        "Exacerbação de asma.",
        "Exacerbação de DPOC.",
        "Necessidade de hospitalização.",
        "Óbito raro, geralmente associado à imunossupressão importante."
      ],
      "Imunologia": [
        "O DNA viral é reconhecido por sensores intracelulares como cGAS-STING e TLR9.",
        "Macrófagos e células dendríticas iniciam a resposta imune produzindo interferons tipo I.",
        "Células NK participam do controle inicial da infecção.",
        "Linfócitos T CD8+ eliminam células infectadas.",
        "Linfócitos T CD4+ auxiliam na produção de anticorpos.",
        "A imunidade após infecção parece duradoura, embora ainda pouco estudada.",
        "A maioria das informações imunológicas deriva de estudos moleculares e experimentais."
      ],
      "Evasão imune": [
        "As proteínas Large T e Small T modulam o ciclo celular e favorecem a replicação viral.",
        "A replicação nuclear protege parcialmente o DNA viral da detecção imediata pelos sensores citoplasmáticos.",
        "A persistência viral pode ocorrer por longos períodos após a infecção inicial.",
        "A resposta de interferons tipo I pode ser parcialmente reduzida durante a infecção.",
        "A elevada frequência de coinfecções dificulta definir o papel patogênico exclusivo do vírus.",
        "A maioria das infecções ocorre precocemente na infância, sugerindo persistência ou reinfecções ao longo da vida.",
        "A resposta inflamatória do hospedeiro parece contribuir mais para os sintomas do que o efeito citopático direto.",
        "Os mecanismos completos de evasão imune ainda não estão totalmente esclarecidos."
      ],
      "Vigilância, prevenção e controle": [
        "Higienização frequente das mãos reduz a transmissão por contato.",
        "Etiqueta respiratória diminui a disseminação por gotículas.",
        "Limpeza de superfícies compartilhadas reduz a transmissão indireta.",
        "Pacientes sintomáticos devem evitar contato próximo com indivíduos vulneráveis.",
        "Não existe vacina disponível contra os poliomavírus WU e KI.",
        "Também não há imunoprofilaxia passiva específica.",
        "A vigilância epidemiológica é realizada principalmente por estudos moleculares e painéis respiratórios.",
        "A interpretação dos exames deve considerar a elevada frequência de detecção assintomática e de coinfecções."
      ],
      "Tratamento": [
        "O tratamento é exclusivamente de suporte.",
        "Hidratação adequada e controle da febre são suficientes para a maioria dos pacientes.",
        "Oxigenoterapia está indicada quando ocorre hipoxemia.",
        "Pacientes com insuficiência respiratória podem necessitar de ventilação não invasiva ou ventilação mecânica.",
        "Não existem antivirais específicos aprovados para WUPyV ou KIPyV.",
        "Antibióticos não são indicados, exceto quando houver infecção bacteriana secundária comprovada.",
        "Pacientes imunossuprimidos devem receber acompanhamento clínico mais rigoroso."
      ],
      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana por tratar-se de um vírus.",
        "Como não existem antivirais específicos aprovados, resistência antiviral não possui relevância clínica atualmente.",
        "A principal abordagem permanece baseada em medidas de suporte clínico.",
        "Mais estudos são necessários para definir estratégias terapêuticas específicas."
      ]
    },
    "diferenciais": [
      [
        "Vírus Sincicial Respiratório",
        "Principal causa de bronquiolite em lactentes, com associação clínica muito mais bem estabelecida."
      ],
      [
        "Metapneumovírus Humano",
        "Produz bronquiolite e pneumonia semelhantes, porém possui papel etiológico claramente reconhecido."
      ],
      [
        "Rinovírus",
        "Predomina infecção das vias aéreas superiores e resfriado comum."
      ],
      [
        "Adenovírus",
        "Frequentemente apresenta conjuntivite, faringite e febre prolongada."
      ],
      [
        "Influenza",
        "Caracteriza-se por início abrupto, febre alta e mialgia intensa."
      ],
      [
        "Bocavírus Humano",
        "Também apresenta elevada frequência de coinfecções respiratórias e acomete principalmente crianças pequenas."
      ],
      [
        "Coronavírus",
        "Pode causar pneumonia viral semelhante, sendo diferenciado principalmente pelos testes moleculares."
      ]
    ],
    "tags": [
      "#WUPyV",
      "#KIPyV",
      "#WU",
      "#KI",
      "#Polyomavirus",
      "#Polyomaviridae",
      "#Betapolyomavirus",
      "#LargeT",
      "#SmallT",
      "#DNACircular",
      "#VirusNaoEnvelopado",
      "#Bronquiolite",
      "#PneumoniaViral",
      "#Coinfeccao",
      "#PCR",
      "#VirusRespiratorio",
      "#Lactente",
      "#Imunossuprimido",
      "#PersistenciaViral",
      "#ViasAereas"
    ]
  },
  "leishmaniose_tegumentar": {
    "nome": "Leishmaniose Tegumentar",
    "grupo": "Protozooses",
    "agenteCurto": "Leishmania spp.",
    "agente": "Protozoários do gênero Leishmania, família Trypanosomatidae. Nas Américas, as principais espécies causadoras são Leishmania (Viannia) braziliensis, L. amazonensis, L. guyanensis e L. major, sendo L. braziliensis a principal responsável pela forma mucocutânea.",
    "transmissao": "Picada da fêmea infectada do flebotomíneo (mosquito-palha), que inocula promastigotas metacíclicos na pele.",
    "orgaos": "Pele, derme, mucosas, linfonodos regionais e macrófagos teciduais.",
    "diagnostico": "Pesquisa direta do parasito, histopatologia, cultura, PCR e testes imunológicos auxiliares.",
    "laboratorio": "Pesquisa parasitológica direta, cultura, PCR e testes sorológicos em situações específicas.",
    "complicacoes": "Destruição mucosa, deformidades faciais, infecção bacteriana secundária, cicatrizes permanentes e comprometimento funcional.",
    "sintomas": [
      {
        "nome": "ulcera em borda de vulcao",
        "peso": 5
      },
      {
        "nome": "leishmaniose tegumentar",
        "peso": 5
      },
      {
        "nome": "mosquito palha",
        "peso": 5
      },
      {
        "nome": "lesao cutanea cronica",
        "peso": 5
      },
      {
        "nome": "forma mucocutanea",
        "peso": 5
      },
      {
        "nome": "ulcera indolor",
        "peso": 4
      },
      {
        "nome": "bordas elevadas",
        "peso": 4
      },
      {
        "nome": "lesao de pele",
        "peso": 4
      },
      {
        "nome": "lesoes disseminadas",
        "peso": 4
      },
      {
        "nome": "lesoes em mucosa nasal",
        "peso": 4
      },
      {
        "nome": "epistaxe",
        "peso": 3
      },
      {
        "nome": "obstrucao nasal",
        "peso": 3
      },
      {
        "nome": "linfadenopatia regional",
        "peso": 3
      },
      {
        "nome": "destruicao de cartilagem",
        "peso": 3
      },
      {
        "nome": "cicatriz permanente",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "A leishmaniose tegumentar é uma zoonose causada por protozoários do gênero Leishmania que acomete principalmente pele e mucosas. Apresenta evolução crônica e diferentes formas clínicas, dependendo da espécie envolvida e da resposta imune do hospedeiro.",
      "Agente etiológico": "Protozoários intracelulares obrigatórios do gênero Leishmania, família Trypanosomatidae. Nas Américas destacam-se Leishmania braziliensis, L. amazonensis, L. guyanensis e outras espécies responsáveis pelas diferentes apresentações clínicas.",
      "Nomenclatura": [
        "LT = Leishmaniose Tegumentar.",
        "LTA = Leishmaniose Tegumentar Americana.",
        "Forma cutânea localizada.",
        "Forma mucocutânea.",
        "Forma disseminada.",
        "Forma difusa."
      ],
      "Características microbiológicas": [
        "Protozoário da família Trypanosomatidae.",
        "Organismo unicelular.",
        "Possui duas formas evolutivas principais.",
        "Promastigota: forma flagelada presente no flebotomíneo.",
        "Amastigota: forma intracelular presente nos mamíferos.",
        "Multiplica-se por divisão binária.",
        "Habita preferencialmente macrófagos."
      ],
      "Fatores de virulência": [
        "Lipofosfoglicano (LPG) protege contra lise pelo complemento.",
        "GP63 facilita invasão e sobrevivência intracelular.",
        "Resistência ao ambiente ácido do fagolisossomo.",
        "Capacidade de sobreviver dentro de macrófagos.",
        "Indução de mecanismos imunorreguladores que favorecem persistência.",
        "Variação entre espécies determina diferentes manifestações clínicas."
      ],
      "Formas de infecção": "A transmissão ocorre exclusivamente pela picada da fêmea do flebotomíneo infectado. Durante a hematofagia são inoculados promastigotas metacíclicos na pele, que são fagocitados por macrófagos, transformam-se em amastigotas e passam a multiplicar-se intracelularmente.",
      "Epidemiologia e fatores de risco": [
        "Zoonose amplamente distribuída na América Latina.",
        "Brasil está entre os países com maior número de casos.",
        "Reservatórios silvestres incluem roedores, marsupiais e outros mamíferos.",
        "Desmatamento favorece aproximação entre homem e vetor.",
        "Expansão para áreas periurbanas.",
        "Exposição ocupacional em áreas florestais.",
        "Habitações próximas à mata.",
        "Baixas condições sanitárias.",
        "Imunossupressão aumenta risco de formas graves."
      ],
      "Patogênese": [
        "Picada do flebotomíneo infectado.",
        "Inoculação de promastigotas metacíclicos na pele.",
        "Fagocitose pelos macrófagos.",
        "Transformação em amastigotas.",
        "Multiplicação intracelular.",
        "Ruptura celular e infecção de novos macrófagos.",
        "Resposta inflamatória celular determina o padrão clínico.",
        "Disseminação linfática ou hematogênica pode acometer mucosas.",
        "A intensidade da resposta imune determina a quantidade de parasitos e a gravidade das lesões."
      ],
      "Órgãos e células afetados": "A Leishmania infecta principalmente macrófagos da derme e do tecido subcutâneo. Nas formas mucocutâneas acomete mucosas nasal, oral, faríngea e laríngea. Participam da resposta imune macrófagos, células dendríticas, neutrófilos, linfócitos T CD4+, linfócitos T CD8+ e células NK.",
      "Manifestações clínicas": [
        "A forma cutânea localizada apresenta úlcera única ou poucas lesões, indolores, de crescimento lento, com bordas elevadas e fundo granuloso, conhecidas como úlcera em borda de vulcão.",
        "Linfangite e linfadenopatia regional podem preceder o aparecimento da úlcera.",
        "A forma disseminada caracteriza-se por dezenas ou centenas de lesões distribuídas pelo corpo, geralmente associadas à disseminação hematogênica.",
        "A forma difusa apresenta múltiplos nódulos e placas infiltradas, com grande carga parasitária e ausência de ulceração significativa.",
        "A forma mucocutânea pode surgir meses ou anos após a lesão cutânea inicial, acometendo principalmente septo nasal, palato, faringe e laringe.",
        "Obstrução nasal, epistaxe, rouquidão, disfagia e destruição progressiva da cartilagem nasal são manifestações típicas da forma mucosa.",
        "Infecção bacteriana secundária pode ocorrer nas lesões ulceradas.",
        "A evolução costuma ser crônica quando não tratada."
      ],
      "Achados para suspeita diagnóstica": [
        "Úlcera cutânea crônica indolor.",
        "Bordas elevadas em aspecto de vulcão.",
        "Residência ou viagem para área endêmica.",
        "História de picada de mosquito-palha.",
        "Linfadenopatia regional.",
        "Lesão mucosa nasal ou oral.",
        "Epistaxe recorrente.",
        "Destruição do septo nasal.",
        "PCR positiva para Leishmania.",
        "Amastigotas identificadas na lesão."
      ],
      "Diagnóstico": [
        "A pesquisa direta do parasito em raspado ou impressão da lesão constitui método de elevada especificidade.",
        "A biópsia com exame histopatológico pode demonstrar amastigotas e reação granulomatosa.",
        "A cultura em meio NNN permite isolamento do parasito.",
        "A PCR apresenta elevada sensibilidade e auxilia na identificação da espécie.",
        "A intradermorreação de Montenegro evidencia resposta imune celular, porém não diferencia infecção ativa de infecção passada.",
        "Sorologia possui utilidade limitada na forma tegumentar devido à menor resposta humoral.",
        "O diagnóstico deve sempre ser correlacionado aos dados epidemiológicos e clínicos."
      ],
      "Achados histológicos": [
        "Granuloma inflamatório crônico.",
        "Macrófagos contendo amastigotas.",
        "Infiltrado linfoplasmocitário.",
        "Células gigantes multinucleadas.",
        "Necrose variável conforme a resposta imune.",
        "Fibrose nas lesões antigas."
      ],
      "Lâminas clássicas": [
        "Amastigotas intracelulares em macrófagos.",
        "Granuloma leishmaniótico.",
        "Macrófagos repletos de parasitos na forma difusa.",
        "Úlcera cutânea com infiltrado inflamatório crônico."
      ],
      "Alterações laboratoriais": [
        "Pesquisa direta positiva: demonstra amastigotas intracelulares nas lesões.",
        "PCR positiva: apresenta elevada sensibilidade e identifica a espécie de Leishmania.",
        "Intradermorreação de Montenegro positiva: indica resposta imune celular contra o parasito.",
        "Histopatologia compatível: evidencia granuloma e macrófagos parasitados.",
        "Sorologia geralmente pouco sensível: ocorre devido à resposta humoral discreta na forma cutânea."
      ],
      "Complicações": [
        "Destruição de mucosas.",
        "Perfuração do septo nasal.",
        "Deformidades faciais permanentes.",
        "Comprometimento da fala e da deglutição.",
        "Infecção bacteriana secundária.",
        "Fibrose cicatricial.",
        "Recidivas.",
        "Impacto psicológico importante devido às sequelas estéticas."
      ],
      "Imunologia": [
        "Macrófagos fagocitam promastigotas, que se transformam em amastigotas no fagolisossomo.",
        "A resposta Th1, com produção de IFN-γ e TNF-α, ativa macrófagos e favorece eliminação do parasito.",
        "Óxido nítrico produzido pelos macrófagos constitui importante mecanismo leishmanicida.",
        "A resposta Th2, com IL-4 e IL-10, reduz a ativação macrofágica e favorece persistência da infecção.",
        "Na forma difusa predomina anergia celular, com elevada carga parasitária.",
        "Na forma mucocutânea ocorre intensa resposta celular com poucos parasitos, sendo grande parte da destruição tecidual causada pela própria resposta imune.",
        "A formação de granulomas contribui para conter a disseminação do parasito."
      ],
      "Evasão imune": [
        "O lipofosfoglicano (LPG) reduz a ativação do sistema complemento e dificulta a destruição do parasito logo após a inoculação.",
        "A metaloprotease GP63 inativa proteínas do complemento e interfere na ativação dos macrófagos.",
        "A Leishmania sobrevive e multiplica-se no interior dos fagolisossomos dos macrófagos, resistindo ao ambiente ácido.",
        "A produção de IL-10 e TGF-β reduz a atividade microbicida dos macrófagos e favorece persistência da infecção.",
        "A inibição da produção de óxido nítrico diminui a capacidade leishmanicida dos macrófagos.",
        "A permanência intracelular protege o parasito da ação direta dos anticorpos.",
        "Na forma difusa ocorre importante deficiência da resposta celular específica (anergia), permitindo intensa multiplicação parasitária.",
        "Na forma mucocutânea poucos parasitos persistem, porém a resposta inflamatória exagerada é responsável pela maior parte da destruição tecidual."
      ],
      "Vigilância, prevenção e controle": [
        "Controle do vetor por meio de inseticidas e manejo ambiental reduz a transmissão.",
        "Uso de repelentes, roupas de mangas longas e mosquiteiros impregnados diminui o contato com flebotomíneos.",
        "Limpeza de quintais, remoção de matéria orgânica e manejo adequado de resíduos reduzem criadouros do vetor.",
        "Evitar exposição ao entardecer e durante a noite em áreas endêmicas reduz o risco de infecção.",
        "Reservatórios domésticos e silvestres devem ser monitorados conforme protocolos de vigilância.",
        "Diagnóstico e tratamento precoces reduzem complicações e sequelas.",
        "A notificação dos casos permite monitoramento epidemiológico e planejamento das ações de controle.",
        "Não existe vacina disponível para uso rotineiro em humanos."
      ],
      "Tratamento": [
        "Os antimoniais pentavalentes constituem o tratamento de primeira linha na maioria dos casos.",
        "Antimoniato de meglumina permanece como principal opção terapêutica em muitos protocolos nacionais.",
        "Anfotericina B lipossomal é indicada para pacientes com contraindicação aos antimoniais, doença grave ou falha terapêutica.",
        "Pentamidina pode ser utilizada em algumas espécies e situações específicas.",
        "Miltefosina constitui alternativa oral disponível em alguns países e para determinadas espécies.",
        "O tratamento deve considerar a espécie envolvida, localização das lesões, forma clínica e condições do paciente.",
        "As lesões devem ser acompanhadas até completa cicatrização e monitoradas quanto à recidiva."
      ],
      "Resistência medicamentosa": [
        "A resistência aos antimoniais pentavalentes ocorre por redução do acúmulo intracelular do fármaco e aumento de mecanismos de efluxo.",
        "Alterações metabólicas do parasito reduzem a conversão do antimônio pentavalente em sua forma ativa.",
        "A pressão seletiva decorrente de tratamentos inadequados favorece o surgimento de cepas resistentes.",
        "A resistência apresenta distribuição variável conforme a espécie de Leishmania e a região geográfica.",
        "Casos refratários podem necessitar de anfotericina B lipossomal, pentamidina ou miltefosina."
      ]
    },
    "diferenciais": [
      [
        "Esporotricose",
        "Apresenta nódulos e lesões ulceradas seguindo trajeto linfático, geralmente após inoculação traumática por fungo."
      ],
      [
        "Paracoccidioidomicose",
        "Úlceras mucosas dolorosas com aspecto moriforme e acometimento pulmonar associado."
      ],
      [
        "Tuberculose cutânea",
        "Evolução crônica granulomatosa com BAAR ou PCR para Mycobacterium positivos."
      ],
      [
        "Hanseníase",
        "Lesões cutâneas associadas à perda de sensibilidade e comprometimento de nervos periféricos."
      ],
      [
        "Carcinoma espinocelular",
        "Úlcera crônica infiltrada em áreas fotoexpostas, confirmada por biópsia."
      ],
      [
        "Pioderma bacteriano",
        "Úlceras dolorosas, exsudativas e com boa resposta à antibioticoterapia."
      ],
      [
        "Leishmaniose visceral",
        "Caracteriza-se por febre prolongada, hepatoesplenomegalia e pancitopenia, sem predomínio de lesões cutâneas ulceradas."
      ]
    ],
    "tags": [
      "#LeishmanioseTegumentar",
      "#LTA",
      "#Leishmania",
      "#LeishmaniaBraziliensis",
      "#LeishmaniaAmazonensis",
      "#MosquitoPalha",
      "#Flebotomineo",
      "#Promastigota",
      "#Amastigota",
      "#Macrofago",
      "#Granuloma",
      "#Montenegro",
      "#GP63",
      "#Lipofosfoglicano",
      "#AntimoniatoDeMeglumina",
      "#AnfotericinaB",
      "#Pentamidina",
      "#Miltefosina",
      "#FormaMucocutanea",
      "#UlceraEmBordaDeVulcao"
    ]
  },
  "leishmaniose_visceral": {
    "nome": "Leishmaniose Visceral (Calazar)",
    "grupo": "Protozooses",
    "agenteCurto": "Leishmania infantum",
    "agente": "Protozoários do gênero Leishmania, principalmente Leishmania infantum (sinônimo L. chagasi nas Américas), pertencente à família Trypanosomatidae. É a forma mais grave da leishmaniose, caracterizada por infecção sistêmica do sistema fagocítico mononuclear.",
    "transmissao": "Picada da fêmea infectada do flebotomíneo (mosquito-palha), que inocula promastigotas metacíclicos durante a hematofagia.",
    "orgaos": "Baço, fígado, medula óssea, linfonodos e sistema fagocítico mononuclear.",
    "diagnostico": "Pesquisa parasitológica, testes rápidos imunocromatográficos, sorologia, PCR e mielograma.",
    "laboratorio": "Pancitopenia, hipergamaglobulinemia policlonal, hipoalbuminemia e demonstração do parasito em medula óssea ou outros tecidos.",
    "complicacoes": "Hemorragias, infecções bacterianas secundárias, insuficiência hepática, insuficiência renal, síndrome hemofagocítica, choque séptico e óbito.",
    "sintomas": [
      {
        "nome": "calazar",
        "peso": 5
      },
      {
        "nome": "leishmaniose visceral",
        "peso": 5
      },
      {
        "nome": "febre prolongada",
        "peso": 5
      },
      {
        "nome": "hepatoesplenomegalia",
        "peso": 5
      },
      {
        "nome": "esplenomegalia",
        "peso": 5
      },
      {
        "nome": "pancitopenia",
        "peso": 5
      },
      {
        "nome": "mosquito palha",
        "peso": 4
      },
      {
        "nome": "perda de peso",
        "peso": 4
      },
      {
        "nome": "anemia",
        "peso": 4
      },
      {
        "nome": "hipergamaglobulinemia",
        "peso": 4
      },
      {
        "nome": "fraqueza",
        "peso": 3
      },
      {
        "nome": "sangramento",
        "peso": 3
      },
      {
        "nome": "infeccoes recorrentes",
        "peso": 3
      },
      {
        "nome": "edema",
        "peso": 2
      },
      {
        "nome": "caquexia",
        "peso": 2
      }
    ],
    "resumo": {
      "Identificação": "A leishmaniose visceral, também conhecida como calazar, é uma zoonose sistêmica potencialmente fatal causada por protozoários do gênero Leishmania. Caracteriza-se por infecção disseminada do sistema fagocítico mononuclear, produzindo febre prolongada, hepatoesplenomegalia e pancitopenia.",
      "Agente etiológico": "Leishmania infantum (sinônimo Leishmania chagasi nas Américas), protozoário intracelular obrigatório pertencente à família Trypanosomatidae.",
      "Nomenclatura": [
        "LV = Leishmaniose Visceral.",
        "Calazar deriva do hindi 'kala-azar', significando 'febre negra'.",
        "Leishmania infantum é atualmente a denominação mais aceita para o agente das Américas."
      ],
      "Características microbiológicas": [
        "Protozoário da família Trypanosomatidae.",
        "Organismo unicelular.",
        "Promastigota: forma flagelada presente no vetor.",
        "Amastigota: forma intracelular presente em macrófagos.",
        "Multiplica-se por divisão binária.",
        "Parasita obrigatório de células do sistema fagocítico mononuclear.",
        "Replicação ocorre no interior dos fagolisossomos."
      ],
      "Fatores de virulência": [
        "Lipofosfoglicano (LPG) protege contra lise pelo complemento.",
        "Metaloprotease GP63 facilita invasão e sobrevivência intracelular.",
        "Resistência ao ambiente ácido do fagolisossomo.",
        "Capacidade de sobreviver e multiplicar-se em macrófagos.",
        "Modulação da resposta imune por IL-10 e TGF-β.",
        "Disseminação pelo sistema mononuclear fagocítico."
      ],
      "Formas de infecção": "A transmissão ocorre pela picada da fêmea do flebotomíneo infectado. Os promastigotas inoculados são fagocitados por macrófagos, transformam-se em amastigotas e disseminam-se pela corrente sanguínea para baço, fígado, medula óssea e linfonodos.",
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial, predominando em regiões tropicais e subtropicais.",
        "Brasil concentra grande parte dos casos da América Latina.",
        "O cão doméstico constitui o principal reservatório urbano.",
        "Raposas e outros mamíferos atuam como reservatórios silvestres.",
        "Desmatamento e urbanização favorecem expansão da doença.",
        "Desnutrição aumenta risco de evolução grave.",
        "Crianças pequenas e imunossuprimidos apresentam maior vulnerabilidade.",
        "Coinfecção por HIV aumenta incidência, gravidade e recidivas."
      ],
      "Patogênese": [
        "Picada do flebotomíneo infectado.",
        "Inoculação de promastigotas metacíclicos.",
        "Fagocitose pelos macrófagos.",
        "Transformação em amastigotas.",
        "Multiplicação intracelular.",
        "Disseminação pelo sistema mononuclear fagocítico.",
        "Infiltração de baço, fígado, medula óssea e linfonodos.",
        "Supressão da hematopoiese e hiperesplenismo produzem pancitopenia.",
        "Ativação policlonal de linfócitos B leva à hipergamaglobulinemia.",
        "A resposta imune ineficaz permite persistência e progressão da infecção."
      ],
      "Órgãos e células afetados": "A Leishmania infantum infecta principalmente macrófagos do sistema fagocítico mononuclear presentes na medula óssea, baço, fígado, linfonodos e, secundariamente, outros órgãos. Participam da resposta imune macrófagos, células dendríticas, linfócitos T CD4+, linfócitos T CD8+, células NK e linfócitos B.",
      "Manifestações clínicas": [
        "Febre prolongada, geralmente diária ou irregular, com evolução por semanas ou meses.",
        "Esplenomegalia progressiva e volumosa constitui o principal achado clínico.",
        "Hepatomegalia frequentemente acompanha o aumento do baço.",
        "Perda de peso, anorexia e caquexia ocorrem nas fases avançadas.",
        "Palidez cutaneomucosa decorrente da anemia.",
        "Fraqueza intensa e prostração progressiva.",
        "Edema e ascite podem ocorrer devido à hipoalbuminemia.",
        "Epistaxe, gengivorragia e outras hemorragias resultam principalmente da trombocitopenia.",
        "Infecções bacterianas recorrentes são frequentes devido à leucopenia.",
        "Sem tratamento, a doença evolui progressivamente para insuficiência orgânica e óbito."
      ],
      "Achados para suspeita diagnóstica": [
        "Febre prolongada.",
        "Esplenomegalia volumosa.",
        "Hepatomegalia.",
        "Pancitopenia.",
        "Hipergamaglobulinemia.",
        "Perda ponderal.",
        "Residência em área endêmica.",
        "Contato com cães infectados.",
        "Teste rápido positivo.",
        "Amastigotas identificadas na medula óssea."
      ],
      "Diagnóstico": [
        "A demonstração de amastigotas em aspirado de medula óssea constitui um dos principais métodos confirmatórios.",
        "O aspirado esplênico apresenta maior sensibilidade, porém maior risco de complicações hemorrágicas.",
        "A PCR apresenta elevada sensibilidade e permite confirmação do diagnóstico.",
        "Testes rápidos imunocromatográficos baseados no antígeno rK39 são amplamente utilizados para triagem.",
        "Sorologias como ELISA e imunofluorescência indireta apresentam boa sensibilidade em imunocompetentes.",
        "Pacientes coinfectados por HIV podem apresentar sorologia falsamente negativa.",
        "O diagnóstico deve integrar dados clínicos, epidemiológicos e laboratoriais."
      ],
      "Achados histológicos": [
        "Macrófagos repletos de amastigotas.",
        "Hiperplasia do sistema fagocítico mononuclear.",
        "Congestão esplênica.",
        "Granulomas hepáticos discretos.",
        "Hemofagocitose em casos graves.",
        "Hipoplasia medular relativa."
      ],
      "Lâminas clássicas": [
        "Amastigotas intracelulares em macrófagos.",
        "Medula óssea parasitada.",
        "Baço com hiperplasia da polpa vermelha.",
        "Macrófagos repletos de corpúsculos de Leishman-Donovan."
      ],
      "Alterações laboratoriais": [
        "Anemia: resulta da infiltração medular, hemofagocitose e hiperesplenismo.",
        "Leucopenia: decorre da supressão medular e do sequestro esplênico.",
        "Trombocitopenia: causada por hiperesplenismo e comprometimento da medula óssea.",
        "Pancitopenia: consequência da infiltração do sistema hematopoético.",
        "Hipergamaglobulinemia policlonal: resulta da intensa ativação policlonal de linfócitos B.",
        "Hipoalbuminemia: decorre da resposta inflamatória crônica e da redução da síntese hepática.",
        "Velocidade de hemossedimentação elevada: reflete inflamação sistêmica.",
        "Teste rápido rK39 positivo: detecta anticorpos específicos contra Leishmania.",
        "PCR positiva: confirma a presença do DNA do parasito.",
        "Amastigotas na medula óssea: representam o padrão de referência parasitológico."
      ],
      "Complicações": [
        "Infecções bacterianas secundárias.",
        "Sepse.",
        "Hemorragias graves.",
        "Síndrome hemofagocítica.",
        "Insuficiência hepática.",
        "Insuficiência renal.",
        "Desnutrição grave.",
        "Choque séptico.",
        "Falência múltipla de órgãos.",
        "Óbito."
      ],
      "Imunologia": [
        "Macrófagos fagocitam promastigotas, que rapidamente se transformam em amastigotas.",
        "A resposta Th1, mediada principalmente por IFN-γ e TNF-α, promove ativação macrofágica e produção de óxido nítrico, favorecendo o controle da infecção.",
        "A resposta Th2, com produção de IL-4, IL-10 e TGF-β, reduz a atividade microbicida dos macrófagos e favorece proliferação do parasito.",
        "Há intensa ativação policlonal de linfócitos B, produzindo hipergamaglobulinemia pouco efetiva.",
        "A imunidade celular encontra-se funcionalmente deprimida durante a doença ativa.",
        "Macrófagos permanecem como principal nicho de replicação do parasito.",
        "A persistência do parasito mantém inflamação crônica e disfunção do sistema fagocítico mononuclear."
      ],
      "Evasão imune": [
        "O lipofosfoglicano (LPG) reduz a ativação do sistema complemento logo após a inoculação do parasito.",
        "A metaloprotease GP63 inativa proteínas do complemento e interfere na ativação dos macrófagos.",
        "A Leishmania sobrevive e multiplica-se no interior dos fagolisossomos dos macrófagos, resistindo ao ambiente ácido e às enzimas lisossômicas.",
        "A produção de IL-10 e TGF-β reduz a ativação macrofágica e diminui a produção de óxido nítrico.",
        "A inibição da atividade microbicida dos macrófagos favorece persistência e disseminação sistêmica do parasito.",
        "A permanência intracelular protege a Leishmania da ação direta dos anticorpos.",
        "A intensa ativação policlonal de linfócitos B produz grande quantidade de anticorpos pouco eficazes contra o parasito.",
        "A imunossupressão celular progressiva favorece elevada carga parasitária e evolução grave da doença."
      ],
      "Vigilância, prevenção e controle": [
        "O controle do vetor por inseticidas e manejo ambiental reduz a transmissão.",
        "Uso de repelentes, roupas compridas e mosquiteiros impregnados diminui o contato com flebotomíneos.",
        "Limpeza de quintais e remoção de matéria orgânica reduzem criadouros do vetor.",
        "O cão doméstico constitui o principal reservatório urbano e deve ser monitorado conforme as recomendações sanitárias.",
        "Diagnóstico e tratamento precoces reduzem mortalidade e interrompem a progressão da doença.",
        "Casos devem ser notificados para vigilância epidemiológica.",
        "Não existe vacina disponível para uso rotineiro em humanos.",
        "Programas integrados envolvendo vigilância humana, animal e ambiental são fundamentais para o controle da doença."
      ],
      "Tratamento": [
        "A anfotericina B lipossomal constitui o tratamento de escolha para pacientes graves, imunossuprimidos, idosos, gestantes e indivíduos com comorbidades importantes.",
        "Antimoniato de meglumina permanece como opção terapêutica em pacientes selecionados, desde que não existam contraindicações.",
        "Anfotericina B desoxicolato pode ser utilizada quando a formulação lipossomal não estiver disponível, embora apresente maior toxicidade.",
        "Miltefosina constitui alternativa oral disponível em alguns países e situações específicas.",
        "O tratamento inclui suporte clínico, correção de distúrbios hidroeletrolíticos, tratamento de infecções bacterianas secundárias e suporte nutricional.",
        "Pacientes coinfectados por HIV apresentam maior frequência de recaídas e podem necessitar de acompanhamento prolongado."
      ],
      "Resistência medicamentosa": [
        "A resistência aos antimoniais pentavalentes ocorre por redução do acúmulo intracelular do antimônio e aumento de mecanismos de efluxo.",
        "Alterações metabólicas do parasito diminuem a ativação do fármaco dentro da célula.",
        "A resistência apresenta distribuição variável conforme a espécie e a região geográfica.",
        "Casos refratários podem necessitar de anfotericina B lipossomal ou miltefosina.",
        "O tratamento inadequado ou incompleto favorece seleção de cepas resistentes."
      ]
    },
    "diferenciais": [
      [
        "Malária",
        "Apresenta febre periódica associada à infecção por Plasmodium, identificada pela gota espessa."
      ],
      [
        "Esquistossomose hepatoesplênica",
        "Provoca hepatoesplenomegalia e hipertensão portal, porém sem pancitopenia tão acentuada e com história epidemiológica distinta."
      ],
      [
        "Linfoma",
        "Pode causar febre, emagrecimento e esplenomegalia, sendo diferenciado por biópsia e exames hematológicos."
      ],
      [
        "Leucemia",
        "Produz pancitopenia e hepatoesplenomegalia, porém com alterações características na medula óssea e sangue periférico."
      ],
      [
        "Tuberculose disseminada",
        "Apresenta febre prolongada e emagrecimento, sendo confirmada por pesquisa de Mycobacterium tuberculosis."
      ],
      [
        "Histoplasmose disseminada",
        "Especialmente em imunossuprimidos, pode simular calazar com febre, hepatoesplenomegalia e pancitopenia."
      ],
      [
        "Leishmaniose tegumentar",
        "Predomina acometimento cutâneo ou mucoso, sem infiltração sistêmica do sistema fagocítico mononuclear."
      ]
    ],
    "tags": [
      "#LeishmanioseVisceral",
      "#Calazar",
      "#LeishmaniaInfantum",
      "#LeishmaniaChagasi",
      "#MosquitoPalha",
      "#Flebotomineo",
      "#Promastigota",
      "#Amastigota",
      "#Macrofago",
      "#Esplenomegalia",
      "#Hepatomegalia",
      "#Pancitopenia",
      "#Hipergamaglobulinemia",
      "#rK39",
      "#AnfotericinaB",
      "#AntimoniatoDeMeglumina",
      "#Miltefosina",
      "#GP63",
      "#Lipofosfoglicano",
      "#Protozoose"
    ]
  },
  "doenca_de_chagas": {
    "nome": "Doença de Chagas",
    "grupo": "Protozooses",
    "agenteCurto": "Trypanosoma cruzi",
    "agente": "Protozoário intracelular obrigatório Trypanosoma cruzi, pertencente à família Trypanosomatidae. Apresenta formas amastigota (intracelular), epimastigota (intestino do vetor) e tripomastigota (circulante e infectante).",
    "transmissao": "Principalmente por contaminação da pele ou mucosas com fezes do barbeiro após a picada. Também ocorre por transmissão oral, transfusão sanguínea, transplante de órgãos, transmissão congênita, acidentes laboratoriais e, raramente, aleitamento materno.",
    "orgaos": "Coração, plexos nervosos do tubo digestivo, sistema fagocítico mononuclear, músculos, sistema nervoso central (reativação) e qualquer célula nucleada durante a fase aguda.",
    "diagnostico": "Métodos parasitológicos diretos na fase aguda e sorologia com dois testes distintos na fase crônica, podendo ser complementados por PCR.",
    "laboratorio": "Parasitemia elevada na fase aguda, sorologia IgG positiva na fase crônica, PCR e alterações inespecíficas do hemograma.",
    "complicacoes": "Miocardiopatia chagásica, insuficiência cardíaca, arritmias, morte súbita, megaesôfago, megacólon, tromboembolismo, reativação em imunossuprimidos e óbito.",
  
    "sintomas": [
      { "nome": "sinal de romana", "peso": 5 },
      { "nome": "chagoma de inoculacao", "peso": 5 },
      { "nome": "doenca de chagas", "peso": 5 },
      { "nome": "barbeiro", "peso": 5 },
      { "nome": "tripanossoma cruzi", "peso": 5 },
      { "nome": "miocardiopatia chagasica", "peso": 5 },
      { "nome": "megaesofago", "peso": 5 },
      { "nome": "megacolon", "peso": 5 },
      { "nome": "febre prolongada", "peso": 4 },
      { "nome": "hepatoesplenomegalia", "peso": 4 },
      { "nome": "edema bipalpebral", "peso": 4 },
      { "nome": "arritmia", "peso": 4 },
      { "nome": "insuficiencia cardiaca", "peso": 4 },
      { "nome": "disfagia", "peso": 3 },
      { "nome": "constipacao cronica", "peso": 3 }
    ],
  
    "resumo": {
      "Identificação": "A doença de Chagas é uma zoonose causada pelo protozoário Trypanosoma cruzi. Apresenta fase aguda geralmente oligossintomática e fase crônica, que pode evoluir para formas cardíaca, digestiva, mista ou permanecer indeterminada.",
  
      "Agente etiológico": "Trypanosoma cruzi, protozoário da família Trypanosomatidae, capaz de infectar praticamente qualquer célula nucleada do hospedeiro.",
  
      "Nomenclatura": [
        "DC = Doença de Chagas.",
        "Tripanossomíase Americana.",
        "T. cruzi = Trypanosoma cruzi.",
        "Forma aguda.",
        "Forma crônica indeterminada.",
        "Forma cardíaca.",
        "Forma digestiva.",
        "Forma mista."
      ],
  
      "Características microbiológicas": [
        "Protozoário unicelular flagelado.",
        "Família Trypanosomatidae.",
        "Possui cinetoplasto rico em DNA mitocondrial.",
        "Amastigota: forma intracelular replicativa.",
        "Tripomastigota: forma circulante infectante.",
        "Epimastigota: forma replicativa presente no intestino do vetor.",
        "Multiplica-se por divisão binária."
      ],
  
      "Fatores de virulência": [
        "Capacidade de invadir células não fagocíticas.",
        "Escape do vacúolo parasitóforo para o citoplasma.",
        "Sobrevivência intracelular prolongada.",
        "Grande capacidade de disseminação hematogênica.",
        "Persistência crônica nos tecidos.",
        "Predileção por músculo cardíaco e plexos nervosos entéricos."
      ],
  
      "Formas de infecção": "A principal transmissão ocorre pela contaminação da pele ou mucosas com fezes do barbeiro durante ou após a picada. Também pode ocorrer por via oral, transfusão sanguínea, transplante de órgãos, transmissão congênita, acidentes laboratoriais e, raramente, aleitamento materno.",
  
      "Epidemiologia e fatores de risco": [
        "Endêmica da América Latina.",
        "Brasil possui importante carga histórica da doença.",
        "Reservatórios incluem cães, gatos, gambás, tatus, roedores e diversos mamíferos silvestres.",
        "Vetores pertencem principalmente aos gêneros Triatoma, Rhodnius e Panstrongylus.",
        "Habitações precárias favorecem domiciliação do vetor.",
        "Consumo de alimentos contaminados favorece surtos por transmissão oral.",
        "Imunossupressão aumenta risco de reativação.",
        "Migração internacional levou a doença para países não endêmicos."
      ],
  
      "Patogênese": [
        "Contaminação por tripomastigotas metacíclicos.",
        "Penetração pela pele lesionada ou mucosas.",
        "Invasão de células nucleadas.",
        "Escape do vacúolo parasitóforo para o citoplasma.",
        "Transformação em amastigotas.",
        "Multiplicação intracelular.",
        "Ruptura celular com liberação de tripomastigotas.",
        "Disseminação hematogênica para múltiplos órgãos.",
        "Na fase crônica ocorre persistência parasitária associada à resposta inflamatória prolongada, principalmente em coração e plexos nervosos do tubo digestivo."
      ],
  "Órgãos e células afetados": "Durante a fase aguda o Trypanosoma cruzi pode invadir praticamente qualquer célula nucleada. Na fase crônica apresenta tropismo principalmente por cardiomiócitos e neurônios dos plexos mioentérico (Auerbach) e submucoso (Meissner). Também acomete macrófagos, células dendríticas, células de Kupffer, linfócitos T CD4+, T CD8+, células NK e fibroblastos.",
  
  "Manifestações clínicas": [
    "A fase aguda é assintomática na maioria dos casos.",
    "Quando sintomática, cursa com febre prolongada, mal-estar, cefaleia, mialgia e exantema.",
    "O sinal de Romaña caracteriza-se por edema bipalpebral unilateral quando a porta de entrada é conjuntival.",
    "O chagoma de inoculação consiste em lesão inflamatória no local da entrada do parasito.",
    "Pode ocorrer hepatoesplenomegalia, linfadenomegalia generalizada e edema.",
    "Miocardite aguda pode manifestar-se por arritmias, insuficiência cardíaca e alterações eletrocardiográficas.",
    "Na fase crônica indeterminada o paciente permanece assintomático, porém com sorologia positiva.",
    "A forma cardíaca manifesta-se por arritmias, bloqueios de condução, insuficiência cardíaca, aneurisma apical e morte súbita.",
    "A forma digestiva provoca megaesôfago com disfagia e regurgitação, além de megacólon com constipação crônica.",
    "Pacientes imunossuprimidos podem apresentar reativação com meningoencefalite ou miocardite grave."
  ],
  
  "Achados para suspeita diagnóstica": [
    "Sinal de Romaña.",
    "Chagoma de inoculação.",
    "Contato com barbeiro.",
    "Consumo de açaí ou caldo de cana contaminados.",
    "Febre prolongada em área endêmica.",
    "Miocardite sem causa definida.",
    "Megaesôfago.",
    "Megacólon.",
    "Sorologia positiva para T. cruzi.",
    "Tripomastigotas visualizados no sangue."
  ],
  
  "Diagnóstico": [
    "Na fase aguda utilizam-se métodos parasitológicos diretos devido à elevada parasitemia.",
    "Gota espessa e esfregaço sanguíneo permitem visualizar tripomastigotas.",
    "Micro-hematócrito aumenta a sensibilidade na fase aguda.",
    "Hemocultura e xenodiagnóstico podem ser utilizados em situações específicas.",
    "PCR apresenta elevada sensibilidade principalmente na fase aguda e reativação.",
    "Na fase crônica utilizam-se pelo menos dois testes sorológicos de metodologias diferentes.",
    "ELISA, imunofluorescência indireta e hemaglutinação indireta são os exames mais utilizados.",
    "Casos inconclusivos podem necessitar testes confirmatórios adicionais."
  ],
  
  "Achados histológicos": [
    "Ninhos de amastigotas intracelulares.",
    "Miocardite linfocitária.",
    "Fibrose miocárdica.",
    "Destruição de neurônios do plexo mioentérico.",
    "Inflamação crônica focal.",
    "Hipertrofia e dilatação cardíaca nas fases avançadas."
  ],
  
  "Lâminas clássicas": [
    "Tripomastigotas no sangue periférico.",
    "Ninhos de amastigotas em fibras musculares cardíacas.",
    "Miocardite crônica.",
    "Destruição do plexo mioentérico."
  ],
  
  "Alterações laboratoriais": [
    "Tripomastigotas circulantes: encontrados na fase aguda por gota espessa ou esfregaço.",
    "PCR positiva: detecta DNA do T. cruzi principalmente na fase aguda e reativação.",
    "Sorologia IgG positiva: confirma infecção crônica quando dois testes distintos são reagentes.",
    "Leucocitose discreta: pode ocorrer na fase aguda.",
    "Linfocitose: frequente nas primeiras semanas de infecção.",
    "Eosinofilia discreta: pode surgir na evolução inicial.",
    "Alterações eletrocardiográficas: bloqueios de ramo, arritmias e distúrbios de condução sugerem acometimento cardíaco."
  ],
  
  "Complicações": [
    "Miocardiopatia dilatada.",
    "Insuficiência cardíaca.",
    "Arritmias ventriculares.",
    "Morte súbita.",
    "Aneurisma apical.",
    "Tromboembolismo sistêmico.",
    "Megaesôfago.",
    "Megacólon.",
    "Volvo intestinal.",
    "Fecaloma.",
    "Reativação em imunossuprimidos.",
    "Meningoencefalite."
  ],
  
  "Imunologia": [
    "Macrófagos e células dendríticas reconhecem o parasito por TLR2, TLR4, TLR7 e TLR9.",
    "A produção de IL-12 ativa células NK e induz diferenciação de linfócitos Th1.",
    "IFN-γ e TNF-α promovem ativação clássica dos macrófagos e controle da infecção intracelular.",
    "Linfócitos T CD8+ eliminam células parasitadas por citotoxicidade.",
    "Anticorpos participam principalmente da opsonização dos tripomastigotas circulantes.",
    "A persistência do parasito mantém resposta inflamatória crônica responsável pelas lesões cardíacas e digestivas.",
    "O equilíbrio entre controle parasitário e inflamação determina a evolução para formas indeterminada ou determinada da doença."
  ],
  "Evasão imune": [
    "O Trypanosoma cruzi escapa rapidamente do vacúolo parasitóforo para o citoplasma antes da fusão completa com lisossomos.",
    "Proteínas de superfície, como trans-sialidases e mucinas, dificultam a ativação do sistema complemento e favorecem a invasão celular.",
    "A enzima cruzipaína modula a resposta inflamatória e facilita a sobrevivência intracelular.",
    "A permanência no interior das células protege o parasito da ação direta dos anticorpos.",
    "A elevada variabilidade antigênica das proteínas de superfície dificulta a eliminação completa pelo sistema imune.",
    "A persistência de pequenas quantidades de parasitos nos tecidos mantém inflamação crônica por décadas.",
    "A produção de IL-10 e outras citocinas reguladoras reduz parcialmente a atividade microbicida dos macrófagos.",
    "A combinação entre persistência parasitária e resposta inflamatória crônica contribui para a lesão cardíaca e digestiva."
  ],
  
  "Vigilância, prevenção e controle": [
    "O controle do vetor por borrifação de inseticidas e melhoria das condições habitacionais permanece a principal medida preventiva.",
    "Triagem sorológica obrigatória de doadores de sangue e órgãos reduz a transmissão transfusional e por transplantes.",
    "Gestantes infectadas devem ser acompanhadas para investigação da transmissão congênita.",
    "Cuidados na produção de alimentos, especialmente açaí e caldo de cana, reduzem a transmissão oral.",
    "Programas de vigilância entomológica monitoram a presença de triatomíneos domiciliares.",
    "Diagnóstico e tratamento precoces da fase aguda aumentam significativamente a chance de cura.",
    "Casos devem ser notificados conforme as normas da vigilância epidemiológica.",
    "Não existe vacina disponível para uso humano."
  ],
  
  "Tratamento": [
    "Benznidazol constitui o tratamento de primeira escolha para a maioria dos pacientes.",
    "Nifurtimox representa alternativa quando há contraindicação ou intolerância ao benznidazol.",
    "O tratamento antiparasitário é indicado para todos os casos agudos, transmissão congênita, reativação, acidentes laboratoriais e, em geral, para crianças e adultos jovens na fase crônica.",
    "Nas formas crônicas avançadas o benefício antiparasitário é menor, devendo o tratamento ser individualizado.",
    "As complicações cardíacas recebem tratamento específico para insuficiência cardíaca, arritmias, tromboembolismo e implante de dispositivos quando indicados.",
    "Megaesôfago e megacólon podem necessitar tratamento endoscópico ou cirúrgico conforme a gravidade."
  ],
  
  "Resistência medicamentosa": [
    "A resistência ao benznidazol e ao nifurtimox ocorre por diferenças genéticas entre cepas do T. cruzi e alterações nas enzimas responsáveis pela ativação dos fármacos.",
    "Mecanismos antioxidantes do parasito reduzem o dano causado pelos metabólitos tóxicos produzidos pelos medicamentos.",
    "A resposta terapêutica varia entre os diferentes grupos genéticos (DTUs) do T. cruzi.",
    "A falha terapêutica também pode estar relacionada ao tratamento tardio, persistência tecidual do parasito e baixa adesão ao esquema.",
    "Novos fármacos antiparasitários continuam em desenvolvimento devido às limitações das terapias atualmente disponíveis."
  ]
  },
  
  "diferenciais": [
    ["Leishmaniose visceral", "Apresenta febre prolongada, hepatoesplenomegalia e pancitopenia, porém não evolui com megaesôfago ou miocardiopatia chagásica."],
    ["Miocardite viral", "Pode causar insuficiência cardíaca e arritmias, mas não apresenta sorologia positiva para T. cruzi nem manifestações digestivas típicas."],
    ["Cardiomiopatia dilatada idiopática", "Produz insuficiência cardíaca semelhante, porém sem evidências epidemiológicas ou laboratoriais de doença de Chagas."],
    ["Acalasia primária", "Provoca disfagia semelhante ao megaesôfago chagásico, porém sem infecção por T. cruzi."],
    ["Doença de Hirschsprung", "Cursa com megacólon por aganglionose congênita, diferentemente da destruição adquirida dos plexos nervosos na doença de Chagas."],
    ["Tuberculose", "Pode causar febre prolongada e emagrecimento, porém não produz sinal de Romaña, megaesôfago ou megacólon."],
    ["Sarcoidose cardíaca", "Pode provocar arritmias e bloqueios de condução, sendo diferenciada por exames de imagem, biópsia e ausência de infecção pelo T. cruzi."]
  ],
  
  "tags": [
    "#DoencaDeChagas",
    "#TrypanosomaCruzi",
    "#TripanossomiaseAmericana",
    "#Barbeiro",
    "#Triatomineo",
    "#Tripomastigota",
    "#Amastigota",
    "#Epimastigota",
    "#SinalDeRomana",
    "#Chagoma",
    "#MiocardiopatiaChagasica",
    "#Megaesofago",
    "#Megacolon",
    "#Benznidazol",
    "#Nifurtimox",
    "#TransSialidase",
    "#Cruzipaina",
    "#DoencaNegligenciada",
    "#Protozoose",
    "#Trypanosomatidae"
  ]
  },
  "picornavirus": {
    "nome": "Picornavírus (Enterovírus)",
    "grupo": "Infecções Entéricas Virais",
    "agenteCurto": "Enterovírus",
    "agente": "Vírus da família Picornaviridae, especialmente os enterovírus, incluindo poliovírus, coxsackievírus, echovírus e outros enterovírus humanos. São vírus de RNA fita simples de polaridade positiva, não envelopados e altamente resistentes às condições ambientais.",
    "transmissao": "Principalmente pela via fecal-oral por água, alimentos contaminados, fômites e contato interpessoal. A eliminação fecal favorece ampla disseminação.",
    "orgaos": "Epitélio intestinal, linfonodos mesentéricos, corrente sanguínea e, conforme o vírus, sistema nervoso central, coração, pele, músculos e mucosas.",
    "diagnostico": "RT-PCR, isolamento viral em situações específicas e investigação conforme a manifestação clínica.",
    "laboratorio": "RT-PCR positiva para enterovírus, podendo haver alterações inespecíficas conforme o órgão acometido.",
    "complicacoes": "Meningite viral, encefalite, miocardite, paralisia flácida, miocardite e outras manifestações sistêmicas conforme o sorotipo.",
  
    "sintomas": [
      { "nome": "enterovirus", "peso": 5 },
      { "nome": "picornavirus", "peso": 5 },
      { "nome": "transmissao fecal oral", "peso": 5 },
      { "nome": "virus nao envelopado", "peso": 5 },
      { "nome": "resistente ao acido gastrico", "peso": 5 },
      { "nome": "meningite viral", "peso": 5 },
      { "nome": "paralisia flacida", "peso": 5 },
      { "nome": "coxsackievirus", "peso": 4 },
      { "nome": "echovirus", "peso": 4 },
      { "nome": "diarreia viral", "peso": 4 },
      { "nome": "miocardite", "peso": 4 },
      { "nome": "herpangina", "peso": 3 },
      { "nome": "doenca mao pe boca", "peso": 3 },
      { "nome": "encefalite", "peso": 3 },
      { "nome": "viremia", "peso": 3 }
    ],
  
    "resumo": {
      "Identificação": "Os picornavírus responsáveis por infecções entéricas pertencem principalmente ao gênero Enterovirus. Embora penetrem pelo trato gastrointestinal, podem produzir desde gastroenterite leve até doenças sistêmicas, como meningite, encefalite, miocardite e poliomielite.",
  
      "Agente etiológico": "Vírus da família Picornaviridae, especialmente poliovírus, coxsackievírus, echovírus e enterovírus humanos.",
  
      "Nomenclatura": [
        "Enterovirus.",
        "Poliovírus.",
        "Coxsackievírus.",
        "Echovírus.",
        "Picornaviridae.",
        "RNA fita simples positiva (+ssRNA)."
      ],
  
      "Características microbiológicas": [
        "Família Picornaviridae.",
        "Vírus não envelopado.",
        "Capsídeo icosaédrico.",
        "Genoma de RNA fita simples de polaridade positiva.",
        "Tamanho aproximado de 27–32 nm.",
        "RNA ligado à proteína VPg na extremidade 5'.",
        "Cauda poli-A na extremidade 3'.",
        "Traduz uma única poliproteína posteriormente clivada em proteínas estruturais e não estruturais.",
        "Replicação totalmente citoplasmática.",
        "Alta resistência ao pH ácido, calor moderado e diversos desinfetantes, incluindo álcool em gel."
      ],
  
      "Fatores de virulência": [
        "Elevada resistência ambiental por ausência de envelope.",
        "Resistência ao ácido gástrico permite transmissão fecal-oral.",
        "Replicação rápida no citoplasma.",
        "Produção de grande quantidade de partículas virais.",
        "Capacidade de produzir viremia após replicação intestinal.",
        "Tropismo variável conforme o sorotipo, incluindo SNC, coração e pele."
      ],
  
      "Formas de infecção": "A transmissão ocorre principalmente pela via fecal-oral por água, alimentos contaminados, mãos contaminadas e fômites. Após ingestão, o vírus sobrevive ao ambiente ácido do estômago, infecta o epitélio intestinal e pode disseminar-se para outros órgãos através da corrente sanguínea.",
  
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência em crianças.",
        "Surtos associados a saneamento inadequado.",
        "Transmissão favorecida por creches e escolas.",
        "Maior circulação em períodos quentes em diversas regiões.",
        "Baixas condições de higiene aumentam a transmissão.",
        "Água e alimentos contaminados constituem importantes fontes de infecção.",
        "A vacinação reduziu drasticamente a circulação do poliovírus."
      ],
  
      "Patogênese": [
        "Ingestão do vírus pela via fecal-oral.",
        "Sobrevivência ao ambiente ácido gástrico.",
        "Infecção do epitélio intestinal.",
        "Replicação inicial no intestino delgado.",
        "Disseminação para linfonodos mesentéricos.",
        "Viremia primária.",
        "Disseminação para órgãos-alvo conforme o sorotipo.",
        "No poliovírus ocorre invasão do sistema nervoso central com destruição de neurônios motores.",
        "Nos demais enterovírus podem ocorrer meningite, miocardite, exantemas ou gastroenterite."
      ],
  "Órgãos e células afetados": "Os enterovírus infectam inicialmente os enterócitos do intestino delgado e tecidos linfoides associados ao intestino, especialmente linfonodos mesentéricos. Conforme o sorotipo, podem atingir neurônios motores, meninges, cardiomiócitos, células epiteliais da pele e mucosas, macrófagos, células dendríticas, linfócitos T e células NK.",
  
  "Manifestações clínicas": [
    "Grande parte das infecções é assintomática.",
    "Gastroenterite leve com diarreia aquosa pode ocorrer após infecção intestinal.",
    "Febre, mal-estar e sintomas inespecíficos são frequentes na fase inicial.",
    "Herpangina caracteriza-se por vesículas dolorosas na orofaringe.",
    "Doença mão-pé-boca produz lesões vesiculares em mãos, pés e cavidade oral.",
    "Meningite viral asséptica constitui uma das manifestações mais frequentes dos echovírus e coxsackievírus.",
    "Miocardite e pericardite podem ocorrer principalmente por coxsackievírus B.",
    "Encefalite, paralisia flácida aguda e poliomielite podem ocorrer em sorotipos neurotrópicos.",
    "Exantemas virais são relativamente frequentes.",
    "A maioria das infecções apresenta evolução autolimitada."
  ],
  
  "Achados para suspeita diagnóstica": [
    "Diarreia viral por transmissão fecal-oral.",
    "Meningite asséptica.",
    "Herpangina.",
    "Doença mão-pé-boca.",
    "Miocardite viral.",
    "Paralisia flácida aguda.",
    "História de contato em surtos.",
    "Criança em creche ou escola.",
    "RT-PCR positivo para enterovírus.",
    "Líquor compatível com meningite viral."
  ],
  
  "Diagnóstico": [
    "RT-PCR constitui o principal método diagnóstico por apresentar elevada sensibilidade.",
    "Amostras podem ser obtidas de fezes, secreções respiratórias, líquor ou sangue, conforme a manifestação clínica.",
    "O isolamento viral em cultura é reservado principalmente para vigilância epidemiológica.",
    "Na poliomielite, a investigação inclui análise de fezes e vigilância de paralisia flácida aguda.",
    "O diagnóstico é orientado principalmente pela apresentação clínica e confirmado por métodos moleculares."
  ],
  
  "Achados histológicos": [
    "Lise celular decorrente da replicação viral.",
    "Inflamação inespecífica do epitélio intestinal.",
    "Meningite linfocitária.",
    "Miocardite linfocitária.",
    "Necrose neuronal nos casos de poliomielite."
  ],
  
  "Lâminas clássicas": [
    "Enterócitos infectados.",
    "Miocardite viral linfocitária.",
    "Meningite viral.",
    "Destruição de neurônios motores na poliomielite."
  ],
  
  "Alterações laboratoriais": [
    "RT-PCR positiva: identifica RNA viral em fezes, líquor, sangue ou secreções.",
    "Líquor com pleocitose linfocitária: encontrado na meningite viral.",
    "Leucocitose discreta: pode ocorrer na fase aguda.",
    "Troponina elevada: pode indicar miocardite.",
    "CK-MB elevada: pode acompanhar acometimento cardíaco.",
    "Alterações laboratoriais variam conforme o órgão acometido."
  ],
  
  "Complicações": [
    "Meningite viral.",
    "Encefalite.",
    "Miocardite.",
    "Pericardite.",
    "Paralisia flácida aguda.",
    "Poliomielite paralítica.",
    "Insuficiência cardíaca.",
    "Óbito nas formas graves."
  ],
  
  "Imunologia": [
    "O RNA viral é reconhecido principalmente por TLR3, TLR7, TLR8 e RIG-I/MDA5.",
    "A produção de interferons tipo I limita a replicação viral nas fases iniciais.",
    "Macrófagos e células dendríticas iniciam a resposta inflamatória inata.",
    "Células NK participam do controle precoce da infecção.",
    "Linfócitos T CD8+ eliminam células infectadas.",
    "Linfócitos T CD4+ estimulam a produção de anticorpos neutralizantes.",
    "Anticorpos contra proteínas do capsídeo conferem imunidade específica para cada sorotipo.",
    "A existência de numerosos sorotipos permite reinfecções por diferentes enterovírus."
  ],
  "Evasão imune": [
    "As proteases virais inibem a síntese de proteínas da célula hospedeira, favorecendo a replicação do vírus.",
    "Proteínas não estruturais bloqueiam a produção e a sinalização dos interferons tipo I.",
    "A replicação exclusivamente citoplasmática reduz a exposição do RNA viral aos mecanismos nucleares de defesa.",
    "A elevada taxa de mutação do RNA favorece variabilidade genética e surgimento de novos sorotipos.",
    "A grande diversidade antigênica permite reinfecções ao longo da vida.",
    "A replicação rápida produz grande quantidade de partículas virais antes do desenvolvimento da resposta adaptativa.",
    "A resistência ambiental prolonga a sobrevivência do vírus fora do hospedeiro, aumentando a transmissão.",
    "A viremia facilita disseminação para órgãos-alvo antes da eliminação imunológica."
  ],
  
  "Vigilância, prevenção e controle": [
    "Saneamento básico e tratamento adequado da água reduzem a transmissão fecal-oral.",
    "Lavagem frequente das mãos constitui uma das principais medidas preventivas.",
    "Higienização adequada dos alimentos reduz a transmissão.",
    "Desinfecção de superfícies e brinquedos diminui surtos em creches e escolas.",
    "Pacientes sintomáticos devem permanecer afastados de ambientes coletivos durante a fase aguda.",
    "A vacinação contra poliomielite constitui a principal medida preventiva específica contra o poliovírus.",
    "A vigilância epidemiológica monitora casos de paralisia flácida aguda e circulação ambiental de poliovírus.",
    "Não existem vacinas para a maioria dos demais enterovírus."
  ],
  
  "Tratamento": [
    "O tratamento é predominantemente de suporte.",
    "Reposição de líquidos e eletrólitos constitui a principal medida nas manifestações gastrointestinais.",
    "Antitérmicos e analgésicos aliviam os sintomas sistêmicos.",
    "Pacientes com meningite viral geralmente necessitam apenas de suporte clínico.",
    "Miocardite pode exigir internação e tratamento específico para insuficiência cardíaca.",
    "Poliomielite requer suporte intensivo e reabilitação motora quando indicada.",
    "Não existem antivirais específicos aprovados para uso rotineiro contra enterovírus."
  ],
  
  "Resistência medicamentosa": [
    "Não existe resistência antimicrobiana por tratar-se de vírus.",
    "Como não há antivirais específicos de uso rotineiro, resistência antiviral apresenta pouca relevância clínica.",
    "A elevada taxa de mutação dos vírus de RNA favorece o surgimento de variantes genéticas.",
    "A prevenção permanece baseada principalmente em vacinação (poliovírus), saneamento básico e medidas de higiene."
  ]
  },
  
  "diferenciais": [
    ["Rotavírus", "Produz gastroenterite com diarreia intensa e vômitos, principalmente em lactentes, sem manifestações neurológicas frequentes."],
    ["Norovírus", "Provoca surtos de gastroenterite aguda com vômitos predominantes e curto período de incubação."],
    ["Adenovírus entérico", "Também causa gastroenterite infantil, porém pertence à família Adenoviridae e possui DNA."],
    ["Salmonella", "Produz diarreia inflamatória bacteriana, frequentemente associada à febre e isolamento em coprocultura."],
    ["Shigella", "Caracteriza-se por disenteria com sangue e muco nas fezes e intensa inflamação intestinal."],
    ["Escherichia coli", "As diferentes variantes produzem quadros variados de diarreia, identificados por cultura e métodos moleculares."],
    ["Arbovírus", "Podem causar meningite ou encefalite, porém não apresentam transmissão fecal-oral nem replicação intestinal inicial."]
  ],
  
  "tags": [
    "#Picornavirus",
    "#Picornaviridae",
    "#Enterovirus",
    "#Poliovirus",
    "#Coxsackievirus",
    "#Echovirus",
    "#RNAPositivo",
    "#VirusNaoEnvelopado",
    "#FecalOral",
    "#MeningiteViral",
    "#Miocardite",
    "#Herpangina",
    "#DoencaMaoPeBoca",
    "#ParalisiaFlacida",
    "#Poliomielite",
    "#RTPCR",
    "#VPg",
    "#Interferon",
    "#Saneamento",
    "#VacinacaoPolio"
  ]
  },
  "rotavirus": {
    "nome": "Rotavírus",
    "grupo": "Infecções Entéricas Virais",
    "agenteCurto": "Rotavírus",
    "agente": "Rotavírus, pertencente à família Reoviridae, gênero Rotavirus. O grupo A é responsável pela maioria dos casos de gastroenterite grave em crianças. Possui genoma de RNA dupla fita segmentado em 11 segmentos e cápside tripla, sem envelope.",
    "transmissao": "Via fecal-oral, principalmente por contato interpessoal, mãos contaminadas, fômites, água e alimentos contaminados.",
    "orgaos": "Enterócitos maduros das vilosidades do intestino delgado, principalmente jejuno e duodeno.",
    "diagnostico": "Detecção de antígeno fecal, RT-PCR e painéis moleculares para vírus entéricos.",
    "laboratorio": "Detecção de antígeno nas fezes ou RT-PCR. Alterações laboratoriais refletem principalmente desidratação e distúrbios hidroeletrolíticos.",
    "complicacoes": "Desidratação grave, choque hipovolêmico, insuficiência renal pré-renal, convulsões febris e óbito, principalmente em lactentes.",
  
    "sintomas": [
      { "nome": "rotavirus", "peso": 5 },
      { "nome": "gastroenterite infantil", "peso": 5 },
      { "nome": "diarreia aquosa", "peso": 5 },
      { "nome": "vomitos intensos", "peso": 5 },
      { "nome": "desidratacao", "peso": 5 },
      { "nome": "febre", "peso": 4 },
      { "nome": "crianca menor de cinco anos", "peso": 4 },
      { "nome": "transmissao fecal oral", "peso": 4 },
      { "nome": "enterocitos", "peso": 4 },
      { "nome": "RNA dupla fita", "peso": 4 },
      { "nome": "choque hipovolemico", "peso": 3 },
      { "nome": "convulsao febril", "peso": 3 },
      { "nome": "insuficiencia renal pre renal", "peso": 3 },
      { "nome": "vilosidades intestinais", "peso": 3 },
      { "nome": "vacina rotavirus", "peso": 3 }
    ],
  
    "resumo": {
      "Identificação": "O rotavírus é a principal causa de gastroenterite aguda grave em lactentes e crianças pequenas em todo o mundo. A doença caracteriza-se por vômitos, diarreia aquosa intensa e desidratação, sendo amplamente prevenível pela vacinação.",
  
      "Agente etiológico": "Rotavírus, família Reoviridae, gênero Rotavirus, principalmente o Rotavírus A.",
  
      "Nomenclatura": [
        "Rotavirus A (RVA).",
        "Família Reoviridae.",
        "Genoma segmentado em 11 segmentos.",
        "RNA dupla fita (dsRNA)."
      ],
  
      "Características microbiológicas": [
        "Família Reoviridae.",
        "Gênero Rotavirus.",
        "Vírus não envelopado.",
        "RNA dupla fita segmentado.",
        "Onze segmentos genômicos.",
        "Capsídeo triplo.",
        "Replicação citoplasmática.",
        "Alta resistência ambiental e aos detergentes.",
        "Sobrevive por longos períodos em superfícies."
      ],
  
      "Fatores de virulência": [
        "Proteína NSP4 atua como enterotoxina viral.",
        "Destruição dos enterócitos maduros das vilosidades intestinais.",
        "Redução da atividade das dissacaridases.",
        "Atrofia das vilosidades intestinais.",
        "Má absorção de água e eletrólitos.",
        "Grande eliminação viral nas fezes favorece transmissão."
      ],
  
      "Formas de infecção": "A transmissão ocorre principalmente pela via fecal-oral através de mãos contaminadas, fômites, água ou alimentos contaminados. Após ingestão, o vírus infecta os enterócitos maduros das vilosidades do intestino delgado, promovendo destruição celular e intensa diarreia.",
  
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Principal causa de gastroenterite grave em crianças menores de cinco anos.",
        "Maior incidência entre seis meses e dois anos de idade.",
        "Surtos em creches e enfermarias pediátricas.",
        "Maior circulação nos meses frios em regiões temperadas.",
        "Ausência de vacinação.",
        "Prematuridade.",
        "Desnutrição.",
        "Imunossupressão aumenta gravidade."
      ],
  
      "Patogênese": [
        "Ingestão do vírus.",
        "Resistência ao ambiente ácido gástrico.",
        "Infecção dos enterócitos das vilosidades intestinais.",
        "Replicação citoplasmática.",
        "Lise dos enterócitos.",
        "Atrofia das vilosidades.",
        "Deficiência transitória de dissacaridases.",
        "Produção da enterotoxina NSP4.",
        "Diarreia osmótica e secretora.",
        "Perda intensa de água e eletrólitos levando à desidratação."
      ],
  "Órgãos e células afetados": "O rotavírus infecta principalmente os enterócitos maduros localizados nas vilosidades do intestino delgado, especialmente jejuno e duodeno. A resposta imune envolve enterócitos, células M, macrófagos, células dendríticas, linfócitos T CD4+, linfócitos T CD8+, plasmócitos produtores de IgA e células NK.",
  
  "Manifestações clínicas": [
    "O período de incubação é de aproximadamente um a três dias.",
    "A doença inicia-se abruptamente com vômitos intensos e febre.",
    "Diarreia aquosa abundante surge poucas horas após os vômitos.",
    "Dor abdominal e irritabilidade são frequentes em crianças pequenas.",
    "Os episódios diarreicos podem persistir por três a oito dias.",
    "Desidratação representa a principal manifestação clínica grave.",
    "Casos graves podem evoluir com choque hipovolêmico, acidose metabólica e insuficiência renal pré-renal.",
    "Adultos geralmente apresentam infecção assintomática ou doença mais branda."
  ],
  
  "Achados para suspeita diagnóstica": [
    "Diarreia aquosa intensa.",
    "Vômitos importantes.",
    "Desidratação em lactente.",
    "Criança menor de cinco anos.",
    "Surto em creche.",
    "Ausência de sangue nas fezes.",
    "Teste de antígeno fecal positivo.",
    "RT-PCR positiva.",
    "História de não vacinação."
  ],
  
  "Diagnóstico": [
    "A detecção de antígeno viral nas fezes constitui o método mais utilizado na prática clínica.",
    "RT-PCR apresenta elevada sensibilidade e permite identificação dos genótipos virais.",
    "Painéis moleculares para vírus entéricos possibilitam diagnóstico simultâneo de diversos agentes.",
    "O diagnóstico é predominantemente clínico em surtos típicos.",
    "Exames laboratoriais adicionais são utilizados principalmente para avaliação do grau de desidratação."
  ],
  
  "Achados histológicos": [
    "Atrofia das vilosidades intestinais.",
    "Destruição dos enterócitos maduros.",
    "Hiperplasia das criptas intestinais.",
    "Infiltrado inflamatório discreto da lâmina própria.",
    "Redução das enzimas da borda em escova."
  ],
  
  "Lâminas clássicas": [
    "Atrofia vilositária.",
    "Enterócitos degenerados.",
    "Hiperplasia das criptas.",
    "Mucosa intestinal com infiltrado inflamatório discreto."
  ],
  
  "Alterações laboratoriais": [
    "Antígeno fecal positivo: confirma infecção por rotavírus.",
    "RT-PCR positiva: detecta RNA viral com elevada sensibilidade.",
    "Hipernatremia ou hiponatremia: podem ocorrer conforme o grau e o tipo de desidratação.",
    "Hipocalemia: resulta das perdas intestinais.",
    "Acidose metabólica: decorre da perda de bicarbonato nas fezes.",
    "Ureia e creatinina elevadas: sugerem insuficiência renal pré-renal por desidratação.",
    "Hemoconcentração: indica importante perda de volume."
  ],
  
  "Complicações": [
    "Desidratação grave.",
    "Choque hipovolêmico.",
    "Insuficiência renal pré-renal.",
    "Distúrbios hidroeletrolíticos.",
    "Acidose metabólica.",
    "Convulsões febris.",
    "Internação hospitalar.",
    "Óbito, principalmente em crianças não vacinadas e desnutridas."
  ],
  
  "Imunologia": [
    "O RNA dupla fita viral é reconhecido principalmente por TLR3 e receptores citoplasmáticos como MDA5.",
    "A produção de interferons tipo I limita a replicação viral nas fases iniciais.",
    "Macrófagos e células dendríticas iniciam a resposta imune inata.",
    "A imunidade de mucosa depende principalmente da produção de IgA secretora.",
    "Linfócitos T CD8+ eliminam enterócitos infectados.",
    "Infecções sucessivas tendem a reduzir a gravidade clínica devido ao desenvolvimento de imunidade parcial.",
    "A vacinação induz resposta imune semelhante à infecção natural, protegendo principalmente contra formas graves."
  ],
  "Evasão imune": [
    "A proteína NSP1 promove degradação de fatores reguladores dos interferons tipo I, reduzindo a resposta antiviral inicial.",
    "A replicação ocorre em viroplasmas citoplasmáticos, protegendo parcialmente o RNA viral do reconhecimento imunológico.",
    "A elevada eliminação viral nas fezes favorece ampla disseminação antes do desenvolvimento da resposta adaptativa.",
    "A proteína NSP4 altera a homeostase celular e contribui para a diarreia independentemente da lise celular.",
    "A existência de múltiplos genótipos reduz parcialmente a proteção conferida por infecções prévias.",
    "A imunidade adquirida é incompleta, permitindo reinfecções ao longo da vida, geralmente com menor gravidade.",
    "A infecção permanece predominantemente restrita ao intestino, reduzindo a exposição do vírus aos mecanismos sistêmicos de defesa.",
    "A destruição dos enterócitos é acompanhada por rápida regeneração das criptas, permitindo persistência da diarreia durante a fase aguda."
  ],
  
  "Vigilância, prevenção e controle": [
    "A vacinação infantil constitui a principal medida para prevenção das formas graves de gastroenterite por rotavírus.",
    "No Brasil, a vacina contra rotavírus integra o Calendário Nacional de Vacinação.",
    "Lavagem adequada das mãos reduz a transmissão fecal-oral.",
    "Saneamento básico e tratamento da água diminuem a circulação viral.",
    "Higienização de brinquedos, superfícies e utensílios reduz surtos em creches e hospitais.",
    "Pacientes com diarreia devem permanecer afastados de ambientes coletivos durante o período de maior eliminação viral.",
    "A vigilância epidemiológica acompanha genótipos circulantes e impacto da vacinação.",
    "O aleitamento materno oferece proteção parcial nos primeiros meses de vida."
  ],
  
  "Tratamento": [
    "A reposição hídrica oral constitui a principal medida terapêutica na maioria dos casos.",
    "Casos com desidratação grave necessitam hidratação intravenosa.",
    "Correção dos distúrbios hidroeletrolíticos deve ser realizada conforme a gravidade clínica.",
    "A manutenção da alimentação e do aleitamento materno é recomendada durante toda a doença.",
    "Suplementação de zinco reduz duração e gravidade da diarreia em crianças, especialmente em populações com deficiência nutricional.",
    "Antibióticos não possuem indicação por tratar-se de infecção viral.",
    "Não existem antivirais específicos aprovados para tratamento do rotavírus."
  ],
  
  "Resistência medicamentosa": [
    "Não existe resistência antimicrobiana por tratar-se de um vírus.",
    "Como não há antivirais específicos de uso rotineiro, resistência antiviral apresenta pouca relevância clínica.",
    "A principal estratégia de controle permanece baseada na vacinação e na terapia de reidratação.",
    "O uso inadequado de antibióticos não oferece benefício e contribui para resistência bacteriana."
  ]
  },
  
  "diferenciais": [
    ["Norovírus", "Provoca surtos de gastroenterite em todas as idades, com vômitos predominantes e período de incubação mais curto."],
    ["Adenovírus entérico", "Produz diarreia prolongada em crianças pequenas, geralmente com menor intensidade de vômitos."],
    ["Salmonella", "Frequentemente cursa com febre elevada, diarreia inflamatória e isolamento bacteriano em coprocultura."],
    ["Shigella", "Caracteriza-se por disenteria com sangue e muco nas fezes, além de intensa inflamação intestinal."],
    ["Escherichia coli enteropatogênica", "Pode causar diarreia aquosa semelhante, sendo diferenciada por cultura e testes moleculares."],
    ["Giardíase", "Produz diarreia prolongada, esteatorreia e má absorção, geralmente sem vômitos intensos."],
    ["Intoxicação alimentar por toxinas", "Apresenta início muito rápido após ingestão do alimento contaminado e curta duração."]
  ],
  
  "tags": [
    "#Rotavirus",
    "#Reoviridae",
    "#RotavirusA",
    "#RNADuplaFita",
    "#CapsideTripla",
    "#NSP4",
    "#Enterocitos",
    "#DiarreiaAquosa",
    "#Vomitos",
    "#Desidratacao",
    "#ChoqueHipovolemico",
    "#AcidoseMetabolica",
    "#VacinaRotavirus",
    "#IgASecretora",
    "#AntigenoFecal",
    "#RTPCR",
    "#GastroenteriteInfantil",
    "#ReidratacaoOral",
    "#Zinco",
    "#InfeccaoEnterica"
  ]
  },
  "norovirus": {
    "nome": "Norovírus",
    "grupo": "Infecções Entéricas Virais",
    "agenteCurto": "Norovírus",
    "agente": "Norovírus, pertencente à família Caliciviridae, gênero Norovirus. É a principal causa de surtos de gastroenterite aguda em todas as faixas etárias e apresenta elevada infectividade.",
    "transmissao": "Via fecal-oral, contato interpessoal, alimentos e água contaminados, fômites e aerossóis produzidos durante episódios de vômito.",
    "orgaos": "Enterócitos do intestino delgado, principalmente jejuno, além de tecido linfoide associado ao intestino.",
    "diagnostico": "RT-PCR, painéis moleculares para vírus entéricos e investigação epidemiológica em surtos.",
    "laboratorio": "RT-PCR positiva para norovírus. Alterações laboratoriais geralmente refletem desidratação.",
    "complicacoes": "Desidratação, distúrbios hidroeletrolíticos, insuficiência renal pré-renal, internação hospitalar e óbito em idosos ou imunossuprimidos.",
  
    "sintomas": [
      { "nome": "norovirus", "peso": 5 },
      { "nome": "gastroenterite aguda", "peso": 5 },
      { "nome": "vomitos intensos", "peso": 5 },
      { "nome": "surto alimentar", "peso": 5 },
      { "nome": "cruzeiro", "peso": 5 },
      { "nome": "diarreia aquosa", "peso": 5 },
      { "nome": "transmissao fecal oral", "peso": 4 },
      { "nome": "incubacao curta", "peso": 4 },
      { "nome": "alta infectividade", "peso": 4 },
      { "nome": "nauseas", "peso": 4 },
      { "nome": "dor abdominal", "peso": 3 },
      { "nome": "febre baixa", "peso": 3 },
      { "nome": "desidratacao", "peso": 3 },
      { "nome": "fomites", "peso": 3 },
      { "nome": "caliciviridae", "peso": 3 }
    ],
  
    "resumo": {
      "Identificação": "O norovírus é a principal causa mundial de surtos de gastroenterite aguda em crianças e adultos. Caracteriza-se por início abrupto de náuseas, vômitos intensos e diarreia aquosa, apresentando elevada transmissibilidade e curto período de incubação.",
  
      "Agente etiológico": "Norovírus, pertencente à família Caliciviridae, gênero Norovirus. Os genogrupos GI e GII são responsáveis pela maioria das infecções humanas, especialmente o GII.4.",
  
      "Nomenclatura": [
        "Norovirus.",
        "Família Caliciviridae.",
        "Genogrupos GI, GII e GIV infectam humanos.",
        "GII.4 é o genótipo mais frequentemente associado a surtos."
      ],
  
      "Características microbiológicas": [
        "Família Caliciviridae.",
        "Vírus não envelopado.",
        "RNA fita simples de polaridade positiva.",
        "Capsídeo icosaédrico.",
        "Replicação citoplasmática.",
        "Alta resistência ambiental.",
        "Baixa dose infectante (cerca de 10 a 100 partículas virais).",
        "Grande estabilidade em superfícies e alimentos."
      ],
  
      "Fatores de virulência": [
        "Extremamente baixa dose infectante.",
        "Elevada eliminação viral nas fezes e no vômito.",
        "Grande resistência ambiental.",
        "Alta variabilidade genética por mutações frequentes.",
        "Capacidade de provocar surtos explosivos.",
        "Ligação aos antígenos de grupo sanguíneo (HBGA) presentes nas células intestinais."
      ],
  
      "Formas de infecção": "A transmissão ocorre principalmente pela via fecal-oral, através de alimentos, água, contato interpessoal e superfícies contaminadas. Aerossóis gerados durante episódios de vômito também participam da disseminação em ambientes fechados.",
  
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Principal causa de surtos de gastroenterite em adultos.",
        "Afeta todas as faixas etárias.",
        "Frequente em hospitais, escolas, creches, restaurantes e navios de cruzeiro.",
        "Maior circulação durante o inverno em países temperados.",
        "Elevada transmissão em ambientes fechados.",
        "Idosos.",
        "Imunossuprimidos.",
        "Instituições de longa permanência."
      ],
  
      "Patogênese": [
        "Ingestão do vírus.",
        "Resistência ao ambiente ácido gástrico.",
        "Infecção dos enterócitos do intestino delgado.",
        "Replicação citoplasmática.",
        "Disfunção transitória da absorção intestinal.",
        "Atrofia discreta das vilosidades.",
        "Redução das enzimas da borda em escova.",
        "Diarreia aquosa e vômitos por alteração funcional da mucosa intestinal.",
        "Recuperação rápida do epitélio intestinal após eliminação viral."
      ],
  "Órgãos e células afetados": "O norovírus infecta principalmente enterócitos maduros do intestino delgado, especialmente do jejuno. Também interage com células apresentadoras de antígeno e tecido linfoide associado ao intestino (GALT). Participam da resposta imune enterócitos, células dendríticas, macrófagos, linfócitos T CD4+, linfócitos T CD8+, plasmócitos produtores de IgA e células NK.",
  
  "Manifestações clínicas": [
    "O período de incubação é curto, geralmente entre 12 e 48 horas.",
    "O início é abrupto com náuseas e vômitos intensos.",
    "Diarreia aquosa de curta duração acompanha a maioria dos casos.",
    "Dor abdominal em cólica é frequente.",
    "Febre baixa, cefaleia e mialgia podem ocorrer.",
    "A doença costuma durar entre um e três dias.",
    "Desidratação representa a principal complicação, principalmente em crianças, idosos e imunossuprimidos.",
    "Pacientes imunossuprimidos podem apresentar infecção prolongada com eliminação viral persistente."
  ],
  
  "Achados para suspeita diagnóstica": [
    "Início súbito de vômitos.",
    "Diarreia aquosa.",
    "Incubação de 12 a 48 horas.",
    "Surto em restaurantes, hospitais, escolas ou navios de cruzeiro.",
    "Alta taxa de transmissão entre contatos.",
    "Ausência de sangue nas fezes.",
    "RT-PCR positiva para norovírus.",
    "Doença autolimitada de curta duração."
  ],
  
  "Diagnóstico": [
    "RT-PCR em amostras fecais constitui o exame de maior sensibilidade.",
    "Painéis moleculares para vírus entéricos permitem identificação simultânea de diversos agentes.",
    "O diagnóstico é frequentemente clínico durante surtos epidemiológicos.",
    "A investigação laboratorial é particularmente indicada em surtos, pacientes hospitalizados e imunossuprimidos.",
    "O rastreamento epidemiológico auxilia na identificação da fonte de contaminação alimentar."
  ],
  
  "Achados histológicos": [
    "Atrofia discreta das vilosidades intestinais.",
    "Alargamento das criptas.",
    "Infiltrado inflamatório leve da lâmina própria.",
    "Alterações geralmente transitórias da mucosa intestinal."
  ],
  
  "Lâminas clássicas": [
    "Atrofia discreta das vilosidades.",
    "Hiperplasia leve das criptas.",
    "Inflamação inespecífica da mucosa intestinal."
  ],
  
  "Alterações laboratoriais": [
    "RT-PCR positiva: confirma infecção por norovírus.",
    "Hemoconcentração: indica desidratação importante.",
    "Hipocalemia: decorre das perdas gastrointestinais.",
    "Acidose metabólica leve: pode ocorrer em casos graves de diarreia.",
    "Ureia e creatinina elevadas: sugerem insuficiência renal pré-renal por desidratação.",
    "Hemograma geralmente normal ou com discreta leucocitose."
  ],
  
  "Complicações": [
    "Desidratação.",
    "Choque hipovolêmico.",
    "Insuficiência renal pré-renal.",
    "Distúrbios hidroeletrolíticos.",
    "Hospitalização.",
    "Infecção prolongada em imunossuprimidos.",
    "Óbito, principalmente em idosos e pacientes frágeis."
  ],
  
  "Imunologia": [
    "O RNA viral é reconhecido por TLR7, TLR8 e receptores citoplasmáticos como MDA5.",
    "A produção de interferons tipo I limita a replicação viral inicial.",
    "Macrófagos e células dendríticas iniciam a resposta imune inata.",
    "A produção de IgA secretora desempenha importante papel na proteção da mucosa intestinal.",
    "Linfócitos T CD8+ participam da eliminação das células infectadas.",
    "A imunidade após a infecção é incompleta e de curta duração.",
    "A elevada variabilidade genética do vírus favorece reinfecções frequentes ao longo da vida."
  ],
  "Evasão imune": [
    "A elevada taxa de mutação do RNA favorece o surgimento contínuo de novas variantes antigênicas.",
    "A grande diversidade genética permite reinfecções frequentes durante toda a vida.",
    "A imunidade adquirida após a infecção é incompleta e geralmente de curta duração.",
    "A replicação citoplasmática reduz a exposição do material genético viral aos mecanismos nucleares de defesa.",
    "Proteínas virais interferem parcialmente na produção e na sinalização dos interferons tipo I.",
    "A eliminação de grandes quantidades de vírus nas fezes e no vômito ocorre antes da resposta imune adaptativa completa.",
    "A baixa dose infectante favorece transmissão eficiente mesmo com pequena quantidade de partículas virais.",
    "A elevada estabilidade ambiental prolonga a sobrevivência do vírus em superfícies e alimentos."
  ],
  
  "Vigilância, prevenção e controle": [
    "Lavagem frequente das mãos constitui a principal medida preventiva.",
    "Higienização rigorosa de superfícies contaminadas reduz a transmissão indireta.",
    "Manipuladores de alimentos sintomáticos devem ser afastados temporariamente das atividades.",
    "Água potável e adequado tratamento de esgoto reduzem a transmissão fecal-oral.",
    "Isolamento de pacientes hospitalizados com gastroenterite diminui surtos institucionais.",
    "Desinfecção deve ser realizada preferencialmente com soluções à base de hipoclorito, pois o vírus apresenta elevada resistência ambiental.",
    "A vigilância epidemiológica identifica surtos alimentares e institucionais para adoção rápida de medidas de controle.",
    "Não existe vacina licenciada para uso rotineiro contra o norovírus."
  ],
  
  "Tratamento": [
    "O tratamento é exclusivamente de suporte.",
    "Reposição hídrica oral constitui a principal medida terapêutica.",
    "Casos graves ou com desidratação importante necessitam hidratação intravenosa.",
    "Correção dos distúrbios hidroeletrolíticos deve ser realizada conforme necessidade clínica.",
    "Manutenção da alimentação habitual é recomendada após melhora dos vômitos.",
    "Antieméticos podem ser utilizados em pacientes selecionados para facilitar a hidratação.",
    "Antibióticos não possuem indicação por tratar-se de infecção viral.",
    "Não existem antivirais específicos aprovados para tratamento do norovírus."
  ],
  
  "Resistência medicamentosa": [
    "Não existe resistência antimicrobiana por tratar-se de um vírus.",
    "Como não há antivirais específicos aprovados, resistência antiviral não apresenta relevância clínica atualmente.",
    "A elevada variabilidade genética do vírus representa o principal desafio para o desenvolvimento de vacinas e antivirais.",
    "A principal estratégia permanece baseada em medidas de higiene, controle de surtos e terapia de reidratação."
  ]
  },
  
  "diferenciais": [
    ["Rotavírus", "Predomina em lactentes e crianças pequenas, causando diarreia grave e maior risco de desidratação."],
    ["Adenovírus entérico", "Provoca gastroenterite infantil mais prolongada, geralmente com menor intensidade de vômitos."],
    ["Salmonella", "Costuma causar febre mais elevada e diarreia inflamatória, confirmada por coprocultura."],
    ["Shigella", "Caracteriza-se por disenteria com sangue e muco nas fezes, além de intenso processo inflamatório intestinal."],
    ["Escherichia coli", "As diferentes variantes produzem quadros variados de diarreia, diferenciados por coprocultura e testes moleculares."],
    ["Intoxicação alimentar por Staphylococcus aureus", "Apresenta início muito rápido após ingestão do alimento contaminado devido à ingestão de enterotoxina pré-formada."],
    ["Giardíase", "Produz diarreia prolongada com esteatorreia e síndrome de má absorção, diferentemente da evolução aguda e autolimitada do norovírus."]
  ],
  
  "tags": [
    "#Norovirus",
    "#Caliciviridae",
    "#Gastroenterite",
    "#DiarreiaAquosa",
    "#Vomitos",
    "#SurtoAlimentar",
    "#Cruzeiro",
    "#FecalOral",
    "#RNApositivo",
    "#VirusNaoEnvelopado",
    "#RTPCR",
    "#IgASecretora",
    "#Desidratacao",
    "#Hipoclorito",
    "#Enterocitos",
    "#HBGA",
    "#BaixaDoseInfectante",
    "#GII4",
    "#ReidratacaoOral",
    "#InfeccaoEnterica"
  ]
  },
  "salmonella": {
    "nome": "Salmonella",
    "grupo": "Infecções Entéricas Bacterianas",
    "agenteCurto": "Salmonella spp.",
    "agente": "Bacilos Gram-negativos da família Enterobacteriaceae, atualmente classificados no gênero Salmonella. As espécies de maior importância clínica são Salmonella enterica (com destaque para os sorovares Typhi, Paratyphi e Enteritidis, Typhimurium, entre outros) e Salmonella bongori.",
    "transmissao": "Via fecal-oral por ingestão de alimentos ou água contaminados, especialmente ovos, aves, carnes, leite não pasteurizado e contato com animais infectados.",
    "orgaos": "Intestino delgado, placas de Peyer, linfonodos mesentéricos, fígado, baço, vesícula biliar e corrente sanguínea, conforme o sorovar.",
    "diagnostico": "Coprocultura, hemocultura, mielocultura (febre tifoide), PCR e testes sorológicos em situações específicas.",
    "laboratorio": "Coprocultura positiva, hemocultura positiva na febre tifoide e alterações inflamatórias inespecíficas.",
    "complicacoes": "Bacteremia, sepse, perfuração intestinal, hemorragia digestiva, abscessos, osteomielite, endocardite, artrite reativa e óbito.",
  
    "sintomas": [
      { "nome": "salmonella", "peso": 5 },
      { "nome": "salmonelose", "peso": 5 },
      { "nome": "febre tifoide", "peso": 5 },
      { "nome": "diarreia inflamatoria", "peso": 5 },
      { "nome": "enterocolite", "peso": 5 },
      { "nome": "ovos contaminados", "peso": 4 },
      { "nome": "aves", "peso": 4 },
      { "nome": "dor abdominal", "peso": 4 },
      { "nome": "febre", "peso": 4 },
      { "nome": "coprocultura", "peso": 4 },
      { "nome": "bacteremia", "peso": 3 },
      { "nome": "placas de peyer", "peso": 3 },
      { "nome": "hemocultura", "peso": 3 },
      { "nome": "sepse", "peso": 3 },
      { "nome": "artrite reativa", "peso": 2 }
    ],
  
    "resumo": {
      "Identificação": "Salmonella é um importante agente de infecções entéricas bacterianas. Os sorovares não tifoídicos causam principalmente gastroenterite, enquanto Salmonella Typhi e Paratyphi produzem febre entérica (febre tifoide e paratifoide), doença sistêmica potencialmente grave.",
  
      "Agente etiológico": "Bacilos Gram-negativos móveis pertencentes ao gênero Salmonella, especialmente Salmonella enterica, subdividida em numerosos sorovares de importância médica.",
  
      "Nomenclatura": [
        "Salmonella enterica.",
        "Salmonella Typhi.",
        "Salmonella Paratyphi.",
        "Salmonella Enteritidis.",
        "Salmonella Typhimurium.",
        "Salmonelose não tifoídica.",
        "Febre tifoide.",
        "Febre paratifoide."
      ],
  
      "Características microbiológicas": [
        "Bacilo Gram-negativo.",
        "Família Enterobacteriaceae.",
        "Anaeróbio facultativo.",
        "Móvel por flagelos perítricos.",
        "Não fermenta lactose.",
        "Produz H₂S na maioria dos sorovares.",
        "Oxidase negativa.",
        "Catalase positiva.",
        "Intracelular facultativa em macrófagos."
      ],
  
      "Fatores de virulência": [
        "Sistema de secreção tipo III (SPI-1 e SPI-2).",
        "Sobrevivência intracelular em macrófagos.",
        "Lipopolissacarídeo (LPS).",
        "Flagelos favorecem motilidade e invasão.",
        "Cápsula Vi presente em Salmonella Typhi aumenta resistência à fagocitose.",
        "Capacidade de formar estado de portador crônico na vesícula biliar."
      ],
  
      "Formas de infecção": "A transmissão ocorre pela ingestão de alimentos ou água contaminados por fezes humanas ou animais. Após atravessar o estômago, a bactéria invade enterócitos e células M das placas de Peyer, podendo permanecer restrita ao intestino ou disseminar-se sistemicamente conforme o sorovar.",
  
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Ovos e aves constituem importantes fontes de infecção.",
        "Leite não pasteurizado e carnes mal cozidas aumentam o risco.",
        "Contato com répteis favorece transmissão.",
        "Saneamento inadequado.",
        "Uso de antiácidos ou inibidores da bomba de prótons.",
        "Imunossupressão.",
        "Anemia falciforme aumenta risco de osteomielite.",
        "Viagens para áreas endêmicas aumentam risco de febre tifoide."
      ],
  
      "Patogênese": [
        "Ingestão da bactéria.",
        "Sobrevivência ao ambiente gástrico.",
        "Invasão de enterócitos e células M das placas de Peyer.",
        "Fagocitose por macrófagos.",
        "Sobrevivência intracelular utilizando o sistema de secreção tipo III.",
        "Resposta inflamatória intestinal intensa nas formas não tifoídicas.",
        "Salmonella Typhi dissemina-se por via hematogênica para fígado, baço, medula óssea e vesícula biliar.",
        "Na febre tifoide ocorre bacteremia prolongada e possibilidade de portador crônico pela colonização da vesícula biliar."
      ],
  "Órgãos e células afetados": "A Salmonella infecta inicialmente enterócitos e células M das placas de Peyer no íleo terminal. Posteriormente invade macrófagos, podendo disseminar-se para linfonodos mesentéricos, fígado, baço, medula óssea, vesícula biliar e corrente sanguínea, especialmente na febre tifoide. Participam da resposta imune enterócitos, macrófagos, neutrófilos, células dendríticas, linfócitos T CD4+, linfócitos T CD8+ e células NK.",
  
  "Manifestações clínicas": [
    "A salmonelose não tifoídica manifesta-se principalmente por gastroenterite aguda.",
    "Febre, diarreia, náuseas, vômitos e dor abdominal iniciam geralmente entre 6 e 72 horas após a ingestão.",
    "As fezes podem conter muco e, ocasionalmente, sangue.",
    "A doença costuma ser autolimitada, com duração de quatro a sete dias.",
    "A febre tifoide apresenta febre alta prolongada, cefaleia, mal-estar, dor abdominal e constipação inicial seguida de diarreia em parte dos pacientes.",
    "Roséolas tíficas podem surgir no tronco durante a segunda semana da febre tifoide.",
    "Hepatoesplenomegalia e bradicardia relativa (sinal de Faget) podem ocorrer na febre tifoide.",
    "Pacientes imunossuprimidos apresentam maior risco de bacteremia e sepse."
  ],
  
  "Achados para suspeita diagnóstica": [
    "Diarreia após ingestão de ovos ou aves.",
    "Febre alta persistente.",
    "Dor abdominal.",
    "Coprocultura positiva.",
    "Hemocultura positiva.",
    "Roséolas tíficas.",
    "Bradicardia relativa.",
    "Hepatoesplenomegalia.",
    "Contato com répteis.",
    "Viagem para área endêmica de febre tifoide."
  ],
  
  "Diagnóstico": [
    "A coprocultura constitui o principal exame na gastroenterite por Salmonella não tifoídica.",
    "Na febre tifoide, a hemocultura apresenta maior sensibilidade durante a primeira semana de doença.",
    "A mielocultura constitui o método de maior sensibilidade para febre tifoide.",
    "PCR pode ser utilizada em laboratórios especializados.",
    "O teste de Widal possui baixa especificidade e atualmente apresenta uso limitado.",
    "A identificação do sorovar auxilia na vigilância epidemiológica e no tratamento."
  ],
  
  "Achados histológicos": [
    "Enterocolite aguda.",
    "Hiperplasia das placas de Peyer.",
    "Necrose das placas de Peyer na febre tifoide.",
    "Úlceras intestinais longitudinais.",
    "Infiltrado inflamatório neutrofílico.",
    "Macrófagos contendo bactérias."
  ],
  
  "Lâminas clássicas": [
    "Placas de Peyer ulceradas.",
    "Necrose intestinal.",
    "Macrófagos parasitados por Salmonella.",
    "Enterocolite aguda."
  ],
  
  "Alterações laboratoriais": [
    "Coprocultura positiva: confirma salmonelose entérica.",
    "Hemocultura positiva: frequente na primeira semana da febre tifoide.",
    "Mielocultura positiva: exame de maior sensibilidade para febre tifoide.",
    "Leucocitose: comum na gastroenterite não tifoídica.",
    "Leucopenia: pode ocorrer na febre tifoide.",
    "PCR e VHS elevadas: refletem inflamação sistêmica.",
    "Elevação discreta das transaminases: pode acompanhar a febre tifoide."
  ],
  
  "Complicações": [
    "Bacteremia.",
    "Sepse.",
    "Perfuração intestinal.",
    "Hemorragia digestiva.",
    "Abscessos.",
    "Osteomielite.",
    "Artrite séptica.",
    "Endocardite.",
    "Artrite reativa.",
    "Portador crônico na vesícula biliar.",
    "Óbito."
  ],
  
  "Imunologia": [
    "Os PAMPs bacterianos são reconhecidos principalmente por TLR4 (LPS) e TLR5 (flagelina).",
    "Macrófagos e células dendríticas produzem IL-1, IL-6, TNF-α e IL-12 após a infecção.",
    "Neutrófilos desempenham importante papel na contenção da gastroenterite.",
    "A resposta Th1, com produção de IFN-γ, ativa macrófagos para eliminação das bactérias intracelulares.",
    "Linfócitos T CD8+ participam da destruição de células infectadas.",
    "Anticorpos neutralizam bactérias extracelulares e favorecem opsonização.",
    "A imunidade celular é fundamental para controlar Salmonella Typhi devido à sua sobrevivência intracelular em macrófagos."
  ],
  "Evasão imune": [
    "O sistema de secreção tipo III (SPI-2) impede a fusão eficiente do fagossomo com os lisossomos, permitindo sobrevivência intracelular nos macrófagos.",
    "A cápsula Vi de Salmonella Typhi reduz a ativação do sistema complemento e dificulta a fagocitose.",
    "Proteínas efetoras injetadas nas células do hospedeiro modulam a resposta inflamatória e favorecem a replicação bacteriana.",
    "A sobrevivência intracelular protege a bactéria da ação direta dos anticorpos.",
    "A modulação da produção de citocinas reduz parcialmente a ativação dos macrófagos.",
    "A colonização crônica da vesícula biliar permite persistência do microrganismo e manutenção do estado de portador crônico.",
    "A formação de biofilme sobre cálculos biliares favorece persistência e eliminação fecal prolongada.",
    "A resistência ao estresse oxidativo aumenta a sobrevivência durante a fagocitose."
  ],
  
  "Vigilância, prevenção e controle": [
    "Cozimento adequado de carnes, aves e ovos reduz significativamente o risco de infecção.",
    "Leite deve ser consumido apenas quando pasteurizado.",
    "Higienização adequada das mãos e dos alimentos interrompe a transmissão fecal-oral.",
    "Saneamento básico e água tratada são fundamentais para prevenção da febre tifoide.",
    "Evitar contaminação cruzada entre alimentos crus e preparados reduz surtos alimentares.",
    "Portadores crônicos de Salmonella Typhi devem ser identificados e tratados quando possível.",
    "Existem vacinas contra febre tifoide para grupos de risco e viajantes para áreas endêmicas.",
    "A vigilância epidemiológica monitora surtos alimentares e resistência antimicrobiana."
  ],
  
  "Tratamento": [
    "A gastroenterite não complicada geralmente requer apenas hidratação e reposição hidroeletrolítica.",
    "Antibióticos não são indicados rotineiramente na salmonelose não tifoídica, pois podem prolongar o estado de portador.",
    "Pacientes com doença grave, extremos de idade, imunossupressão ou bacteremia devem receber antibioticoterapia.",
    "Na febre tifoide, ceftriaxona, azitromicina ou fluoroquinolonas podem ser utilizadas conforme o perfil local de resistência.",
    "Casos graves podem necessitar de internação, suporte intensivo e tratamento das complicações.",
    "Portadores crônicos podem necessitar antibioticoterapia prolongada e, em casos selecionados, colecistectomia."
  ],
  
  "Resistência medicamentosa": [
    "A resistência ocorre principalmente por aquisição de plasmídios e mutações cromossômicas.",
    "Cepas multirresistentes apresentam resistência a ampicilina, cloranfenicol e sulfametoxazol-trimetoprim.",
    "Também há aumento mundial da resistência às fluoroquinolonas e às cefalosporinas de terceira geração.",
    "A produção de β-lactamases de espectro estendido (ESBL) reduz a eficácia de diversos β-lactâmicos.",
    "O tratamento deve ser orientado pelo antibiograma sempre que possível devido ao aumento da resistência antimicrobiana."
  ]
  },
  
  "diferenciais": [
    ["Shigella", "Provoca disenteria com menor dose infectante, transmissão predominantemente pessoa a pessoa e ausência de fase sistêmica semelhante à febre tifoide."],
    ["Escherichia coli enteroinvasiva", "Produz quadro semelhante à disenteria, sendo diferenciada por coprocultura e testes moleculares."],
    ["Campylobacter jejuni", "Caracteriza-se por diarreia inflamatória frequentemente associada ao consumo de aves mal cozidas."],
    ["Yersinia enterocolitica", "Pode simular apendicite aguda devido ao acometimento de linfonodos mesentéricos."],
    ["Norovírus", "Produz gastroenterite aguda com vômitos predominantes e evolução rápida, sem invasão bacteriana intestinal."],
    ["Rotavírus", "Principal causa de gastroenterite grave em lactentes, com diarreia aquosa e pouca inflamação intestinal."],
    ["Clostridioides difficile", "Provoca diarreia associada ao uso de antibióticos e colite pseudomembranosa."]
  ],
  
  "tags": [
    "#Salmonella",
    "#SalmonellaEnterica",
    "#SalmonellaTyphi",
    "#SalmonellaParatyphi",
    "#SalmonellaEnteritidis",
    "#SalmonellaTyphimurium",
    "#FebreTifoide",
    "#Enterobacteriaceae",
    "#BaciloGramNegativo",
    "#SistemaDeSecrecaoTipoIII",
    "#CapsulaVi",
    "#PlacasDePeyer",
    "#Coprocultura",
    "#Hemocultura",
    "#Mielocultura",
    "#Bacteremia",
    "#PortadorCronico",
    "#Colecistite",
    "#ArtriteReativa",
    "#VacinaTifoide"
  ]
  },
  "shigella": {
    "nome": "Shigella",
    "grupo": "Infecções Entéricas Bacterianas",
    "agenteCurto": "Shigella spp.",
    "agente": "Bacilos Gram-negativos da família Enterobacteriaceae, gênero Shigella. As espécies de importância médica são Shigella dysenteriae, S. flexneri, S. sonnei e S. boydii. S. dysenteriae tipo 1 produz a toxina de Shiga e está associada às formas mais graves.",
    "transmissao": "Via fecal-oral por contato pessoa a pessoa, alimentos, água e fômites contaminados. Apresenta dose infectante extremamente baixa, favorecendo surtos.",
    "orgaos": "Cólon, principalmente mucosa do reto e do cólon distal.",
    "diagnostico": "Coprocultura, PCR, painéis moleculares para enteropatógenos e pesquisa de leucócitos fecais.",
    "laboratorio": "Coprocultura positiva, leucócitos e hemácias nas fezes, PCR positiva e marcadores inflamatórios elevados.",
    "complicacoes": "Desidratação, síndrome hemolítico-urêmica, megacólon tóxico, perfuração intestinal, convulsões, bacteremia e óbito.",
  
    "sintomas": [
      { "nome": "shigella", "peso": 5 },
      { "nome": "disenteria bacilar", "peso": 5 },
      { "nome": "toxina de shiga", "peso": 5 },
      { "nome": "tenesmo", "peso": 5 },
      { "nome": "diarreia com sangue", "peso": 5 },
      { "nome": "muco nas fezes", "peso": 5 },
      { "nome": "febre", "peso": 4 },
      { "nome": "dor abdominal", "peso": 4 },
      { "nome": "dose infectante baixa", "peso": 4 },
      { "nome": "colite", "peso": 4 },
      { "nome": "convulsoes", "peso": 3 },
      { "nome": "sindrome hemolitico uremica", "peso": 3 },
      { "nome": "coprocultura", "peso": 3 },
      { "nome": "megacolon toxico", "peso": 2 },
      { "nome": "leucocitos fecais", "peso": 2 }
    ],
  
    "resumo": {
      "Identificação": "A shigelose é uma infecção intestinal causada por bactérias do gênero Shigella, caracterizada por colite inflamatória aguda, febre, dor abdominal, tenesmo e disenteria com sangue e muco nas fezes. Apresenta elevada transmissibilidade devido à baixíssima dose infectante.",
  
      "Agente etiológico": "Shigella dysenteriae, Shigella flexneri, Shigella sonnei e Shigella boydii, bacilos Gram-negativos pertencentes à família Enterobacteriaceae.",
  
      "Nomenclatura": [
        "Shigelose.",
        "Disenteria bacilar.",
        "Shigella dysenteriae.",
        "Shigella flexneri.",
        "Shigella sonnei.",
        "Shigella boydii."
      ],
  
      "Características microbiológicas": [
        "Bacilo Gram-negativo.",
        "Família Enterobacteriaceae.",
        "Anaeróbio facultativo.",
        "Não fermenta lactose (S. sonnei fermenta lentamente).",
        "Não produz H₂S.",
        "Oxidase negativa.",
        "Catalase positiva (exceto S. dysenteriae tipo 1).",
        "Imóvel (não possui flagelos).",
        "Intracelular facultativa."
      ],
  
      "Fatores de virulência": [
        "Sistema de secreção tipo III.",
        "Invasão de células M das placas de Peyer.",
        "Multiplicação intracelular.",
        "Disseminação célula a célula por polimerização de actina.",
        "Toxina de Shiga produzida por S. dysenteriae tipo 1.",
        "Endotoxina (LPS)."
      ],
  
      "Formas de infecção": "A transmissão ocorre pela via fecal-oral através de água, alimentos, mãos e objetos contaminados ou contato direto entre pessoas. A baixa dose infectante permite transmissão eficiente mesmo com pequena quantidade de bactérias.",
  
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência em crianças menores de cinco anos.",
        "Creches e instituições fechadas favorecem surtos.",
        "Saneamento básico inadequado.",
        "Água contaminada.",
        "Desnutrição.",
        "Imunossupressão.",
        "Viagens para áreas endêmicas.",
        "Transmissão pessoa a pessoa muito eficiente."
      ],
  
      "Patogênese": [
        "Ingestão da bactéria.",
        "Resistência ao ambiente ácido gástrico.",
        "Invasão das células M das placas de Peyer.",
        "Fagocitose por macrófagos seguida de apoptose dessas células.",
        "Invasão dos enterócitos pelo polo basolateral.",
        "Multiplicação intracelular.",
        "Disseminação direta entre células através da polimerização de actina.",
        "Intensa resposta inflamatória com ulceração da mucosa colônica.",
        "A toxina de Shiga inibe a síntese proteica e intensifica a lesão tecidual, podendo desencadear síndrome hemolítico-urêmica."
      ],
  "Órgãos e células afetados": "A Shigella infecta principalmente células M das placas de Peyer e enterócitos do cólon, especialmente do reto e do cólon distal. Também interage com macrófagos, neutrófilos, células dendríticas, linfócitos T CD4+, linfócitos T CD8+ e células NK.",
  
  "Manifestações clínicas": [
    "O período de incubação varia de um a três dias.",
    "A doença inicia-se com febre, mal-estar, cólicas abdominais e diarreia aquosa.",
    "Com a progressão da infecção surgem fezes com muco e sangue, caracterizando disenteria.",
    "Tenesmo e urgência evacuatória são manifestações típicas do acometimento do reto.",
    "Dor abdominal intensa resulta da colite inflamatória.",
    "Náuseas e vômitos podem ocorrer, principalmente em crianças.",
    "Convulsões febris podem surgir em crianças pequenas, mesmo sem acometimento direto do sistema nervoso central.",
    "A doença geralmente é autolimitada, porém pode evoluir com complicações em crianças, idosos e imunossuprimidos."
  ],
  
  "Achados para suspeita diagnóstica": [
    "Disenteria com sangue e muco.",
    "Tenesmo.",
    "Febre.",
    "Dor abdominal intensa.",
    "Leucócitos fecais.",
    "Contato com caso semelhante.",
    "Surto em creches.",
    "Dose infectante muito baixa.",
    "Coprocultura positiva.",
    "PCR positiva para Shigella."
  ],
  
  "Diagnóstico": [
    "A coprocultura constitui o exame padrão para confirmação diagnóstica.",
    "Painéis moleculares por PCR apresentam elevada sensibilidade e rapidez.",
    "Leucócitos e hemácias nas fezes sugerem diarreia inflamatória.",
    "A coprocultura permite identificação da espécie e realização do antibiograma.",
    "O diagnóstico deve ser associado aos dados epidemiológicos e clínicos."
  ],
  
  "Achados histológicos": [
    "Colite ulcerativa aguda.",
    "Necrose superficial da mucosa.",
    "Microabscessos nas criptas.",
    "Infiltrado inflamatório neutrofílico intenso.",
    "Ulceração da mucosa colônica."
  ],
  
  "Lâminas clássicas": [
    "Colite ulcerada.",
    "Criptite neutrofílica.",
    "Microabscessos de criptas.",
    "Necrose superficial da mucosa."
  ],
  
  "Alterações laboratoriais": [
    "Coprocultura positiva: confirma infecção por Shigella.",
    "PCR positiva: identifica rapidamente o agente.",
    "Leucócitos fecais: refletem intensa inflamação intestinal.",
    "Hemácias nas fezes: decorrem da ulceração da mucosa colônica.",
    "Leucocitose: frequente nas formas moderadas e graves.",
    "PCR e VHS elevadas: indicam resposta inflamatória sistêmica.",
    "Na síndrome hemolítico-urêmica podem ocorrer anemia hemolítica, trombocitopenia e elevação da creatinina."
  ],
  
  "Complicações": [
    "Desidratação.",
    "Síndrome hemolítico-urêmica.",
    "Megacólon tóxico.",
    "Perfuração intestinal.",
    "Convulsões.",
    "Bacteremia.",
    "Sepse.",
    "Artrite reativa.",
    "Desnutrição.",
    "Óbito."
  ],
  
  "Imunologia": [
    "Os PAMPs bacterianos são reconhecidos principalmente por TLR4 (LPS) e receptores NOD intracelulares.",
    "Macrófagos infectados sofrem apoptose precoce, liberando IL-1β e recrutando neutrófilos.",
    "O intenso infiltrado neutrofílico é responsável por grande parte da destruição da mucosa intestinal.",
    "Linfócitos Th1 produzem IFN-γ, contribuindo para a eliminação da bactéria intracelular.",
    "Linfócitos T CD8+ auxiliam na destruição das células infectadas.",
    "Anticorpos secretores IgA participam da proteção da mucosa intestinal.",
    "A imunidade adquirida tende a ser específica para cada sorotipo, permitindo reinfecções por diferentes espécies e sorotipos."
  ],
  "Evasão imune": [
    "O sistema de secreção tipo III injeta proteínas efetoras que modulam a resposta imune do hospedeiro e facilitam a invasão celular.",
    "A Shigella induz apoptose dos macrófagos após a fagocitose, liberando IL-1β e favorecendo intensa inflamação local sem ser eliminada.",
    "A disseminação direta entre células por polimerização de actina evita a exposição da bactéria ao meio extracelular e aos anticorpos.",
    "A permanência intracelular protege parcialmente a bactéria da ação do sistema complemento.",
    "Proteínas efetoras bacterianas reduzem a ativação de NF-κB e modulam a produção de citocinas inflamatórias.",
    "A toxina de Shiga promove lesão celular intensa ao inibir a síntese proteica das células do hospedeiro.",
    "A baixa dose infectante favorece transmissão antes do desenvolvimento de resposta imune efetiva.",
    "A elevada variabilidade dos sorotipos limita a proteção cruzada entre infecções sucessivas."
  ],
  
  "Vigilância, prevenção e controle": [
    "Saneamento básico e tratamento adequado da água reduzem a transmissão fecal-oral.",
    "Lavagem frequente das mãos constitui a principal medida preventiva.",
    "Higienização correta dos alimentos reduz o risco de infecção.",
    "Crianças com diarreia devem permanecer afastadas de creches até cessar a transmissão.",
    "Manipuladores de alimentos sintomáticos devem ser temporariamente afastados das atividades.",
    "A identificação precoce de surtos permite adoção rápida de medidas de controle.",
    "Não existe vacina disponível para uso rotineiro contra Shigella.",
    "A vigilância epidemiológica monitora surtos e o perfil de resistência antimicrobiana."
  ],
  
  "Tratamento": [
    "A reposição hídrica oral ou intravenosa constitui a principal medida terapêutica.",
    "Antibióticos reduzem a duração da doença e da eliminação fecal, sendo indicados principalmente nos casos moderados a graves.",
    "Azitromicina, ciprofloxacino ou ceftriaxona podem ser utilizados conforme idade, gravidade e perfil local de resistência.",
    "O tratamento deve ser guiado pelo antibiograma sempre que disponível.",
    "Antidiarreicos que reduzem o peristaltismo devem ser evitados, pois podem aumentar o risco de complicações.",
    "Pacientes com síndrome hemolítico-urêmica necessitam tratamento de suporte especializado."
  ],
  
  "Resistência medicamentosa": [
    "A resistência ocorre principalmente por plasmídios, integrons e mutações cromossômicas.",
    "Há aumento mundial da resistência à ampicilina, sulfametoxazol-trimetoprim e tetraciclinas.",
    "Também cresce a resistência às fluoroquinolonas, macrolídeos e cefalosporinas de terceira geração.",
    "A produção de β-lactamases de espectro estendido (ESBL) reduz a eficácia de diversos β-lactâmicos.",
    "O tratamento deve sempre considerar o perfil local de resistência e, quando possível, o antibiograma."
  ]
  },
  
  "diferenciais": [
    ["Salmonella", "Pode causar diarreia inflamatória, porém frequentemente está associada ao consumo de ovos e aves e apresenta maior tendência à bacteremia."],
    ["Escherichia coli enteroinvasiva (EIEC)", "Produz quadro muito semelhante ao da shigelose, sendo diferenciada por cultura e métodos moleculares."],
    ["Campylobacter jejuni", "Também causa diarreia inflamatória, frequentemente associada ao consumo de aves mal cozidas."],
    ["Entamoeba histolytica", "Provoca disenteria e úlceras intestinais, porém trata-se de protozoário identificado por exames parasitológicos."],
    ["Clostridioides difficile", "Produz colite associada ao uso de antibióticos e pseudomembranas características."],
    ["Salmonella Typhi", "Caracteriza-se por febre tifoide sistêmica, enquanto a Shigella permanece predominantemente restrita ao cólon."],
    ["Escherichia coli entero-hemorrágica (EHEC)", "Pode produzir síndrome hemolítico-urêmica, porém geralmente sem febre alta e com toxina de Shiga produzida por E. coli."]
  ],
  
  "tags": [
    "#Shigella",
    "#Shigelose",
    "#DisenteriaBacilar",
    "#ShigellaDysenteriae",
    "#ShigellaFlexneri",
    "#ShigellaSonnei",
    "#ShigellaBoydii",
    "#ToxinaDeShiga",
    "#SistemaDeSecrecaoTipoIII",
    "#BaciloGramNegativo",
    "#Enterobacteriaceae",
    "#Tenesmo",
    "#Coprocultura",
    "#LeucocitosFecais",
    "#SindromeHemoliticoUremica",
    "#MegacolonToxico",
    "#ArtriteReativa",
    "#Colite",
    "#FecalOral",
    "#DiarreiaInflamatoria"
  ]
  },
  "escherichia_coli": {
    "nome": "Escherichia coli",
    "grupo": "Infecções Entéricas Bacterianas",
    "agenteCurto": "Escherichia coli",
    "agente": "Bacilo Gram-negativo da família Enterobacteriaceae. Embora faça parte da microbiota intestinal normal, algumas cepas adquiriram fatores de virulência que permitem causar diarreia. Os principais patotipos entéricos são ETEC, EPEC, EHEC (STEC), EIEC, EAEC e DAEC.",
    "transmissao": "Via fecal-oral por ingestão de água ou alimentos contaminados, contato interpessoal e alimentos de origem animal mal cozidos, especialmente carne bovina e vegetais crus contaminados.",
    "orgaos": "Intestino delgado ou cólon, conforme o patotipo envolvido.",
    "diagnostico": "Coprocultura associada a testes moleculares ou imunológicos para identificação dos fatores de virulência e toxinas.",
    "laboratorio": "Coprocultura positiva, PCR para genes de virulência, detecção de toxinas e alterações laboratoriais relacionadas ao quadro clínico.",
    "complicacoes": "Desidratação, síndrome hemolítico-urêmica, megacólon tóxico, bacteremia, sepse e óbito, conforme o patotipo.",
  
    "sintomas": [
      { "nome": "escherichia coli", "peso": 5 },
      { "nome": "ETEC", "peso": 5 },
      { "nome": "EPEC", "peso": 5 },
      { "nome": "EHEC", "peso": 5 },
      { "nome": "STEC", "peso": 5 },
      { "nome": "EIEC", "peso": 5 },
      { "nome": "EAEC", "peso": 5 },
      { "nome": "diarreia do viajante", "peso": 5 },
      { "nome": "sindrome hemolitico uremica", "peso": 5 },
      { "nome": "toxina shiga", "peso": 4 },
      { "nome": "diarreia aquosa", "peso": 4 },
      { "nome": "diarreia com sangue", "peso": 4 },
      { "nome": "lesao attaching and effacing", "peso": 4 },
      { "nome": "carne mal cozida", "peso": 3 },
      { "nome": "coprocultura", "peso": 3 }
    ],
  
    "resumo": {
      "Identificação": "As cepas diarreiogênicas de Escherichia coli constituem uma das principais causas de gastroenterite bacteriana no mundo. Os diferentes patotipos apresentam mecanismos de patogenicidade distintos, produzindo desde diarreia aquosa leve até colite hemorrágica e síndrome hemolítico-urêmica.",
  
      "Agente etiológico": "Escherichia coli diarreiogênica, especialmente os patotipos ETEC (enterotoxigênica), EPEC (enteropatogênica), EHEC/STEC (entero-hemorrágica/produtora de toxina de Shiga), EIEC (enteroinvasiva), EAEC (enteroagregativa) e DAEC (aderência difusa).",
  
      "Nomenclatura": [
        "ETEC = Enterotoxigênica.",
        "EPEC = Enteropatogênica.",
        "EHEC = Entero-hemorrágica.",
        "STEC = Produtora de toxina de Shiga.",
        "EIEC = Enteroinvasiva.",
        "EAEC = Enteroagregativa.",
        "DAEC = Aderência difusa."
      ],
  
      "Características microbiológicas": [
        "Bacilo Gram-negativo.",
        "Família Enterobacteriaceae.",
        "Anaeróbio facultativo.",
        "Fermenta lactose.",
        "Oxidase negativa.",
        "Catalase positiva.",
        "Móvel por flagelos (maioria das cepas).",
        "Componente habitual da microbiota intestinal humana.",
        "Os fatores de virulência são adquiridos principalmente por plasmídios, bacteriófagos e ilhas de patogenicidade."
      ],
  
      "Fatores de virulência": [
        "Enterotoxina termolábil (LT).",
        "Enterotoxina termoestável (ST).",
        "Toxina de Shiga (Stx1 e Stx2).",
        "Intimina (eae).",
        "Sistema de secreção tipo III.",
        "Fímbrias e fatores de colonização.",
        "Hemolisina.",
        "Capacidade de invasão celular (EIEC).",
        "Biofilme (EAEC)."
      ],
  
      "Formas de infecção": "A transmissão ocorre pela via fecal-oral através de alimentos, água e contato interpessoal. Após atingir o intestino, cada patotipo utiliza mecanismos próprios de adesão, produção de toxinas ou invasão celular para produzir doença.",
  
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Importante causa de diarreia infantil.",
        "Principal agente da diarreia do viajante (ETEC).",
        "Surtos associados a carne bovina mal cozida, leite cru e vegetais contaminados.",
        "Creches favorecem transmissão de EPEC.",
        "Baixas condições sanitárias.",
        "Crianças pequenas.",
        "Idosos.",
        "Imunossuprimidos."
      ],
  
      "Patogênese": [
        "Ingestão da bactéria.",
        "Colonização do intestino por mecanismos específicos de adesão.",
        "ETEC produz toxinas LT e ST, estimulando secreção de água e eletrólitos.",
        "EPEC promove lesão 'attaching and effacing', destruindo microvilosidades sem invasão.",
        "EHEC produz toxina de Shiga, causando colite hemorrágica e síndrome hemolítico-urêmica.",
        "EIEC invade enterócitos produzindo quadro semelhante à shigelose.",
        "EAEC forma biofilmes aderentes, produzindo diarreia persistente.",
        "DAEC promove aderência difusa aos enterócitos, principalmente em crianças."
      ],
  "Órgãos e células afetados": "Os diferentes patotipos de Escherichia coli acometem segmentos distintos do trato gastrointestinal. ETEC e EPEC infectam principalmente enterócitos do intestino delgado; EHEC/STEC e EIEC acometem predominantemente o cólon; EAEC pode colonizar intestino delgado e grosso. Participam da resposta imune enterócitos, macrófagos, neutrófilos, células dendríticas, linfócitos T CD4+, linfócitos T CD8+ e plasmócitos produtores de IgA.",
  
  "Manifestações clínicas": [
    "ETEC causa diarreia aquosa, náuseas, cólicas abdominais e constitui a principal causa de diarreia do viajante.",
    "EPEC provoca diarreia aquosa prolongada principalmente em lactentes, podendo causar desidratação importante.",
    "EHEC/STEC produz colite hemorrágica caracterizada por dor abdominal intensa e diarreia sanguinolenta, geralmente sem febre elevada.",
    "EIEC causa quadro semelhante à shigelose, com febre, tenesmo, dor abdominal e disenteria.",
    "EAEC associa-se à diarreia persistente, principalmente em crianças e imunossuprimidos.",
    "DAEC geralmente produz diarreia aquosa de intensidade variável em crianças pequenas.",
    "A síndrome hemolítico-urêmica pode surgir principalmente após infecção por EHEC/STEC.",
    "A maioria das infecções permanece restrita ao trato gastrointestinal."
  ],
  
  "Achados para suspeita diagnóstica": [
    "Diarreia do viajante.",
    "Diarreia aquosa em lactente.",
    "Colite hemorrágica.",
    "Diarreia com sangue sem febre alta.",
    "Síndrome hemolítico-urêmica.",
    "Consumo de carne bovina mal cozida.",
    "Surto alimentar.",
    "Coprocultura positiva.",
    "PCR para fatores de virulência.",
    "Detecção de toxina de Shiga."
  ],
  
  "Diagnóstico": [
    "A coprocultura permite o isolamento da Escherichia coli.",
    "A identificação do patotipo depende principalmente da pesquisa dos fatores de virulência por PCR.",
    "Testes imunológicos podem detectar toxina de Shiga nas cepas EHEC/STEC.",
    "Painéis moleculares para enteropatógenos permitem diagnóstico rápido dos diferentes patotipos.",
    "O diagnóstico definitivo depende da associação entre quadro clínico, epidemiologia e identificação do mecanismo de virulência."
  ],
  
  "Achados histológicos": [
    "EPEC: destruição das microvilosidades (lesão attaching and effacing).",
    "ETEC: alterações histológicas discretas.",
    "EHEC: colite hemorrágica.",
    "EIEC: ulceração e inflamação intensa da mucosa.",
    "EAEC: biofilme aderido ao epitélio intestinal."
  ],
  
  "Lâminas clássicas": [
    "Lesão attaching and effacing.",
    "Colite hemorrágica.",
    "Biofilme de EAEC.",
    "Ulceração da mucosa colônica na EIEC."
  ],
  
  "Alterações laboratoriais": [
    "Coprocultura positiva: isola Escherichia coli.",
    "PCR para genes de virulência: identifica o patotipo responsável pela infecção.",
    "Detecção da toxina de Shiga: confirma EHEC/STEC.",
    "Leucócitos fecais: presentes principalmente nas formas invasivas (EIEC).",
    "Hemácias nas fezes: frequentes na colite hemorrágica por EHEC/STEC.",
    "Na síndrome hemolítico-urêmica ocorrem anemia hemolítica microangiopática, trombocitopenia e insuficiência renal aguda."
  ],
  
  "Complicações": [
    "Desidratação.",
    "Síndrome hemolítico-urêmica.",
    "Insuficiência renal aguda.",
    "Megacólon tóxico (raro).",
    "Perfuração intestinal (rara).",
    "Bacteremia.",
    "Sepse.",
    "Óbito nas formas graves."
  ],
  
  "Imunologia": [
    "TLR4 reconhece o lipopolissacarídeo (LPS) da bactéria, iniciando a resposta inflamatória.",
    "Macrófagos e células dendríticas produzem IL-1, IL-6, TNF-α e IL-8 após a infecção.",
    "Neutrófilos predominam nas formas invasivas, especialmente EIEC.",
    "A IgA secretora reduz a colonização da mucosa intestinal.",
    "Linfócitos Th17 contribuem para o recrutamento de neutrófilos e defesa da mucosa.",
    "Na EHEC, a toxina de Shiga lesiona principalmente células endoteliais, desencadeando microangiopatia trombótica.",
    "A resposta imune varia conforme o mecanismo de patogenicidade de cada patotipo."
  ],
  "Evasão imune": [
    "Cada patotipo utiliza mecanismos próprios para escapar da resposta imune do hospedeiro.",
    "ETEC permanece aderida à superfície intestinal sem invadir os tecidos, reduzindo a exposição ao sistema imune.",
    "EPEC utiliza o sistema de secreção tipo III para injetar proteínas efetoras que reorganizam o citoesqueleto e modulam a resposta inflamatória.",
    "EHEC/STEC produz toxina de Shiga, que lesiona células endoteliais e favorece doença sistêmica sem necessidade de invasão tecidual.",
    "EIEC invade enterócitos e dissemina-se entre células, permanecendo protegida da ação direta dos anticorpos.",
    "EAEC forma biofilmes aderidos à mucosa intestinal, dificultando a eliminação mecânica e imunológica.",
    "Plasmídios e ilhas de patogenicidade conferem grande variabilidade genética e aquisição contínua de fatores de virulência.",
    "A elevada diversidade antigênica das cepas limita a proteção cruzada entre diferentes patotipos."
  ],
  
  "Vigilância, prevenção e controle": [
    "Saneamento básico e água tratada reduzem significativamente a transmissão fecal-oral.",
    "Higienização adequada das mãos e dos alimentos constitui importante medida preventiva.",
    "Carnes bovinas devem ser completamente cozidas para prevenir infecção por EHEC/STEC.",
    "Leite cru e derivados não pasteurizados devem ser evitados.",
    "Vegetais consumidos crus devem ser cuidadosamente higienizados.",
    "Pacientes com diarreia devem evitar manipular alimentos durante o período sintomático.",
    "A vigilância epidemiológica monitora surtos alimentares e cepas produtoras de toxina de Shiga.",
    "Não existe vacina disponível para prevenção das cepas diarreiogênicas de Escherichia coli."
  ],
  
  "Tratamento": [
    "A reposição hídrica oral ou intravenosa constitui a principal medida terapêutica.",
    "Antibióticos podem ser indicados em alguns patotipos, como ETEC e EIEC, conforme gravidade e condições clínicas.",
    "Antibióticos devem ser evitados na infecção por EHEC/STEC devido ao aumento do risco de síndrome hemolítico-urêmica.",
    "Antidiarreicos que reduzem o peristaltismo também devem ser evitados na EHEC/STEC.",
    "Pacientes com síndrome hemolítico-urêmica necessitam suporte intensivo, podendo requerer diálise.",
    "A escolha do antibiótico deve considerar o patotipo envolvido e o perfil local de resistência."
  ],
  
  "Resistência medicamentosa": [
    "A resistência ocorre principalmente por plasmídios, transposons, integrons e mutações cromossômicas.",
    "A produção de β-lactamases de espectro estendido (ESBL) reduz a eficácia de diversos β-lactâmicos.",
    "Também há aumento da resistência às fluoroquinolonas, aminoglicosídeos e sulfametoxazol-trimetoprim.",
    "As cepas multirresistentes representam importante problema de saúde pública mundial.",
    "O tratamento antibiótico deve ser orientado pelo antibiograma sempre que possível."
  ]
  },
  
  "diferenciais": [
    ["Shigella", "Provoca disenteria com menor dose infectante, intensa inflamação colônica e transmissão predominantemente pessoa a pessoa."],
    ["Salmonella", "Pode causar gastroenterite ou febre tifoide sistêmica, dependendo do sorovar envolvido."],
    ["Campylobacter jejuni", "Produz diarreia inflamatória frequentemente relacionada ao consumo de aves mal cozidas."],
    ["Vibrio cholerae", "Caracteriza-se por diarreia aquosa volumosa sem invasão da mucosa intestinal."],
    ["Rotavírus", "Principal causa de gastroenterite viral grave em lactentes, com vômitos importantes e diarreia aquosa."],
    ["Norovírus", "Provoca surtos explosivos de gastroenterite aguda com vômitos predominantes e curta duração."],
    ["Clostridioides difficile", "Produz colite pseudomembranosa associada ao uso prévio de antibióticos."]
  ],
  
  "tags": [
    "#EscherichiaColi",
    "#ETEC",
    "#EPEC",
    "#EHEC",
    "#STEC",
    "#EIEC",
    "#EAEC",
    "#DAEC",
    "#DiarreiaDoViajante",
    "#ToxinaDeShiga",
    "#AttachingAndEffacing",
    "#SistemaDeSecrecaoTipoIII",
    "#Biofilme",
    "#Coprocultura",
    "#PCR",
    "#SHU",
    "#ESBL",
    "#Enterobacteriaceae",
    "#BaciloGramNegativo",
    "#InfeccaoEnterica"
  ]
  },
  "zikavirus": {
    "nome": "Zikavírus",
    "grupo": "Arboviroses",
    "agenteCurto": "ZIKV",
    "agente": "Vírus RNA de fita simples, sentido positivo, envelopado, pertencente à família Flaviviridae e gênero Flavivirus. Possui glicoproteína E, proteína de membrana M e nucleocapsídeo C. É transmitido principalmente por mosquitos do gênero Aedes, especialmente Aedes aegypti. Também pode ocorrer transmissão sexual, vertical e perinatal.",
    "transmissao": "Picada de mosquitos Aedes infectados, transmissão transplacentária, sexual, perinatal e raramente por transfusão sanguínea.",
    "orgaos": "Pele, linfonodos, sangue, placenta, sistema nervoso central, sistema nervoso periférico e olhos fetais.",
    "diagnostico": "RT-PCR na fase aguda e sorologia (IgM) após os primeiros dias de doença, considerando reação cruzada com outros flavivírus.",
    "laboratorio": "RT-PCR positivo, IgM positiva, possível reação cruzada com dengue e outros flavivírus.",
    "complicacoes": "Síndrome congênita do Zika, microcefalia, síndrome de Guillain-Barré, encefalite, mielite e neuropatias.",
  
    "sintomas": [
      { "nome": "zikavirus", "peso": 5 },
      { "nome": "zika", "peso": 5 },
      { "nome": "exantema pruriginoso", "peso": 5 },
      { "nome": "conjuntivite", "peso": 5 },
      { "nome": "microcefalia", "peso": 5 },
      { "nome": "guillain barre", "peso": 5 },
      { "nome": "aedes aegypti", "peso": 5 },
      { "nome": "febre baixa", "peso": 4 },
      { "nome": "artralgia", "peso": 4 },
      { "nome": "transmissao sexual", "peso": 4 },
      { "nome": "gestante", "peso": 4 },
      { "nome": "transmissao vertical", "peso": 4 },
      { "nome": "flavivirus", "peso": 3 },
      { "nome": "rt pcr", "peso": 3 },
      { "nome": "conjuntivite nao purulenta", "peso": 3 }
    ],
  
    "resumo": {
      "Identificação": "Arbovirose causada pelo vírus Zika, geralmente autolimitada e oligossintomática, mas de grande importância devido à associação com síndrome congênita, microcefalia e complicações neurológicas. Tornou-se emergência internacional após a epidemia ocorrida no Brasil em 2015-2016.",
  
      "Agente etiológico": "Zikavírus (ZIKV), família Flaviviridae, gênero Flavivirus, vírus envelopado de RNA simples fita de polaridade positiva.",
  
      "Nomenclatura": [
        "ZIKV = Zika virus.",
        "Pertence ao gênero Flavivirus.",
        "Arbovírus transmitido principalmente pelo Aedes aegypti."
      ],
  
      "Características microbiológicas": [
        "RNA simples fita de polaridade positiva.",
        "Vírus envelopado.",
        "Capsídeo icosaédrico.",
        "Diâmetro aproximado de 45 nm.",
        "Família Flaviviridae.",
        "Gênero Flavivirus.",
        "Proteínas estruturais: C, prM/M e glicoproteína E.",
        "Replicação citoplasmática.",
        "Duas linhagens principais: africana e asiática, sendo esta predominante nas Américas."
      ],
  
      "Fatores de virulência": [
        "Glicoproteína E responsável pela ligação aos receptores celulares.",
        "Replicação eficiente em células neurais e placentárias.",
        "Neurotropismo fetal.",
        "Capacidade de atravessar a barreira placentária.",
        "Persistência em sêmen por semanas a meses.",
        "Elevada variabilidade genética típica dos vírus RNA."
      ],
  
      "Formas de infecção": "A transmissão ocorre principalmente pela picada do mosquito Aedes aegypti. Também pode ocorrer transmissão sexual, vertical (transplacentária), perinatal, transfusional e laboratorial. Após a inoculação, o vírus replica-se localmente, dissemina-se pela corrente sanguínea e alcança diversos tecidos, especialmente placenta e sistema nervoso fetal.",
  
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial em regiões tropicais e subtropicais.",
        "Grande epidemia nas Américas entre 2015 e 2016.",
        "Predomínio em áreas com circulação de Aedes aegypti.",
        "Gestantes constituem o principal grupo de risco devido às complicações fetais.",
        "Maioria das infecções é assintomática.",
        "Coinfecção e reação cruzada com outros flavivírus podem dificultar o diagnóstico."
      ],
  
      "Patogênese": [
        "Picada do mosquito infectado.",
        "Replicação inicial em células dendríticas e fibroblastos da pele.",
        "Disseminação pela corrente sanguínea.",
        "Infecção de linfonodos e tecidos periféricos.",
        "Capacidade de atravessar a placenta.",
        "Infecção de células progenitoras neurais fetais.",
        "Redução da neurogênese e aumento da apoptose fetal.",
        "Possível acometimento do sistema nervoso periférico desencadeando síndrome de Guillain-Barré."
      ],
      "Órgãos e células afetados": "Fibroblastos, células dendríticas, queratinócitos, monócitos, placenta, células progenitoras neurais, sistema nervoso central, sistema nervoso periférico e olhos fetais.",
  
      "Manifestações clínicas": "Aproximadamente 80% dos casos são assintomáticos. Quando sintomática, caracteriza-se por febre baixa ou ausente, exantema maculopapular pruriginoso precoce, artralgia, conjuntivite não purulenta, mialgia, cefaleia e edema periarticular. Geralmente evolui de forma benigna em poucos dias.",
  
      "Achados para suspeita diagnóstica": [
        "Exantema maculopapular pruriginoso.",
        "Febre baixa ou ausente.",
        "Conjuntivite não purulenta.",
        "Artralgia.",
        "Edema periarticular.",
        "Prurido intenso.",
        "Gestante com exantema durante epidemia.",
        "Recém-nascido com microcefalia."
      ],
  
      "Diagnóstico": [
        "RT-PCR no sangue ou urina durante a fase aguda.",
        "RT-PCR em líquido amniótico quando indicado.",
        "Sorologia IgM após a fase de viremia.",
        "PRNT para diferenciação de outros flavivírus.",
        "Ultrassonografia fetal seriada em gestantes infectadas.",
        "Avaliação neurológica quando houver complicações."
      ],
  
      "Achados histológicos": [
        "Necrose e apoptose de células progenitoras neurais.",
        "Inflamação placentária.",
        "Calcificações cerebrais fetais.",
        "Redução da espessura cortical.",
        "Gliose."
      ],
  
      "Lâminas clássicas": [
        "Placenta com inflamação crônica.",
        "Cérebro fetal com redução do córtex e calcificações."
      ],
  
      "Alterações laboratoriais": [
        "RT-PCR positivo na fase inicial.",
        "IgM positiva.",
        "Possível reação cruzada sorológica com dengue.",
        "Leucopenia discreta.",
        "Plaquetas geralmente normais."
      ],
  
      "Complicações": [
        "Síndrome congênita do Zika.",
        "Microcefalia.",
        "Calcificações intracranianas.",
        "Malformações oculares.",
        "Artrogripose.",
        "Síndrome de Guillain-Barré.",
        "Mielite.",
        "Encefalite.",
        "Neuropatias periféricas."
      ],
  
      "Evasão imune": [
        "Inibe parcialmente a produção de interferons tipo I.",
        "Replica-se em células imunes antes da resposta adaptativa.",
        "Persistência prolongada em sêmen, placenta e sistema nervoso.",
        "Reação cruzada sorológica com outros flavivírus dificulta o reconhecimento imunológico."
      ],
  
      "Vigilância, prevenção e controle": [
        "Controle do Aedes aegypti.",
        "Eliminação de criadouros.",
        "Uso de repelentes, telas e roupas compridas.",
        "Proteção rigorosa de gestantes.",
        "Uso de preservativos após infecção devido à transmissão sexual.",
        "Notificação compulsória.",
        "Monitoramento de gestantes e recém-nascidos expostos."
      ],
  
      "Tratamento": [
        "Não existe antiviral específico.",
        "Tratamento de suporte.",
        "Hidratação adequada.",
        "Paracetamol para febre e dor.",
        "Anti-histamínicos para prurido.",
        "Evitar AAS e AINEs até exclusão de dengue."
      ],
  
      "Resistência medicamentosa": [
        "Não há resistência medicamentosa clinicamente relevante, pois não existem antivirais específicos aprovados para o tratamento da infecção."
      ]
    },
  
    "diferenciais": [
      ["Dengue", "Febre alta, trombocitopenia e maior risco de choque e hemorragias."],
      ["Chikungunya", "Artralgia muito mais intensa e frequentemente persistente por meses."],
      ["Rubéola", "Exantema semelhante, porém acompanhado de linfadenomegalia retroauricular característica."],
      ["Sarampo", "Febre alta, tosse, coriza, conjuntivite intensa e manchas de Koplik."],
      ["Parvovírus B19", "Exantema rendilhado e artralgia, principalmente em crianças e mulheres."],
      ["Dengue + Chikungunya", "Coinfecções podem ocorrer em áreas endêmicas e dificultam o diagnóstico clínico."]
    ],
  
    "tags": [
      "#Zika",
      "#ZIKV",
      "#Flavivirus",
      "#Flaviviridae",
      "#Arbovirose",
      "#AedesAegypti",
      "#Exantema",
      "#Conjuntivite",
      "#Microcefalia",
      "#SindromeCongenitaDoZika",
      "#GuillainBarre",
      "#Gestacao",
      "#TransmissaoVertical",
      "#TransmissaoSexual",
      "#RTPCR",
      "#IgM",
      "#ControleVetorial",
      "#Neuropatias",
      "#Placenta",
      "#NotificacaoCompulsoria"
    ]
  },
  "chikungunya": {
    "nome": "Chikungunya",
    "grupo": "Arboviroses",
    "agenteCurto": "CHIKV",
    "agente": "Vírus Chikungunya (CHIKV), vírus RNA de fita simples de polaridade positiva, envelopado, pertencente à família Togaviridae, gênero Alphavirus. É transmitido principalmente pelos mosquitos Aedes aegypti e Aedes albopictus.",
    "transmissao": "Picada de mosquitos Aedes aegypti e Aedes albopictus infectados. Raramente ocorre transmissão vertical durante o parto e por transfusão sanguínea.",
    "orgaos": "Pele, articulações, músculos, fígado, sistema nervoso central, olhos e tecido conjuntivo.",
    "diagnostico": "RT-PCR na fase aguda, sorologia IgM e IgG após o quinto dia de doença.",
    "laboratorio": "RT-PCR positivo, IgM positiva, leucopenia discreta e elevação de marcadores inflamatórios.",
    "complicacoes": "Artrite crônica, tenossinovite, síndrome de Guillain-Barré, encefalite, miocardite, uveíte e incapacidade funcional prolongada.",
  
    "sintomas": [
      { "nome": "chikungunya", "peso": 5 },
      { "nome": "artralgia intensa", "peso": 5 },
      { "nome": "poliartrite", "peso": 5 },
      { "nome": "aedes aegypti", "peso": 5 },
      { "nome": "febre alta", "peso": 5 },
      { "nome": "edema articular", "peso": 5 },
      { "nome": "rigidez matinal", "peso": 4 },
      { "nome": "exantema", "peso": 4 },
      { "nome": "alphavirus", "peso": 4 },
      { "nome": "dor incapacitante", "peso": 4 },
      { "nome": "tenossinovite", "peso": 3 },
      { "nome": "fase cronica", "peso": 3 },
      { "nome": "rt pcr", "peso": 3 },
      { "nome": "artrite cronica", "peso": 3 },
      { "nome": "aedes albopictus", "peso": 2 }
    ],
  
    "resumo": {
      "Identificação": "Arbovirose causada pelo vírus Chikungunya, caracterizada por febre alta de início súbito e poliartralgia intensa, frequentemente incapacitante. A principal característica clínica é a persistência da dor articular por meses ou anos em parte dos pacientes.",
  
      "Agente etiológico": "Vírus Chikungunya (CHIKV), família Togaviridae, gênero Alphavirus, vírus envelopado de RNA simples fita de polaridade positiva.",
  
      "Nomenclatura": [
        "CHIKV = Chikungunya virus.",
        "Família Togaviridae.",
        "Gênero Alphavirus."
      ],
  
      "Características microbiológicas": [
        "RNA simples fita de polaridade positiva.",
        "Vírus envelopado.",
        "Capsídeo icosaédrico.",
        "Família Togaviridae.",
        "Gênero Alphavirus.",
        "Replicação citoplasmática.",
        "Proteínas estruturais C, E1 e E2.",
        "Transmitido principalmente por Aedes aegypti e Aedes albopictus."
      ],
  
      "Fatores de virulência": [
        "Elevada replicação viral na fase aguda.",
        "Tropismo por fibroblastos, miócitos e células sinoviais.",
        "Persistência de antígenos virais nas articulações.",
        "Intensa resposta inflamatória articular.",
        "Capacidade de induzir inflamação crônica em indivíduos suscetíveis."
      ],
  
      "Formas de infecção": "A transmissão ocorre principalmente pela picada de mosquitos Aedes infectados. Após a inoculação, o vírus replica-se na pele, dissemina-se pela corrente sanguínea e alcança músculos, articulações e outros tecidos, desencadeando intensa resposta inflamatória.",
  
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial em regiões tropicais e subtropicais.",
        "Transmitido por Aedes aegypti e Aedes albopictus.",
        "Importante causa de epidemias urbanas.",
        "Maior risco de formas crônicas em idosos.",
        "Doença reumática prévia aumenta risco de artrite persistente.",
        "Mulheres apresentam maior frequência de sintomas crônicos.",
        "Coinfecção com dengue e Zika pode ocorrer em áreas endêmicas."
      ],
  
      "Patogênese": [
        "Picada do mosquito infectado.",
        "Replicação inicial em fibroblastos e células dendríticas da pele.",
        "Viremia.",
        "Disseminação para músculos e articulações.",
        "Infecção de fibroblastos, macrófagos e células sinoviais.",
        "Produção intensa de citocinas inflamatórias.",
        "Sinovite e inflamação periarticular.",
        "Persistência da resposta inflamatória explica a artralgia crônica em parte dos pacientes."
      ],
   "Órgãos e células afetados": "Fibroblastos da pele, células dendríticas, macrófagos, monócitos, miócitos, células sinoviais, tendões, ligamentos, músculos esqueléticos, fígado, olhos e, ocasionalmente, sistema nervoso central.",
  
      "Manifestações clínicas": "Após incubação de dois a sete dias, ocorre febre alta de início súbito acompanhada de poliartralgia intensa e simétrica, principalmente em mãos, punhos, tornozelos e pés. Também são frequentes artrite, edema articular, mialgia, cefaleia, exantema maculopapular, conjuntivite e fadiga. A principal característica é a persistência de artralgia ou artrite por meses ou anos em parte dos pacientes.",
  
      "Achados para suspeita diagnóstica": [
        "Febre alta de início súbito.",
        "Poliartralgia intensa e incapacitante.",
        "Artrite simétrica.",
        "Edema articular.",
        "Rigidez matinal.",
        "Exantema maculopapular.",
        "História de exposição ao Aedes.",
        "Persistência de dor articular após resolução da febre."
      ],
  
      "Diagnóstico": [
        "RT-PCR durante a fase de viremia (primeira semana).",
        "Sorologia IgM após o quinto dia de sintomas.",
        "Sorologia IgG para confirmação tardia.",
        "Isolamento viral em laboratórios especializados.",
        "Diagnóstico diferencial com dengue e Zika."
      ],
  
      "Achados histológicos": [
        "Sinovite crônica.",
        "Infiltrado linfomononuclear.",
        "Edema sinovial.",
        "Inflamação perivascular.",
        "Persistência de macrófagos ativados na sinóvia."
      ],
  
      "Lâminas clássicas": [
        "Sinóvia com infiltrado inflamatório.",
        "Edema da membrana sinovial.",
        "Inflamação crônica periarticular."
      ],
  
      "Alterações laboratoriais": [
        "RT-PCR positivo na fase aguda.",
        "IgM positiva após o quinto dia.",
        "Leucopenia discreta.",
        "Linfopenia.",
        "PCR e VHS elevados.",
        "Elevação discreta de transaminases.",
        "Plaquetas geralmente normais ou discretamente reduzidas."
      ],
  
      "Complicações": [
        "Artrite crônica.",
        "Tenossinovite.",
        "Dor articular persistente.",
        "Incapacidade funcional.",
        "Síndrome de Guillain-Barré.",
        "Encefalite.",
        "Meningite.",
        "Miocardite.",
        "Uveíte.",
        "Hepatite."
      ],
  
      "Imunologia": [
        "O RNA viral é reconhecido principalmente por TLR3, TLR7, RIG-I e MDA5.",
        "A produção de interferons tipo I limita inicialmente a replicação viral.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e IFN-α/β.",
        "A resposta Th1 predomina durante a fase aguda.",
        "Citocinas como IL-6, IL-17 e GM-CSF participam da inflamação articular persistente.",
        "A persistência de macrófagos ativados e antígenos virais nas articulações contribui para a artrite crônica.",
        "Anticorpos neutralizantes conferem proteção duradoura contra reinfecção."
      ],
      "Evasão imune": [
        "Proteínas não estruturais do CHIKV reduzem a produção e a sinalização dos interferons tipo I.",
        "A replicação ocorre predominantemente no citoplasma, protegendo parcialmente o RNA viral dos mecanismos de reconhecimento celular.",
        "O vírus infecta monócitos e macrófagos, favorecendo sua disseminação para diversos tecidos.",
        "A persistência de RNA viral e de antígenos nas articulações mantém a ativação inflamatória por meses ou anos.",
        "A elevada variabilidade genética dos vírus RNA favorece adaptação viral, embora exista apenas um sorotipo de importância clínica.",
        "A resposta inflamatória prolongada é responsável por grande parte da lesão articular, mesmo após redução da carga viral.",
        "A infecção de fibroblastos e células sinoviais dificulta a eliminação completa do vírus nos tecidos articulares."
      ],
  
      "Vigilância, prevenção e controle": [
        "Controle do Aedes aegypti e do Aedes albopictus por eliminação de criadouros.",
        "Uso de repelentes, telas e roupas compridas.",
        "Proteção especial para idosos e gestantes durante surtos.",
        "Notificação compulsória dos casos suspeitos.",
        "Monitoramento epidemiológico das áreas de transmissão.",
        "Orientação para evitar novas picadas durante a fase de viremia, reduzindo a transmissão ao vetor.",
        "Existem vacinas aprovadas em alguns países para grupos específicos, porém ainda não fazem parte da vacinação rotineira no Brasil."
      ],
  
      "Tratamento": [
        "Não existe antiviral específico aprovado.",
        "Tratamento de suporte com hidratação e repouso.",
        "Paracetamol ou dipirona para controle da febre e dor na fase inicial.",
        "Anti-inflamatórios não esteroidais podem ser utilizados após exclusão de dengue.",
        "Casos com artrite persistente podem necessitar fisioterapia, corticosteroides ou drogas modificadoras do curso da doença, como metotrexato, sob acompanhamento especializado.",
        "Reabilitação física é importante nos pacientes com limitação funcional prolongada."
      ],
  
      "Resistência medicamentosa": [
        "Não existe resistência medicamentosa clinicamente relevante, pois não há antivirais específicos aprovados para tratamento da chikungunya.",
        "A principal estratégia terapêutica permanece baseada em tratamento sintomático e controle da inflamação articular."
      ]
    },
  
    "diferenciais": [
      ["Dengue", "Febre alta e mialgia predominam, com trombocitopenia e risco de choque; a artralgia costuma ser menos intensa."],
      ["Zikavírus", "Exantema pruriginoso e conjuntivite predominam; artralgia geralmente é mais leve e menos persistente."],
      ["Febre Oropouche", "Cursa com febre aguda e cefaleia intensa, mas raramente provoca artrite crônica."],
      ["Artrite reumatoide", "Apresenta poliartrite crônica autoimune sem antecedente de infecção viral aguda."],
      ["Parvovírus B19", "Pode causar poliartralgia semelhante, porém geralmente associada a exantema e sorologia específica."],
      ["Leptospirose", "Produz febre e mialgia intensa, principalmente em panturrilhas, associadas à exposição à água contaminada."]
    ],
  
    "tags": [
      "#Chikungunya",
      "#CHIKV",
      "#Alphavirus",
      "#Togaviridae",
      "#Arbovirose",
      "#AedesAegypti",
      "#AedesAlbopictus",
      "#Poliartralgia",
      "#ArtriteCronica",
      "#Tenossinovite",
      "#Exantema",
      "#FebreAlta",
      "#Sinovite",
      "#GuillainBarre",
      "#RTPCR",
      "#IgM",
      "#ControleVetorial",
      "#InflamacaoArticular",
      "#Reabilitacao",
      "#NotificacaoCompulsoria"
    ]
  },
  "oropouche": {
    "nome": "Febre do Oropouche",
    "grupo": "Arboviroses",
    "agenteCurto": "OROV",
    "agente": "Vírus Oropouche (OROV), vírus RNA de fita simples de polaridade negativa, envelopado, pertencente à família Peribunyaviridae, gênero Orthobunyavirus. Possui genoma segmentado em três segmentos (L, M e S). É uma importante arbovirose emergente na América Latina.",
  
    "transmissao": "Principalmente pela picada do maruim (Culicoides paraensis). Em alguns ciclos silvestres também podem participar mosquitos dos gêneros Culex e Aedes. Não há evidências consistentes de transmissão pessoa a pessoa.",
  
    "orgaos": "Pele, linfonodos, sangue, fígado, músculos, articulações e sistema nervoso central.",
  
    "diagnostico": "RT-PCR durante a fase aguda, isolamento viral e sorologia IgM/IgG em laboratórios de referência.",
  
    "laboratorio": "RT-PCR positiva, IgM positiva, leucopenia discreta e aumento moderado de marcadores inflamatórios.",
  
    "complicacoes": "Meningite asséptica, encefalite, meningoencefalite, recorrência dos sintomas, desidratação e raramente óbito.",
  
    "sintomas": [
      { "nome": "oropouche", "peso": 5 },
      { "nome": "febre do oropouche", "peso": 5 },
      { "nome": "maruim", "peso": 5 },
      { "nome": "culicoides paraensis", "peso": 5 },
      { "nome": "cefaleia intensa", "peso": 5 },
      { "nome": "febre alta", "peso": 5 },
      { "nome": "recidiva dos sintomas", "peso": 5 },
      { "nome": "mialgia", "peso": 4 },
      { "nome": "artralgia", "peso": 4 },
      { "nome": "fotofobia", "peso": 4 },
      { "nome": "orthobunyavirus", "peso": 4 },
      { "nome": "meningite", "peso": 3 },
      { "nome": "encefalite", "peso": 3 },
      { "nome": "rt pcr", "peso": 3 },
      { "nome": "peribunyaviridae", "peso": 2 }
    ],
  
    "resumo": {
      "Identificação": "A febre do Oropouche é uma arbovirose causada pelo vírus Oropouche, caracterizada por febre alta de início súbito, cefaleia intensa, mialgia e artralgia. A doença geralmente é autolimitada, porém pode apresentar recorrência dos sintomas e, raramente, acometimento neurológico.",
  
      "Agente etiológico": "Vírus Oropouche (OROV), família Peribunyaviridae, gênero Orthobunyavirus, vírus envelopado de RNA simples fita de polaridade negativa e genoma segmentado.",
  
      "Nomenclatura": [
        "OROV = Oropouche virus.",
        "Família Peribunyaviridae.",
        "Gênero Orthobunyavirus."
      ],
  
      "Características microbiológicas": [
        "RNA simples fita de polaridade negativa.",
        "Vírus envelopado.",
        "Genoma segmentado em três segmentos (L, M e S).",
        "Família Peribunyaviridae.",
        "Gênero Orthobunyavirus.",
        "Replicação citoplasmática.",
        "Necessita da RNA polimerase viral para iniciar a transcrição.",
        "Principal vetor urbano: Culicoides paraensis (maruim)."
      ],
  
      "Fatores de virulência": [
        "Elevada capacidade de replicação durante a fase aguda.",
        "Disseminação hematogênica rápida.",
        "Capacidade de atingir o sistema nervoso central em alguns pacientes.",
        "Resposta inflamatória intensa mediada por citocinas.",
        "Possibilidade de recorrência clínica após aparente recuperação."
      ],
  
      "Formas de infecção": "A transmissão ocorre principalmente pela picada do maruim (Culicoides paraensis). Após a inoculação, o vírus replica-se localmente, dissemina-se pela corrente sanguínea e alcança diversos órgãos, podendo atingir o sistema nervoso central em casos complicados.",
  
      "Epidemiologia e fatores de risco": [
        "Endêmica da região Amazônica.",
        "Casos crescentes em outras regiões do Brasil.",
        "Maior incidência em áreas de floresta e periurbanas.",
        "Surtos relacionados ao período chuvoso.",
        "Exposição ocupacional em áreas rurais aumenta o risco.",
        "Populações sem imunidade prévia são mais suscetíveis."
      ],
  
      "Patogênese": [
        "Picada do vetor infectado.",
        "Replicação inicial em células da pele.",
        "Viremia.",
        "Disseminação para músculos, articulações e linfonodos.",
        "Produção intensa de citocinas inflamatórias.",
        "Em alguns casos ocorre invasão do sistema nervoso central.",
        "Recorrência clínica pode ocorrer após resolução inicial dos sintomas."
      ],
   "Órgãos e células afetados": "Fibroblastos, células dendríticas, monócitos, macrófagos, hepatócitos, células endoteliais, músculos esqueléticos e, ocasionalmente, neurônios e células da glia do sistema nervoso central.",
  
      "Manifestações clínicas": "Após incubação de quatro a oito dias, ocorre febre alta de início súbito acompanhada de cefaleia intensa, dor retro-orbitária, mialgia, artralgia, calafrios, náuseas, vômitos, tontura, fotofobia e prostração. Exantema pode ocorrer em parte dos pacientes. Aproximadamente 30–60% apresentam recorrência dos sintomas após uma a duas semanas, característica marcante da doença.",
  
      "Achados para suspeita diagnóstica": [
        "Febre alta.",
        "Cefaleia intensa.",
        "Mialgia.",
        "Artralgia.",
        "Fotofobia.",
        "Dor retro-orbitária.",
        "Recidiva dos sintomas.",
        "Exposição em área amazônica.",
        "Picadas de maruim.",
        "RT-PCR positiva."
      ],
  
      "Diagnóstico": [
        "RT-PCR durante a fase aguda.",
        "Sorologia IgM após os primeiros dias de doença.",
        "Sorologia IgG para confirmação tardia.",
        "Isolamento viral em centros especializados.",
        "Diagnóstico diferencial com dengue, chikungunya e Zika."
      ],
  
      "Achados histológicos": [
        "Infiltrado inflamatório perivascular.",
        "Edema intersticial.",
        "Inflamação mononuclear.",
        "Meningite linfocitária nos casos neurológicos."
      ],
  
      "Lâminas clássicas": [
        "Inflamação perivascular.",
        "Meningite linfocitária.",
        "Infiltrado mononuclear em tecidos."
      ],
  
      "Alterações laboratoriais": [
        "RT-PCR positivo na fase aguda.",
        "IgM positiva.",
        "Leucopenia discreta.",
        "Linfopenia.",
        "PCR discretamente elevada.",
        "Plaquetas geralmente normais ou discretamente reduzidas.",
        "Líquor com pleocitose linfocitária nos casos de meningite."
      ],
  
      "Complicações": [
        "Recorrência clínica.",
        "Meningite asséptica.",
        "Encefalite.",
        "Meningoencefalite.",
        "Convulsões.",
        "Alterações cognitivas transitórias.",
        "Hospitalização.",
        "Óbito (raro)."
      ],
  
      "Imunologia": [
        "O RNA viral é reconhecido principalmente por TLR3, TLR7, RIG-I e MDA5.",
        "A produção de interferons tipo I reduz inicialmente a replicação viral.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e IFN-α/β.",
        "A resposta de linfócitos T CD8+ participa da eliminação das células infectadas.",
        "Anticorpos neutralizantes conferem proteção após a infecção.",
        "A resposta inflamatória exuberante contribui para os sintomas sistêmicos e para o acometimento neurológico nos casos graves."
      ],
   "Evasão imune": [
        "Proteínas não estruturais do OROV reduzem a produção e a sinalização dos interferons tipo I.",
        "A replicação citoplasmática limita parcialmente o reconhecimento do RNA viral pelos mecanismos celulares.",
        "O vírus dissemina-se rapidamente durante a fase de viremia antes da resposta adaptativa completa.",
        "A capacidade de atingir o sistema nervoso central favorece persistência da infecção em alguns pacientes.",
        "A recorrência clínica provavelmente relaciona-se à persistência da resposta inflamatória e não à reinfecção.",
        "A variabilidade genética decorrente do genoma segmentado favorece rearranjos (reassortment) entre cepas virais."
      ],
  
      "Vigilância, prevenção e controle": [
        "Controle de vetores, principalmente do maruim (Culicoides paraensis).",
        "Uso de repelentes, roupas compridas e telas de proteção.",
        "Redução de criadouros dos vetores em áreas endêmicas.",
        "Proteção individual durante atividades em áreas de mata e regiões amazônicas.",
        "Notificação dos casos suspeitos para vigilância epidemiológica.",
        "Monitoramento de surtos em áreas de circulação viral.",
        "Não existe vacina disponível para uso humano."
      ],
  
      "Tratamento": [
        "Não existe antiviral específico.",
        "Tratamento de suporte.",
        "Hidratação adequada.",
        "Paracetamol ou dipirona para febre e dor.",
        "Repouso durante a fase aguda.",
        "Nos casos neurológicos, tratamento de suporte hospitalar conforme a complicação."
      ],
  
      "Resistência medicamentosa": [
        "Não existe resistência medicamentosa clinicamente relevante, pois não há antivirais específicos aprovados para o tratamento da febre do Oropouche."
      ]
    },
  
    "diferenciais": [
      ["Dengue", "Apresenta maior risco de trombocitopenia, sangramentos e choque, além de menor frequência de recorrência clínica."],
      ["Chikungunya", "Caracteriza-se por artralgia intensa e persistente, frequentemente incapacitante."],
      ["Zikavírus", "Predomina exantema pruriginoso, conjuntivite e febre baixa."],
      ["Malária", "Produz febre periódica associada à infecção por Plasmodium identificada na gota espessa."],
      ["Leptospirose", "Apresenta mialgia intensa em panturrilhas, icterícia e insuficiência renal nas formas graves."],
      ["Influenza", "Predomina acometimento respiratório com tosse, odinofagia e sintomas de vias aéreas superiores."]
    ],
  
    "tags": [
      "#Oropouche",
      "#OROV",
      "#Orthobunyavirus",
      "#Peribunyaviridae",
      "#Arbovirose",
      "#Maruim",
      "#CulicoidesParaensis",
      "#FebreDoOropouche",
      "#Recidiva",
      "#Cefaleia",
      "#Mialgia",
      "#Artralgia",
      "#Meningite",
      "#Encefalite",
      "#RTPCR",
      "#RNAnegativo",
      "#GenomaSegmentado",
      "#ControleVetorial",
      "#NotificacaoCompulsoria",
      "#Amazonia"
    ]
  },
  "dengue": {
    "nome": "Dengue",
    "grupo": "Arboviroses",
    "agenteCurto": "DENV",
    "agente": "Vírus da dengue (DENV), vírus RNA de fita simples de polaridade positiva, envelopado, pertencente à família Flaviviridae, gênero Flavivirus. Existem quatro sorotipos (DENV-1, DENV-2, DENV-3 e DENV-4), todos capazes de causar doença grave.",
  
    "transmissao": "Picada da fêmea infectada do mosquito Aedes aegypti, principal vetor urbano, e secundariamente Aedes albopictus. Raramente ocorre transmissão vertical, transfusional ou por transplante.",
  
    "orgaos": "Sistema mononuclear fagocítico, endotélio vascular, fígado, medula óssea, baço, pele e, nas formas graves, praticamente todos os órgãos.",
  
    "diagnostico": "RT-PCR ou antígeno NS1 na fase aguda e sorologia IgM/IgG após os primeiros dias de doença.",
  
    "laboratorio": "Leucopenia, trombocitopenia, hemoconcentração, elevação das transaminases, NS1 positivo, RT-PCR positivo e sorologia positiva.",
  
    "complicacoes": "Choque por extravasamento plasmático, hemorragias graves, insuficiência hepática, miocardite, encefalite, falência múltipla de órgãos e óbito.",
  
    "sintomas": [
      { "nome": "dengue", "peso": 5 },
      { "nome": "febre alta", "peso": 5 },
      { "nome": "dor retro orbital", "peso": 5 },
      { "nome": "mialgia intensa", "peso": 5 },
      { "nome": "quebra ossos", "peso": 5 },
      { "nome": "aedes aegypti", "peso": 5 },
      { "nome": "extravasamento plasmatico", "peso": 5 },
      { "nome": "choque", "peso": 5 },
      { "nome": "plaquetopenia", "peso": 5 },
      { "nome": "ns1", "peso": 4 },
      { "nome": "hemoconcentracao", "peso": 4 },
      { "nome": "sangramentos", "peso": 4 },
      { "nome": "sinais de alarme", "peso": 4 },
      { "nome": "flavivirus", "peso": 3 },
      { "nome": "sorotipo", "peso": 3 }
    ],
  
    "resumo": {
      "Identificação": "A dengue é a arbovirose mais importante das regiões tropicais, causada por quatro sorotipos do vírus da dengue. Caracteriza-se por febre alta, cefaleia, dor retro-orbitária, mialgia intensa e, nas formas graves, extravasamento plasmático, choque e hemorragias.",
  
      "Agente etiológico": "Vírus da dengue (DENV-1, DENV-2, DENV-3 e DENV-4), pertencente à família Flaviviridae e gênero Flavivirus.",
  
      "Nomenclatura": [
        "DENV = Dengue virus.",
        "DENV-1.",
        "DENV-2.",
        "DENV-3.",
        "DENV-4.",
        "Flavivirus."
      ],
  
      "Características microbiológicas": [
        "RNA simples fita de polaridade positiva.",
        "Vírus envelopado.",
        "Capsídeo icosaédrico.",
        "Família Flaviviridae.",
        "Gênero Flavivirus.",
        "Replicação citoplasmática.",
        "Proteínas estruturais C, prM/M e E.",
        "Quatro sorotipos antigenicamente distintos."
      ],
  
      "Fatores de virulência": [
        "Glicoproteína E medeia ligação e entrada celular.",
        "Proteína NS1 participa da lesão endotelial e ativação do complemento.",
        "Capacidade de infectar monócitos, macrófagos e células dendríticas.",
        "Fenômeno de amplificação dependente de anticorpos (ADE).",
        "Intensa produção de citocinas inflamatórias.",
        "Aumento da permeabilidade vascular."
      ],
  
      "Formas de infecção": "A transmissão ocorre principalmente pela picada da fêmea do Aedes aegypti infectada. Após inoculação, o vírus replica-se em células dendríticas e monócitos, dissemina-se pela corrente sanguínea e infecta múltiplos tecidos.",
  
      "Epidemiologia e fatores de risco": [
        "Distribuição mundial em regiões tropicais e subtropicais.",
        "Brasil apresenta elevada incidência e epidemias recorrentes.",
        "Circulação simultânea dos quatro sorotipos.",
        "Infecção prévia por sorotipo diferente aumenta risco de dengue grave.",
        "Idosos, gestantes e portadores de doenças crônicas apresentam maior risco de complicações.",
        "Áreas urbanas com intensa infestação por Aedes aegypti apresentam maior transmissão."
      ],
  
      "Patogênese": [
        "Picada do mosquito infectado.",
        "Replicação inicial em células dendríticas da pele.",
        "Disseminação hematogênica.",
        "Infecção de monócitos, macrófagos e células endoteliais.",
        "Produção intensa de citocinas inflamatórias.",
        "Aumento da permeabilidade capilar.",
        "Extravasamento plasmático.",
        "Hemoconcentração.",
        "Choque e disfunção orgânica nas formas graves.",
        "Infecção secundária por sorotipo diferente pode desencadear ADE, aumentando a gravidade."
      ],
      "Órgãos e células afetados": "Células dendríticas, monócitos, macrófagos, hepatócitos, células endoteliais, megacariócitos, medula óssea, baço e sistema mononuclear fagocítico. Nas formas graves podem ocorrer acometimento cardíaco, renal e neurológico.",
  
      "Manifestações clínicas": "Após incubação de quatro a dez dias, inicia-se febre alta de início súbito, cefaleia intensa, dor retro-orbitária, mialgia intensa ('febre quebra-ossos'), artralgia, náuseas, vômitos, exantema e fadiga. A fase crítica ocorre geralmente entre o terceiro e o sétimo dia, coincidindo com a defervescência, quando podem surgir extravasamento plasmático, choque e hemorragias.",
  
      "Achados para suspeita diagnóstica": [
        "Febre alta.",
        "Dor retro-orbitária.",
        "Mialgia intensa.",
        "Exantema.",
        "Leucopenia.",
        "Plaquetopenia.",
        "Hemoconcentração.",
        "Sinais de alarme.",
        "NS1 positivo.",
        "Exposição ao Aedes aegypti."
      ],
  
      "Diagnóstico": [
        "Antígeno NS1 até aproximadamente o quinto dia de doença.",
        "RT-PCR durante a fase de viremia.",
        "Sorologia IgM após o quinto dia.",
        "Sorologia IgG para avaliação de infecção prévia.",
        "Classificação clínica conforme critérios da OMS e Ministério da Saúde."
      ],
  
      "Achados histológicos": [
        "Edema perivascular.",
        "Necrose hepatocelular focal.",
        "Hemorragias.",
        "Congestão vascular.",
        "Infiltrado mononuclear discreto."
      ],
  
      "Lâminas clássicas": [
        "Fígado com necrose focal.",
        "Congestão vascular.",
        "Hemorragias perivasculares."
      ],
  
      "Alterações laboratoriais": [
        "Leucopenia.",
        "Linfopenia inicial.",
        "Plaquetopenia.",
        "Hemoconcentração (hematócrito elevado).",
        "Elevação de AST e ALT.",
        "Hipoalbuminemia nas formas graves.",
        "NS1 positivo.",
        "RT-PCR positivo.",
        "IgM e IgG positivas conforme a fase clínica."
      ],
  
      "Complicações": [
        "Choque por extravasamento plasmático.",
        "Hemorragias graves.",
        "Coagulação intravascular disseminada.",
        "Insuficiência hepática.",
        "Miocardite.",
        "Encefalite.",
        "Insuficiência renal aguda.",
        "Falência múltipla de órgãos.",
        "Óbito."
      ],
  
      "Imunologia": [
        "O RNA viral é reconhecido principalmente por TLR3, TLR7, RIG-I e MDA5.",
        "Macrófagos e células dendríticas produzem interferons tipo I, IL-1β, IL-6 e TNF-α.",
        "Linfócitos T CD8+ eliminam células infectadas.",
        "Anticorpos neutralizantes protegem contra o mesmo sorotipo.",
        "Na infecção secundária por sorotipo diferente pode ocorrer amplificação dependente de anticorpos (ADE), aumentando a entrada viral em monócitos e macrófagos.",
        "A intensa liberação de citocinas aumenta a permeabilidade vascular e favorece o extravasamento plasmático.",
        "A proteína NS1 também contribui diretamente para lesão endotelial e ativação do complemento."
      ],
   "Evasão imune": [
        "A proteína NS1 interfere na ativação do sistema complemento e contribui para lesão endotelial.",
        "Proteínas não estruturais do DENV inibem a produção e a sinalização dos interferons tipo I.",
        "A replicação em monócitos, macrófagos e células dendríticas favorece disseminação viral.",
        "O fenômeno de amplificação dependente de anticorpos (ADE) aumenta a entrada viral em células com receptores Fc durante infecções secundárias por sorotipos diferentes.",
        "A elevada variabilidade entre os quatro sorotipos permite reinfecções ao longo da vida.",
        "A intensa produção de citocinas contribui para a lesão tecidual e o extravasamento plasmático.",
        "A replicação citoplasmática reduz parcialmente o reconhecimento do RNA viral pelos mecanismos antivirais celulares."
      ],
  
      "Vigilância, prevenção e controle": [
        "Eliminação de criadouros do Aedes aegypti constitui a principal medida preventiva.",
        "Uso de repelentes, telas, roupas compridas e mosquiteiros reduz o risco de infecção.",
        "Notificação compulsória dos casos suspeitos e confirmados.",
        "Monitoramento entomológico e vigilância epidemiológica contínuos.",
        "Identificação precoce dos sinais de alarme reduz mortalidade.",
        "Vacinas contra dengue encontram-se disponíveis para grupos específicos conforme recomendações nacionais e características do paciente.",
        "Educação da população para eliminação de recipientes com água parada."
      ],
  
      "Tratamento": [
        "Não existe antiviral específico.",
        "Tratamento baseado em hidratação precoce e adequada.",
        "Paracetamol ou dipirona para febre e dor.",
        "Evitar ácido acetilsalicílico e anti-inflamatórios não esteroidais devido ao risco de sangramento.",
        "Monitorização seriada do hematócrito, plaquetas e sinais de alarme.",
        "Reposição volêmica intravenosa imediata nos casos com extravasamento plasmático ou choque.",
        "Hemoderivados são indicados apenas em situações específicas de sangramento importante."
      ],
  
      "Resistência medicamentosa": [
        "Não existe resistência medicamentosa clinicamente relevante, pois não há antivirais específicos aprovados para o tratamento da dengue."
      ]
    },
  
    "diferenciais": [
      ["Chikungunya", "Apresenta artralgia muito mais intensa e frequentemente persistente por meses ou anos."],
      ["Zikavírus", "Predomina exantema pruriginoso, conjuntivite não purulenta e febre baixa."],
      ["Febre do Oropouche", "Caracteriza-se por recorrência dos sintomas e menor frequência de extravasamento plasmático."],
      ["Febre amarela", "Evolui com icterícia, insuficiência hepática e manifestações hemorrágicas mais relacionadas à lesão hepática."],
      ["Leptospirose", "Pode cursar com febre e mialgia intensa, porém apresenta história de exposição à água contaminada, icterícia e insuficiência renal."],
      ["Influenza", "Predomina acometimento respiratório com tosse, coriza e odinofagia."]
    ],
  
    "tags": [
      "#Dengue",
      "#DENV",
      "#Flavivirus",
      "#Flaviviridae",
      "#AedesAegypti",
      "#AedesAlbopictus",
      "#Arbovirose",
      "#NS1",
      "#ADE",
      "#ExtravasamentoPlasmatico",
      "#Hemoconcentracao",
      "#Plaquetopenia",
      "#Choque",
      "#SinaisDeAlarme",
      "#RTPCR",
      "#IgM",
      "#IgG",
      "#ControleVetorial",
      "#NotificacaoCompulsoria",
      "#DengueGrave"
    ]
  },
  "febre_amarela": {
    "nome": "Febre Amarela",
    "grupo": "Arboviroses",
    "agenteCurto": "YFV",
    "agente": "Vírus da febre amarela (YFV), vírus RNA de fita simples de polaridade positiva, envelopado, pertencente à família Flaviviridae, gênero Flavivirus. Possui um único sorotipo e é mantido em ciclos silvestre e urbano.",
    "transmissao": "Picada de mosquitos infectados. No ciclo silvestre os principais vetores são Haemagogus e Sabethes; no ciclo urbano, Aedes aegypti. Também pode ocorrer transmissão rara por transplante ou transfusão.",
    "orgaos": "Fígado, linfonodos, baço, medula óssea, rins, coração, endotélio vascular e sistema mononuclear fagocítico.",
    "diagnostico": "RT-PCR durante a fase aguda, sorologia IgM e PRNT para confirmação em casos selecionados.",
    "laboratorio": "RT-PCR positivo, IgM positiva, elevação importante de AST e ALT, hiperbilirrubinemia, leucopenia, trombocitopenia e coagulopatia.",
    "complicacoes": "Insuficiência hepática aguda, insuficiência renal aguda, choque, hemorragias, coagulação intravascular disseminada, encefalopatia hepática e óbito.",
  
    "sintomas": [
      { "nome": "febre amarela", "peso": 5 },
      { "nome": "ictericia", "peso": 5 },
      { "nome": "sinal de faget", "peso": 5 },
      { "nome": "hemorragia", "peso": 5 },
      { "nome": "haemagogus", "peso": 5 },
      { "nome": "sabethes", "peso": 5 },
      { "nome": "aedes aegypti", "peso": 4 },
      { "nome": "insuficiencia hepatica", "peso": 5 },
      { "nome": "albuminuria", "peso": 4 },
      { "nome": "proteinuria", "peso": 4 },
      { "nome": "flavivirus", "peso": 3 },
      { "nome": "rt pcr", "peso": 3 },
      { "nome": "vacina 17d", "peso": 4 },
      { "nome": "corpos de councilman", "peso": 4 },
      { "nome": "fase toxica", "peso": 5 }
    ],
  
    "resumo": {
      "Identificação": "Arbovirose causada pelo vírus da febre amarela, caracterizada por febre aguda, podendo evoluir para uma fase tóxica com icterícia, hemorragias, insuficiência hepática e renal. É uma doença imunoprevenível de elevada letalidade nas formas graves.",
  
      "Agente etiológico": "Vírus da febre amarela (YFV), família Flaviviridae, gênero Flavivirus, vírus envelopado de RNA simples fita de polaridade positiva.",
  
      "Nomenclatura": [
        "YFV = Yellow Fever Virus.",
        "Família Flaviviridae.",
        "Gênero Flavivirus.",
        "Único sorotipo conhecido."
      ],
  
      "Características microbiológicas": [
        "RNA simples fita de polaridade positiva.",
        "Vírus envelopado.",
        "Capsídeo icosaédrico.",
        "Família Flaviviridae.",
        "Gênero Flavivirus.",
        "Replicação citoplasmática.",
        "Proteínas estruturais C, prM/M e E.",
        "Único sorotipo com imunidade duradoura após infecção ou vacinação."
      ],
  
      "Fatores de virulência": [
        "Glicoproteína E medeia adesão e entrada celular.",
        "Elevado tropismo por hepatócitos.",
        "Infecção de células de Kupffer e macrófagos.",
        "Resposta inflamatória intensa.",
        "Necrose hepatocelular extensa.",
        "Lesão endotelial e distúrbios da coagulação."
      ],
  
      "Formas de infecção": "A transmissão ocorre pela picada de mosquitos infectados. No ciclo silvestre participam principalmente Haemagogus e Sabethes; no ciclo urbano, Aedes aegypti. Após inoculação, o vírus replica-se em células dendríticas e linfonodos, dissemina-se pela corrente sanguínea e alcança principalmente o fígado.",
  
      "Epidemiologia e fatores de risco": [
        "Endêmica da América do Sul e África.",
        "No Brasil predomina o ciclo silvestre.",
        "Maior risco em indivíduos não vacinados.",
        "Exposição ocupacional ou recreativa em áreas de mata.",
        "Surtos relacionados à expansão das áreas de circulação viral.",
        "Primatas não humanos atuam como importantes hospedeiros amplificadores e sentinelas epidemiológicas."
      ],
  
      "Patogênese": [
        "Picada do mosquito infectado.",
        "Replicação inicial em células dendríticas.",
        "Disseminação para linfonodos.",
        "Viremia.",
        "Infecção de hepatócitos e células de Kupffer.",
        "Necrose hepatocelular predominantemente médio-zonal.",
        "Disfunção hepática com redução da síntese de fatores de coagulação.",
        "Icterícia, hemorragias e insuficiência hepatorrenal nas formas graves."
      ],
   "Órgãos e células afetados": "Células dendríticas, monócitos, macrófagos, células de Kupffer, hepatócitos, endotélio vascular, rins, medula óssea, baço e, nas formas graves, coração e sistema nervoso central.",
  
      "Manifestações clínicas": "Após incubação de três a seis dias, inicia-se febre alta, cefaleia intensa, mialgia, calafrios, náuseas e vômitos. Após breve melhora clínica, parte dos pacientes evolui para a fase tóxica, caracterizada por icterícia, hemorragias, insuficiência hepática, insuficiência renal, oligúria, hematêmese ('vômito negro'), alteração do nível de consciência e choque. O sinal de Faget (bradicardia relativa associada à febre) pode estar presente.",
  
      "Achados para suspeita diagnóstica": [
        "Febre alta.",
        "Icterícia.",
        "Hemorragias.",
        "Sinal de Faget.",
        "Vômito negro.",
        "Insuficiência hepática.",
        "Exposição recente à área de mata.",
        "Ausência de vacinação.",
        "RT-PCR positivo.",
        "Primatas mortos na região."
      ],
  
      "Diagnóstico": [
        "RT-PCR durante a fase de viremia.",
        "Sorologia IgM após os primeiros dias de doença.",
        "PRNT quando necessário para confirmação.",
        "Imuno-histoquímica em tecidos nos casos fatais.",
        "Diagnóstico diferencial com leptospirose, dengue grave e hepatites virais."
      ],
  
      "Achados histológicos": [
        "Necrose médio-zonal dos hepatócitos.",
        "Corpos apoptóticos de Councilman.",
        "Esteatose microvesicular.",
        "Congestão hepática.",
        "Necrose tubular aguda renal."
      ],
  
      "Lâminas clássicas": [
        "Necrose médio-zonal hepática.",
        "Corpos de Councilman.",
        "Hepatócitos apoptóticos.",
        "Necrose tubular renal."
      ],
  
      "Alterações laboratoriais": [
        "RT-PCR positivo na fase aguda.",
        "IgM positiva.",
        "Leucopenia.",
        "Plaquetopenia.",
        "Elevação acentuada de AST e ALT, geralmente com AST superior à ALT.",
        "Hiperbilirrubinemia.",
        "Alargamento de TP e TTPa.",
        "Elevação da creatinina.",
        "Proteinúria e albuminúria."
      ],
  
      "Complicações": [
        "Insuficiência hepática aguda.",
        "Insuficiência renal aguda.",
        "Hemorragia digestiva.",
        "Choque.",
        "Coagulação intravascular disseminada.",
        "Encefalopatia hepática.",
        "Miocardite.",
        "Falência múltipla de órgãos.",
        "Óbito."
      ],
  
      "Imunologia": [
        "O RNA viral é reconhecido por TLR3, TLR7, RIG-I e MDA5.",
        "Macrófagos e células dendríticas produzem interferons tipo I, IL-1β, IL-6 e TNF-α.",
        "A resposta de linfócitos T CD8+ elimina hepatócitos infectados.",
        "Anticorpos neutralizantes conferem imunidade duradoura após infecção ou vacinação.",
        "A intensa resposta inflamatória contribui para lesão hepatocelular e disfunção endotelial.",
        "A vacina 17D induz resposta humoral e celular altamente protetora."
      ],
   "Evasão imune": [
        "Proteínas não estruturais do YFV inibem a produção e a sinalização dos interferons tipo I.",
        "A replicação citoplasmática reduz parcialmente o reconhecimento do RNA viral pelos mecanismos antivirais celulares.",
        "A infecção de monócitos, macrófagos e células de Kupffer favorece a disseminação sistêmica.",
        "A elevada replicação hepática precede o desenvolvimento da resposta adaptativa completa.",
        "A resposta inflamatória intensa contribui para parte importante da lesão tecidual observada nas formas graves.",
        "Apesar da variabilidade típica dos vírus RNA, existe apenas um sorotipo, permitindo imunidade duradoura após infecção ou vacinação."
      ],
  
      "Vigilância, prevenção e controle": [
        "A vacinação com a cepa atenuada 17D constitui a principal medida preventiva.",
        "Controle vetorial é importante principalmente para evitar a reurbanização da doença.",
        "Uso de repelentes, roupas compridas e telas em áreas de risco.",
        "Vacinação de viajantes para áreas com recomendação.",
        "Notificação compulsória imediata.",
        "Monitoramento de epizootias em primatas não humanos como sistema de vigilância precoce.",
        "Eliminação de criadouros do Aedes aegypti reduz o risco de reintrodução do ciclo urbano."
      ],
  
      "Tratamento": [
        "Não existe antiviral específico.",
        "Tratamento intensivo de suporte.",
        "Reposição volêmica e correção dos distúrbios hidroeletrolíticos.",
        "Tratamento da insuficiência hepática e renal.",
        "Hemodiálise quando indicada.",
        "Suporte ventilatório e hemodinâmico nos casos graves.",
        "Correção das coagulopatias conforme indicação clínica.",
        "Transplante hepático pode ser considerado em casos extremamente selecionados."
      ],
  
      "Resistência medicamentosa": [
        "Não existe resistência medicamentosa clinicamente relevante, pois não há antivirais específicos aprovados para tratamento da febre amarela."
      ]
    },
  
    "diferenciais": [
      ["Dengue", "Apresenta extravasamento plasmático e trombocitopenia mais acentuados, sem necrose hepática médio-zonal característica."],
      ["Leptospirose", "Também cursa com icterícia e insuficiência renal, porém está associada à exposição à água contaminada e apresenta mialgia intensa em panturrilhas."],
      ["Hepatite A", "Produz icterícia e elevação importante das transaminases, porém sem quadro hemorrágico típico ou transmissão por vetor."],
      ["Malária", "Caracteriza-se por febre periódica, anemia hemolítica e diagnóstico pela gota espessa."],
      ["Febre hemorrágica por hantavírus", "Pode evoluir com choque e insuficiência orgânica, mas está relacionada à exposição a roedores."],
      ["Dengue grave", "Compartilha manifestações hemorrágicas, porém a icterícia intensa e os corpos de Councilman favorecem febre amarela."]
    ],
  
    "tags": [
      "#FebreAmarela",
      "#YFV",
      "#YellowFeverVirus",
      "#Flavivirus",
      "#Flaviviridae",
      "#Arbovirose",
      "#Haemagogus",
      "#Sabethes",
      "#AedesAegypti",
      "#Vacina17D",
      "#CorposDeCouncilman",
      "#NecroseMedioZonal",
      "#Ictericia",
      "#SinalDeFaget",
      "#VomitoNegro",
      "#InsuficienciaHepatica",
      "#RTPCR",
      "#ControleVetorial",
      "#NotificacaoCompulsoria",
      "#PrimatasSentinelas"
    ]
  },
};
