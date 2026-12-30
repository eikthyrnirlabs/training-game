export const PROGRAM_START = '2026-12-21';
export const TRIP_DATE = '2027-02-01';
export const STORAGE_KEY = 'pisteklar:progress:v1';

export const weekdays = [
  { id: 'monday', name: 'Mandag', short: 'Man' },
  { id: 'tuesday', name: 'Tirsdag', short: 'Tir' },
  { id: 'wednesday', name: 'Onsdag', short: 'Ons' },
  { id: 'thursday', name: 'Torsdag', short: 'Tor' },
  { id: 'friday', name: 'Fredag', short: 'Fre' },
  { id: 'saturday', name: 'Lørdag', short: 'Lør' },
  { id: 'sunday', name: 'Søndag', short: 'Søn' }
];

const balanceVariations = {
  head: {
    name: 'Skater-balance · hoveddrej',
    equipment: 'Gulvplads · væg inden for rækkevidde',
    art: 'balance',
    steps: [
      'Stå på ét ben nær en væg med let bøjet standben.',
      'Drej roligt hovedet fra side til side, som når du scanner linjen på et skateboard.',
      'Hold hoften stabil, og lad armene følge bevægelsen uden at miste kontrollen.'
    ]
  },
  knee: {
    name: 'Skater-balance · knæløft',
    equipment: 'Gulvplads · væg inden for rækkevidde',
    art: 'balance-knee',
    steps: [
      'Stå på ét ben nær en væg, og hold overkroppen rank.',
      'Løft det frie knæ kontrolleret mod hoften uden at svinge.',
      'Sænk foden langsomt uden at sætte af, og hold standbenet let bøjet.'
    ]
  },
  reach: {
    name: 'Skater-balance · reach',
    equipment: 'Gulvplads · væg inden for rækkevidde',
    art: 'balance-reach',
    steps: [
      'Stå på ét ben med let bøjet knæ og væggen tæt på.',
      'Før hoften tilbage, og stræk den modsatte arm roligt fremad.',
      'Reach skiftevis frem og til siden, og kom op uden at det frie ben rører gulvet.'
    ]
  },
  mat: {
    name: 'Skater-balance · balancemåtte',
    equipment: 'Sammenfoldet måtte · væg inden for rækkevidde',
    art: 'balance-mat',
    steps: [
      'Læg en sammenfoldet måtte skridsikkert på gulvet tæt ved en væg.',
      'Stå på ét ben på måtten med let bøjet knæ og rolige arme.',
      'Drej hovedet og overkroppen kontrolleret uden at lade standknæet falde indad.'
    ]
  },
  taper: {
    name: 'Skater-balance · rolig kontrol',
    equipment: 'Gulvplads · væg inden for rækkevidde',
    art: 'balance',
    steps: [
      'Stå på ét ben nær en væg med let bøjet standben.',
      'Drej hovedet roligt, og lad armene bevæge sig som på et skateboard.',
      'Hold bevægelsen lille og kontrolleret, og stop hvis knæet reagerer.'
    ]
  }
};

