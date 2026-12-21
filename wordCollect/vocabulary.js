const VOCAB_EXPRESSIONS = { title: 'Expressions', color: '#7700ff', words: kExpressions };

const VOCABULARY_DATA = [
  kVegetablePlant, // Vegetable (61)
  kClothAccessory, // Cloth Accessory (96)
  VOCAB_EXPRESSIONS, // Expressions (63)
  kHousing, // Housing (28)
  VOCAB_COLLOCATIONS, // Collocations (311)
  kHouseAreaPart, // House Part (26)
  VOCAB_CONJUNCTION, // conjunction (12)
  VOCAB_SCHOOL_SUPPLIES, // school supplies (47)
  VOCAB_DAILY_ACTIVITIES, // daily activities (56)
  VOCAB_SEA, // sea (27)
  VOCAB_NUMBER, // number (22)
  VOCAB_SHOPPING, // shopping (39)
  VOCAB_FURNITURE, // bed room (25)
  VOCAB_FRIENDS, // friends (15)
  VOCAB_KITCHEN, // kitchen (56)
  VOCAB_JEWELLERY, // jewellery (14)
  VOCAB_ENVIRONMENT, // environment (53)
  VOCAB_LIVING_ROOM, // living room (28)
  VOCAB_HOSPITAL, // hospital (30)
  VOCAB_COMPUTER, // computer (44)
  VOCAB_HOUSEWORK, // housework (20)
  VOCAB_SHOP_TYPES, // shop (17)
  VOCAB_ENTERTAINMENT, // entertainment (11)
  VOCAB_TRAVEL, // travel (24)
  VOCAB_MID_AUTUMN_FESTIVAL, // mid-autumn festival (13)
  VOCAB_SPORT, // sport (32)
  VOCAB_HOMETOWN, // hometown (31)
  VOCAB_WEDDING, // wedding (19)
  VOCAB_AIRPORT, // airport (14)
  VOCAB_TYPE_OF_MONEY, // type of money (14)
  VOCAB_HEATH, // heath (51)
  VOCAB_TIME, // time (15)
  VOCAB_PUBLIC_TRANSPORT, // public transport (33)
  VOCAB_TRANSPORTATION, // transportation (51)
  VOCAB_TASTING, // tasting (9)
  VOCAB_NATURAL_DISASTERS, // natural disasters (20)
  VOCAB_CHARACTER, // character (108)
  VOCAB_EMOTION_FEELING, // emotion, feeling (17)
  VOCAB_DRINK, // drink (20)
  VOCAB_FLOWERS, // flowers (20)
  VOCAB_MOVIE, // movie (16)
  VOCAB_FOOTBALL, // football (35)
  VOCAB_CHRISTMAS, // christmas (15)
  VOCAB_FOOD, // food (37)
  VOCAB_MUSIC, // music (38)
  VOCAB_LOVE, // love (15)
  VOCAB_RESTAURANT_HOTEL, // restaurant, hotel (33)
  VOCAB_SCHOOL, // school (28)
  VOCAB_WEATHER, // weather (30)
  VOCAB_EDUCATION, // education (50)
  VOCAB_FAMILY, // family (37)
  VOCAB_FRUIT, // fruit (42)
  VOCAB_ANIMAL, // animal (40)
  VOCAB_INSECT, // insect (18)
  VOCAB_STUDYING, // studying (12)
  VOCAB_SEAFOOD, // seafood (16)
  VOCAB_ENERGY, // energy (12)
  VOCAB_CAREER, // 
  VOCAB_DIET, // diet (18)
  VOCAB_STREET, // street (19)
  VOCAB_POST_OFFICE, // post office (19)
  VOCAB_BANKING, // banking (66)
  VOCAB_EMPLOYMENT_IELTS, // Employment (Ielts) (101)
  VOCAB_TECHNOLOGY, // Technology (Ielts) (106)
  VOCAB_ADVERTISING, // Advertising (Ielts) (105)

  VOCAB_4K_BOOK1, 
  VOCAB_4K_BOOK2,
  VOCAB_4K_BOOK3, 
  VOCAB_4K_BOOK4, 
  VOCAB_4K_BOOK5, 
  VOCAB_4K_BOOK6,

  VOCAB_BEGINNER_READING_VOCA, // Beginner_reading_voca (273)
  VOCAB_BODY_PARTS, // Body Parts (48)
  VOCAB_SPECIAL_WORDS, // Special words (35)
  VOCAB_NAIL, // nail (35)
  VOCAB_PHRASAL_VERBS, // phrasal verbs (10)
  VOCAB_IDIOMS,
  VOCAB_HISTORY,
  VOCAB_UNCATEGORIZED,

];

