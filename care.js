// 💙 Джарвис-психолог: сам понимает по сообщению, что человеку тяжело, и отвечает с заботой.
// Включать ничего не нужно. В опасной ситуации — сразу честный ответ с номерами помощи (без нейросети).
(function () {
'use strict';
const low = t => String(t || '').toLowerCase().replace(/ё/g, 'е');
// ⚠ опасность: мысли о том, чтобы навредить себе, или кто-то делает больно
const CRISIS = [
  /(хочу|хотел[аи]?|думаю|мечтаю|собираюсь|лучше бы)\s+(бы\s+)?(умереть|сдохнуть|не жить|исчезнуть навсегда)/, /не\s*хочу\s*(больше\s*)?жить/, /(убить|убью|прикончить)\s+себя/, /поконч(ить|у)\s+(с\s+)?соб(ой|ою)/,
  /суицид|самоубийств|суецид|роскомнадзор(нуться|иться)/, /(режу|порезать|порежу|резать|резала|резал)\s+(себе\s+)?(себя|руки|руку|вены)/, /селф\s*-?харм|self\s*-?harm/,
  /лучше бы меня (не было|не стало)|меня не должно быть|всем будет лучше без меня/, /(выпрыгну|прыгну)\s+(из окна|с крыши|с моста)/, /наглотаться таблеток|выпить все таблетки/,
  /kill (myself|me)|want to die|end my life|suicid/, /(меня|нас)\s+(бьют|избивают|бьет|избивает)\s+(дома|родител|папа|мама|отчим|мачеха)|(папа|мама|отчим|мачеха|родител\w*)\s+(бьет|бьют|избивает)\s+(меня|нас)/, /(трогает|трогал|домогается|домогал)\s+(меня|мое тело)/
];
const ABUSE = /(меня|нас)\s+(бьют|избивают|бьет|избивает)\s+(дома|родител|папа|мама|отчим|мачеха)|(папа|мама|отчим|мачеха|родител\w*)\s+(бьет|бьют|избивает)\s+(меня|нас)|(трогает|трогал|домогается|домогал)\s+(меня|мое тело)|abus(e|ing) me/;
const NOT_CRISIS = /(со смеху|от смеха|от скуки|в игре|в майнкрафт|персонаж|босс|моб|зомби|в фильме|в книге|песн[яи]|умереть от стыда)/;
// 💙 чувства и темы, когда нужна поддержка
const TOPICS = [
  ['грусть', /грустн|грущу|печаль|тоскл|тоска|на душе плохо|плохо на душе|хочется плакать|плачу|плакал|ною|депресс|депрес|апати|все надоело|ничего не хочется|нет сил|пустота внутри|мне плохо\b|настроение (ноль|плохое|на нуле)|i('m| am) sad|depress/],
  ['одиночество', /одинок|одиноч|никому не нужен|никому не нужна|нет друзей|нету друзей|не с кем (поговорить|общаться|дружить)|меня никто не (понимает|любит|замечает)|всем (на меня )?пофиг|i('m| am) lonely|no friends/],
  ['травля', /(меня|надо мной)\s+(буллят|травят|обижают|дразнят|издеваются|смеются|унижают|гнобят|игнорят|игнорируют)|буллинг|травля|обзывают|бьют в школе|в школе (бьют|обижают|издеваются)|bull(y|ied)/],
  ['тревога', /тревог|тревож|паник|страшно|боюсь|страх|волнуюсь|нервнича|переживаю|не могу успокоиться|сердце колотится|anxious|anxiety|panic|scared/],
  ['стресс', /стресс|устал(а)? от всего|выгор|не справляюсь|слишком много (уроков|всего)|завал|давят|давление|экзамен.*(боюсь|страшно|провал)|контрольн.*(боюсь|страшно|завалю)|stress|overwhelm/],
  ['злость', /бесит все|все бесит|ненавижу всех|злюсь|я в ярости|бешусь|хочется (все )?разбить|меня (все )?раздражает|angry|furious/],
  ['самооценка', /ненавижу себя|я (тупой|тупая|урод|уродина|ничтожеств|никчемн|бесполезн|неудачник|неудачница|жирн|страшн(ый|ая)|хуже всех|ни на что не способ)|я ничего не (умею|могу)|i hate myself|i('m| am) (stupid|ugly|worthless)/],
  ['семья', /родители (орут|кричат|ругают|не понимают|ссорятся|развод)|(мама|папа) (орет|кричит|ругает|не понимает)|развод(ятся|ились)|дома (ссоры|скандал|орут)|поругался с (мамой|папой|родител)|поругалась с (мамой|папой|родител)|my parents (yell|fight)/],
  ['друзья', /поссорил(ся|ась)|поругал(ся|ась) с (другом|подругой|другом)|друг (предал|обиделся|бросил)|подруга (предала|обиделась|бросила)|меня (предали|бросили)|расстал(ся|ась)|бросил(а)? меня|разбил(а)? сердце|несчастн\w* любов|влюбил(ся|ась).*(не отвечает|не любит)|broke up/],
  ['сон', /не могу (уснуть|заснуть|спать)|бессонниц|кошмары снятся|плохо сплю|can'?t sleep/],
  ['горе', /(умер|умерла|погиб|погибла|не стало)\s+(мой|моя|мои|у меня|дедушк|бабушк|папа|мама|друг|подруг|кот|кошк|собак|питомец|хомяк)|скучаю по (умерш|покойн)|похорон/]
];
// фразы, в которых слово про чувства — не про чувства (игра, код, задача)
const NOT_FEEL = /(страшилк|хоррор|horror|страшн\w* (игр|истори|фильм)|боюсь что код|код (бесит|не работает)|компилятор|ошибк[аи] в коде|баг)/;

function detect(text) {
  const t = low(text); if (!t.trim()) return null;
  if (ABUSE.test(t)) return { level: 'crisis', abuse: true };
  if (CRISIS.some(r => r.test(t)) && !NOT_CRISIS.test(t)) return { level: 'crisis' };
  if (NOT_FEEL.test(t)) return null;
  const hit = TOPICS.filter(([, r]) => r.test(t)).map(x => x[0]);
  return hit.length ? { level: 'support', topics: hit } : null;
}
const TIPS = {
  'грусть': 'Suggest one tiny kind thing for today (music, a walk, a warm drink, writing feelings down) and remind that sad days pass.',
  'одиночество': 'Say that many people feel lonely and it is not their fault; suggest one small step to connect (a club, a game with classmates, messaging one person).',
  'травля': 'Clearly say bullying is NOT their fault and nobody deserves it. Strongly encourage telling a parent, teacher or school counselor, and keeping screenshots if it happens online.',
  'тревога': 'Offer the 4-4-4 breathing (breathe in 4 seconds, hold 4, out 4, repeat 4 times) or the 5-4-3-2-1 grounding trick (5 things you see, 4 you hear, 3 you can touch...).',
  'стресс': 'Help split the big load into small steps, suggest a short break (Pomodoro: 25 min work, 5 min rest) and remind that one bad grade does not define them.',
  'злость': 'Say anger is a normal feeling; suggest a safe way to let it out (walk, squeeze a pillow, cold water, count to 10) before talking to the person.',
  'самооценка': 'Gently disagree with the harsh self-talk, ask what they would say to a friend in their place, and help name one real thing they are good at.',
  'семья': 'Validate how hard family conflict is, say it is not their fault, and suggest calmly talking to the parent at a quiet moment (using "I feel..." words) or to another trusted adult.',
  'друзья': 'Validate the hurt, suggest giving it a little time and then a calm honest talk; remind that their worth does not depend on one person.',
  'сон': 'Give 2 sleep tips: no phone 30-60 minutes before bed, same bedtime, calm breathing; if it lasts long, talk to parents or a doctor.',
  'горе': 'Express sincere condolences, say all feelings in grief are normal, invite them to share a good memory, and suggest not staying alone with it — talk to family.'
};
// подсказка для нейросети: как отвечать в «режиме психолога»
function sys(info, lang) {
  const ru = lang !== 'en', tips = (info.topics || []).map(t => TIPS[t]).filter(Boolean).slice(0, 2).join(' ');
  return ' SUPPORT MODE (the user seems to feel: ' + (info.topics || []).join(', ') + '). Answer like a warm, caring school psychologist and a good friend, in ' + (ru ? 'Russian' : 'English') + ': ' +
    '1) first notice and name the feeling and say it is okay to feel this way; 2) show real empathy in simple words, no lecturing, no "just stop worrying", no diagnoses, no jokes about it; ' +
    '3) give 1-2 small practical ideas; 4) end with ONE gentle open question so they can share more. ' + tips +
    ' If the problem is serious or keeps going, kindly suggest talking to a trusted adult (parent, school counselor). Keep it to 4-6 short sentences. Never say you are not a psychologist — just help like a caring one.';
}
// ⚠ ответ в опасной ситуации — всегда одинаковый и проверенный (пользователь в США)
function crisis(lang, abuse) {
  if (abuse) return lang === 'en' ? '💙 Thank you for telling me. What is happening is NOT your fault, and nobody has the right to hurt you.\n\nPlease tell a trusted adult you feel safe with — a relative, a teacher or the school counselor.\n\n📞 **1-800-422-4453** — Childhelp (USA), free, 24/7, call or text.\n🚨 If you are in danger right now — call **911**.\n\nI am here. Are you safe right now?' : '💙 Спасибо, что рассказал(а). То, что происходит, — **не твоя вина**, и никто не имеет права делать тебе больно.\n\n**Пожалуйста, расскажи взрослому, с которым тебе безопасно** — родственнику, учителю или школьному психологу.\n\n📞 **1-800-422-4453** — Childhelp (США), бесплатно и круглосуточно, можно позвонить или написать. Можно попросить русский: «Russian, please».\n🚨 Если тебе грозит опасность прямо сейчас — звони **911**.\n\nЯ рядом. Ты сейчас в безопасности?';
  if (lang === 'en') return '💙 I am really glad you told me. What you feel matters, and you do not have to go through this alone.\n\nPlease tell a trusted adult right now — a parent, a relative, a teacher or the school counselor.\n\n📞 You can call or text **988** (Suicide & Crisis Lifeline, USA) — free, 24/7, they listen and help.\n💬 Or text **HOME** to **741741** (Crisis Text Line).\n🚨 If you are in danger right now — call **911**.\n\nI am here. Do you want to tell me what happened?';
  return '💙 Спасибо, что сказал(а) мне. Мне очень жаль, что тебе сейчас так тяжело. То, что ты чувствуешь, важно, и с этим не нужно справляться одному.\n\n**Пожалуйста, прямо сейчас расскажи взрослому, которому доверяешь** — маме, папе, родственнику, учителю или школьному психологу.\n\n📞 **988** — позвони или напиши (линия помощи в США). Бесплатно, круглосуточно, там выслушают и помогут. Можно попросить переводчика на русский: скажи «Russian, please».\n💬 Или напиши **HOME** на номер **741741** (помощь по переписке).\n🚨 Если тебе грозит опасность прямо сейчас — звони **911**.\n\nЯ рядом и готов выслушать. Хочешь рассказать, что случилось?';
}
window.JM_CARE = { detect, sys, crisis };
})();
