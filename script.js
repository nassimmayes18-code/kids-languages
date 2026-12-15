
// Stockage sécurisé pour TrebEdit
const safeStorage = {
    getItem(key) {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            return null;
        }
    },

    setItem(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (error) {
            console.warn("Stockage indisponible.");
        }
    }
};

const lessons = {
 animals: {
  title:"🐶 Animaux",
  words:[
   ["🐱","Cat","قِطَّة","Chat"],
   ["🐶","Dog","كَلْب","Chien"],
   ["🐰","Rabbit","أَرْنَب","Lapin"],
   ["🦁","Lion","أَسَد","Lion"],
   ["🐘","Elephant","فِيل","Éléphant"],
   ["🐴","Horse","حِصَان","Cheval"]
  ]
 },
 colors:{
  title:"🎨 Couleurs",
  words:[
   ["🔴","Red","أَحْمَر","Rouge"],
   ["🔵","Blue","أَزْرَق","Bleu"],
   ["🟢","Green","أَخْضَر","Vert"],
   ["🟡","Yellow","أَصْفَر","Jaune"],
   ["⚫","Black","أَسْوَد","Noir"],
   ["⚪","White","أَبْيَض","Blanc"]
  ]
 },
 numbers:{
  title:"🔢 Nombres",
  words:[
   ["1️⃣","One","وَاحِد","Un"],
   ["2️⃣","Two","اِثْنَان","Deux"],
   ["3️⃣","Three","ثَلَاثَة","Trois"],
   ["4️⃣","Four","أَرْبَعَة","Quatre"],
   ["5️⃣","Five","خَمْسَة","Cinq"],
   ["6️⃣","Six","سِتَّة","Six"],
   ["7️⃣","Seven","سَبْعَة","Sept"],
   ["8️⃣","Eight","ثَمَانِيَة","Huit"],
   ["9️⃣","Nine","تِسْعَة","Neuf"],
   ["🔟","Ten","عَشَرَة","Dix"]
  ]
 },
 fruits:{
  title:"🍎 Fruits",
  words:[
   ["🍎","Apple","تُفَّاحَة","Pomme"],
   ["🍌","Banana","مَوْز","Banane"],
   ["🍊","Orange","بُرْتُقَال","Orange"],
   ["🍇","Grapes","عِنَب","Raisins"],
   ["🍓","Strawberry","فَرَاوِلَة","Fraise"]
  ]
 },
 school:{
  title:"🎒 École",
  words:[
   ["📚","Book","كِتَاب","Livre"],
   ["✏️","Pencil","قَلَم رَصَاص","Crayon"],
   ["📏","Ruler","مِسْطَرَة","Règle"],
   ["🎒","Schoolbag","حَقِيبَة","Cartable"],
   ["🏫","School","مَدْرَسَة","École"]
  ]
 },
 family:{
  title:"👨‍👩‍👧 Famille",
  words:[
   ["👨","Father","أَب","Père"],
   ["👩","Mother","أُمّ","Mère"],
   ["👦","Brother","أَخ","Frère"],
   ["👧","Sister","أُخْت","Sœur"],
   ["👴","Grandfather","جَدّ","Grand-père"]
  ]
 },
 body:{
  title:"👀 Corps",
  words:[
   ["👁️","Eye","عَيْن","Œil"],
   ["👃","Nose","أَنْف","Nez"],
   ["👄","Mouth","فَم","Bouche"],
   ["👂","Ear","أُذُن","Oreille"],
   ["✋","Hand","يَد","Main"],
   ["🦶","Foot","قَدَم","Pied"]
  ]
 },
 nature:{
  title:"🌳 Nature",
  words:[
   ["☀️","Sun","شَمْس","Soleil"],
   ["🌙","Moon","قَمَر","Lune"],
   ["⭐","Star","نَجْمَة","Étoile"],
   ["🌳","Tree","شَجَرَة","Arbre"],
   ["🌸","Flower","زَهْرَة","Fleur"]
  ]
 },
 greetings:{
  title:"👋 Salutations",
  words:[
   ["👋","Hello","مَرْحَبًا","Bonjour"],
   ["🌞","Good morning","صَبَاحُ الْخَيْر","Bonjour"],
   ["😊","Thank you","شُكْرًا","Merci"],
   ["🙏","Please","مِنْ فَضْلِكَ","S'il te plaît"],
   ["👋","Goodbye","إِلَى اللِّقَاء","Au revoir"]
  ]
 }
};

let language = "en";
let category = "animals";
let index = 0;

let points = Number(safeStorage.getItem("points")) || 0;
let learned = JSON.parse(
 safeStorage.getItem("learned") || "[]"
);

let answered = false;
let correctAnswer = "";

function save(){
 safeStorage.setItem("points",points);
 safeStorage.setItem("learned",JSON.stringify(learned));
}