export const exercises = {
  legPress: {
    name: 'Benpres',
    equipment: 'Benpresmaskine',
    art: 'strength',
    xp: 15,
    steps: [
      'Sid med ryggen godt understøttet og fødderne i skulderbredde.',
      'Pres kontrolleret uden at låse knæene helt.',
      'Sænk langsomt, og stop før lænden begynder at runde.'
    ]
  },
  legExtension: {
    name: 'Leg extension',
    equipment: 'Leg extension-maskine',
    art: 'strength',
    xp: 10,
    steps: [
      'Justér maskinen, så knæleddet flugter med maskinens drejepunkt.',
      'Stræk benene kontrolleret uden at smække dem ud.',
      'Sænk roligt, og hold spændingen i låret.'
    ]
  },
  splitSquat: {
    name: 'Bulgarsk split squat',
    equipment: 'Stol og 8 kg kettlebell',
    art: 'split-squat',
    xp: 15,
    steps: [
      'Læg bagsiden af bagfoden på en stol, og hold kettlebellen i goblet-greb.',
      'Sænk dig lige ned over forfoden med oprejst overkrop.',
      'Pres gennem forfoden, og hold knæet i samme retning som tæerne.'
    ],
    source: { label: 'Se teknik på Maxer.dk', url: 'https://maxer.dk/videoer/bulgarian-split-squat' }
  },
  stepUp: {
    name: 'Step-ups',
    equipment: 'Robust trappetrin',
    art: 'step-up',
    xp: 10,
    steps: [
      'Placér hele foden på trinnet.',
      'Skub fra med hælen, og kom helt op uden at sætte af med det nederste ben.',
      'Kom langsomt og kontrolleret ned igen.'
    ],
    source: { label: 'Se teknik på Iform.dk', url: 'https://iform.dk/traening/onlinetraening/oevelser/step-up' }
  },
  hipThrust: {
    name: 'Hip thrust',
    equipment: 'Sofa og 8 kg kettlebell',
    art: 'hip-thrust',
    xp: 15,
    steps: [
      'Lad skuldrene hvile mod sofaens kant, og placér kettlebellen på hoften.',
      'Pres fødderne i gulvet, og løft hoften.',
      'Spænd ballen i toppen, så kroppen danner en lige linje.'
    ],
    source: { label: 'Se teknik på Iform.dk', url: 'https://iform.dk/traening/styrketraening/styrketraeningsoevelser/hip-thrust' }
  },
  balance: {
    name: 'Skater-balance',
    equipment: 'Gulvplads · væg inden for rækkevidde',
    art: 'balance',
    xp: 10,
    steps: balanceVariations.head.steps
  },
  walk: {
    name: 'Let gåtur',
    equipment: 'Gode sko',
    art: 'cardio',
    xp: 10,
    steps: [
      'Gå i et tempo, hvor du stadig kan føre en samtale.',
      'Vælg et jævnt underlag.',
      'Brug turen som aktiv restitution.'
    ]
  },
  cardio: {
    name: 'Kondition',
    equipment: 'Gang, cykel eller trapper',
    art: 'cardio',
    xp: 15,
    steps: [
      'Vælg rask gang, cykling eller trapper.',
      'Hold et tempo, hvor du kan sige korte sætninger.',
      'Tilpas varigheden efter dagens quest.'
    ]
  },
  intervals: {
    name: 'Intervaltræning',
    equipment: 'Gang, cykel eller trapper',
    art: 'cardio',
    xp: 20,
    steps: [
      'Varm op i 5–10 minutter.',
      'Udfør de angivne intervaller med rolig gang eller cykling mellem dem.',
      'Stop, hvis knæet reagerer med smerte eller hævelse.'
    ]
  },
  wallSit: {
    name: 'Wall sit',
    equipment: 'Væg',
    art: 'wall-sit',
    xp: 15,
    steps: [
      'Stå med ryggen mod væggen, og glid ned.',
      'Stop, når lårene er omtrent vandrette.',
      'Hold stillingen roligt, og pres ikke gennem smerte.'
    ],
    source: { label: 'Se guide på Styrketesten.dk', url: 'https://styrketesten.dk/wall-sit-guide/' }
  },
  rdl: {
    name: 'En-bens RDL',
    equipment: '8 kg kettlebell i samme sides hånd',
    art: 'rdl',
    xp: 15,
    steps: [
      'Stå på ét ben med let bøjet knæ, og hold kettlebellen i samme sides hånd.',
      'Før hoften tilbage, og lad kettlebellen synke mod gulvet.',
      'Hold kroppen i en lang linje, og kom kontrolleret op igen.'
    ],
    source: { label: 'Se teknik på Styrkelex.dk', url: 'https://www.styrkelex.dk/oevelser/single-leg-rdl' }
  },
  nordic: {
    name: 'Nordic hamstring',
    equipment: 'Sofa til at fastgøre fødderne',
    art: 'nordic',
    xp: 20,
    steps: [
      'Knæl med fødderne fastklemt under en stabil sofa.',
      'Fald langsomt fremad, og brem med haserne hele vejen.',
      'Tag imod med hænderne, hvis øvelsen er for svær.'
    ],
    source: { label: 'Se teknik på Styrkelex.dk', url: 'https://www.styrkelex.dk/oevelser/nordic-curls' }
  },
  bridge: {
    name: 'En-bens glute bridge',
    equipment: 'Gulv og evt. kettlebell på hoften',
    art: 'bridge',
    xp: 15,
    steps: [
      'Læg dig på ryggen med én fod i gulvet og det andet ben strakt.',
      'Pres gennem hælen, og løft hoften.',
      'Spænd ballen i toppen uden at overstrække lænden.'
    ],
    source: { label: 'Se teknik på Iform.dk', url: 'https://iform.dk/traening/onlinetraening/oevelser/et-bens-glute-bridge' }
  },
  swing: {
    name: 'Kettlebell swing',
    equipment: '8 kg kettlebell',
    art: 'swing',
    xp: 20,
    steps: [
      'Start med lette sving mellem benene, og hold ryggen lang.',
      'Skab kraften med hoften, og lad kettlebellen flyde frem.',
      'Prioritér teknik frem for højde og tempo.'
    ]
  },
  jump: {
    name: 'Spring op på trin',
    equipment: 'Robust trappetrin',
    art: 'jump',
    xp: 20,
    steps: [
      'Brug kun et stabilt trin, og hold god afstand til kanterne.',
      'Spring op, og land blødt med bøjede knæ.',
      'Træd ned igen, og spring kun hvis knæene er klar.'
    ],
    source: { label: 'Se teknik på Fitnessengros.dk', url: 'https://fitnessengros.dk/blog/lav-box-jumps-korrekt-og-effektivt' }
  },
  packCheck: {
    name: 'Pakkeliste og udstyrstjek',
    equipment: 'Ski, støvler og tøj',
    art: 'check',
    xp: 15,
    steps: [
      'Tjek ski, bindinger, støvler, hjelm og goggles.',
      'Pak tøj efter vejrudsigten.',
      'Læg liftkort, forsikring og rejsepapirer klar.'
    ]
  },
  rest: {
    name: 'Hviledag',
    equipment: 'Restitution',
    art: 'rest',
    xp: 10,
    steps: [
      'Hold dagen fri for planlagt træning.',
      'Prioritér søvn, mad og væske.',
      'En rolig dag er en del af fremgangen.'
    ]
  }
};

