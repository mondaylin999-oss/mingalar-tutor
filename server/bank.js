/** Built-in bilingual lesson bank. Used when no LLM key is set, and as a fallback if a live call fails. */

export const topics = [
  {
    id: "newtons-laws",
    subject: "Physics",
    title: "Newton's laws of motion",
    titleMy: "နယူတန်၏ ရွေ့လျားမှု နိယာမများ",
    grade: "Grade 12 Physics",
    passage:
      "Newton's first law says that an object stays at rest, or moves in a straight line at constant speed, unless a net external force acts on it. This resistance to a change in motion is called inertia. The second law states that the net force on an object equals its mass times its acceleration, F = ma. A larger force produces a larger acceleration, and a larger mass needs a larger force for the same acceleration. The third law says that when object A exerts a force on object B, object B exerts an equal and opposite force on object A. Action and reaction act on different objects, so they do not cancel each other.",
    explanationMy:
      "နယူတန်၏ နိယာမ သုံးခုသည် အရာဝတ္ထုတစ်ခု အဘယ်ကြောင့် ငြိမ်နေသည်၊ ရွေ့သည်၊ သို့မဟုတ် အရှိန်ပြောင်းသည်ကို ရှင်းပြသည်။\n\nပထမနိယာမကို အင်နားရှား နိယာမဟုလည်း ခေါ်သည်။ ပြင်ပမှ စုစုပေါင်းအား မသက်ရောက်လျှင် အရာဝတ္ထုသည် ၎င်း၏ ရွေ့လျားမှုအခြေအနေကို မပြောင်းပါ။ စားပွဲပေါ်ရှိ စာအုပ်သည် တွန်းအား မပေးသရွေ့ ငြိမ်နေမည်။ ပွတ်တိုက်အား မရှိသော မျက်နှာပြင်ပေါ်တွင် ရွေ့နေသော ဘောလုံးသည် ဆက်လက် ရွေ့နေမည်။\n\nဒုတိယနိယာမမှာ F = ma ဖြစ်သည်။ အား ပိုကြီးလျှင် အရှိန်ပြောင်းနှုန်း ပိုကြီးသည်။ ဒြပ်ထု ပိုကြီးလျှင် တူညီသော အရှိန်ပြောင်းနှုန်း ရရန် အား ပိုပေးရသည်။ ဥပမာ လှည်းအလွတ်ကို တွန်းရသည်ထက် ကုန်တင်လှည်းကို တွန်းရသည်မှာ ပိုခက်သည်။\n\nတတိယနိယာမအရ လုပ်ဆောင်မှုတိုင်းတွင် အရွယ်အစားတူပြီး ဦးတည်ချက် ဆန့်ကျင်သော တုံ့ပြန်မှု ရှိသည်။ သို့သော် အားနှစ်ခုသည် အရာဝတ္ထု နှစ်ခုပေါ်တွင် သက်ရောက်သောကြောင့် တစ်ခုနှင့်တစ်ခု မပယ်ဖျက်ပါ။ ရေကူးသူသည် ရေကို နောက်သို့ တွန်းပြီး ရှေ့သို့ ရွေ့သည်။",
    glossary: [
      { term: "inertia", meaningMy: "အင်နားရှား", definition: "Resistance of an object to a change in its state of motion." },
      { term: "net force", meaningMy: "စုစုပေါင်းအား", definition: "The vector sum of all forces acting on an object." },
      { term: "acceleration", meaningMy: "အရှိန်ပြောင်းနှုန်း", definition: "The rate of change of velocity." },
      { term: "mass", meaningMy: "ဒြပ်ထု", definition: "The amount of matter in an object, measured in kilograms." },
      { term: "action and reaction", meaningMy: "လုပ်ဆောင်မှုနှင့် တုံ့ပြန်မှု", definition: "A pair of equal and opposite forces that two objects exert on each other." },
    ],
    quiz: [
      {
        id: "n1",
        prompt: "What does Newton's first law say about an object with zero net force?",
        choices: [
          "It must be at rest.",
          "It keeps its current state of rest or constant straight-line motion.",
          "It speeds up at a constant rate.",
          "It always moves in a circle.",
        ],
        answer: 1,
        explainMy: "စုစုပေါင်းအား သုည ဖြစ်လျှင် အရာဝတ္ထုသည် ငြိမ်နေလျှင် ငြိမ်နေမည်၊ ရွေ့နေလျှင် တူညီသော အလျင်ဖြင့် ဖြောင့်တန်းစွာ ဆက်ရွေ့မည်။",
      },
      {
        id: "n2",
        prompt: "A 2 kg cart is pushed with a net force of 10 N. What is its acceleration?",
        choices: ["0.2 m/s²", "5 m/s²", "12 m/s²", "20 m/s²"],
        answer: 1,
        explainMy: "F = ma ဖြစ်၍ a = F / m = 10 / 2 = 5 m/s² ဖြစ်သည်။",
      },
      {
        id: "n3",
        prompt: "Why do action and reaction forces not cancel each other?",
        choices: [
          "They are never equal in size.",
          "They act at different times.",
          "They act on different objects.",
          "Reaction is always smaller than action.",
        ],
        answer: 2,
        explainMy: "လုပ်ဆောင်အားနှင့် တုံ့ပြန်အားသည် အရာဝတ္ထု နှစ်ခုပေါ်တွင် သီးခြား သက်ရောက်သည်။ ထို့ကြောင့် အရာဝတ္ထုတစ်ခုတည်းပေါ်ရှိ အားများကဲ့သို့ မပယ်ဖျက်နိုင်ပါ။",
      },
      {
        id: "n4",
        prompt: "Which change needs a larger force for the same acceleration?",
        choices: [
          "Decreasing the mass",
          "Increasing the mass",
          "Removing friction only",
          "Keeping mass and force the same",
        ],
        answer: 1,
        explainMy: "F = ma တွင် a တူညီလျှင် m ကြီးလေ F ကြီးလေ ဖြစ်သည်။",
      },
      {
        id: "n5",
        prompt: "A swimmer moves forward mainly because",
        choices: [
          "the water pulls the swimmer forward with no opposite force",
          "the swimmer pushes water backward and the water pushes the swimmer forward",
          "inertia disappears in water",
          "mass becomes zero while swimming",
        ],
        answer: 1,
        explainMy: "ရေကူးသူက ရေကို နောက်သို့ တွန်းသောအခါ ရေက ရေကူးသူကို ရှေ့သို့ တူညီသောအားဖြင့် ပြန်တွန်းသည်။ ဤသည်မှာ တတိယနိယာမ ဖြစ်သည်။",
      },
    ],
  },
  {
    id: "ohms-law",
    subject: "Physics",
    title: "Ohm's law and electric circuits",
    titleMy: "အုမ်း၏ နိယာမနှင့် လျှပ်စစ်ပတ်လမ်း",
    grade: "Grade 12 Physics",
    passage:
      "Ohm's law states that the current through a conductor is directly proportional to the potential difference across it, provided temperature and other physical conditions stay constant. In symbols, V = IR, where V is voltage in volts, I is current in amperes, and R is resistance in ohms. Resistance opposes the flow of current. In a series circuit, the same current flows through each resistor and the total resistance is the sum of the individual resistances. In a parallel circuit, each branch has the same voltage, and the total resistance is smaller than the smallest branch resistance.",
    explanationMy:
      "အုမ်း၏ နိယာမအရ အပူချိန်နှင့် အခြားအခြေအနေများ မပြောင်းလျှင် လျှပ်ကူးပစ္စည်းအတွင်း စီးသော လျှပ်စီးသည် ဗို့အားနှင့် တိုက်ရိုက်အချိုးကျသည်။ ပုံသေနည်းမှာ V = IR ဖြစ်သည်။ V သည် ဗို့အား (ဗို့)၊ I သည် လျှပ်စီး (အမ်ပီယာ)၊ R သည် ခုခံမှု (အုမ်း) ဖြစ်သည်။\n\nခုခံမှုသည် လျှပ်စီးစီးဆင်းမှုကို ဆန့်ကျင်သည်။ ခုခံမှု ကြီးလျှင် တူညီသော ဗို့အားအတွက် လျှပ်စီး နည်းသွားသည်။\n\nစီးရီးပတ်လမ်းတွင် ခုခံကိရိယာတိုင်းမှ လျှပ်စီး တူညီစွာ စီးပြီး စုစုပေါင်းခုခံမှုသည် ခုခံမှုများ၏ ပေါင်းလဒ် ဖြစ်သည်။ ပြိုင်ပတ်လမ်းတွင် အကိုင်းတိုင်း၏ ဗို့အား တူညီပြီး စုစုပေါင်းခုခံမှုသည် အသေးဆုံး အကိုင်းခုခံမှုထက်ပင် ငယ်သည်။ အိမ်သုံး လျှပ်စစ်ပစ္စည်းများကို ပြိုင်ဆက်လေ့ရှိသည်။",
    glossary: [
      { term: "current", meaningMy: "လျှပ်စီး", definition: "The rate of flow of electric charge, measured in amperes." },
      { term: "voltage", meaningMy: "ဗို့အား", definition: "The potential difference that drives current, measured in volts." },
      { term: "resistance", meaningMy: "ခုခံမှု", definition: "Opposition to current, measured in ohms." },
      { term: "series circuit", meaningMy: "စီးရီးပတ်လမ်း", definition: "A circuit in which components are connected end to end on one path." },
      { term: "parallel circuit", meaningMy: "ပြိုင်ပတ်လမ်း", definition: "A circuit with more than one path for current." },
    ],
    quiz: [
      {
        id: "o1",
        prompt: "Ohm's law is written as",
        choices: ["V = I / R", "V = IR", "I = VR", "R = VI"],
        answer: 1,
        explainMy: "အုမ်း၏ နိယာမမှာ ဗို့အားသည် လျှပ်စီးနှင့် ခုခံမှု၏ မြှောက်လဒ်နှင့် ညီသည်။ V = IR။",
      },
      {
        id: "o2",
        prompt: "A 12 V battery is connected to a 4 Ω resistor. What current flows?",
        choices: ["0.33 A", "3 A", "8 A", "48 A"],
        answer: 1,
        explainMy: "I = V / R = 12 / 4 = 3 A ဖြစ်သည်။",
      },
      {
        id: "o3",
        prompt: "In a series circuit, which quantity is the same through every resistor?",
        choices: ["Voltage", "Current", "Power only", "Resistance"],
        answer: 1,
        explainMy: "စီးရီးပတ်လမ်းတွင် လမ်းကြောင်း တစ်ခုတည်းသာ ရှိသောကြောင့် လျှပ်စီးသည် အစိတ်အပိုင်းတိုင်းတွင် တူညီသည်။",
      },
      {
        id: "o4",
        prompt: "Two equal resistors in parallel have a total resistance that is",
        choices: [
          "equal to one resistor",
          "twice one resistor",
          "half of one resistor",
          "zero",
        ],
        answer: 2,
        explainMy: "တူညီသော ခုခံမှု နှစ်ခုကို ပြိုင်ဆက်လျှင် စုစုပေါင်းခုခံမှုသည် တစ်ခု၏ တစ်ဝက် ဖြစ်သည်။",
      },
      {
        id: "o5",
        prompt: "If resistance increases and voltage stays the same, current",
        choices: ["increases", "decreases", "stays the same", "becomes negative"],
        answer: 1,
        explainMy: "I = V / R ဖြစ်၍ V မပြောင်းဘဲ R ကြီးလျှင် I လျော့သည်။",
      },
    ],
  },
  {
    id: "acids-bases",
    subject: "Chemistry",
    title: "Acids, bases and pH",
    titleMy: "အက်ဆစ်၊ ဘေ့စ်နှင့် pH",
    grade: "Grade 12 Chemistry",
    passage:
      "An acid is a substance that produces hydrogen ions, H+, in aqueous solution. A base produces hydroxide ions, OH-, or accepts hydrogen ions. The pH scale measures how acidic or basic a solution is. Pure water has pH 7 and is neutral. A pH below 7 is acidic, and a pH above 7 is basic. Each step of one pH unit means a tenfold change in hydrogen-ion concentration. A neutralization reaction between an acid and a base produces a salt and water. Indicators such as litmus change colour to show whether a solution is acidic or basic.",
    explanationMy:
      "အက်ဆစ်သည် ရေတွင် ပျော်သောအခါ ဟိုက်ဒရိုဂျင် အိုင်းယွန်း H+ ကို ထုတ်ပေးသည်။ ဘေ့စ်သည် ဟိုက်ဒရောက်ဆိုက် အိုင်းယွန်း OH- ကို ထုတ်ပေးခြင်း သို့မဟုတ် H+ ကို လက်ခံခြင်း ပြုသည်။\n\npH စကေးသည် အရည်တစ်ခု မည်မျှ အက်ဆစ် သို့မဟုတ် ဘေ့စ် ဖြစ်သည်ကို တိုင်းသည်။ သန့်စင်သောရေ၏ pH သည် ၇ ဖြစ်ပြီး ကြားနေသည်။ pH ၇ အောက်သည် အက်ဆစ်၊ pH ၇ အထက်သည် ဘေ့စ် ဖြစ်သည်။ pH တစ်ဆင့် ပြောင်းလျှင် ဟိုက်ဒရိုဂျင် အိုင်းယွန်း ပြင်းအားသည် ဆယ်ဆ ပြောင်းသည်။\n\nအက်ဆစ်နှင့် ဘေ့စ် ဓာတ်ပြုလျှင် ကြားနေဓာတ်ပြုမှု ဖြစ်ပြီး ဆားနှင့် ရေ ရရှိသည်။ လစ်တမတ် စက္ကူကဲ့သို့ အညွှန်းများသည် အရောင်ပြောင်းခြင်းဖြင့် အက်ဆစ် သို့မဟုတ် ဘေ့စ် ဖြစ်ကြောင်း ပြသည်။ အက်ဆစ်တွင် အပြာလစ်တမတ်သည် အနီ ဖြစ်သည်။",
    glossary: [
      { term: "acid", meaningMy: "အက်ဆစ်", definition: "A substance that produces H+ ions in water." },
      { term: "base", meaningMy: "ဘေ့စ်", definition: "A substance that produces OH- ions or accepts H+ ions." },
      { term: "pH", meaningMy: "pH တန်ဖိုး", definition: "A scale that measures hydrogen-ion concentration." },
      { term: "neutralization", meaningMy: "ကြားနေဓာတ်ပြုမှု", definition: "A reaction of an acid with a base that produces salt and water." },
      { term: "indicator", meaningMy: "အညွှန်း", definition: "A substance that changes colour to show acidic or basic conditions." },
    ],
    quiz: [
      {
        id: "a1",
        prompt: "Which ion do acids produce in aqueous solution?",
        choices: ["OH-", "Na+", "H+", "Cl- only"],
        answer: 2,
        explainMy: "အက်ဆစ်သည် ရေတွင် H+ အိုင်းယွန်း ထုတ်ပေးသည်။",
      },
      {
        id: "a2",
        prompt: "A solution with pH 3 is",
        choices: ["neutral", "basic", "acidic", "pure water"],
        answer: 2,
        explainMy: "pH ၇ အောက်သည် အက်ဆစ် ဖြစ်သည်။ pH ၃ သည် အက်ဆစ် ဖြစ်သည်။",
      },
      {
        id: "a3",
        prompt: "A change from pH 4 to pH 5 means the hydrogen-ion concentration",
        choices: [
          "increases tenfold",
          "decreases tenfold",
          "stays the same",
          "becomes zero",
        ],
        answer: 1,
        explainMy: "pH တစ်ဆင့် တက်လျှင် ဟိုက်ဒရိုဂျင် အိုင်းယွန်း ပြင်းအား ဆယ်ဆ လျော့သည်။",
      },
      {
        id: "a4",
        prompt: "Neutralization of an acid and a base produces",
        choices: ["only oxygen", "a salt and water", "only hydrogen gas", "a stronger acid"],
        answer: 1,
        explainMy: "ကြားနေဓာတ်ပြုမှု၏ ထုတ်ကုန်မှာ ဆားနှင့် ရေ ဖြစ်သည်။",
      },
      {
        id: "a5",
        prompt: "Blue litmus turns red in",
        choices: ["a base", "pure water", "an acid", "a salt solution that is neutral"],
        answer: 2,
        explainMy: "အပြာလစ်တမတ်သည် အက်ဆစ်တွင် အနီရောင် ပြောင်းသည်။",
      },
    ],
  },
  {
    id: "photosynthesis",
    subject: "Biology",
    title: "Photosynthesis",
    titleMy: "အလင်းပေါင်းစပ်ခြင်း",
    grade: "Grade 12 Biology",
    passage:
      "Photosynthesis is the process by which green plants make glucose from carbon dioxide and water, using light energy. It takes place mainly in chloroplasts, which contain the green pigment chlorophyll. The overall equation is 6CO2 + 6H2O → C6H12O6 + 6O2. Light energy is trapped by chlorophyll and used to split water, releasing oxygen. The plant uses glucose for respiration and growth, and stores extra glucose as starch. The rate of photosynthesis increases with light intensity up to a point, and it also depends on carbon dioxide concentration and temperature.",
    explanationMy:
      "အလင်းပေါင်းစပ်ခြင်းသည် အစိမ်းရောင် အပင်များက အလင်းစွမ်းအင်ကို အသုံးပြု၍ ကာဗွန်ဒိုင်အောက်ဆိုက်နှင့် ရေမှ ဂလူးကို့စ် ပြုလုပ်သော ဖြစ်စဉ် ဖြစ်သည်။ ဤဖြစ်စဉ်သည် အဓိကအားဖြင့် ကလိုရိုပလတ်စ် အတွင်း ဖြစ်ပြီး အစိမ်းရောင် ခြယ်ဆေး ကလိုရိုဖီးလ် ပါဝင်သည်။\n\nစုစုပေါင်း ညီမျှခြင်းမှာ 6CO2 + 6H2O → C6H12O6 + 6O2 ဖြစ်သည်။ ကလိုရိုဖီးလ်က အလင်းကို ဖမ်းယူပြီး ရေကို ခွဲကာ အောက်ဆီဂျင် ထုတ်ပေးသည်။ အပင်သည် ဂလူးကို့စ်ကို အသက်ရှူခြင်းနှင့် ကြီးထွားခြင်းအတွက် သုံးပြီး ပိုလျှံသော ဂလူးကို့စ်ကို ကစီအဖြစ် သိမ်းသည်။\n\nအလင်းပြင်းအား၊ ကာဗွန်ဒိုင်အောက်ဆိုက် ပြင်းအားနှင့် အပူချိန်တို့သည် အလင်းပေါင်းစပ်နှုန်းကို ထိခိုက်သည်။ အလင်း ပိုများလာလျှင် နှုန်း တက်လာသော်လည်း တစ်နေရာတွင် ကန့်သတ်ချက် ရောက်သည်။",
    glossary: [
      { term: "photosynthesis", meaningMy: "အလင်းပေါင်းစပ်ခြင်း", definition: "The process plants use to make glucose from carbon dioxide and water using light." },
      { term: "chlorophyll", meaningMy: "ကလိုရိုဖီးလ်", definition: "The green pigment that absorbs light for photosynthesis." },
      { term: "chloroplast", meaningMy: "ကလိုရိုပလတ်စ်", definition: "The organelle in plant cells where photosynthesis occurs." },
      { term: "glucose", meaningMy: "ဂလူးကို့စ်", definition: "A simple sugar produced by photosynthesis." },
      { term: "starch", meaningMy: "ကစီ", definition: "A storage carbohydrate made from extra glucose." },
    ],
    quiz: [
      {
        id: "p1",
        prompt: "Where does photosynthesis mainly take place?",
        choices: ["Mitochondria", "Chloroplasts", "Nucleus", "Ribosomes"],
        answer: 1,
        explainMy: "အလင်းပေါင်းစပ်ခြင်းသည် ကလိုရိုပလတ်စ် အတွင်း အဓိက ဖြစ်သည်။",
      },
      {
        id: "p2",
        prompt: "Which gas is released during photosynthesis?",
        choices: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen only"],
        answer: 2,
        explainMy: "ရေကို ခွဲသောအခါ အောက်ဆီဂျင် ထွက်လာသည်။ ညီမျှခြင်း၏ ညာဘက်တွင် O2 ရှိသည်။",
      },
      {
        id: "p3",
        prompt: "The green pigment that absorbs light is",
        choices: ["haemoglobin", "chlorophyll", "starch", "glucose"],
        answer: 1,
        explainMy: "အလင်းကို စုပ်ယူသော အစိမ်းရောင် ခြယ်ဆေးမှာ ကလိုရိုဖီးလ် ဖြစ်သည်။",
      },
      {
        id: "p4",
        prompt: "Plants store extra glucose mainly as",
        choices: ["protein", "fat only", "starch", "carbon dioxide"],
        answer: 2,
        explainMy: "ပိုလျှံသော ဂလူးကို့စ်ကို အပင်က ကစီအဖြစ် သိမ်းဆည်းသည်။",
      },
      {
        id: "p5",
        prompt: "Which raw materials are needed for photosynthesis?",
        choices: [
          "Oxygen and glucose",
          "Carbon dioxide and water",
          "Starch and oxygen",
          "Nitrogen and protein",
        ],
        answer: 1,
        explainMy: "အလင်းပေါင်းစပ်ခြင်းအတွက် ကာဗွန်ဒိုင်အောက်ဆိုက်နှင့် ရေ လိုအပ်သည်။",
      },
    ],
  },
  {
    id: "cell-structure",
    subject: "Biology",
    title: "Cell structure",
    titleMy: "ဆဲလ် ဖွဲ့စည်းပုံ",
    grade: "Grade 12 Biology",
    passage:
      "The cell is the basic unit of life. The cell membrane controls what enters and leaves the cell. The nucleus contains genetic material and controls cell activities. Mitochondria release energy from glucose during respiration. Ribosomes make proteins. Plant cells also have a cellulose cell wall, chloroplasts for photosynthesis, and a large permanent vacuole. Animal cells do not have a cell wall or chloroplasts. Organelles allow different jobs to happen in different parts of the cell at the same time.",
    explanationMy:
      "ဆဲလ်သည် သက်ရှိတို့၏ အခြေခံယူနစ် ဖြစ်သည်။ ဆဲလ်အမြှေးပါးသည် ဆဲလ်အတွင်းသို့ ဝင်ခြင်းနှင့် ထွက်ခြင်းကို ထိန်းချုပ်သည်။ နျူကလိယပ်စ်တွင် မျိုးရိုးဗီဇ ပစ္စည်း ပါရှိပြီး ဆဲလ်၏ လုပ်ဆောင်ချက်များကို ထိန်းသည်။\n\nမိုင်တိုကွန်ဒရီးယားသည် အသက်ရှူခြင်းအတွင်း ဂလူးကို့စ်မှ စွမ်းအင် ထုတ်ပေးသည်။ ရိုင်ဘိုဆုမ်းသည် ပရိုတင်း ပြုလုပ်သည်။ အပင်ဆဲလ်တွင် ဆယ်လူလိုစ် ဆဲလ်နံရံ၊ အလင်းပေါင်းစပ်ရန် ကလိုရိုပလတ်စ်နှင့် ကြီးမားသော ဗက်ကူအိုလ် ပါရှိသည်။ တိရစ္ဆာန်ဆဲလ်တွင် ဆဲလ်နံရံနှင့် ကလိုရိုပလတ်စ် မရှိပါ။\n\nအော်ဂင်နဲလ်များ ရှိခြင်းကြောင့် ဆဲလ်၏ အစိတ်အပိုင်း အသီးသီးတွင် အလုပ်များကို တစ်ချိန်တည်း လုပ်ဆောင်နိုင်သည်။",
    glossary: [
      { term: "cell membrane", meaningMy: "ဆဲလ်အမြှေးပါး", definition: "The outer boundary that controls movement of substances into and out of the cell." },
      { term: "nucleus", meaningMy: "နျူကလိယပ်စ်", definition: "The organelle that contains DNA and controls the cell." },
      { term: "mitochondria", meaningMy: "မိုင်တိုကွန်ဒရီးယား", definition: "Organelles that release energy during respiration." },
      { term: "ribosome", meaningMy: "ရိုင်ဘိုဆုမ်း", definition: "The structure that makes proteins." },
      { term: "cell wall", meaningMy: "ဆဲလ်နံရံ", definition: "A rigid cellulose layer outside the membrane of a plant cell." },
    ],
    quiz: [
      {
        id: "c1",
        prompt: "Which structure controls what enters and leaves the cell?",
        choices: ["Cell wall", "Cell membrane", "Vacuole", "Starch grain"],
        answer: 1,
        explainMy: "ဆဲလ်အမြှေးပါးသည် ဆဲလ်အတွင်း ဝင်ထွက်မှုကို ထိန်းချုပ်သည်။ ဆဲလ်နံရံသည် အပင်ဆဲလ်ကို အကာအကွယ် ပေးသော်လည်း ရွေးချယ် ထိန်းချုပ်မှုကို အမြှေးပါးက လုပ်သည်။",
      },
      {
        id: "c2",
        prompt: "The nucleus is important because it",
        choices: [
          "makes glucose from light",
          "contains genetic material and controls the cell",
          "is found only in animal cells",
          "stores only water",
        ],
        answer: 1,
        explainMy: "နျူကလိယပ်စ်တွင် မျိုးရိုးဗီဇ ပစ္စည်း ပါရှိပြီး ဆဲလ်လုပ်ဆောင်ချက်များကို ထိန်းချုပ်သည်။",
      },
      {
        id: "c3",
        prompt: "Which organelle releases energy from glucose?",
        choices: ["Ribosome", "Chloroplast", "Mitochondrion", "Cell wall"],
        answer: 2,
        explainMy: "မိုင်တိုကွန်ဒရီးယားသည် အသက်ရှူခြင်းဖြင့် ဂလူးကို့စ်မှ စွမ်းအင် ထုတ်ပေးသည်။",
      },
      {
        id: "c4",
        prompt: "Which feature is found in a typical plant cell but not in an animal cell?",
        choices: ["Nucleus", "Cell membrane", "Cell wall", "Mitochondria"],
        answer: 2,
        explainMy: "အပင်ဆဲလ်တွင် ဆယ်လူလိုစ် ဆဲလ်နံရံ ရှိပြီး တိရစ္ဆာန်ဆဲလ်တွင် မရှိပါ။",
      },
      {
        id: "c5",
        prompt: "Ribosomes are the site of",
        choices: ["protein synthesis", "photosynthesis", "water storage", "digestion of the cell wall"],
        answer: 0,
        explainMy: "ရိုင်ဘိုဆုမ်းသည် ပရိုတင်း ပြုလုပ်ရာ နေရာ ဖြစ်သည်။",
      },
    ],
  },
  {
    id: "quadratic",
    subject: "Mathematics",
    title: "Quadratic equations",
    titleMy: "နှစ်ထပ်ကိန်း ညီမျှခြင်းများ",
    grade: "Grade 12 Mathematics",
    passage:
      "A quadratic equation has the form ax^2 + bx + c = 0, where a is not zero. The solutions are the values of x that make the equation true. One method is factorisation: rewrite the quadratic as a product of two linear factors and set each factor equal to zero. Another method is the quadratic formula, x = [-b ± sqrt(b^2 - 4ac)] / (2a). The discriminant D = b^2 - 4ac tells the nature of the roots. If D > 0 there are two different real roots, if D = 0 there is one repeated real root, and if D < 0 there are no real roots. The graph of y = ax^2 + bx + c is a parabola.",
    explanationMy:
      "နှစ်ထပ်ကိန်း ညီမျှခြင်း၏ ပုံစံမှာ ax^2 + bx + c = 0 ဖြစ်ပြီး a သည် သုည မဖြစ်ရပါ။ ညီမျှခြင်းကို မှန်ကန်စေသော x တန်ဖိုးများကို အဖြေ သို့မဟုတ် အမြစ်ဟု ခေါ်သည်။\n\nဖြေရှင်းနည်း တစ်ခုမှာ အချက်ပြကိန်းခွဲခြင်း ဖြစ်သည်။ နှစ်ထပ်ကိန်းကို တစ်ထပ်ကိန်း နှစ်ခု၏ မြှောက်လဒ်အဖြစ် ပြန်ရေးပြီး အချက်တစ်ခုစီကို သုညနှင့် ညီအောင် ထားသည်။ နောက်နည်းမှာ နှစ်ထပ်ကိန်း ပုံသေနည်း x = [-b ± sqrt(b^2 - 4ac)] / (2a) ဖြစ်သည်။\n\nခွဲခြားကိန်း D = b^2 - 4ac သည် အမြစ်များ၏ သဘောကို ပြသည်။ D > 0 ဆိုလျှင် မတူညီသော အစစ်အမြစ် နှစ်ခု၊ D = 0 ဆိုလျှင် ထပ်နေသော အစစ်အမြစ် တစ်ခု၊ D < 0 ဆိုလျှင် အစစ်အမြစ် မရှိပါ။ y = ax^2 + bx + c ၏ ဂရပ်သည် ပါရာဘိုလာ ဖြစ်သည်။",
    glossary: [
      { term: "quadratic equation", meaningMy: "နှစ်ထပ်ကိန်း ညီမျှခြင်း", definition: "An equation of the form ax^2 + bx + c = 0 with a not equal to zero." },
      { term: "root", meaningMy: "အမြစ်", definition: "A value of x that satisfies the equation." },
      { term: "factorisation", meaningMy: "အချက်ပြကိန်းခွဲခြင်း", definition: "Writing an expression as a product of simpler factors." },
      { term: "discriminant", meaningMy: "ခွဲခြားကိန်း", definition: "The value b^2 - 4ac, which shows the nature of the roots." },
      { term: "parabola", meaningMy: "ပါရာဘိုလာ", definition: "The U-shaped graph of a quadratic function." },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Which equation is quadratic?",
        choices: ["2x + 3 = 0", "x^2 - 5x + 6 = 0", "1/x = 4", "x^3 = 8"],
        answer: 1,
        explainMy: "နှစ်ထပ်ကိန်း ညီမျှခြင်းတွင် x ၏ အမြင့်ဆုံး ထပ်ကိန်းသည် ၂ ဖြစ်ရသည်။ x^2 - 5x + 6 = 0 သည် ထိုပုံစံ ဖြစ်သည်။",
      },
      {
        id: "q2",
        prompt: "The roots of (x - 2)(x - 3) = 0 are",
        choices: ["x = 2 and x = 3", "x = -2 and x = -3", "x = 5 only", "x = 6 only"],
        answer: 0,
        explainMy: "မြှောက်လဒ် သုည ဖြစ်လျှင် အချက်တစ်ခုခု သုည ဖြစ်ရသည်။ ထို့ကြောင့် x = 2 သို့မဟုတ် x = 3 ဖြစ်သည်။",
      },
      {
        id: "q3",
        prompt: "The discriminant of ax^2 + bx + c = 0 is",
        choices: ["b^2 + 4ac", "b^2 - 4ac", "2a + b", "c^2 - ab"],
        answer: 1,
        explainMy: "ခွဲခြားကိန်းမှာ D = b^2 - 4ac ဖြစ်သည်။",
      },
      {
        id: "q4",
        prompt: "If the discriminant is negative, the quadratic has",
        choices: [
          "two different real roots",
          "one repeated real root",
          "no real roots",
          "infinitely many roots",
        ],
        answer: 2,
        explainMy: "D < 0 ဖြစ်လျှင် အစစ်ကိန်း အမြစ် မရှိပါ။",
      },
      {
        id: "q5",
        prompt: "The graph of y = x^2 - 4 is",
        choices: ["a straight line", "a circle", "a parabola", "a hyperbola only"],
        answer: 2,
        explainMy: "နှစ်ထပ်ကိန်း ဖန်ရှင်၏ ဂရပ်သည် ပါရာဘိုလာ ဖြစ်သည်။",
      },
    ],
  },
];