// Gop cac nhom SynonymData vao topic theo field title (mac dinh "?").
// Nho vay category file khong can lap lai tung word cua nhom synonym.
(function mergeSynonymCategoryWords() {
  if (typeof GetSynonymCategoryWords !== 'function') return;
  const rows = GetSynonymCategoryWords();
  if (!rows.length) return;
  const keyOf = function (value) {
    return String(value == null ? '' : value).trim().replace(/\s+/g, ' ').toLowerCase();
  };
  const mergeTypes = function (oldType, newType) {
    const a = String(oldType || '').trim();
    const b = String(newType || '').trim();
    if (!a) return b;
    if (!b || a === b) return a;
    const aTokens = a.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    const bTokens = b.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    const aLower = aTokens.map(function (x) { return x.toLowerCase(); });
    const bLower = bTokens.map(function (x) { return x.toLowerCase(); });
    if (aTokens.every(function (x) { return bLower.indexOf(x.toLowerCase()) >= 0; })) return b;
    const missing = bTokens.filter(function (x) { return aLower.indexOf(x.toLowerCase()) < 0; });
    return missing.length ? aTokens.concat(missing).join(',') : a;
  };
  const topicByKey = Object.create(null);
  VOCABULARY_DATA.forEach(function (topic) {
    if (!topic) return;
    if (topic.title) topicByKey[keyOf(topic.title)] = topic;
    if (topic.category_name) topicByKey[keyOf(topic.category_name)] = topic;
  });
  rows.forEach(function (row) {
    const title = String(row.title || '?').trim() || '?';
    const key = keyOf(title);
    let topic = topicByKey[key];
    if (!topic) {
      topic = { title: title, color: '#ff5303', words: [] };
      topicByKey[key] = topic;
      VOCABULARY_DATA.push(topic);
    }
    if (!Array.isArray(topic.words)) topic.words = [];
    const wordKey = keyOf(row.word);
    if (!wordKey) return;
    let existing = null;
    for (let i = 0; i < topic.words.length; i++) {
      const item = topic.words[i];
      const name = (item && typeof item === 'object') ? (item.word || item.name || '') : item;
      if (keyOf(name) === wordKey) { existing = item; break; }
    }
    if (existing) {
      if (existing && typeof existing === 'object') {
        existing.type = mergeTypes(existing.type, row.type);
        if (!existing.pron && row.pron) existing.pron = row.pron;
      }
      return;
    }
    topic.words.push(row);
  });
})();

let SAME_SOUND_DATA = [
    "mop | map | mat",
    "wrist | read",
    "fish | fist",
    "piece | peace | peas",
    "waist | wait | wipe",

    "cold | code | coat | coast",

    // /w/ + vowel, different endings
    "word | work | worse | worth",
    "walk | wall | want | wash",
    "way | wait | wake | wave | wipe",
    "week | weed | wheel | weave",

    // /b/ + vowel, different endings
    "back | bag | bat | bad",
    "cap | cab | cat | can",
    "bit | big | bill | bin",
    "beat | beep | beam | bean",

    // /p/ + vowel, different endings
    "pick | pig | pill | pin",
    "pack | pad | pan | pat",
    "pool | pull | put | push",

    // /s/ + vowel, different endings
    "seat | seed | seek",
    "sick | sip | sit | sin",
    "save | same | safe | say",
    "rice | rise | right | ripe",

    // /f/ + vowel, different endings
    "fan | fat | fact | fax",
    "feel | feed | feet | fear",
    "fine | five | fight | file",

    // /t/ + vowel, different endings
    "take | tape | tail | taste",
    "time | tide | tight | type",
    "team | tease | teeth | teach",

    // /m/ + vowel, different endings
    "map | man | mad | mat",
    "meet | mean | meal | meat",
    "might | mile | mine | mice",

    // /l/ + vowel, different endings
    "light | like | line | life",
    "late | lake | lane | lay",
    "lip | lit | lick | lid",

    "shame | same",
    "shape | share | sharp",
    "shop | shot | shot",
    "shell | shelf | shell",

    "feel | fuse | field",
    "fate | face | fake",

    "free | freeze",
];

function getWordSameSound(word)
{
	word = word.toLowerCase()
	var arr = []
	for (var i = 0; i < SAME_SOUND_DATA.length; i++) 
	{
		let words = SAME_SOUND_DATA[i];
		if (IsExisted(words, word))
		{
			arr = words.split('|')
			arr = arr.filter(e => !IsSameLookupWord(e, word))
			break
		}
	}
	var rr = arr.map(e => e.trim()).filter(Boolean).join(' · ')
	return rr
}

//getWordSameSound('word')