const q = (exerciseId, dose) => ({
  exerciseId,
  dose,
  xp: exercises[exerciseId].xp
});

const balance = (dose, variation) => ({
  ...q('balance', dose),
  ...balanceVariations[variation]
});

const rest = (dose = 'Ingen planlagt træning') => q('rest', dose);

const configs = [
  {
    name: 'Opvarmning',
    focus: 'Find teknikken, og væn knæene roligt til arbejdet.',
    monday: [q('legPress', '4×8'), q('legExtension', '3×12'), q('splitSquat', '3×10 pr. ben'), q('stepUp', '3×10 pr. ben'), q('hipThrust', '3×12')],
    tuesday: [balance('3×30 sek. pr. ben', 'head'), q('walk', '20 min. i roligt tempo')],
    wednesday: [q('cardio', '20–30 min.'), q('wallSit', '3×45 sek.')],
    thursday: [q('legPress', '3×12 langsomt'), q('legExtension', '3×15 let'), q('rdl', '3×10 pr. ben'), q('nordic', '3×5'), q('bridge', '3×12 pr. ben')],
    friday: [rest('Fri · evt. 2 min. rolig balance')],
    saturday: [q('cardio', '20–30 min.'), balance('3×30 sek. pr. ben', 'head'), q('wallSit', '3×45 sek.')],
    sunday: [rest()]
  },
  {
    name: 'Basecamp',
    focus: 'Byg basisstyrke, og gør kettlebellen til en fast makker.',
    monday: [q('legPress', '4×8'), q('splitSquat', '3×10 pr. ben'), q('stepUp', '3×12 pr. ben'), q('hipThrust', '3×12')],
    tuesday: [balance('3×10 knæløft pr. ben', 'knee'), q('walk', '25 min.')],
    wednesday: [q('cardio', '25 min.'), q('wallSit', '3×45 sek.')],
    thursday: [q('legExtension', '3×15 let'), q('rdl', '3×10 pr. ben'), q('nordic', '3×5'), q('bridge', '3×12 pr. ben')],
    friday: [rest()],
    saturday: [q('cardio', '30 min.'), balance('3×10 knæløft pr. ben', 'knee'), q('wallSit', '3×45 sek.')],
    sunday: [rest()]
  },
  {
    name: 'Furten',
    focus: 'Øge styrken, og introducér kontrollerede kettlebell swings.',
    monday: [q('splitSquat', '4×8 pr. ben'), q('stepUp', '3×12 pr. ben'), q('hipThrust', '4×10'), q('swing', '3×10')],
    tuesday: [balance('3×10 reach pr. ben · frem og til siden', 'reach'), q('walk', '25 min.')],
    wednesday: [q('cardio', '30 min.'), q('wallSit', '3×60 sek.')],
    thursday: [q('legPress', '3×12'), q('rdl', '4×8 pr. ben'), q('nordic', '4×5'), q('bridge', '3×12 pr. ben')],
    friday: [rest()],
    saturday: [q('cardio', '30 min.'), balance('3×10 reach pr. ben · frem og til siden', 'reach'), q('swing', '2×10 med fokus på teknik')],
    sunday: [rest()]
  },
  {
    name: 'Trægrænsen',
    focus: 'Byg mere udholdenhed i benene og stabilitet i balancen.',
    monday: [q('legPress', '4×10'), q('splitSquat', '4×10 pr. ben'), q('hipThrust', '4×12'), q('swing', '4×12')],
    tuesday: [balance('3×30 sek. pr. ben · hoveddrej og rotation', 'mat'), q('walk', '30 min.')],
    wednesday: [q('cardio', '35 min.'), q('wallSit', '4×45 sek.')],
    thursday: [q('legExtension', '3×15'), q('rdl', '4×10 pr. ben'), q('nordic', '4×6'), q('bridge', '4×12 pr. ben')],
    friday: [rest()],
    saturday: [q('cardio', '35 min.'), balance('3×30 sek. pr. ben · hoveddrej og rotation', 'mat'), q('wallSit', '4×45 sek.')],
    sunday: [rest()]
  },
  {
    name: 'Toppen',
    focus: 'Kombinér styrke med intervaller og kontrollerede spring.',
    monday: [q('splitSquat', '4×10 pr. ben'), q('stepUp', '4×12 pr. ben'), q('hipThrust', '4×12'), q('swing', '4×12')],
    tuesday: [balance('3×45 sek. pr. ben · hoveddrej og rotation', 'mat'), q('walk', '30 min.')],
    wednesday: [q('intervals', '6×1 min. med rolig pause'), q('wallSit', '3×45 sek.')],
    thursday: [q('legPress', '3×12'), q('rdl', '4×10 pr. ben'), q('nordic', '4×6'), q('bridge', '4×12 pr. ben')],
    friday: [rest()],
    saturday: [q('intervals', '8×1 min. med rolig pause'), balance('3×30 sek. pr. ben · hoveddrej og rotation', 'mat'), q('jump', '3×8')],
    sunday: [rest()]
  },
  {
    name: 'Pisten',
    focus: 'Trap ned, behold følelsen i benene, og gør klar til afrejse.',
    monday: [q('splitSquat', '2×8 pr. ben · let'), q('hipThrust', '2×10 · let'), q('swing', '2×10 · let')],
    tuesday: [balance('2×20 sek. pr. ben · rolig kontrol', 'taper'), q('walk', '20 min.')],
    wednesday: [q('intervals', '4×1 min. · let'), q('wallSit', '2×30 sek.')],
    thursday: [q('rdl', '2×8 pr. ben · let'), q('nordic', '2×4 · let'), q('bridge', '2×10 pr. ben · let')],
    friday: [q('packCheck', '15 min.'), rest('Hold resten af dagen fri')],
    saturday: [q('cardio', '20 min. · let'), balance('2×20 sek. pr. ben · rolig kontrol', 'taper'), q('jump', '2×5 · kun hvis knæene er klar')],
    sunday: [rest('Sidste hviledag før afrejse')]
  }
];