export function listTopics() {
  return topics.map(({ id, subject, title, titleMy, grade }) => ({
    id,
    subject,
    title,
    titleMy,
    grade,
  }));
}

export function getTopic(id) {
  return topics.find((topic) => topic.id === id) ?? null;
}

const STOP = new Set([
  "the", "and", "for", "that", "with", "from", "this", "are", "was", "were", "have", "has",
  "into", "than", "then", "they", "their", "which", "when", "what", "where", "will", "can",
  "not", "but", "its", "also", "using", "used", "each", "more", "such", "about", "over",
]);

export function matchTopic(text) {
  const words = tokenize(text);
  if (words.length === 0) return null;
  let best = null;
  let bestScore = 0;
  for (const topic of topics) {
    const hay = tokenize(`${topic.title} ${topic.passage} ${topic.glossary.map((g) => g.term).join(" ")}`);
    const set = new Set(hay);
    let score = 0;
    for (const word of words) {
      if (set.has(word)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }
  if (!best || bestScore < 3) return null;
  return { topic: best, score: bestScore };
}

export function tokenize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9+\- ]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP.has(word));
}

export function fallbackFromPassage(text) {
  const matched = matchTopic(text);
  if (matched) {
    return {
      source: "sample-bank",
      matchedTopicId: matched.topic.id,
      title: matched.topic.title,
      titleMy: matched.topic.titleMy,
      subject: matched.topic.subject,
      passage: text.trim() || matched.topic.passage,
      explanationMy: matched.topic.explanationMy,
      glossary: matched.topic.glossary,
      quiz: matched.topic.quiz,
      note: "Matched a built-in lesson from the pasted text. Offline sample bank.",
    };
  }

  const terms = uniqueTerms(text).slice(0, 6);
  const glossary = terms.map((term) => ({
    term,
    meaningMy: "စာပိုဒ်ထဲရှိ အဓိက စကားလုံး",
    definition: `A key term from the pasted passage: ${term}.`,
  }));
  const quiz = buildFallbackQuiz(terms, text);
  return {
    source: "offline-fallback",
    matchedTopicId: null,
    title: "Pasted passage",
    titleMy: "ကူးထည့်ထားသော စာပိုဒ်",
    subject: "General",
    passage: text.trim(),
    explanationMy:
      "ဤစာပိုဒ်သည် ထည့်သွင်းထားသော နမူနာသင်ခန်းစာနှင့် မကိုက်ညီပါ။ အော့ဖ်လိုင်းမုဒ်တွင် စာပိုဒ်ကို အင်္ဂလိပ်အတိုင်း ပြထားပြီး အဓိက စကားလုံးများကို ဝေါဟာရဇယားတွင် စုထားသည်။\n\nကျောင်းသားသည် စာပိုဒ်ကို ဖတ်ပြီး အဓိက အကြောင်းအရာကို မိမိစကားဖြင့် ပြန်ပြောကြည့်ပါ။ မသိသော စကားလုံးကို ဝေါဟာရဇယားတွင် မှတ်သားပါ။ ပိုတိကျသော မြန်မာရှင်းလင်းချက် လိုပါက ဆရာ သို့မဟုတ် အွန်လိုင်း မော်ဒယ်ကို အသုံးပြုနိုင်သည်။\n\nအောက်ပါ မေးခွန်းများသည် စာပိုဒ်ထဲရှိ စကားလုံးများကို မှတ်မိခြင်း ရှိမရှိ စစ်ဆေးရန် ဖြစ်သည်။",
    glossary: glossary.length
      ? glossary
      : [{ term: "passage", meaningMy: "စာပိုဒ်", definition: "The text the student pasted." }],
    quiz,
    note: "No close sample lesson matched. Showing an offline study scaffold.",
  };
}