function updateStats(){
 document.getElementById("points").textContent=points;
 document.getElementById("learned").textContent=learned.length;
 document.getElementById("level").textContent=
 Math.floor(points/50)+1;

 let progress=points%50;

 document.getElementById("rewardProgress").style.width=
 (progress*2)+"%";

 document.getElementById("rewardPoints").textContent=
 progress+" / 50 ⭐";

 document.getElementById("rewardText").textContent=
 "Encore "+(50-progress)+" points pour le niveau suivant !";
}

function setLanguage(lang){
 language=lang;

 document.getElementById("enBtn").style.outline=
 lang==="en"?"3px solid #ffca54":"none";

 document.getElementById("arBtn").style.outline=
 lang==="ar"?"3px solid #ffca54":"none";

 render();
 newQuiz();
}

function createCategories(){
 const area=document.getElementById("categories");
 area.innerHTML="";

 Object.keys(lessons).forEach(key=>{
  const button=document.createElement("button");
  button.className="category";
  button.textContent=lessons[key].title;

  if(key===category)button.classList.add("active");

  button.onclick=()=>{
   category=key;
   index=0;
   createCategories();
   render();
  };

  area.appendChild(button);
 });
}

function render(){
 const lesson=lessons[category];
 const word=lesson.words[index];

 document.getElementById("lessonTitle").textContent=lesson.title;
 document.getElementById("picture").textContent=word[0];

 const target=document.getElementById("targetWord");
 target.textContent=language==="en"?word[1]:word[2];
 target.className=language==="ar"?"ar":"";

 document.getElementById("translit").textContent=
 language==="ar"?"العربية":"English";

 document.getElementById("translation").textContent=
 word[3];

}

function next(){
 index=(index+1)%lessons[category].words.length;
 render();
}

function previous(){
 index=(index-1+lessons[category].words.length)%
 lessons[category].words.length;
 render();
}

function markLearned(){
 const key=language+"-"+category+"-"+index;

 if(learned.includes(key)){
  alert("Tu connais déjà ce mot ! 😊");
  return;
 }

 learned.push(key);
 points+=5;
 save();
 updateStats();
 alert("Bravo ! +5 étoiles ⭐");
}


function speak() {
    const word = lessons[category].words[index];
    const text = language === "en" ? word[1] : word[2];

    if (!("speechSynthesis" in window)) {
        alert("La lecture audio n'est pas disponible.");
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = language === "ar" ? "ar-SA" : "en-US";
    utterance.rate = 0.8;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();

    let voice;

    if (language === "ar") {
        voice = voices.find(v =>
            v.lang.toLowerCase().startsWith("ar")
        );
    } else {
        voice = voices.find(v =>
            v.lang.toLowerCase().startsWith("en")
        );
    }

    if (voice) {
        utterance.voice = voice;
    }

    window.speechSynthesis.speak(utterance);
}

function newQuiz(){
 answered=false;

 const all=Object.values(lessons).flatMap(
 lesson=>lesson.words
 );

 const correct=all[Math.floor(Math.random()*all.length)];

 correctAnswer=language==="en"?correct[1]:correct[2];

 document.getElementById("quizEmoji").textContent=correct[0];

 document.getElementById("question").textContent=
 "Comment dit-on "+correct[3]+" en "+
 (language==="en"?"anglais ?":"arabe ?");

 let options=[correct];

 while(options.length<4){
  const option=all[Math.floor(Math.random()*all.length)];
  const value=language==="en"?option[1]:option[2];

  if(!options.some(item=>
   (language==="en"?item[1]:item[2])===value
  )){
   options.push(option);
  }
 }

 options.sort(()=>Math.random()-0.5);

 const area=document.getElementById("answers");
 area.innerHTML="";

 document.getElementById("feedback").textContent="";

 options.forEach(option=>{
  const value=language==="en"?option[1]:option[2];

  const button=document.createElement("button");
  button.textContent=value;

  if(language==="ar")button.dir="rtl";

  button.onclick=()=>checkAnswer(value,button);

  area.appendChild(button);
 });
}

function checkAnswer(value,button){
 if(answered)return;

 if(value===correctAnswer){
  answered=true;
  button.style.background="#c8f5dc";

  document.getElementById("feedback").textContent=
  "🎉 Bravo ! +10 points !";

  points+=10;
  save();
  updateStats();

  document.querySelectorAll(".answers button").forEach(b=>{
   b.disabled=true;
  });

 }else{
  button.style.background="#ffd9e2";
  button.disabled=true;

  document.getElementById("feedback").textContent=
  "😊 Essaie encore !";
 }
}

createCategories();
render();
updateStats();
newQuiz();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(() => console.log("Application prête !"))
      .catch((error) => console.log("Erreur :", error));
  });
}