const dayDefaults = {
  monday: { title: 'Session A', kind: 'strength' },
  tuesday: { title: 'Balance & restitution', kind: 'recovery' },
  wednesday: { title: 'Kondition & styrke', kind: 'cardio' },
  thursday: { title: 'Session B', kind: 'strength' },
  friday: { title: 'Fri & restitution', kind: 'rest' },
  saturday: { title: 'Kondition & balance', kind: 'cardio' },
  sunday: { title: 'Hviledag', kind: 'rest' }
};

export const weeks = configs.map((config, weekIndex) => ({
  id: weekIndex + 1,
  name: config.name,
  focus: config.focus,
  days: weekdays.map((weekday) => ({
    ...weekday,
    ...dayDefaults[weekday.id],
    quests: (config[weekday.id] || []).map((quest) => ({
      ...quest,
      id: `w${weekIndex + 1}-${weekday.id}-${quest.exerciseId}`
    }))
  }))
}));

export const ranks = [
  { name: 'Basecamp-nybegynder', threshold: 0, icon: '🏔️' },
  { name: 'Stifinder', threshold: 0.15, icon: '🥾' },
  { name: 'Furten-farer', threshold: 0.35, icon: '🌲' },
  { name: 'Trægrænsetræner', threshold: 0.55, icon: '🧗' },
  { name: 'Toppen-tester', threshold: 0.75, icon: '🚡' },
  { name: 'Pisteklar', threshold: 0.95, icon: '⛷️' }
];