function uniqueTerms(text) {
  const counts = new Map();
  for (const word of tokenize(text)) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([word]) => word);
}

function buildFallbackQuiz(terms, text) {
  const pool = terms.length >= 4 ? terms : ["passage", "meaning", "example", "review", ...terms];
  const snippet = text.trim().slice(0, 180);
  return [0, 1, 2, 3, 4].map((index) => {
    const term = pool[index % pool.length];
    const distractors = pool.filter((item) => item !== term).slice(0, 3);
    while (distractors.length < 3) distractors.push(`option-${distractors.length + 1}`);
    const choices = shuffle([term, ...distractors]);
    return {
      id: `f${index + 1}`,
      prompt: `Which key term appears in this study passage? Context: "${snippet}${text.trim().length > 180 ? "…" : ""}"`,
      choices,
      answer: choices.indexOf(term),
      explainMy: `စာပိုဒ်ထဲတွင် "${term}" ဟူသော စကားလုံး ပါဝင်သည်။ မေးခွန်းကို ဖြေပြီးနောက် စာပိုဒ်ကို ပြန်ဖတ်ပြီး အဓိပ္ပာယ်ကို မှတ်သားပါ။`,
    };
  });
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = (i * 7 + 3) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function lessonFromTopic(topic) {
  return {
    source: "sample-bank",
    matchedTopicId: topic.id,
    title: topic.title,
    titleMy: topic.titleMy,
    subject: topic.subject,
    passage: topic.passage,
    explanationMy: topic.explanationMy,
    glossary: topic.glossary,
    quiz: topic.quiz,
    note: "Built-in sample lesson. Works without an API key.",
  };
}
