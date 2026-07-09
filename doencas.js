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
        "Capaz de colonizar indivíduos saudáveis e causar doenças que variam desde infecções cutâneas superficiais até infecções invasivas, como bacteremia, endocardite, osteomielite, pneumonia e sepse.",
        "Pode produzir doença tanto pela invasão direta dos tecidos quanto pela ação de toxinas, responsáveis por quadros como intoxicação alimentar, síndrome da pele escaldada e síndrome do choque tóxico.",
        {
          "tipo": "imagem",
          "src": "assets/Staphylococcus_vs_Streptococcus.png",
        },
      ],
      "Agente etiológico": [
        "Staphylococcus aureus pertence à família Staphylococcaceae.",
        "É um coco Gram-positivo que cresce facilmente em meios de cultura comuns, inclusive em ambientes com elevada concentração de sal.",
        "Produz colônias geralmente douradas devido ao pigmento estafiloxantina, que também protege a bactéria contra espécies reativas de oxigênio."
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
        "Fermenta manitol, característica utilizada no ágar manitol salgado.",
        "Integra a microbiota normal principalmente das narinas anteriores, pele, períneo e axilas.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png",
        },
      ],
      "Estruturas importantes": [
        "Parede celular espessa composta por peptidoglicano e ácidos teicoicos, responsáveis pela rigidez estrutural e pela ativação inicial da resposta inflamatória.",
        "Membrana citoplasmática contendo proteínas ligadoras de penicilina (PBPs), essenciais para a síntese da parede celular e alvo dos antibióticos β-lactâmicos.",
        "Cápsula polissacarídica presente em muitas cepas, contribuindo para proteção contra a fagocitose.",
        "Proteína A ancorada à parede celular, importante fator de superfície que se liga à região Fc da IgG.",
        "MSCRAMMs (Microbial Surface Components Recognizing Adhesive Matrix Molecules), conjunto de proteínas de adesão capazes de reconhecer fibronectina, fibrinogênio, colágeno, elastina e laminina.",
        "Coagulase, enzima que converte fibrinogênio em fibrina ao redor da bactéria.",
        "Biofilme constituído por matriz extracelular rica em polissacarídeos, proteínas e DNA extracelular, favorecendo persistência em próteses e dispositivos médicos.",
        "Pigmento estafiloxantina, antioxidante responsável pela coloração dourada das colônias e pela proteção contra o estresse oxidativo."
      ],
      "Principais fatores de virulência": [
        "A capacidade de causar doença resulta da combinação entre mecanismos de adesão, evasão imune, invasão tecidual e produção de toxinas.",
        "As proteínas de superfície (MSCRAMMs) promovem forte adesão à pele, mucosas, matriz extracelular e biomateriais, representando o primeiro passo para o estabelecimento da infecção.",
        "A proteína A reduz a opsonização ao ligar-se à região Fc da IgG, dificultando o reconhecimento pelos fagócitos.",
        "A cápsula polissacarídica dificulta a deposição de complemento e reduz a fagocitose.",
        "A coagulase favorece a formação de uma barreira de fibrina ao redor da bactéria, contribuindo para a formação dos abscessos característicos.",
        "Enzimas extracelulares, como hialuronidase, lipases, proteases, nucleases e estafiloquinase, degradam tecidos e facilitam a disseminação local.",
        "Hemolisinas e α-toxina promovem lise celular por formação de poros nas membranas.",
        "A leucocidina de Panton-Valentine (PVL) destrói principalmente neutrófilos e macrófagos, favorecendo necrose tecidual e abscessos extensos.",
        "As enterotoxinas atuam como superantígenos resistentes ao calor e às enzimas digestivas, sendo responsáveis pela intoxicação alimentar.",
        "As toxinas esfoliativas ETA e ETB clivam a desmogleína-1 da epiderme, produzindo a síndrome da pele escaldada.",
        "A TSST-1 atua como superantígeno, desencadeando intensa liberação de citocinas e síndrome do choque tóxico."
      ],
      "Formas de infecção": [
        "Coloniza principalmente a mucosa nasal e a pele, frequentemente de forma assintomática.",
        "A transmissão ocorre por contato direto entre pessoas, autoinoculação, contato com objetos contaminados ou procedimentos invasivos.",
        "A infecção geralmente se inicia após ruptura da barreira cutânea ou mucosa, permitindo a entrada da bactéria nos tecidos.",
        "Também pode causar intoxicação alimentar pela ingestão de alimentos contendo enterotoxinas pré-formadas."
      ],
      "Epidemiologia e fatores de risco": [
        "Cerca de 20–30% da população apresenta colonização nasal persistente por S. aureus, enquanto outros indivíduos apresentam colonização intermitente.",
        "A colonização prévia constitui importante fator de risco para infecções futuras.",
        "Internação hospitalar prolongada aumenta significativamente o risco de colonização e infecção por MRSA.",
        "Diabetes mellitus favorece infecções recorrentes devido à redução da função neutrofílica e alterações microvasculares.",
        "Hemodiálise, cateteres venosos centrais, próteses ortopédicas e próteses valvares aumentam o risco de infecções associadas à formação de biofilme.",
        "Usuários de drogas intravenosas apresentam maior risco de endocardite infecciosa.",
        "Queimaduras, grandes feridas, procedimentos cirúrgicos, imunossupressão e neutropenia favorecem formas invasivas da doença."
      ],
      "Ciclo de vida": [
        "Coloniza principalmente a mucosa nasal e a pele, podendo permanecer assintomático por meses ou anos.",
        "É transmitido por contato direto, autoinoculação, fômites ou alimentos contaminados por enterotoxinas.",
        "Após ruptura da barreira cutânea ou mucosa, adere ao tecido lesionado por meio de proteínas de adesão.",
        "Multiplica-se localmente, produzindo enzimas e toxinas que favorecem invasão tecidual e intensa resposta inflamatória.",
        "A ação da coagulase e o intenso recrutamento de neutrófilos levam à formação do abscesso, lesão típica das infecções por S. aureus.",
        "Quando ultrapassa as barreiras locais, invade vasos sanguíneos e pode disseminar-se para pulmões, ossos, articulações, coração, rins, cérebro e outros órgãos.",
        "Em próteses e dispositivos médicos, a formação de biofilme favorece infecções persistentes e recorrentes.",
        "A resolução depende da ação coordenada do sistema imune e do tratamento antimicrobiano adequado."
      ],
      "Patogênese": [
        "A infecção inicia-se quando S. aureus atravessa a barreira cutânea ou mucosa e entra em contato com proteínas da matriz extracelular expostas.",
        "As proteínas de adesão (MSCRAMMs) ligam-se à fibronectina, fibrinogênio, colágeno e laminina, promovendo firme aderência ao tecido lesionado.",
        "Após a adesão, ocorre intensa multiplicação bacteriana acompanhada da produção de enzimas extracelulares que degradam tecidos e facilitam a disseminação local.",
        "Componentes da parede celular, principalmente peptidoglicano e ácidos teicoicos, desencadeiam intensa resposta inflamatória inata, com recrutamento predominante de neutrófilos.",
        "A coagulase promove deposição de fibrina ao redor do foco infeccioso, dificultando parcialmente a ação dos fagócitos e favorecendo a organização do abscesso.",
        "A combinação entre necrose tecidual, acúmulo de neutrófilos e fibrina origina o abscesso, principal lesão produzida por S. aureus.",
        "Cepas produtoras de PVL promovem lise de neutrófilos, intensificando a necrose local e favorecendo infecções mais destrutivas.",
        "Quando o controle local falha, a bactéria invade a circulação sanguínea e dissemina-se para órgãos distantes, produzindo infecções metastáticas.",
        "Em próteses e dispositivos médicos, a formação de biofilme protege a bactéria da resposta imune e dificulta a ação dos antibióticos.",
        "Nas doenças mediadas por toxinas, como intoxicação alimentar, síndrome da pele escaldada e síndrome do choque tóxico, as manifestações clínicas decorrem principalmente da ação das toxinas, mesmo com mínima invasão bacteriana."
      ],
      "Órgãos e células afetados": [
        "Coloniza principalmente pele e mucosas, especialmente as narinas anteriores.",
        "Nas infecções localizadas acomete pele, folículos pilosos, tecido subcutâneo e glândulas cutâneas.",
        "Nas formas invasivas pode atingir pulmões, ossos, articulações, músculos, corrente sanguínea, válvulas cardíacas, rins, sistema nervoso central e praticamente qualquer órgão.",
        "Interage diretamente com células epiteliais, fibroblastos, osteoblastos, células endoteliais e plaquetas durante a progressão da infecção.",
        "Os principais efetores da resposta imune contra S. aureus são neutrófilos, macrófagos, células dendríticas e linfócitos Th17."
      ],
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
        "As manifestações variam conforme o sítio acometido, a produção de toxinas e a resposta imune do hospedeiro.",
        "Infecções cutâneas: dor, calor, rubor, edema, formação de pústulas, abscessos e drenagem de pus.",
        "Infecções pulmonares: febre alta, tosse produtiva, dispneia, cavitações e necrose do parênquima pulmonar.",
        "Infecções osteoarticulares: dor localizada, limitação funcional, edema e febre.",
        "Endocardite: febre persistente, sopro cardíaco novo, embolizações sépticas e insuficiência cardíaca.",
        "Bacteremia e sepse: febre, calafrios, hipotensão, disfunção orgânica e choque séptico nos casos graves.",
        "Intoxicação alimentar: náuseas intensas, vômitos abruptos, cólicas e diarreia poucas horas após a ingestão do alimento contaminado.",
        "Síndrome da pele escaldada: eritema difuso, bolhas flácidas, descamação extensa e sinal de Nikolsky positivo.",
        "Síndrome do choque tóxico: febre alta, hipotensão, exantema difuso, hiperemia de mucosas e falência de múltiplos órgãos."
      ],
      "Achados para suspeita diagnóstica": [
        "Infecção purulenta com formação de abscessos.",
        "Furunculose ou abscessos cutâneos recorrentes.",
        "Coco Gram-positivo em cachos na bacterioscopia.",
        "Infecção relacionada a cateteres, próteses ou outros dispositivos médicos.",
        "Pneumonia necrosante, especialmente após influenza.",
        "Endocardite em usuários de drogas intravenosas ou portadores de próteses valvares.",
        "Intoxicação alimentar de início abrupto com vômitos predominantes.",
        "Síndrome da pele escaldada em crianças.",
        "Síndrome do choque tóxico associada ao uso de tampões vaginais, feridas cirúrgicas ou infecções cutâneas.",
        "Suspeita de MRSA em pacientes hospitalizados, previamente colonizados ou com fatores de risco para cepas resistentes."
      ],
      "Diagnóstico": [
        "Baseia-se na associação entre quadro clínico, exames microbiológicos e identificação do foco infeccioso.",
        "A coloração de Gram demonstra cocos Gram-positivos agrupados em cachos, constituindo importante exame inicial.",
        "A cultura é o padrão-ouro para confirmação diagnóstica, podendo ser realizada a partir de secreções, pus, sangue, líquor, escarro, líquido articular ou fragmentos teciduais.",
        "O teste da catalase diferencia Staphylococcus de Streptococcus.",
        "O teste da coagulase diferencia S. aureus dos estafilococos coagulase negativos.",
        "A fermentação do manitol em ágar manitol salgado e a pesquisa de DNase auxiliam na identificação da espécie.",
        "O antibiograma deve ser realizado para orientar o tratamento e detectar resistência aos antimicrobianos.",
        "A pesquisa do gene mecA ou da proteína PBP2a confirma cepas MRSA quando disponível.",
        "Nas bacteremias devem ser coletadas múltiplas hemoculturas antes do início da antibioticoterapia.",
        "Exames de imagem auxiliam na identificação do foco infeccioso e de complicações, como ecocardiografia na endocardite, ressonância magnética na osteomielite e radiografia ou tomografia na pneumonia."
      ],
      "Achados histológicos": [
        "Abscesso piogênico constituído por extensa coleção de neutrófilos degenerados, bactérias, restos celulares e fibrina.",
        "Necrose liquefativa intensa decorrente da ação das enzimas liberadas pelos neutrófilos e das toxinas bacterianas.",
        "Infiltrado inflamatório predominantemente neutrofílico, característico das infecções estafilocócicas agudas.",
        "Cocos Gram-positivos agrupados em cachos podem ser identificados por colorações especiais nas áreas de necrose.",
        "Na osteomielite observam-se necrose óssea, destruição trabecular, infiltrado neutrofílico intenso e formação de sequestros ósseos.",
        "Na endocardite infecciosa observam-se vegetações constituídas por fibrina, plaquetas, neutrófilos e numerosas colônias bacterianas.",
        "Na pneumonia necrosante predominam áreas de necrose hemorrágica, destruição dos septos alveolares e múltiplos microabscessos.",
        "Na síndrome da pele escaldada ocorre clivagem intraepidérmica ao nível do estrato granuloso, com mínimo infiltrado inflamatório, por tratar-se de lesão mediada por toxina."
      ],
      "Lâminas clássicas": [
        "Abscesso cutâneo contendo intenso infiltrado neutrofílico e cocos Gram-positivos agrupados em cachos.",
        "Folículo piloso destruído por infiltrado neutrofílico formando furúnculo.",
        "Vegetação valvar composta por fibrina, plaquetas e colônias bacterianas na endocardite infecciosa.",
        "Osso com necrose trabecular, infiltrado neutrofílico intenso e sequestro ósseo na osteomielite.",
        "Pulmão com necrose parenquimatosa e múltiplos microabscessos na pneumonia estafilocócica.",
        "Epiderme apresentando clivagem ao nível do estrato granuloso na síndrome da pele escaldada."
      ],
      "Alterações laboratoriais": [
        "Leucocitose com neutrofilia: reflete intenso recrutamento de neutrófilos durante a resposta inflamatória aguda.",
        "Desvio à esquerda: aumento de bastonetes indicando maior produção medular de neutrófilos.",
        "PCR elevada: proteína de fase aguda produzida pelo fígado principalmente em resposta à IL-6.",
        "VHS elevada: decorrente do aumento do fibrinogênio e de outras proteínas de fase aguda.",
        "Procalcitonina elevada: marcador sugestivo de infecção bacteriana sistêmica.",
        "Hemoculturas positivas: indicam bacteremia e são fundamentais na investigação de sepse e endocardite.",
        "Culturas de secreções, abscessos ou outros materiais biológicos: confirmam o agente etiológico e permitem realização do antibiograma.",
        "Elevação da creatinina: pode ocorrer por lesão renal associada à sepse ou ao choque.",
        "Alteração das enzimas hepáticas: observada em quadros sistêmicos graves, especialmente na síndrome do choque tóxico.",
        "Lactato elevado e coagulopatia: sugerem hipoperfusão tecidual e evolução para sepse grave ou choque séptico."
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
        "Recorrência da infecção devido à persistência da colonização nasal ou da formação de biofilme."
      ],
      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_coco_gram_positivo.png",
        }
      ],
      "Imunologia detalhada": [
        "A resposta imune inicia-se quando peptidoglicano e ácidos teicoicos da parede bacteriana são reconhecidos por receptores da imunidade inata, desencadeando intensa produção de citocinas inflamatórias.",
        "Macrófagos e células dendríticas liberam IL-1β, TNF-α, IL-6 e CXCL8 (IL-8), promovendo vasodilatação, aumento da permeabilidade vascular e intenso recrutamento de neutrófilos.",
        "Os neutrófilos representam a principal defesa contra S. aureus, realizando fagocitose, burst oxidativo mediado pela NADPH oxidase e formação de NETs (Neutrophil Extracellular Traps).",
        "O sistema complemento é ativado principalmente pela via alternativa e posteriormente pela via clássica após a produção de anticorpos, promovendo opsonização por C3b, recrutamento inflamatório por C3a e C5a e potencializando a fagocitose.",
        "As células dendríticas apresentam antígenos bacterianos aos linfócitos T CD4+, favorecendo principalmente a diferenciação para o perfil Th17.",
        "As células Th17 produzem IL-17, que estimula a produção medular de neutrófilos e aumenta seu recrutamento para o foco infeccioso, e IL-22, que reforça a integridade das barreiras epiteliais e estimula a produção de peptídeos antimicrobianos.",
        "Os linfócitos B produzem anticorpos, principalmente IgG, que promovem opsonização, facilitam a fagocitose e ativam a via clássica do complemento.",
        "Após a resolução da infecção permanecem linfócitos B e T de memória, embora a ampla variedade de fatores de virulência de S. aureus permita infecções recorrentes."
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
        "A vigilância concentra-se principalmente na identificação precoce de cepas MRSA e no monitoramento do perfil local de resistência aos antimicrobianos.",
        "Surtos hospitalares exigem investigação epidemiológica, rastreamento de contatos e implementação de medidas de controle.",
        "Pacientes internados em unidades de terapia intensiva, hemodiálise, transplante e grandes queimados frequentemente são submetidos à pesquisa de colonização nasal por MRSA.",
        "O monitoramento das taxas de bacteremia associada a cateter, infecção de sítio cirúrgico e pneumonia associada à ventilação mecânica constitui importante indicador de qualidade assistencial.",
        "Programas de stewardship antimicrobiano auxiliam na redução da pressão seletiva e no controle da disseminação de cepas multirresistentes."
      ],
      "Prevenção e controle": [
        "A higienização adequada das mãos é a medida mais eficaz para prevenir a transmissão de S. aureus em hospitais e na comunidade.",
        "Cuidados rigorosos com cateteres, próteses e outros dispositivos invasivos reduzem a ocorrência de infecções relacionadas à formação de biofilme.",
        "A antissepsia adequada da pele antes de procedimentos invasivos diminui o risco de infecção do sítio cirúrgico.",
        "A descolonização nasal com mupirocina, associada ou não a banhos com clorexidina, pode ser indicada em pacientes selecionados ou durante surtos hospitalares.",
        "Feridas devem permanecer limpas, cobertas e adequadamente drenadas quando houver formação de abscessos.",
        "Objetos pessoais potencialmente contaminados, como toalhas, roupas esportivas e lâminas de barbear, não devem ser compartilhados.",
        "Boas práticas de higiene e conservação dos alimentos reduzem o risco de intoxicação alimentar por enterotoxinas estafilocócicas.",
        "Até o momento não existe vacina eficaz disponível para prevenção das infecções por S. aureus."
      ],
      "Tratamento": [
        "O tratamento depende do sítio da infecção, da gravidade do quadro e do perfil de sensibilidade da cepa isolada.",
        "A drenagem cirúrgica constitui parte fundamental do tratamento dos abscessos, pois a presença de coleções purulentas reduz a eficácia dos antibióticos.",
        "Infecções por cepas MSSA são tratadas preferencialmente com oxacilina ou cefazolina.",
        "Infecções cutâneas leves podem ser tratadas com cefalexina ou dicloxacilina por via oral.",
        "Nas infecções por MRSA comunitário podem ser utilizados sulfametoxazol-trimetoprim, doxiciclina, clindamicina ou linezolida, conforme a gravidade e o antibiograma.",
        "Nas infecções invasivas por MRSA hospitalar, a vancomicina permanece como principal opção terapêutica.",
        "A daptomicina é alternativa para bacteremia e endocardite por MRSA, mas não deve ser utilizada em pneumonia por ser inativada pelo surfactante pulmonar.",
        "A linezolida apresenta excelente penetração pulmonar e pode ser utilizada na pneumonia por MRSA.",
        "A ceftarolina é um dos poucos β-lactâmicos com atividade contra MRSA devido à elevada afinidade pela PBP2a.",
        "A duração do tratamento varia conforme o foco infeccioso, podendo ser de poucos dias nas infecções cutâneas simples até seis semanas ou mais nas endocardites e osteomielites.",
        "A remoção de cateteres, próteses e outros dispositivos infectados frequentemente é necessária para erradicação definitiva da infecção."
      ],
      "Resistência medicamentosa": [
        "A maioria das cepas produz penicilinase (β-lactamase), tornando-as resistentes à penicilina G.",
        "O principal mecanismo de resistência aos β-lactâmicos é a aquisição do gene mecA, localizado no elemento cromossômico móvel SCCmec.",
        "O gene mecA codifica a proteína PBP2a, que apresenta baixa afinidade pelos antibióticos β-lactâmicos.",
        "Como consequência, praticamente todas as penicilinas, cefalosporinas e carbapenêmicos tornam-se ineficazes contra MRSA, com exceção principalmente da ceftarolina (e do ceftobiprole, onde disponível).",
        "Cepas VISA apresentam espessamento da parede celular, reduzindo a penetração da vancomicina.",
        "Cepas VRSA adquirem genes van provenientes de Enterococcus, tornando-se altamente resistentes também à vancomicina.",
        "A formação de biofilme reduz a penetração dos antimicrobianos e favorece infecções persistentes, mesmo quando a cepa apresenta sensibilidade in vitro."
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
        "Os estafilococos coagulase negativos (ECN) são cocos Gram-positivos pertencentes à microbiota normal da pele e das mucosas, geralmente de baixa virulência em indivíduos saudáveis.",
        "Constituem importantes patógenos oportunistas, sendo uma das principais causas de infecções relacionadas à assistência à saúde, especialmente em pacientes portadores de cateteres, próteses e outros dispositivos médicos.",
        "A maioria das infecções decorre da formação de biofilme sobre biomateriais, enquanto algumas espécies apresentam tropismo específico, como S. saprophyticus nas infecções do trato urinário.",
        {
          "tipo": "imagem",
          "src": "assets/Staphylococcus_vs_Streptococcus.png",
        },
      ],
      "Agente etiológico": [
        "Os principais representantes são Staphylococcus epidermidis, Staphylococcus saprophyticus, Staphylococcus haemolyticus e Staphylococcus lugdunensis.",
        "S. epidermidis é a principal espécie associada à formação de biofilme e infecções relacionadas a dispositivos médicos.",
        "S. saprophyticus é importante causa de cistite não complicada em mulheres jovens sexualmente ativas.",
        "S. lugdunensis apresenta maior capacidade invasiva que os demais estafilococos coagulase negativos, podendo produzir infecções semelhantes às causadas por S. aureus."
      ],
      "Características microbiológicas": [
        "Cocos Gram-positivos.",
        "Disposição em cachos de uva.",
        "Catalase positivos.",
        "Coagulase negativos.",
        "Anaeróbios facultativos.",
        "Não esporulados.",
        "Imóveis.",
        "Integram a microbiota normal da pele, narinas, axilas, períneo e mucosas.",
        "Apresentam menor virulência que S. aureus, porém elevada capacidade de persistência em superfícies artificiais.",
        "S. epidermidis é sensível à novobiocina.",
        "S. saprophyticus é resistente à novobiocina.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png",
        },
      ],
      "Estruturas importantes": [
        "Parede celular composta por peptidoglicano e ácidos teicoicos, responsáveis pela integridade estrutural e ativação inicial da resposta imune.",
        "Membrana citoplasmática contendo proteínas ligadoras de penicilina (PBPs), alvo dos antibióticos β-lactâmicos.",
        "Adesinas de superfície capazes de reconhecer proteínas plasmáticas, como fibronectina e fibrinogênio, facilitando a fixação aos biomateriais.",
        "Polissacarídeo intercelular adesivo (PIA), importante componente da matriz do biofilme.",
        "Biofilme constituído por polissacarídeos, proteínas e DNA extracelular, principal estrutura relacionada à persistência da infecção e à resistência ao tratamento."
      ],      
      "Principais fatores de virulência": [
        "O principal fator de virulência é a capacidade de formar biofilme sobre cateteres, próteses, válvulas cardíacas, shunts e outros dispositivos médicos.",
        "As adesinas de superfície promovem forte aderência às proteínas plasmáticas depositadas sobre biomateriais, permitindo colonização inicial.",
        "A produção de polissacarídeo intercelular adesivo favorece agregação bacteriana, maturação e estabilidade do biofilme.",
        "O biofilme protege as bactérias contra anticorpos, complemento, fagócitos e diversos antimicrobianos, favorecendo infecções crônicas.",
        "A baixa produção de toxinas explica a evolução geralmente subaguda e os sinais inflamatórios menos exuberantes quando comparados aos causados por S. aureus.",
        "A elevada frequência de resistência antimicrobiana, principalmente em cepas hospitalares, contribui para persistência da infecção.",
        "S. saprophyticus possui adesinas específicas que facilitam a fixação ao uroepitélio, favorecendo infecções urinárias.",
        "S. lugdunensis apresenta maior capacidade invasiva e potencial destrutivo do que os demais estafilococos coagulase negativos."
      ],
      "Formas de infecção": [
        "A maioria das infecções ocorre por autoinoculação da microbiota da pele durante a inserção de cateteres, cirurgias, implante de próteses ou manipulação de dispositivos médicos.",
        "Após aderirem ao biomaterial, as bactérias formam biofilme, permitindo persistência da infecção e dificultando sua erradicação.",
        "S. saprophyticus coloniza a região periuretral e ascende pela uretra, causando infecção urinária principalmente em mulheres jovens sexualmente ativas."
      ],
      "Epidemiologia e fatores de risco": [
        "Internação hospitalar prolongada.",
        "Uso de cateter venoso central ou outros dispositivos intravasculares.",
        "Hemodiálise.",
        "Próteses ortopédicas.",
        "Próteses valvares cardíacas.",
        "Shunts ventriculares.",
        "Marcapassos e outros dispositivos cardíacos implantáveis.",
        "Cirurgias recentes.",
        "Uso prévio de antibióticos.",
        "Imunossupressão e neutropenia.",
        "Neonatos, especialmente prematuros internados em UTI neonatal.",
        "Mulheres jovens sexualmente ativas, no caso de infecção por S. saprophyticus."
      ],
      "Ciclo de vida": [
        "Colonizam normalmente a pele e as mucosas sem provocar doença.",
        "Durante procedimentos invasivos ou manipulação de dispositivos médicos, podem ser introduzidos em tecidos profundos ou aderir à superfície de biomateriais.",
        "Após a adesão inicial, multiplicam-se e produzem matriz extracelular, formando biofilme.",
        "O biofilme favorece persistência da infecção, proteção contra a resposta imune e menor eficácia dos antimicrobianos.",
        "Fragmentos do biofilme podem desprender-se e causar bacteremia intermitente ou disseminação para outros locais.",
        "Nas infecções urinárias, S. saprophyticus adere ao uroepitélio, ascende pela uretra e provoca cistite.",
        "A resolução geralmente depende da antibioticoterapia associada, quando necessário, à remoção do dispositivo infectado."
      ],      
      "Patogênese": [
        "A infecção inicia-se quando bactérias da microbiota aderem a cateteres, próteses ou outros biomateriais introduzidos no organismo.",
        "Proteínas plasmáticas depositadas sobre essas superfícies, como fibrinogênio, fibronectina e colágeno, servem de substrato para adesão bacteriana.",
        "Após a fixação, ocorre multiplicação bacteriana acompanhada da produção de matriz extracelular, formando biofilme.",
        "O biofilme reduz a penetração dos antimicrobianos e dificulta a ação do complemento, anticorpos e fagócitos, favorecendo infecção persistente.",
        "A resposta inflamatória costuma ser menos intensa do que nas infecções por S. aureus, resultando em evolução frequentemente subaguda e sinais clínicos discretos.",
        "A liberação de fragmentos do biofilme pode produzir bacteremia persistente ou recorrente.",
        "Nas próteses ortopédicas, o processo inflamatório crônico favorece dor, afrouxamento e falha do implante.",
        "Nas próteses valvares, pode ocorrer endocardite protética de evolução lenta e difícil erradicação.",
        "No trato urinário, S. saprophyticus adere ao uroepitélio, multiplica-se localmente e desencadeia cistite aguda."
      ],
      "Órgãos e células afetados": [
        "Colonizam principalmente pele e mucosas.",
        "Nas infecções oportunistas acometem corrente sanguínea, cateteres, próteses ortopédicas, válvulas cardíacas, articulações protéticas, shunts, dispositivos cardíacos implantáveis e trato urinário.",
        "Interagem diretamente com células epiteliais, células endoteliais e proteínas da matriz extracelular presentes sobre biomateriais.",
        "A resposta imune envolve principalmente neutrófilos, macrófagos, complemento e anticorpos, embora sua eficácia seja reduzida pela presença do biofilme."
      ],
      "Doenças associadas": [
        "Bacteremia relacionada a cateter.",
        "Infecção de próteses ortopédicas.",
        "Endocardite de prótese valvar.",
        "Infecção de marcapassos e desfibriladores implantáveis.",
        "Infecção de shunts ventriculares.",
        "Infecção de enxertos vasculares.",
        "Sepse associada à assistência à saúde.",
        "Cistite aguda por S. saprophyticus.",
        "Pielonefrite por S. saprophyticus (menos frequente).",
        "Infecções invasivas por S. lugdunensis, incluindo endocardite e infecções de pele e partes moles."
      ],
      "Manifestações clínicas": [
        "As manifestações clínicas costumam apresentar evolução subaguda e sinais inflamatórios menos exuberantes do que nas infecções por S. aureus.",
        "Bacteremia relacionada a cateter: febre, calafrios durante infusão, mal-estar, bacteremia persistente e hipotensão nos casos graves.",
        "Infecção de prótese ortopédica: dor persistente, edema discreto, calor local, limitação funcional, drenagem crônica e afrouxamento da prótese.",
        "Endocardite de prótese valvar: febre prolongada, sopro cardíaco, insuficiência valvar, embolizações e sinais de infecção sistêmica.",
        "Infecção de marcapassos, desfibriladores e outros dispositivos implantáveis: sinais inflamatórios locais, exteriorização do dispositivo ou bacteremia persistente.",
        "Sepse em neonatos e imunossuprimidos: instabilidade térmica, letargia, apneia, piora clínica inespecífica e necessidade de suporte intensivo.",
        "Cistite por S. saprophyticus: disúria, polaciúria, urgência urinária, dor suprapúbica e, geralmente, ausência de manifestações sistêmicas importantes.",
        "Infecções por S. lugdunensis podem apresentar comportamento mais agressivo, semelhante ao observado em S. aureus."
      ],
      "Achados para suspeita diagnóstica": [
        "Coco Gram-positivo em cachos com catalase positiva e coagulase negativa.",
        "Hemoculturas repetidamente positivas para o mesmo estafilococo coagulase negativo em paciente sintomático.",
        "Infecção associada a cateter, prótese ou outro dispositivo médico.",
        "Febre persistente sem foco evidente em paciente hospitalizado ou imunossuprimido.",
        "Dor crônica, afrouxamento ou falha de prótese ortopédica.",
        "Endocardite em prótese valvar.",
        "Cistite em mulher jovem com isolamento de S. saprophyticus.",
        "Recorrência da infecção após antibioticoterapia sem retirada do dispositivo infectado.",
        "Sinais inflamatórios discretos apesar da persistência da infecção."
      ],
      "Diagnóstico": [
        "O diagnóstico exige correlação entre quadro clínico, exames microbiológicos e presença de biomateriais, pois os estafilococos coagulase negativos fazem parte da microbiota da pele e frequentemente representam contaminação de culturas.",
        "A coloração de Gram demonstra cocos Gram-positivos agrupados em cachos.",
        "O teste da catalase diferencia Staphylococcus de Streptococcus.",
        "O teste da coagulase diferencia os estafilococos coagulase negativos de S. aureus.",
        "A identificação da espécie auxilia na interpretação clínica, principalmente para diferenciar S. epidermidis, S. saprophyticus e S. lugdunensis.",
        "Hemoculturas repetidamente positivas para a mesma espécie aumentam a probabilidade de infecção verdadeira.",
        "Culturas de ponta de cateter, líquido periprotético, tecido cirúrgico ou material de prótese confirmam infecções relacionadas a dispositivos.",
        "O antibiograma é fundamental devido à elevada frequência de resistência à oxacilina.",
        "Na suspeita de endocardite protética, a ecocardiografia transesofágica apresenta maior sensibilidade que a transtorácica.",
        "Na infecção de prótese ortopédica, exames de imagem, análise do líquido articular e culturas auxiliam na confirmação diagnóstica.",
        "Na infecção urinária por S. saprophyticus, a urocultura confirma o agente quando indicada."
      ],
      "Achados histológicos": [
        "Inflamação supurativa ou crônica ao redor de cateteres, próteses e outros dispositivos infectados.",
        "Biofilme aderido à superfície dos biomateriais, geralmente não visualizado em colorações histológicas de rotina.",
        "Infiltrado inflamatório predominantemente neutrofílico, habitualmente menos exuberante que nas infecções por S. aureus.",
        "Em próteses ortopédicas observam-se tecido de granulação, fibrose, inflamação crônica e áreas focais de necrose.",
        "Na endocardite protética observam-se vegetações compostas por fibrina, plaquetas, células inflamatórias e colônias bacterianas.",
        "Na cistite por S. saprophyticus há inflamação aguda da mucosa vesical com infiltrado neutrofílico."
      ],
      "Lâminas clássicas": [
        "Material de prótese ou cateter com biofilme bacteriano aderido à superfície.",
        "Vegetação de endocardite protética contendo fibrina, plaquetas e colônias bacterianas.",
        "Tecido periprotético com tecido de granulação, inflamação crônica e infiltrado neutrofílico.",
        "Mucosa vesical com infiltrado neutrofílico na cistite por S. saprophyticus."
      ],
      "Alterações laboratoriais": [
        "Hemoculturas repetidamente positivas: sugerem bacteremia verdadeira quando associadas a quadro clínico compatível.",
        "Cultura positiva de ponta de cateter ou material protético: confirma infecção relacionada ao dispositivo.",
        "Leucocitose discreta ou ausente: reflete a menor virulência e a evolução mais indolente das infecções.",
        "PCR elevada: indica inflamação sistêmica e é útil no acompanhamento de infecções de próteses e endocardite.",
        "VHS elevada: frequentemente observada em infecções osteoarticulares e de próteses com evolução crônica.",
        "Piúria: indica inflamação do trato urinário nas infecções por S. saprophyticus.",
        "Urocultura positiva para S. saprophyticus: confirma a etiologia quando associada a sintomas urinários.",
        "Antibiograma demonstrando resistência à oxacilina: sugere presença do gene mecA e orienta a escolha do tratamento."
      ],
      "Complicações": [
        "Bacteremia persistente.",
        "Sepse associada a cateter.",
        "Endocardite de prótese valvar.",
        "Infecção crônica de próteses ortopédicas.",
        "Afrouxamento, falha mecânica ou perda da prótese.",
        "Infecção de marcapassos, desfibriladores e outros dispositivos cardíacos implantáveis.",
        "Meningite ou ventriculite associada a shunts.",
        "Recorrência da infecção devido à persistência do biofilme.",
        "Falha terapêutica quando o dispositivo infectado não é removido.",
        "Pielonefrite por S. saprophyticus, ocasionalmente."
      ],
      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_coco_gram_positivo.png"
        }
      ],      
      "Imunologia detalhada": [
        "A resposta imune inicia-se quando peptidoglicano e ácidos teicoicos da parede bacteriana são reconhecidos por receptores da imunidade inata, principalmente TLR2.",
        "Macrófagos e células dendríticas liberam IL-1β, TNF-α, IL-6 e quimiocinas, promovendo recrutamento de neutrófilos para o foco infeccioso.",
        "Os neutrófilos realizam fagocitose, burst oxidativo e destruição bacteriana, constituindo o principal mecanismo de defesa contra essas infecções.",
        "O sistema complemento promove opsonização por C3b, recrutamento inflamatório por C3a e C5a e facilita a fagocitose das bactérias.",
        "Linfócitos B produzem principalmente IgG, que aumenta a opsonização e ativa a via clássica do complemento.",
        "Como os estafilococos coagulase negativos produzem poucas toxinas, a resposta inflamatória costuma ser menos intensa do que a observada nas infecções por S. aureus.",
        "A presença do biofilme limita o contato entre bactérias e células imunes, favorecendo inflamação crônica e dificultando a eliminação do microrganismo.",
        "Pacientes imunossuprimidos, neonatos e portadores de dispositivos invasivos apresentam maior risco de infecção persistente devido à menor eficiência da resposta imune."
      ],
      "Evasão imune": [
        "O biofilme constitui o principal mecanismo de evasão imune, formando uma barreira física que dificulta o acesso de neutrófilos, anticorpos, complemento e antimicrobianos.",
        "As bactérias presentes no biofilme apresentam menor atividade metabólica, tornando-se menos suscetíveis à ação de diversos antibióticos.",
        "A matriz extracelular reduz a deposição de complemento e limita a opsonização e a fagocitose.",
        "A forte adesão aos biomateriais permite persistência em locais onde a resposta imune é menos eficiente.",
        "A baixa produção de toxinas gera resposta inflamatória menos exuberante, favorecendo evolução subaguda e atraso no diagnóstico.",
        "A elevada frequência de resistência antimicrobiana aumenta a chance de persistência e recorrência da infecção.",
        "A colonização permanente da pele permite reinoculação e recolonização de dispositivos médicos após sua manipulação ou substituição."
      ],
      "Vigilância": [
        "Os estafilococos coagulase negativos estão entre os principais agentes de infecções relacionadas à assistência à saúde, especialmente aquelas associadas a dispositivos invasivos.",
        "A vigilância concentra-se no monitoramento de bacteremias associadas a cateteres, infecções de próteses, endocardite protética e outras infecções relacionadas a biomateriais.",
        "Pacientes internados em unidades de terapia intensiva, hemodiálise, neonatologia e transplantados constituem grupos de maior risco e requerem monitoramento rigoroso.",
        "A identificação precoce de surtos hospitalares e do perfil local de resistência antimicrobiana auxilia na escolha do tratamento empírico.",
        "Programas de stewardship antimicrobiano reduzem a pressão seletiva e limitam a disseminação de cepas multirresistentes."
      ],
      "Prevenção e controle": [
        "A higienização adequada das mãos é a principal medida para prevenir a transmissão hospitalar.",
        "A inserção de cateteres e dispositivos invasivos deve seguir técnica asséptica rigorosa.",
        "Cateteres, sondas e outros dispositivos devem ser removidos assim que deixarem de ser necessários.",
        "A manipulação de dispositivos deve ser mínima e realizada com técnica estéril.",
        "A profilaxia antimicrobiana adequada reduz o risco de infecção em cirurgias com implante de próteses.",
        "Na suspeita de infecção relacionada a cateter ou prótese, deve-se considerar precocemente a remoção do dispositivo para erradicação do biofilme.",
        "No caso de S. saprophyticus, medidas gerais para prevenção de infecção urinária incluem hidratação adequada, micção após a relação sexual e correção de fatores predisponentes."
      ],
      "Tratamento": [
        "O tratamento depende da espécie envolvida, do sítio da infecção, da presença de dispositivos médicos e do perfil de sensibilidade da cepa.",
        "Quando o isolamento representa apenas contaminação da cultura, não há indicação de antibioticoterapia.",
        "Nas bacteremias relacionadas a cateter, a retirada do dispositivo frequentemente é necessária para obtenção da cura.",
        "Infecções por cepas sensíveis à oxacilina podem ser tratadas com oxacilina ou cefazolina.",
        "Nas infecções invasivas por cepas resistentes à oxacilina, a vancomicina permanece como principal opção terapêutica.",
        "A rifampicina pode ser associada em infecções relacionadas a próteses devido à sua atividade sobre bactérias presentes no biofilme, nunca devendo ser utilizada isoladamente.",
        "Infecções de próteses frequentemente exigem antibioticoterapia prolongada associada à remoção ou troca do material infectado.",
        "A endocardite protética geralmente requer tratamento prolongado e, em muitos casos, abordagem cirúrgica.",
        "A cistite por S. saprophyticus pode ser tratada com nitrofurantoína, sulfametoxazol-trimetoprim ou outro antimicrobiano conforme o antibiograma e o contexto clínico."
      ],
      "Resistência medicamentosa": [
        "A resistência à oxacilina é frequente, principalmente em cepas hospitalares.",
        "O principal mecanismo de resistência é a aquisição do gene mecA, que codifica a proteína PBP2a, de baixa afinidade pelos antibióticos β-lactâmicos.",
        "Cepas portadoras de mecA devem ser consideradas resistentes à maioria das penicilinas, cefalosporinas e demais β-lactâmicos.",
        "A resistência a macrolídeos, clindamicina, fluoroquinolonas e aminoglicosídeos também é comum em isolados hospitalares.",
        "A formação de biofilme reduz significativamente a eficácia dos antimicrobianos, favorecendo persistência da infecção mesmo quando a cepa apresenta sensibilidade in vitro.",
        "A vancomicina permanece uma das principais opções para o tratamento das infecções invasivas por cepas multirresistentes.",
        "O uso inadequado de antimicrobianos favorece a seleção e disseminação de cepas multirresistentes no ambiente hospitalar."
      ],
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
      "Identificação": [
        "Streptococcus pyogenes é um estreptococo β-hemolítico do grupo A de Lancefield (EGA/GAS), considerado um dos principais patógenos bacterianos humanos.",
        "É responsável por infecções supurativas da orofaringe e da pele, doenças invasivas graves e complicações imunológicas tardias, como febre reumática e glomerulonefrite pós-estreptocócica.",
        "Sua elevada capacidade de adesão, disseminação tecidual, produção de toxinas e evasão da resposta imune faz dele um importante agente de infecções comunitárias.",
        {
          "tipo": "imagem",
          "src": "assets/Staphylococcus_vs_Streptococcus.png",
        },
      ],
      "Agente etiológico": [
        "Streptococcus pyogenes pertence à família Streptococcaceae.",
        "É um coco Gram-positivo disposto em cadeias, anaeróbio facultativo, catalase negativo e β-hemolítico.",
        "É classificado no grupo A de Lancefield pela presença do carboidrato C específico em sua parede celular.",
        "Também é conhecido internacionalmente como GAS (Group A Streptococcus) ou EGA (Estreptococo β-hemolítico do Grupo A)."
      ],
      "Características microbiológicas": [
        "Coco Gram-positivo.",
        "Disposição em cadeias.",
        "Catalase negativo.",
        "β-hemolítico em ágar sangue.",
        "Anaeróbio facultativo.",
        "Não esporulado.",
        "Imóvel.",
        "Pertence ao grupo A de Lancefield.",
        "Sensível à bacitracina.",
        "Produz cápsula de ácido hialurônico.",
        "Possui proteína M como principal fator de virulência.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png",
        },
      ],
      "Estruturas importantes": [
        "Parede celular rica em peptidoglicano e ácido lipoteicoico, responsáveis pela integridade estrutural e ativação inicial da resposta inflamatória.",
        "Carboidrato C do grupo A, utilizado na classificação de Lancefield.",
        "Cápsula de ácido hialurônico, estruturalmente semelhante ao tecido conjuntivo humano.",
        "Proteína M ancorada à parede celular, principal fator de superfície relacionado à virulência e importante marcador sorológico.",
        "Proteína F e outras adesinas de superfície responsáveis pela aderência ao epitélio da orofaringe e da pele.",
        "Membrana citoplasmática contendo proteínas ligadoras de penicilina (PBPs), essenciais para a síntese da parede celular e alvo dos antibióticos β-lactâmicos."
      ],
      "Principais fatores de virulência": [
        "A capacidade de causar doença resulta da combinação entre mecanismos de adesão, evasão imune, destruição tecidual, disseminação pelos tecidos e produção de exotoxinas.",
        "A proteína M é o principal fator de virulência, reduzindo a deposição de complemento e dificultando a fagocitose pelos neutrófilos.",
        "A cápsula de ácido hialurônico promove mimetismo molecular, reduzindo o reconhecimento pelo sistema imune.",
        "A proteína F e outras adesinas permitem firme aderência ao epitélio respiratório e cutâneo, favorecendo a colonização inicial.",
        "As estreptolisinas O e S promovem lise de hemácias, leucócitos e outras células do hospedeiro, contribuindo para destruição tecidual e β-hemólise.",
        "As exotoxinas pirogênicas estreptocócicas (SpeA, SpeC e outras) atuam como superantígenos, sendo responsáveis pela escarlatina e pela síndrome do choque tóxico estreptocócico.",
        "A estreptoquinase converte plasminogênio em plasmina, degradando coágulos de fibrina e facilitando a disseminação pelos tecidos.",
        "A hialuronidase degrada a matriz extracelular rica em ácido hialurônico, favorecendo invasão local.",
        "As DNases degradam o DNA presente nas NETs produzidas pelos neutrófilos, reduzindo sua eficácia.",
        "A C5a-peptidase degrada C5a do complemento, diminuindo o recrutamento de neutrófilos para o foco infeccioso."
      ],
      "Formas de infecção": [
        "A transmissão ocorre principalmente por gotículas respiratórias durante contato próximo com indivíduos infectados, especialmente nos casos de faringite.",
        "Também pode ocorrer por contato direto com lesões cutâneas infectadas ou por autoinoculação.",
        "Após alcançar a orofaringe ou áreas de pele lesionada, a bactéria adere ao epitélio, multiplica-se localmente e origina infecções supurativas.",
        "Dependendo da cepa e da resposta do hospedeiro, a infecção pode permanecer localizada, disseminar-se pelos tecidos ou evoluir com doenças mediadas por toxinas e complicações imunológicas tardias."
      ],
      "Epidemiologia e fatores de risco": [
        "Maior incidência em crianças entre 5 e 15 anos.",
        "Transmissão favorecida em escolas, creches, quartéis e outros ambientes com contato próximo entre pessoas.",
        "Maior frequência durante o inverno e o início da primavera em regiões temperadas.",
        "Traumas cutâneos, picadas de insetos e dermatoses favorecem impetigo e erisipela.",
        "Varicela aumenta significativamente o risco de fasciíte necrotizante.",
        "Diabetes mellitus favorece infecções invasivas e de partes moles.",
        "Imunossupressão, neoplasias e doenças crônicas aumentam o risco de bacteremia e sepse.",
        "Idosos apresentam maior risco de doença invasiva e complicações.",
        "Condições socioeconômicas desfavoráveis e aglomerações facilitam a transmissão.",
        {
          "tipo": "imagem",
          "src": "assets/fasciite_necrotizante.png",
          "legenda": "Fasciíte Necrotizante",
        },
        {
          "tipo": "imagem",
          "src": "assets/Impetigo_bolhoso.png",
          "legenda": "Impetigo Bolhoso",
        },
        {
          "tipo": "imagem",
          "src": "assets/erisipela.png",
          "legenda": "Erisipela",
        },
      ],
      "Ciclo de vida": [
        "A transmissão ocorre principalmente por gotículas respiratórias ou contato direto com secreções e lesões infectadas.",
        "Após alcançar a orofaringe ou a pele, a bactéria adere ao epitélio por meio de proteínas de adesão.",
        "Multiplica-se localmente, originando infecções supurativas como faringite, impetigo ou erisipela.",
        "Dependendo da produção de toxinas e da capacidade invasiva da cepa, pode disseminar-se pelos tecidos ou produzir manifestações sistêmicas.",
        "Nas infecções profundas, enzimas extracelulares favorecem rápida disseminação pelos planos fasciais.",
        "Após a resolução da infecção, alguns indivíduos podem desenvolver complicações imunológicas tardias, como febre reumática ou glomerulonefrite pós-estreptocócica.",
        "Na maioria dos casos ocorre eliminação completa da bactéria após resposta imune e tratamento adequado."
      ],
      "Patogênese": [
        "A infecção inicia-se com a adesão da bactéria ao epitélio da orofaringe ou da pele por meio da proteína F, ácido lipoteicoico e outras adesinas de superfície.",
        "Após a colonização, ocorre intensa multiplicação bacteriana acompanhada da produção de fatores de virulência que favorecem invasão local e dificultam a eliminação pelo sistema imune.",
        "A cápsula de ácido hialurônico reduz o reconhecimento imunológico por mimetismo molecular, enquanto a proteína M diminui a deposição de C3b e a fagocitose.",
        "Peptidoglicano e ácido lipoteicoico desencadeiam intensa resposta inflamatória inata, promovendo recrutamento predominante de neutrófilos e formação de exsudato purulento.",
        "As estreptolisinas O e S promovem lise celular e contribuem para a destruição dos tecidos infectados.",
        "A estreptoquinase, a hialuronidase e as DNases facilitam a disseminação pelos tecidos ao degradarem fibrina, matriz extracelular e NETs.",
        "As exotoxinas pirogênicas atuam como superantígenos, desencadeando intensa liberação de citocinas e podendo causar escarlatina ou síndrome do choque tóxico estreptocócico.",
        "Na fasciíte necrotizante, a rápida disseminação pelos planos fasciais associada à intensa destruição tecidual resulta em extensa necrose e elevada mortalidade.",
        "Após a eliminação da bactéria, podem surgir complicações imunológicas: na febre reumática ocorre reação cruzada entre anticorpos contra a proteína M e tecidos do hospedeiro; na glomerulonefrite pós-estreptocócica ocorre deposição de imunocomplexos nos glomérulos renais."
      ],
      "Órgãos e células afetados": [
        "Acomete principalmente orofaringe, amígdalas, pele, tecido subcutâneo e vasos linfáticos superficiais.",
        "Nas formas invasivas pode disseminar-se para fáscias, músculos, corrente sanguínea, pulmões, coração, rins e praticamente qualquer órgão.",
        "Interage diretamente com células epiteliais, células endoteliais e componentes da matriz extracelular durante a colonização e invasão.",
        "Os principais efetores da resposta imune são neutrófilos, macrófagos, células dendríticas e linfócitos Th17.",
        "Nas complicações imunológicas há acometimento secundário de válvulas cardíacas, miocárdio, articulações, sistema nervoso central e glomérulos renais."
      ],
      "Doenças associadas": [
        "Faringite estreptocócica: principal causa bacteriana de faringite aguda, importante pelo risco de febre reumática quando não tratada.",
        "Escarlatina: manifestação toxigênica caracterizada por exantema difuso, língua em morango e descamação cutânea.",
        "Impetigo: infecção superficial da pele caracterizada por vesículas e crostas melicéricas, predominando em crianças.",
        "Erisipela: infecção da derme superficial e vasos linfáticos, produzindo placa eritematosa bem delimitada.",
        "Celulite: infecção da derme profunda e tecido subcutâneo com limites pouco definidos.",
        "Fasciíte necrotizante: infecção rapidamente progressiva dos planos fasciais, associada à extensa necrose e elevada mortalidade.",
        "Síndrome do choque tóxico estreptocócico: doença sistêmica mediada por superantígenos, com hipotensão e falência de múltiplos órgãos.",
        "Linfangite.",
        "Bacteremia e sepse.",
        "Febre reumática.",
        "Glomerulonefrite pós-estreptocócica."
      ],
      "Manifestações clínicas": [
        "As manifestações clínicas variam conforme o local acometido, a produção de toxinas e a resposta imunológica do hospedeiro.",
        "Faringite: febre, odinofagia intensa, hiperemia faríngea, exsudato amigdaliano, petéquias em palato e linfadenite cervical anterior dolorosa.",
        "Escarlatina: exantema puntiforme difuso, língua em morango, palidez perioral e descamação cutânea tardia.",
        "Infecções cutâneas: vesículas, pústulas, crostas melicéricas, placas eritematosas dolorosas, edema e calor local.",
        "Fasciíte necrotizante: dor intensa desproporcional ao exame físico, edema rapidamente progressivo, bolhas hemorrágicas, necrose cutânea e rápida evolução para choque séptico.",
        "Síndrome do choque tóxico estreptocócico: hipotensão, insuficiência renal aguda, coagulopatia, lesão hepática, síndrome da angústia respiratória aguda e falência múltipla de órgãos.",
        "Febre reumática: cardite, poliartrite migratória, coreia de Sydenham, nódulos subcutâneos e eritema marginado.",
        "Glomerulonefrite pós-estreptocócica: hematúria, edema, hipertensão arterial e redução da função renal."
      ],
      "Achados para suspeita diagnóstica": [
        "Faringite aguda com febre, exsudato amigdaliano e ausência de tosse.",
        "Coco Gram-positivo em cadeias.",
        "β-hemólise em ágar sangue.",
        "Catalase negativa.",
        "Grupo A de Lancefield.",
        "Sensibilidade à bacitracina.",
        "Petéquias em palato e adenite cervical anterior dolorosa.",
        "Língua em morango e exantema escarlatiniforme.",
        "Erisipela com placa eritematosa brilhante e bem delimitada.",
        "Dor intensa desproporcional ao exame físico sugerindo fasciíte necrotizante.",
        "Choque rapidamente progressivo associado à infecção de partes moles.",
        "História recente de faringite antes do aparecimento de febre reumática.",
        "Hematúria e edema após infecção estreptocócica recente."
      ],
      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, exames microbiológicos e investigação das possíveis complicações imunológicas.",
        "A coloração de Gram demonstra cocos Gram-positivos dispostos em cadeias.",
        "A cultura em ágar sangue evidencia β-hemólise completa, característica do S. pyogenes.",
        "O teste da catalase negativo diferencia Streptococcus de Staphylococcus.",
        "A identificação do grupo A de Lancefield ou métodos automatizados confirmam a espécie.",
        "O teste rápido para detecção de antígeno estreptocócico (RADT) apresenta alta especificidade e auxilia no diagnóstico da faringite aguda.",
        "Em crianças, um teste rápido negativo deve ser confirmado por cultura devido à menor sensibilidade do exame.",
        "A cultura da orofaringe permanece o padrão-ouro para confirmação da faringite estreptocócica.",
        "Nas infecções invasivas devem ser realizadas hemoculturas e culturas de tecidos profundos ou secreções, conforme o foco infeccioso.",
        "Exames de imagem, como tomografia ou ressonância magnética, auxiliam na avaliação da fasciíte necrotizante e outras infecções profundas.",
        "A febre reumática é diagnosticada pelos critérios de Jones associados à evidência de infecção estreptocócica prévia.",
        "A glomerulonefrite pós-estreptocócica é confirmada pela associação entre história clínica, consumo de complemento e sorologia para infecção recente.",
        {
          "Sorologia": {
            "ASLO": "Detecta anticorpos contra estreptolisina O. Eleva-se principalmente após faringite estreptocócica e auxilia no diagnóstico retrospectivo da febre reumática.",
            "Anti-DNase B": "Detecta anticorpos contra DNase B. Eleva-se após infecções faríngeas e cutâneas, sendo especialmente útil na investigação da glomerulonefrite pós-estreptocócica.",
            "Outros anticorpos": "Anti-hialuronidase e anti-estreptoquinase podem complementar a investigação em situações específicas."
          }
        }
      ],
      "Achados histológicos": [
        "Faringite: infiltrado inflamatório predominantemente neutrofílico envolvendo epitélio e tecido linfoide das amígdalas, frequentemente associado a exsudato fibrinopurulento.",
        "Impetigo: vesículas ou pústulas intraepidérmicas preenchidas por neutrófilos, fibrina e numerosas bactérias.",
        "Erisipela: infiltrado neutrofílico na derme superficial associado a edema e dilatação dos vasos linfáticos.",
        "Celulite: inflamação neutrofílica difusa acometendo derme profunda e tecido celular subcutâneo.",
        "Fasciíte necrotizante: extensa necrose fascial, trombose de pequenos vasos e edema intenso, com relativamente poucas bactérias visíveis nas fases iniciais.",
        "Endocardite: vegetações constituídas por fibrina, plaquetas, neutrófilos e colônias bacterianas.",
        "Febre reumática: nódulos de Aschoff contendo linfócitos T, plasmócitos e macrófagos ativados (células de Anitschkow).",
        "Glomerulonefrite pós-estreptocócica: glomérulos difusamente hipercelulares com proliferação endocapilar, infiltrado neutrofílico e depósitos granulares de IgG e C3."
      ],
      "Lâminas clássicas": [
        "Ágar sangue demonstrando β-hemólise completa ao redor das colônias de S. pyogenes.",
        "Coloração de Gram mostrando cocos Gram-positivos organizados em cadeias.",
        "Amígdala com exsudato purulento rico em neutrófilos na faringite estreptocócica.",
        "Pele com infiltrado neutrofílico superficial e dilatação linfática na erisipela.",
        "Fáscia profunda com extensa necrose na fasciíte necrotizante.",
        "Vegetação valvar contendo fibrina e colônias bacterianas na endocardite.",
        "Nódulo de Aschoff no miocárdio na febre reumática.",
        "Glomérulo hipercelular com depósitos granulares de IgG e C3 na glomerulonefrite pós-estreptocócica."
      ],
      "Alterações laboratoriais": [
        "Leucocitose com neutrofilia: reflete intensa resposta inflamatória contra bactéria extracelular.",
        "Desvio à esquerda: indica aumento da produção medular de neutrófilos durante infecção aguda.",
        "PCR elevada: proteína de fase aguda produzida principalmente em resposta à IL-6.",
        "VHS elevada: acompanha o aumento das proteínas de fase aguda e a atividade inflamatória.",
        "ASLO elevada: evidencia infecção recente por cepas produtoras de estreptolisina O, sendo útil principalmente na febre reumática.",
        "Anti-DNase B elevada: sugere infecção estreptocócica recente, especialmente após impetigo.",
        "Hemoculturas positivas: confirmam bacteremia nas formas invasivas.",
        "Redução do complemento C3: característica da glomerulonefrite pós-estreptocócica devido ao consumo por imunocomplexos.",
        "Proteinúria e hematúria: refletem lesão glomerular na glomerulonefrite pós-estreptocócica.",
        "Elevação de ureia e creatinina: indicam comprometimento da função renal.",
        "Lactato elevado: sugere hipoperfusão tecidual em pacientes com choque séptico.",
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
      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_coco_gram_positivo.png"
        }
      ],
      "Imunologia detalhada": [
        "A resposta imune inicia-se quando peptidoglicano e ácido lipoteicoico da parede bacteriana são reconhecidos por receptores da imunidade inata, principalmente TLR2.",
        "Macrófagos e células dendríticas liberam IL-1β, TNF-α, IL-6 e CXCL8 (IL-8), promovendo vasodilatação, aumento da permeabilidade vascular e intenso recrutamento de neutrófilos.",
        "Os neutrófilos constituem a principal defesa contra S. pyogenes, realizando fagocitose, burst oxidativo e formação de NETs (Neutrophil Extracellular Traps).",
        "O sistema complemento promove opsonização por C3b, recrutamento inflamatório por C3a e C5a e facilita a fagocitose das bactérias.",
        "Células dendríticas apresentam antígenos bacterianos aos linfócitos T CD4+, favorecendo principalmente a diferenciação para o perfil Th17.",
        "As células Th17 produzem IL-17, aumentando a produção e o recrutamento de neutrófilos, e IL-22, que reforça a barreira epitelial e estimula a produção de peptídeos antimicrobianos.",
        "Os linfócitos B produzem principalmente IgG, promovendo opsonização, neutralização de toxinas e ativação da via clássica do complemento.",
        "Na febre reumática ocorre resposta autoimune por mimetismo molecular entre a proteína M e proteínas do hospedeiro, especialmente do coração, articulações e sistema nervoso central.",
        "Na glomerulonefrite pós-estreptocócica ocorre deposição de imunocomplexos contendo antígenos estreptocócicos, IgG e complemento nos glomérulos, desencadeando inflamação renal."
      ],
      "Evasão imune": [
        "A proteína M liga-se ao fator H do complemento, reduzindo a deposição de C3b e dificultando a opsonização e a fagocitose. Também reduz a aderência dos neutrófilos à superfície bacteriana.",
        "A cápsula de ácido hialurônico promove mimetismo molecular por apresentar composição semelhante ao tecido conjuntivo humano, dificultando o reconhecimento imunológico.",
        "A C5a-peptidase degrada C5a do complemento, diminuindo o recrutamento de neutrófilos para o foco infeccioso.",
        "As DNases degradam as NETs produzidas pelos neutrófilos, permitindo o escape das armadilhas extracelulares.",
        "As estreptolisinas O e S promovem lise de neutrófilos, macrófagos e outras células do sistema imune, reduzindo a eficiência da resposta local.",
        "A estreptoquinase e a hialuronidase facilitam rápida disseminação pelos tecidos antes que a resposta inflamatória consiga conter a infecção.",
        "Os superantígenos estreptocócicos ativam grande número de linfócitos T de forma inespecífica, desencadeando intensa liberação de citocinas que favorece dano ao hospedeiro sem eliminar eficientemente a bactéria.",
        "A elevada variabilidade antigênica da proteína M dificulta o desenvolvimento de imunidade protetora duradoura, permitindo reinfecções por diferentes sorotipos."
      ],
      "Vigilância": [
        "S. pyogenes é um importante agente de infecções comunitárias e de surtos em ambientes com contato próximo, como escolas, creches, quartéis e instituições de longa permanência.",
        "A vigilância concentra-se na identificação precoce de surtos de faringite estreptocócica, escarlatina e doença invasiva pelo estreptococo do grupo A.",
        "Casos de fasciíte necrotizante, síndrome do choque tóxico estreptocócico e outras formas invasivas devem ser prontamente reconhecidos devido à elevada morbimortalidade.",
        "O monitoramento epidemiológico auxilia na detecção de cepas hipervirulentas e na avaliação do perfil regional de resistência aos macrolídeos.",
        "Programas de stewardship antimicrobiano contribuem para o uso racional de antibióticos e para a redução da seleção de cepas resistentes."
      ],
      "Prevenção e controle": [
        "O diagnóstico precoce e o tratamento adequado da faringite estreptocócica são as principais medidas para prevenir a febre reumática.",
        "Pacientes com faringite devem permanecer afastados de atividades escolares ou laborais até pelo menos 24 horas após o início da antibioticoterapia.",
        "A higienização frequente das mãos e a etiqueta respiratória reduzem significativamente a transmissão por gotículas.",
        "Objetos de uso compartilhado devem ser higienizados durante surtos em ambientes coletivos.",
        "O tratamento adequado das infecções cutâneas reduz o risco de disseminação bacteriana e de glomerulonefrite pós-estreptocócica.",
        "Na fasciíte necrotizante, o reconhecimento precoce e o desbridamento cirúrgico imediato são fundamentais para reduzir a mortalidade.",
        "Pacientes com doença invasiva devem ser monitorados quanto ao desenvolvimento de choque séptico e falência de múltiplos órgãos.",
        "Não existe vacina aprovada para prevenção das infecções por S. pyogenes devido à grande variabilidade antigênica da proteína M.",
        "Pacientes com antecedente de febre reumática devem receber profilaxia secundária prolongada com penicilina benzatina para prevenir recorrências."
      ],
      "Tratamento": [
        "A penicilina permanece o tratamento de escolha para praticamente todas as infecções causadas por S. pyogenes, pois não há resistência clínica significativa descrita.",
        "Na faringite estreptocócica, utilizam-se penicilina benzatina em dose única intramuscular ou penicilina V/amoxicilina por via oral durante 10 dias.",
        "Pacientes alérgicos à penicilina podem receber macrolídeos ou clindamicina, conforme o perfil local de resistência.",
        "A escarlatina recebe o mesmo tratamento da faringite, por representar manifestação toxigênica da mesma infecção.",
        "Erisipela e celulite leves podem ser tratadas com penicilinas ou cefalosporinas de primeira geração.",
        "As infecções invasivas exigem antibioticoterapia intravenosa, geralmente com penicilina cristalina em altas doses.",
        "Na fasciíte necrotizante e na síndrome do choque tóxico estreptocócico recomenda-se a associação entre penicilina cristalina e clindamicina.",
        "A clindamicina reduz rapidamente a produção de exotoxinas e mantém atividade mesmo durante fases de baixo crescimento bacteriano.",
        "A fasciíte necrotizante exige desbridamento cirúrgico amplo e repetido associado ao tratamento antimicrobiano.",
        "A síndrome do choque tóxico estreptocócico requer suporte intensivo, controle do foco infeccioso e tratamento da disfunção orgânica.",
        "Na febre reumática, além da erradicação da bactéria, utiliza-se tratamento anti-inflamatório e profilaxia secundária prolongada com penicilina benzatina.",
        "Na glomerulonefrite pós-estreptocócica, o tratamento é predominantemente de suporte, incluindo controle do edema, da hipertensão arterial e da função renal."
      ],
      "Resistência medicamentosa": [
        "S. pyogenes permanece universalmente sensível à penicilina desde sua introdução na prática clínica.",
        "Até o momento não há evidência consistente de resistência clínica mediada por alterações das proteínas ligadoras de penicilina (PBPs).",
        "A resistência aos macrolídeos pode ocorrer por metilação do RNA ribossômico (genes erm) ou por bombas de efluxo (genes mef), variando conforme a região geográfica.",
        "Também existem cepas resistentes à clindamicina, principalmente associadas ao fenótipo MLSB induzível.",
        "O uso racional de antimicrobianos é importante para limitar a disseminação de cepas resistentes aos macrolídeos e outros antibióticos alternativos.",
        "Como não existe resistência clínica significativa à penicilina, esse antibiótico permanece como terapia de primeira linha para as infecções por S. pyogenes."
      ],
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
      "Identificação": [
        "Streptococcus agalactiae é o estreptococo β-hemolítico do grupo B de Lancefield (EGB/GBS). Coloniza frequentemente o trato gastrointestinal e genital feminino de forma assintomática, mas constitui a principal causa de sepse, pneumonia e meningite neonatal.",
        "Além da doença neonatal, pode causar infecções invasivas em gestantes, idosos e indivíduos com doenças crônicas ou imunossupressão.",
        "Sua importância clínica está relacionada principalmente à transmissão vertical durante o parto e à elevada morbimortalidade das infecções neonatais.",
        {
          "tipo": "imagem",
          "src": "assets/Staphylococcus_vs_Streptococcus.png",
        }
      ],
      "Agente etiológico": [
        "Streptococcus agalactiae pertence à família Streptococcaceae.",
        "É um coco Gram-positivo disposto em cadeias, catalase negativo, β-hemolítico e classificado no grupo B de Lancefield pela presença do carboidrato C específico em sua parede celular.",
        "Também é conhecido como GBS (Group B Streptococcus) ou EGB (Estreptococo β-hemolítico do Grupo B).",
      ],
      "Características microbiológicas": [
        "Coco Gram-positivo.",
        "Disposição em cadeias.",
        "Catalase negativo.",
        "β-hemolítico em ágar sangue.",
        "Grupo B de Lancefield.",
        "Anaeróbio facultativo.",
        "Não esporulado.",
        "Imóvel.",
        "Teste CAMP positivo.",
        "Hidrólise do hipurato positiva.",
        "Coloniza naturalmente o trato gastrointestinal e o trato genital feminino.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png",
        }
      ],
      "Estruturas importantes": [
        "Parede celular rica em peptidoglicano e ácido lipoteicoico, responsáveis pela integridade estrutural e ativação inicial da resposta inflamatória.",
        "Carboidrato C do grupo B, utilizado na classificação de Lancefield.",
        "Cápsula polissacarídica rica em ácido siálico, principal estrutura relacionada à virulência.",
        "Proteínas de superfície que promovem aderência ao epitélio vaginal, intestinal e respiratório.",
        "Pili envolvidos na adesão, colonização persistente e formação de biofilme.",
        "β-hemolisina/citolisina, toxina com atividade citotóxica sobre células epiteliais, endoteliais e fagócitos."
      ],
      "Principais fatores de virulência": [
        "A cápsula polissacarídica rica em ácido siálico constitui o principal fator de virulência, reduzindo a ativação do complemento e dificultando a fagocitose.",
        "As proteínas de adesão promovem colonização eficiente do epitélio vaginal, intestinal e respiratório, favorecendo a transmissão vertical.",
        "Os pili aumentam a aderência às mucosas, a persistência da colonização e a formação de biofilme.",
        "A β-hemolisina/citolisina provoca lesão de células epiteliais, endoteliais e fagócitos, facilitando invasão tecidual.",
        "Proteases e outras enzimas extracelulares favorecem a disseminação pelos tecidos.",
        "A elevada capacidade de sobreviver na corrente sanguínea permite bacteremia e disseminação hematogênica para pulmões, meninges e outros órgãos, especialmente em recém-nascidos.",
        "A colonização persistente do trato genital materno aumenta o risco de transmissão durante o trabalho de parto."
      ],
      "Formas de infecção": [
        "A maioria dos adultos permanece colonizada de forma assintomática no trato gastrointestinal e/ou genital.",
        "A principal forma de transmissão ocorre verticalmente durante o trabalho de parto ou após a ruptura das membranas ovulares, quando o recém-nascido entra em contato com secreções vaginais colonizadas.",
        "Menos frequentemente, pode ocorrer transmissão ascendente durante a gestação, favorecendo corioamnionite, infecção fetal e parto prematuro.",
        "Em adultos, as infecções geralmente resultam da translocação da microbiota colonizante ou de infecções oportunistas em indivíduos com fatores predisponentes."
      ],
      "Epidemiologia e fatores de risco": [
        "Colonização vaginal ou retal ocorre em aproximadamente 15–30% das gestantes.",
        "Prematuridade.",
        "Ruptura de membranas superior a 18 horas.",
        "Febre intraparto.",
        "Corioamnionite.",
        "Bacteriúria por S. agalactiae durante a gestação.",
        "História prévia de recém-nascido com doença invasiva por EGB.",
        "Ausência de profilaxia antibiótica intraparto quando indicada.",
        "Diabetes mellitus.",
        "Idade avançada.",
        "Neoplasias, hepatopatias e outras doenças crônicas.",
        "Imunossupressão."
      ],
      "Ciclo de vida": [
        "A bactéria coloniza inicialmente o trato gastrointestinal, considerado seu principal reservatório natural.",
        "A partir do intestino pode colonizar o períneo e o trato genital feminino, geralmente sem provocar sintomas.",
        "Durante o parto, o recém-nascido entra em contato com secreções maternas colonizadas e adquire a bactéria na pele, trato respiratório e trato gastrointestinal.",
        "Após aderir ao epitélio neonatal, multiplica-se localmente utilizando proteínas de adesão e pili.",
        "Nos recém-nascidos suscetíveis, principalmente prematuros, ocorre invasão da corrente sanguínea, produzindo sepse neonatal.",
        "A disseminação hematogênica permite acometimento pulmonar, meninges e outros órgãos.",
        "Nos adultos, a infecção geralmente permanece localizada ou evolui para doença invasiva quando existem condições predisponentes.",
        "A resolução depende da resposta imune do hospedeiro, da presença de anticorpos específicos e do tratamento antimicrobiano adequado."
      ],
      "Patogênese": [
        "A infecção inicia-se com a adesão da bactéria ao epitélio vaginal, intestinal ou respiratório por meio de proteínas de superfície e pili.",
        "Após a colonização, ocorre multiplicação local acompanhada da produção de fatores de virulência que favorecem persistência e invasão tecidual.",
        "A cápsula rica em ácido siálico reduz a deposição de complemento e dificulta a fagocitose pelos neutrófilos.",
        "A β-hemolisina/citolisina provoca lesão das células epiteliais e endoteliais, facilitando a invasão dos tecidos e da corrente sanguínea.",
        "Nos recém-nascidos, a imaturidade da resposta imune, a menor atividade do complemento e a baixa concentração de anticorpos maternos específicos favorecem bacteremia precoce.",
        "Após atingir a circulação, a bactéria pode disseminar-se para pulmões, meninges e outros órgãos, produzindo pneumonia, meningite e sepse neonatal.",
        "Nos adultos, o mecanismo patogênico é semelhante, porém a doença invasiva geralmente depende da presença de doenças de base que comprometam as defesas do hospedeiro."
      ],
      "Órgãos e células afetados": [
        "Coloniza principalmente o trato gastrointestinal e o trato genital feminino.",
        "Nos recém-nascidos acomete preferencialmente pulmões, corrente sanguínea, meninges e, menos frequentemente, ossos e articulações.",
        "Em adultos pode infectar trato urinário, pele, partes moles, ossos, articulações, válvulas cardíacas e corrente sanguínea.",
        "Interage diretamente com células epiteliais, células endoteliais e componentes da matriz extracelular durante a colonização e invasão.",
        "Os principais efetores da resposta imune são neutrófilos, macrófagos, complemento e anticorpos IgG, especialmente os anticorpos maternos transferidos pela placenta."
      ],
      "Doenças associadas": [
        "Sepse neonatal precoce: principal manifestação clínica, adquirida durante o parto e iniciando geralmente nas primeiras 24–48 horas de vida.",
        "Sepse neonatal tardia: ocorre após a primeira semana de vida, frequentemente associada à colonização persistente ou transmissão horizontal.",
        "Pneumonia neonatal: importante causa de insuficiência respiratória nas primeiras horas de vida.",
        "Meningite neonatal: principal manifestação tardia, podendo evoluir com sequelas neurológicas permanentes.",
        "Corioamnionite.",
        "Endometrite puerperal.",
        "Infecção do trato urinário na gestação.",
        "Bacteremia em adultos.",
        "Infecção de pele e partes moles.",
        "Artrite séptica.",
        "Osteomielite.",
        "Endocardite infecciosa."
      ],
      "Manifestações clínicas": [
        "As manifestações variam conforme a idade e o estado imunológico do hospedeiro.",
        "Sepse neonatal precoce: desconforto respiratório, letargia, hipotonia, dificuldade para mamar, instabilidade térmica, apneia, hipotensão e choque.",
        "Pneumonia neonatal: taquipneia, gemência, retrações intercostais, cianose e insuficiência respiratória precoce.",
        "Meningite neonatal: irritabilidade, recusa alimentar, abaulamento de fontanela, convulsões, alteração do nível de consciência e sepse.",
        "Corioamnionite: febre materna, dor uterina, líquido amniótico fétido e taquicardia fetal.",
        "Endometrite puerperal: febre, dor abdominal, subinvolução uterina e secreção uterina fétida.",
        "Infecção urinária na gestação: disúria, polaciúria, urgência urinária ou bacteriúria assintomática.",
        "Adultos: bacteremia, celulite, artrite séptica, osteomielite e endocardite, principalmente em idosos ou imunossuprimidos."
      ],
      "Achados para suspeita diagnóstica": [
        "Recém-nascido com sepse nas primeiras 48 horas de vida.",
        "Prematuro com desconforto respiratório logo após o nascimento.",
        "Gestante colonizada por estreptococo do grupo B.",
        "Ruptura prolongada de membranas (>18 horas).",
        "Febre intraparto ou corioamnionite.",
        "Bacteriúria por S. agalactiae durante a gestação.",
        "História prévia de recém-nascido com doença invasiva por EGB.",
        "Coco Gram-positivo em cadeias.",
        "Grupo B de Lancefield.",
        "Teste CAMP positivo.",
        "Hidrólise do hipurato positiva."
      ],
      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, exames microbiológicos e fatores de risco maternos ou neonatais.",
        "A coloração de Gram demonstra cocos Gram-positivos organizados em cadeias.",
        "A cultura permanece como padrão-ouro para identificação da bactéria em sangue, líquor, urina, secreções vaginais, placenta e outros materiais clínicos.",
        "O rastreamento universal da colonização materna é realizado por cultura de swab vaginal e retal entre 35 e 37 semanas de gestação.",
        "Bacteriúria por S. agalactiae em qualquer momento da gestação indica colonização intensa e constitui indicação de profilaxia intraparto.",
        "O teste CAMP positivo e a hidrólise do hipurato auxiliam na identificação laboratorial da espécie.",
        "Hemoculturas são fundamentais na investigação da sepse neonatal e das infecções invasivas em adultos.",
        "Na meningite neonatal, o líquor apresenta pleocitose neutrofílica, hiperproteinorraquia, hipoglicorraquia e cultura positiva.",
        "Métodos moleculares, como PCR, podem ser utilizados quando há necessidade de diagnóstico rápido ou culturas negativas.",
        "Radiografia de tórax auxilia na investigação da pneumonia neonatal.",
        "Ecocardiografia é indicada quando houver suspeita de endocardite.",
      ],
      "Achados histológicos": [
        "Pulmões: infiltrado neutrofílico difuso preenchendo os alvéolos, edema intersticial e áreas de consolidação na pneumonia neonatal.",
        "Meninges: intenso infiltrado neutrofílico nas leptomeninges associado a congestão vascular e edema cerebral na meningite.",
        "Placenta: corioamnionite aguda caracterizada por infiltrado neutrofílico nas membranas ovulares.",
        "Cordão umbilical: funisite com infiltrado neutrofílico ao redor dos vasos umbilicais.",
        "Pele e partes moles: infiltrado neutrofílico difuso associado a necrose variável nas infecções invasivas.",
        "Endocárdio: vegetações compostas por fibrina, plaquetas, neutrófilos e colônias bacterianas.",
        "Os achados refletem inflamação supurativa aguda, sem alterações histológicas exclusivas de S. agalactiae."
      ],
      "Lâminas clássicas": [
        "Coloração de Gram mostrando cocos Gram-positivos organizados em cadeias.",
        "Ágar sangue demonstrando β-hemólise.",
        "Teste CAMP positivo com intensificação da hemólise próxima ao S. aureus.",
        "Placenta com corioamnionite aguda.",
        "Pulmão neonatal com pneumonia supurativa difusa.",
        "Meninges com intenso infiltrado neutrofílico na meningite neonatal.",
        "Vegetação valvar contendo fibrina e colônias bacterianas na endocardite."
      ],
      "Alterações laboratoriais": [
        "Hemoculturas positivas: confirmam bacteremia e sepse neonatal ou infecção invasiva em adultos.",
        "Cultura positiva de sangue, líquor, urina, placenta ou secreções confirma o agente etiológico conforme o foco infeccioso.",
        "Leucocitose ou leucopenia: podem ocorrer na sepse neonatal, refletindo resposta inflamatória sistêmica.",
        "Neutrofilia com desvio à esquerda: sugere infecção bacteriana aguda.",
        "PCR elevada: proteína de fase aguda útil na investigação e acompanhamento da resposta ao tratamento.",
        "Procalcitonina elevada: marcador de infecção bacteriana sistêmica, especialmente útil na sepse neonatal.",
        "Líquor: pleocitose neutrofílica, hiperproteinorraquia, hipoglicorraquia e cultura positiva na meningite.",
        "Bacteriúria por S. agalactiae durante a gestação: indica colonização intensa e risco aumentado de transmissão neonatal.",
        "Lactato elevado: sugere hipoperfusão tecidual em pacientes com sepse grave ou choque séptico.",
        "Coagulopatia, trombocitopenia e acidose metabólica: podem ocorrer nas formas graves de sepse neonatal."
      ],
      "Complicações": [
        "Sepse neonatal grave.",
        "Choque séptico.",
        "Insuficiência respiratória.",
        "Meningite neonatal.",
        "Convulsões.",
        "Hidrocefalia pós-meningite.",
        "Déficits neurológicos permanentes.",
        "Perda auditiva neurossensorial.",
        "Atraso do desenvolvimento neuropsicomotor.",
        "Falência múltipla de órgãos.",
        "Óbito neonatal.",
        "Corioamnionite.",
        "Parto prematuro.",
        "Endometrite puerperal.",
        "Endocardite, osteomielite e artrite séptica em adultos."
      ],
      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_coco_gram_positivo.png",
        }
      ],
      "Imunologia detalhada": [
        "A resposta imune inicia-se quando peptidoglicano e ácido lipoteicoico da parede bacteriana são reconhecidos por receptores da imunidade inata, principalmente TLR2.",
        "Macrófagos e células dendríticas liberam IL-1β, TNF-α, IL-6 e CXCL8 (IL-8), promovendo recrutamento de neutrófilos para o foco infeccioso.",
        "Os neutrófilos constituem a principal defesa contra S. agalactiae, realizando fagocitose, burst oxidativo e destruição bacteriana.",
        "O sistema complemento promove opsonização por C3b, recrutamento inflamatório por C3a e C5a e facilita a fagocitose das bactérias.",
        "Linfócitos B produzem IgG específica contra os polissacarídeos capsulares, favorecendo opsonização e ativação da via clássica do complemento.",
        "Os anticorpos maternos IgG transferidos pela placenta representam importante mecanismo de proteção do recém-nascido contra doença invasiva.",
        "Recém-nascidos, especialmente prematuros, apresentam menor atividade do complemento, menor reserva de neutrófilos e menor concentração de anticorpos específicos, aumentando a suscetibilidade às formas invasivas.",
        "Após a resolução da infecção, permanecem linfócitos B e T de memória, embora a proteção seja sorotipo-específica devido às diferenças entre os polissacarídeos capsulares."
      ],
      "Evasão imune": [
        "A cápsula polissacarídica rica em ácido siálico constitui o principal mecanismo de evasão imune, reduzindo a deposição de C3b e dificultando a fagocitose.",
        "O ácido siálico da cápsula recruta reguladores do complemento, como o fator H, reduzindo a ativação da via alternativa.",
        "A β-hemolisina/citolisina promove lesão de neutrófilos, macrófagos e células epiteliais, favorecendo disseminação bacteriana.",
        "Os pili favorecem colonização persistente das mucosas e dificultam a eliminação mecânica da bactéria.",
        "A formação de biofilme por algumas cepas aumenta a persistência da colonização e reduz a ação do sistema imune.",
        "A sobrevivência na corrente sanguínea é facilitada pela baixa eficiência da opsonização quando há deficiência de anticorpos específicos, situação comum em recém-nascidos.",
        "A diversidade dos sorotipos capsulares dificulta o desenvolvimento de imunidade protetora universal."
      ],
      "Vigilância": [
        "S. agalactiae é um dos principais agentes monitorados nos programas de saúde materno-infantil devido ao risco de doença neonatal invasiva.",
        "A principal estratégia de vigilância consiste no rastreamento universal da colonização materna entre 35 e 37 semanas de gestação por meio de swab vaginal e retal.",
        "Gestantes com bacteriúria por S. agalactiae ou com antecedente de recém-nascido acometido por doença invasiva devem ser identificadas precocemente por apresentarem indicação automática de profilaxia intraparto.",
        "A vigilância epidemiológica monitora a incidência de sepse, pneumonia e meningite neonatal, além da eficácia das medidas de prevenção.",
        "O acompanhamento do perfil de sensibilidade aos antimicrobianos auxilia na escolha da terapia para pacientes alérgicos à penicilina."
      ],
      "Prevenção e controle": [
        "Realizar rastreamento universal da colonização por EGB entre 35 e 37 semanas de gestação por meio de cultura de swab vaginal e retal.",
        "Administrar profilaxia antibiótica intraparto às gestantes colonizadas ou que apresentem critérios clínicos para profilaxia.",
        "A penicilina G intravenosa permanece o esquema profilático de escolha durante o trabalho de parto.",
        "Na ausência de alergia, ampicilina é alternativa aceitável para profilaxia intraparto.",
        "Recém-nascidos de risco devem permanecer sob observação clínica e investigação laboratorial conforme protocolos neonatais.",
        "O tratamento adequado da bacteriúria por S. agalactiae durante a gestação reduz complicações maternas, embora não elimine a necessidade de profilaxia intraparto.",
        "Atualmente não existe vacina aprovada para uso clínico, embora vacinas conjugadas contra os principais sorotipos estejam em desenvolvimento."
      ],
      "Tratamento": [
        "A penicilina G permanece o tratamento de escolha para praticamente todas as infecções causadas por S. agalactiae.",
        "A ampicilina constitui alternativa equivalente e é amplamente utilizada na sepse neonatal e nas infecções maternas.",
        "Na sepse neonatal, recomenda-se tratamento empírico inicial com ampicilina associada a um aminoglicosídeo, geralmente gentamicina, até a confirmação microbiológica.",
        "Na meningite neonatal, utiliza-se penicilina G ou ampicilina em altas doses por período prolongado, ajustando o esquema conforme culturas e antibiograma.",
        "Cefalosporinas podem ser utilizadas em situações específicas, conforme o perfil clínico e microbiológico.",
        "Pacientes com alergia grave à penicilina podem receber vancomicina quando indicada, especialmente se houver resistência ou impossibilidade de utilizar β-lactâmicos.",
        "O tratamento das infecções invasivas deve ser acompanhado de suporte clínico intensivo quando houver sepse, choque ou insuficiência respiratória."
      ],
      "Resistência medicamentosa": [
        "S. agalactiae permanece amplamente sensível à penicilina e à ampicilina, que continuam sendo os antibióticos de primeira escolha.",
        "Até o momento, não existe resistência clínica significativa aos β-lactâmicos decorrente de alterações importantes das proteínas ligadoras de penicilina (PBPs).",
        "A resistência aos macrolídeos e à clindamicina tem aumentado mundialmente, principalmente por genes erm e mef, devendo ser considerada em pacientes alérgicos à penicilina.",
        "A realização do antibiograma é recomendada quando se pretende utilizar macrolídeos ou clindamicina como alternativas terapêuticas.",
        "O uso racional de antimicrobianos é fundamental para reduzir a seleção e disseminação de cepas resistentes, preservando a elevada sensibilidade aos β-lactâmicos."
      ],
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
      "Identificação": [
        "Streptococcus pneumoniae, conhecido como pneumococo, é um diplococo Gram-positivo encapsulado pertencente ao grupo dos estreptococos α-hemolíticos.",
        "É a principal causa de pneumonia adquirida na comunidade, otite média aguda, sinusite bacteriana e meningite bacteriana em adultos, além de importante agente de bacteremia e sepse.",
        "A cápsula polissacarídica constitui seu principal fator de virulência e determina mais de 100 sorotipos conhecidos, sendo a base das vacinas pneumocócicas atualmente disponíveis.",
        {
          "tipo": "imagem",
          "src": "assets/Staphylococcus_vs_Streptococcus.png",
        }
      ],

      "Agente etiológico": [
        "Streptococcus pneumoniae pertence à família Streptococcaceae.",
        "Apresenta-se como diplococos Gram-positivos em forma de lança, α-hemolíticos, catalase negativos, anaeróbios facultativos e encapsulados.",
        "Também é conhecido como pneumococo, sendo classificado entre os estreptococos α-hemolíticos devido à hemólise parcial observada em ágar sangue."
      ],

      "Características microbiológicas": [
        "Diplococo Gram-positivo em forma de lança.",
        "α-hemolítico em ágar sangue.",
        "Catalase negativo.",
        "Anaeróbio facultativo.",
        "Encapsulado.",
        "Sensível à optoquina.",
        "Solúvel em bile.",
        "Coloniza a nasofaringe como parte da microbiota transitória.",
        "Mais de 100 sorotipos capsulares descritos.",
        "Principal agente de doença pneumocócica invasiva.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png",
        }
      ],

      "Estruturas importantes": [
        "Cápsula polissacarídica, principal estrutura relacionada à virulência e à classificação sorológica.",
        "Parede celular rica em peptidoglicano e ácido teicoico, responsáveis pela integridade estrutural e ativação inicial da resposta inflamatória.",
        "Pneumolisina, exotoxina formadora de poros.",
        "Autolisina (LytA), responsável pela lise controlada da própria bactéria.",
        "Proteínas ligadoras de colina (CBPs), envolvidas na adesão, colonização e interação com o hospedeiro.",
        "Proteínas de adesão ao epitélio respiratório.",
        "IgA1 protease, importante para colonização das mucosas."
      ],

      "Principais fatores de virulência": [
        "A cápsula polissacarídica constitui o principal fator de virulência, impedindo a deposição eficiente de complemento e reduzindo significativamente a fagocitose.",
        "A pneumolisina forma poros na membrana de células epiteliais, endoteliais, células ciliadas e fagócitos, contribuindo para lesão tecidual.",
        "A autolisina promove lise bacteriana, liberando pneumolisina e componentes da parede celular que amplificam a resposta inflamatória.",
        "A IgA1 protease degrada a IgA secretora das mucosas, favorecendo colonização persistente da nasofaringe.",
        "As proteínas de adesão permitem fixação eficiente ao epitélio respiratório, iniciando a colonização.",
        "As proteínas ligadoras de colina favorecem adesão, invasão tecidual e evasão da resposta imune.",
        "A elevada diversidade de sorotipos capsulares dificulta o desenvolvimento de imunidade protetora universal e permite reinfecções por diferentes sorotipos."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente por gotículas respiratórias expelidas por indivíduos colonizados ou infectados.",
        "Após atingir a nasofaringe, o pneumococo pode permanecer como colonizador assintomático ou disseminar-se para estruturas adjacentes, como ouvido médio e seios paranasais.",
        "A microaspiração de secreções colonizadas permite a chegada da bactéria aos alvéolos pulmonares, originando pneumonia.",
        "Nas formas invasivas, a bactéria atravessa barreiras epiteliais, invade a corrente sanguínea e pode disseminar-se para meninges, articulações, endocárdio e outros órgãos."
      ],

      "Epidemiologia e fatores de risco": [
        "Colonização frequente da nasofaringe em crianças pequenas, principal reservatório da bactéria.",
        "Maior incidência durante os meses de inverno e após infecções virais respiratórias.",
        "Idade inferior a 2 anos.",
        "Idosos.",
        "Infecção viral respiratória recente, especialmente influenza.",
        "Tabagismo.",
        "DPOC e outras doenças pulmonares crônicas.",
        "Alcoolismo.",
        "Diabetes mellitus.",
        "Doença renal crônica.",
        "Asplenia anatômica ou funcional, incluindo anemia falciforme.",
        "Imunossupressão, incluindo infecção pelo HIV.",
        "Implante coclear e fístula liquórica, fatores de risco importantes para meningite pneumocócica."
      ],

      "Ciclo de vida": [
        "A transmissão inicia-se por gotículas respiratórias provenientes de indivíduos colonizados ou doentes.",
        "Após alcançar a nasofaringe, a bactéria adere ao epitélio respiratório utilizando proteínas de adesão.",
        "Grande parte dos indivíduos permanece apenas colonizada, sem desenvolver doença clínica.",
        "Quando ocorre redução das defesas do hospedeiro, principalmente após infecções virais respiratórias, inicia-se intensa multiplicação bacteriana.",
        "A partir da nasofaringe, pode disseminar-se localmente para ouvido médio e seios paranasais, causando otite média e sinusite.",
        "A microaspiração permite a chegada do pneumococo aos alvéolos pulmonares, produzindo pneumonia.",
        "Nas formas invasivas, atravessa o epitélio alveolar, invade a corrente sanguínea e dissemina-se para meninges, articulações, endocárdio e outros órgãos.",
        "A eliminação depende principalmente da ação do complemento, de anticorpos anticapsulares e da fagocitose pelos neutrófilos e macrófagos."
      ],

      "Patogênese": [
        "A infecção inicia-se com a adesão do pneumococo ao epitélio respiratório por meio de proteínas de adesão e proteínas ligadoras de colina.",
        "Após a colonização, ocorre multiplicação bacteriana acompanhada da produção de fatores de virulência que favorecem persistência e invasão dos tecidos.",
        "A cápsula polissacarídica reduz a deposição de complemento e dificulta significativamente a fagocitose pelos neutrófilos e macrófagos.",
        "A pneumolisina provoca lesão de células epiteliais ciliadas, células endoteliais e fagócitos, reduzindo o clearance mucociliar e favorecendo disseminação bacteriana.",
        "A autolisina promove lise bacteriana, liberando pneumolisina e componentes da parede celular que intensificam a resposta inflamatória.",
        "Macrófagos alveolares reconhecem componentes da parede bacteriana e desencadeiam intensa resposta inflamatória, promovendo recrutamento maciço de neutrófilos.",
        "O preenchimento dos alvéolos por neutrófilos, fibrina, proteínas plasmáticas e exsudato caracteriza a consolidação lobar típica da pneumonia pneumocócica.",
        "Quando invade a corrente sanguínea, o pneumococo pode produzir bacteremia, sepse e disseminação para meninges, articulações, endocárdio e outros órgãos.",
        "Grande parte da lesão tecidual resulta da intensa resposta inflamatória desencadeada pelo hospedeiro."
      ],

      "Órgãos e células afetados": [
        "Coloniza inicialmente a nasofaringe.",
        "Pode acometer ouvido médio, seios paranasais, pulmões, corrente sanguínea e meninges.",
        "Nas formas invasivas também pode infectar articulações, peritônio, endocárdio e outros órgãos.",
        "Interage diretamente com células epiteliais respiratórias, células ciliadas, células endoteliais e componentes da matriz extracelular.",
        "Os principais efetores da resposta imune são macrófagos alveolares, neutrófilos, células dendríticas, linfócitos B produtores de anticorpos anticapsulares e o sistema complemento.",
        "O baço exerce papel fundamental na remoção de pneumococos encapsulados da circulação sanguínea."
      ],

      "Doenças associadas": [
        "Pneumonia adquirida na comunidade: principal manifestação clínica do pneumococo, caracterizada por consolidação alveolar e elevada frequência de bacteremia.",
        "Otite média aguda: principal causa bacteriana em crianças.",
        "Sinusite bacteriana aguda.",
        "Meningite bacteriana: principal causa de meningite adquirida na comunidade em adultos.",
        "Bacteremia.",
        "Sepse.",
        "Endocardite infecciosa.",
        "Artrite séptica.",
        "Peritonite espontânea, principalmente em pacientes cirróticos.",
        "Mastoidite.",
        "Empiema pleural."
      ],

      "Manifestações clínicas": [
        "As manifestações clínicas variam conforme o sítio da infecção e a presença ou não de doença invasiva.",
        "Pneumonia: febre alta, calafrios, tosse produtiva com escarro purulento ou ferruginoso, dor torácica pleurítica, dispneia e estertores localizados.",
        "Otite média aguda: otalgia, febre, irritabilidade e abaulamento da membrana timpânica.",
        "Sinusite: dor ou pressão facial, obstrução nasal, rinorreia purulenta e febre.",
        "Meningite: febre, cefaleia intensa, rigidez de nuca, fotofobia, vômitos, alteração do nível de consciência e convulsões.",
        "Bacteremia e sepse: febre, calafrios, hipotensão, taquicardia, disfunção orgânica e choque séptico nos casos graves.",
        "Endocardite: febre persistente, sopro cardíaco novo ou agravado e manifestações embólicas.",
        "Artrite séptica: dor intensa, edema, calor local, limitação funcional e derrame articular."
      ],

      "Achados para suspeita diagnóstica": [
        "Diplococos Gram-positivos em forma de lança.",
        "α-hemólise em ágar sangue.",
        "Sensibilidade à optoquina.",
        "Solubilidade em bile.",
        "Pneumonia lobar com início súbito após infecção viral respiratória.",
        "Escarro ferruginoso associado à consolidação pulmonar.",
        "Meningite bacteriana em paciente com pneumonia, otite ou sinusite recente.",
        "Doença invasiva em pacientes esplenectomizados, idosos ou imunossuprimidos.",
        "Otite média recorrente ou sinusite bacteriana em crianças.",
        "Colonização nasofaríngea associada a quadro clínico compatível."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, exames microbiológicos e métodos de imagem, conforme o sítio da infecção.",
        "A coloração de Gram demonstra diplococos Gram-positivos em forma de lança.",
        "A cultura de sangue, líquor, escarro ou outros materiais clínicos permanece como padrão-ouro para confirmação microbiológica.",
        "A sensibilidade à optoquina e a solubilidade em bile auxiliam na diferenciação de S. pneumoniae de outros estreptococos α-hemolíticos.",
        "A detecção do antígeno pneumocócico urinário auxilia principalmente no diagnóstico da pneumonia invasiva em adultos.",
        "Métodos moleculares, como PCR, aumentam a sensibilidade diagnóstica, especialmente após antibioticoterapia prévia.",
        "Na meningite, o líquor apresenta pleocitose neutrofílica, hiperproteinorraquia, hipoglicorraquia e cultura ou PCR positivos.",
        "A radiografia de tórax evidencia consolidação lobar típica na pneumonia pneumocócica.",
        "Tomografia computadorizada pode ser utilizada para investigação de complicações pulmonares, sinusais ou intracranianas.",
        "Hemoculturas são recomendadas nos casos de doença invasiva ou pneumonia grave."
      ],

      "Achados histológicos": [
        "Pulmão: alvéolos preenchidos por neutrófilos, fibrina, hemácias e exsudato proteico, caracterizando pneumonia lobar supurativa.",
        "Pulmão: congestão capilar intensa e espessamento dos septos alveolares durante as fases iniciais da infecção.",
        "Meninges: infiltrado neutrofílico difuso nas leptomeninges associado a edema cerebral e congestão vascular.",
        "Ouvido médio e seios paranasais: infiltrado neutrofílico intenso com exsudato purulento nas cavidades acometidas.",
        "Endocárdio: vegetações compostas por fibrina, plaquetas, neutrófilos e colônias bacterianas na endocardite.",
        "Baço: intensa atividade fagocitária dos macrófagos durante bacteremia, refletindo seu importante papel na eliminação de bactérias encapsuladas.",
        "Os achados histológicos refletem inflamação supurativa aguda, sem alterações exclusivas do pneumococo."
      ],

      "Lâminas clássicas": [
        "Coloração de Gram mostrando diplococos Gram-positivos em forma de lança.",
        "Ágar sangue demonstrando α-hemólise ao redor das colônias.",
        "Teste de sensibilidade à optoquina com halo de inibição.",
        "Teste de solubilidade em bile positivo.",
        "Pulmão com consolidação lobar e alvéolos preenchidos por exsudato neutrofílico.",
        "Leptomeninges com intenso infiltrado neutrofílico na meningite pneumocócica.",
        "Vegetação valvar contendo fibrina e colônias bacterianas na endocardite.",
        "Coloração da cápsula evidenciando halo capsular ao redor dos diplococos (reação de Quellung ou colorações especiais)."
      ],

      "Alterações laboratoriais": [
        "Leucocitose com neutrofilia: reflete intensa resposta inflamatória contra bactéria extracelular.",
        "Desvio à esquerda: indica aumento da produção medular de neutrófilos durante infecção aguda.",
        "PCR elevada: proteína de fase aguda útil para avaliação da atividade inflamatória e resposta ao tratamento.",
        "Procalcitonina elevada: marcador sugestivo de infecção bacteriana sistêmica.",
        "Hemoculturas positivas: confirmam bacteremia nas formas invasivas.",
        "Antígeno pneumocócico urinário positivo: auxilia principalmente no diagnóstico da pneumonia pneumocócica invasiva em adultos.",
        "Líquor: pleocitose neutrofílica, hiperproteinorraquia, hipoglicorraquia e cultura ou PCR positivos na meningite.",
        "Gasometria arterial: pode demonstrar hipoxemia nas pneumonias extensas.",
        "Lactato elevado: sugere hipoperfusão tecidual em pacientes com sepse ou choque séptico.",
        "Coagulopatia e trombocitopenia: podem ocorrer nas formas graves de sepse pneumocócica."
      ],

      "Complicações": [
        "Bacteremia.",
        "Sepse.",
        "Choque séptico.",
        "Insuficiência respiratória aguda.",
        "Empiema pleural.",
        "Abscesso pulmonar (incomum).",
        "Meningite.",
        "Edema cerebral.",
        "Hidrocefalia.",
        "Perda auditiva neurossensorial.",
        "Convulsões e sequelas neurológicas permanentes.",
        "Endocardite infecciosa.",
        "Artrite séptica.",
        "Pericardite.",
        "Falência múltipla de órgãos.",
        "Óbito, especialmente em idosos, esplenectomizados e imunossuprimidos."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_coco_gram_positivo.png",
        }
      ],

      "Imunologia detalhada": [
        "A resposta imune inicia-se quando peptidoglicano, ácido teicoico e pneumolisina são reconhecidos por receptores da imunidade inata, principalmente TLR2.",
        "Macrófagos alveolares representam a primeira linha de defesa, fagocitando bactérias e liberando IL-1β, TNF-α, IL-6 e CXCL8 (IL-8), promovendo intenso recrutamento de neutrófilos.",
        "Os neutrófilos constituem o principal mecanismo efetor contra o pneumococo, realizando fagocitose, burst oxidativo e destruição bacteriana.",
        "O sistema complemento promove opsonização por C3b, recrutamento inflamatório por C3a e C5a e facilita a fagocitose das bactérias encapsuladas.",
        "Células dendríticas apresentam antígenos aos linfócitos T CD4+, estimulando principalmente resposta Th17, importante para recrutamento de neutrófilos e proteção das mucosas respiratórias.",
        "Linfócitos B produzem anticorpos IgG específicos contra os polissacarídeos capsulares, promovendo intensa opsonização e ativação da via clássica do complemento.",
        "O baço exerce papel essencial na remoção de pneumococos opsonizados da circulação sanguínea, motivo pelo qual pacientes asplênicos apresentam elevado risco de doença pneumocócica invasiva.",
        "Após a resolução da infecção permanecem linfócitos B e T de memória, embora a proteção seja sorotipo-específica devido à grande diversidade capsular."
      ],

      "Evasão imune": [
        "A cápsula polissacarídica constitui o principal mecanismo de evasão imune, reduzindo a deposição de C3b e dificultando significativamente a fagocitose.",
        "A grande diversidade de sorotipos capsulares permite reinfecções e reduz a proteção cruzada entre diferentes cepas.",
        "A IgA1 protease degrada a IgA secretora das mucosas, favorecendo colonização persistente da nasofaringe.",
        "A pneumolisina lesiona macrófagos, neutrófilos, células ciliadas e células epiteliais, reduzindo a eficiência da resposta imune local.",
        "As proteínas ligadoras de colina favorecem adesão ao epitélio, invasão dos tecidos e interferem na ação do complemento.",
        "A autolisina promove lise bacteriana controlada, liberando pneumolisina e outros componentes que intensificam a inflamação e favorecem disseminação da infecção.",
        "A formação de microcolônias e biofilme durante a colonização da nasofaringe favorece persistência e transmissão da bactéria."
      ],

      "Vigilância": [
        "S. pneumoniae é monitorado devido à elevada incidência de pneumonia, meningite e doença pneumocócica invasiva.",
        "A vigilância epidemiológica acompanha a distribuição dos sorotipos circulantes e o impacto dos programas de vacinação.",
        "Casos de meningite pneumocócica e doença pneumocócica invasiva são importantes indicadores de vigilância em diversos sistemas de saúde.",
        "O monitoramento do perfil local de resistência antimicrobiana orienta a escolha do tratamento empírico das infecções graves.",
        "Programas de stewardship antimicrobiano contribuem para reduzir a seleção de cepas resistentes."
      ],

      "Prevenção e controle": [
        "A vacinação é a principal medida de prevenção das doenças pneumocócicas.",
        "As vacinas pneumocócicas conjugadas (PCV) são recomendadas para crianças, idosos e indivíduos com condições de risco.",
        "A vacina polissacarídica (PPSV23) amplia a cobertura contra sorotipos adicionais em grupos selecionados.",
        "A vacinação é especialmente indicada para pacientes com asplenia, imunossupressão, doença renal crônica, doença pulmonar crônica e outras condições predisponentes.",
        "A vacinação contra influenza reduz o risco de pneumonia pneumocócica secundária.",
        "Higienização das mãos e etiqueta respiratória reduzem a transmissão por gotículas.",
        "Cessação do tabagismo diminui significativamente o risco de doença pneumocócica invasiva."
      ],

      "Tratamento": [
        "O tratamento depende do sítio da infecção, da gravidade do quadro e do perfil local de resistência antimicrobiana.",
        "Cepas sensíveis podem ser tratadas com penicilina G ou amoxicilina.",
        "Na pneumonia adquirida na comunidade, a amoxicilina permanece uma das principais opções terapêuticas.",
        "Nas infecções graves, como meningite ou sepse, recomenda-se tratamento empírico com ceftriaxona ou cefotaxima associadas à vancomicina até a disponibilidade do antibiograma.",
        "A dexametasona administrada antes ou junto da primeira dose de antibiótico reduz sequelas neurológicas na meningite pneumocócica.",
        "O tratamento deve ser ajustado após identificação microbiológica e perfil de sensibilidade da cepa.",
        "Pacientes com sepse ou insuficiência respiratória necessitam de suporte intensivo associado à antibioticoterapia."
      ],

      "Resistência medicamentosa": [
        "A resistência à penicilina ocorre principalmente por alterações nas proteínas ligadoras de penicilina (PBPs), reduzindo a afinidade pelos antibióticos β-lactâmicos.",
        "Diferentemente de Staphylococcus aureus, S. pneumoniae não produz β-lactamase como principal mecanismo de resistência.",
        "Também podem ocorrer resistência a macrolídeos por metilação do RNA ribossômico (genes erm) ou bombas de efluxo (genes mef).",
        "A resistência às tetraciclinas geralmente decorre da aquisição do gene tetM.",
        "A resistência às fluoroquinolonas resulta principalmente de mutações em DNA girase e topoisomerase IV.",
        "O antibiograma é fundamental para orientar o tratamento das infecções invasivas.",
        "O uso racional de antimicrobianos e a vacinação contribuem para reduzir a circulação de cepas resistentes."
      ],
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
      "Identificação": [
        "Os estreptococos do grupo Viridans constituem um grupo heterogêneo de cocos Gram-positivos que fazem parte da microbiota normal da cavidade oral, trato respiratório superior, trato gastrointestinal e trato genital feminino.",
        "Apresentam baixa virulência em indivíduos saudáveis, porém são importantes agentes de cárie dentária, endocardite infecciosa subaguda e abscessos profundos após episódios de bacteremia.",
        "A maioria das espécies é α-hemolítica, embora algumas possam ser γ-hemolíticas, e não pertencem à classificação de Lancefield.",
        {
          "tipo": "imagem",
          "src": "assets/Staphylococcus_vs_Streptococcus.png",
        }
      ],

      "Agente etiológico": [
        "O grupo inclui principalmente Streptococcus mutans, Streptococcus sanguinis, Streptococcus mitis, Streptococcus salivarius, Streptococcus anginosus, Streptococcus constellatus e Streptococcus intermedius.",
        "Streptococcus mutans é o principal agente etiológico da cárie dentária.",
        "Streptococcus sanguinis e Streptococcus mitis estão frequentemente associados à endocardite infecciosa subaguda.",
        "O grupo Streptococcus anginosus apresenta maior capacidade de invasão tecidual e formação de abscessos profundos."
      ],

      "Características microbiológicas": [
        "Cocos Gram-positivos.",
        "Dispostos em cadeias.",
        "Catalase negativos.",
        "Predominantemente α-hemolíticos, embora algumas espécies sejam γ-hemolíticas.",
        "Anaeróbios facultativos.",
        "Não encapsulados na maioria das espécies.",
        "Resistentes à optoquina.",
        "Insolúveis em bile.",
        "Integram a microbiota normal da cavidade oral e da orofaringe.",
        "Não pertencem aos grupos de Lancefield.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png",
        }
      ],

      "Estruturas importantes": [
        "Parede celular rica em peptidoglicano e ácido lipoteicoico, responsáveis pela integridade estrutural e ativação inicial da resposta inflamatória.",
        "Proteínas de adesão ao esmalte dentário e à película adquirida, fundamentais para a colonização da superfície dos dentes.",
        "Glucosiltransferases, especialmente em S. mutans, responsáveis pela síntese de glucanos a partir da sacarose.",
        "Glucanos insolúveis que constituem a matriz da placa bacteriana.",
        "Dextranos e outros polissacarídeos extracelulares que favorecem aderência às vegetações cardíacas.",
        "Adesinas capazes de reconhecer fibrina, fibronectina, colágeno e plaquetas durante a endocardite."
      ],

      "Principais fatores de virulência": [
        "O principal fator de virulência é a elevada capacidade de aderir às superfícies dentárias e às válvulas cardíacas previamente lesionadas.",
        "S. mutans produz glucosiltransferases que convertem sacarose em glucanos insolúveis, permitindo a formação e manutenção da placa bacteriana.",
        "A fermentação dos carboidratos gera ácido lático, reduzindo o pH local e promovendo desmineralização do esmalte dentário.",
        "A produção de dextranos facilita a aderência às vegetações compostas por fibrina e plaquetas nas válvulas cardíacas.",
        "Proteínas de adesão promovem ligação eficiente ao esmalte dentário, colágeno, fibronectina e matriz extracelular.",
        "Espécies do grupo Streptococcus anginosus produzem enzimas hidrolíticas que favorecem invasão tecidual e formação de abscessos profundos.",
        "A formação de biofilme aumenta a persistência da colonização, reduz a ação do sistema imune e dificulta a penetração dos antimicrobianos."
      ],

      "Formas de infecção": [
        "Os estreptococos do grupo Viridans fazem parte da microbiota normal da cavidade oral e raramente causam doença na ausência de fatores predisponentes.",
        "Pequenas lesões da mucosa oral, escovação dentária, doença periodontal ou procedimentos odontológicos podem provocar bacteremia transitória.",
        "Após alcançar a corrente sanguínea, podem aderir a válvulas cardíacas previamente lesionadas ou próteses valvares, originando endocardite infecciosa subaguda.",
        "Espécies do grupo Streptococcus anginosus também podem disseminar-se para tecidos profundos, formando abscessos em diferentes órgãos."
      ],

      "Epidemiologia e fatores de risco": [
        "Má higiene oral.",
        "Cárie dentária.",
        "Doença periodontal.",
        "Procedimentos odontológicos invasivos.",
        "Valvopatias prévias.",
        "Próteses valvares.",
        "Cardiopatias congênitas.",
        "História prévia de endocardite infecciosa.",
        "Uso de drogas intravenosas.",
        "Neutropenia.",
        "Imunossupressão.",
        "Neoplasias.",
        "Diabetes mellitus."
      ],

      "Ciclo de vida": [
        "Colonizam precocemente a cavidade oral após o nascimento, tornando-se parte da microbiota normal.",
        "Aderem ao esmalte dentário e à película adquirida por meio de proteínas de superfície.",
        "Na presença de sacarose, especialmente S. mutans produz glucanos insolúveis que permitem a formação da placa bacteriana.",
        "No interior do biofilme ocorre fermentação dos carboidratos da dieta com produção de ácido lático.",
        "A acidificação persistente promove desmineralização do esmalte e desenvolvimento da cárie dentária.",
        "Lesões da mucosa oral ou procedimentos odontológicos permitem bacteremia transitória.",
        "Na presença de válvulas cardíacas previamente lesionadas, as bactérias aderem às vegetações de fibrina e plaquetas, iniciando endocardite infecciosa subaguda.",
        "Espécies do grupo Streptococcus anginosus podem disseminar-se pela corrente sanguínea e formar abscessos profundos em diversos órgãos."
      ],

      "Patogênese": [
        "A patogênese varia conforme a espécie e o sítio acometido.",
        "Na cavidade oral, S. mutans adere firmemente ao esmalte dentário por proteínas de adesão e glucanos produzidos a partir da sacarose.",
        "A fermentação dos carboidratos gera ácido lático, reduzindo o pH abaixo do nível crítico para desmineralização da hidroxiapatita, iniciando a formação da cárie.",
        "A persistência do biofilme favorece progressão da lesão para dentina, polpa dentária e tecidos periodontais.",
        "Durante bacteremia transitória, proteínas de adesão reconhecem fibrina e plaquetas depositadas sobre válvulas previamente lesionadas.",
        "Após a aderência ocorre intensa multiplicação bacteriana protegida pela vegetação fibrinoplaquetária, dificultando a ação dos neutrófilos e dos antimicrobianos.",
        "O crescimento progressivo das vegetações pode destruir válvulas cardíacas e originar embolizações sépticas.",
        "Espécies do grupo Streptococcus anginosus apresentam maior capacidade de invasão tecidual e formação de abscessos profundos."
      ],

      "Órgãos e células afetados": [
        "Colonizam principalmente dentes, gengivas, língua e demais estruturas da cavidade oral.",
        "Nas infecções invasivas acometem válvulas cardíacas, corrente sanguínea, cérebro, fígado, pulmões, cavidade abdominal e outros tecidos profundos.",
        "Interagem diretamente com células epiteliais da mucosa oral, odontoblastos, células endoteliais e componentes da matriz extracelular.",
        "Os principais efetores da resposta imune são neutrófilos, macrófagos, células dendríticas, sistema complemento e anticorpos IgG."
      ],

      "Doenças associadas": [
        "Cárie dentária.",
        "Pulpite.",
        "Abscesso odontogênico.",
        "Doença periodontal.",
        "Endocardite infecciosa subaguda.",
        "Bacteremia transitória.",
        "Abscesso cerebral.",
        "Abscesso hepático.",
        "Abscesso pulmonar.",
        "Abscessos intra-abdominais.",
        "Sepse em pacientes imunossuprimidos."
      ],

      "Manifestações clínicas": [
        "As manifestações clínicas variam conforme a espécie envolvida e o sítio acometido.",
        "Cárie dentária: desmineralização progressiva do esmalte, formação de cavidades, sensibilidade dentária e dor nas fases avançadas.",
        "Pulpite e abscesso odontogênico: dor intensa, edema local, sensibilidade à mastigação e drenagem de secreção purulenta.",
        "Endocardite infecciosa subaguda: febre baixa prolongada, fadiga, perda ponderal, sudorese noturna, sopro cardíaco novo ou agravado e manifestações embólicas.",
        "Podem ocorrer petéquias, hemorragias em estilhaço, nódulos de Osler, lesões de Janeway e manchas de Roth.",
        "Abscessos profundos: febre persistente, dor localizada e sinais relacionados ao órgão acometido.",
        "Pacientes neutropênicos podem desenvolver bacteremia grave sem foco evidente.",
        "A evolução costuma ser lenta e insidiosa quando comparada à endocardite causada por Staphylococcus aureus.",
        {
          "tipo": "imagem",
          "src": "assets/petequias.png",
          "legenda": "Petequias"
        },
        {
          "tipo": "imagem",
          "src": "assets/hemorragia_estilhaco.png",
          "legenda": "Hemorragia em estilhaço"
        },
        {
          "tipo": "imagem",
          "src": "assets/Osler_Janeway.png",
          "legenda": "Nódulos de Osler e lesões de Janeway"
        },
        {
          "tipo": "imagem",
          "src": "assets/mancha_Roth.png",
          "legenda": "Mancha de Roth"
        },
      ],

      "Achados para suspeita diagnóstica": [
        "Cocos Gram-positivos em cadeias.",
        "α-hemólise em ágar sangue.",
        "Resistência à optoquina.",
        "Insolubilidade em bile.",
        "Má higiene oral, doença periodontal ou procedimento odontológico recente.",
        "Cáries múltiplas ou doença periodontal avançada.",
        "Febre prolongada em paciente com valvopatia prévia ou prótese valvar.",
        "Hemoculturas repetidamente positivas para estreptococos do grupo Viridans.",
        "Vegetações identificadas ao ecocardiograma.",
        "Abscesso cerebral, hepático ou pulmonar sem foco primário evidente.",
        "Evolução subaguda quando comparada à endocardite causada por Staphylococcus aureus."
      ],

      "Diagnóstico": [
        "O diagnóstico depende da correlação entre quadro clínico, exames microbiológicos e métodos de imagem, conforme o sítio da infecção.",
        "A coloração de Gram demonstra cocos Gram-positivos dispostos em cadeias.",
        "A cultura evidencia α-hemólise na maioria das espécies.",
        "A resistência à optoquina e a insolubilidade em bile permitem diferenciar os estreptococos do grupo Viridans do pneumococo.",
        "Hemoculturas constituem o principal exame microbiológico na suspeita de endocardite infecciosa.",
        "A ecocardiografia, preferencialmente transesofágica, permite identificar vegetações, abscessos perivalvares e outras complicações cardíacas.",
        "Os critérios modificados de Duke permanecem o principal sistema diagnóstico para endocardite infecciosa.",
        "Tomografia computadorizada ou ressonância magnética auxiliam na investigação de abscessos cerebrais, hepáticos, pulmonares e intra-abdominais.",
        "Na doença odontológica, o diagnóstico baseia-se no exame clínico associado à avaliação radiográfica."
      ],

      "Achados histológicos": [
        "Cárie dentária: desmineralização progressiva do esmalte, destruição da dentina e acometimento da polpa dentária nas fases avançadas.",
        "Pulpite: infiltrado inflamatório agudo ou crônico associado à necrose pulpar conforme a evolução da infecção.",
        "Endocardite: vegetações compostas por fibrina, plaquetas, colônias bacterianas e infiltrado inflamatório.",
        "Abscessos profundos: necrose liquefativa com abundante infiltrado neutrofílico e colônias bacterianas.",
        "Endocardite de longa evolução: tecido de granulação, fibrose e destruição progressiva da válvula cardíaca."
      ],

      "Lâminas clássicas": [
        "Coloração de Gram mostrando cocos Gram-positivos organizados em cadeias.",
        "Ágar sangue demonstrando α-hemólise.",
        "Placa dentária aderida ao esmalte com biofilme bacteriano.",
        "Cárie dentária com destruição progressiva do esmalte e da dentina.",
        "Vegetação valvar contendo fibrina, plaquetas e colônias bacterianas.",
        "Abscesso cerebral com necrose liquefativa e intenso infiltrado neutrofílico."
      ],

      "Alterações laboratoriais": [
        "Leucocitose com neutrofilia: reflete resposta inflamatória bacteriana aguda.",
        "PCR elevada: acompanha atividade inflamatória sistêmica e resposta ao tratamento.",
        "VHS elevada: frequentemente observada na endocardite infecciosa subaguda.",
        "Hemoculturas positivas: principal exame microbiológico para confirmação da endocardite.",
        "Anemia da doença crônica: pode ocorrer em infecções prolongadas, especialmente na endocardite.",
        "Fator reumatoide positivo: pode surgir por estimulação policlonal crônica durante a endocardite.",
        "Micro-hematúria: pode resultar de glomerulonefrite por imunocomplexos ou embolização renal.",
        "Proteinúria discreta: pode acompanhar acometimento renal secundário à endocardite."
      ],

      "Complicações": [
        "Endocardite infecciosa subaguda.",
        "Insuficiência valvar.",
        "Abscesso perivalvar.",
        "Insuficiência cardíaca.",
        "Embolização séptica.",
        "Acidente vascular cerebral.",
        "Glomerulonefrite por imunocomplexos.",
        "Abscesso cerebral.",
        "Abscesso hepático.",
        "Abscesso pulmonar.",
        "Sepse.",
        "Óbito."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_coco_gram_positivo.png",
        }
      ],

      "Imunologia detalhada": [
        "A resposta imune inicia-se quando peptidoglicano e ácido lipoteicoico da parede bacteriana são reconhecidos por receptores da imunidade inata, principalmente TLR2.",
        "Macrófagos e células dendríticas liberam IL-1β, TNF-α, IL-6 e CXCL8 (IL-8), promovendo recrutamento de neutrófilos para o foco infeccioso.",
        "Os neutrófilos constituem o principal mecanismo efetor contra os estreptococos do grupo Viridans, realizando fagocitose, burst oxidativo e destruição bacteriana.",
        "O sistema complemento promove opsonização por C3b, recrutamento inflamatório por C3a e C5a e facilita a fagocitose das bactérias.",
        "Células dendríticas apresentam antígenos aos linfócitos T CD4+, estimulando principalmente resposta Th17, importante para o recrutamento de neutrófilos e proteção das mucosas orais.",
        "Linfócitos B produzem IgG contra proteínas de superfície bacterianas, favorecendo opsonização e ativação da via clássica do complemento.",
        "Na endocardite infecciosa, a vegetação composta por fibrina e plaquetas dificulta o acesso das células imunológicas ao foco infeccioso, favorecendo persistência bacteriana.",
        "Infecções prolongadas podem levar à formação de imunocomplexos circulantes, responsáveis por glomerulonefrite e outras manifestações imunológicas secundárias."
      ],

      "Evasão imune": [
        "A formação de biofilme sobre a placa dentária e sobre vegetações cardíacas reduz a ação de anticorpos, complemento e fagócitos.",
        "A vegetação de fibrina e plaquetas funciona como barreira física, dificultando a penetração das células de defesa e dos antimicrobianos.",
        "A aderência eficiente à matriz extracelular permite persistência prolongada nas válvulas cardíacas lesionadas.",
        "A produção contínua de polissacarídeos extracelulares estabiliza o biofilme e aumenta a resistência à eliminação mecânica e imunológica.",
        "Espécies do grupo Streptococcus anginosus apresentam maior capacidade de invasão tecidual, favorecendo formação de abscessos profundos protegidos da resposta imune.",
        "A permanência no biofilme reduz a atividade metabólica bacteriana, diminuindo a eficácia de diversos antimicrobianos."
      ],

      "Vigilância": [
        "Os estreptococos do grupo Viridans são importantes agentes de endocardite infecciosa subaguda e de infecções odontogênicas, exigindo vigilância principalmente em pacientes com cardiopatias predisponentes.",
        "A vigilância concentra-se na prevenção da endocardite em indivíduos com próteses valvares, cardiopatias congênitas de alto risco e antecedente de endocardite infecciosa.",
        "Programas de saúde bucal reduzem significativamente a incidência de bacteremias relacionadas à doença periodontal e à cárie dentária.",
        "O monitoramento do perfil de sensibilidade antimicrobiana auxilia na escolha do tratamento das infecções invasivas.",
        "Programas de stewardship antimicrobiano reduzem a seleção de cepas resistentes."
      ],

      "Prevenção e controle": [
        "A higiene oral adequada constitui a principal medida para prevenir doenças causadas pelos estreptococos do grupo Viridans.",
        "O tratamento precoce da cárie dentária e da doença periodontal reduz episódios de bacteremia transitória.",
        "Procedimentos odontológicos devem seguir técnicas assépticas adequadas.",
        "A profilaxia antibiótica antes de procedimentos odontológicos é indicada apenas para pacientes com alto risco de endocardite infecciosa, conforme as recomendações vigentes.",
        "Pacientes com próteses valvares, antecedente de endocardite infecciosa ou determinadas cardiopatias congênitas devem receber acompanhamento odontológico regular.",
        "Não existe vacina disponível contra os estreptococos do grupo Viridans."
      ],

      "Tratamento": [
        "O tratamento depende do sítio da infecção, da espécie envolvida e do perfil de sensibilidade aos antimicrobianos.",
        "Infecções odontogênicas leves podem ser tratadas com penicilina ou amoxicilina associadas ao controle do foco infeccioso.",
        "Abscessos odontogênicos frequentemente necessitam de drenagem cirúrgica associada à antibioticoterapia.",
        "A endocardite infecciosa geralmente requer penicilina G ou ceftriaxona por via intravenosa durante período prolongado.",
        "Em algumas situações, especialmente na endocardite, associa-se gentamicina nas fases iniciais para potencializar o efeito bactericida.",
        "Pacientes com alergia grave aos β-lactâmicos podem ser tratados com vancomicina.",
        "Abscessos profundos frequentemente exigem drenagem cirúrgica associada ao tratamento antimicrobiano."
      ],

      "Resistência medicamentosa": [
        "A resistência à penicilina pode ocorrer por alterações nas proteínas ligadoras de penicilina (PBPs), reduzindo a afinidade pelos β-lactâmicos.",
        "Também podem ocorrer resistência a macrolídeos por metilação do RNA ribossômico (genes erm) ou por bombas de efluxo (genes mef).",
        "Cepas resistentes à clindamicina também podem ser encontradas, principalmente quando associadas ao fenótipo MLSB.",
        "A realização do antibiograma é recomendada nas infecções invasivas, especialmente na endocardite infecciosa.",
        "O uso racional de antimicrobianos reduz a seleção de cepas resistentes e melhora a eficácia do tratamento."
      ],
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
      "Identificação": [
        "Os enterovírus pertencem ao gênero Enterovirus e constituem a principal causa de meningite viral (asséptica), sendo responsáveis pela maioria dos casos confirmados.",
        "Além da meningite, podem causar doença mão-pé-boca, herpangina, miocardite, pericardite, conjuntivite hemorrágica, encefalite, mielite e paralisia flácida aguda, dependendo do sorotipo.",
        "A maioria das infecções apresenta evolução benigna e autolimitada, porém recém-nascidos, imunossuprimidos e alguns sorotipos neurotrópicos podem evoluir com doença grave.",
      ],

      "Agente etiológico": [
        "Família Picornaviridae, gênero Enterovirus.",
        "Os principais agentes de meningite viral são Echovírus e Coxsackievírus dos grupos A e B.",
        "Outros enterovírus humanos, como Enterovirus A71, Enterovirus D68 e diversos sorotipos dos enterovírus humanos (EV), também podem acometer o sistema nervoso central.",
        "Os poliovírus pertencem ao mesmo gênero, porém costumam ser estudados separadamente devido às suas características epidemiológicas e ao programa mundial de erradicação."
      ],

      "Características microbiológicas": [
        "Vírus RNA fita simples de sentido positivo (ssRNA+).",
        "Não envelopado.",
        "Capsídeo icosaédrico.",
        "Replicação exclusivamente citoplasmática.",
        "RNA viral atua diretamente como mRNA após entrar na célula.",
        "Alta resistência ao ambiente devido à ausência de envelope lipídico.",
        "Resistente ao pH ácido do estômago.",
        "Grande diversidade de sorotipos.",
        "Transmissão predominantemente fecal-oral, podendo ocorrer também por secreções respiratórias.",
      ],

      "Estruturas importantes": [
        "Capsídeo formado pelas proteínas estruturais VP1, VP2, VP3 e VP4.",
        "VP1 representa o principal determinante antigênico e participa da ligação aos receptores celulares.",
        "RNA fita simples de sentido positivo que funciona diretamente como mRNA após a infecção.",
        "Região IRES (Internal Ribosome Entry Site), responsável pelo início da tradução independente do cap celular.",
        "Proteases virais responsáveis pelo processamento da poliproteína viral e pela inibição da síntese proteica da célula hospedeira."
      ],

      "Principais fatores de virulência": [
        "A resistência ao ambiente e ao pH gástrico favorece a transmissão fecal-oral.",
        "A intensa replicação no epitélio intestinal permite elevada eliminação viral nas fezes e ampla disseminação comunitária.",
        "A viremia possibilita disseminação para múltiplos órgãos, incluindo sistema nervoso central, coração, pele e músculos.",
        "Determinados sorotipos apresentam acentuado neurotropismo, favorecendo meningite, encefalite, mielite e paralisia flácida.",
        "A capacidade de atravessar a barreira hematoencefálica ou utilizar leucócitos como 'cavalo de Troia' facilita o acesso ao sistema nervoso central.",
        "A elevada variabilidade genética decorrente da RNA polimerase sem mecanismo eficiente de correção de erros favorece escape imunológico e circulação contínua de novos variantes."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela via fecal-oral através da ingestão de água, alimentos ou objetos contaminados por fezes humanas.",
        "Também pode ocorrer transmissão por secreções respiratórias, especialmente durante surtos em creches, escolas e ambientes com contato próximo.",
        "Após a infecção, o vírus é eliminado em grande quantidade nas fezes por vários dias ou semanas, favorecendo a transmissão mesmo após a resolução dos sintomas.",
        "Recém-nascidos também podem adquirir a infecção durante o período perinatal por contato com secreções maternas infectadas."
      ],

      "Epidemiologia e fatores de risco": [
        "Principal causa de meningite viral.",
        "Maior incidência em crianças.",
        "Surtos frequentes em creches e escolas.",
        "Más condições sanitárias.",
        "Contaminação fecal de água e alimentos.",
        "Verão e início do outono em regiões temperadas.",
        "Imunossupressão aumenta o risco de formas graves e infecção prolongada.",
        "Recém-nascidos apresentam maior risco de doença disseminada.",
        "Ambientes com grande aglomeração favorecem a transmissão."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido principalmente pela via fecal-oral, podendo também ser transmitido por secreções respiratórias.",
        "Após atravessar o estômago, resiste ao pH ácido graças à ausência de envelope lipídico.",
        "Infecta inicialmente o epitélio da orofaringe e do intestino, onde ocorre intensa replicação viral.",
        "Em seguida alcança os linfonodos regionais, produzindo viremia primária.",
        "A disseminação hematogênica permite atingir diferentes órgãos, como pele, músculos, coração e sistema nervoso central, conforme o sorotipo.",
        "Nos sorotipos neurotrópicos, o vírus alcança meninges, encéfalo ou medula espinal através da corrente sanguínea, da barreira hematoencefálica ou, menos frequentemente, por vias neurais.",
        "Após o controle imunológico, o vírus é eliminado do organismo, embora permaneça sendo excretado nas fezes por dias ou semanas."
      ],

      "Patogênese": [
        "A infecção inicia-se pela replicação viral no epitélio da orofaringe e do intestino.",
        "Após intensa multiplicação local, ocorre viremia que permite disseminação para diferentes órgãos.",
        "Na maioria dos indivíduos, a infecção permanece assintomática ou produz apenas doença febril inespecífica.",
        "Nos sorotipos neurotrópicos ou em indivíduos suscetíveis, o vírus invade o sistema nervoso central.",
        "A infecção das meninges desencadeia resposta inflamatória predominantemente linfocitária, responsável pelos sintomas da meningite viral.",
        "Diferentemente das meningites bacterianas, ocorre menor recrutamento de neutrófilos, menor dano à barreira hematoencefálica e edema cerebral geralmente discreto.",
        "Alguns enterovírus apresentam tropismo por neurônios motores, miocárdio ou pele, produzindo manifestações específicas conforme o sorotipo.",
        "Grande parte da lesão tecidual resulta da resposta imunológica do hospedeiro e da destruição das células infectadas durante a replicação viral."
      ],

      "Órgãos e células afetados": [
        "A infecção inicia-se na orofaringe, no epitélio intestinal e nos linfonodos regionais.",
        "Após a viremia, podem ser acometidos meninges, encéfalo, medula espinal, miocárdio, pericárdio, pele, músculos e outros órgãos, conforme o sorotipo.",
        "Os principais alvos celulares incluem células epiteliais intestinais, células epiteliais respiratórias, neurônios, cardiomiócitos e células musculares.",
        "As principais células da resposta imune são macrófagos, células dendríticas, linfócitos NK, linfócitos T CD8+, linfócitos T CD4+ e linfócitos B produtores de anticorpos neutralizantes."
      ],

      "Doenças associadas": [
        "Meningite viral (asséptica): principal manifestação clínica dos enterovírus.",
        "Doença mão-pé-boca (Coxsackievírus A e Enterovirus A71).",
        "Herpangina.",
        "Miocardite.",
        "Pericardite.",
        "Encefalite.",
        "Paralisia flácida aguda.",
        "Mielite.",
        "Conjuntivite hemorrágica aguda.",
        "Exantemas inespecíficos.",
        "Sepse neonatal por enterovírus."
      ],

      "Manifestações clínicas": [
        "As manifestações clínicas variam conforme o sorotipo viral, a idade e o órgão acometido.",
        "Meningite viral: febre, cefaleia intensa, rigidez de nuca, fotofobia, náuseas e vômitos, geralmente com evolução benigna.",
        "Doença mão-pé-boca: febre, úlceras dolorosas na cavidade oral e lesões vesiculares em mãos, pés e, ocasionalmente, nádegas.",
        "Herpangina: febre alta, odinofagia e pequenas vesículas ou úlceras na orofaringe posterior.",
        "Miocardite e pericardite: dor torácica, dispneia, palpitações, insuficiência cardíaca e arritmias.",
        "Encefalite: alteração do nível de consciência, convulsões, déficits neurológicos focais e sinais de acometimento cerebral.",
        "Paralisia flácida aguda: fraqueza muscular assimétrica de início súbito, semelhante à poliomielite.",
        "Conjuntivite hemorrágica: hiperemia intensa, dor ocular, edema palpebral e hemorragia subconjuntival.",
        "Recém-nascidos podem apresentar sepse viral grave com insuficiência hepática, miocardite, meningoencefalite e choque."
      ],

      "Achados para suspeita diagnóstica": [
        "Meningite com líquor de predomínio linfocitário e culturas bacterianas negativas.",
        "Quadro de meningite durante surtos em crianças ou jovens.",
        "Doença mão-pé-boca com lesões típicas em mãos, pés e cavidade oral.",
        "Herpangina em crianças durante surtos comunitários.",
        "Miocardite ou pericardite precedidas por síndrome febril inespecífica.",
        "Paralisia flácida aguda sem isolamento de poliovírus.",
        "Conjuntivite hemorrágica aguda de evolução epidêmica.",
        "Recém-nascido com quadro séptico sem crescimento bacteriano em culturas."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos de detecção viral.",
        "A RT-PCR constitui o método de escolha para identificação do RNA viral em líquor, fezes, secreções respiratórias, sangue ou outros materiais clínicos.",
        "A pesquisa viral nas fezes apresenta alta sensibilidade devido à eliminação prolongada do vírus.",
        "Na meningite, o líquor demonstra pleocitose linfocitária, discreta elevação de proteínas e glicose geralmente normal.",
        "Culturas bacterianas negativas ajudam a excluir meningite bacteriana.",
        "A sorologia possui utilidade limitada devido ao grande número de sorotipos e à ampla circulação populacional.",
        "Na miocardite, podem ser utilizados ecocardiograma, ressonância magnética cardíaca e biomarcadores de lesão miocárdica.",
        "Na encefalite, a ressonância magnética e o EEG auxiliam na avaliação do acometimento do sistema nervoso central."
      ],

      "Achados histológicos": [
        "Meninges: infiltrado inflamatório predominantemente linfocitário com discreto edema, caracterizando meningite viral.",
        "Encéfalo: infiltrado linfocitário perivascular, microgliose e neuronofagia nos casos de encefalite.",
        "Medula espinal: destruição de neurônios motores e infiltrado mononuclear nos sorotipos neurotrópicos associados à paralisia flácida.",
        "Miocárdio: infiltrado linfocitário associado à necrose focal de cardiomiócitos na miocardite viral.",
        "Pele: degeneração balonizante dos queratinócitos e vesículas intraepidérmicas na doença mão-pé-boca.",
        "Os achados histológicos refletem inflamação viral predominantemente mononuclear, sem alterações específicas de um único sorotipo."
      ],

      "Lâminas clássicas": [
        "Corte histológico de meninges com infiltrado inflamatório predominantemente linfocitário.",
        "Encéfalo com infiltrado linfocitário perivascular e neuronofagia na encefalite.",
        "Medula espinal com destruição de neurônios motores na paralisia flácida aguda.",
        "Miocárdio com infiltrado linfocitário e necrose focal de cardiomiócitos na miocardite viral.",
        "Pele com vesículas intraepidérmicas na doença mão-pé-boca.",
        "Micrografia eletrônica demonstrando partículas virais icosaédricas não envelopadas."
      ],

      "Alterações laboratoriais": [
        "Líquor: pleocitose com predomínio linfocitário, característica da meningite viral.",
        "Proteínas discretamente elevadas no líquor: refletem inflamação das meninges.",
        "Glicose liquórica geralmente normal: auxilia na diferenciação em relação à meningite bacteriana.",
        "RT-PCR positiva para enterovírus em líquor, fezes, secreções respiratórias ou sangue: confirma a infecção.",
        "Leucograma normal ou discreta leucocitose com predomínio linfocitário.",
        "PCR e VHS normais ou discretamente elevadas.",
        "Troponina e CK-MB elevadas: podem ocorrer na miocardite viral.",
        "Transaminases elevadas: podem estar presentes nas infecções neonatais disseminadas com acometimento hepático."
      ],

      "Complicações": [
        "Encefalite.",
        "Paralisia flácida aguda.",
        "Mielite.",
        "Miocardite.",
        "Pericardite.",
        "Insuficiência cardíaca.",
        "Arritmias.",
        "Meningoencefalite.",
        "Choque e falência múltipla de órgãos em recém-nascidos.",
        "Sequelas neurológicas permanentes (incomuns).",
        "Óbito nas formas neonatais graves ou nas infecções do sistema nervoso central."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Virus_Citoplasmatico.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por receptores da imunidade inata, principalmente TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral.",
        "A ativação desses receptores induz intensa produção de interferons do tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas e reduzindo a replicação viral.",
        "Macrófagos e células dendríticas liberam IL-1β, IL-6, TNF-α e quimiocinas, recrutando células inflamatórias para o local da infecção.",
        "Células NK atuam precocemente eliminando células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ destroem células infectadas por meio da liberação de perforina e granzimas, constituindo o principal mecanismo de eliminação viral.",
        "Os linfócitos T CD4+, especialmente do perfil Th1, produzem IFN-γ e potencializam a atividade dos macrófagos e dos linfócitos T CD8+.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA neutralizantes, impedindo novas infecções celulares e reduzindo a viremia.",
        "Após a resolução da infecção permanecem linfócitos B e T de memória, proporcionando proteção duradoura contra o mesmo sorotipo, porém limitada frente aos numerosos sorotipos existentes."
      ],

      "Evasão imune": [
        "As proteases virais degradam fatores da tradução celular, reduzindo a síntese de proteínas do hospedeiro e favorecendo a replicação viral.",
        "Proteínas não estruturais inibem a produção e a sinalização dos interferons do tipo I (IFN-α e IFN-β), reduzindo o estado antiviral das células infectadas.",
        "A rápida replicação viral permite elevada produção de partículas antes da ativação completa da resposta imune adaptativa.",
        "A elevada taxa de mutação da RNA polimerase viral favorece variabilidade genética e surgimento de variantes capazes de escapar parcialmente da imunidade prévia.",
        "A grande diversidade de sorotipos limita a proteção cruzada entre diferentes enterovírus, permitindo reinfecções ao longo da vida.",
        "A replicação inicial nas mucosas e no intestino favorece disseminação viral antes da produção de anticorpos neutralizantes."
      ],

      "Vigilância": [
        "Os enterovírus estão entre os principais agentes monitorados de meningite viral e surtos de doença mão-pé-boca.",
        "A vigilância epidemiológica acompanha surtos em creches, escolas e comunidades fechadas.",
        "Casos de encefalite, paralisia flácida aguda e doença neonatal grave são monitorados devido ao maior potencial de morbimortalidade.",
        "A vigilância da paralisia flácida aguda também integra os programas de erradicação da poliomielite, permitindo identificar enterovírus não poliomielíticos.",
        "A identificação molecular dos sorotipos circulantes auxilia na investigação epidemiológica e no reconhecimento de surtos."
      ],

      "Prevenção e controle": [
        "A higiene adequada das mãos constitui a principal medida para interromper a transmissão fecal-oral.",
        "O saneamento básico e o tratamento adequado da água reduzem significativamente a circulação dos enterovírus.",
        "A limpeza e desinfecção de superfícies e objetos compartilhados diminuem a transmissão em creches e escolas.",
        "O isolamento de pacientes durante a fase aguda reduz a disseminação por secreções respiratórias e fezes.",
        "Em recém-nascidos e pacientes imunossuprimidos devem ser adotadas rigorosas medidas de precaução para evitar infecção.",
        "Não existe vacina para a maioria dos enterovírus humanos, com exceção dos poliovírus e de algumas vacinas específicas utilizadas em determinados países contra o Enterovirus A71."
      ],

      "Tratamento": [
        "A maioria das infecções é autolimitada e requer apenas tratamento sintomático e medidas de suporte.",
        "Analgésicos, antitérmicos, hidratação adequada e repouso constituem a base do tratamento das formas leves.",
        "Meningite viral geralmente necessita apenas de suporte clínico, após exclusão de meningite bacteriana.",
        "Miocardite, encefalite, infecção neonatal disseminada e outras formas graves exigem internação e suporte intensivo.",
        "Até o momento não existe antiviral específico amplamente aprovado para o tratamento das infecções por enterovírus.",
        "Em pacientes com imunodeficiência humoral grave, imunoglobulina intravenosa pode ser considerada em situações selecionadas."
      ],

      "Resistência medicamentosa": [
        "Como não existe antiviral específico de uso rotineiro, a resistência medicamentosa possui importância clínica limitada.",
        "A elevada taxa de mutação da RNA polimerase viral favorece o surgimento de variantes resistentes durante o desenvolvimento de antivirais experimentais.",
        "O uso indiscriminado de antibióticos não apresenta benefício e contribui apenas para seleção de resistência bacteriana.",
        "A prevenção da infecção permanece mais importante do que estratégias relacionadas à resistência antiviral."
      ],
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
      "Identificação": [
        "Os arbovírus (Arthropod-borne viruses) constituem um grupo de vírus transmitidos por artrópodes hematófagos, principalmente mosquitos e carrapatos.",
        "A maioria provoca doenças febris autolimitadas, porém alguns apresentam importante neurotropismo, podendo causar meningite viral, meningoencefalite, encefalite e mielite.",
        "No Brasil destacam-se Dengue, Zika, Chikungunya e Oropouche, enquanto mundialmente também possuem importância o vírus da Febre do Nilo Ocidental, o vírus da Encefalite de Saint Louis e o vírus da Encefalite Japonesa.",
        {
          "tipo": "imagem",
          "src": "assets/Virus_estrutura.png",
        }
      ],

      "Agente etiológico": [
        "Diversos vírus pertencentes principalmente às famílias Flaviviridae, Togaviridae (Alphavirus), Peribunyaviridae e Reoviridae.",
        "Os principais arbovírus neuroinvasivos variam conforme a região geográfica e o vetor predominante.",
        "No Brasil, os principais agentes são Dengue vírus (DENV), Zika vírus (ZIKV), Chikungunya vírus (CHIKV) e Oropouche vírus (OROV).",
        "Outros arbovírus de importância médica incluem o vírus da Febre do Nilo Ocidental, vírus da Encefalite Japonesa e vírus da Encefalite de Saint Louis."
      ],

      "Características microbiológicas": [
        "Vírus RNA.",
        "Maioria envelopada.",
        "Capsídeo icosaédrico.",
        "Replicação predominantemente citoplasmática.",
        "Dependem de artrópodes hematófagos para transmissão natural.",
        "Apresentam reservatórios animais em diversos ciclos silvestres.",
        "Grande diversidade genética.",
        "Alguns apresentam importante neurotropismo.",
        {
          "tipo": "imagem",
          "src": "assets/Virus_estrutura.png",
        }
      ],

      "Estruturas importantes": [
        "Envelope lipídico contendo glicoproteínas responsáveis pela ligação aos receptores celulares e fusão com a membrana da célula hospedeira.",
        "Capsídeo proteico que protege o RNA viral.",
        "RNA viral de sentido positivo ou negativo, conforme a família viral.",
        "Proteínas não estruturais responsáveis pela replicação do genoma viral e modulação da resposta imune.",
        "Glicoproteínas de superfície que determinam tropismo celular, infectividade e reconhecimento pelos anticorpos neutralizantes."
      ],

      "Principais fatores de virulência": [
        "A inoculação do vírus juntamente com a saliva do mosquito favorece a infecção inicial das células da pele e modula a resposta inflamatória local.",
        "A replicação eficiente em células dendríticas, monócitos e macrófagos produz viremia suficiente para disseminação sistêmica.",
        "Determinados arbovírus apresentam neurotropismo, permitindo invasão de meninges, encéfalo e medula espinal.",
        "A capacidade de atravessar a barreira hematoencefálica ou utilizar leucócitos infectados como veículo favorece o acometimento do sistema nervoso central.",
        "A elevada variabilidade genética dos vírus RNA favorece adaptação a diferentes vetores, reservatórios e hospedeiros.",
        "Alguns arbovírus apresentam tropismo adicional por endotélio vascular, fígado, músculos ou articulações, determinando manifestações clínicas específicas conforme a espécie viral."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela picada de artrópodes hematófagos infectados, especialmente mosquitos dos gêneros Aedes, Culex e Haemagogus, conforme o arbovírus.",
        "Alguns arbovírus podem ser transmitidos por carrapatos em determinadas regiões do mundo.",
        "Também podem ocorrer transmissão vertical, transfusional, por transplante de órgãos ou exposição ocupacional, dependendo do vírus envolvido.",
        "O ser humano pode atuar como hospedeiro amplificador em alguns ciclos urbanos ou como hospedeiro acidental nos ciclos silvestres."
      ],

      "Epidemiologia e fatores de risco": [
        "Residência ou viagem para áreas endêmicas de arboviroses.",
        "Exposição frequente a mosquitos ou outros vetores.",
        "Períodos chuvosos e clima tropical ou subtropical.",
        "Presença de água parada favorecendo proliferação do vetor.",
        "Áreas urbanas com elevada infestação por Aedes.",
        "Áreas rurais ou florestais com ciclos silvestres.",
        "Idosos.",
        "Imunossupressão.",
        "Doenças crônicas.",
        "Ausência de imunidade prévia ao vírus circulante."
      ],

      "Ciclo de vida": [
        "O mosquito adquire o vírus ao alimentar-se do sangue de um hospedeiro virêmico.",
        "No vetor, o vírus replica-se inicialmente no intestino, dissemina-se para as glândulas salivares e permanece apto para transmissão durante toda a vida do artrópode.",
        "Durante uma nova picada, partículas virais são inoculadas na pele juntamente com a saliva do mosquito.",
        "O vírus infecta inicialmente células dendríticas, monócitos, macrófagos e outros tecidos locais, iniciando intensa replicação.",
        "A disseminação para os linfonodos regionais produz viremia primária, permitindo distribuição sistêmica.",
        "Dependendo do vírus, ocorre infecção de endotélio vascular, fígado, articulações, músculos ou sistema nervoso central.",
        "Após o desenvolvimento da resposta imune, a maioria dos pacientes elimina completamente o vírus."
      ],

      "Patogênese": [
        "A infecção inicia-se após a inoculação do vírus na pele durante a picada do artrópode vetor.",
        "As células dendríticas e os macrófagos locais constituem os primeiros alvos da replicação viral.",
        "Após intensa multiplicação, ocorre viremia responsável pela disseminação para múltiplos órgãos.",
        "O tropismo viral determina as manifestações clínicas predominantes, variando entre acometimento vascular, articular, hepático ou neurológico.",
        "Nos arbovírus neuroinvasivos, o vírus alcança o sistema nervoso central através da circulação sanguínea, da barreira hematoencefálica ou por leucócitos infectados.",
        "A infecção desencadeia intensa produção de citocinas inflamatórias, aumentando a permeabilidade vascular e promovendo recrutamento de células mononucleares.",
        "Nas formas neurológicas predomina infiltrado linfocitário nas meninges e, quando há encefalite, ocorre infecção direta de neurônios e células gliais.",
        "Grande parte da lesão tecidual resulta tanto da replicação viral quanto da resposta inflamatória do hospedeiro."
      ],

      "Órgãos e células afetados": [
        "A infecção inicia-se na pele, nas células dendríticas e nos linfonodos regionais.",
        "Após a viremia podem ser acometidos endotélio vascular, fígado, músculos, articulações, coração, meninges, encéfalo, medula espinal e outros órgãos, conforme o arbovírus.",
        "Os principais alvos celulares incluem células dendríticas, monócitos, macrófagos, células endoteliais, hepatócitos, miócitos, neurônios, astrócitos e micróglia.",
        "A resposta imune envolve principalmente macrófagos, células dendríticas, células NK, linfócitos T CD8+, linfócitos T CD4+ e linfócitos B produtores de anticorpos neutralizantes."
      ],

      "Doenças associadas": [
        "Febre arboviral inespecífica.",
        "Meningite viral.",
        "Meningoencefalite.",
        "Encefalite.",
        "Mielite.",
        "Paralisia flácida aguda.",
        "Síndrome de Guillain-Barré (principalmente associada ao Zika vírus).",
        "Miocardite.",
        "Pericardite.",
        "Artrite ou artralgia crônica (principalmente por Chikungunya).",
        "Doença hemorrágica e síndrome do choque (principalmente por Dengue).",
        "Síndrome congênita do Zika vírus."
      ],

      "Manifestações clínicas": [
        "As manifestações variam conforme o arbovírus, o tropismo viral e o estado imunológico do hospedeiro.",
        "A maioria inicia-se com síndrome febril aguda caracterizada por febre, cefaleia, mialgia, fadiga e mal-estar.",
        "Exantema, conjuntivite, artralgia e edema articular são frequentes em diversas arboviroses.",
        "Dengue pode evoluir com dor abdominal intensa, vômitos persistentes, sangramentos, extravasamento plasmático e choque.",
        "Chikungunya caracteriza-se por artralgia intensa, frequentemente incapacitante e de evolução prolongada.",
        "Zika geralmente provoca exantema pruriginoso, conjuntivite não purulenta e artralgia leve, podendo estar associada à síndrome de Guillain-Barré e à síndrome congênita.",
        "Nas formas neuroinvasivas ocorrem cefaleia intensa, rigidez de nuca, alteração do nível de consciência, convulsões, déficits neurológicos focais e sinais meníngeos.",
        "Mielite e paralisia flácida manifestam-se por fraqueza muscular de início agudo e diminuição dos reflexos.",
        "Miocardite pode causar dor torácica, dispneia, arritmias e insuficiência cardíaca."
      ],

      "Achados para suspeita diagnóstica": [
        "Síndrome febril aguda após exposição em área endêmica ou durante surtos de arboviroses.",
        "História de múltiplas picadas de mosquitos ou permanência em regiões com circulação viral.",
        "Exantema associado à febre e artralgia.",
        "Artralgia intensa e persistente sugerindo Chikungunya.",
        "Conjuntivite não purulenta associada a exantema sugerindo Zika.",
        "Manifestações hemorrágicas, trombocitopenia ou sinais de extravasamento plasmático sugerindo Dengue.",
        "Meningite ou encefalite com líquor de predomínio linfocitário e culturas bacterianas negativas.",
        "Paralisia flácida aguda ou síndrome neurológica após quadro febril compatível com arbovirose."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos laboratoriais específicos.",
        "A RT-PCR constitui o principal método para detecção do RNA viral durante a fase de viremia.",
        "A pesquisa molecular pode ser realizada em sangue, líquor, urina ou outros materiais, conforme o vírus e a fase da doença.",
        "A sorologia para IgM e IgG auxilia principalmente após o período de viremia, embora possa ocorrer reação cruzada entre flavivírus.",
        "Na meningite ou encefalite, o líquor apresenta pleocitose linfocitária, discreta elevação de proteínas e glicose geralmente normal.",
        "Culturas bacterianas negativas auxiliam na exclusão de meningite bacteriana.",
        "Na suspeita de encefalite, a ressonância magnética e o EEG podem demonstrar alterações compatíveis com acometimento do sistema nervoso central.",
        "Na miocardite, ecocardiograma, ressonância magnética cardíaca e biomarcadores de lesão miocárdica complementam a investigação."
      ],

      "Achados histológicos": [
        "Pele: infiltrado inflamatório mononuclear perivascular associado a edema dérmico nas formas exantemáticas.",
        "Sistema nervoso central: infiltrado linfocitário perivascular, microgliose e neuronofagia nas encefalites virais.",
        "Meninges: infiltrado inflamatório predominantemente linfocitário com discreto edema nas meningites virais.",
        "Medula espinal: infiltrado mononuclear e lesão de neurônios motores nas formas associadas à paralisia flácida.",
        "Miocárdio: infiltrado linfocitário associado à necrose focal de cardiomiócitos na miocardite viral.",
        "Fígado: degeneração hepatocitária, necrose focal e infiltrado mononuclear em arbovírus com tropismo hepático.",
        "Os achados histológicos refletem inflamação viral predominantemente mononuclear, variando conforme o órgão acometido e o arbovírus responsável."
      ],

      "Lâminas clássicas": [
        "Micrografia eletrônica demonstrando partículas virais envelopadas ou não envelopadas, conforme o arbovírus.",
        "Pele com infiltrado inflamatório mononuclear perivascular nas formas exantemáticas.",
        "Meninges com infiltrado linfocitário característico da meningite viral.",
        "Encéfalo com infiltrado linfocitário perivascular, microgliose e neuronofagia na encefalite.",
        "Medula espinal com lesão de neurônios motores e infiltrado mononuclear nas formas associadas à mielite.",
        "Miocárdio com infiltrado linfocitário e necrose focal de cardiomiócitos na miocardite viral."
      ],

      "Alterações laboratoriais": [
        "Leucopenia: frequente nas arboviroses, especialmente na dengue.",
        "Linfopenia: comum durante a fase aguda de diversas arboviroses.",
        "Trombocitopenia: característica da dengue e das formas hemorrágicas.",
        "Hemoconcentração: indica extravasamento plasmático na dengue grave.",
        "Transaminases elevadas: refletem acometimento hepático ou resposta inflamatória sistêmica.",
        "PCR e VHS normais ou discretamente elevadas.",
        "RT-PCR positiva em sangue, líquor, urina ou outros materiais durante a fase de viremia.",
        "Sorologia IgM positiva: evidencia infecção recente após o período de viremia.",
        "Líquor: pleocitose linfocitária, discreta elevação de proteínas e glicose geralmente normal nas formas neuroinvasivas.",
        "Troponina e CK-MB elevadas: podem ocorrer na miocardite viral."
      ],

      "Complicações": [
        "Meningite viral.",
        "Meningoencefalite.",
        "Encefalite.",
        "Mielite.",
        "Paralisia flácida aguda.",
        "Síndrome de Guillain-Barré.",
        "Miocardite.",
        "Pericardite.",
        "Insuficiência cardíaca.",
        "Artralgia crônica.",
        "Doença hemorrágica e síndrome do choque.",
        "Síndrome congênita do Zika vírus.",
        "Falência múltipla de órgãos.",
        "Óbito."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Virus_Citoplasmatico.png",
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por receptores da imunidade inata, principalmente TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral.",
        "A ativação desses receptores induz intensa produção de interferons do tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas e reduzindo a replicação viral.",
        "Macrófagos e células dendríticas liberam IL-1β, IL-6, TNF-α e quimiocinas, recrutando células inflamatórias para o local da infecção.",
        "Células NK eliminam precocemente células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ destroem células infectadas por meio da liberação de perforina e granzimas, constituindo o principal mecanismo de eliminação viral.",
        "Os linfócitos T CD4+, principalmente do perfil Th1, produzem IFN-γ e potencializam a atividade dos macrófagos e dos linfócitos T CD8+.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG neutralizante, reduzindo a viremia e conferindo proteção contra reinfecção pelo mesmo vírus.",
        "Nos flavivírus, como dengue e Zika, podem ocorrer reações cruzadas entre anticorpos devido à semelhança antigênica, influenciando a resposta imune e a interpretação de testes sorológicos.",
        "Após a resolução da infecção permanecem linfócitos B e T de memória, proporcionando proteção duradoura, embora variável conforme o arbovírus e seus diferentes sorotipos ou linhagens."
      ],

      "Evasão imune": [
        "Proteínas virais não estruturais inibem a produção e a sinalização dos interferons do tipo I (IFN-α e IFN-β), reduzindo o estabelecimento do estado antiviral.",
        "A replicação rápida durante a fase inicial da infecção permite elevada produção de partículas virais antes da ativação completa da resposta imune adaptativa.",
        "A elevada taxa de mutação dos vírus RNA favorece variabilidade genética, adaptação a novos hospedeiros e escape parcial da resposta imune.",
        "Nos flavivírus, diferenças antigênicas entre sorotipos ou linhagens permitem reinfecções e reduzem a proteção cruzada.",
        "Em alguns arbovírus, como o vírus da dengue, anticorpos não neutralizantes podem facilitar a infecção de monócitos e macrófagos por meio do fenômeno de potencialização dependente de anticorpos (ADE).",
        "A infecção de células do sistema imune, como monócitos, macrófagos e células dendríticas, favorece a disseminação viral e a modulação da resposta inflamatória."
      ],

      "Vigilância": [
        "As arboviroses constituem doenças de notificação compulsória em diversos países devido ao elevado potencial epidêmico.",
        "A vigilância epidemiológica monitora casos humanos, circulação viral, distribuição dos vetores e ocorrência de surtos.",
        "A identificação precoce de casos graves, manifestações neurológicas e óbitos permite adoção rápida de medidas de controle.",
        "O monitoramento molecular dos vírus circulantes auxilia na identificação de novos sorotipos, linhagens e variantes.",
        "A vigilância entomológica acompanha a densidade dos vetores, índices de infestação e circulação viral em mosquitos."
      ],

      "Prevenção e controle": [
        "O controle dos vetores constitui a principal estratégia para prevenção das arboviroses.",
        "Eliminar recipientes com água parada reduz os criadouros dos mosquitos.",
        "Aplicação de larvicidas e inseticidas pode ser utilizada conforme a situação epidemiológica.",
        "Uso de repelentes, roupas de mangas compridas, telas de proteção e mosquiteiros reduz a exposição às picadas.",
        "Pacientes infectados devem evitar novas picadas durante a fase de viremia para interromper a transmissão urbana.",
        "A vacinação está disponível apenas para alguns arbovírus, conforme recomendações específicas de cada país, como a febre amarela e, em situações selecionadas, a dengue.",
        "Educação em saúde e participação da comunidade são fundamentais para o controle sustentável dos vetores."
      ],

      "Tratamento": [
        "A maioria das arboviroses requer apenas tratamento sintomático e medidas de suporte.",
        "Analgésicos, antitérmicos, hidratação adequada e repouso constituem a base do tratamento das formas leves.",
        "Anti-inflamatórios não esteroidais devem ser evitados até exclusão da dengue devido ao risco de sangramento.",
        "Pacientes com sinais de alarme, choque, manifestações neurológicas ou acometimento cardíaco necessitam de internação e suporte intensivo.",
        "Miocardite, encefalite, meningite e outras formas graves exigem tratamento específico das complicações clínicas.",
        "Atualmente não existem antivirais específicos de uso rotineiro para a maioria das arboviroses."
      ],

      "Resistência medicamentosa": [
        "Como a maioria das arboviroses não possui tratamento antiviral específico, a resistência medicamentosa apresenta pouca relevância clínica.",
        "A elevada taxa de mutação dos vírus RNA favorece o surgimento de variantes resistentes durante o desenvolvimento de antivirais experimentais.",
        "O uso indiscriminado de antibióticos não apresenta benefício nas arboviroses e contribui apenas para a seleção de resistência bacteriana.",
        "A prevenção da infecção por meio do controle vetorial e da vacinação, quando disponível, permanece a principal estratégia de redução da doença."
      ],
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
      "Identificação": [
        "Os herpesvírus constituem uma família de vírus DNA envelopados capazes de estabelecer infecção latente permanente após a infecção primária.",
        "HSV-2 é a principal causa de meningite herpética, enquanto HSV-1 é o principal agente da encefalite viral esporádica.",
        "Outros membros da família, como VZV, CMV, EBV e HHV-6, também podem causar meningite, encefalite e outras infecções do sistema nervoso central, principalmente em imunossuprimidos.",
        {
          "tipo": "imagem",
          "src": "assets/Virus_estrutura.png",
        }
      ],

      "Agente etiológico": [
        "Família Herpesviridae.",
        "Os principais agentes de meningite e encefalite são Herpes simplex vírus tipo 1 (HSV-1), Herpes simplex vírus tipo 2 (HSV-2), Varicella-zoster vírus (VZV), Citomegalovírus (CMV), Epstein-Barr vírus (EBV) e Herpesvírus humano tipo 6 (HHV-6).",
        "HSV-1 predomina nas encefalites, enquanto HSV-2 é o principal agente da meningite herpética recorrente."
      ],

      "Características microbiológicas": [
        "Vírus DNA dupla fita (dsDNA).",
        "Envelopados.",
        "Capsídeo icosaédrico.",
        "Tegumento entre o capsídeo e o envelope.",
        "Replicação nuclear.",
        "Capacidade de estabelecer latência permanente.",
        "Reativação periódica.",
        "Envelope sensível à dessecação, calor e detergentes.",
        {
          "tipo": "imagem",
          "src": "assets/Virus_estrutura.png",
        }
      ],

      "Estruturas importantes": [
        "Envelope lipídico contendo glicoproteínas responsáveis pela ligação aos receptores celulares e fusão com a membrana da célula hospedeira.",
        "Capsídeo icosaédrico que protege o genoma viral.",
        "Tegumento contendo proteínas reguladoras da replicação viral e da modulação da resposta imune.",
        "DNA dupla fita linear.",
        "Proteínas imediatas, precoces e tardias que coordenam a replicação viral e o estabelecimento da latência."
      ],

      "Principais fatores de virulência": [
        "A capacidade de estabelecer latência permanente nos gânglios sensitivos constitui o principal fator de virulência.",
        "A reativação periódica permite recorrência clínica e disseminação viral ao longo da vida.",
        "O intenso neurotropismo, especialmente do HSV-1, favorece o acometimento do sistema nervoso central.",
        "A disseminação por transporte axonal permite alcançar os gânglios sensitivos e o encéfalo.",
        "Proteínas virais reduzem a apresentação de antígenos por MHC classe I, dificultando o reconhecimento pelos linfócitos T CD8+.",
        "Proteínas do tegumento e proteínas não estruturais interferem na produção e na sinalização dos interferons do tipo I.",
        "A capacidade de infectar neurônios sem provocar lise imediata favorece a persistência viral por toda a vida."
      ],

      "Doenças associadas": [
        "Meningite herpética.",
        "Encefalite herpética.",
        "Meningoencefalite.",
        "Herpes labial.",
        "Herpes genital.",
        "Meningite recorrente de Mollaret.",
        "Herpes-zóster com acometimento do sistema nervoso central.",
        "Ventriculoencefalite por CMV.",
        "Polirradiculomielite por CMV.",
        "Mielite.",
        "Paralisia facial periférica associada ao VZV (Síndrome de Ramsay Hunt).",
        "Infecção neonatal por herpesvírus."
      ],

      "Manifestações clínicas": [
        "As manifestações variam conforme o herpesvírus envolvido, o estado imunológico do hospedeiro e o órgão acometido.",
        "Meningite herpética: febre, cefaleia intensa, rigidez de nuca, fotofobia, náuseas e vômitos, geralmente com preservação do nível de consciência.",
        "Encefalite por HSV-1: febre, cefaleia, alteração do comportamento, confusão mental, afasia, crises epilépticas, déficits neurológicos focais e redução progressiva do nível de consciência.",
        "Herpes genital: vesículas dolorosas, úlceras genitais, linfadenopatia inguinal e recorrências frequentes.",
        "Herpes labial: vesículas agrupadas sobre base eritematosa, geralmente precedidas por ardor e parestesia.",
        "Herpes-zóster: dor neuropática seguida de erupção vesicular em distribuição dermatomérica.",
        "CMV em imunossuprimidos: ventriculoencefalite, polirradiculomielite, febre e déficits neurológicos progressivos.",
        "Lesões herpéticas cutâneo-mucosas podem estar ausentes, não excluindo acometimento do sistema nervoso central."
      ],

      "Achados para suspeita diagnóstica": [
        "Meningite com líquor de predomínio linfocitário.",
        "Alteração comportamental ou déficit focal sugerindo encefalite temporal.",
        "Convulsões precoces sem causa evidente.",
        "Lesões herpéticas orais, genitais ou dermatoméricas.",
        "Meningite recorrente (Mollaret).",
        "Ressonância magnética com acometimento dos lobos temporais mediais.",
        "Imunossupressão associada a quadro neurológico.",
        "Herpes-zóster precedendo manifestações do sistema nervoso central."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, líquor, métodos moleculares e exames de imagem.",
        "A punção lombar constitui o exame inicial mais importante na suspeita de meningite ou encefalite herpética.",
        "O líquor apresenta pleocitose predominantemente linfocitária, discreta elevação de proteínas e glicose geralmente normal.",
        "A PCR para HSV-1 e HSV-2 no líquor representa o padrão-ouro para confirmação diagnóstica.",
        "PCR específica também pode ser realizada para VZV, CMV, EBV e HHV-6 quando houver suspeita clínica.",
        "Na encefalite por HSV-1, a ressonância magnética evidencia hiperintensidade dos lobos temporais mediais e do sistema límbico.",
        "O eletroencefalograma frequentemente demonstra descargas periódicas temporais na encefalite herpética.",
        "O tratamento com aciclovir deve ser iniciado imediatamente diante da suspeita clínica, sem aguardar confirmação laboratorial."
      ],

      "Achados histológicos": [
        "Leptomeninges com infiltrado inflamatório predominantemente linfocitário.",
        "Manguitos linfocitários perivasculares no encéfalo.",
        "Necrose hemorrágica dos lobos temporais na encefalite por HSV-1.",
        "Neuronofagia e gliose reacional.",
        "Inclusões intranucleares eosinofílicas (Cowdry tipo A) em células infectadas.",
        "Microgliose e ativação de astrócitos.",
        "Edema cerebral variável conforme a gravidade."
      ],

      "Lâminas clássicas": [
        "Inclusões intranucleares de Cowdry tipo A.",
        "Necrose hemorrágica dos lobos temporais.",
        "Manguitos linfocitários perivasculares.",
        "Neuronofagia.",
        "Gliose reacional.",
        "Leptomeninges com infiltrado linfocitário."
      ],

      "Alterações laboratoriais": [
        "Líquor: pleocitose com predomínio linfocitário.",
        "Proteínas discretamente elevadas no líquor.",
        "Glicose liquórica geralmente normal.",
        "PCR positiva para HSV, VZV, CMV, EBV ou HHV-6 no líquor: confirma o agente etiológico.",
        "Hemácias no líquor podem ocorrer na encefalite por HSV-1 devido à necrose hemorrágica temporal.",
        "Leucograma normal ou discreta leucocitose.",
        "Transaminases podem elevar-se na infecção neonatal disseminada por HSV ou em infecção por CMV."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Herpes.png",
        }
      ],

      "Imunologia detalhada": [
        "O DNA viral é reconhecido por receptores da imunidade inata, principalmente TLR9 e sensores citoplasmáticos como cGAS-STING.",
        "A ativação dessas vias induz intensa produção de interferons do tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, recrutando células inflamatórias para o local da infecção.",
        "Células NK participam precocemente da eliminação das células infectadas.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos.",
        "Os linfócitos T CD8+ constituem o principal mecanismo de controle da infecção e das reativações, destruindo células infectadas por perforina e granzimas.",
        "Os linfócitos T CD4+, principalmente do perfil Th1, produzem IFN-γ e potencializam a atividade antiviral dos macrófagos e dos linfócitos T CD8+.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG neutralizante, limitando a disseminação extracelular do vírus.",
        "A micróglia participa ativamente da resposta inflamatória nas infecções do sistema nervoso central.",
        "Após a infecção primária permanecem linfócitos B e T de memória, porém a eliminação completa não ocorre devido ao estabelecimento da latência."
      ],

      "Evasão imune": [
        "A principal estratégia de evasão consiste no estabelecimento de latência permanente nos neurônios, onde há mínima expressão de proteínas virais.",
        "Diversas proteínas virais reduzem a expressão de MHC classe I, dificultando o reconhecimento pelos linfócitos T CD8+.",
        "Proteínas do tegumento e proteínas reguladoras inibem a produção e a sinalização dos interferons do tipo I.",
        "Alguns herpesvírus inibem apoptose das células infectadas, prolongando sua sobrevivência.",
        "A disseminação por transporte axonal reduz a exposição do vírus aos anticorpos circulantes.",
        "Durante imunossupressão, estresse, febre ou radiação ultravioleta ocorre reativação viral com nova replicação e disseminação.",
        "A permanência do vírus nos gânglios sensitivos explica a recorrência das manifestações clínicas ao longo da vida."
      ],

      "Vigilância": [
        "Os casos de encefalite herpética e infecção neonatal por HSV requerem diagnóstico e tratamento imediatos devido à elevada morbimortalidade.",
        "A vigilância epidemiológica concentra-se principalmente nas formas graves, infecções neonatais e pacientes imunossuprimidos.",
        "O monitoramento de resistência aos antivirais é importante em pacientes imunossuprimidos submetidos a tratamento prolongado."
      ],

      "Prevenção e controle": [
        "Evitar contato direto com lesões herpéticas ativas reduz significativamente a transmissão.",
        "O uso de preservativos diminui o risco de transmissão do HSV-2, embora não o elimine completamente.",
        "Gestantes com herpes genital ativo próximo ao parto devem ser avaliadas para cesariana a fim de reduzir o risco de herpes neonatal.",
        "Pacientes imunossuprimidos podem necessitar de profilaxia antiviral conforme o risco clínico.",
        "Existe vacina contra o vírus Varicella-zoster para prevenção da varicela e do herpes-zóster.",
        "Até o momento não existem vacinas aprovadas para HSV-1 ou HSV-2."
      ],

      "Tratamento": [
        "Aciclovir intravenoso constitui o tratamento de escolha para meningite e encefalite por HSV-1 e HSV-2.",
        "O tratamento deve ser iniciado imediatamente diante da suspeita clínica, sem aguardar o resultado da PCR.",
        "Valaciclovir e fanciclovir são utilizados principalmente nas infecções mucocutâneas e em situações selecionadas.",
        "Infecções do sistema nervoso central por VZV também são tratadas preferencialmente com aciclovir intravenoso.",
        "Infecções por CMV geralmente requerem ganciclovir intravenoso, podendo ser associado ao foscarnete em casos resistentes.",
        "Pacientes com encefalite frequentemente necessitam de terapia intensiva, controle de convulsões e manejo da hipertensão intracraniana."
      ],

      "Resistência medicamentosa": [
        "A resistência ao aciclovir ocorre principalmente em pacientes imunossuprimidos submetidos ao uso prolongado do antiviral.",
        "O mecanismo mais comum consiste em mutações da timidina quinase viral, impedindo a ativação do aciclovir.",
        "Mais raramente ocorrem mutações da DNA polimerase viral.",
        "Cepas resistentes ao aciclovir geralmente permanecem sensíveis ao foscarnete.",
        "A resistência ao ganciclovir em CMV está relacionada principalmente a mutações nos genes UL97 ou UL54.",
        "O uso racional dos antivirais reduz a seleção de variantes resistentes."
      ],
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
      "Identificação": [
        "Neisseria meningitidis, conhecida como meningococo, é um diplococo Gram-negativo encapsulado que coloniza a nasofaringe humana e representa a principal causa de meningite bacteriana epidêmica.",
        "Além da meningite, pode causar meningococcemia fulminante, caracterizada por sepse rapidamente progressiva, coagulação intravascular disseminada, choque séptico e elevada mortalidade.",
        "O ser humano é o único reservatório conhecido, podendo permanecer colonizado de forma assintomática e atuar como fonte de transmissão.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png"
        }
      ],

      "Agente etiológico": [
        "Neisseria meningitidis pertence à família Neisseriaceae.",
        "É um diplococo Gram-negativo, oxidase positivo, catalase positivo, encapsulado e de transmissão exclusivamente humana.",
        "Os sorogrupos A, B, C, W, X e Y são responsáveis pela maioria dos casos de doença meningocócica invasiva."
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
        "Cápsula polissacarídica, principal estrutura relacionada à virulência e à classificação em sorogrupos.",
        "Lipooligossacarídeo (LOS), endotoxina responsável pela intensa resposta inflamatória sistêmica.",
        "Pili tipo IV, fundamentais para adesão inicial ao epitélio respiratório.",
        "Proteínas Opa e Opc, envolvidas na adesão e invasão celular.",
        "Porinas PorA e PorB, importantes na interação com o hospedeiro e na modulação da resposta imune.",
        "IgA1 protease, que facilita a colonização das mucosas respiratórias."
      ],

      "Principais fatores de virulência": [
        "A cápsula polissacarídica constitui o principal fator de virulência, protegendo a bactéria contra a fagocitose e a ação do complemento.",
        "Os pili tipo IV promovem aderência firme ao epitélio da nasofaringe, iniciando a colonização.",
        "As proteínas Opa e Opc fortalecem a adesão às células epiteliais e favorecem a invasão da mucosa.",
        "A IgA1 protease degrada a IgA secretora, permitindo colonização persistente da nasofaringe.",
        "O lipooligossacarídeo (LOS) atua como potente endotoxina, desencadeando intensa resposta inflamatória sistêmica.",
        "As proteínas PorA e PorB participam da interação com células do hospedeiro e contribuem para a evasão da resposta imune.",
        "A capacidade de sobreviver na corrente sanguínea favorece bacteremia e disseminação para meninges e outros órgãos."
      ],

      "Formas de infecção": [
        "A transmissão ocorre por gotículas respiratórias provenientes de indivíduos colonizados ou doentes.",
        "Após colonizar a nasofaringe, a bactéria pode permanecer como colonizadora assintomática ou invadir a mucosa respiratória.",
        "A disseminação hematogênica permite acometimento das meninges, pele, glândulas suprarrenais, articulações e outros órgãos."
      ],

      "Epidemiologia e fatores de risco": [
        "Crianças menores de cinco anos.",
        "Adolescentes e adultos jovens.",
        "Aglomerações (quartéis, dormitórios, creches e universidades).",
        "Contato domiciliar com caso confirmado.",
        "Asplenia anatômica ou funcional.",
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
        "A cápsula permite sobrevivência durante a bacteremia ao dificultar a fagocitose e a ativação do complemento.",
        "A disseminação hematogênica possibilita atravessar a barreira hematoencefálica, produzindo meningite bacteriana.",
        "Nas formas fulminantes ocorre intensa meningococcemia com liberação maciça de LOS, evoluindo para choque séptico, coagulação intravascular disseminada e falência múltipla de órgãos.",
        "Após eliminação pela resposta imune ou antibioticoterapia adequada, a infecção é resolvida, não havendo estado de latência."
      ],

      "Patogênese": [
        "A colonização inicia-se pela aderência à mucosa da nasofaringe mediada principalmente pelos pili tipo IV.",
        "As proteínas Opa e Opc fortalecem a adesão e favorecem a invasão das células epiteliais.",
        "Após atravessar o epitélio respiratório, a bactéria alcança a circulação sanguínea.",
        "A cápsula polissacarídica protege contra a fagocitose e a ação do complemento, permitindo intensa bacteremia.",
        "O LOS ativa macrófagos e células endoteliais, induzindo produção maciça de TNF-α, IL-1β, IL-6 e outras citocinas pró-inflamatórias.",
        "A intensa resposta inflamatória provoca vasodilatação, aumento da permeabilidade vascular, hipotensão, lesão endotelial difusa e coagulação intravascular disseminada.",
        "A travessia da barreira hematoencefálica permite infecção das leptomeninges, resultando em intenso infiltrado neutrofílico e exsudato purulento.",
        "Nas formas fulminantes ocorre púrpura, necrose hemorrágica das suprarrenais (síndrome de Waterhouse-Friderichsen), choque séptico e falência múltipla de órgãos."
      ],

      "Órgãos e células afetados": [
        "Coloniza inicialmente a nasofaringe.",
        "Nas formas invasivas acomete corrente sanguínea, meninges, endotélio vascular, pele, glândulas suprarrenais, articulações e múltiplos órgãos.",
        "Interage diretamente com células epiteliais respiratórias, células endoteliais e leucócitos circulantes.",
        "Os principais efetores da resposta imune são neutrófilos, macrófagos, células dendríticas, linfócitos B produtores de anticorpos anticapsulares e o sistema complemento."
      ],

      "Doenças associadas": [
        "Meningite meningocócica.",
        "Meningococcemia.",
        "Sepse meningocócica.",
        "Púrpura fulminante.",
        "Síndrome de Waterhouse-Friderichsen.",
        "Artrite séptica.",
        "Pericardite.",
        "Pneumonia meningocócica (incomum).",
        "Conjuntivite meningocócica (rara)."
      ],

      "Manifestações clínicas": [
        "A doença pode manifestar-se como meningite, meningococcemia isolada ou associação de ambas.",
        "Meningite: início abrupto de febre alta, cefaleia intensa, rigidez de nuca, náuseas, vômitos, fotofobia e alteração do nível de consciência.",
        "Podem ocorrer sinais meníngeos como Kernig e Brudzinski positivos.",
        "Convulsões e déficits neurológicos podem surgir nas formas graves.",
        "Meningococcemia: febre alta, calafrios, taquicardia e rápida evolução para choque séptico.",
        "O exantema petequial constitui achado clássico e pode evoluir para púrpura palpável e púrpura fulminante.",
        "A coagulação intravascular disseminada provoca necrose cutânea extensa e pode resultar em amputações.",
        "A síndrome de Waterhouse-Friderichsen caracteriza-se por hemorragia adrenal bilateral, insuficiência adrenal aguda, hipotensão refratária e elevada mortalidade.",
        "Em lactentes os sinais podem ser inespecíficos, incluindo irritabilidade, recusa alimentar, abaulamento de fontanela, hipotonia e letargia."
      ],

      "Achados para suspeita diagnóstica": [
        "Diplococos Gram-negativos intracelulares em neutrófilos.",
        "Meningite associada a petéquias ou púrpura.",
        "Febre alta de início súbito com rigidez de nuca.",
        "Choque séptico rapidamente progressivo.",
        "Púrpura fulminante.",
        "Contato próximo com caso confirmado.",
        "Deficiência dos componentes terminais do complemento ou uso de eculizumabe.",
        "Líquor purulento.",
        "Hemocultura positiva.",
        "Síndrome de Waterhouse-Friderichsen."
      ],

      "Diagnóstico": [
        "O diagnóstico deve ser realizado rapidamente devido à elevada mortalidade da doença meningocócica invasiva.",
        "A punção lombar constitui o principal exame quando não há contraindicação clínica.",
        "O líquor apresenta aspecto turvo, pleocitose neutrofílica intensa, proteínas elevadas e glicose reduzida.",
        "A coloração de Gram pode demonstrar diplococos Gram-negativos intracelulares no interior de neutrófilos.",
        "A cultura do líquor permanece como método padrão para confirmação microbiológica.",
        "Hemoculturas devem ser coletadas antes do início da antibioticoterapia sempre que possível.",
        "A PCR apresenta elevada sensibilidade e permanece positiva mesmo após o início dos antibióticos.",
        "Testes de aglutinação em látex podem detectar antígenos capsulares em situações específicas.",
        "Tomografia computadorizada deve preceder a punção lombar apenas quando houver sinais de hipertensão intracraniana ou risco de herniação.",
        "A identificação do sorogrupo orienta medidas de vigilância epidemiológica e estratégias vacinais."
      ],

      "Achados histológicos": [
        "Leptomeninges com intenso infiltrado neutrofílico e abundante exsudato purulento.",
        "Espaço subaracnoide preenchido por neutrófilos, fibrina e colônias bacterianas.",
        "Vasculite e trombose de pequenos vasos.",
        "Necrose hemorrágica bilateral das glândulas suprarrenais na síndrome de Waterhouse-Friderichsen.",
        "Microtrombos disseminados em múltiplos órgãos durante a coagulação intravascular disseminada.",
        "Necrose cutânea isquêmica nas áreas de púrpura fulminante."
      ],

      "Lâminas clássicas": [
        "Diplococos Gram-negativos em forma de grão de café.",
        "Diplococos intracelulares no interior de neutrófilos.",
        "Leptomeninges com exsudato purulento abundante.",
        "Hemorragia adrenal bilateral (síndrome de Waterhouse-Friderichsen).",
        "Microtrombos vasculares associados à coagulação intravascular disseminada.",
        "Necrose hemorrágica cutânea da púrpura fulminante."
      ],

      "Alterações laboratoriais": [
        "Líquor: pleocitose neutrofílica intensa, característica da meningite bacteriana.",
        "Proteínas muito elevadas no líquor: refletem importante aumento da permeabilidade da barreira hematoencefálica.",
        "Hipoglicorraquia: decorre do consumo de glicose por bactérias e neutrófilos.",
        "Diplococos Gram-negativos intracelulares no Gram do líquor: altamente sugestivos de meningococo.",
        "Hemoculturas positivas: confirmam meningococcemia nas formas invasivas.",
        "PCR positiva para N. meningitidis: confirma o diagnóstico mesmo após antibioticoterapia.",
        "Leucocitose com neutrofilia: representa intensa resposta inflamatória sistêmica.",
        "PCR e procalcitonina elevadas: sugerem infecção bacteriana grave.",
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_coco_gram_negativo.png"
        }
      ],

      "Imunologia detalhada": [
        "Macrófagos e células dendríticas reconhecem o lipooligossacarídeo (LOS) principalmente por meio do TLR4.",
        "A ativação desses receptores induz intensa produção de TNF-α, IL-1β, IL-6 e quimiocinas, promovendo recrutamento maciço de neutrófilos.",
        "Os neutrófilos constituem as principais células efetoras durante a meningite meningocócica, realizando fagocitose e destruição bacteriana.",
        "O sistema complemento exerce papel essencial na eliminação do meningococo encapsulado por meio da opsonização por C3b e da formação do complexo de ataque à membrana (C5b-9).",
        "Deficiências dos componentes terminais do complemento (C5-C9) aumentam significativamente o risco de doença meningocócica invasiva.",
        "Células dendríticas apresentam antígenos aos linfócitos T CD4+, promovendo ativação da resposta humoral.",
        "Linfócitos B produzem anticorpos anticapsulares, favorecendo intensa opsonização e ativação da via clássica do complemento.",
        "O baço desempenha papel fundamental na remoção de meningococos opsonizados da circulação sanguínea.",
        "Grande parte das manifestações graves resulta da resposta inflamatória sistêmica desencadeada pelo LOS, e não apenas da multiplicação bacteriana."
      ],

      "Evasão imune": [
        "A cápsula polissacarídica constitui o principal mecanismo de evasão imune, reduzindo significativamente a fagocitose e a deposição de complemento.",
        "A proteína ligadora do fator H (fHbp) recruta fator H do complemento, inibindo a ativação da via alternativa.",
        "A IgA1 protease degrada a IgA secretora das mucosas respiratórias, favorecendo colonização persistente.",
        "A elevada variabilidade antigênica dos pili, das proteínas Opa e da PorA dificulta o reconhecimento pelos anticorpos previamente produzidos.",
        "Modificações estruturais do LOS reduzem parcialmente o reconhecimento pelo sistema imune.",
        "A sobrevivência na corrente sanguínea permite intensa bacteremia antes da eliminação imunológica.",
        "A rápida multiplicação bacteriana promove grande liberação de LOS, desencadeando choque séptico antes do controle da infecção."
      ],

      "Vigilância": [
        "A doença meningocócica invasiva é de notificação compulsória imediata.",
        "A vigilância epidemiológica acompanha a incidência da doença, os sorogrupos circulantes e a ocorrência de surtos.",
        "Todo caso suspeito deve ser comunicado imediatamente às autoridades de saúde.",
        "A identificação do sorogrupo auxilia no monitoramento epidemiológico e na definição das estratégias vacinais.",
        "O monitoramento da resistência antimicrobiana orienta o tratamento e a quimioprofilaxia dos contactantes."
      ],

      "Prevenção e controle": [
        "A vacinação representa a principal medida de prevenção da doença meningocócica invasiva.",
        "Existem vacinas conjugadas contra os sorogrupos A, C, W e Y, além de vacinas específicas contra o sorogrupo B.",
        "Pacientes com asplenia, deficiência do complemento, uso de eculizumabe ou ravulizumabe e outras imunodeficiências devem receber esquemas vacinais específicos.",
        "Contactantes íntimos devem receber quimioprofilaxia o mais precocemente possível, preferencialmente nas primeiras 24 horas.",
        "Rifampicina, ciprofloxacino ou ceftriaxona constituem as principais opções para quimioprofilaxia.",
        "Pacientes hospitalizados devem permanecer em precaução para gotículas até 24 horas após o início da antibioticoterapia eficaz."
      ],

      "Tratamento": [
        "A antibioticoterapia deve ser iniciada imediatamente diante da suspeita clínica, sem aguardar confirmação laboratorial.",
        "Ceftriaxona ou cefotaxima constituem os antibióticos de escolha para o tratamento empírico inicial.",
        "Após confirmação da sensibilidade, pode-se utilizar penicilina G cristalina em cepas totalmente sensíveis.",
        "Pacientes com meningococcemia necessitam de suporte intensivo, incluindo reposição volêmica, drogas vasoativas e tratamento do choque séptico.",
        "A coagulação intravascular disseminada deve ser tratada conforme a necessidade clínica.",
        "Necrose extensa de extremidades pode exigir desbridamento cirúrgico ou amputações.",
        "Na síndrome de Waterhouse-Friderichsen deve-se iniciar imediatamente reposição de corticosteroides associada ao tratamento do choque."
      ],

      "Resistência medicamentosa": [
        "A maioria das cepas permanece altamente sensível às cefalosporinas de terceira geração.",
        "A resistência à penicilina ocorre principalmente por alterações nas proteínas ligadoras de penicilina (PBPs).",
        "A produção de β-lactamase é rara em Neisseria meningitidis.",
        "Casos esporádicos de resistência à rifampicina e à ciprofloxacina já foram descritos, exigindo vigilância microbiológica.",
        "O monitoramento contínuo da suscetibilidade antimicrobiana orienta tanto o tratamento quanto a quimioprofilaxia dos contactantes."
      ],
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
      "Identificação": [
        "Haemophilus influenzae é um cocobacilo Gram-negativo pleomórfico que coloniza a nasofaringe humana.",
        "O sorotipo b encapsulado (Hib) foi uma das principais causas de meningite bacteriana em crianças antes da introdução da vacinação conjugada.",
        "Atualmente, a incidência de doença invasiva por Hib reduziu drasticamente nos países com elevada cobertura vacinal, enquanto as cepas não tipáveis permanecem importantes causas de infecções respiratórias.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png"
        }
      ],

      "Agente etiológico": [
        "Haemophilus influenzae pertence à família Pasteurellaceae.",
        "Pode ser encapsulado (sorotipos a-f) ou não tipável (NTHi).",
        "O sorotipo b (Hib) apresenta maior potencial invasivo devido à cápsula polissacarídica PRP (polirribosil-ribitol-fosfato).",
        "As cepas não tipáveis (NTHi) estão principalmente associadas a infecções localizadas das vias respiratórias."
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
        "Coloniza a nasofaringe humana."
      ],

      "Estruturas importantes": [
        "Cápsula polissacarídica PRP.",
        "Lipooligossacarídeo (LOS).",
        "Pili.",
        "Proteínas de membrana externa.",
        "IgA1 protease."
      ],

      "Principais fatores de virulência": [
        "A cápsula PRP constitui o principal fator de virulência do Hib, protegendo contra fagocitose e ação do complemento.",
        "Os pili promovem aderência ao epitélio respiratório.",
        "A IgA1 protease degrada a IgA secretora das mucosas, favorecendo colonização persistente.",
        "O lipooligossacarídeo (LOS) desencadeia intensa resposta inflamatória e lesão endotelial.",
        "Proteínas de membrana externa participam da invasão tecidual e da sobrevivência bacteriana.",
        "As cepas não tipáveis apresentam elevada capacidade de formar biofilmes nas vias respiratórias."
      ],

      "Formas de infecção": [
        "A transmissão ocorre por gotículas respiratórias provenientes de indivíduos colonizados ou infectados.",
        "Após colonizar a nasofaringe, a bactéria pode permanecer como colonizadora assintomática ou invadir a mucosa respiratória.",
        "A disseminação hematogênica permite acometer meninges, epiglote, pulmões, ouvido médio, seios paranasais, articulações e outros órgãos.",
        "As cepas não tipáveis causam principalmente infecções locais por contiguidade das vias aéreas superiores."
      ],

      "Epidemiologia e fatores de risco": [
        "Crianças menores de cinco anos.",
        "Ausência de vacinação contra Hib.",
        "Creches e ambientes com grande contato interpessoal.",
        "Imunodeficiências.",
        "Asplenia.",
        "Infecção pelo HIV.",
        "Baixo nível socioeconômico.",
        "Tabagismo passivo.",
        "Contato domiciliar com indivíduos colonizados."
      ],

      "Ciclo de vida": [
        "A bactéria é transmitida por secreções respiratórias entre indivíduos.",
        "Coloniza inicialmente a nasofaringe utilizando pili e proteínas de adesão.",
        "Na maioria dos indivíduos permanece apenas como colonizadora assintomática.",
        "Em indivíduos suscetíveis atravessa o epitélio respiratório e alcança a corrente sanguínea.",
        "A cápsula PRP permite sobrevivência durante a bacteremia ao dificultar a fagocitose e a ação do complemento.",
        "A disseminação hematogênica possibilita atingir meninges, epiglote, pulmões, articulações e outros órgãos.",
        "Nas meninges ocorre intensa resposta inflamatória neutrofílica com formação de exsudato purulento.",
        "A eliminação depende principalmente de anticorpos anticapsulares e da ativação eficiente do sistema complemento."
      ],

      "Patogênese": [
        "A colonização inicia-se pela aderência ao epitélio respiratório mediada por pili e proteínas de membrana externa.",
        "A IgA1 protease reduz a eficácia da imunidade de mucosa, favorecendo persistência na nasofaringe.",
        "Após atravessar a mucosa respiratória, a bactéria alcança a circulação sanguínea.",
        "A cápsula PRP protege contra fagocitose e permite disseminação hematogênica.",
        "A travessia da barreira hematoencefálica resulta em intensa inflamação das leptomeninges.",
        "Macrófagos ativados pelo LOS produzem TNF-α, IL-1β e IL-6, promovendo intenso recrutamento de neutrófilos.",
        "O exsudato purulento aumenta a pressão intracraniana, compromete a circulação do líquor e favorece lesão neurológica."
      ],

      "Órgãos e células afetados": [
        "Coloniza inicialmente a nasofaringe.",
        "Nas formas invasivas acomete corrente sanguínea, meninges, ouvido médio, seios paranasais, epiglote, pulmões, articulações e outros órgãos.",
        "Interage diretamente com células epiteliais respiratórias, células endoteliais e leucócitos circulantes.",
        "Os principais efetores da resposta imune são neutrófilos, macrófagos, células dendríticas, linfócitos B produtores de anticorpos anticapsulares e o sistema complemento."
      ],

      "Doenças associadas": [
        "Meningite bacteriana.",
        "Epiglotite aguda.",
        "Pneumonia.",
        "Otite média aguda.",
        "Sinusite.",
        "Bacteremia.",
        "Sepse.",
        "Artrite séptica.",
        "Celulite.",
        "Conjuntivite."
      ],

      "Manifestações clínicas": [
        "As manifestações clínicas variam conforme o sítio da infecção e a presença ou não de doença invasiva.",
        "Meningite: febre alta, cefaleia intensa, rigidez de nuca, vômitos, fotofobia, alteração do nível de consciência e convulsões.",
        "Lactentes podem apresentar irritabilidade, recusa alimentar, letargia, abaulamento de fontanela e crises convulsivas.",
        "Epiglotite: febre alta, odinofagia intensa, disfagia, sialorreia, voz abafada, estridor inspiratório e risco iminente de obstrução das vias aéreas.",
        "Pneumonia: febre, tosse, dispneia e infiltrado pulmonar.",
        "Otite média e sinusite: otalgia, rinorreia purulenta, obstrução nasal e dor facial, principalmente pelas cepas não tipáveis.",
        "Artrite séptica e celulite podem ocorrer nas formas invasivas.",
        "Pacientes imunossuprimidos apresentam maior risco de bacteremia, sepse e disseminação hematogênica."
      ],

      "Achados para suspeita diagnóstica": [
        "Cocobacilos Gram-negativos pleomórficos.",
        "Necessidade dos fatores X (hemina) e V (NAD) para crescimento.",
        "Crescimento em ágar chocolate.",
        "Meningite em criança não vacinada contra Hib.",
        "Epiglotite aguda.",
        "Líquor purulento com pleocitose neutrofílica.",
        "Hipoglicorraquia.",
        "Hemocultura positiva.",
        "PCR positiva para H. influenzae.",
        "Ausência de vacinação contra Hib."
      ],

      "Diagnóstico": [
        "O diagnóstico deve ser realizado rapidamente devido à elevada morbimortalidade das formas invasivas por Hib.",
        "A punção lombar constitui o principal exame na suspeita de meningite, quando não houver contraindicações.",
        "O líquor apresenta aspecto turvo, pleocitose neutrofílica intensa, proteínas elevadas e glicose reduzida.",
        "A coloração de Gram evidencia cocobacilos Gram-negativos pleomórficos.",
        "A cultura deve ser realizada em ágar chocolate suplementado com os fatores X (hemina) e V (NAD).",
        "A PCR apresenta elevada sensibilidade, inclusive após o início da antibioticoterapia.",
        "A pesquisa de antígeno capsular pode auxiliar em situações específicas.",
        "Hemoculturas devem ser coletadas antes do início da antibioticoterapia sempre que possível.",
        "Radiografia de tórax pode ser indicada quando houver suspeita de pneumonia associada.",
        "Na epiglotite, o diagnóstico é predominantemente clínico e a manipulação das vias aéreas deve ser realizada com extrema cautela devido ao risco de obstrução completa."
      ],

      "Achados histológicos": [
        "Leptomeninges preenchidas por intenso infiltrado neutrofílico.",
        "Espaço subaracnoide contendo abundante exsudato purulento.",
        "Congestão vascular e edema cerebral.",
        "Vasculite e trombose de pequenos vasos podem ocorrer nas formas graves.",
        "Epiglote com edema intenso, infiltrado neutrofílico e congestão vascular.",
        "Pulmão com infiltrado neutrofílico e consolidação nas pneumonias bacterianas.",
        "Os achados histológicos refletem inflamação bacteriana supurativa, sem alterações exclusivas de H. influenzae."
      ],

      "Lâminas clássicas": [
        "Coloração de Gram mostrando cocobacilos Gram-negativos pleomórficos.",
        "Leptomeninges com exsudato purulento abundante.",
        "Epiglote intensamente edemaciada com infiltrado neutrofílico.",
        "Pulmão com consolidação alveolar e exsudato supurativo.",
        "Crescimento típico em ágar chocolate.",
        "Teste demonstrando dependência dos fatores X (hemina) e V (NAD)."
      ],

      "Alterações laboratoriais": [
        "Líquor: pleocitose neutrofílica intensa, característica da meningite bacteriana.",
        "Proteínas elevadas no líquor: refletem aumento da permeabilidade da barreira hematoencefálica.",
        "Hipoglicorraquia: decorre do consumo de glicose por bactérias e neutrófilos.",
        "Leucocitose com neutrofilia: indica intensa resposta inflamatória sistêmica.",
        "PCR e procalcitonina elevadas: sugerem infecção bacteriana invasiva.",
        "Hemoculturas positivas: confirmam bacteremia quando presente.",
        "PCR para H. influenzae positiva: identifica rapidamente o agente etiológico.",
        "Cultura positiva apenas em meios contendo os fatores X (hemina) e V (NAD): característica microbiológica importante para identificação."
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
        "Falência múltipla de órgãos.",
        "Óbito."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Coco_Gram_Negativo.png"
        }
      ],

      "Imunologia detalhada": [
        "Macrófagos e células dendríticas reconhecem o lipooligossacarídeo (LOS) principalmente por meio do TLR4.",
        "A ativação desses receptores induz produção de TNF-α, IL-1β, IL-6 e quimiocinas, promovendo intenso recrutamento de neutrófilos.",
        "Os neutrófilos constituem as principais células efetoras durante as infecções invasivas por H. influenzae, realizando fagocitose e destruição bacteriana.",
        "O sistema complemento promove opsonização por C3b e facilita a fagocitose das bactérias encapsuladas.",
        "Células dendríticas apresentam antígenos aos linfócitos T CD4+, estimulando a resposta humoral.",
        "Os linfócitos B produzem anticorpos IgG dirigidos principalmente contra a cápsula PRP, promovendo intensa opsonização e ativação da via clássica do complemento.",
        "Lactentes apresentam maior suscetibilidade devido à imaturidade da resposta contra antígenos polissacarídicos.",
        "As vacinas conjugadas ligam o polissacarídeo PRP a uma proteína transportadora, tornando a resposta dependente de linfócitos T e induzindo memória imunológica duradoura.",
        "Grande parte da lesão tecidual resulta da intensa resposta inflamatória desencadeada pelo LOS."
      ],

      "Evasão imune": [
        "A cápsula polissacarídica PRP constitui o principal mecanismo de evasão imune, reduzindo a deposição de complemento e dificultando a fagocitose.",
        "A IgA1 protease degrada a IgA secretora das mucosas respiratórias, favorecendo colonização persistente.",
        "As cepas não tipáveis produzem biofilme, aumentando a persistência nas vias respiratórias e reduzindo a ação de anticorpos e antimicrobianos.",
        "Proteínas de membrana externa apresentam variação antigênica, dificultando o reconhecimento pelo sistema imune.",
        "A sobrevivência na corrente sanguínea é favorecida pela cápsula e pela resistência parcial à ação do complemento.",
        "A rápida disseminação hematogênica permite invasão das meninges antes da eliminação completa pela resposta imune.",
        "Pacientes com deficiência de anticorpos ou asplenia apresentam maior dificuldade para eliminar cepas encapsuladas."
      ],

      "Vigilância": [
        "A doença invasiva por Haemophilus influenzae é de notificação compulsória em diversos países.",
        "A vigilância epidemiológica monitora principalmente os casos causados pelo sorotipo b (Hib), os sorotipos circulantes e a ocorrência de surtos.",
        "O monitoramento da cobertura vacinal permite avaliar a efetividade dos programas de imunização.",
        "A vigilância microbiológica acompanha o perfil de resistência aos antimicrobianos e a distribuição das cepas encapsuladas e não tipáveis."
      ],

      "Prevenção e controle": [
        "A vacinação contra Hib constitui a principal medida de prevenção da doença invasiva.",
        "A vacina conjugada contra o polissacarídeo PRP integra o calendário vacinal infantil e promove memória imunológica duradoura.",
        "Contactantes domiciliares de casos confirmados podem necessitar de quimioprofilaxia com rifampicina, principalmente quando houver crianças pequenas não completamente vacinadas ou imunodeprimidos no domicílio.",
        "Higienização das mãos e etiqueta respiratória reduzem a transmissão por gotículas.",
        "Pacientes hospitalizados devem permanecer sob precaução para gotículas durante as primeiras 24 horas após o início da antibioticoterapia eficaz.",
        "O diagnóstico e o tratamento precoces reduzem a transmissão e a ocorrência de complicações."
      ],

      "Tratamento": [
        "A antibioticoterapia deve ser iniciada imediatamente diante da suspeita de meningite bacteriana.",
        "Ceftriaxona ou cefotaxima constituem o tratamento empírico de escolha para meningite por H. influenzae.",
        "Após confirmação microbiológica e avaliação da sensibilidade, o esquema pode ser ajustado conforme o perfil da cepa.",
        "Dexametasona administrada antes ou juntamente com a primeira dose de antibiótico reduz a resposta inflamatória meníngea e o risco de perda auditiva permanente em crianças.",
        "Pacientes com sepse necessitam de suporte intensivo, reposição volêmica, drogas vasoativas e tratamento das complicações.",
        "Na epiglotite, a prioridade inicial é garantir a permeabilidade das vias aéreas antes da realização de exames diagnósticos.",
        "Otite, sinusite e outras infecções localizadas podem exigir drenagem quando indicada, associada à antibioticoterapia."
      ],

      "Resistência medicamentosa": [
        "O principal mecanismo de resistência aos β-lactâmicos consiste na produção de β-lactamases, principalmente TEM-1 e ROB-1, que hidrolisam ampicilina e amoxicilina.",
        "Algumas cepas apresentam resistência por alterações das proteínas ligadoras de penicilina (BLNAR), mesmo sem produção de β-lactamase.",
        "As cefalosporinas de terceira geração permanecem altamente eficazes para meningite invasiva na maioria das cepas.",
        "A vigilância microbiológica é importante devido ao aumento gradual de cepas resistentes em diferentes regiões.",
        "O antibiograma orienta o ajuste definitivo da antibioticoterapia."
      ],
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
      "Identificação": [
        "Streptococcus pneumoniae é um diplococo Gram-positivo encapsulado e a principal causa de meningite bacteriana em adultos.",
        "A meningite geralmente ocorre após disseminação hematogênica a partir de pneumonia, sinusite, otite média, mastoidite ou bacteremia.",
        "Apresenta elevada mortalidade e importante risco de sequelas neurológicas permanentes.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png"
        }
      ],

      "Agente etiológico": [
        "Streptococcus pneumoniae, também conhecido como pneumococo.",
        "Pertence ao grupo dos estreptococos α-hemolíticos.",
        "Possui mais de 100 sorotipos capsulares, definidos pela composição da cápsula polissacarídica."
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

      "Principais fatores de virulência": [
        "A cápsula polissacarídica impede a fagocitose e constitui o principal fator de virulência.",
        "A pneumolisina provoca lise celular, dano ao epitélio respiratório e intensa resposta inflamatória.",
        "A autolisina promove lise bacteriana com liberação de pneumolisina e componentes inflamatórios da parede celular.",
        "A IgA1 protease favorece colonização da nasofaringe ao degradar IgA secretora.",
        "As proteínas ligadoras de colina aumentam a aderência ao epitélio respiratório e interferem na ativação do complemento.",
        "A formação de biofilme favorece colonização persistente da nasofaringe."
      ],

      "Formas de infecção": [
        "A transmissão ocorre por gotículas respiratórias.",
        "Após colonizar a nasofaringe, a bactéria pode disseminar-se para ouvido médio, seios paranasais ou pulmões.",
        "Em indivíduos suscetíveis ocorre bacteremia, permitindo atravessar a barreira hematoencefálica e produzir meningite."
      ],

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
        "Implante coclear.",
        "Ausência de vacinação."
      ],

      "Ciclo de vida": [
        "A bactéria é transmitida por gotículas respiratórias.",
        "Coloniza inicialmente a nasofaringe.",
        "Pode permanecer como colonização assintomática por semanas ou meses.",
        "Quando ocorre quebra das defesas locais, dissemina-se para ouvido médio, seios paranasais ou pulmões.",
        "A bacteremia permite atingir diversos órgãos, incluindo as meninges.",
        "Após atravessar a barreira hematoencefálica, instala-se intensa inflamação purulenta do espaço subaracnoide.",
        "O tratamento adequado elimina a bactéria, porém a resposta inflamatória intensa pode deixar sequelas neurológicas."
      ],

      "Patogênese": [
        "A colonização inicia-se na nasofaringe por adesão ao epitélio respiratório.",
        "A IgA1 protease facilita persistência nas mucosas.",
        "A cápsula permite sobrevivência durante a bacteremia ao dificultar a opsonização e a fagocitose.",
        "Após atingir o sistema nervoso central, ocorre intensa ativação inflamatória mediada por peptidoglicano, ácido teicoico e pneumolisina.",
        "Macrófagos liberam TNF-α, IL-1β e IL-6, promovendo intenso recrutamento de neutrófilos.",
        "Forma-se abundante exsudato purulento nas leptomeninges.",
        "Edema cerebral, vasculite, trombose vascular e aumento da pressão intracraniana explicam grande parte das complicações neurológicas."
      ],

      "Órgãos e células afetados": [
        "Coloniza inicialmente a nasofaringe.",
        "Nas formas invasivas pode acometer pulmões, ouvido médio, seios paranasais, corrente sanguínea e meninges.",
        "Também pode acometer articulações, endocárdio e peritônio.",
        "Interage com células epiteliais respiratórias, células endoteliais, macrófagos e neutrófilos.",
        "A resposta imune envolve principalmente neutrófilos, macrófagos, células dendríticas, linfócitos B produtores de anticorpos anticapsulares e sistema complemento."
      ],

      "Doenças associadas": [
        "Meningite pneumocócica.",
        "Pneumonia pneumocócica.",
        "Otite média aguda.",
        "Sinusite bacteriana.",
        "Mastoidite.",
        "Bacteremia.",
        "Sepse.",
        "Artrite séptica.",
        "Endocardite.",
        "Peritonite."
      ],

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
        "Otite, sinusite ou mastoidite prévias.",
        "Líquor purulento.",
        "Hipoglicorraquia.",
        "Hemocultura positiva.",
        "Paciente asplênico, com fístula liquórica, implante coclear ou não vacinado."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Coco_Gram_Positivo.png"
        }
      ],

      "Imunologia detalhada": [
        "Macrófagos reconhecem peptidoglicano, ácido teicoico e pneumolisina principalmente por meio do TLR2.",
        "A ativação dessas células induz produção de TNF-α, IL-1β, IL-6 e quimiocinas inflamatórias.",
        "Neutrófilos constituem as principais células efetoras durante a meningite pneumocócica.",
        "O sistema complemento promove deposição de C3b e intensa opsonização da bactéria encapsulada.",
        "Linfócitos B produzem anticorpos anticapsulares, fundamentais para eliminação do pneumococo.",
        "O baço participa da remoção de bactérias encapsuladas da circulação.",
        "Pacientes asplênicos apresentam elevado risco de doença pneumocócica invasiva.",
        "Grande parte da lesão neurológica resulta da intensa resposta inflamatória desencadeada após lise bacteriana."
      ],

      "Evasão imune": [
        "A cápsula polissacarídica constitui o principal mecanismo de evasão imune, dificultando deposição de C3b e reduzindo fagocitose.",
        "A existência de mais de 100 sorotipos capsulares permite reinfecções e dificulta imunidade universal.",
        "A IgA1 protease degrada IgA secretora das mucosas respiratórias, favorecendo colonização da nasofaringe.",
        "A pneumolisina lesiona células epiteliais, neutrófilos e células ciliadas, prejudicando a depuração mucociliar.",
        "A autolisina promove lise bacteriana controlada, liberando pneumolisina e componentes inflamatórios da parede celular.",
        "Proteínas ligadoras de colina interferem na ativação do complemento e aumentam a aderência ao epitélio respiratório.",
        "O biofilme favorece colonização persistente da nasofaringe.",
        "Pacientes asplênicos têm dificuldade importante para eliminar bactérias encapsuladas."
      ],

      "Vigilância": [
        "A doença pneumocócica invasiva deve ser monitorada por sistemas de vigilância conforme protocolos locais.",
        "A vigilância acompanha sorotipos circulantes, cobertura vacinal e perfil de resistência antimicrobiana.",
        "Casos de meningite pneumocócica devem ser reconhecidos precocemente devido à elevada mortalidade e risco de sequelas.",
        "O monitoramento epidemiológico orienta estratégias vacinais e atualização dos esquemas de prevenção."
      ],

      "Prevenção e controle": [
        "A vacinação representa a principal medida para prevenção da doença pneumocócica invasiva.",
        "Vacinas conjugadas induzem resposta dependente de linfócitos T e memória imunológica duradoura.",
        "A vacina polissacarídica PPSV23 amplia a cobertura contra sorotipos adicionais em grupos de risco.",
        "Crianças, idosos, pacientes asplênicos, imunossuprimidos e portadores de doenças crônicas devem manter esquema vacinal atualizado.",
        "Pacientes com fístula liquórica ou implante coclear apresentam maior risco para meningite pneumocócica e devem ser vacinados.",
        "Higiene das mãos, etiqueta respiratória e redução da transmissão de infecções respiratórias auxiliam na prevenção."
      ],

      "Tratamento": [
        "A antibioticoterapia deve ser iniciada imediatamente diante da suspeita de meningite bacteriana.",
        "Vancomicina associada à ceftriaxona ou cefotaxima constitui o esquema empírico inicial devido ao aumento da resistência à penicilina.",
        "Após resultado do antibiograma, o tratamento pode ser direcionado conforme a sensibilidade da cepa.",
        "Penicilina G cristalina pode ser utilizada apenas em cepas comprovadamente sensíveis.",
        "Dexametasona administrada antes ou juntamente com a primeira dose de antibiótico reduz a resposta inflamatória meníngea e diminui principalmente o risco de perda auditiva.",
        "Pacientes graves necessitam de suporte intensivo, controle da hipertensão intracraniana, tratamento das convulsões e monitorização neurológica.",
        "Complicações como hidrocefalia, abscessos e ventriculite podem exigir abordagem neurocirúrgica."
      ],

      "Resistência medicamentosa": [
        "O principal mecanismo de resistência aos β-lactâmicos ocorre por alterações das proteínas ligadoras de penicilina (PBPs).",
        "Essas alterações reduzem a afinidade pela penicilina e por algumas cefalosporinas.",
        "Diferentemente de muitas bactérias Gram-negativas, o pneumococo raramente utiliza β-lactamases como mecanismo de resistência.",
        "Também podem ocorrer cepas resistentes aos macrolídeos por metilação ribossomal (ermB) ou bombas de efluxo (mefA).",
        "Resistência à tetraciclina e ao sulfametoxazol-trimetoprim também pode ser observada em algumas regiões.",
        "O antibiograma é fundamental para adequação da antibioticoterapia definitiva."
      ],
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
      "Identificação": [
        "Streptococcus agalactiae é um coco Gram-positivo β-hemolítico encapsulado pertencente ao grupo B de Lancefield.",
        "É uma das principais causas de sepse neonatal precoce e meningite bacteriana neonatal.",
        "Também pode causar infecções invasivas em gestantes, idosos e indivíduos imunossuprimidos.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png"
        }
      ],

      "Agente etiológico": [
        "Streptococcus agalactiae, também chamado de Estreptococo do Grupo B (EGB/GBS).",
        "Pertence ao grupo B da classificação de Lancefield.",
        "É β-hemolítico, catalase negativo e encapsulado.",
        "A cápsula rica em ácido siálico constitui seu principal fator de virulência."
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

      "Principais fatores de virulência": [
        "A cápsula rica em ácido siálico reduz a ativação do complemento e dificulta a fagocitose.",
        "A β-hemolisina/citolisina lesa células epiteliais, endoteliais e fagócitos, facilitando invasão tecidual.",
        "Os pili favorecem aderência ao epitélio vaginal, intestinal, respiratório e às células endoteliais.",
        "As proteínas de adesão facilitam colonização de mucosas e invasão de barreiras biológicas.",
        "O fator CAMP potencializa hemólise na presença da β-toxina de Staphylococcus aureus.",
        "A capacidade de sobreviver na corrente sanguínea favorece bacteremia e disseminação para pulmões e sistema nervoso central."
      ],

      "Formas de infecção": [
        "A principal forma de infecção ocorre durante o parto, quando o recém-nascido entra em contato com secreções vaginais colonizadas.",
        "Também pode ocorrer transmissão ascendente durante a gestação, causando corioamnionite, parto prematuro e infecção fetal.",
        "Em adultos, a doença invasiva geralmente resulta da própria colonização do trato gastrointestinal ou genital."
      ],

      "Epidemiologia e fatores de risco": [
        "Colonização materna pelo EGB.",
        "Parto prematuro.",
        "Ruptura prolongada das membranas (>18 horas).",
        "Febre intraparto.",
        "Bacteriúria por EGB durante a gestação.",
        "História prévia de recém-nascido com doença invasiva por EGB.",
        "Idosos.",
        "Diabetes mellitus.",
        "Neoplasias.",
        "Imunossupressão."
      ],

      "Ciclo de vida": [
        "A bactéria coloniza o trato gastrointestinal humano e pode alcançar o trato genital feminino.",
        "Durante a gestação, permanece frequentemente assintomática na mãe.",
        "No parto, o recém-nascido entra em contato com secreções colonizadas.",
        "A bactéria coloniza inicialmente pele, mucosas e trato respiratório do neonato.",
        "Em recém-nascidos suscetíveis ocorre invasão da corrente sanguínea.",
        "A bacteremia permite disseminação para pulmões e meninges.",
        "Nas meninges desenvolve-se resposta inflamatória neutrofílica intensa, responsável pela meningite neonatal.",
        "A profilaxia antibiótica intraparto interrompe esse ciclo e reduz drasticamente a transmissão vertical."
      ],

      "Patogênese": [
        "Após colonização do recém-nascido, proteínas de adesão promovem fixação ao epitélio respiratório.",
        "A β-hemolisina/citolisina lesa as barreiras epiteliais e facilita invasão da circulação.",
        "A cápsula rica em ácido siálico reduz a ativação do complemento e dificulta a fagocitose.",
        "A bacteremia permite atravessar a barreira hematoencefálica.",
        "Macrófagos reconhecem peptidoglicano e ácido lipoteicoico principalmente por TLR2.",
        "A produção de TNF-α, IL-1β e IL-6 promove intenso recrutamento de neutrófilos.",
        "Forma-se exsudato purulento nas leptomeninges, podendo ocorrer edema cerebral, aumento da pressão intracraniana e sequelas neurológicas."
      ],

      "Órgãos e células afetados": [
        "Coloniza principalmente o trato gastrointestinal e o trato genital feminino.",
        "Após transmissão vertical, pode acometer pulmões, corrente sanguínea, meninges, cérebro, ossos, articulações e trato urinário do recém-nascido.",
        "Em adultos pode acometer trato urinário, pele, partes moles, ossos, articulações, válvulas cardíacas e corrente sanguínea.",
        "As principais células envolvidas na resposta imune são neutrófilos, macrófagos, células dendríticas, células endoteliais, linfócitos B e componentes do sistema complemento."
      ],

      "Doenças associadas": [
        "Sepse neonatal precoce.",
        "Pneumonia neonatal.",
        "Meningite neonatal.",
        "Sepse neonatal tardia.",
        "Corioamnionite.",
        "Endometrite puerperal.",
        "Bacteriúria ou infecção urinária na gestação.",
        "Bacteremia em adultos.",
        "Artrite séptica.",
        "Osteomielite.",
        "Endocardite.",
        "Infecções de pele e partes moles."
      ],

      "Manifestações clínicas": [
        "A doença neonatal precoce manifesta-se nas primeiras 24 a 48 horas de vida, predominando sepse, pneumonia e insuficiência respiratória.",
        "A doença neonatal tardia ocorre entre 7 e 90 dias de vida, sendo a meningite sua principal manifestação.",
        "Recém-nascidos podem apresentar febre ou hipotermia, irritabilidade, letargia, recusa alimentar, sucção fraca e choro inconsolável.",
        "Podem ocorrer abaulamento da fontanela, convulsões, apneia, hipotonia e alteração do nível de consciência.",
        "A sepse pode evoluir rapidamente para choque séptico e falência de múltiplos órgãos.",
        "Em adultos, pode causar bacteremia, infecção urinária, artrite séptica, osteomielite, endocardite e infecções de pele e partes moles.",
        "Em gestantes, pode causar corioamnionite, endometrite puerperal e bacteriúria."
      ],

      "Achados para suspeita diagnóstica": [
        "Recém-nascido com sepse precoce.",
        "Meningite em lactente menor de três meses.",
        "Mãe colonizada por estreptococo do grupo B.",
        "Ruptura prolongada de membranas.",
        "Febre intraparto.",
        "Bacteriúria por EGB durante a gestação.",
        "Cocos Gram-positivos em cadeias.",
        "β-hemólise em ágar sangue.",
        "Teste CAMP positivo.",
        "Hidrólise do hipurato positiva.",
        "Líquor purulento."
      ],

      "Diagnóstico": [
        "A punção lombar é fundamental na suspeita de meningite neonatal.",
        "O líquor apresenta pleocitose neutrofílica, proteínas elevadas e glicose reduzida.",
        "A coloração de Gram demonstra cocos Gram-positivos em cadeias.",
        "A cultura do líquor e as hemoculturas confirmam o diagnóstico microbiológico.",
        "PCR pode aumentar a sensibilidade diagnóstica, especialmente após início da antibioticoterapia.",
        "Durante a gestação recomenda-se rastreamento universal entre 35 e 37 semanas por cultura vaginal e retal.",
        "O teste CAMP e a hidrólise do hipurato auxiliam na identificação laboratorial da bactéria.",
        "Bacteriúria por Streptococcus agalactiae durante a gestação indica colonização intensa e necessidade de profilaxia intraparto."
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
        "β-hemólise em ágar sangue.",
        "Teste CAMP positivo.",
        "Leptomeninges com exsudato purulento.",
        "Neutrófilos abundantes no espaço subaracnoide."
      ],

      "Alterações laboratoriais": [
        "Pleocitose neutrofílica no líquor: representa intensa resposta inflamatória bacteriana.",
        "Proteínas elevadas no líquor: refletem aumento da permeabilidade da barreira hematoencefálica.",
        "Hipoglicorraquia: consequência do consumo de glicose por bactérias e neutrófilos.",
        "Leucocitose ou leucopenia neonatal: podem indicar sepse grave.",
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Coco_Gram_Positivo.png"
        }
      ],

      "Imunologia detalhada": [
        "Macrófagos reconhecem peptidoglicano e ácido lipoteicoico principalmente por meio do TLR2.",
        "A ativação dessas células promove produção de TNF-α, IL-1β, IL-6 e quimiocinas pró-inflamatórias.",
        "Neutrófilos constituem as principais células efetoras contra Streptococcus agalactiae.",
        "O sistema complemento promove opsonização por C3b e facilita a fagocitose.",
        "A cápsula rica em ácido siálico reduz a deposição de C3b sobre a superfície bacteriana.",
        "Anticorpos maternos IgG transferidos pela placenta oferecem importante proteção ao recém-nascido.",
        "Prematuros apresentam maior suscetibilidade devido à menor transferência transplacentária de anticorpos.",
        "A ativação eficiente do complemento e a presença de anticorpos anticapsulares são essenciais para eliminação da bactéria."
      ],

      "Evasão imune": [
        "A cápsula rica em ácido siálico constitui o principal mecanismo de evasão imune, reduzindo deposição de C3b e fagocitose.",
        "O ácido siálico da cápsula mimetiza moléculas do hospedeiro, dificultando reconhecimento pelo sistema imune inato.",
        "A β-hemolisina/citolisina lesiona células epiteliais, endoteliais e fagócitos, favorecendo invasão tecidual.",
        "Os pili aumentam aderência ao epitélio e facilitam travessia de barreiras biológicas.",
        "Proteínas de superfície ligam-se à fibronectina e outros componentes da matriz extracelular, favorecendo disseminação.",
        "A sobrevivência na circulação permite bacteremia prolongada e disseminação para o sistema nervoso central.",
        "A colonização assintomática do trato genital feminino favorece transmissão vertical sem manifestação clínica materna.",
        "Prematuros apresentam menor quantidade de anticorpos maternos transferidos pela placenta, favorecendo infecção invasiva."
      ],

      "Vigilância": [
        "A vigilância concentra-se principalmente na doença invasiva neonatal e na resistência antimicrobiana.",
        "O rastreamento universal de gestantes entre 35 e 37 semanas permite identificar colonização por EGB.",
        "Gestantes com bacteriúria por EGB ou antecedente de recém-nascido com doença invasiva devem ser reconhecidas precocemente.",
        "A vigilância dos casos neonatais avalia a efetividade da profilaxia intraparto."
      ],

      "Prevenção e controle": [
        "O rastreamento universal de gestantes entre 35 e 37 semanas por cultura vaginal e retal constitui a principal estratégia preventiva.",
        "Gestantes colonizadas devem receber profilaxia antibiótica intraparto para reduzir a transmissão vertical.",
        "Penicilina G intravenosa é o esquema de escolha para profilaxia intraparto.",
        "Ampicilina pode ser utilizada como alternativa.",
        "Gestantes com bacteriúria por EGB em qualquer período da gestação devem receber profilaxia intraparto independentemente da cultura tardia.",
        "História prévia de recém-nascido com doença invasiva por EGB também indica profilaxia obrigatória nas gestações seguintes.",
        "Atualmente não existe vacina licenciada para uso rotineiro, embora vacinas maternas estejam em desenvolvimento."
      ],

      "Tratamento": [
        "Penicilina G permanece como antibiótico de escolha para infecções invasivas por Streptococcus agalactiae.",
        "Ampicilina constitui alternativa equivalente e é amplamente utilizada na meningite e sepse neonatal.",
        "No tratamento empírico da sepse neonatal precoce recomenda-se associação de ampicilina com gentamicina até identificação do agente etiológico.",
        "Após confirmação de meningite por EGB, mantém-se geralmente ampicilina em altas doses por período prolongado.",
        "Pacientes alérgicos à penicilina podem receber cefalosporinas quando apropriado ou vancomicina em situações específicas.",
        "Recém-nascidos graves necessitam de suporte intensivo, controle hemodinâmico, ventilação mecânica quando indicada e tratamento das complicações neurológicas.",
        "Convulsões, hipertensão intracraniana e hidrocefalia devem ser tratadas conforme protocolos específicos."
      ],

      "Resistência medicamentosa": [
        "A maioria das cepas permanece altamente sensível à penicilina e à ampicilina.",
        "Resistência clínica relevante aos β-lactâmicos permanece rara.",
        "Resistência aos macrolídeos e à clindamicina vem aumentando em diversas regiões, principalmente por genes erm e mef.",
        "O antibiograma é recomendado quando há necessidade de utilizar alternativas à penicilina, especialmente em gestantes alérgicas.",
        "A vigilância da resistência é importante para orientar esquemas profiláticos e terapêuticos."
      ],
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
      "Identificação": [
        "Listeria monocytogenes é um bacilo Gram-positivo intracelular facultativo transmitido principalmente por alimentos contaminados.",
        "Constitui importante causa de meningite bacteriana em recém-nascidos, gestantes, idosos e pacientes imunossuprimidos.",
        "Diferentemente da maioria das bactérias causadoras de meningite, possui capacidade de sobreviver no interior de macrófagos e disseminar-se diretamente entre células do hospedeiro.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png"
        }
      ],

      "Agente etiológico": [
        "Família Listeriaceae.",
        "Espécie: Listeria monocytogenes.",
        "Bacilo Gram-positivo.",
        "Intracelular facultativo.",
        "Móvel por flagelos.",
        "Catalase positivo.",
        "β-hemolítico discreto."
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
        "Internalinas (InlA e InlB), responsáveis pela invasão de células epiteliais e fagócitos.",
        "Listeriolisina O (LLO), responsável pela ruptura do fagossomo.",
        "Fosfolipases PlcA e PlcB, que auxiliam na ruptura de membranas celulares.",
        "Proteína ActA, responsável pela polimerização da actina e disseminação célula a célula.",
        "Flagelos, relacionados à motilidade bacteriana.",
        "Peptidoglicano da parede celular Gram-positiva."
      ],

      "Principais fatores de virulência": [
        "As internalinas promovem invasão das células epiteliais intestinais e dos fagócitos.",
        "A listeriolisina O rompe o fagossomo, permitindo escape para o citoplasma antes da fusão com o lisossomo.",
        "As fosfolipases PlcA e PlcB facilitam a ruptura das membranas celulares durante a disseminação.",
        "A proteína ActA induz polimerização da actina do hospedeiro, formando 'caudas de actina' que impulsionam a bactéria para células vizinhas.",
        "A disseminação célula a célula evita exposição aos anticorpos e ao sistema complemento.",
        "A sobrevivência intracelular favorece persistência durante a bacteremia e invasão do sistema nervoso central."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela ingestão de alimentos contaminados.",
        "Após atravessar o epitélio intestinal, a bactéria dissemina-se pela corrente sanguínea para fígado e baço.",
        "Em indivíduos suscetíveis, a bacteremia persistente permite invasão das meninges, do tronco encefálico e da placenta durante a gestação."
      ],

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
        "A proteína ActA promove polimerização da actina, permitindo movimentação intracelular e disseminação direta para células vizinhas sem exposição ao meio extracelular.",
        "Durante a bacteremia, a bactéria pode atingir placenta, meninges e tronco encefálico.",
        "A resposta imune celular controla a infecção na maioria dos indivíduos imunocompetentes."
      ],

      "Patogênese": [
        "A infecção inicia-se após invasão do epitélio intestinal.",
        "A bactéria dissemina-se para fígado e baço por via hematogênica.",
        "A sobrevivência intracelular impede sua destruição pelos fagócitos.",
        "A disseminação célula a célula evita a ação de anticorpos e do sistema complemento.",
        "A bacteremia permite atravessar a barreira hematoencefálica e infectar meninges ou tronco encefálico.",
        "Macrófagos ativados produzem TNF-α, IL-1β e IL-12, estimulando intensa resposta Th1.",
        "Linfócitos T CD8+ tornam-se fundamentais para eliminar células infectadas.",
        "A resposta inflamatória resulta em exsudato meníngeo, edema cerebral e, ocasionalmente, abscessos."
      ],

      "Órgãos e células afetados": [
        "A infecção inicia-se no epitélio intestinal.",
        "Após disseminação hematogênica, podem ser acometidos fígado, baço, corrente sanguínea, placenta, meninges, tronco encefálico e cérebro.",
        "Os principais alvos celulares incluem enterócitos, hepatócitos, macrófagos, células dendríticas e neurônios.",
        "As principais células da resposta imune são neutrófilos, células NK, linfócitos T CD4+ e linfócitos T CD8+."
      ],

      "Doenças associadas": [
        "Gastroenterite febril.",
        "Bacteremia.",
        "Sepse.",
        "Meningite.",
        "Romboencefalite.",
        "Abscesso cerebral.",
        "Infecção congênita.",
        "Sepse neonatal.",
        "Meningite neonatal.",
        "Aborto espontâneo.",
        "Natimorto.",
        "Parto prematuro."
      ],

      "Manifestações clínicas": [
        "A infecção frequentemente inicia-se como gastroenterite febril autolimitada após ingestão de alimentos contaminados.",
        "Em idosos, gestantes e imunossuprimidos pode evoluir para bacteremia e meningite.",
        "A meningite caracteriza-se por febre, cefaleia intensa, rigidez de nuca, náuseas, vômitos e alteração do nível de consciência.",
        "A romboencefalite manifesta-se com paresia de nervos cranianos, diplopia, disfagia, ataxia e sinais cerebelares.",
        "Convulsões podem ocorrer nas formas encefalíticas.",
        "Gestantes geralmente apresentam quadro semelhante à síndrome gripal, porém a infecção fetal pode resultar em aborto, parto prematuro, natimorto ou sepse neonatal.",
        "Recém-nascidos podem apresentar sepse precoce, pneumonia, meningite e insuficiência respiratória.",
        "Abscessos cerebrais ocorrem principalmente em pacientes imunossuprimidos."
      ],

      "Achados para suspeita diagnóstica": [
        "Meningite em gestantes.",
        "Meningite em idosos.",
        "Meningite em pacientes imunossuprimidos.",
        "Consumo recente de leite não pasteurizado, queijos moles ou alimentos refrigerados de risco.",
        "Bacilos Gram-positivos curtos no líquor.",
        "Romboencefalite com acometimento de nervos cranianos.",
        "Ataxia associada à síndrome febril.",
        "Hemoculturas positivas para bacilos Gram-positivos.",
        "Ausência de resposta clínica ao tratamento empírico com cefalosporinas."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, fatores de risco e isolamento da bactéria.",
        "A punção lombar constitui o principal exame na suspeita de meningite.",
        "O líquor geralmente apresenta pleocitose predominantemente neutrofílica, proteínas elevadas e glicose reduzida, podendo ocasionalmente apresentar predomínio linfocitário.",
        "A coloração de Gram pode demonstrar bacilos Gram-positivos curtos.",
        "A cultura do líquor e das hemoculturas confirma o diagnóstico microbiológico.",
        "A PCR aumenta a sensibilidade diagnóstica, principalmente após início da antibioticoterapia.",
        "A ressonância magnética é particularmente útil nos casos de romboencefalite e abscessos cerebrais.",
        "A investigação epidemiológica deve incluir consumo recente de alimentos de risco."
      ],

      "Achados histológicos": [
        "Leptomeninges com infiltrado inflamatório predominantemente neutrofílico.",
        "Microabscessos cerebrais.",
        "Necrose focal do tronco encefálico na romboencefalite.",
        "Infiltrado inflamatório mononuclear em fígado e baço.",
        "Microabscessos hepáticos.",
        "Placentite com infiltrado inflamatório nas infecções gestacionais."
      ],

      "Lâminas clássicas": [
        "Bacilos Gram-positivos curtos na coloração de Gram.",
        "Leptomeninges com exsudato purulento.",
        "Microabscessos cerebrais.",
        "Necrose focal do tronco encefálico.",
        "Microabscessos hepáticos."
      ],

      "Alterações laboratoriais": [
        "Líquor com pleocitose predominantemente neutrofílica, podendo tornar-se linfocitária em fases posteriores.",
        "Proteínas elevadas no líquor devido ao aumento da permeabilidade da barreira hematoencefálica.",
        "Hipoglicorraquia decorrente do consumo de glicose por bactérias e células inflamatórias.",
        "Hemoculturas frequentemente positivas, refletindo bacteremia.",
        "Bacilos Gram-positivos curtos na coloração de Gram do líquor.",
        "PCR positiva para Listeria monocytogenes.",
        "Leucocitose com neutrofilia.",
        "Elevação de proteína C reativa (PCR) e procalcitonina."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_coco_gram_positivo_2.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por receptores da imunidade inata, principalmente TLR2 e receptores citoplasmáticos como NOD e STING, que detectam componentes bacterianos após o escape para o citoplasma.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e IL-12, desencadeando intensa resposta inflamatória.",
        "A IL-12 estimula células NK e linfócitos T a produzirem IFN-γ.",
        "O IFN-γ ativa intensamente os macrófagos, aumentando sua capacidade bactericida por espécies reativas de oxigênio e óxido nítrico.",
        "Células dendríticas apresentam antígenos bacterianos aos linfócitos T CD4+, favorecendo diferenciação para perfil Th1.",
        "Os linfócitos T CD8+ reconhecem células infectadas e promovem sua destruição por perforina e granzimas.",
        "Como a bactéria permanece predominantemente intracelular, a imunidade celular é mais importante que a resposta humoral.",
        "Os anticorpos contribuem principalmente para controlar a fase extracelular durante a bacteremia.",
        "Após a resolução da infecção permanecem linfócitos T e B de memória, proporcionando resposta mais rápida em futuras exposições."
      ],

      "Evasão imune": [
        "A listeriolisina O rompe o fagossomo logo após a fagocitose, permitindo escape para o citoplasma antes da fusão com o lisossomo.",
        "A permanência intracitoplasmática reduz a exposição aos anticorpos e ao sistema complemento.",
        "A proteína ActA promove polimerização da actina do hospedeiro, permitindo disseminação direta para células vizinhas.",
        "A disseminação célula a célula evita a passagem pelo meio extracelular e reduz o reconhecimento pela resposta humoral.",
        "A sobrevivência no interior de macrófagos favorece bacteremia prolongada e disseminação para sistema nervoso central e placenta.",
        "A persistência intracelular permite multiplicação antes da ativação completa da resposta imune adaptativa.",
        "A redução fisiológica da imunidade celular durante a gestação aumenta a suscetibilidade à doença invasiva.",
        "Pacientes imunossuprimidos apresentam menor atividade de linfócitos T, favorecendo persistência bacteriana."
      ],

      "Vigilância": [
        "A listeriose é doença de notificação em diversos países devido ao potencial de surtos alimentares.",
        "A vigilância epidemiológica monitora alimentos industrializados e surtos relacionados à contaminação alimentar.",
        "A investigação epidemiológica busca identificar a fonte comum de alimentos contaminados.",
        "Casos em gestantes, recém-nascidos e imunossuprimidos recebem atenção especial devido à elevada morbimortalidade.",
        "A caracterização molecular das cepas auxilia na investigação de surtos."
      ],

      "Prevenção e controle": [
        "A principal medida preventiva consiste na segurança alimentar e no consumo de alimentos adequadamente preparados.",
        "Gestantes, idosos e imunossuprimidos devem evitar leite cru, queijos produzidos com leite não pasteurizado, carnes processadas refrigeradas e pescados defumados.",
        "Os alimentos devem ser mantidos sob adequada refrigeração, embora a bactéria consiga crescer a 4°C.",
        "O aquecimento adequado dos alimentos elimina a bactéria antes do consumo.",
        "A indústria alimentícia realiza monitoramento microbiológico contínuo para prevenir surtos.",
        "Surtos alimentares devem ser rapidamente investigados pelas autoridades sanitárias.",
        "Gestantes com síndrome febril e exposição alimentar compatível devem ser prontamente investigadas.",
        "Não existe vacina disponível para prevenção da listeriose."
      ],

      "Tratamento": [
        "Ampicilina em altas doses constitui o tratamento de escolha para meningite e sepse por Listeria monocytogenes.",
        "A associação de ampicilina com gentamicina apresenta efeito sinérgico e é frequentemente utilizada nas formas graves.",
        "Pacientes com alergia grave aos β-lactâmicos podem ser tratados com sulfametoxazol-trimetoprim.",
        "O tratamento costuma ser mais prolongado devido ao comportamento intracelular da bactéria.",
        "Cefalosporinas não apresentam atividade clínica adequada contra Listeria e não devem ser utilizadas como monoterapia.",
        "Pacientes com meningite ou romboencefalite frequentemente necessitam de suporte intensivo e tratamento das complicações neurológicas.",
        "Gestantes devem receber tratamento precoce para reduzir o risco de transmissão fetal."
      ],

      "Resistência medicamentosa": [
        "Listeria monocytogenes apresenta resistência intrínseca às cefalosporinas devido à baixa afinidade das PBPs por essa classe de antibióticos.",
        "Essa resistência justifica a inclusão de ampicilina no tratamento empírico da meningite em idosos, gestantes e imunossuprimidos.",
        "A resistência adquirida à ampicilina permanece rara.",
        "Cepas resistentes ao sulfametoxazol-trimetoprim são incomuns, mantendo essa droga como alternativa em pacientes alérgicos aos β-lactâmicos.",
        "O uso racional dos antimicrobianos e a vigilância microbiológica contribuem para manutenção da elevada sensibilidade da bactéria."
      ],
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
      "Identificação": [
        "Escherichia coli K1 é um bacilo Gram-negativo encapsulado pertencente à família Enterobacteriaceae e constitui uma das principais causas de meningite neonatal, especialmente nas primeiras semanas de vida.",
        "A cápsula K1 apresenta estrutura semelhante ao ácido polisiálico humano, favorecendo invasão do sistema nervoso central e evasão da resposta imune.",
        "Embora Escherichia coli faça parte da microbiota intestinal normal, as cepas K1 pertencem ao grupo das ExPEC (Extraintestinal Pathogenic Escherichia coli) e possuem elevado potencial invasivo.",
        {
          "tipo": "imagem",
          "src": "assets/Gram_Positivo_Negativo.png"
        }
      ],

      "Agente etiológico": [
        "Família Enterobacteriaceae.",
        "Espécie: Escherichia coli.",
        "Cepa extraintestinal encapsulada (ExPEC).",
        "A cápsula K1 representa o principal determinante de neurovirulência."
      ],

      "Características microbiológicas": [
        "Bacilo Gram-negativo.",
        "Anaeróbio facultativo.",
        "Fermentador de lactose.",
        "Oxidase negativo.",
        "Catalase positivo.",
        "Móvel por flagelos na maioria das cepas.",
        "Encapsulado nas cepas K1.",
        "Componente normal da microbiota intestinal."
      ],

      "Estruturas importantes": [
        "Cápsula K1, responsável pela evasão da resposta imune.",
        "Lipopolissacarídeo (LPS), principal endotoxina bacteriana.",
        "Fímbrias tipo 1, relacionadas à adesão ao epitélio.",
        "Fímbrias S, importantes para adesão às células endoteliais cerebrais.",
        "Outer membrane protein A (OmpA), responsável pela invasão da barreira hematoencefálica.",
        "Flagelos, relacionados à motilidade bacteriana."
      ],

      "Principais fatores de virulência": [
        "A cápsula K1 impede a fagocitose e reduz a ativação do sistema complemento.",
        "O lipopolissacarídeo (LPS) desencadeia intensa resposta inflamatória sistêmica.",
        "As fímbrias tipo 1 e S promovem aderência ao epitélio e às células endoteliais cerebrais.",
        "A proteína OmpA facilita adesão e travessia da barreira hematoencefálica.",
        "Os sideróforos aumentam a captação de ferro durante a infecção.",
        "A capacidade de sobreviver durante a bacteremia favorece disseminação para as meninges."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente durante o parto, quando o recém-nascido entra em contato com cepas maternas presentes no trato genital ou gastrointestinal.",
        "Após colonização inicial, a bactéria invade a corrente sanguínea.",
        "A disseminação hematogênica permite atravessar a barreira hematoencefálica e produzir meningite."
      ],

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
        "A cápsula K1 protege a bactéria contra fagocitose e ação do complemento.",
        "A bacteremia persistente permite disseminação sistêmica.",
        "A proteína OmpA e outras adesinas facilitam invasão das células endoteliais cerebrais.",
        "Após atravessar a barreira hematoencefálica desenvolve-se intensa inflamação das leptomeninges.",
        "Macrófagos ativados pelo LPS produzem TNF-α, IL-1β e IL-6, promovendo recrutamento maciço de neutrófilos.",
        "O edema cerebral, a ventriculite e a hidrocefalia constituem importantes mecanismos de morbidade."
      ],

      "Órgãos e células afetados": [
        "A infecção inicia-se no trato gastrointestinal do recém-nascido.",
        "Após bacteremia podem ser acometidos meninges, cérebro, ventrículos cerebrais, trato urinário, pulmões e corrente sanguínea.",
        "Os principais alvos celulares incluem enterócitos, células endoteliais cerebrais e células epiteliais urinárias.",
        "As principais células da resposta imune são neutrófilos, macrófagos, células dendríticas, linfócitos B, linfócitos T e componentes do sistema complemento."
      ],

      "Doenças associadas": [
        "Meningite neonatal.",
        "Sepse neonatal.",
        "Bacteremia.",
        "Ventriculite.",
        "Infecção do trato urinário.",
        "Pneumonia neonatal.",
        "Meningite pós-neurocirurgia.",
        "Meningite associada à bacteremia urinária em adultos."
      ],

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
        "Prematuridade.",
        "Baixo peso ao nascer.",
        "Ruptura prolongada das membranas.",
        "Bacilos Gram-negativos no líquor.",
        "Hemocultura positiva para Escherichia coli.",
        "Líquor purulento.",
        "Fontanela abaulada.",
        "Bacteremia neonatal."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico neonatal, fatores de risco e isolamento da bactéria.",
        "A punção lombar é fundamental para confirmação da meningite.",
        "O líquor apresenta pleocitose neutrofílica, proteínas elevadas e glicose reduzida.",
        "A coloração de Gram evidencia bacilos Gram-negativos.",
        "A cultura do líquor identifica Escherichia coli e permite realização do antibiograma.",
        "Hemoculturas frequentemente são positivas devido à bacteremia associada.",
        "A PCR aumenta a sensibilidade diagnóstica quando disponível.",
        "Ultrassonografia transfontanelar e ressonância magnética auxiliam na identificação de ventriculite, hidrocefalia e abscessos cerebrais.",
        "A investigação deve incluir pesquisa do foco primário da bacteremia."
      ],

      "Achados histológicos": [
        "Leptomeninges com intenso infiltrado neutrofílico.",
        "Exsudato purulento abundante no espaço subaracnoide.",
        "Edema cerebral difuso.",
        "Ventriculite nas formas complicadas.",
        "Vasculite de pequenos vasos.",
        "Necrose focal do tecido cerebral."
      ],

      "Lâminas clássicas": [
        "Bacilos Gram-negativos na coloração de Gram.",
        "Leptomeninges com exsudato purulento.",
        "Neutrófilos abundantes no espaço subaracnoide.",
        "Ventriculite.",
        "Edema cerebral."
      ],

      "Alterações laboratoriais": [
        "Líquor com pleocitose neutrofílica intensa, característica da meningite bacteriana.",
        "Proteínas elevadas no líquor devido à ruptura da barreira hematoencefálica.",
        "Hipoglicorraquia decorrente do consumo de glicose por bactérias e neutrófilos.",
        "Bacilos Gram-negativos na coloração de Gram do líquor.",
        "Hemoculturas frequentemente positivas, refletindo bacteremia.",
        "PCR positiva para Escherichia coli.",
        "Leucocitose ou leucopenia neonatal, compatíveis com sepse grave.",
        "Elevação de proteína C reativa (PCR) e procalcitonina."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_coco_gram_negativo.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida pelo lipopolissacarídeo (LPS), detectado principalmente pelo TLR4 em macrófagos e células dendríticas.",
        "A ativação dessas células promove intensa produção de TNF-α, IL-1β, IL-6 e quimiocinas, recrutando grande quantidade de neutrófilos para o local da infecção.",
        "O sistema complemento é ativado, promovendo deposição de C3b, opsonização bacteriana e formação do complexo de ataque à membrana (C5b-9).",
        "A cápsula K1 reduz parcialmente a deposição de complemento, dificultando a eliminação bacteriana.",
        "Neutrófilos representam as principais células efetoras da resposta imune, fagocitando e destruindo as bactérias opsonizadas.",
        "Células dendríticas apresentam antígenos bacterianos aos linfócitos T CD4+, favorecendo ativação da resposta adaptativa.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG contra antígenos capsulares e de superfície, aumentando a opsonização e a ativação do complemento.",
        "Anticorpos maternos IgG transferidos pela placenta contribuem para proteção neonatal, embora prematuros recebam menor quantidade desses anticorpos.",
        "Após a resolução da infecção permanecem linfócitos B e T de memória, proporcionando resposta mais rápida em futuras exposições."
      ],

      "Evasão imune": [
        "A cápsula K1 rica em ácido siálico mimetiza moléculas presentes nas células humanas, reduzindo o reconhecimento pelo sistema imunológico.",
        "A cápsula diminui significativamente a deposição de C3b, dificultando a opsonização e a fagocitose.",
        "A proteína OmpA favorece adesão às células endoteliais cerebrais e facilita a travessia da barreira hematoencefálica.",
        "As fímbrias promovem aderência às mucosas e ao endotélio vascular, favorecendo disseminação.",
        "Os sideróforos permitem captação eficiente de ferro durante a resposta inflamatória.",
        "A resistência ao efeito bactericida do soro favorece bacteremia prolongada.",
        "A rápida multiplicação durante a bacteremia aumenta a probabilidade de invasão do sistema nervoso central.",
        "A imaturidade imunológica dos recém-nascidos favorece persistência bacteriana e progressão para meningite."
      ],

      "Vigilância": [
        "A meningite neonatal por Escherichia coli integra a vigilância das infecções neonatais graves.",
        "A vigilância epidemiológica monitora surtos e infecções relacionadas à assistência em UTIs neonatais.",
        "O monitoramento microbiológico das cepas circulantes auxilia na identificação de surtos e perfis de resistência.",
        "A investigação inclui avaliação de fatores obstétricos, transmissão vertical e infecções hospitalares.",
        "A vigilância da resistência antimicrobiana é fundamental devido ao aumento mundial das enterobactérias multirresistentes."
      ],

      "Prevenção e controle": [
        "A adequada assistência pré-natal reduz fatores de risco para sepse neonatal.",
        "Boas práticas obstétricas e neonatais diminuem a transmissão vertical e as infecções hospitalares.",
        "O controle rigoroso das infecções relacionadas à assistência reduz a incidência em UTIs neonatais.",
        "A higienização adequada das mãos representa uma das principais medidas preventivas.",
        "A identificação e o tratamento precoces da sepse neonatal reduzem significativamente a mortalidade.",
        "Gestantes devem receber acompanhamento adequado para identificação de fatores de risco obstétricos.",
        "Não existe vacina licenciada para prevenção da meningite causada por Escherichia coli K1."
      ],

      "Tratamento": [
        "O tratamento deve ser iniciado imediatamente diante da suspeita de meningite neonatal.",
        "O esquema empírico neonatal geralmente associa ampicilina e um aminoglicosídeo, podendo incluir cefotaxima quando houver forte suspeita de meningite por bacilos Gram-negativos.",
        "Após confirmação de Escherichia coli, a antibioticoterapia deve ser ajustada conforme o antibiograma.",
        "Cefotaxima permanece uma das principais opções para cepas sensíveis.",
        "Ceftriaxona deve ser evitada em recém-nascidos devido ao risco de deslocamento da bilirrubina da albumina.",
        "Cepas produtoras de ESBL podem exigir tratamento com carbapenêmicos, como meropenem.",
        "Pacientes graves necessitam de suporte intensivo, tratamento das convulsões e manejo da sepse.",
        "Complicações como hidrocefalia e ventriculite podem exigir intervenção neurocirúrgica."
      ],

      "Resistência medicamentosa": [
        "A produção de β-lactamases de espectro estendido (ESBL) representa o principal mecanismo de resistência da Escherichia coli.",
        "Algumas cepas produzem carbapenemases, reduzindo também a eficácia dos carbapenêmicos.",
        "Alterações de porinas e bombas de efluxo contribuem para resistência a múltiplas classes de antibióticos.",
        "A resistência às quinolonas geralmente decorre de mutações na DNA girase e topoisomerase IV, além de bombas de efluxo.",
        "O antibiograma é indispensável para direcionar a antibioticoterapia definitiva devido à elevada variabilidade dos perfis de resistência."
      ],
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
      "Identificação": [
        "A meningite tuberculosa é a forma extrapulmonar mais grave da tuberculose.",
        "Desenvolve-se pela disseminação hematogênica do Mycobacterium tuberculosis para o sistema nervoso central, com formação de focos de Rich que posteriormente se rompem para o espaço subaracnoide.",
        "Apresenta evolução subaguda e elevada morbimortalidade quando o tratamento é tardio."
      ],

      "Agente etiológico": [
        "Complexo Mycobacterium tuberculosis.",
        "Espécie: Mycobacterium tuberculosis.",
        "Bacilo álcool-ácido resistente (BAAR).",
        "Intracelular facultativo.",
        "Aeróbio estrito.",
        "Crescimento lento."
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
        "Ácidos micólicos, responsáveis pela resistência da parede celular.",
        "Lipoarabinomanana (LAM), importante na modulação da resposta imune.",
        "Arabinogalactano, componente estrutural da parede celular.",
        "Cord factor (TDM), relacionado à formação dos granulomas.",
        "Sistema de secreção ESX-1, envolvido na sobrevivência intracelular.",
        "Proteínas ESAT-6 e CFP-10, relacionadas à virulência e disseminação.",
        "PDIM, lipídio de superfície que contribui para evasão imune."
      ],

      "Principais fatores de virulência": [
        "A parede rica em ácidos micólicos aumenta a resistência à destruição intracelular.",
        "A LAM inibe a ativação dos macrófagos e modula a resposta inflamatória.",
        "O sistema ESX-1 interfere na integridade do fagossomo e favorece a persistência bacteriana.",
        "As proteínas ESAT-6 e CFP-10 participam da lesão tecidual e disseminação.",
        "O cord factor induz formação de granulomas e intensa resposta inflamatória.",
        "A sobrevivência prolongada no interior dos macrófagos permite persistência e disseminação hematogênica."
      ],

      "Formas de infecção": [
        "A transmissão ocorre pela inalação de aerossóis contendo Mycobacterium tuberculosis.",
        "Após a infecção pulmonar primária, bacilos podem disseminar-se pela corrente sanguínea.",
        "No sistema nervoso central formam pequenos granulomas (focos de Rich), que posteriormente podem romper-se para o espaço subaracnoide, desencadeando meningite tuberculosa."
      ],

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
        "A infecção inicia-se pela inalação de aerossóis contendo bacilos.",
        "Os bacilos alcançam os alvéolos e são fagocitados por macrófagos.",
        "Sobrevivem intracelularmente impedindo a fusão do fagossomo com o lisossomo.",
        "A disseminação hematogênica leva os bacilos para diversos órgãos, incluindo o sistema nervoso central.",
        "Formam-se pequenos granulomas subependimários ou subpiais (focos de Rich).",
        "Posteriormente esses focos rompem-se para o espaço subaracnoide.",
        "Desenvolve-se intensa inflamação granulomatosa predominando na base do encéfalo.",
        "A resposta inflamatória leva à vasculite, hidrocefalia e acometimento de nervos cranianos."
      ],

      "Patogênese": [
        "Após disseminação hematogênica ocorre implantação dos bacilos nas meninges e no parênquima cerebral.",
        "A ruptura dos focos de Rich libera bacilos no líquor.",
        "Macrófagos e células dendríticas iniciam intensa resposta inflamatória granulomatosa.",
        "Linfócitos Th1 produzem IFN-γ, ativando macrófagos infectados.",
        "Forma-se abundante exsudato granulomatoso na base do encéfalo.",
        "A inflamação provoca arterite, trombose e infartos cerebrais.",
        "O bloqueio da circulação liquórica leva ao desenvolvimento de hidrocefalia comunicante."
      ],

      "Órgãos e células afetados": [
        "Acomete predominantemente meninges basais, vasos cerebrais, nervos cranianos, ventrículos e parênquima cerebral.",
        "Os bacilos sobrevivem principalmente no interior de macrófagos.",
        "Os principais alvos celulares incluem macrófagos, células dendríticas e células epitelioides dos granulomas.",
        "As principais células da resposta imune são macrófagos, células NK, linfócitos Th1, linfócitos T CD8+ e células gigantes de Langhans."
      ],

      "Doenças associadas": [
        "Meningite tuberculosa.",
        "Tuberculose pulmonar.",
        "Tuberculose miliar.",
        "Tuberculomas intracranianos.",
        "Abscesso tuberculoso cerebral.",
        "Neurotuberculose."
      ],

      "Manifestações clínicas": [
        "A evolução é tipicamente subaguda, desenvolvendo-se ao longo de dias ou semanas.",
        "Os sintomas iniciais incluem febre prolongada, cefaleia progressiva, mal-estar, anorexia e perda de peso.",
        "Com a progressão surgem rigidez de nuca, vômitos, sonolência e alteração do nível de consciência.",
        "O acometimento dos nervos cranianos, especialmente III, VI e VII pares, é frequente devido ao exsudato inflamatório basal.",
        "Podem ocorrer convulsões, hemiparesia, déficits neurológicos focais e alterações cognitivas secundárias à vasculite cerebral.",
        "A hidrocefalia manifesta-se por hipertensão intracraniana, cefaleia intensa, vômitos e rebaixamento progressivo da consciência.",
        "Tuberculomas intracranianos podem coexistir com a meningite, produzindo sintomas focais conforme sua localização.",
        "Sem tratamento, a evolução costuma ser progressiva e frequentemente fatal."
      ],

      "Achados para suspeita diagnóstica": [
        "Evolução subaguda da meningite.",
        "História de tuberculose pulmonar ou contato com paciente bacilífero.",
        "Líquor com predomínio linfocitário.",
        "Proteínas muito elevadas no líquor.",
        "Hipoglicorraquia importante.",
        "TRM-TB (GeneXpert) positivo.",
        "ADA elevada no líquor.",
        "Paralisia de nervos cranianos.",
        "Hidrocefalia.",
        "Exsudato basal na neuroimagem.",
        "Tuberculomas intracranianos.",
        "Infartos em múltiplos territórios vasculares."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, alterações liquóricas, exames moleculares e achados de imagem.",
        "A punção lombar constitui o principal exame na suspeita de meningite tuberculosa.",
        "O líquor apresenta pleocitose predominantemente linfocitária, proteínas muito elevadas e glicose reduzida.",
        "A baciloscopia possui baixa sensibilidade devido ao pequeno número de bacilos presentes no líquor.",
        "A cultura permanece o padrão definitivo, embora exija várias semanas para crescimento.",
        "O TRM-TB (GeneXpert) aumenta significativamente a rapidez diagnóstica e também detecta resistência à rifampicina.",
        "A PCR pode auxiliar quando disponível.",
        "A ressonância magnética evidencia exsudato basal, hidrocefalia, tuberculomas e infartos cerebrais com maior sensibilidade que a tomografia.",
        "Radiografia ou tomografia de tórax podem identificar foco pulmonar associado."
      ],

      "Achados histológicos": [
        "Granulomas caseosos.",
        "Necrose caseosa central.",
        "Macrófagos epitelioides.",
        "Células gigantes multinucleadas de Langhans.",
        "Infiltrado linfocitário periférico.",
        "Exsudato granulomatoso predominando na base do encéfalo.",
        "Arterite granulomatosa.",
        "Tuberculomas cerebrais."
      ],

      "Lâminas clássicas": [
        "Granuloma com necrose caseosa.",
        "Células gigantes de Langhans.",
        "Macrófagos epitelioides.",
        "Bacilos álcool-ácido resistentes (BAAR) pela coloração de Ziehl-Neelsen.",
        "Exsudato granulomatoso basal.",
        "Tuberculoma cerebral."
      ],

      "Alterações laboratoriais": [
        "Pleocitose linfocitária no líquor, característica da resposta imune celular.",
        "Proteínas muito elevadas no líquor devido à intensa inflamação granulomatosa.",
        "Hipoglicorraquia decorrente do consumo de glicose por células inflamatórias e do comprometimento da barreira hematoencefálica.",
        "ADA elevada no líquor, refletindo intensa ativação de linfócitos T.",
        "TRM-TB positivo, identificando DNA do Mycobacterium tuberculosis e resistência à rifampicina.",
        "Cultura positiva, confirmando definitivamente o diagnóstico.",
        "PCR e VHS elevados, compatíveis com inflamação sistêmica crônica.",
        "Hiponatremia por SIADH ou síndrome perdedora de sal cerebral."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_TB.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por macrófagos e células dendríticas através de TLR2, TLR4, receptores de manose e NOD2, que detectam componentes da parede micobacteriana.",
        "A ativação dessas células induz produção de IL-1β, TNF-α, IL-6 e principalmente IL-12.",
        "A IL-12 estimula células NK e promove diferenciação de linfócitos T CD4+ para o perfil Th1.",
        "Células NK e linfócitos Th1 produzem IFN-γ, principal citocina responsável pela ativação dos macrófagos infectados.",
        "Macrófagos ativados aumentam a produção de óxido nítrico, espécies reativas de oxigênio e enzimas lisossomais, embora frequentemente não consigam eliminar completamente os bacilos.",
        "O TNF-α é essencial para recrutamento celular, formação e manutenção dos granulomas.",
        "Linfócitos T CD8+ contribuem para destruição de macrófagos infectados e produção adicional de IFN-γ.",
        "A formação do granuloma constitui o principal mecanismo de contenção da infecção, porém também é responsável por parte importante da lesão tecidual.",
        "Após o controle da infecção permanecem linfócitos T de memória, capazes de responder rapidamente em futuras exposições."
      ],

      "Evasão imune": [
        "A parede celular rica em ácidos micólicos dificulta a destruição intracelular pelos fagócitos.",
        "A lipoarabinomanana (LAM) reduz a ativação dos macrófagos e modula negativamente a resposta inflamatória.",
        "O Mycobacterium tuberculosis impede a fusão do fagossomo com o lisossomo, sobrevivendo no interior dos macrófagos.",
        "O sistema de secreção ESX-1 e proteínas como ESAT-6 lesionam a membrana do fagossomo, favorecendo persistência intracelular.",
        "A formação do granuloma protege parcialmente os bacilos da resposta imune e da ação dos antimicrobianos.",
        "A multiplicação lenta reduz a eficácia de mecanismos imunológicos e de antibióticos dependentes de divisão bacteriana.",
        "A capacidade de permanecer latente por anos favorece reativação durante imunossupressão.",
        "A resposta granulomatosa, embora contenha a infecção, contribui significativamente para o dano neurológico."
      ],

      "Vigilância": [
        "Todo caso de tuberculose deve ser notificado aos sistemas de vigilância epidemiológica.",
        "O diagnóstico precoce da tuberculose pulmonar reduz a ocorrência de formas extrapulmonares.",
        "A investigação e o tratamento dos contatos interrompem a cadeia de transmissão.",
        "Pacientes vivendo com HIV devem ser rastreados regularmente para tuberculose.",
        "O monitoramento da resistência aos fármacos é fundamental para controle da doença."
      ],

      "Prevenção e controle": [
        "A vacinação com BCG reduz significativamente o risco de meningite tuberculosa e tuberculose miliar em crianças.",
        "O diagnóstico e tratamento precoces da tuberculose pulmonar reduzem a disseminação hematogênica.",
        "A investigação e tratamento da infecção latente são recomendados para grupos de risco.",
        "O uso de máscaras, ambientes ventilados e isolamento respiratório de pacientes bacilíferos reduz a transmissão.",
        "A adesão completa ao tratamento diminui recidivas e o surgimento de cepas resistentes."
      ],

      "Tratamento": [
        "O tratamento deve ser iniciado imediatamente diante de forte suspeita clínica, sem aguardar confirmação microbiológica.",
        "O esquema inicial utiliza rifampicina, isoniazida, pirazinamida e etambutol (RHZE).",
        "A fase de manutenção utiliza rifampicina e isoniazida (RH) por período prolongado em relação à tuberculose pulmonar.",
        "Corticosteroides, como dexametasona ou prednisona, reduzem mortalidade e sequelas neurológicas.",
        "Pacientes com hidrocefalia podem necessitar de derivação ventricular.",
        "Convulsões, hipertensão intracraniana e distúrbios hidroeletrolíticos devem ser tratados conforme protocolos específicos.",
        "Pacientes coinfectados pelo HIV exigem manejo conjunto da terapia antituberculose e antirretroviral.",
        "O acompanhamento clínico e radiológico prolongado é fundamental devido ao elevado risco de sequelas."
      ],

      "Resistência medicamentosa": [
        "A resistência decorre principalmente de mutações cromossômicas selecionadas por tratamentos inadequados ou incompletos.",
        "A resistência à rifampicina geralmente está associada a mutações no gene rpoB.",
        "A resistência à isoniazida relaciona-se principalmente aos genes katG e inhA.",
        "A tuberculose multirresistente (MDR-TB) apresenta resistência simultânea à rifampicina e à isoniazida.",
        "A tuberculose extensivamente resistente (XDR-TB) apresenta resistência adicional às fluoroquinolonas e a fármacos de segunda linha.",
        "O TRM-TB (GeneXpert) permite detectar rapidamente resistência à rifampicina.",
        "A adesão adequada ao tratamento constitui a principal medida para prevenir o surgimento de resistência."
      ],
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
      "Identificação": [
      "A meningite por Leptospira interrogans corresponde à manifestação neurológica da leptospirose, ocorrendo principalmente durante a fase imune da doença.",
      "Trata-se de uma meningite asséptica, geralmente autolimitada.",
      "Pode acompanhar formas graves da leptospirose, como síndrome de Weil, insuficiência renal aguda e hemorragia pulmonar."
    ],

    "Agente etiológico": [
      "Família Leptospiraceae.",
      "Espécie: Leptospira interrogans.",
      "Espiroqueta Gram-negativa.",
      "Aeróbia obrigatória.",
      "Altamente móvel.",
      {
        "tipo": "imagem",
        "src": "assets/Gram_Positivo_Negativo.png"
      }
    ],

    "Características microbiológicas": [
      "Espiroqueta Gram-negativa.",
      "Formato helicoidal fino.",
      "Altamente móvel.",
      "Possui endoflagelos (filamentos axiais).",
      "Aeróbia obrigatória.",
      "Crescimento lento.",
      "Visualização preferencial por microscopia de campo escuro.",
      "Necessita meios especiais para cultivo."
    ],

    "Estruturas importantes": [
      "Endoflagelos, responsáveis pela elevada motilidade.",
      "Lipoproteínas de membrana externa, envolvidas na ativação da resposta imune.",
      "Lipopolissacarídeo (LPS) atípico, com menor atividade endotóxica que outras bactérias Gram-negativas.",
      "Proteínas LigA e LigB, responsáveis pela adesão ao endotélio e matriz extracelular.",
      "Hemolisinas, relacionadas à lesão celular.",
      "Proteínas de adesão, importantes para colonização tecidual."
    ],

    "Principais fatores de virulência": [
      "A elevada motilidade facilita penetração através de pequenas lesões cutâneas e mucosas.",
      "As proteínas LigA e LigB promovem adesão ao endotélio vascular e à matriz extracelular.",
      "Hemolisinas e fosfolipases contribuem para lesão celular.",
      "A adesão ao endotélio favorece vasculite disseminada.",
      "A disseminação hematogênica permite acometimento simultâneo de múltiplos órgãos.",
      "Grande parte da lesão tecidual resulta da resposta inflamatória do hospedeiro."
    ],

    "Formas de infecção": [
      "A infecção ocorre pelo contato de pele lesionada ou mucosas com água ou lama contaminadas por urina de animais infectados.",
      "Após penetrar no organismo, a bactéria dissemina-se rapidamente pela corrente sanguínea.",
      "A meningite geralmente surge durante a fase imune, quando a resposta inflamatória torna-se predominante."
    ],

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
      "Após a penetração ocorre leptospiremia com disseminação sistêmica.",
      "A bactéria adere ao endotélio vascular provocando vasculite difusa.",
      "A lesão endotelial aumenta a permeabilidade vascular e favorece hemorragias.",
      "Na fase imune ocorre intensa produção de anticorpos e ativação inflamatória.",
      "A meningite decorre principalmente da resposta inflamatória desencadeada nas meninges.",
      "Macrófagos produzem TNF-α, IL-1β e IL-6, recrutando células inflamatórias.",
      "Nas formas graves ocorre disfunção renal, hepática e pulmonar secundária à lesão vascular difusa."
    ],

    "Órgãos e células afetados": [
      "A infecção acomete inicialmente a corrente sanguínea.",
      "Posteriormente podem ser acometidos endotélio vascular, rins, fígado, pulmões, músculos, meninges e olhos.",
      "Os principais alvos celulares incluem células endoteliais, células tubulares renais e hepatócitos.",
      "As principais células da resposta imune são macrófagos, neutrófilos, células dendríticas, linfócitos T, linfócitos B e componentes do sistema complemento."
    ],

    "Doenças associadas": [
      "Leptospirose.",
      "Meningite asséptica.",
      "Síndrome de Weil.",
      "Insuficiência renal aguda.",
      "Hemorragia pulmonar.",
      "Miocardite.",
      "Arritmias.",
      "Pancreatite.",
      "Uveíte."
    ],

    "Manifestações clínicas": [
      "A doença apresenta evolução bifásica na maioria dos pacientes.",
      "A fase leptospirêmica caracteriza-se por febre alta, cefaleia intensa, mialgia importante em panturrilhas e região lombar, náuseas, vômitos e sufusão conjuntival.",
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
      "Icterícia com discreta elevação das transaminases.",
      "Insuficiência renal aguda.",
      "Meningite asséptica.",
      "Hemorragia pulmonar.",
      "Leucocitose.",
      "Sorologia positiva."
    ],

    "Diagnóstico": [
      "O diagnóstico baseia-se na associação entre história epidemiológica, quadro clínico e exames laboratoriais.",
      "A PCR apresenta maior sensibilidade durante a fase leptospirêmica inicial.",
      "A sorologia IgM torna-se positiva a partir da primeira semana de sintomas.",
      "O teste de microaglutinação (MAT) constitui o padrão de referência sorológico.",
      "O líquor apresenta perfil de meningite asséptica, geralmente com predomínio linfocitário, proteínas discretamente elevadas e glicose normal.",
      "A cultura pode ser realizada em meios especiais, porém apresenta crescimento lento.",
      "Hemograma, função renal, eletrólitos e enzimas musculares auxiliam na avaliação da gravidade.",
      "Radiografia ou tomografia de tórax podem identificar hemorragia alveolar."
    ],

    "Achados histológicos": [
      "Vasculite difusa de pequenos vasos.",
      "Edema intersticial.",
      "Hemorragias focais.",
      "Nefrite túbulo-intersticial.",
      "Necrose tubular aguda.",
      "Inflamação discreta das leptomeninges.",
      "Ausência de granulomas."
    ],

    "Lâminas clássicas": [
      "Espiroquetas demonstradas por impregnação pela prata.",
      "Microscopia de campo escuro.",
      "Vasculite difusa.",
      "Nefrite túbulo-intersticial.",
      "Hemorragia alveolar difusa."
    ],

    "Alterações laboratoriais": [
      "Leucocitose com neutrofilia.",
      "Trombocitopenia nas formas graves.",
      "Creatinina elevada por lesão renal aguda.",
      "Hipocalemia inicial por perda tubular renal.",
      "CPK elevada devido à lesão muscular.",
      "Bilirrubina muito elevada com discreta elevação das transaminases.",
      "Líquor com pleocitose linfocitária, proteínas discretamente elevadas e glicose normal.",
      "MAT ou IgM positivos.",
      "PCR positiva para Leptospira."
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

    "Resumo da resposta imune": [
      {
        "tipo": "imagem",
        "src": "assets/Imuno_coco_gram_negativo.png"
      }
    ],

    "Imunologia detalhada": [
      "A infecção é inicialmente reconhecida principalmente pelo TLR2, com menor participação do TLR4, que detectam lipoproteínas da Leptospira.",
      "Macrófagos e células dendríticas produzem TNF-α, IL-1β, IL-6 e quimiocinas inflamatórias.",
      "Neutrófilos participam do controle inicial durante a leptospiremia.",
      "O sistema complemento contribui para a opsonização e destruição das leptospiras circulantes.",
      "Células dendríticas apresentam antígenos aos linfócitos T CD4+, promovendo ativação da resposta adaptativa.",
      "Os linfócitos B produzem inicialmente IgM e posteriormente IgG, favorecendo eliminação das bactérias da circulação.",
      "Grande parte da lesão tecidual resulta da resposta inflamatória dirigida ao endotélio vascular.",
      "A meningite geralmente ocorre quando a resposta humoral já está estabelecida e a bacteremia encontra-se em regressão."
    ],

    "Evasão imune": [
      "A elevada motilidade proporcionada pelos endoflagelos permite rápida disseminação antes da resposta adaptativa.",
      "Proteínas de superfície ligam-se ao fator H do complemento, reduzindo a ativação da via alternativa.",
      "A bactéria adere à fibronectina, laminina e colágeno, favorecendo persistência tecidual.",
      "Algumas proteínas de membrana externa apresentam variação antigênica.",
      "O lipopolissacarídeo atípico possui menor atividade endotóxica que o de outras bactérias Gram-negativas.",
      "A colonização dos túbulos renais permite persistência prolongada e eliminação urinária em reservatórios animais.",
      "A disseminação hematogênica precoce permite acometimento multissistêmico antes da produção significativa de anticorpos.",
      "Grande parte da lesão clínica decorre da resposta imunológica do hospedeiro."
    ],

    "Vigilância": [
      "A leptospirose é doença de notificação compulsória.",
      "A vigilância epidemiológica identifica surtos relacionados a enchentes e ambientes contaminados.",
      "O monitoramento de reservatórios animais auxilia no controle da transmissão.",
      "A investigação epidemiológica permite identificar fontes ambientais de contaminação.",
      "A vigilância orienta medidas de controle em períodos de enchentes."
    ],

    "Prevenção e controle": [
      "Controle de roedores.",
      "Saneamento básico adequado.",
      "Evitar contato com água ou lama de enchentes.",
      "Uso de equipamentos de proteção individual por trabalhadores expostos.",
      "Proteção de ferimentos durante atividades em áreas alagadas.",
      "Investigação e controle de surtos.",
      "Doxiciclina pode ser utilizada como quimioprofilaxia em situações específicas de alto risco.",
      "Vacinação veterinária de animais domésticos.",
      "Não existe vacina humana amplamente utilizada no Brasil."
    ],

    "Tratamento": [
      "O tratamento deve ser iniciado precocemente.",
      "Casos leves podem ser tratados com doxiciclina, amoxicilina ou ampicilina por via oral.",
      "Casos moderados e graves devem receber penicilina G cristalina, ceftriaxona ou cefotaxima intravenosas.",
      "Pacientes com síndrome de Weil frequentemente necessitam de suporte intensivo.",
      "Insuficiência renal aguda pode exigir terapia dialítica.",
      "Hemorragia pulmonar grave pode necessitar de ventilação mecânica.",
      "A meningite asséptica geralmente melhora com o tratamento da infecção sistêmica."
    ],

    "Resistência medicamentosa": [
      "A resistência clínica significativa permanece incomum.",
      "Penicilinas, cefalosporinas e tetraciclinas mantêm elevada eficácia contra a maioria dos sorovares.",
      "O tratamento precoce reduz a duração da doença e a ocorrência de complicações.",
      "Até o momento não existe impacto clínico relevante de resistência antimicrobiana.",
      "A vigilância microbiológica permanece importante para monitorar possíveis alterações na susceptibilidade."
    ],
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
      "Identificação": [
        "Cryptococcus neoformans é uma levedura encapsulada oportunista responsável pela principal causa de meningite fúngica em pacientes imunossuprimidos, especialmente portadores de HIV com contagem de CD4 inferior a 100 células/mm³.",
        "A doença apresenta evolução subaguda e elevada mortalidade quando não tratada.",
        "Cryptococcus gattii também pode causar meningite, inclusive em indivíduos imunocompetentes."
      ],

      "Agente etiológico": [
        "Filo Basidiomycota.",
        "Espécie: Cryptococcus neoformans.",
        "Levedura encapsulada.",
        "Urease positiva.",
        "Reprodução por brotamento.",
        "Apresenta intenso tropismo pelo sistema nervoso central."
      ],

      "Características microbiológicas": [
        "Levedura encapsulada.",
        "Gram-positiva fraca.",
        "Reprodução por brotamento.",
        "Urease positiva.",
        "Produz melanina.",
        "Não forma hifas em tecidos humanos.",
        "Cresce em ágar Sabouraud.",
        "Cápsula espessa rica em polissacarídeos.",
        "Tropismo pelo sistema nervoso central."
      ],

      "Estruturas importantes": [
        "Cápsula polissacarídica, principal fator de virulência.",
        "Melanina, responsável pela proteção contra o estresse oxidativo.",
        "Urease, importante para neuroinvasão.",
        "Parede celular rica em glucanos.",
        "Manoproteínas, envolvidas na interação com o sistema imune.",
        "Fosfolipase B, relacionada à invasão tecidual."
      ],

      "Principais fatores de virulência": [
        "A cápsula polissacarídica dificulta a fagocitose e reduz a ativação do sistema complemento.",
        "A produção de melanina protege o fungo contra espécies reativas de oxigênio produzidas pelos fagócitos.",
        "A urease facilita a travessia da barreira hematoencefálica.",
        "A fosfolipase B promove invasão tecidual e disseminação.",
        "A sobrevivência intracelular em macrófagos permite transporte para o sistema nervoso central.",
        "O tropismo pelo sistema nervoso central favorece meningite e meningoencefalite."
      ],

      "Formas de infecção": [
        "A infecção ocorre pela inalação de leveduras ou basidiósporos presentes no ambiente.",
        "A principal fonte ambiental é o solo contaminado por fezes de pombos.",
        "Após infecção pulmonar inicial, geralmente assintomática, pode ocorrer disseminação hematogênica para o sistema nervoso central, principalmente em indivíduos com deficiência da imunidade celular."
      ],

      "Epidemiologia e fatores de risco": [
        "Infecção pelo HIV/AIDS.",
        "CD4 inferior a 100 células/mm³.",
        "Transplante de órgãos.",
        "Uso prolongado de corticoides.",
        "Uso de imunossupressores.",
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
        "O fungo atravessa a barreira hematoencefálica por vias transcelular, paracelular e pelo mecanismo de 'Cavalo de Troia' no interior de macrófagos.",
        "Nas meninges e no cérebro multiplica-se lentamente, produzindo grande quantidade de cápsula polissacarídica.",
        "O aumento progressivo da carga fúngica leva à hipertensão intracraniana característica da doença."
      ],

      "Patogênese": [
        "Após a inalação ocorre infecção pulmonar inicial.",
        "A deficiência da imunidade celular permite disseminação hematogênica.",
        "Macrófagos fagocitam parte das leveduras, porém muitas sobrevivem intracelularmente.",
        "O fungo alcança o sistema nervoso central atravessando a barreira hematoencefálica.",
        "A cápsula polissacarídica reduz a resposta inflamatória inicial.",
        "A multiplicação lenta produz exsudato gelatinoso nas meninges e nos espaços perivasculares.",
        "O aumento da pressão intracraniana representa importante mecanismo de morbidade e mortalidade."
      ],

      "Órgãos e células afetados": [
        "A infecção inicia-se nos pulmões.",
        "Após disseminação hematogênica acomete principalmente meninges, cérebro, espaços perivasculares, nervo óptico e olhos.",
        "Os principais alvos celulares incluem macrófagos alveolares, micróglia e astrócitos.",
        "As principais células da resposta imune são macrófagos, células dendríticas, linfócitos T CD4+, linfócitos T CD8+, células NK e neutrófilos."
      ],

      "Doenças associadas": [
        "Meningite criptocócica.",
        "Meningoencefalite.",
        "Criptococose pulmonar.",
        "Criptococomas cerebrais.",
        "Fungemia.",
        "Criptococose disseminada.",
        "Lesões cutâneas por criptococose."
      ],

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
        "Contato com fezes de pombos."
      ],

      "Diagnóstico": [
        "A punção lombar é fundamental para diagnóstico e avaliação da pressão intracraniana.",
        "A pressão de abertura frequentemente encontra-se muito elevada.",
        "O líquor apresenta pleocitose predominantemente linfocitária, proteínas elevadas e glicose reduzida.",
        "A pesquisa do antígeno criptocócico (CrAg) no líquor ou no soro apresenta alta sensibilidade e especificidade.",
        "A tinta da China demonstra leveduras encapsuladas.",
        "A cultura do líquor em ágar Sabouraud confirma definitivamente o diagnóstico.",
        "Hemoculturas podem ser positivas em pacientes imunossuprimidos.",
        "A ressonância magnética pode demonstrar criptococomas, dilatação dos espaços perivasculares e hidrocefalia."
      ],

      "Achados histológicos": [
        "Leveduras encapsuladas arredondadas.",
        "Espaços perivasculares preenchidos por material mucinoso.",
        "Exsudato gelatinoso nas meninges.",
        "Resposta granulomatosa discreta ou ausente em pacientes imunossuprimidos.",
        "Criptococomas em pacientes imunocompetentes ou por Cryptococcus gattii."
      ],

      "Lâminas clássicas": [
        "Leveduras encapsuladas pela tinta da China.",
        "Coloração pelo mucicarmim evidenciando cápsula.",
        "Coloração PAS positiva.",
        "Coloração Grocott-GMS positiva.",
        "Espaços perivasculares dilatados contendo leveduras."
      ],

      "Alterações laboratoriais": [
        "Pleocitose linfocitária no líquor.",
        "Proteínas elevadas no líquor.",
        "Hipoglicorraquia.",
        "Pressão de abertura muito elevada.",
        "Antígeno criptocócico (CrAg) positivo.",
        "Tinta da China positiva.",
        "Cultura positiva para Cryptococcus.",
        "CD4 muito reduzido."
      ],

      "Complicações": [
        "Hipertensão intracraniana.",
        "Hidrocefalia.",
        "Perda visual.",
        "Papiledema.",
        "Criptococomas.",
        "Convulsões.",
        "Déficits neurológicos permanentes.",
        "Síndrome inflamatória de reconstituição imune (IRIS).",
        "Sepse fúngica.",
        "Óbito."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Levedura.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por receptores como Dectin-1, TLR2, TLR4 e receptores de manose, que detectam componentes da parede fúngica.",
        "Macrófagos e células dendríticas produzem IL-1β, TNF-α, IL-6 e IL-12.",
        "A IL-12 promove diferenciação de linfócitos T CD4+ para o perfil Th1.",
        "Linfócitos Th1 produzem IFN-γ, ativando intensamente os macrófagos para destruição das leveduras.",
        "Linfócitos T CD8+ e células NK auxiliam na eliminação das células infectadas e na produção de IFN-γ.",
        "A resposta Th1 representa o principal mecanismo protetor contra Cryptococcus.",
        "Uma resposta Th2 predominante associa-se à pior evolução clínica.",
        "A imunidade humoral exerce papel secundário em comparação com a imunidade celular.",
        "Após o controle da infecção permanecem linfócitos T e B de memória."
      ],

      "Evasão imune": [
        "A cápsula polissacarídica dificulta a fagocitose e reduz a ativação do complemento.",
        "A cápsula libera polissacarídeos solúveis que deprimem a resposta imune e induzem apoptose de linfócitos T.",
        "A melanina protege contra espécies reativas de oxigênio e nitrogênio.",
        "Cryptococcus sobrevive e pode multiplicar-se no interior dos macrófagos, utilizando-os como mecanismo de disseminação ('Cavalo de Troia').",
        "A urease facilita a travessia da barreira hematoencefálica.",
        "A fosfolipase B promove invasão tecidual.",
        "A baixa resposta inflamatória em pacientes imunossuprimidos permite elevada carga fúngica antes do aparecimento dos sintomas.",
        "A recuperação imunológica após início da terapia antirretroviral pode desencadear IRIS."
      ],

      "Vigilância": [
        "Pacientes vivendo com HIV devem realizar acompanhamento regular da contagem de linfócitos CD4.",
        "Em pacientes com CD4 inferior a 100 células/mm³ recomenda-se rastreamento com antígeno criptocócico sérico (CrAg).",
        "O início precoce da terapia antirretroviral reduz a incidência da doença.",
        "Pacientes CrAg positivos podem receber tratamento antifúngico antes da doença invasiva.",
        "Não existe vacina disponível.",
        "Não ocorre transmissão pessoa a pessoa.",
        "A vigilância concentra-se principalmente em casos associados ao HIV e surtos ocasionais por Cryptococcus gattii."
      ],

      "Prevenção e controle": [
        "Diagnóstico precoce da infecção pelo HIV.",
        "Uso adequado da terapia antirretroviral.",
        "Rastreamento de CrAg em pacientes com CD4 baixo.",
        "Tratamento antifúngico pré-emptivo em pacientes CrAg positivos.",
        "Monitorização adequada de pacientes imunossuprimidos.",
        "Evitar exposição intensa a ambientes contaminados por fezes de pombos em indivíduos de alto risco.",
        "Não existe vacina disponível."
      ],

      "Tratamento": [
        "O tratamento é dividido em fases de indução, consolidação e manutenção.",
        "A fase de indução utiliza anfotericina B associada à flucitosina por pelo menos duas semanas.",
        "Na ausência de flucitosina pode-se associar anfotericina B ao fluconazol em altas doses.",
        "A fase de consolidação utiliza fluconazol por aproximadamente oito semanas.",
        "A fase de manutenção utiliza fluconazol por período prolongado, especialmente em pacientes com HIV.",
        "Punções lombares seriadas são fundamentais no controle da hipertensão intracraniana.",
        "O início da terapia antirretroviral deve ser cuidadosamente programado para reduzir o risco de IRIS.",
        "Criptococomas volumosos podem necessitar de abordagem neurocirúrgica."
      ],

      "Resistência medicamentosa": [
        "A resistência primária aos antifúngicos permanece relativamente incomum.",
        "A resistência ao fluconazol pode ocorrer por superexpressão de bombas de efluxo e alterações na enzima da síntese do ergosterol.",
        "A anfotericina B mantém elevada atividade contra a maioria das cepas clínicas.",
        "O uso prolongado de fluconazol pode selecionar cepas com menor sensibilidade.",
        "O teste de susceptibilidade antifúngica pode ser indicado em casos de falha terapêutica ou recaída."
      ],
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
      "Identificação": [
        "Infecção respiratória aguda causada pelos vírus Influenza.",
        "É importante causa mundial de epidemias sazonais e pandemias.",
        "Caracteriza-se por início abrupto de febre, mialgia intensa e sintomas respiratórios.",
        "O Influenza A é responsável pelas pandemias devido à capacidade de sofrer rearranjos antigênicos."
      ],

      "Agente etiológico": [
        "Família Orthomyxoviridae.",
        "Vírus Influenza A, B e C.",
        "Influenza A apresenta subtipos definidos pelas proteínas hemaglutinina (H) e neuraminidase (N)."
      ],

      "Características microbiológicas": [
        "Vírus envelopado.",
        "RNA fita simples de sentido negativo.",
        "Genoma segmentado.",
        "Influenza A e B possuem oito segmentos de RNA.",
        "Influenza C possui sete segmentos.",
        "Replicação ocorre predominantemente no núcleo da célula hospedeira.",
        "Envelope contém hemaglutinina (HA), neuraminidase (NA) e canal iônico M2.",
        "Existem pelo menos 18 hemaglutininas e 11 neuraminidases descritas para Influenza A."
      ],

      "Estruturas importantes": [
        "Hemaglutinina (HA), responsável pela ligação ao ácido siálico do epitélio respiratório.",
        "Neuraminidase (NA), responsável pela liberação dos vírions recém-formados.",
        "Canal iônico M2, envolvido na acidificação viral.",
        "Envelope lipídico.",
        "RNA segmentado de sentido negativo.",
        "RNA polimerase viral.",
        "Proteína NS1, importante na evasão da resposta antiviral."
      ],

      "Principais fatores de virulência": [
        "A hemaglutinina promove ligação aos receptores de ácido siálico do epitélio respiratório.",
        "A neuraminidase facilita a liberação das partículas virais recém-formadas.",
        "A proteína M2 promove acidificação do interior do vírus durante a infecção.",
        "O genoma segmentado favorece rearranjo genético.",
        "A RNA polimerase viral sem atividade de revisão gera elevada taxa de mutações.",
        "O cap-snatching permite utilizar fragmentos de RNA mensageiro celular para iniciar a transcrição viral."
      ],

      "Formas de infecção": [
        "A transmissão ocorre por gotículas respiratórias, aerossóis, contato com secreções respiratórias e contato com superfícies contaminadas.",
        "A transmissão inicia aproximadamente um dia antes dos sintomas.",
        "A eliminação viral pode persistir por cerca de sete dias.",
        "Crianças e imunossuprimidos podem eliminar o vírus por período mais prolongado."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Principal causa viral de síndrome gripal durante o inverno.",
        "Epidemias anuais principalmente por Influenza A e B.",
        "Pandemias associadas ao Influenza A.",
        "Reservatórios naturais incluem aves aquáticas.",
        "Suínos funcionam como importantes hospedeiros intermediários.",
        "Maior risco em idosos, gestantes, puérperas, crianças menores de dois anos, portadores de cardiopatias, pneumopatias, diabetes, obesidade, imunossupressão e doença renal.",
        "Profissionais da saúde apresentam maior exposição."
      ],

      "Ciclo de vida": [
        "O vírus é inalado por gotículas, aerossóis ou secreções respiratórias contaminadas.",
        "A hemaglutinina faz ligação com ácido siálico do epitélio respiratório.",
        "A partícula viral entra na célula por endocitose.",
        "O canal M2 promove acidificação do interior do vírus.",
        "O RNA viral é liberado e migra para o núcleo.",
        "A transcrição viral ocorre por cap-snatching.",
        "O RNA viral é replicado no núcleo.",
        "As proteínas virais são sintetizadas no citoplasma.",
        "Novas partículas virais são montadas na membrana celular.",
        "A neuraminidase promove liberação dos vírions recém-formados.",
        "A lesão do epitélio respiratório desencadeia inflamação local e sintomas sistêmicos."
      ],

      "Patogênese": [
        "O vírus replica-se principalmente no epitélio respiratório.",
        "A destruição das células ciliadas compromete o clearance mucociliar.",
        "A resposta inflamatória intensa causa febre, mialgia, cefaleia e prostração.",
        "A lesão epitelial favorece infecções bacterianas secundárias.",
        "Casos graves podem evoluir com pneumonia viral primária, dano alveolar difuso e insuficiência respiratória."
      ],

      "Órgãos e células afetados": [
        "A infecção acomete principalmente o epitélio ciliado da nasofaringe, traqueia, brônquios, bronquíolos e alvéolos.",
        "Os principais alvos celulares são células epiteliais respiratórias ciliadas e pneumócitos.",
        "Macrófagos alveolares e células dendríticas participam da resposta inflamatória.",
        "A infecção grave pode acometer o parênquima pulmonar e causar dano alveolar difuso."
      ],

      "Doenças associadas": [
        "Síndrome gripal.",
        "Pneumonia viral primária.",
        "Pneumonia bacteriana secundária.",
        "Síndrome respiratória aguda grave (SRAG).",
        "Síndrome do desconforto respiratório agudo (SDRA).",
        "Miocardite.",
        "Pericardite.",
        "Encefalite.",
        "Meningite.",
        "Miosite.",
        "Rabdomiólise.",
        "Otite média.",
        "Sinusite."
      ],

      "Manifestações clínicas": [
        "Início abrupto com febre alta, calafrios e prostração importante.",
        "Cefaleia intensa, mialgia e artralgia são características marcantes.",
        "Tosse inicialmente seca pode tornar-se produtiva durante a evolução.",
        "Dor de garganta, coriza e congestão nasal são frequentes.",
        "Fadiga intensa pode persistir por semanas após a resolução da infecção.",
        "Náuseas, vômitos e diarreia podem ocorrer, principalmente em crianças.",
        "Nos idosos, a febre pode ser menos evidente, predominando letargia e piora funcional.",
        "Casos graves evoluem com dispneia, taquipneia, hipoxemia e insuficiência respiratória.",
        "Pode ocorrer pneumonia viral primária ou pneumonia bacteriana secundária.",
        "SRAG ocorre principalmente em indivíduos pertencentes aos grupos de risco."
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
        "Testes rápidos por imunocromatografia detectam antígenos virais, com alta especificidade e sensibilidade variável.",
        "A imunofluorescência pode detectar antígenos virais em secreções respiratórias.",
        "O isolamento viral permite identificação do subtipo e monitoramento epidemiológico.",
        "A cultura viral possui maior uso em pesquisa e vigilância.",
        "Radiografia ou tomografia de tórax auxiliam na avaliação das complicações pulmonares.",
        "A coleta ideal é realizada entre o terceiro e o sétimo dia após o início dos sintomas com swab nasofaríngeo."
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
        "Leucopenia, associada à resposta viral sistêmica.",
        "Leucocitose, sugerindo infecção bacteriana secundária.",
        "Neutrofilia, frequentemente associada a complicações bacterianas.",
        "PCR elevada, refletindo inflamação sistêmica.",
        "CPK elevada, indicando lesão muscular associada à miosite viral.",
        "LDH elevada, indicando dano tecidual.",
        "Transaminases discretamente elevadas.",
        "Hipoxemia nos casos com acometimento pulmonar grave."
      ],

      "Complicações": [
        "Pneumonia viral primária.",
        "Pneumonia bacteriana secundária.",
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_RNA_viral.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral.",
        "A ativação desses receptores induz produção de interferons do tipo I, limitando precocemente a replicação viral.",
        "Macrófagos, células dendríticas e células NK participam do controle inicial da infecção.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T nos linfonodos regionais.",
        "Linfócitos T CD8+ eliminam células infectadas por perforina e granzimas.",
        "Linfócitos T CD4+ auxiliam na ativação de linfócitos B.",
        "Linfócitos B produzem anticorpos neutralizantes contra hemaglutinina, impedindo novas infecções celulares.",
        "Anticorpos contra neuraminidase reduzem a disseminação viral.",
        "A imunidade adquirida é específica para os antígenos circulantes e pode ser parcialmente perdida após deriva antigênica."
      ],

      "Evasão imune": [
        "A proteína NS1 inibe a produção de interferons do tipo I.",
        "A proteína NS1 reduz a ativação de proteínas antivirais celulares induzidas por interferon.",
        "A elevada taxa de mutação da hemaglutinina e da neuraminidase promove deriva antigênica.",
        "O genoma segmentado permite rearranjo gênico quando dois vírus Influenza A infectam a mesma célula.",
        "O rearranjo gênico pode originar novos subtipos com potencial pandêmico.",
        "A replicação intracelular protege temporariamente o vírus da ação dos anticorpos circulantes.",
        "A rápida multiplicação viral precede o desenvolvimento da resposta adaptativa específica.",
        "A variabilidade antigênica dificulta imunidade duradoura e exige atualização anual das vacinas.",
        "A perda do epitélio ciliado compromete o clearance mucociliar e favorece colonização bacteriana secundária."
      ],

      "Vigilância": [
        "A vigilância epidemiológica monitora continuamente variantes circulantes.",
        "O monitoramento global orienta a composição anual das vacinas.",
        "A vigilância acompanha surtos, epidemias sazonais e pandemias.",
        "A identificação de subtipos de Influenza A é importante para detecção de variantes com potencial pandêmico.",
        "A resistência aos antivirais também é monitorada pelos sistemas de vigilância."
      ],

      "Prevenção e controle": [
        "A vacinação anual representa a principal medida preventiva.",
        "A composição da vacina é atualizada anualmente conforme os vírus circulantes monitorados pela Organização Mundial da Saúde.",
        "A vacinação é prioritária para idosos, gestantes, puérperas, crianças pequenas, imunossuprimidos, portadores de doenças crônicas e profissionais da saúde.",
        "Higienização frequente das mãos reduz transmissão indireta.",
        "Etiqueta respiratória reduz a transmissão por gotículas.",
        "Uso de máscaras durante surtos diminui a disseminação viral.",
        "Isolamento de pacientes sintomáticos reduz transmissão.",
        "Ambientes bem ventilados reduzem a transmissão por aerossóis."
      ],

      "Tratamento": [
        "Casos leves recebem tratamento sintomático com hidratação, repouso e antitérmicos.",
        "Oseltamivir é o antiviral de primeira escolha.",
        "Oseltamivir apresenta maior benefício quando iniciado nas primeiras 48 horas de sintomas.",
        "Pacientes hospitalizados ou com SRAG devem receber antiviral independentemente do tempo de evolução clínica.",
        "Zanamivir constitui alternativa em pacientes selecionados por via inalatória.",
        "Baloxavir marboxil inibe a endonuclease da RNA polimerase viral.",
        "Complicações bacterianas secundárias devem ser tratadas com antibióticos apropriados.",
        "Casos graves podem necessitar de oxigenoterapia, ventilação mecânica, suporte intensivo e tratamento das complicações sistêmicas."
      ],

      "Resistência medicamentosa": [
        "A resistência aos adamantanos tornou-se extremamente frequente por mutações na proteína M2.",
        "Amantadina e rimantadina não são mais recomendadas rotineiramente.",
        "Resistência ao oseltamivir pode ocorrer por mutações na neuraminidase.",
        "A mutação H275Y é associada à resistência ao oseltamivir em alguns subtipos de Influenza A.",
        "A resistência ao baloxavir pode surgir por mutações na subunidade PA da RNA polimerase viral.",
        "A vigilância global monitora variantes resistentes aos antivirais.",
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
      "Identificação": [
        "O Vírus Sincicial Respiratório (VSR) é a principal causa de bronquiolite e pneumonia viral em lactentes, sendo um dos principais agentes de hospitalização por infecções respiratórias na infância.",
        "Também provoca infecções respiratórias importantes em idosos, imunossuprimidos e portadores de doenças cardiopulmonares crônicas.",
        "Caracteriza-se por intensa inflamação dos bronquíolos, produção de muco, edema da parede bronquiolar e obstrução das pequenas vias aéreas, podendo evoluir para insuficiência respiratória."
      ],

      "Agente etiológico": [
        "Vírus Sincicial Respiratório humano (RSV).",
        "Família Pneumoviridae.",
        "Gênero Orthopneumovirus.",
        "Existem dois principais subgrupos antigênicos: RSV-A e RSV-B."
      ],

      "Características microbiológicas": [
        "Vírus RNA fita simples de sentido negativo (ssRNA-).",
        "Envelopado.",
        "Replicação exclusivamente citoplasmática.",
        "Genoma não segmentado.",
        "Envelope contendo as proteínas F, G e SH.",
        "Alta instabilidade ambiental devido à presença do envelope lipídico.",
        "Sensível a detergentes, calor e desinfetantes.",
        "Forma sincícios entre células infectadas."
      ],

      "Estruturas importantes": [
        "Proteína G, responsável pela adesão às células epiteliais respiratórias.",
        "Proteína F, responsável pela fusão do envelope viral com a membrana celular e pela formação de sincícios.",
        "Proteína SH, envolvida na modulação da resposta inflamatória.",
        "Proteínas não estruturais NS1 e NS2, que inibem a resposta antiviral mediada por interferons.",
        "RNA viral fita simples de sentido negativo, utilizado como molde para síntese de mRNA."
      ],

      "Principais fatores de virulência": [
        "A proteína G promove adesão eficiente ao epitélio respiratório.",
        "A proteína F induz fusão entre células infectadas, formando sincícios que facilitam a disseminação viral sem exposição ao meio extracelular.",
        "As proteínas NS1 e NS2 inibem a produção e a sinalização dos interferons tipo I.",
        "A intensa destruição do epitélio ciliado reduz o clearance mucociliar.",
        "A produção abundante de muco e o edema bronquiolar favorecem obstrução das pequenas vias aéreas.",
        "A imunidade adquirida é incompleta, permitindo reinfecções ao longo da vida."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente por gotículas respiratórias eliminadas durante tosse ou espirros.",
        "Também ocorre por contato direto com secreções respiratórias contaminadas.",
        "Superfícies e objetos contaminados podem atuar como fonte de transmissão indireta.",
        "Após a inoculação, o vírus infecta inicialmente o epitélio das vias aéreas superiores e posteriormente dissemina-se para os bronquíolos."
      ],

      "Epidemiologia e fatores de risco": [
        "Principal causa de bronquiolite em lactentes.",
        "Principal causa de hospitalização por infecção respiratória em menores de dois anos.",
        "Maior incidência durante os meses de inverno e início da primavera.",
        "Prematuridade.",
        "Displasia broncopulmonar.",
        "Cardiopatias congênitas.",
        "Imunossupressão.",
        "Síndrome de Down.",
        "Doença pulmonar crônica.",
        "Idosos apresentam maior risco de pneumonia e insuficiência respiratória."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido por contato com secreções respiratórias infectadas.",
        "Inicialmente infecta o epitélio da nasofaringe.",
        "Em seguida dissemina-se para traqueia, brônquios e bronquíolos.",
        "A proteína G promove adesão às células epiteliais respiratórias.",
        "A proteína F medeia fusão do envelope viral com a membrana celular e permite a entrada do nucleocapsídeo.",
        "O RNA viral permanece no citoplasma, onde ocorre transcrição e replicação.",
        "Novas partículas virais são produzidas e disseminam-se para células vizinhas por fusão celular, formando sincícios.",
        "Após o controle imunológico, o vírus é eliminado, embora a imunidade seja incompleta e permita reinfecções futuras."
      ],

      "Patogênese": [
        "A infecção inicia-se no epitélio respiratório superior.",
        "O vírus replica-se intensamente nas células epiteliais ciliadas.",
        "A disseminação para os bronquíolos provoca intensa destruição do epitélio respiratório.",
        "A proteína F induz formação de sincícios e favorece disseminação célula a célula.",
        "Ocorrem necrose das células ciliadas, edema da parede bronquiolar e produção abundante de muco.",
        "Debris celulares e secreções promovem obstrução parcial ou completa dos bronquíolos.",
        "A obstrução provoca aprisionamento aéreo, atelectasias e desequilíbrio ventilação-perfusão.",
        "Grande parte do dano pulmonar resulta da intensa resposta inflamatória do hospedeiro."
      ],

      "Órgãos e células afetados": [
        "O acometimento inicia-se na nasofaringe e progride para traqueia, brônquios e bronquíolos.",
        "Nos casos graves podem ser acometidos os alvéolos.",
        "As principais células infectadas são células epiteliais ciliadas das vias aéreas.",
        "Participam da resposta inflamatória pneumócitos, macrófagos alveolares, neutrófilos, eosinófilos, células dendríticas, linfócitos T e linfócitos B."
      ],

      "Doenças associadas": [
        "Bronquiolite aguda.",
        "Pneumonia viral.",
        "Infecção das vias aéreas superiores.",
        "Exacerbação de asma.",
        "Exacerbação de DPOC.",
        "Insuficiência respiratória em pacientes de risco."
      ],

      "Manifestações clínicas": [
        "O quadro inicia-se com coriza, espirros, febre baixa e tosse, semelhantes a uma infecção viral de vias aéreas superiores.",
        "Após alguns dias pode evoluir para bronquiolite, principalmente em lactentes.",
        "Taquipneia, sibilância difusa, tiragem intercostal e batimento de asas do nariz indicam acometimento das vias aéreas inferiores.",
        "Hipoxemia e dificuldade alimentar são frequentes nas formas moderadas e graves.",
        "Apneia pode ser a manifestação inicial em prematuros e recém-nascidos.",
        "Estertores finos e sibilos são achados comuns à ausculta pulmonar.",
        "Idosos frequentemente apresentam exacerbação de DPOC ou insuficiência cardíaca.",
        "Imunossuprimidos apresentam maior risco de pneumonia extensa e insuficiência respiratória."
      ],

      "Achados para suspeita diagnóstica": [
        "Lactente menor de dois anos com primeiro episódio de sibilância.",
        "Bronquiolite durante a sazonalidade do VSR.",
        "Coriza seguida de tosse, taquipneia e desconforto respiratório progressivo.",
        "Hipoxemia, tiragem intercostal e batimento de asas do nariz.",
        "Apneia em prematuros ou recém-nascidos.",
        "Estertores finos e sibilância difusa à ausculta pulmonar.",
        "Contato domiciliar com indivíduo apresentando infecção respiratória.",
        "Quadro compatível durante surtos sazonais de VSR."
      ],

      "Diagnóstico": [
        "O diagnóstico é predominantemente clínico nos casos típicos de bronquiolite.",
        "A RT-PCR em secreção nasofaríngea constitui o método de maior sensibilidade e especificidade para confirmação da infecção.",
        "Testes rápidos para detecção de antígenos podem ser utilizados principalmente em crianças pequenas.",
        "A imunofluorescência direta também permite identificar antígenos virais nas secreções respiratórias.",
        "Radiografia de tórax é reservada para suspeita de complicações ou diagnósticos diferenciais.",
        "A oximetria de pulso é fundamental para avaliação da gravidade.",
        "Gasometria arterial pode ser indicada nos casos de insuficiência respiratória."
      ],

      "Achados histológicos": [
        "Necrose do epitélio bronquiolar.",
        "Descamação das células epiteliais ciliadas.",
        "Edema intenso da parede dos bronquíolos.",
        "Infiltrado inflamatório predominantemente mononuclear com abundantes neutrófilos.",
        "Rolhas de muco e debris celulares obstruindo os bronquíolos.",
        "Formação de sincícios multinucleados característica da infecção pelo VSR."
      ],

      "Lâminas clássicas": [
        "Bronquíolos obstruídos por muco e debris celulares.",
        "Necrose e descamação do epitélio bronquiolar.",
        "Sincícios multinucleados nas células epiteliais respiratórias.",
        "Edema da parede bronquiolar.",
        "Hiperinsuflação pulmonar e áreas de atelectasia."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positiva para VSR em secreção respiratória: confirma a infecção.",
        "Teste rápido de antígeno positivo: evidencia proteínas virais.",
        "Hipoxemia na oximetria ou gasometria: decorre da obstrução bronquiolar e da alteração da relação ventilação-perfusão.",
        "Hipercapnia pode ocorrer nas formas graves por fadiga respiratória.",
        "Hemograma geralmente normal ou com discreta linfocitose.",
        "Radiografia de tórax pode demonstrar hiperinsuflação pulmonar, espessamento peribrônquico e atelectasias."
      ],

      "Complicações": [
        "Bronquiolite grave.",
        "Pneumonia viral.",
        "Atelectasia.",
        "Insuficiência respiratória aguda.",
        "Apneia.",
        "Necessidade de ventilação mecânica.",
        "Infecção bacteriana secundária.",
        "Exacerbação de asma.",
        "Exacerbação de DPOC.",
        "Óbito em pacientes de alto risco."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_RNA_viral_02.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral no interior das células infectadas.",
        "A ativação desses receptores induz intensa produção de interferons tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas.",
        "Macrófagos alveolares e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, promovendo recrutamento de neutrófilos e outras células inflamatórias.",
        "Células NK eliminam precocemente células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ eliminam células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+, principalmente do perfil Th1, produzem IFN-γ, potencializando a resposta antiviral celular.",
        "Em alguns indivíduos ocorre resposta Th2 exacerbada, contribuindo para maior produção de muco, eosinofilia e hiper-reatividade brônquica.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA neutralizantes, principalmente contra a proteína F.",
        "A imunidade adquirida é incompleta e pouco duradoura, permitindo reinfecções ao longo da vida."
      ],

      "Evasão imune": [
        "A proteína NS1 inibe a produção de interferons tipo I, reduzindo a resposta antiviral inicial.",
        "A proteína NS2 interfere na sinalização induzida pelos interferons, favorecendo a replicação viral.",
        "A proteína G atua como receptor-cebo para quimiocinas, reduzindo o recrutamento eficiente de células inflamatórias.",
        "A proteína F promove disseminação célula a célula por formação de sincícios, reduzindo a exposição aos anticorpos circulantes.",
        "A infecção permanece predominantemente restrita ao epitélio respiratório, dificultando a ação dos anticorpos séricos.",
        "A elevada variabilidade antigênica da proteína G contribui para reinfecções.",
        "A imunidade induzida pelo VSR é incompleta e de curta duração."
      ],

      "Vigilância": [
        "O VSR integra os principais sistemas de vigilância das infecções respiratórias agudas.",
        "A vigilância epidemiológica monitora a sazonalidade anual e a circulação dos subgrupos RSV-A e RSV-B.",
        "Casos graves em lactentes, idosos e imunossuprimidos recebem monitoramento especial.",
        "A confirmação laboratorial por RT-PCR auxilia na identificação de surtos hospitalares e comunitários.",
        "Os dados epidemiológicos subsidiam estratégias de vacinação e imunoprofilaxia."
      ],

      "Prevenção e controle": [
        "Higienização frequente das mãos constitui a principal medida de prevenção.",
        "Evitar contato entre lactentes e pessoas com sintomas respiratórios durante períodos epidêmicos.",
        "Precauções de contato em ambiente hospitalar reduzem a transmissão.",
        "Limpeza e desinfecção de superfícies e objetos compartilhados diminuem a transmissão indireta.",
        "Nirsevimabe é recomendado para prevenção em lactentes durante a estação do VSR.",
        "Palivizumabe permanece indicado para grupos específicos de alto risco.",
        "Vacinação de idosos reduz casos graves da doença.",
        "Vacinação de gestantes promove transferência transplacentária de anticorpos protetores ao recém-nascido."
      ],

      "Tratamento": [
        "O tratamento é predominantemente de suporte.",
        "Hidratação adequada e aspiração de secreções nasais constituem medidas fundamentais.",
        "Oxigenoterapia está indicada quando ocorre hipoxemia.",
        "Ventilação não invasiva ou ventilação mecânica podem ser necessárias nas formas graves.",
        "Broncodilatadores, corticosteroides e antibióticos não são recomendados rotineiramente.",
        "Ribavirina possui indicação restrita para pacientes imunossuprimidos selecionados.",
        "Prematuros e crianças pequenas devem ser monitorados quanto ao risco de apneia e insuficiência respiratória."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana, pois trata-se de um vírus.",
        "A ribavirina apresenta uso limitado e a resistência clínica possui baixa relevância.",
        "Novos antivirais específicos contra o VSR encontram-se em desenvolvimento ou início de utilização clínica.",
        "A prevenção por vacinação e imunização passiva representa atualmente a estratégia de maior impacto na redução da doença grave."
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
      "Identificação": [
        "Os vírus Parainfluenza humano (HPIV) constituem importante causa de infecções respiratórias, principalmente em crianças pequenas.",
        "São os principais agentes etiológicos da laringotraqueíte viral (crupe), caracterizada por tosse metálica, rouquidão e estridor inspiratório.",
        "Também podem causar bronquiolite, pneumonia e outras infecções das vias aéreas inferiores, especialmente em lactentes, idosos e imunossuprimidos."
      ],

      "Agente etiológico": [
        "Vírus Parainfluenza Humano (HPIV) tipos 1, 2, 3 e 4.",
        "Família Paramyxoviridae.",
        "Gênero Respirovirus (HPIV-1 e HPIV-3) e Orthorubulavirus (HPIV-2 e HPIV-4)."
      ],

      "Características microbiológicas": [
        "Vírus RNA fita simples de sentido negativo (ssRNA-).",
        "Envelopado.",
        "Capsídeo helicoidal.",
        "Genoma não segmentado.",
        "Replicação exclusivamente citoplasmática.",
        "Envelope contendo as glicoproteínas HN (hemaglutinina-neuraminidase) e F (fusão).",
        "Alta instabilidade ambiental devido ao envelope lipídico."
      ],

      "Estruturas importantes": [
        "Proteína HN responsável pela ligação aos receptores contendo ácido siálico e pela atividade neuraminidase.",
        "Proteína F responsável pela fusão do envelope viral com a membrana celular e pela formação de sincícios.",
        "Proteína M que participa da montagem e brotamento das partículas virais.",
        "Proteínas não estruturais C e V que modulam a resposta imune inata.",
        "RNA viral fita simples de sentido negativo utilizado como molde para síntese de mRNA."
      ],

      "Principais fatores de virulência": [
        "A proteína HN promove adesão eficiente ao epitélio respiratório.",
        "A proteína F facilita a entrada do vírus e promove formação de sincícios, permitindo disseminação direta entre células.",
        "As proteínas C e V inibem a produção e a sinalização dos interferons tipo I.",
        "A destruição do epitélio ciliado compromete o clearance mucociliar.",
        "A intensa resposta inflamatória produz edema subglótico característico do crupe.",
        "A produção de muco contribui para obstrução das vias aéreas."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente por gotículas respiratórias eliminadas durante tosse ou espirros.",
        "Também ocorre por contato direto com secreções respiratórias contaminadas.",
        "Superfícies contaminadas podem atuar como fonte de transmissão indireta.",
        "Após a infecção inicial da nasofaringe, o vírus dissemina-se para laringe, traqueia, brônquios e bronquíolos."
      ],

      "Epidemiologia e fatores de risco": [
        "Principal causa viral de crupe.",
        "Maior incidência entre 6 meses e 5 anos de idade.",
        "HPIV-1 provoca epidemias bienais durante o outono.",
        "HPIV-2 causa surtos menores e menos frequentes.",
        "HPIV-3 circula praticamente durante todo o ano e associa-se mais frequentemente à bronquiolite e pneumonia.",
        "Prematuridade.",
        "Cardiopatias congênitas.",
        "Doença pulmonar crônica.",
        "Imunossupressão."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido por inalação de gotículas respiratórias ou contato com secreções contaminadas.",
        "Inicialmente infecta o epitélio da nasofaringe.",
        "A proteína HN liga-se aos receptores contendo ácido siálico na superfície das células respiratórias.",
        "A proteína F promove fusão do envelope viral com a membrana celular e libera o nucleocapsídeo no citoplasma.",
        "A replicação viral ocorre inteiramente no citoplasma da célula hospedeira.",
        "Novas partículas virais são produzidas e disseminam-se por brotamento e por fusão célula a célula, formando sincícios.",
        "A infecção progride para laringe, traqueia, brônquios e bronquíolos, conforme a gravidade e o sorotipo.",
        "Após controle imunológico, o vírus é eliminado, embora a imunidade seja incompleta e permita reinfecções."
      ],

      "Patogênese": [
        "A infecção inicia-se no epitélio respiratório superior.",
        "O vírus replica-se intensamente nas células epiteliais ciliadas.",
        "A disseminação para laringe e região subglótica desencadeia intensa resposta inflamatória.",
        "A formação de sincícios facilita a propagação viral entre células adjacentes.",
        "Ocorrem necrose do epitélio respiratório, edema subglótico e produção abundante de muco.",
        "O estreitamento da via aérea superior produz estridor inspiratório, rouquidão e tosse metálica característicos do crupe.",
        "Nas infecções por HPIV-3 pode ocorrer acometimento dos bronquíolos e do parênquima pulmonar.",
        "Grande parte da lesão resulta da resposta inflamatória do hospedeiro."
      ],

      "Órgãos e células afetados": [
        "O acometimento inicia-se na nasofaringe e progride para laringe, traqueia, brônquios e bronquíolos.",
        "Nos casos graves pode atingir o parênquima pulmonar.",
        "As principais células infectadas são células epiteliais ciliadas das vias respiratórias.",
        "Participam da resposta inflamatória macrófagos alveolares, células dendríticas, neutrófilos, células NK, linfócitos T e linfócitos B."
      ],

      "Doenças associadas": [
        "Crupe (laringotraqueíte viral).",
        "Bronquiolite.",
        "Pneumonia viral.",
        "Infecção das vias aéreas superiores.",
        "Exacerbação de asma.",
        "Insuficiência respiratória em pacientes de risco."
      ],

      "Manifestações clínicas": [
        "A infecção inicia-se com coriza, febre baixa, tosse e odinofagia.",
        "O crupe caracteriza-se por tosse metálica ('tosse de cachorro'), rouquidão e estridor inspiratório.",
        "Os sintomas costumam piorar durante a noite devido ao aumento do edema subglótico.",
        "Casos moderados apresentam taquipneia, tiragem intercostal e desconforto respiratório.",
        "HPIV-3 frequentemente causa bronquiolite e pneumonia, principalmente em lactentes.",
        "Sibilância pode ocorrer quando há acometimento das vias aéreas inferiores.",
        "Adultos imunocompetentes geralmente apresentam doença autolimitada.",
        "Imunossuprimidos apresentam maior risco de pneumonia extensa e insuficiência respiratória."
      ],

      "Achados para suspeita diagnóstica": [
        "Tosse metálica.",
        "Estridor inspiratório.",
        "Rouquidão.",
        "Crupe em lactente ou pré-escolar.",
        "Piora noturna dos sintomas.",
        "Edema subglótico.",
        "Bronquiolite por HPIV-3.",
        "Sazonalidade compatível.",
        "Contato com indivíduo apresentando infecção respiratória.",
        "RT-PCR positivo."
      ],

      "Diagnóstico": [
        "O diagnóstico do crupe é predominantemente clínico.",
        "A RT-PCR em secreção respiratória constitui o método de maior sensibilidade e especificidade.",
        "Painéis moleculares respiratórios permitem identificar simultaneamente diversos vírus respiratórios.",
        "A imunofluorescência direta pode detectar antígenos virais.",
        "Radiografia cervical pode demonstrar estreitamento subglótico (steeple sign), embora não seja necessária rotineiramente.",
        "Radiografia de tórax é reservada para suspeita de pneumonia ou complicações.",
        "A oximetria de pulso auxilia na avaliação da gravidade."
      ],

      "Achados histológicos": [
        "Necrose do epitélio respiratório.",
        "Descamação das células epiteliais ciliadas.",
        "Edema subglótico intenso.",
        "Infiltrado inflamatório predominantemente mononuclear.",
        "Formação de sincícios multinucleados.",
        "Bronquiolite nas infecções por HPIV-3."
      ],

      "Lâminas clássicas": [
        "Sincícios multinucleados.",
        "Edema subglótico.",
        "Necrose do epitélio respiratório.",
        "Descamação epitelial.",
        "Bronquiolite viral."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positiva para HPIV: confirma a infecção.",
        "Hemograma geralmente normal ou discretamente alterado: compatível com infecção viral.",
        "Hipoxemia: indica acometimento importante das vias aéreas inferiores.",
        "Gasometria com retenção de CO₂: evidencia fadiga respiratória nas formas graves.",
        "Radiografia cervical com estreitamento subglótico (steeple sign): representa edema da região subglótica característico do crupe.",
        "Radiografia de tórax pode mostrar hiperinsuflação ou infiltrados nas formas com bronquiolite ou pneumonia."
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
        "Necessidade de ventilação mecânica.",
        "Óbito em pacientes imunossuprimidos."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_RNA_viral_02.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral no interior das células infectadas.",
        "A ativação desses receptores induz intensa produção de interferons tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, recrutando células inflamatórias para o local da infecção.",
        "Células NK eliminam precocemente células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ eliminam células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+, principalmente do perfil Th1, produzem IFN-γ e potencializam a resposta antiviral celular.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA neutralizantes dirigidos principalmente contra as proteínas HN e F.",
        "Após a resolução permanecem células de memória, porém a imunidade é incompleta, permitindo reinfecções durante a vida."
      ],

      "Evasão imune": [
        "As proteínas C e V inibem a produção e a sinalização dos interferons tipo I, reduzindo a resposta antiviral inicial.",
        "A proteína F promove disseminação célula a célula por formação de sincícios, reduzindo a exposição aos anticorpos circulantes.",
        "A replicação permanece predominantemente restrita ao epitélio respiratório.",
        "A resposta inflamatória intensa contribui para o edema subglótico característico do crupe.",
        "A imunidade adquirida é incompleta, permitindo reinfecções.",
        "Existem quatro sorotipos com proteção cruzada limitada.",
        "A destruição do epitélio ciliado favorece infecções bacterianas secundárias."
      ],

      "Vigilância": [
        "Os vírus Parainfluenza estão entre os principais agentes monitorados das infecções respiratórias agudas na infância.",
        "A vigilância epidemiológica acompanha a circulação dos diferentes sorotipos e sua sazonalidade.",
        "Casos graves de crupe, bronquiolite e pneumonia são monitorados em serviços sentinela.",
        "A RT-PCR auxilia na confirmação laboratorial e investigação de surtos.",
        "O monitoramento molecular dos sorotipos permite acompanhar mudanças na circulação viral."
      ],

      "Prevenção e controle": [
        "Higienização frequente das mãos reduz significativamente a transmissão.",
        "Etiqueta respiratória e isolamento de pacientes sintomáticos diminuem a disseminação viral.",
        "Limpeza de superfícies e objetos compartilhados reduz a transmissão indireta.",
        "Evitar contato entre crianças doentes e lactentes durante surtos diminui o risco de infecção.",
        "Não existe vacina licenciada para prevenção do vírus Parainfluenza.",
        "Também não há imunoprofilaxia passiva disponível para uso rotineiro."
      ],

      "Tratamento": [
        "O tratamento é predominantemente de suporte.",
        "Casos leves recebem hidratação, controle da febre e observação clínica.",
        "No crupe moderado ou grave recomenda-se dexametasona por via oral, intramuscular ou intravenosa.",
        "Nebulização com adrenalina é indicada quando há estridor importante em repouso ou desconforto respiratório significativo.",
        "Oxigenoterapia deve ser instituída nos pacientes com hipoxemia.",
        "Bronquiolite e pneumonia recebem suporte semelhante ao utilizado para outras infecções virais respiratórias.",
        "Não existem antivirais específicos aprovados para tratamento rotineiro.",
        "Pacientes graves podem necessitar de ventilação mecânica e suporte intensivo."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana, pois trata-se de um vírus.",
        "Como não há antivirais específicos amplamente utilizados, a resistência antiviral possui pouca relevância clínica.",
        "Novos antivirais e anticorpos monoclonais encontram-se em investigação.",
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
      "Identificação": [
        "O Metapneumovírus Humano (hMPV) é um importante agente de infecções respiratórias, responsável por bronquiolite, pneumonia e exacerbações de doenças respiratórias crônicas, especialmente em crianças pequenas, idosos e imunossuprimidos.",
        "Apresenta quadro clínico muito semelhante ao do Vírus Sincicial Respiratório (VSR), sendo uma das principais causas de hospitalização por infecções respiratórias na infância.",
        "Embora a maioria das infecções seja autolimitada, indivíduos de maior risco podem evoluir com insuficiência respiratória e necessidade de suporte ventilatório."
      ],

      "Agente etiológico": [
        "Metapneumovírus Humano (Human Metapneumovirus - hMPV).",
        "Família Pneumoviridae.",
        "Gênero Metapneumovirus.",
        "Existem dois principais grupos genéticos (A e B), subdivididos em diferentes linhagens."
      ],

      "Características microbiológicas": [
        "Vírus RNA fita simples de sentido negativo (ssRNA-).",
        "Envelopado.",
        "Capsídeo helicoidal.",
        "Genoma não segmentado.",
        "Replicação exclusivamente citoplasmática.",
        "Envelope contendo as proteínas F, G e SH.",
        "Alta sensibilidade à dessecação, detergentes e desinfetantes devido ao envelope lipídico.",
        "Forma sincícios entre células infectadas."
      ],

      "Estruturas importantes": [
        "Proteína F responsável pela fusão do envelope viral com a membrana celular e pela formação de sincícios.",
        "Proteína G responsável pela adesão às células epiteliais respiratórias.",
        "Proteína SH envolvida na modulação da resposta inflamatória do hospedeiro.",
        "Proteína M responsável pela montagem e brotamento das partículas virais.",
        "RNA viral fita simples de sentido negativo utilizado como molde para síntese de mRNA."
      ],

      "Principais fatores de virulência": [
        "A proteína F promove entrada do vírus na célula hospedeira e formação de sincícios, permitindo disseminação direta entre células.",
        "A proteína G facilita a adesão ao epitélio respiratório.",
        "A proteína SH modula a resposta inflamatória e favorece a persistência da infecção.",
        "A destruição do epitélio ciliado reduz o clearance mucociliar.",
        "A intensa resposta inflamatória favorece edema, produção de muco e obstrução bronquiolar.",
        "A replicação viral provoca necrose das células epiteliais respiratórias."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente por gotículas respiratórias eliminadas durante tosse ou espirros.",
        "Também ocorre por contato direto com secreções respiratórias contaminadas.",
        "Superfícies contaminadas podem atuar como fonte de transmissão indireta.",
        "Após a infecção inicial da nasofaringe, o vírus dissemina-se para as vias aéreas inferiores, causando bronquiolite e pneumonia."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência em crianças menores de cinco anos.",
        "Quase todos os indivíduos são infectados durante a infância.",
        "Idosos apresentam maior risco de doença grave.",
        "Imunossupressão aumenta significativamente a morbidade.",
        "Pacientes com asma e DPOC apresentam exacerbações frequentes.",
        "Circulação predominante no final do inverno e início da primavera.",
        "Coinfecções com outros vírus respiratórios podem ocorrer."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido por inalação de gotículas respiratórias ou contato com secreções contaminadas.",
        "Inicialmente infecta o epitélio da nasofaringe.",
        "A proteína G promove adesão às células epiteliais respiratórias.",
        "A proteína F medeia a fusão do envelope viral com a membrana celular, liberando o nucleocapsídeo no citoplasma.",
        "A replicação viral ocorre inteiramente no citoplasma da célula hospedeira.",
        "Novas partículas virais são produzidas e disseminam-se por brotamento e pela formação de sincícios entre células adjacentes.",
        "A infecção progride para brônquios, bronquíolos e alvéolos, conforme a gravidade.",
        "Após controle imunológico o vírus é eliminado, porém a imunidade é parcial e permite reinfecções ao longo da vida."
      ],

      "Patogênese": [
        "A infecção inicia-se no epitélio respiratório superior.",
        "O vírus replica-se intensamente nas células epiteliais ciliadas.",
        "A disseminação para as vias aéreas inferiores provoca bronquiolite e pneumonia viral.",
        "A proteína F promove formação de sincícios e facilita a propagação viral entre células vizinhas.",
        "Ocorrem necrose do epitélio ciliado, edema bronquiolar e aumento da produção de muco.",
        "A obstrução parcial dos bronquíolos provoca aprisionamento aéreo e alteração da relação ventilação-perfusão.",
        "Nos casos graves ocorre acometimento alveolar, hipoxemia e insuficiência respiratória.",
        "Grande parte da lesão pulmonar resulta da resposta inflamatória desencadeada pelo hospedeiro."
      ],

      "Órgãos e células afetados": [
        "O acometimento inicia-se na nasofaringe e pode progredir para brônquios, bronquíolos e alvéolos.",
        "Nos casos graves ocorre acometimento difuso do parênquima pulmonar.",
        "As principais células infectadas são células epiteliais ciliadas das vias respiratórias e pneumócitos.",
        "Participam da resposta imune macrófagos alveolares, células dendríticas, neutrófilos, células NK, linfócitos T CD4+, linfócitos T CD8+ e linfócitos B."
      ],

      "Doenças associadas": [
        "Bronquiolite.",
        "Pneumonia viral.",
        "Infecção das vias aéreas superiores.",
        "Exacerbação de asma.",
        "Exacerbação de DPOC.",
        "Insuficiência respiratória em pacientes de risco."
      ],

      "Manifestações clínicas": [
        "A infecção inicia-se com coriza, congestão nasal, febre baixa e tosse.",
        "A progressão para as vias aéreas inferiores pode causar bronquiolite e pneumonia.",
        "Sibilância é frequente, principalmente em lactentes.",
        "Taquipneia, tiragem intercostal e hipoxemia indicam acometimento pulmonar importante.",
        "Estertores finos podem ser observados à ausculta pulmonar.",
        "Crianças pequenas frequentemente apresentam dificuldade alimentar e irritabilidade.",
        "Idosos podem evoluir com pneumonia ou exacerbação de DPOC e insuficiência cardíaca.",
        "Pacientes imunossuprimidos apresentam maior risco de insuficiência respiratória grave."
      ],

      "Achados para suspeita diagnóstica": [
        "Bronquiolite em lactente.",
        "Pneumonia viral durante o período sazonal.",
        "Sibilância recorrente em criança pequena.",
        "Hipoxemia e taquipneia.",
        "Quadro clínico semelhante ao Vírus Sincicial Respiratório (VSR).",
        "Idoso com exacerbação respiratória sem evidência de infecção bacteriana.",
        "Paciente imunossuprimido com pneumonia viral.",
        "Coinfecção com outros vírus respiratórios.",
        "Contato com indivíduo apresentando infecção respiratória.",
        "RT-PCR positivo para hMPV."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos de detecção viral.",
        "A RT-PCR em secreção respiratória constitui o método diagnóstico de maior sensibilidade e especificidade.",
        "Painéis moleculares respiratórios permitem identificar simultaneamente o hMPV e outros vírus respiratórios.",
        "A imunofluorescência pode detectar antígenos virais em secreções respiratórias.",
        "A cultura viral possui aplicação principalmente em pesquisas.",
        "Radiografia de tórax auxilia na avaliação de pneumonia e complicações.",
        "A oximetria de pulso é fundamental para avaliação da gravidade clínica.",
        "Gasometria arterial pode ser necessária em pacientes com insuficiência respiratória."
      ],

      "Achados histológicos": [
        "Necrose do epitélio respiratório.",
        "Descamação das células epiteliais ciliadas.",
        "Bronquiolite com edema da parede bronquiolar.",
        "Infiltrado inflamatório predominantemente mononuclear.",
        "Formação de sincícios multinucleados.",
        "Dano alveolar difuso nas formas graves."
      ],

      "Lâminas clássicas": [
        "Sincícios multinucleados.",
        "Bronquiolite viral.",
        "Necrose do epitélio respiratório.",
        "Edema bronquiolar.",
        "Pneumonia intersticial viral."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positiva para hMPV: confirma a infecção viral.",
        "Hemograma geralmente normal ou discretamente alterado: compatível com infecção viral.",
        "Hipoxemia: consequência da obstrução bronquiolar e do acometimento pulmonar.",
        "Gasometria com retenção de CO₂: indica insuficiência respiratória grave.",
        "Radiografia de tórax com hiperinsuflação: resulta do aprisionamento aéreo provocado pela bronquiolite.",
        "Infiltrados intersticiais ou peribrônquicos: refletem inflamação viral do parênquima pulmonar."
      ],

      "Complicações": [
        "Bronquiolite grave.",
        "Pneumonia viral.",
        "Insuficiência respiratória aguda.",
        "Atelectasia.",
        "Apneia.",
        "Exacerbação de asma.",
        "Exacerbação de DPOC.",
        "Necessidade de ventilação mecânica.",
        "Infecção bacteriana secundária.",
        "Óbito."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_RNA_viral_02.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral no interior das células infectadas.",
        "A ativação desses receptores induz intensa produção de interferons tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas.",
        "Macrófagos alveolares e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, recrutando neutrófilos e outras células inflamatórias para o local da infecção.",
        "Células NK eliminam precocemente células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ eliminam células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+, principalmente do perfil Th1, produzem IFN-γ e potencializam a resposta antiviral celular.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA neutralizantes, principalmente contra a proteína F.",
        "Após a resolução da infecção permanecem células B e T de memória, porém a imunidade é parcial e pouco duradoura, permitindo reinfecções ao longo da vida."
      ],

      "Evasão imune": [
        "A proteína G interfere na quimiotaxia de leucócitos, reduzindo o recrutamento inicial de células inflamatórias.",
        "A proteína SH modula a ativação dos macrófagos e reduz parcialmente a resposta inflamatória antiviral.",
        "A proteína F promove disseminação célula a célula por formação de sincícios, reduzindo a exposição aos anticorpos neutralizantes.",
        "A replicação intracelular protege temporariamente o vírus da ação dos anticorpos circulantes.",
        "A produção e a sinalização dos interferons tipo I são parcialmente inibidas durante a infecção, favorecendo maior replicação viral.",
        "A imunidade adquirida é incompleta e pouco duradoura, permitindo reinfecções frequentes.",
        "A variabilidade genética entre os grupos A e B reduz parcialmente a proteção conferida por infecções prévias.",
        "Grande parte da obstrução bronquiolar resulta da resposta inflamatória do hospedeiro e não apenas do efeito citopático viral."
      ],

      "Vigilância": [
        "O hMPV integra os principais agentes monitorados das infecções respiratórias agudas.",
        "A vigilância epidemiológica acompanha a circulação sazonal do vírus e a ocorrência de coinfecções com outros vírus respiratórios.",
        "Casos graves em crianças, idosos e imunossuprimidos recebem monitoramento especial.",
        "A RT-PCR auxilia na confirmação laboratorial e na investigação de surtos.",
        "A identificação molecular das linhagens circulantes contribui para estudos epidemiológicos."
      ],

      "Prevenção e controle": [
        "Higienização frequente das mãos reduz significativamente a transmissão.",
        "Etiqueta respiratória e isolamento de pacientes sintomáticos diminuem a disseminação viral.",
        "Limpeza de brinquedos, superfícies e equipamentos reduz a transmissão indireta em creches e hospitais.",
        "Pacientes hospitalizados devem permanecer sob precauções de contato e gotículas.",
        "Não existe vacina licenciada para prevenção do metapneumovírus humano.",
        "Também não há imunoprofilaxia passiva aprovada para uso rotineiro.",
        "A vigilância epidemiológica monitora circulação sazonal e coinfecções com outros vírus respiratórios.",
        "O diagnóstico molecular reduz o uso desnecessário de antibióticos e melhora o monitoramento epidemiológico."
      ],

      "Tratamento": [
        "O tratamento é predominantemente de suporte.",
        "Hidratação adequada, lavagem nasal e controle da febre constituem as principais medidas nos casos leves.",
        "Oxigenoterapia está indicada quando ocorre hipoxemia.",
        "Ventilação não invasiva ou ventilação mecânica podem ser necessárias nas formas graves.",
        "Broncodilatadores podem ser utilizados em pacientes selecionados com broncoespasmo importante.",
        "Corticosteroides não são recomendados rotineiramente, exceto quando houver outra indicação clínica, como exacerbação de asma.",
        "Não existem antivirais específicos aprovados para uso rotineiro contra o hMPV.",
        "Pacientes imunossuprimidos ou com insuficiência respiratória necessitam de monitorização intensiva."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana, pois trata-se de um vírus.",
        "Como não há antivirais específicos aprovados para tratamento rotineiro, a resistência antiviral possui pouca relevância clínica.",
        "Anticorpos monoclonais e antivirais específicos encontram-se em desenvolvimento.",
        "O tratamento permanece baseado principalmente em medidas de suporte clínico.",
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
      "Identificação": [
        "Os coronavírus humanos causam infecções respiratórias que variam desde resfriados comuns até pneumonias graves.",
        "Os coronavírus sazonais geralmente provocam doença leve, enquanto SARS-CoV, MERS-CoV e principalmente SARS-CoV-2 podem causar síndrome respiratória aguda grave (SRAG) e acometimento multissistêmico.",
        "O SARS-CoV-2 foi responsável pela pandemia de COVID-19, caracterizada por elevada transmissibilidade e importante impacto na saúde pública mundial."
      ],

      "Agente etiológico": [
        "Coronavírus pertencentes à família Coronaviridae.",
        "Incluem os coronavírus sazonais HCoV-229E, HCoV-NL63, HCoV-OC43 e HCoV-HKU1.",
        "Também pertencem ao grupo os coronavírus altamente patogênicos SARS-CoV, MERS-CoV e SARS-CoV-2."
      ],

      "Características microbiológicas": [
        "Vírus RNA fita simples de sentido positivo (ssRNA+).",
        "Envelopado.",
        "Capsídeo helicoidal.",
        "Maior genoma conhecido entre os vírus de RNA.",
        "Replicação exclusivamente citoplasmática.",
        "Envelope contendo as proteínas Spike (S), Membrana (M) e Envelope (E).",
        "Proteína N associada ao RNA formando o nucleocapsídeo.",
        "Possui atividade de proofreading mediada pela exonuclease viral, reduzindo a taxa de mutações em comparação com outros vírus de RNA."
      ],

      "Estruturas importantes": [
        "Proteína Spike (S), responsável pela ligação aos receptores celulares e entrada viral.",
        "Proteína Membrana (M), responsável pela montagem das partículas virais.",
        "Proteína Envelope (E), envolvida na montagem, brotamento e liberação dos vírions.",
        "Proteína Nucleocapsídeo (N), responsável pela organização e proteção do RNA viral.",
        "RNA viral fita simples de sentido positivo que funciona diretamente como mRNA após a entrada na célula.",
        "Proteínas não estruturais responsáveis pela replicação viral e pela modulação da resposta imune."
      ],

      "Principais fatores de virulência": [
        "A proteína Spike medeia a ligação aos receptores celulares e a entrada do vírus.",
        "No SARS-CoV-2, a proteína Spike liga-se principalmente ao receptor ACE2.",
        "Proteases celulares, especialmente TMPRSS2, facilitam a fusão viral e a infecção.",
        "Proteínas não estruturais inibem a produção e a sinalização dos interferons tipo I.",
        "A elevada eficiência de replicação favorece alta carga viral inicial.",
        "A resposta inflamatória exacerbada do hospedeiro participa da lesão pulmonar e sistêmica nas formas graves."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente por gotículas respiratórias e aerossóis produzidos durante fala, tosse ou espirros.",
        "Também ocorre por contato direto com secreções respiratórias contaminadas.",
        "Superfícies contaminadas podem atuar como fonte de transmissão indireta, embora com menor importância epidemiológica.",
        "Após atingir o epitélio respiratório, o vírus replica-se inicialmente nas vias aéreas superiores e pode disseminar-se para os pulmões e outros órgãos."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Os coronavírus sazonais circulam anualmente causando infecções respiratórias leves.",
        "O SARS-CoV-2 originou a pandemia de COVID-19 iniciada em 2020.",
        "Idosos apresentam maior risco de doença grave.",
        "Obesidade.",
        "Diabetes mellitus.",
        "Cardiopatias.",
        "Doença pulmonar crônica.",
        "Doença renal crônica.",
        "Imunossupressão.",
        "Gestação."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido por inalação de gotículas ou aerossóis respiratórios contaminados.",
        "A proteína Spike liga-se aos receptores celulares, principalmente ACE2 no caso do SARS-CoV-2.",
        "Proteases celulares como TMPRSS2 promovem ativação da Spike e facilitam a fusão do envelope viral com a membrana celular.",
        "O RNA viral é liberado no citoplasma e atua diretamente como mRNA.",
        "Ocorre tradução das proteínas virais e formação do complexo de replicação.",
        "O RNA genômico é replicado e novos RNAs subgenômicos são sintetizados.",
        "As proteínas estruturais são produzidas, ocorre montagem dos vírions no retículo endoplasmático e complexo de Golgi.",
        "Novas partículas virais são liberadas por exocitose e infectam células vizinhas ou são eliminadas nas secreções respiratórias."
      ],

      "Patogênese": [
        "A infecção inicia-se no epitélio respiratório superior.",
        "O vírus replica-se intensamente nas células epiteliais das vias aéreas.",
        "A disseminação para os pulmões provoca pneumonia viral e dano alveolar.",
        "A resposta inflamatória leva ao recrutamento de células imunes e produção de citocinas pró-inflamatórias.",
        "Nos casos graves ocorre dano alveolar difuso, aumento da permeabilidade vascular e formação de membranas hialinas.",
        "A infecção do endotélio vascular favorece endoteliopatia e ativação da coagulação.",
        "Microtrombose e tromboembolismo contribuem para hipoxemia e disfunção de múltiplos órgãos.",
        "Grande parte da lesão tecidual resulta da resposta inflamatória exacerbada do hospedeiro."
      ],

      "Órgãos e células afetados": [
        "O acometimento inicia-se na nasofaringe, traqueia, brônquios, bronquíolos e pneumócitos tipo II.",
        "Nas formas graves ocorre acometimento do endotélio vascular, coração, rins, intestino e sistema nervoso central.",
        "As principais células infectadas são células epiteliais respiratórias, pneumócitos tipo II e células endoteliais.",
        "Participam da resposta imune macrófagos, células dendríticas, neutrófilos, células NK, linfócitos T CD4+, linfócitos T CD8+ e linfócitos B."
      ],

      "Doenças associadas": [
        "Resfriado comum.",
        "COVID-19.",
        "Síndrome Respiratória Aguda Grave (SRAG).",
        "Síndrome do Desconforto Respiratório Agudo (SDRA).",
        "Pneumonia viral.",
        "Miocardite.",
        "Pericardite.",
        "Encefalite.",
        "COVID longa."
      ],

      "Manifestações clínicas": [
        "Os coronavírus sazonais geralmente provocam coriza, congestão nasal, tosse e febre baixa.",
        "A COVID-19 pode causar febre, tosse seca, fadiga, cefaleia, mialgia e dor de garganta.",
        "Anosmia e ageusia constituem manifestações relativamente características da infecção por SARS-CoV-2.",
        "Dispneia e hipoxemia indicam acometimento pulmonar importante.",
        "Pneumonia viral pode evoluir para síndrome respiratória aguda grave (SRAG).",
        "Diarreia, náuseas e dor abdominal podem ocorrer devido ao acometimento gastrointestinal.",
        "Idosos e imunossuprimidos apresentam maior risco de insuficiência respiratória e complicações sistêmicas.",
        "Alguns pacientes desenvolvem manifestações cardiovasculares, neurológicas, renais e tromboembólicas."
      ],

      "Achados para suspeita diagnóstica": [
        "Síndrome gripal durante circulação comunitária do vírus.",
        "Anosmia.",
        "Ageusia.",
        "Contato próximo com caso confirmado.",
        "Hipoxemia.",
        "Dispneia progressiva.",
        "Pneumonia bilateral.",
        "Linfopenia.",
        "RT-PCR positivo.",
        "Teste rápido de antígeno positivo."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos de detecção viral.",
        "A RT-PCR em secreção respiratória constitui o padrão-ouro para confirmação da infecção aguda.",
        "Testes rápidos de antígeno permitem diagnóstico rápido, principalmente nos primeiros dias de sintomas.",
        "Painéis moleculares respiratórios identificam simultaneamente coronavírus e outros vírus respiratórios.",
        "A sorologia possui maior utilidade para avaliação de infecção prévia e estudos epidemiológicos.",
        "Radiografia e tomografia computadorizada de tórax auxiliam na avaliação da extensão do acometimento pulmonar.",
        "A oximetria de pulso é fundamental para estratificação da gravidade.",
        "Gasometria arterial pode ser necessária em pacientes com insuficiência respiratória."
      ],

      "Achados histológicos": [
        "Dano alveolar difuso.",
        "Membranas hialinas.",
        "Pneumonia intersticial viral.",
        "Edema alveolar.",
        "Infiltrado inflamatório predominantemente mononuclear.",
        "Microtrombose vascular.",
        "Endotelite."
      ],

      "Lâminas clássicas": [
        "Dano alveolar difuso.",
        "Membranas hialinas.",
        "Pneumonia intersticial viral.",
        "Microtrombos pulmonares.",
        "Endotelite."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positiva para coronavírus: confirma a presença do RNA viral.",
        "Linfopenia: resulta da intensa resposta inflamatória e da redistribuição dos linfócitos.",
        "PCR elevada: indica inflamação sistêmica.",
        "Ferritina elevada: reflete intensa ativação inflamatória.",
        "D-dímero elevado: evidencia ativação da coagulação e maior risco tromboembólico.",
        "LDH elevada: representa dano tecidual, especialmente pulmonar.",
        "Transaminases discretamente elevadas: refletem inflamação sistêmica ou acometimento hepático.",
        "Hipoxemia: indica comprometimento importante da troca gasosa."
      ],

      "Complicações": [
        "Pneumonia viral.",
        "Síndrome Respiratória Aguda Grave (SRAG).",
        "Síndrome do Desconforto Respiratório Agudo (SDRA).",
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_RNA_viral_02.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral no interior das células infectadas.",
        "A ativação desses receptores induz intensa produção de interferons tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, recrutando células inflamatórias para o local da infecção.",
        "Células NK eliminam precocemente células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ eliminam células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+, principalmente do perfil Th1, produzem IFN-γ e coordenam a resposta imune adaptativa.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA neutralizantes dirigidos principalmente contra a proteína Spike, impedindo a entrada viral nas células.",
        "Nas formas graves pode ocorrer produção excessiva de citocinas pró-inflamatórias, promovendo intensa lesão pulmonar, endoteliopatia e ativação da coagulação.",
        "Após a resolução permanecem células B e T de memória, proporcionando proteção contra doença grave, embora novas variantes possam escapar parcialmente da imunidade prévia."
      ],

      "Evasão imune": [
        "Proteínas não estruturais do coronavírus inibem a produção e a sinalização dos interferons tipo I, retardando a resposta antiviral inicial.",
        "A replicação ocorre em vesículas de dupla membrana no citoplasma, dificultando o reconhecimento do RNA viral pelos sensores intracelulares.",
        "A proteína N interfere em vias da imunidade inata, reduzindo a ativação de mecanismos antivirais.",
        "A proteína Spike sofre mutações frequentes, principalmente no SARS-CoV-2, favorecendo escape parcial dos anticorpos neutralizantes.",
        "A intensa glicosilação da proteína Spike mascara epítopos importantes, reduzindo o reconhecimento pelo sistema imune.",
        "A infecção pode induzir exaustão funcional dos linfócitos T nas formas graves.",
        "A elevada carga viral inicial favorece ampla disseminação antes da instalação da resposta adaptativa.",
        "Grande parte da lesão pulmonar e sistêmica resulta da resposta inflamatória exacerbada do hospedeiro."
      ],

      "Vigilância": [
        "Os coronavírus, especialmente o SARS-CoV-2, integram sistemas nacionais e internacionais de vigilância epidemiológica.",
        "A vigilância monitora circulação viral, incidência de casos graves e surgimento de novas variantes.",
        "A vigilância genômica permite identificar rapidamente variantes com maior transmissibilidade, escape imunológico ou resistência terapêutica.",
        "A notificação de casos de interesse em saúde pública subsidia medidas de controle epidemiológico.",
        "O monitoramento contínuo orienta estratégias de vacinação e atualização dos imunizantes."
      ],

      "Prevenção e controle": [
        "A vacinação permanece a principal medida para prevenção das formas graves de COVID-19.",
        "As vacinas estimulam principalmente resposta imune contra a proteína Spike do SARS-CoV-2.",
        "Higienização frequente das mãos reduz a transmissão indireta.",
        "Etiqueta respiratória diminui a disseminação por gotículas.",
        "Ambientes bem ventilados reduzem significativamente a transmissão por aerossóis.",
        "Máscaras apresentam maior benefício em ambientes fechados, durante surtos e para indivíduos vulneráveis.",
        "Pacientes sintomáticos devem evitar contato próximo com outras pessoas durante o período de transmissibilidade.",
        "A vigilância genômica auxilia na identificação precoce de novas variantes e no direcionamento das medidas de saúde pública."
      ],

      "Tratamento": [
        "Casos leves recebem tratamento sintomático com hidratação, repouso e antitérmicos.",
        "Pacientes pertencentes aos grupos de risco podem receber antivirais específicos quando iniciados precocemente, conforme protocolos vigentes.",
        "Nirmatrelvir associado ao ritonavir constitui uma das principais opções para pacientes ambulatoriais de alto risco.",
        "Remdesivir pode ser utilizado em situações específicas, principalmente em pacientes hospitalizados ou de alto risco.",
        "Pacientes com hipoxemia recebem oxigenoterapia conforme necessidade clínica.",
        "Dexametasona reduz a mortalidade em pacientes que necessitam de oxigênio suplementar ou ventilação mecânica.",
        "Anticoagulação é indicada conforme protocolos para prevenção ou tratamento de eventos tromboembólicos.",
        "Casos críticos podem necessitar de ventilação mecânica, suporte intensivo e tratamento das complicações sistêmicas."
      ],

      "Resistência medicamentosa": [
        "Mutações na proteína Spike podem reduzir parcialmente a eficácia de anticorpos neutralizantes e de alguns anticorpos monoclonais.",
        "Mutações na RNA polimerase viral ou na protease principal podem reduzir a sensibilidade a antivirais específicos, embora ainda sejam relativamente incomuns.",
        "A vigilância genômica é fundamental para monitorar variantes com potencial escape imunológico ou resistência terapêutica.",
        "A atualização periódica das vacinas acompanha a evolução das variantes circulantes.",
        "O uso racional dos antivirais reduz a pressão seletiva para o surgimento de cepas resistentes."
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
      "Identificação": [
        "O rinovírus é a principal causa do resfriado comum em todas as faixas etárias.",
        "Geralmente produz infecção autolimitada das vias aéreas superiores, porém pode desencadear exacerbações de asma, DPOC e bronquiolite em crianças pequenas.",
        "Embora normalmente cause doença leve, pode provocar complicações em lactentes, idosos, imunossuprimidos e pacientes com doenças respiratórias crônicas."
      ],

      "Agente etiológico": [
        "Rinovírus Humano (Human Rhinovirus - HRV).",
        "Família Picornaviridae.",
        "Gênero Enterovirus.",
        "Existem mais de 160 sorotipos distribuídos principalmente nas espécies HRV-A, HRV-B e HRV-C."
      ],

      "Características microbiológicas": [
        "Vírus RNA fita simples de sentido positivo (ssRNA+).",
        "Não envelopado.",
        "Capsídeo icosaédrico.",
        "Genoma não segmentado.",
        "Replicação exclusivamente citoplasmática.",
        "Alta resistência ambiental devido à ausência de envelope lipídico.",
        "Melhor replicação entre 33 °C e 35 °C, temperatura característica das vias aéreas superiores."
      ],

      "Estruturas importantes": [
        "Capsídeo formado pelas proteínas estruturais VP1, VP2, VP3 e VP4.",
        "VP1 representa o principal determinante antigênico e participa da ligação aos receptores celulares.",
        "RNA fita simples de sentido positivo que funciona diretamente como mRNA após a infecção.",
        "Região IRES (Internal Ribosome Entry Site), responsável pelo início da tradução independente do cap celular.",
        "Proteases virais responsáveis pelo processamento da poliproteína viral e pela inibição da síntese proteica da célula hospedeira."
      ],

      "Principais fatores de virulência": [
        "Ligação aos receptores ICAM-1 ou LDLR presentes nas células epiteliais respiratórias.",
        "Alta diversidade antigênica dificulta o desenvolvimento de imunidade duradoura.",
        "Replicação rápida no epitélio nasal favorece elevada eliminação viral.",
        "Produção intensa de mediadores inflamatórios responsáveis pela maior parte dos sintomas clínicos.",
        "A lesão epitelial é discreta, sendo a resposta inflamatória do hospedeiro a principal responsável pelas manifestações clínicas.",
        "A elevada estabilidade ambiental facilita a transmissão indireta."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente por contato direto com secreções respiratórias contaminadas.",
        "Fômites e superfícies contaminadas constituem importantes fontes de transmissão indireta.",
        "Também pode ocorrer transmissão por gotículas respiratórias.",
        "Após atingir a mucosa nasal, o vírus replica-se rapidamente no epitélio respiratório superior, desencadeando resposta inflamatória local."
      ],

      "Epidemiologia e fatores de risco": [
        "Principal causa mundial de resfriado comum.",
        "Distribuição universal.",
        "Maior incidência em crianças.",
        "Reinfecções frequentes durante toda a vida.",
        "Circula durante todo o ano, predominando no outono e na primavera.",
        "Creches e escolas favorecem a transmissão.",
        "Asma.",
        "DPOC.",
        "Imunossupressão.",
        "Tabagismo."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido por contato com secreções respiratórias contaminadas ou pela inalação de gotículas.",
        "Liga-se principalmente aos receptores ICAM-1 ou LDLR presentes nas células epiteliais respiratórias.",
        "A partícula viral é internalizada por endocitose.",
        "O RNA viral é liberado no citoplasma e atua diretamente como mRNA.",
        "Ocorre tradução da poliproteína viral, seguida por processamento pelas proteases virais.",
        "O RNA genômico é replicado e novas partículas virais são montadas no citoplasma.",
        "Os novos vírions são liberados por lise celular e infectam células vizinhas.",
        "A infecção permanece predominantemente restrita às vias aéreas superiores, embora possa acometer as vias inferiores em indivíduos suscetíveis."
      ],

      "Patogênese": [
        "A infecção inicia-se na mucosa nasal e na nasofaringe.",
        "O vírus replica-se rapidamente nas células epiteliais respiratórias.",
        "A lesão direta do epitélio é limitada.",
        "A produção de IL-1, IL-6, IL-8, bradicinina e prostaglandinas desencadeia intensa resposta inflamatória local.",
        "Ocorrem vasodilatação, edema da mucosa e aumento da permeabilidade vascular.",
        "A hipersecreção de muco produz rinorreia e congestão nasal.",
        "A estimulação das terminações nervosas promove espirros e irritação nasal.",
        "Grande parte dos sintomas resulta da resposta inflamatória do hospedeiro e não da destruição direta causada pelo vírus."
      ],

      "Órgãos e células afetados": [
        "O acometimento ocorre principalmente na cavidade nasal, nasofaringe e vias aéreas superiores.",
        "Em indivíduos suscetíveis pode atingir brônquios e bronquíolos.",
        "As principais células infectadas são células epiteliais ciliadas das vias respiratórias.",
        "Participam da resposta imune células epiteliais respiratórias, macrófagos, células dendríticas, neutrófilos, células NK, linfócitos T CD4+, linfócitos T CD8+ e linfócitos B."
      ],

      "Doenças associadas": [
        "Resfriado comum.",
        "Sinusite aguda.",
        "Otite média aguda.",
        "Bronquiolite.",
        "Exacerbação de asma.",
        "Exacerbação de DPOC.",
        "Pneumonia em pacientes imunossuprimidos."
      ],

      "Manifestações clínicas": [
        "O quadro inicia-se após período de incubação de um a três dias.",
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
        "Circulação comunitária do vírus.",
        "Exacerbação de asma após sintomas de resfriado.",
        "RT-PCR positivo.",
        "Contato próximo com indivíduos sintomáticos."
      ],

      "Diagnóstico": [
        "O diagnóstico é predominantemente clínico.",
        "A RT-PCR apresenta elevada sensibilidade quando a confirmação laboratorial é necessária.",
        "Painéis moleculares respiratórios identificam simultaneamente diversos vírus respiratórios.",
        "Exames laboratoriais geralmente não são indicados em pacientes imunocompetentes com quadro típico.",
        "Radiografia de tórax está indicada apenas quando houver suspeita de pneumonia ou outras complicações.",
        "A diferenciação de outros vírus respiratórios baseia-se principalmente na apresentação clínica e nos testes moleculares."
      ],

      "Achados histológicos": [
        "Edema da mucosa nasal.",
        "Vasodilatação.",
        "Infiltrado inflamatório predominantemente mononuclear.",
        "Descamação discreta do epitélio respiratório.",
        "Hipersecreção de muco.",
        "Ausência de destruição extensa do epitélio respiratório."
      ],

      "Lâminas clássicas": [
        "Edema da mucosa nasal.",
        "Congestão vascular.",
        "Infiltrado inflamatório leve.",
        "Hipersecreção mucosa."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positiva para rinovírus: confirma a infecção viral.",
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
        "Pneumonia em pacientes imunossuprimidos.",
        "Infecção bacteriana secundária.",
        "Raramente insuficiência respiratória em pacientes vulneráveis."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_RNA_viral_02.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral no interior das células infectadas.",
        "A ativação desses receptores induz produção de interferons tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas.",
        "Macrófagos e células epiteliais produzem IL-1, IL-6, IL-8, TNF-α e quimiocinas, promovendo intensa resposta inflamatória local.",
        "A IL-8 promove intenso recrutamento de neutrófilos para a mucosa nasal, sendo um dos principais mediadores dos sintomas.",
        "Células NK eliminam precocemente células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ eliminam células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA neutralizantes contra o capsídeo viral.",
        "A proteção imunológica é limitada devido ao grande número de sorotipos, permitindo reinfecções frequentes durante toda a vida.",
        "Grande parte dos sintomas resulta da resposta inflamatória local e não da destruição direta das células pelo vírus."
      ],

      "Evasão imune": [
        "A enorme diversidade antigênica, com mais de 160 sorotipos, impede o desenvolvimento de imunidade protetora duradoura.",
        "Mutações frequentes nas proteínas do capsídeo favorecem escape parcial dos anticorpos neutralizantes.",
        "A replicação extremamente rápida permite elevada produção viral antes da ativação completa da resposta adaptativa.",
        "A infecção permanece predominantemente restrita ao epitélio respiratório, reduzindo a exposição aos mecanismos imunológicos sistêmicos.",
        "Algumas proteínas virais interferem parcialmente na produção e na sinalização dos interferons tipo I.",
        "A baixa destruição celular direta reduz a intensidade inicial da resposta imune.",
        "A imunidade adquirida permanece praticamente restrita ao sorotipo responsável pela infecção.",
        "As reinfecções são frequentes durante toda a vida devido à enorme variabilidade antigênica."
      ],

      "Vigilância": [
        "O rinovírus é monitorado principalmente por sistemas de vigilância das infecções respiratórias agudas.",
        "A vigilância epidemiológica acompanha sua circulação sazonal e sua participação em surtos comunitários.",
        "Painéis moleculares respiratórios permitem identificar o rinovírus e outros vírus respiratórios circulantes.",
        "A identificação molecular auxilia na investigação de surtos em creches, escolas e hospitais.",
        "O monitoramento epidemiológico contribui para reduzir o uso desnecessário de antibióticos."
      ],

      "Prevenção e controle": [
        "Higienização frequente das mãos constitui a principal medida preventiva.",
        "Evitar tocar olhos, nariz e boca reduz a autoinoculação viral.",
        "Etiqueta respiratória diminui a transmissão por gotículas.",
        "Limpeza de superfícies frequentemente manipuladas reduz a transmissão indireta.",
        "Ambientes ventilados diminuem a disseminação viral.",
        "Não existe vacina disponível devido ao elevado número de sorotipos.",
        "Pacientes sintomáticos devem evitar contato próximo com indivíduos vulneráveis."
      ],

      "Tratamento": [
        "O tratamento é predominantemente sintomático.",
        "Repouso, hidratação adequada e lavagem nasal com solução salina auxiliam no alívio dos sintomas.",
        "Analgésicos e antitérmicos podem ser utilizados conforme necessidade clínica.",
        "Descongestionantes nasais podem proporcionar alívio temporário, devendo ser utilizados por curto período.",
        "Antibióticos não possuem indicação, exceto quando houver infecção bacteriana secundária comprovada.",
        "Pacientes com exacerbação de asma ou DPOC devem receber tratamento específico para a doença de base.",
        "Não existem antivirais específicos aprovados para uso rotineiro contra o rinovírus."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana, pois trata-se de um vírus.",
        "Como não há antivirais específicos aprovados para tratamento rotineiro, a resistência antiviral possui pouca relevância clínica.",
        "Diversos antivirais experimentais já foram estudados, porém nenhum demonstrou benefício suficiente para uso clínico amplo.",
        "A principal estratégia terapêutica permanece baseada em prevenção e tratamento de suporte.",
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
      "Identificação": [
        "Os adenovírus humanos são importantes agentes de infecções respiratórias, conjuntivites, gastroenterites e infecções urinárias.",
        "Em crianças produzem principalmente faringite, febre faringoconjuntival e pneumonia, enquanto em imunossuprimidos podem causar doença disseminada grave.",
        "Também apresentam capacidade de persistir em tecido linfoide, favorecendo infecções prolongadas e recorrentes."
      ],

      "Agente etiológico": [
        "Adenovírus Humano (Human Adenovirus - HAdV).",
        "Família Adenoviridae.",
        "Gênero Mastadenovirus.",
        "Existem sete espécies principais (A a G), compostas por numerosos sorotipos com tropismo por diferentes tecidos."
      ],

      "Características microbiológicas": [
        "Vírus DNA dupla fita linear (dsDNA).",
        "Não envelopado.",
        "Capsídeo icosaédrico.",
        "Fibras (fibers) projetam-se dos vértices do capsídeo.",
        "Alta resistência ambiental devido à ausência de envelope lipídico.",
        "Resistente à dessecação, detergentes e diversos desinfetantes.",
        "Replicação ocorre predominantemente no núcleo da célula hospedeira."
      ],

      "Estruturas importantes": [
        "Proteína Fiber responsável pela ligação aos receptores celulares CAR e CD46.",
        "Proteína Penton responsável pela internalização do vírus após a adesão.",
        "Hexon, principal proteína estrutural do capsídeo e importante alvo da resposta humoral.",
        "Proteínas precoces E1A e E1B responsáveis pela modulação do ciclo celular e pela replicação viral.",
        "Proteínas E3 envolvidas na evasão da resposta imune.",
        "DNA dupla fita linear utilizado como molde para transcrição e replicação no núcleo."
      ],

      "Principais fatores de virulência": [
        "A proteína Fiber promove adesão eficiente aos receptores celulares.",
        "A proteína Penton facilita a internalização viral por endocitose.",
        "As proteínas E1A e E1B modulam o ciclo celular do hospedeiro, favorecendo a replicação viral.",
        "As proteínas E3 reduzem o reconhecimento das células infectadas pelo sistema imune.",
        "A elevada estabilidade ambiental favorece transmissão por fômites e superfícies contaminadas.",
        "A persistência em tecido linfoide permite infecções prolongadas e recorrentes."
      ],

      "Formas de infecção": [
        "A transmissão ocorre por gotículas respiratórias eliminadas durante tosse ou espirros.",
        "Também ocorre por contato direto com secreções respiratórias ou oculares.",
        "Fômites e superfícies contaminadas representam importante fonte de transmissão indireta.",
        "A transmissão fecal-oral pode ocorrer, principalmente pelos sorotipos entéricos.",
        "Piscinas inadequadamente tratadas favorecem surtos de conjuntivite e febre faringoconjuntival.",
        "Após infectar o epitélio respiratório ou conjuntival, o vírus replica-se no núcleo celular e pode permanecer em latência no tecido linfoide."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência em crianças.",
        "Surtos frequentes em creches, escolas, quartéis e hospitais.",
        "Alta transmissão em piscinas inadequadamente tratadas.",
        "Imunossupressão.",
        "Transplantados.",
        "Doença pulmonar crônica.",
        "Contato próximo em ambientes fechados.",
        "Circulação durante todo o ano."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido por via respiratória, conjuntival, fecal-oral ou por contato com superfícies contaminadas.",
        "A proteína Fiber liga-se aos receptores celulares, principalmente CAR e CD46.",
        "O vírus entra na célula por endocitose mediada pela proteína Penton.",
        "O capsídeo migra até o núcleo, onde ocorre liberação do DNA viral.",
        "O DNA viral utiliza a maquinaria celular para transcrição e replicação.",
        "As proteínas estruturais são sintetizadas e novos vírions são montados no núcleo.",
        "A lise celular libera novas partículas virais, que infectam células vizinhas.",
        "Em alguns indivíduos o vírus permanece em latência no tecido linfoide, podendo ser reativado posteriormente."
      ],

      "Patogênese": [
        "A infecção inicia-se nas mucosas respiratórias, conjuntivais ou digestivas.",
        "Após adesão aos receptores celulares ocorre internalização e migração do vírus para o núcleo.",
        "A replicação viral provoca lise das células infectadas.",
        "A destruição do epitélio desencadeia resposta inflamatória local.",
        "Dependendo do sorotipo, podem ocorrer faringite, conjuntivite, pneumonia, gastroenterite ou cistite hemorrágica.",
        "Nos pacientes imunossuprimidos a replicação viral pode disseminar-se para múltiplos órgãos.",
        "A persistência viral em tecido linfoide favorece eliminação prolongada e reativações.",
        "Grande parte da lesão tecidual resulta da lise celular induzida pelo vírus e da resposta inflamatória do hospedeiro."
      ],

      "Órgãos e células afetados": [
        "O adenovírus infecta principalmente nasofaringe, orofaringe, traqueia, brônquios e pulmões.",
        "Também acomete conjuntiva, trato gastrointestinal, trato urinário e tecido linfoide, especialmente amígdalas e adenoides.",
        "As principais células infectadas são células epiteliais respiratórias, conjuntivais, intestinais, uroteliais e células do tecido linfoide.",
        "Participam da resposta imune macrófagos, células dendríticas, neutrófilos, células NK, linfócitos T CD4+, linfócitos T CD8+ e linfócitos B."
      ],

      "Doenças associadas": [
        "Faringite febril.",
        "Febre faringoconjuntival.",
        "Conjuntivite folicular.",
        "Ceratoconjuntivite epidêmica.",
        "Pneumonia viral.",
        "Bronquiolite.",
        "Gastroenterite.",
        "Cistite hemorrágica.",
        "Doença disseminada em imunossuprimidos."
      ],

      "Manifestações clínicas": [
        "Faringite febril frequentemente acompanhada de odinofagia importante.",
        "Febre faringoconjuntival caracterizada por febre, faringite e conjuntivite folicular.",
        "Conjuntivite folicular unilateral ou bilateral, podendo evoluir para ceratoconjuntivite epidêmica.",
        "Coriza, tosse e congestão nasal são comuns nas infecções respiratórias.",
        "Pneumonia pode ocorrer principalmente em crianças pequenas e imunossuprimidos.",
        "Gastroenterite com diarreia e vômitos ocorre principalmente pelos sorotipos entéricos.",
        "Cistite hemorrágica acomete especialmente crianças e pacientes imunossuprimidos.",
        "Transplantados podem desenvolver doença disseminada grave envolvendo múltiplos órgãos."
      ],

      "Achados para suspeita diagnóstica": [
        "Febre faringoconjuntival.",
        "Conjuntivite folicular.",
        "Ceratoconjuntivite epidêmica.",
        "Faringite com febre prolongada.",
        "Surto em creches, escolas, quartéis ou hospitais.",
        "Contato com piscina contaminada.",
        "Pneumonia em paciente imunossuprimido.",
        "RT-PCR positivo.",
        "Linfadenopatia cervical.",
        "Cistite hemorrágica."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos de detecção viral.",
        "A RT-PCR constitui o método de maior sensibilidade para identificação do adenovírus em secreções respiratórias.",
        "Painéis moleculares respiratórios identificam simultaneamente adenovírus e outros vírus respiratórios.",
        "Imunofluorescência e testes rápidos de antígeno podem ser utilizados em situações específicas.",
        "A cultura viral permanece útil para vigilância epidemiológica e pesquisa.",
        "Na conjuntivite adenoviral, o diagnóstico costuma ser predominantemente clínico.",
        "Pacientes imunossuprimidos podem necessitar quantificação da carga viral por PCR.",
        "Radiografia ou tomografia computadorizada de tórax auxiliam na investigação da pneumonia."
      ],

      "Achados histológicos": [
        "Necrose do epitélio respiratório.",
        "Inclusões intranucleares basofílicas.",
        "Células aumentadas com aspecto em 'smudge cells'.",
        "Infiltrado inflamatório predominantemente mononuclear.",
        "Pneumonia necrosante nas formas graves."
      ],

      "Lâminas clássicas": [
        "Inclusões intranucleares basofílicas.",
        "Smudge cells.",
        "Necrose epitelial.",
        "Conjuntivite folicular.",
        "Pneumonia viral."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positiva para adenovírus: confirma a infecção viral.",
        "Hemograma geralmente normal ou com discreta leucocitose: compatível com infecção viral.",
        "PCR elevada: representa resposta inflamatória, podendo simular infecção bacteriana.",
        "Transaminases discretamente elevadas: podem ocorrer na infecção sistêmica.",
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Herpes.png"
        }
      ],

      "Imunologia detalhada": [
        "O DNA viral é reconhecido por TLR9 nos endossomos e por sensores citoplasmáticos como cGAS-STING, desencadeando intensa produção de interferons tipo I (IFN-α e IFN-β).",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, recrutando células inflamatórias para o local da infecção.",
        "Células NK eliminam precocemente células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ exercem papel fundamental na eliminação das células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+, principalmente do perfil Th1, produzem IFN-γ e coordenam a resposta imune adaptativa.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA neutralizantes dirigidos principalmente contra proteínas do capsídeo viral.",
        "Após a resolução permanecem células B e T de memória, proporcionando imunidade duradoura contra o sorotipo infectante, porém limitada frente aos numerosos outros sorotipos."
      ],

      "Evasão imune": [
        "As proteínas E3 reduzem a expressão de moléculas do MHC classe I na superfície celular, dificultando o reconhecimento pelos linfócitos T CD8+.",
        "Proteínas virais inibem a apoptose das células infectadas, prolongando o tempo disponível para replicação viral.",
        "O adenovírus interfere na produção e na sinalização dos interferons tipo I, reduzindo a resposta antiviral inicial.",
        "A persistência em tecido linfoide permite infecção latente e eliminação viral prolongada.",
        "A elevada estabilidade ambiental aumenta a transmissão antes do desenvolvimento da resposta imune da população.",
        "Existem numerosos sorotipos com baixa imunidade cruzada, favorecendo reinfecções ao longo da vida.",
        "A replicação nuclear ocorre antes do estabelecimento da resposta adaptativa específica.",
        "A modulação da resposta inflamatória permite maior sobrevivência viral durante a fase aguda."
      ],

      "Vigilância": [
        "O adenovírus integra os principais agentes monitorados das infecções respiratórias, oftalmológicas e gastrointestinais.",
        "A vigilância epidemiológica acompanha surtos em creches, escolas, quartéis, hospitais e piscinas.",
        "Pacientes imunossuprimidos e transplantados recebem monitoramento especial devido ao risco de doença disseminada.",
        "A RT-PCR e a identificação molecular dos sorotipos auxiliam na investigação epidemiológica.",
        "O monitoramento contínuo permite detectar rapidamente surtos e implementar medidas de controle."
      ],

      "Prevenção e controle": [
        "Higienização frequente das mãos reduz a transmissão por contato e fômites.",
        "Desinfecção adequada de superfícies é fundamental devido à elevada resistência ambiental do adenovírus.",
        "Piscinas devem receber cloração adequada para prevenir surtos de conjuntivite e febre faringoconjuntival.",
        "Pacientes com conjuntivite adenoviral devem evitar compartilhamento de toalhas, cosméticos e objetos pessoais.",
        "Precauções de contato e gotículas são recomendadas em ambiente hospitalar.",
        "Não existe vacina disponível para uso rotineiro na população geral.",
        "Vacinas orais contra adenovírus tipos 4 e 7 são utilizadas em militares de alguns países para prevenção de surtos."
      ],

      "Tratamento": [
        "O tratamento é predominantemente de suporte.",
        "Hidratação, antitérmicos e analgésicos são suficientes para a maioria das infecções respiratórias.",
        "Conjuntivites recebem tratamento sintomático com higiene ocular e lágrimas artificiais.",
        "Antibióticos não possuem indicação, exceto quando houver infecção bacteriana secundária comprovada.",
        "Pacientes imunossuprimidos com doença disseminada podem receber cidofovir em situações selecionadas.",
        "Brincidofovir pode ser utilizado em situações específicas, apresentando menor nefrotoxicidade que o cidofovir.",
        "Casos graves podem necessitar de suporte intensivo e ventilação mecânica."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana, pois trata-se de um vírus.",
        "Como não há antivirais específicos amplamente utilizados, a resistência antiviral apresenta baixa relevância clínica.",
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
      "Identificação": [
        "O Bocavírus Humano (HBoV) é um importante agente de infecções respiratórias, principalmente em lactentes e crianças pequenas.",
        "Está frequentemente associado à bronquiolite, pneumonia e episódios de sibilância, podendo também causar manifestações gastrointestinais.",
        "O HBoV-1 é o principal subtipo relacionado às infecções respiratórias, enquanto HBoV-2, HBoV-3 e HBoV-4 são encontrados predominantemente em amostras fecais."
      ],

      "Agente etiológico": [
        "Human Bocavirus (HBoV).",
        "Família Parvoviridae.",
        "Subfamília Parvovirinae.",
        "Gênero Bocaparvovirus.",
        "O HBoV-1 está principalmente relacionado às infecções respiratórias, enquanto HBoV-2, HBoV-3 e HBoV-4 estão mais associados ao trato gastrointestinal."
      ],

      "Características microbiológicas": [
        "Vírus DNA fita simples linear (ssDNA).",
        "Não envelopado.",
        "Capsídeo icosaédrico.",
        "Elevada resistência ambiental devido à ausência de envelope lipídico.",
        "Replicação ocorre no núcleo da célula hospedeira.",
        "Necessita de células em divisão para replicação eficiente."
      ],

      "Estruturas importantes": [
        "Capsídeo formado pelas proteínas VP1 e VP2.",
        "Proteína VP1 contendo domínio fosfolipase A2, importante para penetração viral.",
        "Proteínas não estruturais NS1 envolvidas na replicação do DNA viral.",
        "Proteína NP1 exclusiva dos bocavírus, essencial para replicação viral e processamento do RNA mensageiro.",
        "DNA fita simples linear utilizado como molde para síntese do DNA complementar antes da replicação."
      ],

      "Principais fatores de virulência": [
        "Elevada afinidade pelo epitélio respiratório.",
        "Replicação em células epiteliais respiratórias.",
        "Persistência prolongada do DNA viral nas vias aéreas.",
        "Capacidade de causar coinfecções com diversos vírus respiratórios.",
        "Resposta inflamatória intensa favorece bronquiolite e episódios de sibilância.",
        "Elevada resistência ambiental facilita a transmissão."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente por gotículas respiratórias eliminadas durante tosse ou espirros.",
        "Também ocorre por contato direto com secreções respiratórias e por fômites contaminados.",
        "A presença frequente do vírus nas fezes sugere possível transmissão fecal-oral.",
        "Após infectar a mucosa respiratória, o vírus replica-se nas células epiteliais das vias aéreas superiores e pode disseminar-se para bronquíolos e pulmões."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência entre seis meses e dois anos de idade.",
        "Quase todas as crianças apresentam contato com o vírus nos primeiros anos de vida.",
        "Creches favorecem a transmissão.",
        "Coinfecção com outros vírus respiratórios é frequente.",
        "Prematuridade.",
        "Doença pulmonar crônica.",
        "Asma.",
        "Imunossupressão.",
        "Maior circulação durante inverno e primavera."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido por inalação de gotículas respiratórias, contato direto ou fômites contaminados.",
        "Inicialmente infecta o epitélio respiratório superior.",
        "A partícula viral é internalizada por endocitose e transportada até o núcleo celular.",
        "O DNA viral fita simples é convertido em DNA dupla fita pela maquinaria da célula hospedeira.",
        "Ocorrem transcrição dos genes virais, síntese das proteínas estruturais e replicação do genoma.",
        "Novos vírions são montados no núcleo.",
        "As partículas virais são liberadas principalmente após lise celular, infectando células vizinhas.",
        "O DNA viral pode permanecer detectável nas vias respiratórias durante semanas após a resolução clínica da infecção."
      ],

      "Patogênese": [
        "A infecção inicia-se no epitélio respiratório superior.",
        "O vírus replica-se no núcleo das células epiteliais respiratórias.",
        "A resposta inflamatória local provoca edema da mucosa respiratória.",
        "Ocorre aumento da produção de muco.",
        "A obstrução parcial dos bronquíolos favorece bronquiolite e episódios de sibilância.",
        "Nos casos moderados e graves desenvolvem-se hipoxemia e pneumonia viral.",
        "A persistência prolongada do DNA viral dificulta distinguir infecção ativa de eliminação viral persistente.",
        "Grande parte da lesão pulmonar resulta da resposta inflamatória do hospedeiro."
      ],

      "Órgãos e células afetados": [
        "O HBoV infecta principalmente células epiteliais ciliadas da nasofaringe, traqueia, brônquios e bronquíolos.",
        "Em alguns pacientes também acomete o trato gastrointestinal.",
        "As principais células infectadas são células epiteliais respiratórias.",
        "Participam da resposta imune macrófagos alveolares, células dendríticas, neutrófilos, células NK, linfócitos T CD4+, linfócitos T CD8+ e linfócitos B."
      ],

      "Doenças associadas": [
        "Bronquiolite.",
        "Pneumonia viral.",
        "Infecção das vias aéreas superiores.",
        "Sibilância recorrente.",
        "Exacerbação de asma.",
        "Otite média aguda.",
        "Sinusite.",
        "Gastroenterite."
      ],

      "Manifestações clínicas": [
        "A infecção inicia-se com coriza, congestão nasal, febre e tosse.",
        "Bronquiolite constitui uma das manifestações mais frequentes em lactentes.",
        "Sibilância recorrente é comum, especialmente em crianças predispostas à asma.",
        "Taquipneia, dispneia e tiragens intercostais indicam acometimento das vias aéreas inferiores.",
        "Pneumonia viral pode ocorrer em crianças pequenas e pacientes imunossuprimidos.",
        "Otite média aguda e sinusite podem surgir como complicações.",
        "Alguns pacientes apresentam diarreia, vômitos e dor abdominal.",
        "Coinfecções com VSR, rinovírus, adenovírus e influenza são frequentes, dificultando estabelecer o papel etiológico exclusivo do HBoV."
      ],

      "Achados para suspeita diagnóstica": [
        "Bronquiolite em lactente.",
        "Sibilância recorrente.",
        "Pneumonia viral.",
        "Coinfecção com outros vírus respiratórios.",
        "RT-PCR positivo para HBoV.",
        "Criança menor de dois anos.",
        "Hipoxemia.",
        "Taquipneia.",
        "Quadro respiratório prolongado.",
        "Circulação sazonal."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos moleculares.",
        "A RT-PCR em secreção respiratória constitui o principal método diagnóstico.",
        "Painéis moleculares respiratórios identificam simultaneamente o HBoV e outros vírus respiratórios.",
        "A interpretação da RT-PCR deve considerar que o DNA viral pode permanecer detectável por semanas após a resolução da infecção.",
        "Carga viral elevada aumenta a probabilidade de infecção ativa.",
        "Radiografia de tórax auxilia na investigação de pneumonia e complicações."
      ],

      "Achados histológicos": [
        "Necrose discreta do epitélio respiratório.",
        "Edema bronquiolar.",
        "Infiltrado inflamatório predominantemente mononuclear.",
        "Descamação das células epiteliais ciliadas.",
        "Bronquiolite viral."
      ],

      "Lâminas clássicas": [
        "Bronquiolite viral.",
        "Edema bronquiolar.",
        "Necrose do epitélio respiratório.",
        "Infiltrado inflamatório mononuclear."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positiva para HBoV: confirma a presença do DNA viral.",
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
        "Otite média aguda.",
        "Infecção bacteriana secundária.",
        "Necessidade de ventilação mecânica.",
        "Hospitalização prolongada.",
        "Óbito em pacientes imunossuprimidos."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Herpes.png"
        }
      ],

      "Imunologia detalhada": [
        "O DNA viral é reconhecido por TLR9 nos endossomos e por sensores citoplasmáticos de DNA, principalmente a via cGAS-STING, induzindo produção de interferons tipo I (IFN-α e IFN-β).",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, recrutando neutrófilos e outras células inflamatórias para o trato respiratório.",
        "Neutrófilos participam intensamente da inflamação bronquiolar e da obstrução das pequenas vias aéreas.",
        "Células NK eliminam precocemente células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ eliminam células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+, principalmente do perfil Th1, produzem IFN-γ e coordenam a resposta antiviral.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA neutralizantes dirigidos contra proteínas do capsídeo viral.",
        "A resposta imune controla a infecção aguda, porém o DNA viral pode permanecer detectável por semanas e a imunidade adquirida parece incompleta, permitindo reinfecções."
      ],

      "Evasão imune": [
        "A persistência prolongada do DNA viral nas vias respiratórias permite sua detecção mesmo após a resolução clínica da infecção.",
        "A replicação intracelular protege temporariamente o vírus da ação dos anticorpos neutralizantes.",
        "O HBoV interfere parcialmente na produção e na sinalização dos interferons tipo I, favorecendo maior replicação viral.",
        "A elevada frequência de coinfecções dificulta a eliminação viral e pode prolongar sua permanência no trato respiratório.",
        "A resposta imune desenvolvida após a infecção não é completamente protetora, permitindo reinfecções ao longo da vida.",
        "A variabilidade genética entre os diferentes genótipos reduz parcialmente a proteção cruzada.",
        "Grande parte da bronquiolite e da obstrução das pequenas vias aéreas resulta da resposta inflamatória do hospedeiro.",
        "A permanência prolongada do DNA viral dificulta distinguir infecção ativa de eliminação viral persistente."
      ],

      "Vigilância": [
        "O bocavírus integra os painéis de vigilância das infecções respiratórias agudas.",
        "A vigilância epidemiológica monitora principalmente sua circulação em crianças pequenas e a ocorrência de coinfecções virais.",
        "A RT-PCR permite identificar o vírus e acompanhar sua circulação sazonal.",
        "A interpretação dos testes deve considerar a persistência prolongada do DNA viral após a infecção.",
        "O monitoramento epidemiológico auxilia na compreensão do papel do HBoV como agente respiratório."
      ],

      "Prevenção e controle": [
        "Higienização frequente das mãos reduz a transmissão por contato.",
        "Etiqueta respiratória diminui a disseminação por gotículas.",
        "Limpeza de brinquedos, superfícies e objetos compartilhados reduz a transmissão em creches e enfermarias pediátricas.",
        "Crianças sintomáticas devem evitar frequentar ambientes coletivos até melhora clínica.",
        "Não existe vacina disponível contra o bocavírus humano.",
        "Também não há imunoprofilaxia passiva específica.",
        "As medidas gerais de prevenção das infecções respiratórias permanecem as principais estratégias de controle."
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
        "Não existe resistência antimicrobiana, pois trata-se de um vírus.",
        "Como não há antivirais específicos aprovados, a resistência antiviral possui pouca relevância clínica.",
        "O tratamento permanece baseado principalmente em medidas de suporte clínico.",
        "O uso racional de antibióticos evita seleção de bactérias resistentes durante infecções virais."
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
      "Identificação": [
        "Os Poliomavírus Humanos WU (WUPyV) e KI (KIPyV) foram identificados em 2007 durante estudos moleculares de secreções respiratórias.",
        "São frequentemente detectados em crianças pequenas com infecções respiratórias, porém seu papel como agentes etiológicos primários permanece controverso devido à elevada frequência de coinfecções com outros vírus respiratórios.",
        "A maioria das infecções parece ser assintomática ou autolimitada, embora pacientes imunossuprimidos possam desenvolver doença respiratória mais grave."
      ],

      "Agente etiológico": [
        "WU Polyomavirus (WUPyV).",
        "KI Polyomavirus (KIPyV).",
        "Família Polyomaviridae.",
        "Gênero Betapolyomavirus."
      ],

      "Características microbiológicas": [
        "Vírus DNA dupla fita circular (dsDNA).",
        "Não envelopados.",
        "Capsídeo icosaédrico.",
        "Genoma relativamente pequeno, com aproximadamente 5 kb.",
        "Replicação ocorre no núcleo celular.",
        "Expressam as proteínas Large T-antigen (LT) e Small T-antigen (ST).",
        "Elevada resistência ambiental devido à ausência de envelope lipídico."
      ],

      "Estruturas importantes": [
        "Capsídeo formado principalmente pelas proteínas VP1, VP2 e VP3.",
        "Proteína VP1 responsável pela ligação aos receptores celulares.",
        "Proteína Large T-antigen (LT), essencial para replicação do DNA viral e modulação do ciclo celular.",
        "Proteína Small T-antigen (ST), responsável por alterar vias de sinalização celulares e favorecer a replicação viral.",
        "DNA dupla fita circular utilizado como molde para transcrição e replicação no núcleo da célula hospedeira."
      ],

      "Principais fatores de virulência": [
        "A proteína Large T regula a replicação do DNA viral.",
        "A proteína Small T modula vias celulares favorecendo a replicação viral.",
        "Persistência viral pode ocorrer após a infecção inicial.",
        "Elevada resistência ambiental facilita a transmissão indireta.",
        "Capacidade de coinfecção com diversos vírus respiratórios dificulta a eliminação viral.",
        "Provável persistência em tecidos respiratórios após resolução clínica."
      ],

      "Formas de infecção": [
        "A transmissão provavelmente ocorre por gotículas respiratórias.",
        "Também pode ocorrer por contato direto com secreções respiratórias contaminadas.",
        "Fômites podem contribuir para a transmissão devido à elevada resistência ambiental.",
        "Após atingir o epitélio respiratório, o vírus replica-se nas células epiteliais das vias aéreas."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência em crianças menores de cinco anos.",
        "Infecção geralmente adquirida durante a primeira infância.",
        "Coinfecções respiratórias são muito frequentes.",
        "Imunossupressão pode favorecer doença mais grave.",
        "Circulação durante todo o ano."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido principalmente por inalação de gotículas respiratórias ou contato com secreções contaminadas.",
        "Inicialmente infecta o epitélio respiratório.",
        "A partícula viral é internalizada e transportada até o núcleo celular.",
        "O DNA viral utiliza a maquinaria da célula hospedeira para transcrição e replicação.",
        "As proteínas estruturais e regulatórias são sintetizadas durante a replicação nuclear.",
        "Novos vírions são montados no núcleo.",
        "As partículas virais são liberadas e infectam células vizinhas.",
        "Em alguns indivíduos pode ocorrer persistência viral após a resolução clínica."
      ],

      "Patogênese": [
        "A infecção inicia-se nas células epiteliais do trato respiratório.",
        "O vírus replica-se no núcleo das células infectadas.",
        "A resposta inflamatória local promove edema da mucosa respiratória.",
        "Ocorre aumento da produção de secreções respiratórias.",
        "Pacientes suscetíveis podem desenvolver bronquiolite ou pneumonia viral.",
        "A persistência do DNA viral pode ocorrer após a resolução clínica.",
        "Coinfecções com outros vírus respiratórios são extremamente frequentes.",
        "Grande parte da sintomatologia parece decorrer da resposta inflamatória do hospedeiro."
      ],

      "Órgãos e células afetados": [
        "Os poliomavírus WU e KI infectam principalmente células epiteliais das vias aéreas superiores e inferiores.",
        "O principal tropismo é pelo epitélio respiratório ciliado.",
        "Participam da resposta imune macrófagos alveolares, células dendríticas, células NK, linfócitos T CD4+, linfócitos T CD8+ e linfócitos B.",
        "O acometimento de outros órgãos permanece pouco definido."
      ],

      "Doenças associadas": [
        "Infecção das vias aéreas superiores.",
        "Bronquiolite.",
        "Pneumonia viral.",
        "Sibilância recorrente.",
        "Exacerbação de asma.",
        "Exacerbação de DPOC.",
        "Doença respiratória em pacientes imunossuprimidos."
      ],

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
        "Painel molecular respiratório positivo."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos moleculares.",
        "A RT-PCR em secreções respiratórias constitui o principal método diagnóstico.",
        "Painéis moleculares respiratórios permitem identificar simultaneamente diversos vírus respiratórios.",
        "A interpretação do resultado deve considerar a elevada frequência de coinfecções.",
        "A simples detecção do DNA viral não confirma necessariamente relação causal com o quadro clínico.",
        "O diagnóstico definitivo depende da correlação entre quadro clínico, epidemiologia e resultados laboratoriais."
      ],

      "Achados histológicos": [
        "Achados histológicos permanecem pouco caracterizados na literatura.",
        "Inflamação inespecífica do epitélio respiratório.",
        "Edema da mucosa respiratória.",
        "Bronquiolite viral quando presente."
      ],

      "Lâminas clássicas": [
        "Não existem alterações histológicas clássicas específicas para WUPyV ou KIPyV."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positiva para WUPyV ou KIPyV: detecta o DNA viral em secreções respiratórias.",
        "Hemograma geralmente normal ou discretamente alterado: compatível com infecção viral.",
        "PCR discretamente elevada: pode refletir inflamação respiratória.",
        "Hipoxemia: ocorre apenas nas formas pulmonares graves.",
        "Coinfecção com outros vírus respiratórios é frequente nos painéis moleculares."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Herpes.png"
        }
      ],

      "Imunologia detalhada": [
        "O DNA viral é reconhecido por TLR9 nos endossomos e por sensores citoplasmáticos como cGAS-STING, desencadeando produção de interferons tipo I (IFN-α e IFN-β).",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, iniciando a resposta inflamatória antiviral.",
        "Células NK participam do controle precoce da infecção antes da ativação da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ eliminam células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+, principalmente do perfil Th1, produzem IFN-γ e coordenam a resposta imune adaptativa.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA contra proteínas do capsídeo viral.",
        "A imunidade após a infecção parece relativamente duradoura, porém ainda é pouco estudada e grande parte do conhecimento deriva de estudos experimentais."
      ],

      "Evasão imune": [
        "As proteínas Large T e Small T modulam o ciclo celular e favorecem a replicação viral.",
        "A replicação nuclear protege parcialmente o DNA viral da detecção imediata pelos sensores citoplasmáticos.",
        "A persistência viral pode ocorrer por longos períodos após a infecção inicial.",
        "A produção e a sinalização dos interferons tipo I podem ser parcialmente reduzidas durante a infecção.",
        "A elevada frequência de coinfecções dificulta definir o papel patogênico exclusivo do vírus.",
        "A maioria das infecções ocorre precocemente na infância, sugerindo persistência ou reinfecções ao longo da vida.",
        "Grande parte dos sintomas parece resultar da resposta inflamatória do hospedeiro e não apenas do efeito citopático viral.",
        "Os mecanismos completos de evasão imune ainda não estão totalmente esclarecidos."
      ],

      "Vigilância": [
        "Os poliomavírus WU e KI são monitorados principalmente por estudos moleculares e painéis respiratórios.",
        "A vigilância epidemiológica acompanha sua circulação em crianças pequenas e pacientes imunossuprimidos.",
        "A interpretação dos exames deve considerar a elevada frequência de detecção assintomática e de coinfecções.",
        "A identificação molecular auxilia na investigação de surtos e na caracterização epidemiológica desses vírus.",
        "O verdadeiro papel etiológico desses vírus continua sendo objeto de investigação."
      ],

      "Prevenção e controle": [
        "Higienização frequente das mãos reduz a transmissão por contato.",
        "Etiqueta respiratória diminui a disseminação por gotículas.",
        "Limpeza de superfícies compartilhadas reduz a transmissão indireta.",
        "Pacientes sintomáticos devem evitar contato próximo com indivíduos vulneráveis.",
        "Não existe vacina disponível contra os poliomavírus WU e KI.",
        "Também não há imunoprofilaxia passiva específica.",
        "As medidas gerais de prevenção das infecções respiratórias permanecem a principal estratégia de controle."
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
        "Não existe resistência antimicrobiana, pois trata-se de um vírus.",
        "Como não existem antivirais específicos aprovados, a resistência antiviral não possui relevância clínica atualmente.",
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
      "Identificação": [
        "A leishmaniose tegumentar é uma zoonose causada por protozoários do gênero Leishmania que acomete principalmente pele e mucosas.",
        "Apresenta evolução crônica e diferentes formas clínicas, determinadas pela espécie envolvida e pela resposta imune do hospedeiro.",
        "Nas Américas, a doença manifesta-se principalmente como forma cutânea localizada, mucocutânea, disseminada ou difusa."
      ],

      "Agente etiológico": [
        "Protozoários intracelulares obrigatórios do gênero Leishmania.",
        "Família Trypanosomatidae.",
        "Nas Américas destacam-se Leishmania braziliensis, Leishmania amazonensis, Leishmania guyanensis e outras espécies responsáveis pelas diferentes apresentações clínicas."
      ],

      "Características microbiológicas": [
        "Protozoário unicelular.",
        "Família Trypanosomatidae.",
        "Parasito intracelular obrigatório nos mamíferos.",
        "Possui duas formas evolutivas principais.",
        "Promastigota: forma flagelada presente no flebotomíneo.",
        "Amastigota: forma intracelular presente nos mamíferos.",
        "Multiplica-se por divisão binária.",
        "Habita preferencialmente macrófagos."
      ],

      "Estruturas importantes": [
        "Lipofosfoglicano (LPG), importante para adesão, sobrevivência inicial e resistência ao complemento.",
        "Metaloprotease GP63, responsável por facilitar invasão celular e evasão imune.",
        "Flagelo presente apenas na forma promastigota, essencial para motilidade no vetor.",
        "Cinetoplasto contendo DNA mitocondrial característico dos tripanossomatídeos.",
        "Amastigota, forma intracelular adaptada à sobrevivência no fagolisossomo dos macrófagos."
      ],

      "Principais fatores de virulência": [
        "Lipofosfoglicano (LPG) protege contra lise pelo sistema complemento.",
        "GP63 facilita invasão celular e sobrevivência intracelular.",
        "Resistência ao ambiente ácido do fagolisossomo.",
        "Capacidade de sobreviver e multiplicar-se dentro de macrófagos.",
        "Indução de mecanismos imunorreguladores que favorecem persistência da infecção.",
        "Diferenças entre espécies determinam tropismo tecidual e manifestações clínicas distintas."
      ],

      "Formas de infecção": [
        "A transmissão ocorre exclusivamente pela picada da fêmea do flebotomíneo infectado.",
        "Durante a hematofagia são inoculados promastigotas metacíclicos na pele.",
        "Os promastigotas são fagocitados por macrófagos, transformam-se em amastigotas e iniciam multiplicação intracelular.",
        "Não ocorre transmissão direta entre pessoas."
      ],

      "Epidemiologia e fatores de risco": [
        "Zoonose amplamente distribuída na América Latina.",
        "O Brasil está entre os países com maior número de casos.",
        "Reservatórios silvestres incluem roedores, marsupiais e diversos mamíferos.",
        "Desmatamento favorece a aproximação entre homem, vetor e reservatórios.",
        "Expansão para áreas periurbanas.",
        "Exposição ocupacional em áreas florestais.",
        "Habitações próximas à mata.",
        "Baixas condições sanitárias.",
        "Imunossupressão aumenta o risco de formas graves."
      ],

      "Ciclo de vida": [
        "A fêmea do flebotomíneo inocula promastigotas metacíclicos durante a hematofagia.",
        "Os promastigotas são fagocitados por macrófagos e outras células fagocíticas.",
        "No interior do fagolisossomo transformam-se em amastigotas.",
        "As amastigotas multiplicam-se por divisão binária dentro dos macrófagos.",
        "A ruptura da célula libera amastigotas que infectam novos macrófagos.",
        "Durante novo repasto sanguíneo, o flebotomíneo ingere macrófagos infectados contendo amastigotas.",
        "No intestino do vetor, as amastigotas transformam-se em promastigotas, multiplicam-se e diferenciam-se em promastigotas metacíclicos infectantes.",
        "Os promastigotas migram para a probóscide do flebotomíneo, sendo transmitidos ao próximo hospedeiro."
      ],

      "Patogênese": [
        "A infecção inicia-se com a inoculação de promastigotas metacíclicos na pele.",
        "Os parasitos são rapidamente fagocitados por macrófagos.",
        "No interior dos fagolisossomos diferenciam-se em amastigotas e iniciam multiplicação intracelular.",
        "A lise dos macrófagos promove infecção de novas células fagocíticas.",
        "A resposta inflamatória celular determina o desenvolvimento das lesões cutâneas.",
        "A disseminação linfática ou hematogênica pode levar ao acometimento de mucosas.",
        "A intensidade da resposta imune determina simultaneamente o controle da infecção, a carga parasitária e a gravidade das lesões.",
        "Grande parte da destruição tecidual resulta da resposta imunológica do hospedeiro."
      ],

      "Órgãos e células afetados": [
        "O parasito infecta principalmente macrófagos da derme e do tecido subcutâneo.",
        "Nas formas mucocutâneas acomete mucosas nasal, oral, faríngea e laríngea.",
        "As principais células infectadas são macrófagos.",
        "Participam da resposta imune macrófagos, células dendríticas, neutrófilos, células NK, linfócitos T CD4+, linfócitos T CD8+ e linfócitos B."
      ],

      "Doenças associadas": [
        "Leishmaniose cutânea localizada.",
        "Leishmaniose mucocutânea.",
        "Leishmaniose disseminada.",
        "Leishmaniose cutânea difusa."
      ],

      "Manifestações clínicas": [
        "A forma cutânea localizada apresenta úlcera única ou poucas lesões indolores, de crescimento lento, com bordas elevadas e fundo granuloso ('úlcera em borda de vulcão').",
        "Linfangite e linfadenopatia regional podem preceder o aparecimento das lesões.",
        "A forma disseminada caracteriza-se por dezenas ou centenas de lesões distribuídas pelo corpo, geralmente associadas à disseminação hematogênica.",
        "A forma difusa apresenta múltiplos nódulos e placas infiltradas, elevada carga parasitária e pouca ou nenhuma ulceração.",
        "A forma mucocutânea pode surgir meses ou anos após a lesão cutânea inicial, acometendo principalmente septo nasal, palato, faringe e laringe.",
        "Obstrução nasal, epistaxe, rouquidão, disfagia e destruição progressiva da cartilagem nasal são manifestações típicas da forma mucosa.",
        "Infecção bacteriana secundária pode ocorrer nas lesões ulceradas.",
        "A evolução costuma ser crônica quando não tratada."
      ],

      "Achados para suspeita diagnóstica": [
        "Úlcera cutânea crônica indolor.",
        "Lesão com bordas elevadas em aspecto de 'vulcão'.",
        "Residência ou viagem para área endêmica.",
        "História de exposição ao mosquito-palha.",
        "Linfadenopatia regional.",
        "Lesões em mucosa nasal, oral ou faríngea.",
        "Epistaxe recorrente.",
        "Destruição do septo nasal.",
        "PCR positiva para Leishmania.",
        "Amastigotas identificadas na lesão."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e demonstração do parasito.",
        "A pesquisa direta em raspado ou impressão da lesão constitui método de elevada especificidade.",
        "A biópsia com exame histopatológico pode demonstrar amastigotas e reação granulomatosa.",
        "A cultura em meio NNN permite isolamento do parasito.",
        "A PCR apresenta elevada sensibilidade e possibilita identificação da espécie de Leishmania.",
        "A intradermorreação de Montenegro evidencia resposta imune celular, porém não diferencia infecção ativa de infecção passada.",
        "A sorologia possui utilidade limitada devido à menor resposta humoral na forma tegumentar.",
        "Os achados laboratoriais devem sempre ser correlacionados ao quadro clínico e epidemiológico."
      ],

      "Achados histológicos": [
        "Granuloma inflamatório crônico.",
        "Macrófagos contendo amastigotas intracelulares.",
        "Infiltrado inflamatório linfoplasmocitário.",
        "Células gigantes multinucleadas.",
        "Necrose variável conforme a intensidade da resposta imune.",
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
        "Sorologia geralmente pouco sensível: decorre da resposta humoral discreta na forma cutânea."
      ],

      "Complicações": [
        "Destruição de mucosas.",
        "Perfuração do septo nasal.",
        "Deformidades faciais permanentes.",
        "Comprometimento da fala e da deglutição.",
        "Infecção bacteriana secundária.",
        "Fibrose cicatricial.",
        "Recidivas.",
        "Importante impacto psicológico devido às sequelas estéticas."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Protozoario_Intracelular.png"
        }
      ],

      "Imunologia detalhada": [
        "Após a inoculação pelo flebotomíneo, promastigotas são reconhecidos por receptores da imunidade inata e rapidamente fagocitados por neutrófilos, macrófagos e células dendríticas.",
        "Macrófagos e células dendríticas produzem IL-12, TNF-α, IL-1β e outras citocinas inflamatórias, iniciando a resposta imune celular.",
        "Células NK produzem IFN-γ precocemente, promovendo ativação inicial dos macrófagos.",
        "Células dendríticas apresentam antígenos da Leishmania aos linfócitos T CD4+ nos linfonodos regionais.",
        "A resposta Th1, caracterizada pela produção de IFN-γ e TNF-α, promove intensa ativação dos macrófagos.",
        "Macrófagos ativados aumentam a produção de óxido nítrico (NO) e espécies reativas de oxigênio, principais mecanismos responsáveis pela destruição das amastigotas.",
        "A resposta Th2, com produção de IL-4, IL-10 e TGF-β, reduz a ativação macrofágica e favorece a sobrevivência do parasito.",
        "Na forma cutânea localizada predomina resposta Th1 eficiente, com baixa carga parasitária.",
        "Na forma difusa ocorre anergia celular, resposta Th1 deficiente e intensa multiplicação parasitária.",
        "Na forma mucocutânea há poucos parasitos, porém intensa resposta inflamatória mediada por linfócitos T e macrófagos, responsável pela maior parte da destruição tecidual.",
        "A formação de granulomas contribui para limitar a disseminação do parasito e controlar a infecção."
      ],

      "Evasão imune": [
        "O lipofosfoglicano (LPG) reduz a ativação do sistema complemento e dificulta a destruição do parasito logo após a inoculação.",
        "A metaloprotease GP63 inativa proteínas do complemento e interfere na ativação dos macrófagos.",
        "A Leishmania sobrevive e multiplica-se no interior dos fagolisossomos dos macrófagos, resistindo ao ambiente ácido.",
        "A produção de IL-10 e TGF-β reduz a atividade microbicida dos macrófagos e favorece persistência da infecção.",
        "A inibição da produção de óxido nítrico diminui a capacidade leishmanicida dos macrófagos.",
        "A permanência intracelular protege o parasito da ação direta dos anticorpos.",
        "Na forma difusa ocorre importante deficiência da resposta celular específica (anergia), permitindo intensa multiplicação parasitária.",
        "Na forma mucocutânea poucos parasitos persistem, porém a resposta inflamatória exacerbada do hospedeiro é responsável pela maior parte da destruição tecidual."
      ],

      "Vigilância": [
        "A leishmaniose tegumentar é doença de notificação compulsória em diversos países endêmicos.",
        "A vigilância epidemiológica monitora casos humanos, reservatórios animais e distribuição dos flebotomíneos.",
        "A identificação da espécie de Leishmania auxilia na definição epidemiológica e terapêutica.",
        "O monitoramento contínuo permite identificar áreas de transmissão ativa e orientar medidas de controle.",
        "A investigação dos casos subsidia ações de vigilância ambiental e controle vetorial."
      ],

      "Prevenção e controle": [
        "O controle do vetor por meio de inseticidas e manejo ambiental reduz a transmissão.",
        "O uso de repelentes, roupas de mangas longas e mosquiteiros impregnados diminui o contato com flebotomíneos.",
        "A limpeza de quintais, remoção de matéria orgânica e manejo adequado de resíduos reduzem criadouros do vetor.",
        "Evitar exposição ao entardecer e durante a noite em áreas endêmicas reduz o risco de infecção.",
        "Reservatórios domésticos e silvestres devem ser monitorados conforme protocolos de vigilância.",
        "O diagnóstico e tratamento precoces reduzem complicações e sequelas.",
        "A notificação dos casos permite monitoramento epidemiológico e planejamento das ações de controle.",
        "Não existe vacina disponível para uso rotineiro em humanos."
      ],

      "Tratamento": [
        "Os antimoniais pentavalentes constituem o tratamento de primeira linha na maioria dos casos.",
        "O antimoniato de meglumina permanece como principal opção terapêutica em muitos protocolos nacionais.",
        "A anfotericina B lipossomal é indicada para pacientes com contraindicação aos antimoniais, doença grave ou falha terapêutica.",
        "A pentamidina pode ser utilizada em algumas espécies e situações específicas.",
        "A miltefosina constitui alternativa oral disponível em alguns países e para determinadas espécies.",
        "O tratamento deve considerar a espécie envolvida, localização das lesões, forma clínica e condições do paciente.",
        "As lesões devem ser acompanhadas até completa cicatrização e monitoradas quanto à recidiva."
      ],

      "Resistência medicamentosa": [
        "A resistência aos antimoniais pentavalentes ocorre por redução do acúmulo intracelular do fármaco e aumento dos mecanismos de efluxo.",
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
      "Identificação": [
        "A leishmaniose visceral (LV), também conhecida como calazar, é uma zoonose sistêmica potencialmente fatal causada por protozoários do gênero Leishmania.",
        "Caracteriza-se pela infecção disseminada do sistema fagocítico mononuclear, acometendo principalmente baço, fígado, medula óssea e linfonodos.",
        "Produz febre prolongada, hepatoesplenomegalia, pancitopenia e intensa ativação inflamatória, podendo evoluir para insuficiência orgânica e óbito quando não tratada."
      ],

      "Agente etiológico": [
        "Leishmania infantum (sinônimo Leishmania chagasi nas Américas).",
        "Protozoário intracelular obrigatório.",
        "Família Trypanosomatidae.",
        "Nas Américas, L. infantum é a principal espécie responsável pela leishmaniose visceral."
      ],

      "Características microbiológicas": [
        "Protozoário unicelular.",
        "Família Trypanosomatidae.",
        "Parasito intracelular obrigatório nos mamíferos.",
        "Possui duas formas evolutivas principais.",
        "Promastigota: forma flagelada presente no flebotomíneo.",
        "Amastigota: forma intracelular presente em macrófagos.",
        "Multiplica-se por divisão binária.",
        "Replicação ocorre no interior dos fagolisossomos dos macrófagos."
      ],

      "Estruturas importantes": [
        "Lipofosfoglicano (LPG), importante para adesão, sobrevivência inicial e resistência ao complemento.",
        "Metaloprotease GP63, responsável por facilitar invasão celular e evasão imune.",
        "Flagelo presente apenas na forma promastigota, essencial para motilidade no vetor.",
        "Cinetoplasto contendo DNA mitocondrial característico dos tripanossomatídeos.",
        "Amastigota, forma intracelular adaptada à sobrevivência e multiplicação no interior dos fagolisossomos dos macrófagos."
      ],

      "Principais fatores de virulência": [
        "Lipofosfoglicano (LPG) protege contra lise pelo sistema complemento.",
        "Metaloprotease GP63 facilita invasão celular e sobrevivência intracelular.",
        "Resistência ao ambiente ácido e às enzimas do fagolisossomo.",
        "Capacidade de sobreviver e multiplicar-se no interior dos macrófagos.",
        "Modulação da resposta imune por IL-10 e TGF-β.",
        "Disseminação pelo sistema fagocítico mononuclear para múltiplos órgãos."
      ],

      "Formas de infecção": [
        "A transmissão ocorre exclusivamente pela picada da fêmea do flebotomíneo infectado.",
        "Durante a hematofagia são inoculados promastigotas metacíclicos na pele.",
        "Os promastigotas são fagocitados por macrófagos, transformam-se em amastigotas e iniciam multiplicação intracelular.",
        "Posteriormente disseminam-se pela corrente sanguínea para baço, fígado, medula óssea, linfonodos e outros órgãos do sistema fagocítico mononuclear.",
        "Não ocorre transmissão direta entre pessoas."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial, predominando em regiões tropicais e subtropicais.",
        "O Brasil concentra grande parte dos casos da América Latina.",
        "O cão doméstico constitui o principal reservatório urbano.",
        "Raposas e outros mamíferos atuam como reservatórios silvestres.",
        "Desmatamento, urbanização e expansão periurbana favorecem a transmissão.",
        "Desnutrição aumenta o risco de evolução grave.",
        "Crianças pequenas apresentam maior vulnerabilidade.",
        "Imunossupressão e coinfecção por HIV aumentam incidência, gravidade e recidivas."
      ],

      "Ciclo de vida": [
        "A fêmea do flebotomíneo inocula promastigotas metacíclicos durante a hematofagia.",
        "Os promastigotas são fagocitados por macrófagos e outras células fagocíticas.",
        "No interior dos fagolisossomos transformam-se em amastigotas.",
        "As amastigotas multiplicam-se por divisão binária dentro dos macrófagos.",
        "A lise dos macrófagos libera amastigotas que infectam novas células do sistema fagocítico mononuclear.",
        "A disseminação hematogênica leva o parasito para baço, fígado, medula óssea e linfonodos.",
        "Durante novo repasto sanguíneo, o flebotomíneo ingere macrófagos infectados contendo amastigotas.",
        "No intestino do vetor, as amastigotas transformam-se em promastigotas, multiplicam-se e diferenciam-se em promastigotas metacíclicos infectantes."
      ],

      "Patogênese": [
        "A infecção inicia-se com a inoculação de promastigotas metacíclicos na pele.",
        "Os parasitos são rapidamente fagocitados por macrófagos.",
        "No interior dos fagolisossomos diferenciam-se em amastigotas e iniciam intensa multiplicação intracelular.",
        "Os macrófagos infectados disseminam o parasito para baço, fígado, medula óssea e linfonodos.",
        "A infiltração do sistema fagocítico mononuclear promove hepatoesplenomegalia progressiva.",
        "A infiltração medular e o hiperesplenismo levam ao desenvolvimento de pancitopenia.",
        "A intensa ativação policlonal de linfócitos B provoca hipergamaglobulinemia pouco eficaz contra o parasito.",
        "A resposta imune celular ineficiente permite persistência da infecção e progressão para doença sistêmica."
      ],

      "Órgãos e células afetados": [
        "O parasito infecta principalmente macrófagos do sistema fagocítico mononuclear.",
        "Os principais órgãos acometidos são medula óssea, baço, fígado e linfonodos.",
        "Em fases avançadas pode ocorrer acometimento secundário de diversos outros órgãos.",
        "Participam da resposta imune macrófagos, células dendríticas, neutrófilos, células NK, linfócitos T CD4+, linfócitos T CD8+ e linfócitos B."
      ],

      "Doenças associadas": [
        "Leishmaniose visceral (calazar).",
        "Síndrome hemofagocítica secundária.",
        "Coinfecção Leishmania-HIV.",
        "Infecções bacterianas oportunistas secundárias."
      ],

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
        "Residência ou permanência em área endêmica.",
        "Contato com cães infectados.",
        "Teste rápido rK39 positivo.",
        "Amastigotas identificadas na medula óssea."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e demonstração do parasito.",
        "A pesquisa de amastigotas em aspirado de medula óssea constitui um dos principais métodos confirmatórios.",
        "O aspirado esplênico apresenta maior sensibilidade, porém maior risco de complicações hemorrágicas.",
        "A PCR apresenta elevada sensibilidade e permite confirmação do diagnóstico e identificação da espécie.",
        "Testes rápidos imunocromatográficos baseados no antígeno rK39 são amplamente utilizados para triagem.",
        "Sorologias como ELISA e imunofluorescência indireta apresentam boa sensibilidade em pacientes imunocompetentes.",
        "Pacientes coinfectados por HIV podem apresentar sorologia falsamente negativa.",
        "O diagnóstico deve integrar dados clínicos, epidemiológicos e laboratoriais."
      ],

      "Achados histológicos": [
        "Macrófagos repletos de amastigotas intracelulares.",
        "Hiperplasia do sistema fagocítico mononuclear.",
        "Congestão esplênica.",
        "Granulomas hepáticos discretos.",
        "Hemofagocitose nas formas graves.",
        "Hipoplasia medular relativa."
      ],

      "Lâminas clássicas": [
        "Amastigotas intracelulares em macrófagos.",
        "Medula óssea parasitada.",
        "Baço com hiperplasia da polpa vermelha.",
        "Macrófagos contendo corpúsculos de Leishman-Donovan."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Protozoario_Intracelular.png"
        }
      ],

      "Imunologia detalhada": [
        "Após a inoculação pelo flebotomíneo, os promastigotas são reconhecidos por receptores da imunidade inata e rapidamente fagocitados por neutrófilos, macrófagos e células dendríticas.",
        "Macrófagos e células dendríticas produzem IL-12, TNF-α, IL-1β e outras citocinas inflamatórias, iniciando a resposta imune celular.",
        "Células NK produzem IFN-γ precocemente, promovendo ativação inicial dos macrófagos.",
        "Células dendríticas apresentam antígenos da Leishmania aos linfócitos T CD4+ nos linfonodos regionais.",
        "A resposta Th1, caracterizada pela produção de IFN-γ e TNF-α, promove intensa ativação dos macrófagos.",
        "Macrófagos ativados aumentam a produção de óxido nítrico (NO) e espécies reativas de oxigênio, principais mecanismos responsáveis pela destruição das amastigotas.",
        "A resposta Th2, com produção de IL-4, IL-10 e TGF-β, reduz a ativação macrofágica e favorece a sobrevivência do parasito.",
        "Na leishmaniose visceral ativa predomina uma resposta celular ineficaz, associada à produção elevada de IL-10, permitindo intensa multiplicação parasitária.",
        "Ocorre intensa ativação policlonal de linfócitos B, produzindo grande quantidade de IgG, porém com baixa eficácia na eliminação do parasito.",
        "A persistência da infecção promove inflamação crônica, infiltração do sistema fagocítico mononuclear e disfunção de baço, fígado e medula óssea."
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

      "Vigilância": [
        "A leishmaniose visceral é doença de notificação compulsória.",
        "A vigilância epidemiológica monitora casos humanos, reservatórios animais e distribuição dos flebotomíneos.",
        "O cão doméstico constitui o principal reservatório urbano e integra os programas de vigilância.",
        "A identificação da espécie de Leishmania auxilia na caracterização epidemiológica.",
        "O monitoramento contínuo permite identificar áreas de transmissão ativa e direcionar medidas de controle."
      ],

      "Prevenção e controle": [
        "O controle do vetor por inseticidas e manejo ambiental reduz a transmissão.",
        "O uso de repelentes, roupas compridas e mosquiteiros impregnados diminui o contato com flebotomíneos.",
        "A limpeza de quintais e remoção de matéria orgânica reduzem criadouros do vetor.",
        "O cão doméstico deve ser monitorado conforme as recomendações sanitárias vigentes.",
        "Diagnóstico e tratamento precoces reduzem mortalidade e interrompem a progressão da doença.",
        "Os casos devem ser notificados aos serviços de vigilância epidemiológica.",
        "Não existe vacina disponível para uso rotineiro em humanos.",
        "Programas integrados envolvendo vigilância humana, animal e ambiental são fundamentais para o controle da doença."
      ],

      "Tratamento": [
        "A anfotericina B lipossomal constitui o tratamento de escolha para pacientes graves, imunossuprimidos, idosos, gestantes e indivíduos com comorbidades importantes.",
        "O antimoniato de meglumina permanece como opção terapêutica em pacientes selecionados, desde que não existam contraindicações.",
        "A anfotericina B desoxicolato pode ser utilizada quando a formulação lipossomal não estiver disponível, embora apresente maior toxicidade.",
        "A miltefosina constitui alternativa oral disponível em alguns países e situações específicas.",
        "O tratamento inclui suporte clínico, correção de distúrbios hidroeletrolíticos, tratamento de infecções bacterianas secundárias e suporte nutricional.",
        "Pacientes coinfectados por HIV apresentam maior frequência de recaídas e podem necessitar de acompanhamento prolongado."
      ],

      "Resistência medicamentosa": [
        "A resistência aos antimoniais pentavalentes ocorre por redução do acúmulo intracelular do antimônio e aumento de mecanismos de efluxo.",
        "Alterações metabólicas do parasito diminuem a conversão do antimônio pentavalente em sua forma ativa.",
        "A resistência apresenta distribuição variável conforme a espécie de Leishmania e a região geográfica.",
        "Casos refratários podem necessitar de anfotericina B lipossomal ou miltefosina.",
        "O tratamento inadequado ou incompleto favorece a seleção de cepas resistentes."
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
      "Identificação": [
        "A doença de Chagas é uma zoonose causada pelo protozoário Trypanosoma cruzi.",
        "Apresenta fase aguda geralmente oligossintomática e fase crônica, que pode permanecer indeterminada ou evoluir para formas cardíaca, digestiva ou mista.",
        "A persistência do parasito associada à resposta inflamatória crônica é responsável pelas principais manifestações da fase tardia."
      ],

      "Agente etiológico": [
        "Trypanosoma cruzi.",
        "Protozoário flagelado da família Trypanosomatidae.",
        "Parasito intracelular obrigatório nos mamíferos.",
        "Capaz de infectar praticamente qualquer célula nucleada do hospedeiro."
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

      "Estruturas importantes": [
        "Trans-sialidases, importantes para invasão celular e evasão do sistema imune.",
        "Mucinas de superfície, responsáveis pela adesão celular e proteção contra o complemento.",
        "Cruzipaína, principal cisteíno-protease envolvida na invasão tecidual e modulação da resposta inflamatória.",
        "Flagelo presente nas formas tripomastigota e epimastigota, essencial para motilidade.",
        "Cinetoplasto contendo DNA mitocondrial característico dos tripanossomatídeos.",
        "Amastigota, forma intracelular adaptada à multiplicação no citoplasma das células do hospedeiro."
      ],

      "Principais fatores de virulência": [
        "Capacidade de invadir células fagocíticas e não fagocíticas.",
        "Escape rápido do vacúolo parasitóforo para o citoplasma.",
        "Sobrevivência e multiplicação intracelular prolongadas.",
        "Grande capacidade de disseminação hematogênica.",
        "Persistência crônica nos tecidos.",
        "Predileção por cardiomiócitos e neurônios dos plexos entéricos.",
        "Expressão de trans-sialidases, mucinas e cruzipaína, que favorecem invasão e evasão imune."
      ],

      "Formas de infecção": [
        "A principal transmissão ocorre pela contaminação da pele ou mucosas com fezes do barbeiro durante ou após a picada.",
        "Também pode ocorrer por via oral, especialmente pela ingestão de alimentos contaminados.",
        "Transfusão sanguínea e transplante de órgãos representam importantes vias de transmissão quando não há triagem adequada.",
        "A transmissão congênita pode ocorrer durante a gestação.",
        "Acidentes laboratoriais e, raramente, aleitamento materno também foram descritos."
      ],

      "Epidemiologia e fatores de risco": [
        "Endêmica da América Latina.",
        "O Brasil possui importante carga histórica da doença.",
        "Reservatórios incluem cães, gatos, gambás, tatus, roedores e diversos mamíferos silvestres.",
        "Vetores pertencem principalmente aos gêneros Triatoma, Rhodnius e Panstrongylus.",
        "Habitações precárias favorecem a domiciliação do vetor.",
        "Consumo de alimentos contaminados favorece surtos por transmissão oral.",
        "Imunossupressão aumenta o risco de reativação.",
        "Migração internacional levou a doença para diversos países não endêmicos."
      ],

      "Ciclo de vida": [
        "O barbeiro elimina tripomastigotas metacíclicos nas fezes durante a hematofagia.",
        "Os parasitos penetram pela pele lesionada ou por mucosas.",
        "Os tripomastigotas invadem células nucleadas e escapam rapidamente do vacúolo parasitóforo para o citoplasma.",
        "No interior da célula transformam-se em amastigotas.",
        "As amastigotas multiplicam-se por divisão binária no citoplasma.",
        "Após intensa multiplicação diferenciam-se novamente em tripomastigotas.",
        "A ruptura celular libera tripomastigotas na circulação, permitindo disseminação para múltiplos órgãos.",
        "Durante novo repasto sanguíneo, o barbeiro ingere tripomastigotas, que se transformam em epimastigotas no intestino do inseto, multiplicam-se e originam tripomastigotas metacíclicos infectantes."
      ],

      "Patogênese": [
        "A infecção inicia-se com a entrada de tripomastigotas metacíclicos pela pele ou mucosas.",
        "Os parasitos invadem células nucleadas e escapam rapidamente do vacúolo parasitóforo.",
        "No citoplasma diferenciam-se em amastigotas e iniciam intensa multiplicação intracelular.",
        "A lise celular libera novos tripomastigotas para a circulação.",
        "Durante a fase aguda ocorre ampla disseminação hematogênica para múltiplos tecidos.",
        "Na fase crônica pequenas quantidades de parasitos persistem principalmente em coração e plexos nervosos entéricos.",
        "A resposta inflamatória crônica promove destruição progressiva dos cardiomiócitos e neurônios do sistema nervoso entérico.",
        "A combinação entre persistência parasitária e resposta imune prolongada leva ao desenvolvimento das formas cardíaca e digestiva."
      ],

      "Órgãos e células afetados": [
        "Durante a fase aguda o Trypanosoma cruzi pode invadir praticamente qualquer célula nucleada.",
        "Na fase crônica apresenta tropismo principalmente por cardiomiócitos e neurônios dos plexos mioentérico (Auerbach) e submucoso (Meissner).",
        "Também infecta macrófagos, fibroblastos e outras células nucleadas.",
        "Participam da resposta imune macrófagos, células dendríticas, células de Kupffer, células NK, linfócitos T CD4+, linfócitos T CD8+ e linfócitos B."
      ],

      "Doenças associadas": [
        "Doença de Chagas aguda.",
        "Forma crônica indeterminada.",
        "Cardiomiopatia chagásica crônica.",
        "Megaesôfago.",
        "Megacólon.",
        "Forma digestiva.",
        "Forma cardíaca.",
        "Forma mista.",
        "Reativação em pacientes imunossuprimidos."
      ],

      "Manifestações clínicas": [
        "A fase aguda é assintomática na maioria dos casos.",
        "Quando sintomática, cursa com febre prolongada, mal-estar, cefaleia, mialgia e exantema.",
        "O sinal de Romaña caracteriza-se por edema bipalpebral unilateral quando a porta de entrada é conjuntival.",
        "O chagoma de inoculação consiste em lesão inflamatória no local de entrada do parasito.",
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
        "Tripomastigotas visualizados no sangue periférico."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos parasitológicos, moleculares e sorológicos.",
        "Na fase aguda utilizam-se métodos parasitológicos diretos devido à elevada parasitemia.",
        "Gota espessa e esfregaço sanguíneo permitem visualizar tripomastigotas circulantes.",
        "O micro-hematócrito aumenta a sensibilidade diagnóstica na fase aguda.",
        "A PCR apresenta elevada sensibilidade principalmente na fase aguda e nos casos de reativação.",
        "Na fase crônica utilizam-se pelo menos dois testes sorológicos de metodologias diferentes.",
        "ELISA, imunofluorescência indireta e hemaglutinação indireta constituem os exames sorológicos mais utilizados.",
        "Casos inconclusivos podem necessitar de testes confirmatórios adicionais."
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
        "Tripomastigotas circulantes: encontrados na fase aguda por gota espessa ou esfregaço sanguíneo.",
        "PCR positiva: detecta DNA do Trypanosoma cruzi principalmente na fase aguda e na reativação.",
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Protozoario_Intracelular.png"
        }
      ],

      "Imunologia detalhada": [
        "Após a inoculação dos tripomastigotas metacíclicos, macrófagos e células dendríticas reconhecem o parasito principalmente por TLR2, TLR4, TLR7 e TLR9.",
        "A ativação da imunidade inata induz produção de IL-12, TNF-α, IL-1β e outras citocinas inflamatórias.",
        "A IL-12 estimula células NK, que produzem IFN-γ e promovem ativação inicial dos macrófagos.",
        "Células dendríticas apresentam antígenos do T. cruzi aos linfócitos T CD4+ e T CD8+ nos linfonodos.",
        "Predomina resposta Th1, caracterizada pela produção de IFN-γ e TNF-α, que promove ativação clássica dos macrófagos.",
        "Macrófagos ativados aumentam a produção de óxido nítrico (NO) e espécies reativas de oxigênio, reduzindo a multiplicação intracelular das amastigotas.",
        "Linfócitos T CD8+ eliminam células infectadas por meio de perforina e granzimas, constituindo um dos principais mecanismos de controle do parasito.",
        "Linfócitos B produzem inicialmente IgM e posteriormente IgG, que atuam principalmente na opsonização e neutralização dos tripomastigotas circulantes.",
        "Na fase crônica, pequenas quantidades de parasitos persistem nos tecidos, mantendo resposta inflamatória contínua que leva à destruição progressiva do miocárdio e dos plexos nervosos entéricos.",
        "O equilíbrio entre controle parasitário e intensidade da resposta inflamatória determina a evolução para a forma indeterminada ou para as formas cardíaca e digestiva."
      ],

      "Evasão imune": [
        "O Trypanosoma cruzi escapa rapidamente do vacúolo parasitóforo para o citoplasma antes da fusão completa com os lisossomos.",
        "As trans-sialidases e mucinas de superfície dificultam a ativação do sistema complemento e favorecem a invasão celular.",
        "A cruzipaína modula a resposta inflamatória e facilita a sobrevivência intracelular.",
        "A permanência no interior das células protege o parasito da ação direta dos anticorpos.",
        "A elevada variabilidade antigênica das proteínas de superfície dificulta a eliminação completa pelo sistema imune.",
        "A persistência de pequenas quantidades de parasitos nos tecidos mantém inflamação crônica por décadas.",
        "A produção de IL-10 e outras citocinas reguladoras reduz parcialmente a atividade microbicida dos macrófagos.",
        "A combinação entre persistência parasitária e resposta inflamatória crônica contribui diretamente para a lesão cardíaca e digestiva."
      ],

      "Vigilância": [
        "A doença de Chagas é de notificação compulsória.",
        "Programas de vigilância entomológica monitoram a presença de triatomíneos domiciliares.",
        "A triagem sorológica obrigatória de doadores de sangue e órgãos reduz a transmissão transfusional e por transplantes.",
        "Gestantes infectadas devem ser acompanhadas para investigação da transmissão congênita.",
        "A vigilância epidemiológica monitora surtos relacionados à transmissão oral e acompanha casos agudos e crônicos."
      ],

      "Prevenção e controle": [
        "O controle do vetor por borrifação de inseticidas e melhoria das condições habitacionais permanece a principal medida preventiva.",
        "A triagem sorológica de doadores de sangue e órgãos reduz significativamente a transmissão.",
        "Cuidados na produção de alimentos, especialmente açaí e caldo de cana, reduzem a transmissão oral.",
        "O acompanhamento de gestantes infectadas permite diagnóstico precoce da transmissão congênita.",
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
        "Megaesôfago e megacólon podem necessitar de tratamento endoscópico ou cirúrgico conforme a gravidade."
      ],

      "Resistência medicamentosa": [
        "A resistência ao benznidazol e ao nifurtimox ocorre por diferenças genéticas entre cepas do Trypanosoma cruzi e alterações nas enzimas responsáveis pela ativação dos fármacos.",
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
      "Identificação": [
        "Os picornavírus entéricos pertencem principalmente ao gênero Enterovirus e são importantes agentes de infecções transmitidas pela via fecal-oral.",
        "Embora iniciem a infecção no trato gastrointestinal, podem disseminar-se para diversos órgãos, produzindo desde gastroenterite leve até meningite, encefalite, miocardite e poliomielite.",
        "A maioria das infecções é assintomática ou autolimitada, porém alguns sorotipos apresentam importante neurotropismo e cardiotropismo."
      ],

      "Agente etiológico": [
        "Vírus da família Picornaviridae.",
        "Gênero Enterovirus.",
        "Incluem poliovírus, coxsackievírus A e B, echovírus e enterovírus humanos (EV-A, EV-B, EV-C e EV-D)."
      ],

      "Características microbiológicas": [
        "Família Picornaviridae.",
        "Gênero Enterovirus.",
        "Vírus não envelopado.",
        "Capsídeo icosaédrico.",
        "RNA fita simples de sentido positivo (+ssRNA).",
        "Genoma não segmentado.",
        "RNA ligado à proteína VPg na extremidade 5'.",
        "Cauda poli-A na extremidade 3'.",
        "Replicação totalmente citoplasmática.",
        "Elevada resistência ao pH ácido, calor moderado e diversos desinfetantes devido à ausência de envelope lipídico."
      ],

      "Estruturas importantes": [
        "Capsídeo formado pelas proteínas VP1, VP2, VP3 e VP4.",
        "Proteína VP1 responsável pela ligação aos receptores celulares e principal alvo da resposta humoral.",
        "Proteína VPg ligada à extremidade 5' do RNA viral, essencial para replicação.",
        "Região IRES (Internal Ribosome Entry Site), responsável pelo início da tradução independente do cap celular.",
        "Proteases virais 2A e 3C, responsáveis pelo processamento da poliproteína viral e pela inibição da síntese proteica da célula hospedeira."
      ],

      "Principais fatores de virulência": [
        "Elevada resistência ambiental devido à ausência de envelope.",
        "Resistência ao ácido gástrico permite transmissão fecal-oral.",
        "Replicação rápida no citoplasma das células infectadas.",
        "Produção de grande quantidade de partículas virais.",
        "Capacidade de produzir viremia após replicação intestinal.",
        "Tropismo variável conforme o sorotipo, incluindo sistema nervoso central, coração, pele e mucosas."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela via fecal-oral por água, alimentos, mãos e fômites contaminados.",
        "Alguns enterovírus também podem ser transmitidos por secreções respiratórias.",
        "Após a ingestão, o vírus resiste ao ambiente ácido do estômago e infecta o epitélio intestinal.",
        "Posteriormente replica-se no intestino e pode disseminar-se para outros órgãos através da corrente sanguínea."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência em crianças.",
        "Surtos associados a saneamento inadequado.",
        "Transmissão favorecida por creches e escolas.",
        "Maior circulação durante períodos quentes em diversas regiões.",
        "Baixas condições de higiene aumentam a transmissão.",
        "Água e alimentos contaminados constituem importantes fontes de infecção.",
        "A vacinação reduziu drasticamente a circulação do poliovírus em diversos países."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido principalmente pela via fecal-oral.",
        "Após a ingestão, resiste ao ambiente ácido do estômago.",
        "Inicialmente infecta enterócitos e tecidos linfoides associados ao intestino.",
        "O RNA viral é liberado no citoplasma e atua diretamente como RNA mensageiro.",
        "Ocorre tradução de uma única poliproteína posteriormente clivada pelas proteases virais.",
        "O RNA genômico é replicado e novos vírions são montados no citoplasma.",
        "A lise celular libera partículas virais para o lúmen intestinal e para a circulação sanguínea.",
        "Dependendo do sorotipo, ocorre disseminação para órgãos-alvo como sistema nervoso central, coração, pele ou meninges."
      ],

      "Patogênese": [
        "A infecção inicia-se após ingestão do vírus pela via fecal-oral.",
        "O vírus sobrevive ao ambiente ácido gástrico e alcança o intestino delgado.",
        "Inicialmente replica-se nos enterócitos e tecidos linfoides intestinais.",
        "Ocorre disseminação para linfonodos mesentéricos.",
        "A viremia primária permite disseminação para diversos órgãos.",
        "O tropismo varia conforme o sorotipo viral.",
        "No poliovírus ocorre invasão do sistema nervoso central com destruição de neurônios motores.",
        "Coxsackievírus podem acometer principalmente coração, meninges, pele e mucosas.",
        "Grande parte da lesão tecidual resulta da lise celular induzida pelo vírus e da resposta inflamatória do hospedeiro."
      ],

      "Órgãos e células afetados": [
        "Os enterovírus infectam inicialmente enterócitos do intestino delgado e tecidos linfoides associados ao intestino.",
        "Conforme o sorotipo podem atingir neurônios motores, meninges, cardiomiócitos, células epiteliais da pele e mucosas.",
        "As principais células infectadas incluem enterócitos, neurônios, cardiomiócitos e células epiteliais.",
        "Participam da resposta imune macrófagos, células dendríticas, células NK, linfócitos T CD4+, linfócitos T CD8+ e linfócitos B."
      ],

      "Doenças associadas": [
        "Gastroenterite viral.",
        "Herpangina.",
        "Doença mão-pé-boca.",
        "Meningite viral asséptica.",
        "Encefalite.",
        "Miocardite.",
        "Pericardite.",
        "Paralisia flácida aguda.",
        "Poliomielite."
      ],

      "Manifestações clínicas": [
        "Grande parte das infecções é assintomática.",
        "Gastroenterite leve com diarreia aquosa pode ocorrer após infecção intestinal.",
        "Febre, mal-estar e sintomas inespecíficos são frequentes na fase inicial.",
        "Herpangina caracteriza-se por vesículas dolorosas na orofaringe.",
        "A doença mão-pé-boca produz lesões vesiculares em mãos, pés e cavidade oral.",
        "Meningite viral asséptica constitui uma das manifestações mais frequentes dos echovírus e coxsackievírus.",
        "Miocardite e pericardite ocorrem principalmente por coxsackievírus B.",
        "Encefalite, paralisia flácida aguda e poliomielite podem ocorrer em sorotipos neurotrópicos.",
        "Exantemas virais são relativamente frequentes.",
        "A maioria das infecções apresenta evolução autolimitada."
      ],

      "Achados para suspeita diagnóstica": [
        "Diarreia viral por transmissão fecal-oral.",
        "Herpangina.",
        "Doença mão-pé-boca.",
        "Meningite viral asséptica.",
        "Miocardite viral.",
        "Paralisia flácida aguda.",
        "História de contato em surtos.",
        "Criança frequentando creche ou escola.",
        "RT-PCR positivo para enterovírus.",
        "Líquor compatível com meningite viral."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos moleculares.",
        "A RT-PCR constitui o principal método diagnóstico por apresentar elevada sensibilidade.",
        "Amostras podem ser obtidas de fezes, secreções respiratórias, líquor ou sangue, conforme a manifestação clínica.",
        "O isolamento viral em cultura permanece restrito principalmente à vigilância epidemiológica.",
        "Na poliomielite, a investigação inclui análise de fezes e vigilância dos casos de paralisia flácida aguda.",
        "O diagnóstico definitivo depende da correlação entre a apresentação clínica e os resultados laboratoriais."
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
        "RT-PCR positiva: identifica RNA viral em fezes, líquor, sangue ou secreções respiratórias.",
        "Líquor com pleocitose linfocitária: compatível com meningite viral.",
        "Leucocitose discreta: pode ocorrer na fase aguda.",
        "Troponina elevada: sugere miocardite.",
        "CK-MB elevada: pode acompanhar acometimento cardíaco.",
        "As alterações laboratoriais variam conforme o órgão acometido."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Virus_Citoplasmatico.png"
        }
      ],

      "Imunologia detalhada": [
        "O RNA viral é reconhecido principalmente por TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral durante a replicação citoplasmática.",
        "A ativação desses receptores induz intensa produção de interferons tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, recrutando células inflamatórias para o local da infecção.",
        "Células NK eliminam precocemente células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos mesentéricos e regionais.",
        "Os linfócitos T CD8+ eliminam células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+ coordenam a resposta adaptativa e estimulam a diferenciação dos linfócitos B.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA neutralizantes contra proteínas do capsídeo viral.",
        "Os anticorpos neutralizantes impedem novas infecções celulares e controlam a viremia.",
        "A imunidade adquirida é duradoura para o sorotipo infectante, porém a existência de numerosos sorotipos permite reinfecções ao longo da vida."
      ],

      "Evasão imune": [
        "As proteases virais 2A e 3C inibem a síntese proteica da célula hospedeira, favorecendo a replicação viral.",
        "Proteínas não estruturais bloqueiam parcialmente a produção e a sinalização dos interferons tipo I.",
        "A replicação exclusivamente citoplasmática reduz a exposição do RNA viral aos mecanismos nucleares de defesa.",
        "A elevada taxa de mutação do RNA favorece variabilidade genética e surgimento de novos sorotipos.",
        "A grande diversidade antigênica permite reinfecções durante toda a vida.",
        "A replicação rápida produz elevada carga viral antes do estabelecimento da resposta adaptativa.",
        "A elevada resistência ambiental aumenta a sobrevivência do vírus fora do hospedeiro e favorece sua transmissão.",
        "A viremia facilita disseminação para órgãos-alvo antes da eliminação imunológica."
      ],

      "Vigilância": [
        "O saneamento básico e a vigilância da qualidade da água constituem importantes medidas de saúde pública.",
        "Casos de paralisia flácida aguda são obrigatoriamente investigados para exclusão de poliomielite.",
        "A vigilância ambiental pesquisa poliovírus em amostras de esgoto em diversas regiões.",
        "A vigilância epidemiológica monitora surtos de enterovírus em creches, escolas e comunidades.",
        "A caracterização molecular dos vírus auxilia na identificação de sorotipos circulantes e na detecção de cepas emergentes."
      ],

      "Prevenção e controle": [
        "Saneamento básico e tratamento adequado da água reduzem a transmissão fecal-oral.",
        "Lavagem frequente das mãos constitui uma das principais medidas preventivas.",
        "Higienização adequada dos alimentos reduz a transmissão.",
        "Desinfecção de superfícies e brinquedos diminui surtos em creches e escolas.",
        "Pacientes sintomáticos devem permanecer afastados de ambientes coletivos durante a fase aguda.",
        "A vacinação contra poliomielite constitui a principal medida preventiva específica contra o poliovírus.",
        "A vigilância epidemiológica monitora casos de paralisia flácida aguda e circulação ambiental de poliovírus.",
        "Não existem vacinas disponíveis para a maioria dos demais enterovírus."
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
        "Não existe resistência antimicrobiana, pois trata-se de vírus.",
        "Como não há antivirais específicos de uso rotineiro, a resistência antiviral apresenta pouca relevância clínica.",
        "A elevada taxa de mutação dos vírus de RNA favorece o surgimento de variantes genéticas.",
        "A prevenção permanece baseada principalmente na vacinação contra poliovírus, saneamento básico e medidas de higiene."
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
    "Identificação": [
      "O rotavírus é a principal causa de gastroenterite aguda grave em lactentes e crianças pequenas em todo o mundo.",
      "A infecção caracteriza-se por vômitos, diarreia aquosa intensa e desidratação, sendo uma das principais causas de hospitalização por diarreia infantil.",
      "A vacinação reduziu significativamente a incidência das formas graves e da mortalidade infantil associada à doença."
    ],

    "Agente etiológico": [
      "Rotavírus.",
      "Família Reoviridae.",
      "Gênero Rotavirus.",
      "Principal agente: Rotavirus A (RVA)."
    ],

    "Características microbiológicas": [
      "Família Reoviridae.",
      "Gênero Rotavirus.",
      "Vírus não envelopado.",
      "RNA dupla fita (dsRNA).",
      "Genoma segmentado em 11 segmentos.",
      "Capsídeo triplo.",
      "Replicação citoplasmática.",
      "Elevada resistência ambiental devido à ausência de envelope.",
      "Permanece viável por longos períodos em superfícies e fômites."
    ],

    "Estruturas importantes": [
      "Capsídeo externo formado pelas proteínas VP4 e VP7, principais alvos dos anticorpos neutralizantes.",
      "Proteína VP6, componente do capsídeo intermediário e utilizada na classificação dos grupos de rotavírus.",
      "Proteína NSP4, que atua como enterotoxina viral.",
      "RNA dupla fita segmentado em 11 segmentos, favorecendo rearranjos genéticos.",
      "Viroplasmas citoplasmáticos, onde ocorre a replicação viral."
    ],

    "Principais fatores de virulência": [
      "Proteína NSP4 atua como enterotoxina viral.",
      "Destruição dos enterócitos maduros das vilosidades intestinais.",
      "Redução da atividade das dissacaridases da borda em escova.",
      "Atrofia das vilosidades intestinais.",
      "Má absorção de água e eletrólitos.",
      "Grande eliminação viral nas fezes favorece elevada transmissibilidade."
    ],

    "Formas de infecção": [
      "A transmissão ocorre principalmente pela via fecal-oral.",
      "A infecção ocorre por meio de mãos contaminadas, fômites, água ou alimentos contaminados.",
      "Após a ingestão, o vírus resiste ao ambiente ácido do estômago.",
      "Em seguida infecta os enterócitos maduros das vilosidades do intestino delgado, onde inicia intensa replicação."
    ],

    "Epidemiologia e fatores de risco": [
      "Distribuição mundial.",
      "Principal causa de gastroenterite grave em crianças menores de cinco anos.",
      "Maior incidência entre seis meses e dois anos de idade.",
      "Surtos frequentes em creches e enfermarias pediátricas.",
      "Maior circulação nos meses frios em regiões temperadas.",
      "Ausência de vacinação aumenta significativamente o risco de doença grave.",
      "Prematuridade.",
      "Desnutrição.",
      "Imunossupressão aumenta a gravidade da infecção."
    ],

    "Ciclo de vida": [
      "O vírus é adquirido principalmente pela via fecal-oral.",
      "Após a ingestão, resiste ao ambiente ácido do estômago.",
      "Infecta enterócitos maduros das vilosidades do intestino delgado.",
      "O RNA viral permanece no citoplasma, onde ocorre toda a replicação.",
      "Novas partículas virais são produzidas em viroplasmas citoplasmáticos.",
      "A lise dos enterócitos libera grande quantidade de vírions para o lúmen intestinal.",
      "Os vírus são eliminados em altas concentrações nas fezes, permitindo transmissão para novos hospedeiros."
    ],

    "Patogênese": [
      "A infecção inicia-se após ingestão do vírus pela via fecal-oral.",
      "O vírus sobrevive ao ambiente ácido gástrico e alcança o intestino delgado.",
      "Inicialmente infecta os enterócitos maduros das vilosidades intestinais.",
      "A replicação viral provoca lise dos enterócitos.",
      "Ocorre atrofia das vilosidades e hiperplasia compensatória das criptas.",
      "A perda das dissacaridases reduz a absorção de carboidratos, favorecendo diarreia osmótica.",
      "A proteína NSP4 atua como enterotoxina, estimulando secreção de água e eletrólitos.",
      "A combinação entre má absorção e hipersecreção resulta em diarreia aquosa intensa.",
      "A perda importante de líquidos e eletrólitos pode evoluir para desidratação grave."
    ],

    "Órgãos e células afetados": [
      "O rotavírus infecta principalmente enterócitos maduros localizados nas vilosidades do intestino delgado, especialmente jejuno e duodeno.",
      "As principais células infectadas são os enterócitos da borda das vilosidades.",
      "Participam da resposta imune enterócitos, células M, macrófagos, células dendríticas, células NK, linfócitos T CD4+, linfócitos T CD8+ e plasmócitos produtores de IgA."
    ],

    "Doenças associadas": [
      "Gastroenterite aguda viral.",
      "Diarreia aguda infantil.",
      "Desidratação grave.",
      "Choque hipovolêmico.",
      "Insuficiência renal pré-renal."
    ],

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
      "Desidratação em lactente ou criança pequena.",
      "Criança menor de cinco anos.",
      "Surto em creche ou enfermaria pediátrica.",
      "Ausência de sangue nas fezes.",
      "Teste de antígeno fecal positivo.",
      "RT-PCR positiva para rotavírus.",
      "História de não vacinação."
    ],

    "Diagnóstico": [
      "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos laboratoriais.",
      "A detecção de antígeno viral nas fezes constitui o método mais utilizado na prática clínica.",
      "A RT-PCR apresenta elevada sensibilidade e permite identificação dos genótipos virais.",
      "Painéis moleculares para vírus entéricos possibilitam diagnóstico simultâneo de diversos agentes.",
      "Durante surtos típicos, o diagnóstico pode ser predominantemente clínico.",
      "Exames laboratoriais adicionais são utilizados principalmente para avaliação do grau de desidratação e dos distúrbios hidroeletrolíticos."
    ],

    "Achados histológicos": [
      "Atrofia das vilosidades intestinais.",
      "Destruição dos enterócitos maduros.",
      "Hiperplasia compensatória das criptas intestinais.",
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
      "Hipernatremia ou hiponatremia: podem ocorrer conforme o tipo e o grau de desidratação.",
      "Hipocalemia: resulta das perdas intestinais de potássio.",
      "Acidose metabólica: decorre da perda de bicarbonato nas fezes.",
      "Ureia e creatinina elevadas: sugerem insuficiência renal pré-renal por desidratação.",
      "Hemoconcentração: indica importante perda de volume intravascular."
    ],

    "Complicações": [
      "Desidratação grave.",
      "Choque hipovolêmico.",
      "Insuficiência renal pré-renal.",
      "Distúrbios hidroeletrolíticos.",
      "Acidose metabólica.",
      "Convulsões febris.",
      "Internação hospitalar.",
      "Óbito, principalmente em crianças não vacinadas, desnutridas ou imunossuprimidas."
    ],

    "Resumo da resposta imune": [
      {
        "tipo": "imagem",
        "src": "assets/Imuno_Virus_Citoplasmatico.png"
      }
    ],

    "Imunologia detalhada": [
      "O RNA dupla fita viral é reconhecido principalmente por TLR3 nos endossomos e por sensores citoplasmáticos como MDA5, desencadeando produção de interferons tipo I (IFN-α e IFN-β).",
      "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, recrutando células inflamatórias para a mucosa intestinal.",
      "Células NK eliminam precocemente enterócitos infectados antes da ativação completa da resposta adaptativa.",
      "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos mesentéricos.",
      "Os linfócitos T CD8+ eliminam enterócitos infectados por meio da liberação de perforina e granzimas.",
      "Os linfócitos T CD4+ coordenam a resposta adaptativa e estimulam a diferenciação dos linfócitos B.",
      "A principal resposta humoral ocorre na mucosa intestinal, com produção de IgA secretora, responsável por neutralizar o vírus no lúmen intestinal.",
      "Os linfócitos B também produzem IgG sistêmica, que contribui para proteção contra reinfecções.",
      "Infecções sucessivas e a vacinação induzem imunidade parcial, reduzindo principalmente a gravidade das formas clínicas."
    ],

    "Evasão imune": [
      "A proteína NSP1 promove degradação de fatores reguladores da produção de interferons tipo I, reduzindo a resposta antiviral inicial.",
      "A replicação ocorre em viroplasmas citoplasmáticos, protegendo parcialmente o RNA viral do reconhecimento imunológico.",
      "A proteína NSP4 atua como enterotoxina e induz diarreia independentemente da lise celular.",
      "A intensa eliminação viral nas fezes favorece ampla disseminação antes do desenvolvimento da resposta adaptativa.",
      "A existência de múltiplos genótipos reduz parcialmente a proteção conferida por infecções anteriores.",
      "A imunidade adquirida é incompleta, permitindo reinfecções ao longo da vida, geralmente menos graves.",
      "A infecção permanece predominantemente restrita ao intestino, reduzindo a exposição aos mecanismos sistêmicos de defesa.",
      "A rápida regeneração das criptas intestinais permite manutenção da replicação viral durante a fase aguda."
    ],

    "Vigilância": [
      "A vigilância epidemiológica monitora os genótipos circulantes e o impacto dos programas de vacinação.",
      "Surtos em creches, hospitais e comunidades são investigados para identificação precoce de casos.",
      "O monitoramento molecular permite detectar mudanças na circulação dos diferentes genótipos de rotavírus.",
      "A notificação auxilia na avaliação da carga da doença e da efetividade vacinal."
    ],

    "Prevenção e controle": [
      "A vacinação infantil constitui a principal medida para prevenção das formas graves de gastroenterite por rotavírus.",
      "No Brasil, a vacina contra rotavírus integra o Calendário Nacional de Vacinação.",
      "Lavagem adequada das mãos reduz a transmissão fecal-oral.",
      "Saneamento básico e tratamento da água diminuem a circulação viral.",
      "Higienização de brinquedos, superfícies e utensílios reduz surtos em creches e hospitais.",
      "Pacientes com diarreia devem permanecer afastados de ambientes coletivos durante o período de maior eliminação viral.",
      "O aleitamento materno oferece proteção parcial nos primeiros meses de vida."
    ],

    "Tratamento": [
      "A reposição hídrica oral constitui a principal medida terapêutica na maioria dos casos.",
      "Casos com desidratação grave necessitam hidratação intravenosa.",
      "Correção dos distúrbios hidroeletrolíticos deve ser realizada conforme a gravidade clínica.",
      "A manutenção da alimentação e do aleitamento materno é recomendada durante toda a doença.",
      "A suplementação de zinco reduz a duração e a gravidade da diarreia em crianças, principalmente em populações com deficiência nutricional.",
      "Antibióticos não possuem indicação por tratar-se de infecção viral.",
      "Não existem antivirais específicos aprovados para tratamento do rotavírus."
    ],

    "Resistência medicamentosa": [
      "Não existe resistência antimicrobiana, pois trata-se de um vírus.",
      "Como não há antivirais específicos aprovados para uso rotineiro, a resistência antiviral possui pouca relevância clínica.",
      "A principal estratégia de controle permanece baseada na vacinação e na terapia de reidratação.",
      "O uso inadequado de antibióticos não oferece benefício e contribui para a seleção de bactérias resistentes."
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
      "Identificação": [
        "O norovírus é a principal causa mundial de surtos de gastroenterite aguda em crianças e adultos.",
        "Caracteriza-se por início abrupto de náuseas, vômitos intensos e diarreia aquosa, apresentando elevada transmissibilidade e curto período de incubação.",
        "Embora a doença seja geralmente autolimitada, pode causar desidratação importante em crianças pequenas, idosos e imunossuprimidos."
      ],

      "Agente etiológico": [
        "Norovírus, pertencente à família Caliciviridae.",
        "Gênero Norovirus.",
        "Os genogrupos GI, GII e GIV infectam humanos.",
        "O genótipo GII.4 é responsável pela maioria dos surtos e pandemias recentes."
      ],

      "Características microbiológicas": [
        "Família Caliciviridae.",
        "Gênero Norovirus.",
        "Vírus não envelopado.",
        "RNA fita simples de sentido positivo (+ssRNA).",
        "Capsídeo icosaédrico.",
        "Replicação exclusivamente citoplasmática.",
        "Alta resistência ambiental devido à ausência de envelope lipídico.",
        "Baixa dose infectante, estimada entre 10 e 100 partículas virais.",
        "Grande estabilidade em superfícies, alimentos e água contaminada."
      ],

      "Estruturas importantes": [
        "Capsídeo formado principalmente pela proteína VP1, responsável pela ligação aos receptores celulares e principal alvo dos anticorpos neutralizantes.",
        "Proteína VP2, que estabiliza o capsídeo viral.",
        "RNA fita simples de sentido positivo que funciona diretamente como mRNA após a infecção.",
        "Proteínas não estruturais envolvidas na replicação viral e na modulação da resposta imune.",
        "Domínio P da proteína VP1, responsável pela ligação aos antígenos de grupo sanguíneo humano (HBGA)."
      ],

      "Principais fatores de virulência": [
        "Dose infectante extremamente baixa.",
        "Elevada eliminação viral nas fezes e no vômito.",
        "Grande resistência ambiental.",
        "Alta variabilidade genética decorrente de mutações frequentes.",
        "Capacidade de provocar surtos explosivos em ambientes fechados.",
        "Ligação aos antígenos de grupo sanguíneo humano (HBGA), facilitando a infecção dos enterócitos."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela via fecal-oral.",
        "A infecção pode ocorrer por ingestão de água ou alimentos contaminados.",
        "O contato direto entre pessoas representa importante mecanismo de disseminação.",
        "Fômites contaminados participam da transmissão indireta.",
        "Aerossóis produzidos durante episódios de vômito podem contaminar superfícies e facilitar surtos em ambientes fechados."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Principal causa de surtos de gastroenterite em adultos.",
        "Afeta indivíduos de todas as faixas etárias.",
        "Surtos frequentes em hospitais, escolas, creches, restaurantes, hotéis e navios de cruzeiro.",
        "Maior circulação durante o inverno em regiões temperadas.",
        "Elevada transmissão em ambientes fechados.",
        "Idosos apresentam maior risco de desidratação e hospitalização.",
        "Imunossuprimidos podem desenvolver infecção prolongada.",
        "Instituições de longa permanência apresentam elevada vulnerabilidade."
      ],

      "Ciclo de vida": [
        "O vírus é adquirido principalmente pela via fecal-oral.",
        "Após a ingestão, resiste ao ambiente ácido do estômago devido à ausência de envelope lipídico.",
        "Infecta principalmente enterócitos do intestino delgado.",
        "O RNA viral é liberado no citoplasma e atua diretamente como RNA mensageiro.",
        "Ocorre tradução das proteínas virais, replicação do genoma e montagem de novos vírions no citoplasma.",
        "As partículas virais são liberadas e eliminadas em grande quantidade nas fezes e no vômito.",
        "A eliminação viral pode persistir por dias ou semanas após o desaparecimento dos sintomas."
      ],

      "Patogênese": [
        "A infecção inicia-se após ingestão do vírus pela via fecal-oral.",
        "O vírus resiste ao ambiente ácido gástrico e alcança o intestino delgado.",
        "Inicialmente infecta os enterócitos maduros da mucosa intestinal.",
        "A replicação viral provoca disfunção transitória da absorção intestinal.",
        "Ocorre atrofia discreta das vilosidades e redução das enzimas da borda em escova.",
        "A alteração funcional da mucosa leva à diarreia aquosa e aos vômitos intensos.",
        "A perda de líquidos e eletrólitos pode evoluir para desidratação, especialmente em indivíduos vulneráveis.",
        "Após eliminação viral ocorre rápida regeneração da mucosa intestinal."
      ],

      "Órgãos e células afetados": [
        "O norovírus infecta principalmente enterócitos maduros do intestino delgado, especialmente do jejuno.",
        "Também interage com células apresentadoras de antígeno e tecidos linfoides associados ao intestino (GALT).",
        "As principais células infectadas são os enterócitos da mucosa intestinal.",
        "Participam da resposta imune enterócitos, células dendríticas, macrófagos, células NK, linfócitos T CD4+, linfócitos T CD8+ e plasmócitos produtores de IgA."
      ],

      "Doenças associadas": [
        "Gastroenterite aguda viral.",
        "Diarreia aguda não inflamatória.",
        "Surtos alimentares.",
        "Desidratação.",
        "Infecção prolongada em imunossuprimidos."
      ],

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
        "Início súbito de náuseas e vômitos intensos.",
        "Diarreia aquosa de curta duração.",
        "Incubação de 12 a 48 horas.",
        "Surto em restaurantes, hospitais, escolas, creches ou navios de cruzeiro.",
        "Alta taxa de transmissão entre contatos.",
        "Ausência de sangue nas fezes.",
        "RT-PCR positiva para norovírus.",
        "Doença autolimitada com resolução em um a três dias."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos moleculares.",
        "A RT-PCR em amostras fecais constitui o método diagnóstico de maior sensibilidade.",
        "Painéis moleculares para vírus entéricos permitem identificação simultânea de diversos agentes.",
        "Durante surtos, o diagnóstico pode ser realizado principalmente com base na apresentação clínica e no contexto epidemiológico.",
        "A investigação laboratorial é especialmente indicada em surtos, pacientes hospitalizados e imunossuprimidos.",
        "O rastreamento epidemiológico auxilia na identificação da fonte de contaminação alimentar."
      ],

      "Achados histológicos": [
        "Atrofia discreta das vilosidades intestinais.",
        "Alargamento e hiperplasia leve das criptas.",
        "Infiltrado inflamatório discreto da lâmina própria.",
        "Alterações transitórias da mucosa intestinal.",
        "Ausência de destruição extensa do epitélio intestinal."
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
        "Acidose metabólica leve: pode ocorrer nos casos mais graves.",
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Virus_Citoplasmatico.png"
        }
      ],

      "Imunologia detalhada": [
        "O RNA viral é reconhecido principalmente por TLR7 nos endossomos e pelos sensores citoplasmáticos MDA5 e RIG-I, desencadeando intensa produção de interferons do tipo I (IFN-α e IFN-β).",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, recrutando células inflamatórias para a mucosa intestinal.",
        "Células NK eliminam precocemente enterócitos infectados antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos mesentéricos.",
        "Os linfócitos T CD8+ eliminam células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+ coordenam a resposta adaptativa e estimulam a diferenciação dos linfócitos B.",
        "Os linfócitos B produzem principalmente IgA secretora, responsável pela neutralização viral na mucosa intestinal, além de IgG circulante.",
        "A imunidade adquirida é incompleta e relativamente curta, permitindo reinfecções frequentes.",
        "A elevada variabilidade genética entre os genótipos reduz a proteção conferida por infecções anteriores."
      ],

      "Evasão imune": [
        "A elevada taxa de mutação do RNA favorece o surgimento contínuo de novas variantes antigênicas.",
        "A grande diversidade genética permite reinfecções frequentes ao longo da vida.",
        "A imunidade adquirida após a infecção é incompleta e geralmente de curta duração.",
        "A replicação citoplasmática reduz a exposição do material genético viral aos mecanismos nucleares de defesa.",
        "Proteínas virais interferem parcialmente na produção e na sinalização dos interferons tipo I.",
        "A eliminação de grandes quantidades de vírus nas fezes e no vômito ocorre antes do desenvolvimento completo da resposta adaptativa.",
        "A baixa dose infectante favorece transmissão eficiente mesmo com pequena quantidade de partículas virais.",
        "A elevada estabilidade ambiental prolonga a sobrevivência do vírus em superfícies e alimentos."
      ],

      "Vigilância": [
        "A vigilância epidemiológica monitora surtos alimentares e institucionais causados por norovírus.",
        "A investigação molecular permite identificar genótipos circulantes e detectar variantes emergentes.",
        "A identificação rápida dos surtos permite adoção precoce de medidas de controle para reduzir a transmissão.",
        "O monitoramento auxilia na investigação da fonte de contaminação de alimentos e água."
      ],

      "Prevenção e controle": [
        "Lavagem frequente das mãos constitui a principal medida preventiva.",
        "Higienização rigorosa de superfícies contaminadas reduz a transmissão indireta.",
        "Manipuladores de alimentos sintomáticos devem ser afastados temporariamente das atividades.",
        "Água potável e tratamento adequado de esgoto reduzem a transmissão fecal-oral.",
        "Pacientes hospitalizados com gastroenterite devem permanecer em precaução de contato durante o período de transmissibilidade.",
        "A desinfecção deve ser realizada preferencialmente com soluções à base de hipoclorito, devido à elevada resistência ambiental do vírus.",
        "A vigilância epidemiológica permite identificar surtos precocemente e interromper cadeias de transmissão.",
        "Não existe vacina licenciada para uso rotineiro contra o norovírus."
      ],

      "Tratamento": [
        "O tratamento é exclusivamente de suporte.",
        "Reposição hídrica oral constitui a principal medida terapêutica.",
        "Casos com desidratação importante necessitam hidratação intravenosa.",
        "Correção dos distúrbios hidroeletrolíticos deve ser realizada conforme a gravidade clínica.",
        "A manutenção da alimentação habitual é recomendada após melhora dos vômitos.",
        "Antieméticos podem ser utilizados em pacientes selecionados para facilitar a hidratação.",
        "Antibióticos não possuem indicação por tratar-se de infecção viral.",
        "Não existem antivirais específicos aprovados para tratamento do norovírus."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência antimicrobiana por tratar-se de um vírus.",
        "Como não há antivirais específicos aprovados, a resistência antiviral apresenta pouca relevância clínica atualmente.",
        "A elevada variabilidade genética do vírus representa o principal desafio para o desenvolvimento de vacinas e antivirais eficazes.",
        "A principal estratégia de controle permanece baseada em medidas de higiene, controle de surtos e terapia de reidratação."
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
      "Identificação": [
        "Salmonella é um importante agente de infecções entéricas bacterianas.",
        "Os sorovares não tifoídicos causam principalmente gastroenterite aguda, enquanto Salmonella Typhi e Salmonella Paratyphi produzem febre entérica (febre tifoide e paratifoide), doença sistêmica potencialmente grave.",
        "A capacidade de sobreviver e multiplicar-se no interior dos macrófagos é uma das principais características responsáveis pela disseminação sistêmica e pela persistência da infecção."
      ],

      "Agente etiológico": [
        "Bacilos Gram-negativos pertencentes ao gênero Salmonella.",
        "A espécie de maior importância médica é Salmonella enterica.",
        "Os principais sorovares incluem Salmonella Typhi, Salmonella Paratyphi, Salmonella Enteritidis e Salmonella Typhimurium.",
        "Salmonella Typhi e Paratyphi são restritas ao homem, enquanto os sorovares não tifoídicos possuem diversos reservatórios animais."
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
        "Bactéria intracelular facultativa capaz de sobreviver e multiplicar-se em macrófagos."
      ],

      "Estruturas importantes": [
        "Lipopolissacarídeo (LPS), responsável pela intensa resposta inflamatória e endotoxemia.",
        "Flagelos perítricos, importantes para motilidade, invasão e ativação do TLR5.",
        "Sistema de secreção tipo III codificado pelas ilhas de patogenicidade SPI-1 e SPI-2.",
        "Cápsula Vi presente em Salmonella Typhi, responsável por reduzir a fagocitose e a ativação do complemento.",
        "Fímbrias e adesinas que facilitam a colonização da mucosa intestinal."
      ],

      "Principais fatores de virulência": [
        "Sistema de secreção tipo III SPI-1, responsável pela invasão de enterócitos e células M.",
        "Sistema de secreção tipo III SPI-2, responsável pela sobrevivência e multiplicação intracelular em macrófagos.",
        "Lipopolissacarídeo (LPS), que desencadeia intensa resposta inflamatória.",
        "Flagelos que favorecem motilidade e invasão da mucosa intestinal.",
        "Cápsula Vi de Salmonella Typhi, que aumenta a resistência à fagocitose e reduz a ativação do complemento.",
        "Capacidade de colonizar a vesícula biliar e estabelecer estado de portador crônico."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela ingestão de alimentos ou água contaminados por fezes humanas ou animais.",
        "Ovos, aves, carnes mal cozidas e leite não pasteurizado constituem importantes fontes de infecção.",
        "O contato com répteis também representa importante fonte de transmissão, principalmente em crianças.",
        "Após atravessar o estômago, a bactéria invade enterócitos e células M das placas de Peyer, podendo permanecer restrita ao intestino ou disseminar-se sistemicamente conforme o sorovar."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Ovos e aves constituem importantes fontes de infecção.",
        "Leite não pasteurizado e carnes mal cozidas aumentam o risco de transmissão.",
        "Contato com répteis favorece infecção, especialmente em crianças.",
        "Saneamento inadequado aumenta a incidência da febre tifoide.",
        "Uso de antiácidos ou inibidores da bomba de prótons reduz a barreira ácida gástrica.",
        "Imunossupressão aumenta o risco de bacteremia e doença invasiva.",
        "Anemia falciforme aumenta o risco de osteomielite por Salmonella.",
        "Viagens para áreas endêmicas aumentam o risco de febre tifoide."
      ],

      "Ciclo de vida": [
        "A bactéria é adquirida principalmente pela ingestão de alimentos ou água contaminados.",
        "Após atravessar o estômago, alcança o intestino delgado e invade enterócitos e células M das placas de Peyer utilizando o sistema de secreção tipo III (SPI-1).",
        "Em seguida é fagocitada por macrófagos, nos quais sobrevive e se multiplica graças ao sistema SPI-2.",
        "Os macrófagos disseminam a bactéria para linfonodos mesentéricos e corrente sanguínea.",
        "Nos sorovares não tifoídicos, a infecção permanece predominantemente intestinal, produzindo gastroenterite.",
        "Na febre tifoide ocorre bacteremia, disseminação para fígado, baço, medula óssea e vesícula biliar.",
        "A colonização da vesícula biliar permite eliminação prolongada nas fezes e desenvolvimento do estado de portador crônico."
      ],

      "Patogênese": [
        "A infecção inicia-se após ingestão da bactéria.",
        "Salmonella sobrevive ao ambiente gástrico e alcança o intestino delgado.",
        "A bactéria invade enterócitos e células M das placas de Peyer utilizando o sistema de secreção tipo III.",
        "A invasão desencadeia intensa resposta inflamatória intestinal com recrutamento de neutrófilos.",
        "Após fagocitose, Salmonella sobrevive e multiplica-se no interior dos macrófagos.",
        "Nos sorovares não tifoídicos predomina gastroenterite inflamatória autolimitada.",
        "Salmonella Typhi dissemina-se por via hematogênica para órgãos do sistema fagocítico mononuclear.",
        "A colonização da vesícula biliar favorece bacteremia recorrente, eliminação fecal prolongada e estabelecimento do estado de portador crônico."
      ],

      "Órgãos e células afetados": [
        "A infecção inicia-se nos enterócitos e nas células M das placas de Peyer localizadas no íleo terminal.",
        "Após disseminação pode acometer linfonodos mesentéricos, fígado, baço, medula óssea, vesícula biliar e corrente sanguínea, principalmente na febre tifoide.",
        "Em pacientes com bacteremia podem ocorrer infecções em ossos, articulações, endocárdio e outros órgãos.",
        "As principais células envolvidas incluem enterócitos, células M, macrófagos, neutrófilos, células dendríticas, linfócitos T CD4+, linfócitos T CD8+ e células NK."
      ],

      "Doenças associadas": [
        "Salmonelose não tifoídica (gastroenterite).",
        "Febre tifoide.",
        "Febre paratifoide.",
        "Bacteremia.",
        "Sepse.",
        "Osteomielite.",
        "Artrite séptica.",
        "Endocardite.",
        "Portador crônico da vesícula biliar."
      ],

      "Manifestações clínicas": [
        "As manifestações clínicas variam conforme o sorovar e o estado imunológico do hospedeiro.",
        "Salmonelose não tifoídica: febre, diarreia, náuseas, vômitos e dor abdominal iniciando geralmente entre 6 e 72 horas após a ingestão.",
        "As fezes podem conter muco e, ocasionalmente, sangue.",
        "A gastroenterite costuma ser autolimitada, com duração de quatro a sete dias.",
        "Febre tifoide: febre alta prolongada, cefaleia, mal-estar, dor abdominal e constipação inicial seguida de diarreia em parte dos pacientes.",
        "Roséolas tíficas podem surgir no tronco durante a segunda semana da doença.",
        "Hepatoesplenomegalia e bradicardia relativa (sinal de Faget) podem ocorrer na febre tifoide.",
        "Pacientes imunossuprimidos apresentam maior risco de bacteremia, sepse e infecções focais."
      ],

      "Achados para suspeita diagnóstica": [
        "Diarreia após ingestão de ovos, aves ou outros alimentos contaminados.",
        "Febre alta persistente.",
        "Dor abdominal importante.",
        "Coprocultura positiva.",
        "Hemocultura positiva.",
        "Roséolas tíficas.",
        "Bradicardia relativa (sinal de Faget).",
        "Hepatoesplenomegalia.",
        "Contato com répteis.",
        "Viagem para área endêmica de febre tifoide."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos microbiológicos.",
        "A coprocultura constitui o principal exame para confirmação da salmonelose não tifoídica.",
        "Na febre tifoide, a hemocultura apresenta maior sensibilidade durante a primeira semana da doença.",
        "A mielocultura representa o método diagnóstico de maior sensibilidade para febre tifoide.",
        "A PCR pode ser utilizada em laboratórios especializados para identificação rápida da bactéria.",
        "O teste de Widal possui baixa especificidade e atualmente apresenta uso limitado.",
        "A identificação do sorovar e o antibiograma auxiliam na vigilância epidemiológica e na escolha do tratamento."
      ],

      "Achados histológicos": [
        "Enterocolite aguda.",
        "Hiperplasia das placas de Peyer.",
        "Necrose das placas de Peyer na febre tifoide.",
        "Úlceras intestinais longitudinais.",
        "Infiltrado inflamatório predominantemente neutrofílico.",
        "Macrófagos contendo bactérias."
      ],

      "Lâminas clássicas": [
        "Placas de Peyer ulceradas.",
        "Necrose intestinal.",
        "Macrófagos contendo Salmonella.",
        "Enterocolite aguda."
      ],

      "Alterações laboratoriais": [
        "Coprocultura positiva: confirma salmonelose entérica.",
        "Hemocultura positiva: frequente na primeira semana da febre tifoide.",
        "Mielocultura positiva: exame de maior sensibilidade para febre tifoide.",
        "Leucocitose: comum na gastroenterite não tifoídica.",
        "Leucopenia: pode ocorrer na febre tifoide.",
        "PCR e VHS elevados: refletem inflamação sistêmica.",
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
        "Portador crônico da vesícula biliar.",
        "Óbito."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Bacteria_Intracelular.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por receptores da imunidade inata, principalmente TLR4 (LPS), TLR5 (flagelina) e receptores citoplasmáticos como NOD1 e NOD2.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e IL-12, promovendo intensa resposta inflamatória e recrutamento de neutrófilos para a mucosa intestinal.",
        "A IL-12 estimula células NK, que produzem IFN-γ e iniciam a ativação clássica dos macrófagos.",
        "Células dendríticas apresentam antígenos bacterianos aos linfócitos T CD4+ e T CD8+ nos linfonodos mesentéricos.",
        "Predomina resposta Th1, caracterizada pela produção de IFN-γ e TNF-α, fundamentais para ativação dos macrófagos infectados.",
        "Macrófagos ativados aumentam a produção de espécies reativas de oxigênio, óxido nítrico e enzimas lisossomais, favorecendo a destruição das bactérias intracelulares.",
        "Linfócitos T CD8+ participam da eliminação de células infectadas, especialmente durante a infecção sistêmica.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA contra antígenos de superfície, favorecendo neutralização, opsonização e ativação da via clássica do complemento.",
        "O sistema complemento contribui principalmente para opsonização por C3b e eliminação das bactérias extracelulares.",
        "A imunidade celular exerce papel fundamental no controle da Salmonella Typhi devido à sua capacidade de sobreviver no interior dos macrófagos."
      ],

      "Evasão imune": [
        "O sistema de secreção tipo III SPI-2 impede a fusão eficiente entre fagossomos e lisossomos, permitindo sobrevivência intracelular nos macrófagos.",
        "A cápsula Vi de Salmonella Typhi reduz a ativação do sistema complemento e dificulta a fagocitose.",
        "Proteínas efetoras injetadas nas células do hospedeiro modulam a resposta inflamatória e favorecem a replicação bacteriana.",
        "A sobrevivência intracelular protege a bactéria da ação direta dos anticorpos.",
        "A modulação da produção de citocinas reduz parcialmente a ativação microbicida dos macrófagos.",
        "A colonização crônica da vesícula biliar permite persistência do microrganismo por anos.",
        "A formação de biofilme sobre cálculos biliares favorece o estado de portador crônico e a eliminação fecal prolongada.",
        "Mecanismos de resistência ao estresse oxidativo aumentam a sobrevivência bacteriana durante a fagocitose."
      ],

      "Vigilância": [
        "A salmonelose faz parte da vigilância epidemiológica de surtos alimentares.",
        "A identificação do sorovar auxilia na investigação epidemiológica e no rastreamento das fontes de infecção.",
        "A vigilância monitora a ocorrência de febre tifoide, surtos alimentares e perfis de resistência antimicrobiana.",
        "Portadores crônicos de Salmonella Typhi devem ser identificados, principalmente quando manipulam alimentos."
      ],

      "Prevenção e controle": [
        "O cozimento adequado de carnes, aves e ovos reduz significativamente o risco de infecção.",
        "Leite deve ser consumido apenas quando pasteurizado.",
        "Higienização adequada das mãos e dos alimentos interrompe a transmissão fecal-oral.",
        "Saneamento básico e água tratada são fundamentais para prevenção da febre tifoide.",
        "Evitar contaminação cruzada entre alimentos crus e preparados reduz surtos alimentares.",
        "Portadores crônicos de Salmonella Typhi devem ser identificados e tratados quando possível.",
        "Existem vacinas contra febre tifoide indicadas para grupos de risco e viajantes para áreas endêmicas.",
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
        "Cepas multirresistentes apresentam resistência à ampicilina, cloranfenicol e sulfametoxazol-trimetoprim.",
        "Há aumento mundial da resistência às fluoroquinolonas e às cefalosporinas de terceira geração.",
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
      "Identificação": [
        "A shigelose é uma infecção intestinal causada por bactérias do gênero Shigella.",
        "Caracteriza-se por colite inflamatória aguda, febre, dor abdominal, tenesmo e disenteria com sangue e muco nas fezes.",
        "Apresenta elevada transmissibilidade devido à baixíssima dose infectante necessária para causar doença."
      ],

      "Agente etiológico": [
        "Bactérias do gênero Shigella.",
        "Bacilos Gram-negativos pertencentes à família Enterobacteriaceae.",
        "As principais espécies são Shigella dysenteriae, Shigella flexneri, Shigella sonnei e Shigella boydii.",
        "Shigella dysenteriae tipo 1 destaca-se pela produção da toxina de Shiga e maior gravidade clínica."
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
        "Bactéria intracelular facultativa."
      ],

      "Estruturas importantes": [
        "Sistema de secreção tipo III (T3SS), responsável pela invasão das células da mucosa intestinal.",
        "Lipopolissacarídeo (LPS), importante na resposta inflamatória e endotoxemia.",
        "Proteínas Ipa (Invasion plasmid antigens), que promovem invasão celular e apoptose de macrófagos.",
        "Proteína IcsA (VirG), responsável pela polimerização de actina e disseminação célula a célula.",
        "Toxina de Shiga, produzida por S. dysenteriae tipo 1."
      ],

      "Principais fatores de virulência": [
        "Sistema de secreção tipo III.",
        "Proteínas Ipa responsáveis pela invasão das células M e enterócitos.",
        "Multiplicação intracelular.",
        "Disseminação direta entre células por polimerização de actina mediada pela proteína IcsA.",
        "Toxina de Shiga produzida por Shigella dysenteriae tipo 1.",
        "Lipopolissacarídeo (LPS), responsável pela intensa resposta inflamatória."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela via fecal-oral.",
        "A infecção pode ocorrer por ingestão de água ou alimentos contaminados.",
        "Contato direto entre pessoas representa importante mecanismo de transmissão.",
        "Fômites contaminados também participam da disseminação.",
        "A baixíssima dose infectante permite transmissão eficiente mesmo com pequena quantidade de bactérias."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Maior incidência em crianças menores de cinco anos.",
        "Creches e instituições fechadas favorecem surtos.",
        "Saneamento básico inadequado.",
        "Água contaminada.",
        "Desnutrição.",
        "Imunossupressão.",
        "Viagens para áreas endêmicas.",
        "Transmissão pessoa a pessoa extremamente eficiente."
      ],

      "Ciclo de vida": [
        "A bactéria é adquirida principalmente pela via fecal-oral.",
        "Após a ingestão, resiste ao ambiente ácido do estômago.",
        "Alcança o cólon e invade inicialmente as células M das placas de Peyer por meio do sistema de secreção tipo III.",
        "Após ser fagocitada, induz apoptose dos macrófagos e é liberada novamente na mucosa.",
        "Invade os enterócitos pelo polo basolateral.",
        "Multiplica-se no citoplasma das células epiteliais.",
        "Dissemina-se diretamente para células vizinhas utilizando polimerização de actina.",
        "É eliminada nas fezes, permitindo transmissão para novos hospedeiros."
      ],

      "Patogênese": [
        "A infecção inicia-se após ingestão da bactéria.",
        "Shigella resiste ao ambiente ácido gástrico e alcança o cólon.",
        "Invade células M das placas de Peyer utilizando o sistema de secreção tipo III.",
        "Os macrófagos fagocitam as bactérias, porém sofrem apoptose induzida pela própria Shigella.",
        "As bactérias invadem os enterócitos pelo polo basolateral e multiplicam-se intracelularmente.",
        "A disseminação célula a célula ocorre por polimerização de actina, evitando exposição ao meio extracelular.",
        "Desenvolve-se intensa resposta inflamatória neutrofílica com ulceração da mucosa colônica.",
        "Na infecção por S. dysenteriae tipo 1, a toxina de Shiga intensifica a lesão tecidual e pode desencadear síndrome hemolítico-urêmica."
      ],

      "Órgãos e células afetados": [
        "A Shigella infecta principalmente células M das placas de Peyer e enterócitos do cólon, especialmente do reto e do cólon distal.",
        "A bactéria também interage com macrófagos, nos quais induz apoptose após a fagocitose.",
        "As principais células envolvidas na resposta imune incluem neutrófilos, macrófagos, células dendríticas, células NK, linfócitos T CD4+ e linfócitos T CD8+."
      ],

      "Doenças associadas": [
        "Shigelose.",
        "Disenteria bacilar.",
        "Colite inflamatória aguda.",
        "Síndrome hemolítico-urêmica.",
        "Megacólon tóxico.",
        "Artrite reativa."
      ],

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
        "Disenteria com sangue e muco nas fezes.",
        "Tenesmo.",
        "Febre.",
        "Dor abdominal intensa.",
        "Leucócitos fecais.",
        "Contato com caso semelhante.",
        "Surto em creches ou instituições fechadas.",
        "Baixíssima dose infectante.",
        "Coprocultura positiva.",
        "PCR positiva para Shigella."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos microbiológicos.",
        "A coprocultura constitui o exame padrão para confirmação diagnóstica.",
        "Painéis moleculares por PCR apresentam elevada sensibilidade e rapidez.",
        "A pesquisa de leucócitos e hemácias nas fezes sugere diarreia inflamatória.",
        "A coprocultura permite identificação da espécie e realização do antibiograma.",
        "O diagnóstico definitivo depende da correlação entre quadro clínico, dados epidemiológicos e resultados laboratoriais."
      ],

      "Achados histológicos": [
        "Colite ulcerativa aguda.",
        "Necrose superficial da mucosa colônica.",
        "Microabscessos nas criptas.",
        "Criptite neutrofílica.",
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
        "PCR positiva: identifica rapidamente o agente etiológico.",
        "Leucócitos fecais: refletem intensa inflamação intestinal.",
        "Hemácias nas fezes: decorrem da ulceração da mucosa colônica.",
        "Leucocitose: frequente nas formas moderadas e graves.",
        "PCR e VHS elevados: indicam resposta inflamatória sistêmica.",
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Bacteria_Intracelular.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por receptores da imunidade inata, principalmente TLR4, que detecta o LPS bacteriano, e por receptores citoplasmáticos NOD1 e NOD2, ativados após a invasão dos enterócitos.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α, IL-12 e quimiocinas, promovendo intenso recrutamento de neutrófilos para a mucosa intestinal.",
        "Após serem fagocitados, os macrófagos sofrem apoptose induzida pela Shigella, liberando IL-1β e amplificando a resposta inflamatória local.",
        "O intenso infiltrado neutrofílico é responsável por grande parte da destruição da mucosa colônica, formação de microabscessos e aparecimento de pus e sangue nas fezes.",
        "Células dendríticas apresentam antígenos bacterianos aos linfócitos T CD4+ e T CD8+ nos linfonodos mesentéricos.",
        "Predomina resposta Th1, caracterizada pela produção de IFN-γ, que ativa macrófagos para eliminação das bactérias intracelulares.",
        "Linfócitos T CD8+ contribuem para destruição das células infectadas e controle da infecção.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA secretora, reduzindo a colonização da mucosa intestinal e favorecendo a neutralização bacteriana.",
        "O sistema complemento participa principalmente por meio da opsonização por C3b e da eliminação das bactérias extracelulares.",
        "A imunidade adquirida é predominantemente específica para cada sorotipo, permitindo reinfecções por outras espécies e sorotipos."
      ],

      "Evasão imune": [
        "O sistema de secreção tipo III injeta proteínas efetoras que modulam a resposta imune do hospedeiro e facilitam a invasão celular.",
        "A Shigella induz apoptose dos macrófagos após a fagocitose, escapando da destruição intracelular e intensificando a inflamação local.",
        "A disseminação direta entre células por polimerização de actina evita a exposição da bactéria ao meio extracelular e aos anticorpos.",
        "A permanência intracelular protege parcialmente a bactéria da ação do sistema complemento.",
        "Proteínas efetoras reduzem a ativação de NF-κB e modulam a produção de citocinas inflamatórias.",
        "A toxina de Shiga inibe a síntese proteica das células do hospedeiro, intensificando a lesão tecidual e favorecendo o desenvolvimento da síndrome hemolítico-urêmica.",
        "A baixíssima dose infectante favorece transmissão eficiente antes do desenvolvimento de resposta imune efetiva.",
        "A elevada variabilidade dos sorotipos limita a proteção cruzada entre infecções sucessivas."
      ],

      "Vigilância": [
        "A shigelose integra a vigilância epidemiológica de surtos de doenças transmitidas por alimentos e água.",
        "A identificação da espécie e do sorotipo auxilia na investigação epidemiológica e no rastreamento das fontes de infecção.",
        "O monitoramento da resistência antimicrobiana orienta protocolos terapêuticos e medidas de saúde pública.",
        "A investigação rápida de surtos permite adoção precoce de medidas de controle e interrupção da transmissão."
      ],

      "Prevenção e controle": [
        "Saneamento básico e tratamento adequado da água reduzem a transmissão fecal-oral.",
        "Lavagem frequente das mãos constitui a principal medida preventiva.",
        "Higienização correta dos alimentos reduz o risco de infecção.",
        "Crianças com diarreia devem permanecer afastadas de creches até cessar o período de transmissibilidade.",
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
        "O tratamento deve ser orientado pelo perfil local de resistência e, sempre que possível, pelo antibiograma."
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
      "Identificação": [
        "As cepas diarreiogênicas de Escherichia coli constituem uma das principais causas de gastroenterite bacteriana no mundo.",
        "Os diferentes patotipos apresentam mecanismos distintos de patogenicidade, produzindo desde diarreia aquosa leve até colite hemorrágica e síndrome hemolítico-urêmica.",
        "Cada patotipo possui fatores de virulência próprios, determinando diferentes manifestações clínicas e mecanismos de lesão intestinal."
      ],

      "Agente etiológico": [
        "Escherichia coli diarreiogênica.",
        "Bacilo Gram-negativo pertencente à família Enterobacteriaceae.",
        "Os principais patotipos incluem ETEC (enterotoxigênica), EPEC (enteropatogênica), EHEC/STEC (entero-hemorrágica/produtora de toxina de Shiga), EIEC (enteroinvasiva), EAEC (enteroagregativa) e DAEC (aderência difusa)."
      ],

      "Características microbiológicas": [
        "Bacilo Gram-negativo.",
        "Família Enterobacteriaceae.",
        "Anaeróbio facultativo.",
        "Fermenta lactose.",
        "Oxidase negativa.",
        "Catalase positiva.",
        "Móvel por flagelos na maioria das cepas.",
        "Componente habitual da microbiota intestinal humana.",
        "Os fatores de virulência são adquiridos principalmente por plasmídios, bacteriófagos e ilhas de patogenicidade."
      ],

      "Estruturas importantes": [
        "Fímbrias e fatores de colonização (CFAs), importantes para adesão ao epitélio intestinal.",
        "Sistema de secreção tipo III (T3SS), presente principalmente em EPEC e EHEC.",
        "Intimina (gene eae), responsável pela adesão íntima aos enterócitos.",
        "Toxina termolábil (LT) e toxina termoestável (ST), produzidas pela ETEC.",
        "Toxina de Shiga (Stx1 e Stx2), produzida pela EHEC/STEC.",
        "Hemolisina, produzida por algumas cepas de EHEC.",
        "Biofilme, característico das cepas EAEC."
      ],

      "Principais fatores de virulência": [
        "Enterotoxina termolábil (LT).",
        "Enterotoxina termoestável (ST).",
        "Toxina de Shiga (Stx1 e Stx2).",
        "Sistema de secreção tipo III.",
        "Intimina (eae).",
        "Fímbrias e fatores de colonização.",
        "Hemolisina.",
        "Capacidade de invasão celular (EIEC).",
        "Formação de biofilme (EAEC)."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela via fecal-oral.",
        "A infecção pode ocorrer por ingestão de água ou alimentos contaminados.",
        "Contato interpessoal também participa da transmissão.",
        "Carnes bovinas mal cozidas, leite cru, vegetais contaminados e água não tratada representam importantes fontes de infecção.",
        "Após atingir o intestino, cada patotipo utiliza mecanismos específicos de adesão, produção de toxinas ou invasão celular para produzir doença."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial.",
        "Importante causa de diarreia infantil.",
        "ETEC constitui a principal causa de diarreia do viajante.",
        "Surtos associados ao consumo de carne bovina mal cozida, leite cru e vegetais contaminados.",
        "Creches favorecem a transmissão de EPEC.",
        "Baixas condições sanitárias aumentam a incidência.",
        "Crianças pequenas apresentam maior risco de doença grave.",
        "Idosos.",
        "Imunossuprimidos."
      ],

      "Ciclo de vida": [
        "A bactéria é adquirida principalmente pela via fecal-oral.",
        "Após a ingestão, alcança o intestino delgado ou o cólon, dependendo do patotipo.",
        "As cepas aderem ao epitélio intestinal utilizando fímbrias, intimina ou outros fatores de adesão.",
        "Cada patotipo desenvolve mecanismos próprios de patogenicidade: produção de enterotoxinas, lesão attaching and effacing, invasão celular, produção de toxina de Shiga ou formação de biofilmes.",
        "As bactérias multiplicam-se na superfície ou no interior das células intestinais, conforme o patotipo.",
        "São eliminadas nas fezes, permitindo transmissão para novos hospedeiros."
      ],

      "Patogênese": [
        "A infecção inicia-se após ingestão da bactéria pela via fecal-oral.",
        "A colonização do intestino ocorre por mecanismos específicos de adesão.",
        "ETEC produz as toxinas LT e ST, estimulando secreção de água e eletrólitos e causando diarreia aquosa.",
        "EPEC promove lesão attaching and effacing, destruindo microvilosidades sem invadir os enterócitos.",
        "EHEC/STEC produz toxina de Shiga, causando colite hemorrágica e podendo desencadear síndrome hemolítico-urêmica.",
        "EIEC invade enterócitos e produz quadro semelhante à shigelose.",
        "EAEC forma biofilmes aderidos ao epitélio intestinal, favorecendo diarreia persistente.",
        "DAEC promove aderência difusa aos enterócitos, principalmente em crianças pequenas."
      ],

      "Órgãos e células afetados": [
        "Os diferentes patotipos acometem segmentos distintos do trato gastrointestinal.",
        "ETEC e EPEC infectam principalmente enterócitos do intestino delgado.",
        "EHEC/STEC e EIEC acometem predominantemente o cólon.",
        "EAEC pode colonizar intestino delgado e grosso.",
        "A toxina de Shiga produzida pela EHEC pode atingir células endoteliais renais e vasculares, desencadeando síndrome hemolítico-urêmica.",
        "Participam da resposta imune enterócitos, macrófagos, neutrófilos, células dendríticas, células NK, linfócitos T CD4+, linfócitos T CD8+ e plasmócitos produtores de IgA."
      ],

      "Doenças associadas": [
        "Diarreia do viajante (ETEC).",
        "Diarreia infantil (EPEC).",
        "Colite hemorrágica (EHEC/STEC).",
        "Síndrome hemolítico-urêmica.",
        "Disenteria semelhante à shigelose (EIEC).",
        "Diarreia persistente (EAEC)."
      ],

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
        "Consumo recente de carne bovina mal cozida, leite cru ou vegetais contaminados.",
        "Surto de doença transmitida por alimentos.",
        "Coprocultura positiva para Escherichia coli.",
        "PCR para fatores de virulência.",
        "Detecção da toxina de Shiga."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e identificação do patotipo envolvido.",
        "A coprocultura permite o isolamento da Escherichia coli.",
        "A identificação do patotipo depende principalmente da pesquisa dos fatores de virulência por PCR.",
        "Testes imunológicos podem detectar a toxina de Shiga nas cepas EHEC/STEC.",
        "Painéis moleculares para enteropatógenos permitem diagnóstico rápido dos diferentes patotipos.",
        "O diagnóstico definitivo depende da correlação entre apresentação clínica, epidemiologia e mecanismos de virulência identificados."
      ],

      "Achados histológicos": [
        "EPEC: destruição das microvilosidades com lesão attaching and effacing.",
        "ETEC: alterações histológicas discretas da mucosa intestinal.",
        "EHEC/STEC: colite hemorrágica com necrose da mucosa.",
        "EIEC: ulceração e intenso infiltrado inflamatório da mucosa colônica.",
        "EAEC: biofilme aderido ao epitélio intestinal."
      ],

      "Lâminas clássicas": [
        "Lesão attaching and effacing.",
        "Colite hemorrágica.",
        "Biofilme aderido ao epitélio intestinal.",
        "Ulceração da mucosa colônica na EIEC."
      ],

      "Alterações laboratoriais": [
        "Coprocultura positiva: isola Escherichia coli.",
        "PCR para genes de virulência: identifica o patotipo responsável pela infecção.",
        "Detecção da toxina de Shiga: confirma infecção por EHEC/STEC.",
        "Leucócitos fecais: presentes principalmente nas formas invasivas, como EIEC.",
        "Hemácias nas fezes: frequentes na colite hemorrágica causada por EHEC/STEC.",
        "Na síndrome hemolítico-urêmica podem ocorrer anemia hemolítica microangiopática, trombocitopenia e insuficiência renal aguda."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Bacteria_Extracelular.png"
        },
        {
          "tipo": "observacao",
          "texto": "Na EIEC predomina resposta semelhante à das bactérias intracelulares, com maior participação de Th1 e linfócitos T CD8+."
        }
      ],

      "Imunologia detalhada": [
        "Os PAMPs bacterianos são reconhecidos principalmente por TLR4, que detecta o LPS, e por receptores TLR5 (flagelina, quando presente) e NOD1/NOD2 após invasão celular.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α, IL-8 e quimiocinas, promovendo intenso recrutamento de neutrófilos para a mucosa intestinal.",
        "Nas infecções por ETEC e EPEC predomina resposta contra bactérias aderidas ao epitélio, com participação importante de IgA secretora e neutrófilos.",
        "Na EIEC ocorre invasão intracelular dos enterócitos, levando à ativação predominante da resposta Th1, produção de IFN-γ e participação mais intensa dos linfócitos T CD8+.",
        "Nas infecções por EHEC/STEC, a toxina de Shiga promove lesão do endotélio vascular, principalmente renal, desencadeando microangiopatia trombótica responsável pela síndrome hemolítico-urêmica.",
        "Linfócitos Th17 produzem IL-17 e IL-22, intensificando o recrutamento de neutrófilos e fortalecendo a defesa da mucosa intestinal.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG e IgA secretora, reduzindo a colonização intestinal e neutralizando toxinas bacterianas.",
        "O sistema complemento atua principalmente por opsonização via C3b e lise bacteriana, sendo mais importante nas bactérias presentes no lúmen intestinal ou após invasão da mucosa.",
        "A resposta imune varia conforme o mecanismo de patogenicidade de cada patotipo."
      ],

      "Evasão imune": [
        "Cada patotipo utiliza mecanismos próprios para escapar da resposta imune do hospedeiro.",
        "ETEC permanece aderida à superfície intestinal sem invadir os tecidos, reduzindo a exposição ao sistema imune.",
        "EPEC utiliza o sistema de secreção tipo III para injetar proteínas efetoras que reorganizam o citoesqueleto e modulam a resposta inflamatória.",
        "EHEC/STEC produz toxina de Shiga, causando lesão sistêmica sem necessidade de invasão tecidual.",
        "EIEC invade enterócitos e dissemina-se entre células, permanecendo parcialmente protegida da ação dos anticorpos e do complemento.",
        "EAEC forma biofilmes aderidos à mucosa intestinal, dificultando a eliminação mecânica e imunológica.",
        "Plasmídios, bacteriófagos e ilhas de patogenicidade permitem aquisição contínua de novos fatores de virulência.",
        "A elevada diversidade genética limita a proteção cruzada entre diferentes patotipos."
      ],

      "Vigilância": [
        "As infecções por Escherichia coli diarreiogênica fazem parte da vigilância das doenças transmitidas por alimentos e água.",
        "A investigação epidemiológica identifica alimentos contaminados, fontes de infecção e surtos.",
        "A caracterização molecular dos patotipos auxilia no monitoramento epidemiológico.",
        "A vigilância da síndrome hemolítico-urêmica é importante para identificação precoce de surtos por EHEC/STEC."
      ],

      "Prevenção e controle": [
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
        "O tratamento deve ser orientado pelo antibiograma sempre que possível."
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
      "Identificação": [
        "A infecção pelo vírus Zika é uma arbovirose geralmente autolimitada e oligossintomática.",
        "Apresenta grande importância em saúde pública devido à associação com síndrome congênita, microcefalia e complicações neurológicas.",
        "Tornou-se emergência internacional após a epidemia ocorrida nas Américas, especialmente no Brasil, entre 2015 e 2016."
      ],

      "Agente etiológico": [
        "Zikavírus (ZIKV).",
        "Vírus pertencente à família Flaviviridae.",
        "Gênero Flavivirus.",
        "Vírus envelopado de RNA fita simples de polaridade positiva (+ssRNA)."
      ],

      "Características microbiológicas": [
        "Família Flaviviridae.",
        "Gênero Flavivirus.",
        "Vírus envelopado.",
        "RNA fita simples de polaridade positiva.",
        "Capsídeo icosaédrico.",
        "Diâmetro aproximado de 45 nm.",
        "Proteínas estruturais C, prM/M e glicoproteína E.",
        "Replicação citoplasmática.",
        "Duas linhagens principais: africana e asiática, sendo esta predominante nas Américas."
      ],

      "Estruturas importantes": [
        "Glicoproteína E, responsável pela ligação aos receptores celulares e entrada viral.",
        "Proteína prM/M, importante na maturação do vírion.",
        "Proteína C, responsável pela formação do nucleocapsídeo.",
        "Proteínas não estruturais NS1, NS2A, NS2B, NS3, NS4A, NS4B e NS5, fundamentais para replicação viral e evasão imune.",
        "RNA genômico de polaridade positiva."
      ],

      "Principais fatores de virulência": [
        "Glicoproteína E, que promove adesão e entrada nas células do hospedeiro.",
        "Replicação eficiente em células neurais e placentárias.",
        "Neurotropismo fetal.",
        "Capacidade de atravessar a barreira placentária.",
        "Persistência viral em sêmen por semanas a meses.",
        "Proteínas não estruturais que inibem parcialmente a resposta de interferons.",
        "Elevada variabilidade genética característica dos vírus RNA."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela picada da fêmea infectada do mosquito Aedes aegypti.",
        "Também pode ocorrer transmissão pelo Aedes albopictus em algumas regiões.",
        "A transmissão sexual é um importante mecanismo adicional de disseminação.",
        "Pode ocorrer transmissão vertical durante a gestação.",
        "Também são descritas transmissões perinatal, transfusional e laboratorial.",
        "Após a inoculação, o vírus replica-se localmente, dissemina-se pela corrente sanguínea e alcança diversos tecidos, especialmente placenta e sistema nervoso fetal."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial em regiões tropicais e subtropicais.",
        "Grande epidemia nas Américas entre 2015 e 2016.",
        "Predomínio em áreas com circulação de Aedes aegypti.",
        "Gestantes representam o principal grupo de risco devido às complicações fetais.",
        "A maioria das infecções é assintomática.",
        "Coinfecções e reações sorológicas cruzadas com outros flavivírus dificultam o diagnóstico.",
        "Áreas com elevada infestação pelo vetor apresentam maior risco de transmissão."
      ],

      "Ciclo de vida": [
        "A fêmea infectada do mosquito inocula o vírus durante o repasto sanguíneo.",
        "O vírus infecta inicialmente fibroblastos, queratinócitos e células dendríticas da pele.",
        "Após intensa replicação local, ocorre disseminação pela corrente sanguínea (viremia).",
        "O vírus alcança linfonodos, tecidos periféricos e diversos órgãos.",
        "Em gestantes, pode atravessar a barreira placentária e infectar o feto.",
        "No sistema nervoso fetal, infecta células progenitoras neurais e compromete o desenvolvimento cerebral.",
        "Durante novo repasto sanguíneo, o mosquito adquire o vírus de indivíduos virêmicos, reiniciando o ciclo de transmissão."
      ],

      "Patogênese": [
        "A infecção inicia-se após a picada do mosquito infectado.",
        "O vírus replica-se inicialmente em fibroblastos, queratinócitos e células dendríticas da pele.",
        "A disseminação hematogênica permite infecção de linfonodos e diversos tecidos.",
        "Em gestantes, o vírus atravessa a placenta e infecta células progenitoras neurais fetais.",
        "A infecção provoca redução da proliferação neuronal, aumento da apoptose e prejuízo da neurogênese.",
        "O neurotropismo fetal resulta em microcefalia e outras alterações da síndrome congênita do Zika.",
        "Em alguns pacientes ocorre resposta autoimune desencadeando síndrome de Guillain-Barré e outras complicações neurológicas."
      ],

      "Órgãos e células afetados": [
        "O ZIKV infecta principalmente fibroblastos, queratinócitos e células dendríticas da pele durante a infecção inicial.",
        "Também apresenta tropismo por monócitos, macrófagos, células endoteliais e células da placenta.",
        "No feto, infecta preferencialmente células progenitoras neurais do sistema nervoso central.",
        "Pode acometer sistema nervoso periférico, olhos fetais, testículos e trato genital masculino.",
        "As principais células envolvidas na resposta imune incluem macrófagos, células dendríticas, células NK, linfócitos T CD4+, linfócitos T CD8+ e plasmócitos produtores de anticorpos."
      ],

      "Doenças associadas": [
        "Doença pelo vírus Zika.",
        "Síndrome congênita do Zika.",
        "Microcefalia.",
        "Síndrome de Guillain-Barré.",
        "Mielite.",
        "Encefalite.",
        "Neuropatias periféricas.",
        "Malformações oculares congênitas."
      ],

      "Manifestações clínicas": [
        "Aproximadamente 80% das infecções são assintomáticas.",
        "Quando sintomática, a doença caracteriza-se por febre baixa ou ausente.",
        "Exantema maculopapular pruriginoso geralmente representa a manifestação mais característica.",
        "Conjuntivite não purulenta ocorre com frequência.",
        "Artralgia, principalmente de pequenas articulações, e edema periarticular são comuns.",
        "Mialgia, cefaleia e prurido intenso podem acompanhar o quadro clínico.",
        "A doença geralmente apresenta evolução benigna e resolução espontânea em poucos dias.",
        "Complicações neurológicas e fetais constituem as principais manifestações de gravidade."
      ],

      "Achados para suspeita diagnóstica": [
        "Exantema maculopapular pruriginoso.",
        "Febre baixa ou ausente.",
        "Conjuntivite não purulenta.",
        "Artralgia.",
        "Edema periarticular.",
        "Prurido intenso.",
        "Gestante com exantema durante período de transmissão.",
        "Recém-nascido com microcefalia ou outras malformações congênitas.",
        "História de exposição em área com circulação do Aedes.",
        "Síndrome de Guillain-Barré após quadro viral compatível."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos laboratoriais.",
        "RT-PCR em sangue ou urina constitui o principal método durante a fase aguda da infecção.",
        "RT-PCR em líquido amniótico pode ser realizado em situações específicas durante a gestação.",
        "A sorologia IgM torna-se útil após o término da fase de viremia.",
        "O teste de neutralização por redução de placas (PRNT) auxilia na diferenciação entre ZIKV e outros flavivírus.",
        "Ultrassonografia fetal seriada é indicada para acompanhamento de gestantes infectadas.",
        "Avaliação neurológica deve ser realizada quando houver suspeita de complicações do sistema nervoso."
      ],

      "Achados histológicos": [
        "Necrose e apoptose de células progenitoras neurais.",
        "Inflamação placentária crônica.",
        "Calcificações cerebrais fetais.",
        "Redução da espessura cortical.",
        "Gliose.",
        "Alterações degenerativas da placenta."
      ],

      "Lâminas clássicas": [
        "Placenta com inflamação crônica.",
        "Cérebro fetal com redução da espessura cortical.",
        "Calcificações intracranianas.",
        "Perda de células progenitoras neurais."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positivo: confirma infecção durante a fase inicial.",
        "RT-PCR positivo na urina: permanece detectável por período mais prolongado que no sangue.",
        "IgM positiva: sugere infecção recente.",
        "PRNT positivo: confirma infecção e diferencia de outros flavivírus.",
        "Leucopenia discreta: pode ocorrer durante a fase aguda.",
        "Plaquetas geralmente permanecem normais ou discretamente reduzidas.",
        "Reações sorológicas cruzadas com dengue e outros flavivírus podem dificultar a interpretação dos exames."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Arbovirus.png"
        }
      ],

      "Imunologia detalhada": [
        "O RNA viral é reconhecido principalmente por TLR3, TLR7, RIG-I e MDA5 presentes em células dendríticas, macrófagos e células infectadas.",
        "A ativação desses receptores induz intensa produção de interferons do tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, promovendo recrutamento de células inflamatórias para o local da infecção.",
        "Células NK exercem importante papel no controle precoce da infecção por meio da destruição de células infectadas e produção de IFN-γ.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos.",
        "Os linfócitos T CD4+ diferenciam-se principalmente em perfil Th1, produzindo IFN-γ e estimulando a imunidade celular antiviral.",
        "Linfócitos T CD8+ reconhecem peptídeos virais apresentados pelo MHC classe I e eliminam células infectadas por apoptose.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG neutralizante contra a glicoproteína E, reduzindo a viremia e impedindo novas infecções celulares.",
        "A resposta humoral também ativa a via clássica do sistema complemento, contribuindo para neutralização e opsonização viral.",
        "A memória imunológica tende a ser duradoura, embora exista reatividade cruzada com outros flavivírus."
      ],

      "Evasão imune": [
        "As proteínas não estruturais NS1, NS4A, NS4B e NS5 reduzem a produção e a sinalização dos interferons tipo I.",
        "A replicação ocorre em complexos membranosos citoplasmáticos, dificultando o reconhecimento do RNA viral pelos sensores intracelulares.",
        "O vírus replica-se rapidamente em células dendríticas e outros leucócitos antes do desenvolvimento da resposta adaptativa.",
        "A persistência viral em sêmen, placenta e sistema nervoso prolonga o período de eliminação viral.",
        "A infecção das células placentárias favorece a transmissão vertical.",
        "A reação cruzada sorológica com outros flavivírus dificulta o reconhecimento imunológico e o diagnóstico laboratorial.",
        "A elevada variabilidade genética dos vírus RNA favorece adaptação viral.",
        "O neurotropismo permite persistência em tecidos relativamente protegidos da resposta imune."
      ],

      "Vigilância": [
        "A infecção pelo vírus Zika é doença de notificação compulsória em situações definidas pelas autoridades sanitárias.",
        "A vigilância epidemiológica monitora circulação viral, surtos e distribuição do vetor.",
        "Gestantes infectadas devem ser acompanhadas durante toda a gestação.",
        "Recém-nascidos expostos intraútero necessitam acompanhamento clínico e do desenvolvimento neuropsicomotor.",
        "A vigilância entomológica monitora índices de infestação pelo Aedes."
      ],

      "Prevenção e controle": [
        "O controle do Aedes aegypti constitui a principal medida preventiva.",
        "A eliminação de criadouros reduz a densidade do vetor.",
        "Uso de repelentes, telas e roupas compridas diminui o risco de picadas.",
        "Gestantes devem adotar proteção rigorosa contra mosquitos em áreas de transmissão.",
        "O uso de preservativos é recomendado após infecção devido à possibilidade de transmissão sexual.",
        "Triagem de doadores pode ser indicada conforme protocolos vigentes.",
        "A vigilância epidemiológica monitora casos humanos e circulação viral.",
        "Não existe vacina aprovada para uso rotineiro contra o ZIKV."
      ],

      "Tratamento": [
        "Não existe antiviral específico aprovado para infecção pelo ZIKV.",
        "O tratamento é predominantemente de suporte.",
        "Hidratação adequada representa uma das principais medidas terapêuticas.",
        "Paracetamol é indicado para controle da febre e da dor.",
        "Anti-histamínicos podem ser utilizados para alívio do prurido.",
        "Ácido acetilsalicílico e anti-inflamatórios não esteroidais devem ser evitados até exclusão de dengue.",
        "Pacientes com complicações neurológicas necessitam tratamento especializado e suporte multidisciplinar."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência medicamentosa clinicamente relevante, pois não há antivirais específicos aprovados para o tratamento da infecção pelo ZIKV.",
        "A elevada taxa de mutação característica dos vírus RNA representa potencial desafio para o desenvolvimento futuro de antivirais.",
        "Estudos com antivirais e anticorpos monoclonais ainda estão em desenvolvimento.",
        "A principal abordagem permanece baseada na prevenção da infecção e no tratamento de suporte."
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
      "Identificação": [
        "A chikungunya é uma arbovirose caracterizada por febre alta de início súbito e poliartralgia intensa, frequentemente incapacitante.",
        "A principal característica clínica é a persistência da dor articular por meses ou anos em parte dos pacientes.",
        "Embora a fase aguda seja geralmente autolimitada, a doença pode evoluir para artrite inflamatória crônica com importante impacto funcional."
      ],

      "Agente etiológico": [
        "Vírus Chikungunya (CHIKV).",
        "Vírus pertencente à família Togaviridae.",
        "Gênero Alphavirus.",
        "Vírus envelopado de RNA fita simples de polaridade positiva (+ssRNA)."
      ],

      "Características microbiológicas": [
        "Família Togaviridae.",
        "Gênero Alphavirus.",
        "Vírus envelopado.",
        "RNA fita simples de polaridade positiva.",
        "Capsídeo icosaédrico.",
        "Proteínas estruturais C, E1 e E2.",
        "Replicação citoplasmática.",
        "Transmitido principalmente pelos mosquitos Aedes aegypti e Aedes albopictus."
      ],

      "Estruturas importantes": [
        "Glicoproteína E1, responsável pela fusão entre o envelope viral e a membrana celular.",
        "Glicoproteína E2, responsável pela ligação aos receptores celulares.",
        "Proteína C, que forma o nucleocapsídeo.",
        "Proteínas não estruturais nsP1, nsP2, nsP3 e nsP4, essenciais para replicação viral e modulação da resposta imune.",
        "RNA genômico de polaridade positiva."
      ],

      "Principais fatores de virulência": [
        "Elevada replicação viral durante a fase aguda.",
        "Tropismo por fibroblastos, miócitos e células sinoviais.",
        "Persistência de antígenos virais nas articulações.",
        "Intensa resposta inflamatória articular.",
        "Capacidade de induzir inflamação crônica em indivíduos suscetíveis.",
        "Proteínas não estruturais capazes de modular a resposta imune antiviral."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela picada da fêmea infectada dos mosquitos Aedes aegypti e Aedes albopictus.",
        "Durante o repasto sanguíneo, o mosquito inocula o vírus na pele do hospedeiro.",
        "Após a inoculação, o vírus replica-se localmente, dissemina-se pela corrente sanguínea e alcança músculos, articulações e outros tecidos.",
        "A transmissão vertical pode ocorrer principalmente quando a mãe apresenta viremia no período próximo ao parto.",
        "Casos ocasionais de transmissão por transfusão e acidentes laboratoriais já foram descritos."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial em regiões tropicais e subtropicais.",
        "Transmitido principalmente por Aedes aegypti e Aedes albopictus.",
        "Importante causa de epidemias urbanas.",
        "Idosos apresentam maior risco de evolução para formas crônicas.",
        "Doença reumática prévia aumenta o risco de artrite persistente.",
        "Mulheres apresentam maior frequência de sintomas articulares crônicos.",
        "Coinfecção com dengue e Zika pode ocorrer em áreas endêmicas.",
        "Áreas com elevada infestação pelo vetor apresentam maior risco de transmissão."
      ],

      "Ciclo de vida": [
        "A fêmea infectada do mosquito inocula o vírus durante o repasto sanguíneo.",
        "O vírus infecta inicialmente fibroblastos, queratinócitos e células dendríticas da pele.",
        "Após intensa replicação local, ocorre disseminação hematogênica (viremia).",
        "O vírus alcança músculos, tendões, ligamentos e articulações.",
        "Fibroblastos, macrófagos, monócitos e células sinoviais tornam-se importantes sítios de replicação viral.",
        "Em parte dos pacientes ocorre persistência de RNA viral e antígenos nas articulações, favorecendo inflamação prolongada.",
        "Durante novo repasto sanguíneo, o mosquito adquire o vírus de indivíduos virêmicos, reiniciando o ciclo de transmissão."
      ],

      "Patogênese": [
        "A infecção inicia-se após a picada do mosquito infectado.",
        "O vírus replica-se inicialmente em fibroblastos e células dendríticas da pele.",
        "A viremia permite disseminação para músculos, articulações e outros tecidos.",
        "Fibroblastos, macrófagos e células sinoviais tornam-se importantes sítios de infecção.",
        "A intensa produção de citocinas inflamatórias desencadeia sinovite, edema periarticular e poliartralgia intensa.",
        "Em parte dos pacientes ocorre persistência de antígenos virais e ativação contínua de macrófagos nas articulações.",
        "A resposta inflamatória prolongada explica a artralgia e a artrite crônicas observadas após a fase aguda."
      ],

      "Órgãos e células afetados": [
        "O CHIKV infecta principalmente fibroblastos da pele, células dendríticas e macrófagos durante a fase inicial.",
        "Também apresenta tropismo por monócitos, miócitos, células sinoviais, tendões, ligamentos e músculos esqueléticos.",
        "Pode acometer fígado, olhos e, ocasionalmente, sistema nervoso central.",
        "As principais células envolvidas na resposta imune incluem macrófagos, células dendríticas, células NK, linfócitos T CD4+, linfócitos T CD8+ e plasmócitos produtores de anticorpos."
      ],

      "Doenças associadas": [
        "Febre Chikungunya.",
        "Artrite crônica pós-chikungunya.",
        "Tenossinovite.",
        "Síndrome de Guillain-Barré.",
        "Encefalite.",
        "Meningite.",
        "Miocardite.",
        "Uveíte.",
        "Hepatite."
      ],

      "Manifestações clínicas": [
        "Após incubação de dois a sete dias, ocorre febre alta de início súbito.",
        "Poliartralgia intensa e simétrica acomete principalmente mãos, punhos, tornozelos e pés.",
        "Artrite e edema articular são frequentes.",
        "Mialgia, cefaleia e fadiga acompanham grande parte dos casos.",
        "Exantema maculopapular e conjuntivite podem ocorrer durante a fase aguda.",
        "A maioria dos pacientes melhora em uma a duas semanas.",
        "Parte dos indivíduos evolui com artralgia ou artrite persistente por meses ou anos.",
        "As formas crônicas podem causar importante limitação funcional e redução da qualidade de vida."
      ],

      "Achados para suspeita diagnóstica": [
        "Febre alta de início súbito.",
        "Poliartralgia intensa e incapacitante.",
        "Artrite simétrica.",
        "Edema articular.",
        "Rigidez matinal.",
        "Exantema maculopapular.",
        "História de exposição ao Aedes.",
        "Persistência de dor articular após resolução da febre.",
        "RT-PCR positivo para CHIKV.",
        "Sorologia IgM positiva."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos laboratoriais.",
        "RT-PCR constitui o principal método diagnóstico durante a fase de viremia, na primeira semana de sintomas.",
        "Sorologia IgM torna-se útil após o quinto dia de doença.",
        "Sorologia IgG confirma infecção pregressa ou fase tardia.",
        "O isolamento viral permanece restrito a laboratórios especializados.",
        "O diagnóstico diferencial deve ser realizado principalmente com dengue, Zika e outras arboviroses.",
        "Pacientes com artrite persistente podem necessitar avaliação reumatológica complementar."
      ],

      "Achados histológicos": [
        "Sinovite crônica.",
        "Infiltrado inflamatório linfomononuclear.",
        "Edema da membrana sinovial.",
        "Inflamação perivascular.",
        "Persistência de macrófagos ativados na sinóvia.",
        "Hiperplasia discreta da membrana sinovial."
      ],

      "Lâminas clássicas": [
        "Sinóvia com infiltrado inflamatório crônico.",
        "Edema da membrana sinovial.",
        "Sinovite linfomononuclear.",
        "Inflamação periarticular."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positivo: confirma infecção durante a fase aguda.",
        "IgM positiva: indica infecção recente.",
        "IgG positiva: evidencia infecção prévia ou fase tardia.",
        "Leucopenia discreta: frequente durante a fase aguda.",
        "Linfopenia: pode ocorrer nos primeiros dias da doença.",
        "PCR e VHS elevados: refletem intensa inflamação articular.",
        "Elevação discreta das transaminases: pode acompanhar a infecção.",
        "Plaquetas geralmente permanecem normais ou discretamente reduzidas."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Arbovirus.png"
        }
      ],

      "Imunologia detalhada": [
        "O RNA viral é reconhecido principalmente por TLR3, TLR7, RIG-I e MDA5 presentes em células dendríticas, macrófagos e células infectadas.",
        "A ativação desses receptores induz intensa produção de interferons do tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α, IL-12, IL-17, GM-CSF e diversas quimiocinas, promovendo intenso recrutamento de células inflamatórias para músculos e articulações.",
        "Células NK exercem importante papel no controle precoce da infecção por meio da destruição de células infectadas e produção de IFN-γ.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos.",
        "Os linfócitos T CD4+ diferenciam-se predominantemente em perfil Th1, produzindo IFN-γ e estimulando a imunidade celular antiviral.",
        "Linfócitos T CD8+ eliminam células infectadas por apoptose, reduzindo progressivamente a carga viral.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG neutralizante contra as glicoproteínas E1 e E2, conferindo proteção duradoura contra reinfecção.",
        "A persistência de macrófagos ativados e de antígenos virais nas articulações mantém produção contínua de IL-6, IL-17 e GM-CSF, contribuindo para artralgia e artrite crônicas.",
        "A resposta humoral também ativa a via clássica do sistema complemento, contribuindo para neutralização e opsonização viral."
      ],

      "Evasão imune": [
        "As proteínas não estruturais do CHIKV reduzem a produção e a sinalização dos interferons tipo I.",
        "A replicação ocorre em complexos citoplasmáticos que dificultam o reconhecimento do RNA viral pelos sensores intracelulares.",
        "O vírus infecta monócitos, macrófagos e fibroblastos, favorecendo disseminação para músculos e articulações.",
        "A persistência de RNA viral e antígenos nas articulações mantém a ativação inflamatória por meses ou anos.",
        "A infecção de fibroblastos e células sinoviais dificulta a eliminação completa do vírus dos tecidos articulares.",
        "A resposta inflamatória prolongada torna-se responsável por grande parte da lesão articular, mesmo após redução importante da carga viral.",
        "A elevada taxa de mutação característica dos vírus RNA favorece adaptação viral, embora exista apenas um sorotipo de importância clínica.",
        "A persistência da resposta inflamatória contribui mais para a doença crônica do que a replicação viral ativa."
      ],

      "Vigilância": [
        "A chikungunya é doença de notificação compulsória.",
        "A vigilância epidemiológica monitora circulação viral, surtos e distribuição do vetor.",
        "O monitoramento entomológico acompanha os índices de infestação por Aedes aegypti e Aedes albopictus.",
        "A investigação dos casos permite identificação precoce de surtos e adoção de medidas de controle.",
        "Pacientes com manifestações crônicas podem necessitar acompanhamento prolongado."
      ],

      "Prevenção e controle": [
        "O controle do Aedes aegypti e do Aedes albopictus constitui a principal medida preventiva.",
        "A eliminação de criadouros reduz significativamente a população do vetor.",
        "Uso de repelentes, telas e roupas compridas diminui o risco de picadas.",
        "Idosos e gestantes devem receber proteção especial durante surtos.",
        "Pacientes devem evitar novas picadas durante a fase de viremia para reduzir a transmissão ao vetor.",
        "A vigilância epidemiológica monitora circulação viral e ocorrência de surtos.",
        "Existem vacinas aprovadas em alguns países para grupos específicos, porém ainda não fazem parte da vacinação rotineira no Brasil."
      ],

      "Tratamento": [
        "Não existe antiviral específico aprovado para chikungunya.",
        "O tratamento é predominantemente de suporte.",
        "Hidratação adequada e repouso são recomendados durante a fase aguda.",
        "Paracetamol ou dipirona são utilizados para controle da febre e da dor.",
        "Anti-inflamatórios não esteroidais podem ser utilizados somente após exclusão de dengue.",
        "Pacientes com artrite persistente podem necessitar fisioterapia, corticosteroides ou drogas modificadoras do curso da doença, como metotrexato, sob acompanhamento especializado.",
        "A reabilitação física é fundamental para recuperação funcional dos pacientes com comprometimento articular prolongado."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência medicamentosa clinicamente relevante, pois não há antivirais específicos aprovados para tratamento da chikungunya.",
        "A elevada taxa de mutação dos vírus RNA representa potencial desafio para o desenvolvimento futuro de antivirais.",
        "Estudos com antivirais e anticorpos monoclonais ainda estão em desenvolvimento.",
        "A principal estratégia terapêutica permanece baseada em tratamento sintomático, controle da inflamação articular e reabilitação."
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
      "Identificação": [
        "A febre do Oropouche é uma arbovirose causada pelo vírus Oropouche (OROV), caracterizada por febre alta de início súbito, cefaleia intensa, mialgia e artralgia.",
        "A doença geralmente apresenta evolução autolimitada, porém destaca-se pela frequente recorrência dos sintomas após aparente recuperação e, mais raramente, por complicações neurológicas como meningite e encefalite.",
        "Nas áreas endêmicas deve sempre ser considerada no diagnóstico diferencial de outras arboviroses, especialmente dengue, chikungunya e Zika."
      ],

      "Agente etiológico": [
        "Família Peribunyaviridae.",
        "Gênero Orthobunyavirus.",
        "Vírus Oropouche (OROV).",
        "Vírus RNA fita simples de polaridade negativa (ssRNA−).",
        "Genoma segmentado em três segmentos (L, M e S)."
      ],

      "Características microbiológicas": [
        "Vírus envelopado.",
        "RNA fita simples de polaridade negativa (ssRNA−).",
        "Genoma segmentado em três segmentos (L, M e S).",
        "Replicação exclusivamente citoplasmática.",
        "Necessita da RNA polimerase viral para iniciar a transcrição.",
        "Possui glicoproteínas de envelope responsáveis pela entrada celular.",
        "O genoma segmentado permite rearranjos genéticos (reassortment) entre cepas.",
        "Pertence ao grupo dos Orthobunyavirus."
      ],

      "Estruturas importantes": [
        "Envelope lipídico.",
        "Glicoproteínas Gn e Gc.",
        "Nucleoproteína (N).",
        "RNA polimerase viral (proteína L).",
        "Segmentos genômicos L, M e S."
      ],

      "Principais fatores de virulência": [
        "Elevada capacidade de replicação durante a fase aguda.",
        "Disseminação hematogênica rápida após a infecção.",
        "Capacidade de infectar células do sistema imune e do endotélio vascular.",
        "Produção de intensa resposta inflamatória mediada por citocinas.",
        "Capacidade de acometer o sistema nervoso central em parte dos pacientes.",
        "Recorrência clínica após aparente recuperação.",
        "Rearranjos genéticos favorecidos pelo genoma segmentado."
      ],

      "Formas de infecção": [
        "Transmissão principalmente pela picada do maruim (Culicoides paraensis), principal vetor urbano.",
        "Em ambiente silvestre também pode envolver diferentes espécies de mosquitos e reservatórios vertebrados.",
        "Após a inoculação pelo vetor, o vírus replica-se na pele e dissemina-se pela corrente sanguínea.",
        "Não há evidências consistentes de transmissão sustentada entre humanos."
      ],

      "Epidemiologia e fatores de risco": [
        "Endêmica da região Amazônica.",
        "Casos vêm aumentando em outras regiões do Brasil.",
        "Maior incidência em áreas tropicais, florestais e periurbanas.",
        "Surtos relacionados aos períodos chuvosos e maior densidade vetorial.",
        "Exposição ocupacional em áreas rurais ou de mata aumenta o risco.",
        "Populações sem imunidade prévia apresentam maior suscetibilidade.",
        "Grande parte da população permanece suscetível devido à ausência de vacina."
      ],

      "Ciclo de vida": [
        "O maruim infectado inocula o vírus durante o repasto sanguíneo.",
        "O vírus infecta inicialmente fibroblastos, queratinócitos e células dendríticas da pele.",
        "Ocorre intensa replicação citoplasmática nas células infectadas.",
        "As partículas virais alcançam os linfonodos regionais e posteriormente a circulação sanguínea.",
        "A viremia permite disseminação para músculos, articulações, fígado e outros tecidos.",
        "Em alguns pacientes ocorre invasão do sistema nervoso central.",
        "Outro vetor adquire o vírus ao alimentar-se de indivíduo virêmico, reiniciando o ciclo."
      ],

      "Patogênese": [
        "A infecção inicia-se após a inoculação do vírus pelo vetor durante o repasto sanguíneo.",
        "O vírus replica-se inicialmente nas células da pele e dissemina-se rapidamente pela corrente sanguínea.",
        "A infecção de monócitos, macrófagos, fibroblastos e células endoteliais desencadeia intensa produção de citocinas inflamatórias.",
        "A resposta inflamatória sistêmica é responsável pela febre alta, cefaleia, mialgia e artralgia.",
        "Em parte dos pacientes ocorre invasão do sistema nervoso central, produzindo meningite ou encefalite.",
        "A recorrência dos sintomas provavelmente decorre da persistência da resposta inflamatória após redução da carga viral.",
        "Grande parte da lesão tecidual resulta da resposta imunológica do hospedeiro mais do que do efeito citopático direto do vírus."
      ],

      "Órgãos e células afetados": [
        "A infecção inicia-se na pele, envolvendo fibroblastos, queratinócitos e células dendríticas.",
        "Após a viremia podem ser acometidos músculos, articulações, fígado, endotélio vascular, linfonodos e sistema nervoso central.",
        "Os principais alvos celulares incluem fibroblastos, monócitos, macrófagos, células endoteliais, hepatócitos, neurônios e células da glia.",
        "As principais células da resposta imune são macrófagos, células dendríticas, células NK, linfócitos T CD8+, linfócitos T CD4+ e linfócitos B produtores de anticorpos neutralizantes."
      ],

      "Doenças associadas": [
        "Febre do Oropouche.",
        "Síndrome febril aguda.",
        "Meningite asséptica.",
        "Encefalite.",
        "Meningoencefalite.",
        "Recorrência clínica da febre do Oropouche."
      ],

      "Manifestações clínicas": [
        "Após incubação de quatro a oito dias ocorre febre alta de início súbito.",
        "Cefaleia intensa, dor retro-orbitária, mialgia e artralgia constituem as manifestações mais frequentes.",
        "Calafrios, prostração, náuseas, vômitos e tontura são comuns durante a fase aguda.",
        "Fotofobia pode estar presente em parte dos pacientes.",
        "Exantema maculopapular ocorre em uma parcela dos casos.",
        "Entre 30% e 60% dos pacientes apresentam recorrência dos sintomas uma a duas semanas após melhora inicial.",
        "Casos graves podem evoluir com meningite, encefalite ou meningoencefalite.",
        "A maioria das infecções apresenta evolução benigna e autolimitada."
      ],

      "Achados para suspeita diagnóstica": [
        "Síndrome febril aguda em indivíduo procedente de área com circulação do OROV.",
        "Febre alta de início súbito associada à cefaleia intensa, mialgia e artralgia.",
        "Dor retro-orbitária e fotofobia.",
        "Recorrência dos sintomas uma a duas semanas após melhora inicial.",
        "Exantema maculopapular durante a fase aguda.",
        "História de exposição a picadas de maruim (Culicoides paraensis).",
        "Quadro semelhante a dengue, chikungunya ou Zika com testes negativos para essas arboviroses.",
        "RT-PCR positivo para OROV.",
        "Sorologia IgM positiva.",
        "Líquor com pleocitose linfocitária nos casos de acometimento neurológico."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, epidemiologia e métodos laboratoriais.",
        "A RT-PCR constitui o método de escolha durante a fase aguda por detectar o RNA viral no sangue ou em outros materiais clínicos.",
        "A sorologia para IgM torna-se útil após os primeiros dias de doença.",
        "A sorologia IgG auxilia na confirmação de infecção tardia ou pregressa.",
        "O isolamento viral permanece restrito a laboratórios de referência.",
        "Nos casos neurológicos, RT-PCR e sorologia podem ser realizados no líquor.",
        "O diagnóstico diferencial deve ser realizado principalmente com dengue, chikungunya, Zika, Mayaro e outras arboviroses."
      ],

      "Achados histológicos": [
        "Infiltrado inflamatório mononuclear perivascular.",
        "Edema intersticial.",
        "Congestão vascular.",
        "Inflamação mononuclear em múltiplos tecidos.",
        "Meningite linfocitária nos casos com acometimento do sistema nervoso central.",
        "Alterações histológicas geralmente inespecíficas, compatíveis com infecção viral."
      ],

      "Lâminas clássicas": [
        "Tecido com infiltrado inflamatório mononuclear perivascular.",
        "Edema intersticial.",
        "Meningite linfocitária.",
        "Inflamação mononuclear em tecidos acometidos."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positivo: confirma infecção durante a fase de viremia.",
        "IgM positiva: indica infecção recente.",
        "IgG positiva: evidencia infecção prévia ou fase tardia.",
        "Leucopenia discreta: frequente durante a fase aguda.",
        "Linfopenia: pode ocorrer nos primeiros dias da infecção.",
        "PCR discretamente elevada: reflete resposta inflamatória sistêmica.",
        "Plaquetas geralmente normais ou discretamente reduzidas.",
        "Líquor com pleocitose linfocitária: observado nos casos de meningite ou encefalite."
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

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Arbovirus.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por receptores da imunidade inata, principalmente TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral.",
        "A ativação desses receptores induz intensa produção de interferons do tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas e limitando a replicação viral.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e quimiocinas, promovendo intenso recrutamento de células inflamatórias para os tecidos infectados.",
        "Células NK participam do controle precoce da infecção destruindo células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ eliminam células infectadas por apoptose, reduzindo progressivamente a carga viral.",
        "Os linfócitos T CD4+, predominantemente do perfil Th1, produzem IFN-γ e potencializam a atividade dos macrófagos e dos linfócitos T CD8+.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG neutralizante contra as glicoproteínas virais, reduzindo a viremia e conferindo proteção após a infecção.",
        "Após a resolução permanecem linfócitos B e T de memória, proporcionando proteção duradoura contra o OROV.",
        "Grande parte das manifestações clínicas resulta da intensa resposta inflamatória do hospedeiro e não apenas da replicação viral."
      ],

      "Evasão imune": [
        "Proteínas não estruturais do OROV reduzem a produção e a sinalização dos interferons do tipo I, retardando a resposta antiviral inicial.",
        "A replicação citoplasmática dificulta parcialmente o reconhecimento do RNA viral pelos sensores intracelulares.",
        "A rápida viremia permite ampla disseminação antes da ativação completa da resposta adaptativa.",
        "A infecção de monócitos e macrófagos favorece disseminação para diferentes tecidos.",
        "A capacidade de atingir o sistema nervoso central contribui para formas neurológicas da doença.",
        "O genoma segmentado favorece rearranjos genéticos (reassortment), aumentando a variabilidade viral.",
        "A recorrência clínica parece estar relacionada principalmente à persistência da resposta inflamatória após a redução da carga viral."
      ],

      "Vigilância": [
        "A febre do Oropouche integra a vigilância das arboviroses emergentes.",
        "A notificação dos casos permite identificar precocemente surtos e expansão geográfica da doença.",
        "A vigilância epidemiológica monitora circulação viral, distribuição dos vetores e ocorrência de casos neurológicos.",
        "A caracterização molecular das cepas circulantes auxilia no monitoramento epidemiológico e na identificação de rearranjos genéticos."
      ],

      "Prevenção e controle": [
        "O controle dos vetores, principalmente do maruim (Culicoides paraensis), constitui a principal medida preventiva.",
        "Uso de repelentes, roupas compridas, telas e mosquiteiros reduz o risco de infecção.",
        "A redução dos criadouros e o manejo ambiental diminuem a densidade vetorial.",
        "A proteção individual é recomendada durante atividades em áreas endêmicas.",
        "A vigilância epidemiológica permite adoção precoce de medidas de controle durante surtos.",
        "Não existe vacina disponível para uso humano."
      ],

      "Tratamento": [
        "O tratamento é predominantemente de suporte.",
        "Hidratação adequada, repouso e controle da febre constituem as principais medidas terapêuticas.",
        "Paracetamol ou dipirona podem ser utilizados para controle da febre e da dor.",
        "Não existem antivirais específicos aprovados para tratamento da febre do Oropouche.",
        "Casos neurológicos necessitam internação, monitorização e tratamento de suporte conforme a complicação apresentada.",
        "O acompanhamento clínico é recomendado devido à possibilidade de recorrência dos sintomas."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência medicamentosa clinicamente relevante, pois não há antivirais específicos aprovados para o tratamento da febre do Oropouche.",
        "A elevada variabilidade genética decorrente do genoma segmentado representa potencial desafio para o desenvolvimento futuro de antivirais.",
        "Estudos envolvendo antivirais específicos ainda estão em desenvolvimento.",
        "A principal abordagem terapêutica permanece baseada em medidas de suporte clínico."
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
      "Identificação": [
        "A dengue é uma arbovirose causada pelo vírus da dengue (DENV) e representa a arbovirose de maior importância nas regiões tropicais e subtropicais do mundo.",
        "Caracteriza-se por febre alta de início súbito, cefaleia intensa, dor retro-orbitária, mialgia, artralgia e exantema, podendo evoluir para formas graves com extravasamento plasmático, choque e hemorragias.",
        "A infecção por um dos quatro sorotipos confere imunidade permanente apenas contra o sorotipo infectante, sendo a infecção secundária por sorotipo diferente o principal fator de risco para dengue grave devido ao fenômeno de amplificação dependente de anticorpos (ADE)."
      ],

      "Agente etiológico": [
        "Família Flaviviridae, gênero Flavivirus.",
        "Vírus da dengue (DENV).",
        "Quatro sorotipos antigenicamente distintos: DENV-1, DENV-2, DENV-3 e DENV-4."
      ],

      "Características microbiológicas": [
        "Vírus RNA fita simples de sentido positivo (ssRNA+).",
        "Vírus envelopado.",
        "Capsídeo icosaédrico.",
        "Replicação exclusivamente citoplasmática.",
        "RNA viral atua diretamente como mRNA após entrar na célula.",
        "Família Flaviviridae.",
        "Gênero Flavivirus.",
        "Quatro sorotipos antigenicamente distintos.",
        "Baixa estabilidade ambiental devido ao envelope lipídico.",
        "Transmitido principalmente pelos mosquitos Aedes aegypti e Aedes albopictus."
      ],

      "Estruturas importantes": [
        "Proteína C, responsável pela formação do capsídeo viral.",
        "Proteína prM/M, importante para montagem e maturação das partículas virais.",
        "Glicoproteína E, responsável pela ligação aos receptores celulares, fusão de membranas e principal alvo dos anticorpos neutralizantes.",
        "Proteína NS1, secretada durante a infecção, envolvida na ativação do complemento, lesão endotelial e utilizada como marcador diagnóstico.",
        "Proteínas não estruturais NS2A, NS2B, NS3, NS4A, NS4B e NS5, responsáveis pela replicação viral e modulação da resposta imune."
      ],

      "Principais fatores de virulência": [
        "A glicoproteína E promove adesão aos receptores celulares e entrada do vírus na célula.",
        "A proteína NS1 contribui para disfunção endotelial, ativação do complemento e aumento da permeabilidade vascular.",
        "Capacidade de infectar monócitos, macrófagos e células dendríticas, favorecendo ampla disseminação viral.",
        "Fenômeno de amplificação dependente de anticorpos (ADE), responsável pelo aumento da replicação viral durante infecções secundárias por sorotipos diferentes.",
        "Produção intensa de citocinas inflamatórias, contribuindo para a síndrome de extravasamento capilar.",
        "Elevada capacidade replicativa durante a fase de viremia."
      ],

      "Formas de infecção": [
        "A transmissão ocorre principalmente pela picada da fêmea infectada do Aedes aegypti.",
        "O Aedes albopictus também pode atuar como vetor em diversas regiões.",
        "O mosquito adquire o vírus ao alimentar-se de indivíduos durante a fase de viremia.",
        "Após período de incubação extrínseca no mosquito, o vírus alcança as glândulas salivares e passa a ser transmitido para novos hospedeiros.",
        "Transmissão vertical, transfusional e por transplantes é rara, porém descrita."
      ],

      "Epidemiologia e fatores de risco": [
        "Distribuição mundial em regiões tropicais e subtropicais.",
        "Elevada incidência no Brasil com epidemias recorrentes.",
        "Circulação simultânea dos quatro sorotipos.",
        "Áreas urbanas com intensa infestação por Aedes aegypti apresentam maior transmissão.",
        "Infecção prévia por sorotipo diferente aumenta significativamente o risco de dengue grave.",
        "Idosos apresentam maior risco de complicações.",
        "Gestantes apresentam maior risco de evolução desfavorável.",
        "Doenças crônicas aumentam o risco de formas graves.",
        "Alta densidade vetorial favorece epidemias."
      ],

      "Ciclo de vida": [
        "A fêmea infectada do Aedes inocula o vírus durante o repasto sanguíneo.",
        "O vírus infecta inicialmente células dendríticas, monócitos e macrófagos presentes na pele.",
        "Após intensa replicação local ocorre disseminação para linfonodos regionais.",
        "Desenvolve-se viremia com disseminação sistêmica para diversos órgãos.",
        "O vírus infecta principalmente monócitos, macrófagos, células dendríticas, hepatócitos e células endoteliais.",
        "Novas partículas virais são produzidas no citoplasma e liberadas por exocitose.",
        "Outro mosquito torna-se infectado ao alimentar-se de indivíduo virêmico.",
        "No mosquito, o vírus replica-se inicialmente no intestino médio, dissemina-se pela hemolinfa e alcança as glândulas salivares, tornando o vetor capaz de transmitir a infecção."
      ],

      "Patogênese": [
        "A infecção inicia-se após inoculação viral durante a picada do mosquito.",
        "O vírus replica-se inicialmente em células dendríticas e monócitos da pele.",
        "A viremia promove disseminação para tecidos ricos em células do sistema mononuclear fagocítico.",
        "A infecção de monócitos, macrófagos e células dendríticas desencadeia intensa resposta inflamatória.",
        "Citocinas pró-inflamatórias e mediadores vasoativos aumentam a permeabilidade vascular.",
        "A proteína NS1 contribui diretamente para lesão endotelial e ativação do sistema complemento.",
        "O extravasamento plasmático provoca hemoconcentração, hipotensão e choque nas formas graves.",
        "A trombocitopenia, alterações da coagulação e lesão endotelial favorecem manifestações hemorrágicas.",
        "Na infecção secundária por sorotipo diferente, o fenômeno ADE aumenta a entrada viral em células com receptores Fcγ, intensificando a replicação viral e a resposta inflamatória."
      ],

      "Órgãos e células afetados": [
        "A infecção inicia-se na pele e nos linfonodos regionais.",
        "Após a viremia podem ser acometidos fígado, baço, medula óssea, endotélio vascular, coração, rins e sistema nervoso central, principalmente nas formas graves.",
        "Os principais alvos celulares incluem células dendríticas, monócitos, macrófagos, hepatócitos, células endoteliais e megacariócitos.",
        "As principais células da resposta imune são macrófagos, células dendríticas, células NK, linfócitos T CD8+, linfócitos T CD4+ e linfócitos B produtores de anticorpos neutralizantes."
      ],

      "Doenças associadas": [
        "Dengue clássica.",
        "Dengue com sinais de alarme.",
        "Dengue grave.",
        "Síndrome do choque da dengue.",
        "Síndrome hemorrágica da dengue.",
        "Miocardite.",
        "Encefalite.",
        "Hepatite.",
        "Insuficiência renal aguda."
      ],

      "Manifestações clínicas": [
        "Após período de incubação de quatro a dez dias, inicia-se febre alta de início súbito acompanhada de cefaleia intensa, dor retro-orbitária, mialgia, artralgia e prostração.",
        "Exantema maculopapular, náuseas, vômitos e fadiga são manifestações frequentes durante a fase febril.",
        "A dor muscular intensa caracteriza a chamada 'febre quebra-ossos'.",
        "A fase crítica ocorre geralmente entre o terceiro e o sétimo dia de doença, coincidindo com a queda da febre.",
        "Nesse período podem surgir dor abdominal intensa, vômitos persistentes, hepatomegalia, sangramento de mucosas e sinais de extravasamento plasmático.",
        "Nas formas graves desenvolvem-se hemoconcentração, choque hipovolêmico, hemorragias, insuficiência de múltiplos órgãos e óbito.",
        "A maioria dos pacientes evolui para recuperação completa durante a fase de convalescença, com reabsorção gradual do líquido extravasado."
      ],

      "Achados para suspeita diagnóstica": [
        "Febre alta de início súbito em indivíduo residente ou procedente de área com transmissão de dengue.",
        "Dor retro-orbitária, mialgia intensa, artralgia e exantema.",
        "Sinais de alarme, como dor abdominal intensa, vômitos persistentes, sangramento de mucosas, hepatomegalia e letargia.",
        "Hemoconcentração associada à queda progressiva das plaquetas.",
        "Leucopenia durante a fase febril.",
        "Teste do laço positivo.",
        "Detecção do antígeno NS1 nos primeiros dias da doença.",
        "História de exposição ao Aedes aegypti ou Aedes albopictus.",
        "Infecção prévia por dengue aumentando a suspeita de dengue grave.",
        "Choque ou extravasamento plasmático durante a fase crítica."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, dados epidemiológicos e exames laboratoriais.",
        "O teste para detecção do antígeno NS1 apresenta maior sensibilidade durante os primeiros cinco dias de sintomas.",
        "A RT-PCR constitui o método de maior sensibilidade para confirmação durante a fase de viremia e permite identificar o sorotipo viral.",
        "A sorologia IgM torna-se detectável geralmente após o quinto dia de doença.",
        "A sorologia IgG auxilia na identificação de infecção prévia e na diferenciação entre infecção primária e secundária.",
        "Hemograma seriado com avaliação do hematócrito e da contagem de plaquetas é fundamental para estratificação da gravidade.",
        "Os critérios clínicos da Organização Mundial da Saúde e do Ministério da Saúde orientam a classificação em dengue sem sinais de alarme, com sinais de alarme e dengue grave."
      ],

      "Achados histológicos": [
        "Edema perivascular decorrente do aumento da permeabilidade capilar.",
        "Congestão vascular difusa.",
        "Necrose hepatocelular focal.",
        "Infiltrado inflamatório mononuclear discreto.",
        "Hemorragias em diferentes tecidos.",
        "Edema intersticial em múltiplos órgãos nas formas graves."
      ],

      "Lâminas clássicas": [
        "Fígado com necrose hepatocelular focal e infiltrado mononuclear.",
        "Congestão vascular e edema perivascular.",
        "Hemorragias perivasculares.",
        "Baço com hiperplasia do sistema mononuclear fagocítico.",
        "Medula óssea com hipoplasia transitória."
      ],

      "Alterações laboratoriais": [
        "Leucopenia: resulta da supressão transitória da medula óssea e do consumo periférico de leucócitos.",
        "Linfopenia inicial: comum durante a fase febril.",
        "Plaquetopenia: decorre da redução da produção medular, destruição imunomediada e consumo periférico.",
        "Hemoconcentração (hematócrito elevado): indica extravasamento plasmático e constitui importante marcador de gravidade.",
        "Elevação de AST e ALT: reflete acometimento hepático.",
        "Hipoalbuminemia: consequência da perda plasmática nas formas graves.",
        "NS1 positivo: evidencia circulação da proteína viral durante a fase inicial da doença.",
        "RT-PCR positivo: confirma a presença do RNA viral.",
        "IgM e IgG positivas: variam conforme a fase clínica e o tipo de infecção (primária ou secundária)."
      ],

      "Complicações": [
        "Extravasamento plasmático grave.",
        "Choque por dengue.",
        "Hemorragias graves.",
        "Coagulação intravascular disseminada.",
        "Insuficiência hepática.",
        "Miocardite.",
        "Encefalite.",
        "Insuficiência renal aguda.",
        "Falência múltipla de órgãos.",
        "Óbito."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Virus_Citoplasmatico.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por receptores da imunidade inata, principalmente TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral.",
        "A ativação desses receptores induz intensa produção de interferons do tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas e reduzindo a replicação viral.",
        "Macrófagos e células dendríticas produzem IL-1β, IL-6, TNF-α e diversas quimiocinas, recrutando células inflamatórias para os tecidos infectados.",
        "Células NK eliminam precocemente células infectadas antes do estabelecimento da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos regionais.",
        "Os linfócitos T CD8+ destroem células infectadas por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+, principalmente com perfil Th1, produzem IFN-γ e amplificam a resposta antiviral celular.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG neutralizante contra o sorotipo infectante.",
        "Na infecção secundária por sorotipo diferente, anticorpos não neutralizantes podem promover amplificação dependente de anticorpos (ADE), facilitando a entrada viral em monócitos e macrófagos através dos receptores Fcγ.",
        "A intensa produção de citocinas, associada à ação da proteína NS1 sobre o endotélio e o complemento, promove aumento da permeabilidade vascular, extravasamento plasmático e choque nas formas graves.",
        "Após a resolução da infecção permanecem linfócitos B e T de memória, conferindo proteção duradoura apenas contra o sorotipo infectante."
      ],

      "Evasão imune": [
        "As proteínas não estruturais do DENV inibem a produção e a sinalização dos interferons tipo I, reduzindo a resposta antiviral inicial.",
        "A proteína NS1 interfere na ativação do sistema complemento e contribui para lesão endotelial.",
        "A replicação em monócitos, macrófagos e células dendríticas favorece disseminação sistêmica do vírus.",
        "O fenômeno de amplificação dependente de anticorpos (ADE) aumenta a infecção de células portadoras de receptores Fcγ durante infecções secundárias.",
        "A elevada variabilidade antigênica entre os quatro sorotipos permite reinfecções ao longo da vida.",
        "A rápida replicação viral produz elevada carga viral antes do desenvolvimento completo da resposta adaptativa.",
        "Grande parte da lesão tecidual resulta da intensa resposta inflamatória do hospedeiro, e não apenas do efeito citopático viral."
      ],

      "Vigilância": [
        "A dengue é doença de notificação compulsória.",
        "A vigilância epidemiológica monitora incidência, circulação dos sorotipos e ocorrência de surtos e epidemias.",
        "A vigilância laboratorial acompanha os sorotipos circulantes e identifica o surgimento de novos genótipos.",
        "A vigilância entomológica monitora os índices de infestação por Aedes e orienta medidas de controle vetorial.",
        "O reconhecimento precoce dos sinais de alarme permite reduzir significativamente a mortalidade."
      ],

      "Prevenção e controle": [
        "Eliminação dos criadouros do Aedes aegypti e do Aedes albopictus constitui a principal medida preventiva.",
        "Uso de repelentes, roupas compridas, telas e mosquiteiros reduz o risco de infecção.",
        "Educação da população para eliminação de recipientes com água parada diminui a densidade vetorial.",
        "Notificação precoce dos casos auxilia no controle de surtos.",
        "Vacinas contra dengue estão disponíveis para grupos específicos conforme recomendações nacionais.",
        "A vigilância epidemiológica e entomológica permite direcionar medidas de controle e monitorar a circulação viral."
      ],

      "Tratamento": [
        "Não existe antiviral específico aprovado para dengue.",
        "A hidratação precoce e adequada constitui a principal medida terapêutica.",
        "Paracetamol ou dipirona são indicados para controle da febre e da dor.",
        "Ácido acetilsalicílico e anti-inflamatórios não esteroidais devem ser evitados devido ao aumento do risco de sangramento.",
        "Monitorização seriada do hematócrito, plaquetas e sinais de alarme orienta a conduta clínica.",
        "Reposição volêmica intravenosa imediata é indicada nos casos com extravasamento plasmático ou choque.",
        "Hemoderivados devem ser utilizados apenas em situações específicas de hemorragia importante ou distúrbios graves da coagulação."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência medicamentosa clinicamente relevante, pois não há antivirais específicos aprovados para o tratamento da dengue.",
        "A elevada taxa de mutação dos vírus RNA favorece variabilidade genética entre cepas, porém isso não possui impacto terapêutico direto na prática clínica atual.",
        "A principal estratégia para redução da morbimortalidade permanece baseada no diagnóstico precoce, hidratação adequada, controle vetorial e vacinação nos grupos indicados."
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
      "Identificação": [
        "A febre amarela é uma arbovirose causada pelo vírus da febre amarela, caracterizada por febre aguda que pode evoluir para uma fase tóxica com icterícia, hemorragias, insuficiência hepática e insuficiência renal.",
        "É uma doença imunoprevenível de elevada letalidade nas formas graves.",
        "Apresenta dois ciclos epidemiológicos distintos: silvestre e urbano, sendo o ciclo silvestre o responsável pelos casos registrados atualmente no Brasil."
      ],

      "Agente etiológico": [
        "Vírus da febre amarela (Yellow Fever Virus - YFV).",
        "Família Flaviviridae.",
        "Gênero Flavivirus.",
        "Vírus RNA fita simples de sentido positivo (ssRNA+).",
        "Existe apenas um sorotipo conhecido."
      ],

      "Características microbiológicas": [
        "Vírus RNA fita simples de sentido positivo (ssRNA+).",
        "Vírus envelopado.",
        "Capsídeo icosaédrico.",
        "Família Flaviviridae.",
        "Gênero Flavivirus.",
        "Replicação exclusivamente citoplasmática.",
        "Proteínas estruturais C, prM/M e glicoproteína E.",
        "Único sorotipo, conferindo imunidade duradoura após infecção natural ou vacinação."
      ],

      "Estruturas importantes": [
        "RNA fita simples de sentido positivo que funciona diretamente como mRNA após a entrada na célula.",
        "Glicoproteína E, responsável pela ligação aos receptores celulares e fusão do envelope viral com a membrana da célula hospedeira.",
        "Proteína prM/M, importante na maturação das partículas virais.",
        "Proteína C, responsável pela formação do nucleocapsídeo.",
        "Proteínas não estruturais (NS1, NS2A, NS2B, NS3, NS4A, NS4B e NS5), envolvidas na replicação viral e na modulação da resposta imune."
      ],

      "Principais fatores de virulência": [
        "Glicoproteína E promove adesão e entrada nas células hospedeiras.",
        "Elevado tropismo por hepatócitos e células de Kupffer.",
        "Capacidade de infectar monócitos, macrófagos e células dendríticas, favorecendo disseminação sistêmica.",
        "Replicação intensa no fígado, produzindo necrose hepatocelular.",
        "Resposta inflamatória intensa que contribui para lesão tecidual.",
        "Lesão endotelial e distúrbios da coagulação favorecem hemorragias nas formas graves."
      ],

      "Formas de infecção": [
        "A transmissão ocorre pela picada de mosquitos infectados.",
        "No ciclo silvestre, os principais vetores são Haemagogus e Sabethes, enquanto primatas não humanos atuam como principais hospedeiros amplificadores.",
        "No ciclo urbano, o vetor é o Aedes aegypti, tendo o ser humano como principal hospedeiro amplificador.",
        "Após a inoculação pelo mosquito, o vírus replica-se inicialmente na pele e em células dendríticas, disseminando-se posteriormente pela circulação sanguínea."
      ],

      "Epidemiologia e fatores de risco": [
        "Endêmica da América do Sul e da África.",
        "No Brasil ocorre exclusivamente o ciclo silvestre.",
        "Indivíduos não vacinados apresentam maior risco de adoecimento.",
        "Exposição ocupacional ou recreativa em áreas de mata aumenta o risco de infecção.",
        "Surtos estão relacionados à expansão das áreas de circulação viral.",
        "Primatas não humanos funcionam como importantes sentinelas epidemiológicas.",
        "Baixa cobertura vacinal favorece o surgimento de surtos."
      ],

      "Ciclo de vida": [
        "O mosquito infectado inocula o vírus durante o repasto sanguíneo.",
        "O vírus infecta inicialmente células dendríticas e macrófagos presentes na pele.",
        "Após intensa replicação local, alcança os linfonodos regionais.",
        "A seguir desenvolve-se viremia, permitindo disseminação sistêmica.",
        "O vírus apresenta importante tropismo pelo fígado, infectando hepatócitos e células de Kupffer.",
        "Também pode atingir rins, medula óssea, endotélio vascular, baço, coração e outros órgãos.",
        "Novos mosquitos adquirem o vírus ao se alimentarem de indivíduos ou primatas virêmicos, reiniciando o ciclo de transmissão."
      ],

      "Patogênese": [
        "A infecção inicia-se após a inoculação do vírus pela picada do mosquito infectado.",
        "O vírus replica-se inicialmente em células dendríticas e macrófagos da pele.",
        "Após atingir os linfonodos ocorre viremia, permitindo disseminação sistêmica.",
        "O fígado constitui o principal órgão-alvo, ocorrendo intensa infecção de hepatócitos e células de Kupffer.",
        "A necrose hepatocelular, principalmente na região médio-zonal dos lóbulos hepáticos, compromete a síntese de fatores de coagulação.",
        "A resposta inflamatória sistêmica e a lesão endotelial favorecem aumento da permeabilidade vascular e hemorragias.",
        "Nas formas graves desenvolvem-se insuficiência hepática, insuficiência renal, distúrbios da coagulação, choque e falência múltipla de órgãos."
      ],

      "Órgãos e células afetados": [
        "A infecção inicia-se em células dendríticas e macrófagos da pele.",
        "Os principais órgãos acometidos são fígado, rins, baço, medula óssea e endotélio vascular.",
        "Os principais alvos celulares incluem hepatócitos, células de Kupffer, monócitos, macrófagos, células dendríticas e células endoteliais.",
        "Nas formas graves podem ocorrer acometimento cardíaco, renal e, menos frequentemente, do sistema nervoso central.",
        "As principais células da resposta imune são macrófagos, células dendríticas, células NK, linfócitos T CD8+, linfócitos T CD4+ e linfócitos B produtores de anticorpos neutralizantes."
      ],

      "Doenças associadas": [
        "Febre amarela silvestre.",
        "Febre amarela urbana.",
        "Insuficiência hepática aguda.",
        "Insuficiência renal aguda.",
        "Hepatite viral fulminante.",
        "Coagulopatia hemorrágica.",
        "Choque.",
        "Encefalopatia hepática.",
        "Falência múltipla de órgãos."
      ],

      "Manifestações clínicas": [
        "O período de incubação varia geralmente entre três e seis dias.",
        "A fase inicial caracteriza-se por febre alta, cefaleia intensa, mialgia, calafrios, náuseas e vômitos.",
        "Após breve período de melhora clínica, parte dos pacientes evolui para a fase tóxica.",
        "A fase tóxica caracteriza-se por icterícia, dor abdominal, oligúria, insuficiência hepática e insuficiência renal.",
        "Hemorragias digestivas, gengivorragia, epistaxe e hematêmese ('vômito negro') podem ocorrer nas formas graves.",
        "Pode haver alteração do nível de consciência decorrente de encefalopatia hepática.",
        "O sinal de Faget (bradicardia relativa associada à febre) constitui achado clínico clássico.",
        "Os casos graves apresentam elevada letalidade quando evoluem com choque e falência múltipla de órgãos."
      ],

      "Achados para suspeita diagnóstica": [
        "Febre alta de início súbito em indivíduo procedente de área endêmica ou com exposição recente à mata.",
        "Icterícia associada à síndrome febril aguda.",
        "Sinal de Faget (bradicardia relativa associada à febre).",
        "Hemorragias espontâneas ou hematêmese ('vômito negro').",
        "Insuficiência hepática e renal de evolução rápida.",
        "Ausência de vacinação contra febre amarela.",
        "História de epizootias ou morte de primatas não humanos na região.",
        "RT-PCR ou IgM positivos para febre amarela."
      ],

      "Diagnóstico": [
        "O diagnóstico baseia-se na associação entre quadro clínico, história epidemiológica e exames laboratoriais específicos.",
        "A RT-PCR constitui o principal método durante a fase de viremia, geralmente até o quinto dia de doença.",
        "A sorologia para IgM torna-se positiva após os primeiros dias de infecção.",
        "O PRNT (teste de neutralização por redução de placas) pode ser utilizado para confirmação em situações especiais.",
        "A imuno-histoquímica e a RT-PCR em tecidos auxiliam no diagnóstico dos casos fatais.",
        "Devem ser realizados exames laboratoriais para avaliação da função hepática, renal e da coagulação.",
        "O diagnóstico diferencial inclui dengue grave, leptospirose, hepatites virais e malária."
      ],

      "Achados histológicos": [
        "Necrose hepatocelular predominantemente médio-zonal.",
        "Corpos apoptóticos de Councilman.",
        "Esteatose microvesicular.",
        "Congestão e hemorragia hepática.",
        "Necrose tubular aguda nos rins.",
        "Os achados refletem intensa lesão viral e inflamatória, principalmente no fígado."
      ],

      "Lâminas clássicas": [
        "Fígado com necrose médio-zonal dos hepatócitos.",
        "Corpos de Councilman (hepatócitos apoptóticos).",
        "Esteatose microvesicular hepática.",
        "Necrose tubular aguda renal.",
        "Congestão e hemorragias em múltiplos órgãos."
      ],

      "Alterações laboratoriais": [
        "RT-PCR positiva para YFV durante a fase inicial da doença.",
        "IgM positiva após os primeiros dias de infecção.",
        "Leucopenia com linfopenia nas fases iniciais.",
        "Plaquetopenia.",
        "Elevação acentuada de AST e ALT, geralmente com AST superior à ALT.",
        "Hiperbilirrubinemia predominando à custa da bilirrubina direta.",
        "Alargamento do TP e TTPa, refletindo coagulopatia.",
        "Elevação da creatinina e ureia indicando lesão renal.",
        "Proteinúria e albuminúria podem estar presentes."
      ],

      "Complicações": [
        "Insuficiência hepática aguda.",
        "Insuficiência renal aguda.",
        "Hemorragias graves.",
        "Coagulação intravascular disseminada.",
        "Choque.",
        "Encefalopatia hepática.",
        "Miocardite.",
        "Falência múltipla de órgãos.",
        "Óbito."
      ],

      "Resumo da resposta imune": [
        {
          "tipo": "imagem",
          "src": "assets/Imuno_Virus_Citoplasmatico.png"
        }
      ],

      "Imunologia detalhada": [
        "A infecção é inicialmente reconhecida por receptores da imunidade inata, principalmente TLR3, TLR7, RIG-I e MDA5, que detectam o RNA viral.",
        "A ativação desses receptores induz intensa produção de interferons do tipo I (IFN-α e IFN-β), estabelecendo estado antiviral nas células vizinhas e reduzindo a replicação viral.",
        "Macrófagos e células dendríticas liberam IL-1β, IL-6, TNF-α e quimiocinas, recrutando células inflamatórias para o local da infecção.",
        "Células NK eliminam precocemente células infectadas antes da ativação completa da resposta adaptativa.",
        "Células dendríticas apresentam antígenos virais aos linfócitos T CD4+ e T CD8+ nos linfonodos.",
        "Os linfócitos T CD8+ eliminam hepatócitos infectados por meio da liberação de perforina e granzimas.",
        "Os linfócitos T CD4+, principalmente do perfil Th1, produzem IFN-γ, potencializando a atividade de macrófagos e linfócitos T CD8+.",
        "Os linfócitos B produzem inicialmente IgM e posteriormente IgG neutralizante contra a glicoproteína E, conferindo proteção duradoura.",
        "A intensa resposta inflamatória contribui para a necrose hepatocelular, lesão endotelial e distúrbios da coagulação observados nas formas graves.",
        "A vacina 17D induz resposta humoral e celular robusta, produzindo imunidade prolongada com um único sorotipo."
      ],

      "Evasão imune": [
        "Proteínas não estruturais do YFV inibem parcialmente a produção e a sinalização dos interferons do tipo I.",
        "A replicação citoplasmática reduz a exposição do RNA viral aos mecanismos celulares de reconhecimento.",
        "A infecção de monócitos, macrófagos e células dendríticas favorece a disseminação sistêmica antes da resposta adaptativa.",
        "A elevada replicação hepática ocorre antes da produção de anticorpos neutralizantes.",
        "A intensa resposta inflamatória do hospedeiro contribui significativamente para a lesão tecidual observada nas formas graves.",
        "Apesar da elevada taxa de mutação dos vírus RNA, o YFV possui apenas um sorotipo, permitindo imunidade duradoura após infecção ou vacinação."
      ],

      "Vigilância": [
        "A febre amarela é doença de notificação compulsória imediata.",
        "A vigilância epidemiológica monitora casos humanos e epizootias em primatas não humanos.",
        "A investigação de epizootias permite identificar precocemente áreas com circulação viral.",
        "A vigilância entomológica acompanha a distribuição dos vetores silvestres e do Aedes aegypti.",
        "O monitoramento da cobertura vacinal é fundamental para prevenir surtos e evitar a reurbanização da doença."
      ],

      "Prevenção e controle": [
        "A vacinação com a cepa atenuada 17D constitui a principal medida preventiva.",
        "A vacinação deve ser realizada em residentes e viajantes para áreas com recomendação.",
        "O uso de repelentes, roupas compridas, mosquiteiros e telas reduz a exposição às picadas de mosquitos.",
        "O controle do Aedes aegypti é essencial para impedir a reintrodução do ciclo urbano.",
        "A vigilância de epizootias e a notificação imediata permitem resposta rápida aos surtos.",
        "A educação da população sobre vacinação e proteção individual reduz a transmissão da doença."
      ],

      "Tratamento": [
        "Não existe antiviral específico aprovado para febre amarela.",
        "O tratamento baseia-se em suporte clínico intensivo.",
        "Reposição volêmica e correção dos distúrbios hidroeletrolíticos são fundamentais.",
        "Insuficiência hepática, insuficiência renal e coagulopatias devem receber tratamento específico conforme a gravidade.",
        "Hemodiálise pode ser necessária nos casos de insuficiência renal aguda.",
        "Suporte ventilatório, hemodinâmico e terapia intensiva são indicados nas formas graves.",
        "Transplante hepático pode ser considerado em casos extremamente selecionados."
      ],

      "Resistência medicamentosa": [
        "Não existe resistência medicamentosa de relevância clínica, pois não há antivirais específicos aprovados para o tratamento da febre amarela.",
        "A principal estratégia para redução da morbimortalidade permanece baseada na vacinação e no suporte clínico adequado.",
        "O uso inadequado de antibióticos não apresenta benefício e contribui apenas para a seleção de resistência bacteriana."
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