export const achievements = [
  { id: 'tung-mandag', icon: '💪', name: 'Tung mandag', description: 'Gennemfør hele første mandag.', type: 'day', weekId: 1, dayId: 'monday', target: 1 },
  { id: 'torsdagshelt', icon: '🦸', name: 'Torsdagshelt', description: 'Gennemfør hele første torsdag.', type: 'day', weekId: 1, dayId: 'thursday', target: 1 },
  { id: 'nordic-ninja', icon: '🥷', name: 'Nordic ninja', description: 'Gennemfør en Nordic hamstring-quest.', type: 'exercise', exerciseId: 'nordic', target: 1 },
  { id: 'balancemester', icon: '🤸', name: 'Balancemester', description: 'Gennemfør seks balance-quests.', type: 'exercise', exerciseId: 'balance', target: 6 },
  { id: 'restitutionsmester', icon: '😴', name: 'Restitutionsmester', description: 'Gennemfør tre hele hviledage.', type: 'dayKind', kind: 'rest', target: 3 },
  { id: 'kettlebell-kriger', icon: '🔔', name: 'Kettlebell-kriger', description: 'Gennemfør fem quests med kettlebell.', type: 'equipment', equipment: 'kettlebell', target: 5 },
  { id: 'pisteklar', icon: '⛷️', name: 'Pisteklar', description: 'Gennemfør alle 42 dage i programmet.', type: 'allDays', target: 42 }
];
