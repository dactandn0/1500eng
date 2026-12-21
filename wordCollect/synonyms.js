
var SYNONYMS = [{ title: "Synonyms", en: "" }];

let SynonymData = [
	{
		words: "create | produce",
		casual: "create",
	},
	{
		words: "vulnerability | weakness | fragility | susceptibility",
		casual: "weakness",
	},
	{
		words: "approximately | about",
		casual: "about",
	},
	{
		words: "fortune | luck",
		casual: "luck",
	},
	{
		words: "lucky | fortunate",
		casual: "lucky",
	},
	{
		words: "hazardous | perilous | dangerous",
		casual: "dangerous",
	},
	{
		words: "denial | refusal | rejection",
		casual: "rejection",
	},
	{
		words: "deny | refuse | decline",
		casual: "refuse",
	},
	{
		words: "description | depiction | portrayal | representation",
		casual: "description",
	},
	{
		words: "suffering | distress",
		casual: "suffering",
	},
	{
		words: "intense | strong | vigorous",
		casual: "strong",
	},
	{
		words: "sense | feel",
		casual: "feel",
	},
	{
		words: "autumn | fall",
		casual: "fall",
	},
	{
		words: "participate | join",
		casual: "join",
	},
	{
		words: "good health | fitness",
		casual: "fitness",
	},
	{
		words: "convenient | comfortable | advantageous | available | comfy | practical",
		casual: "convenient",
	},
	{
		words: "focus | concentrate",
		casual: "focus",
	},
	{
		words: "supply | offer | provide | give",
		casual: "provide",
	},
	{
		words: "cost | expense",
		casual: "cost",
	},
	{
		words: "deliberately | on purpose",
		casual: "on purpose",
	},
	{
		words: "anonymous | unnamed | nameless",
		casual: "anonymous",
	},
	{
		words: "reserve | book",
		casual: "book",
	},
	{
		words: "commodity | merchandise | stock | goods",
		casual: "goods",
	},
	{
		words: "downturn | decline",
		casual: "decline",
	},
	{
		words: "intricate | complicated",
		casual: "complicated",
	},
	{
		words: "wide | broad | large | extensive | vast",
		casual: "wide",
	},
	{
		words: "vision | look | outlook | regard",
		casual: "outlook",
	},
	{
		words: "appeal | attraction | attractiveness",
		casual: "appeal",
	},
	{
		words: "classify | digest | distribute | sort",
		casual: "sort",
	},
	{
		words: "important | crucial | significant | vital | essential | considerable",
		casual: "important",
	},
	{
		words: "obtain | acquire | have | get",
		casual: "get",
	},
	{
		words: "deliberation | consideration",
		casual: "consideration",
	},
	{
		words: "discrepancy | difference",
		casual: "difference",
	},
	{
		words: "conduct | carry out | perform | do",
		casual: "do",
	},
	{
		words: "refer | consult | check with",
		casual: "check with",
	},
	{
		words: "eastern | western | southern | northern",
		casual: "eastern",
	},
	{
		words: "southeast | southwest | northeast | northwest",
		casual: "southeast",
	},
	{
		words: "strengthen | boost | enhance | improve",
		casual: "boost",
	},
	{
		words: "good | great | fine | favorable | fair",
		casual: "great",
	},
	{
		words: "car | automobile",
		casual: "car",
	},
	{
		words: "many | multiple | numerous | a lot of",
		casual: "a lot of",
	},
	{
		words: "evil | wicked | cruel | mean",
		casual: "mean",
	},
	{
		words: "appropriate | suitable | right | fit",
		casual: "right",
	},
	{
		words: "problem | issue | matter",
		casual: "issue",
	},
	{
		words: "exciting | dramatic | thrilling",
		casual: "exciting",
	},
	{
		words: "adjust | regulate",
		casual: "adjust",
	},
	{
		words: "solve | resolve | tackle | fix",
		casual: "fix",
	},
	{
		words: "overweight | obese",
		casual: "overweight",
	},
	{
		words: "increasingly | more and more",
		casual: "more and more",
	},
	{
		words: "raw | uncooked",
		casual: "raw",
	},
	{
		words: "clothes | clothing | apparel | garment | outfit",
		casual: "clothes",
	},
	{
		words: "quite | pretty | fairly | a bit of | rather",
		casual: "pretty",
	},
	{
		words: "abroad | overseas",
		casual: "overseas",
	},
	{
		words: "teenager | youth | teen",
		casual: "teenager",
	},
	{
		words: "responsibility | obligation",
		casual: "responsibility",
	},
	{
		words: "ignore | put aside | neglect | overlook",
		casual: "ignore",
	},
	{
		words: "recommend | suggest | propose",
		casual: "suggest",
	},
	{
		words: "appraise | judge | evaluate",
		casual: "judge",
	},
	{
		words: "appearance | emergence",
		casual: "appearance",
	},
	{
		words: "disappear | vanish",
		casual: "disappear",
	},
	{
		words: "get rid of | eliminate",
		casual: "get rid of",
	},
	{
		words: "favorite | preference | first choice",
		casual: "favorite",
	},
	{
		words: "principal | headmaster",
		casual: "principal",
	},
	{
		words: "wholesome | healthy",
		casual: "healthy",
	},
	{
		words: "personnel | staff | employees",
		casual: "staff",
	},
	{
		words: "disease | illness | sickness",
		casual: "illness",
	},
	{
		words: "expert | specialist",
		casual: "expert",
	},
	{
		words: "obvious | apparent | clear | vivid",
		casual: "clear",
	},
	{
		words: "portion | serving",
		casual: "portion",
	},
	{
		words: "common | universal | prevalent",
		casual: "common",
	},
	{
		words: "abundant | ample | plentiful | plenty of",
		casual: "plenty of",
	},
	{
		words: "happy | joyful | cheerful",
		casual: "happy",
	},
	{
		words: "sad | unhappy | sorrowful",
		casual: "sad",
	},
	{
		words: "tiny | petite | small | little",
		casual: "small",
	},
	{
		words: "quick | speedy | rapid | fast",
		casual: "fast",
	},
	{
		words: "slow | sluggish | leisurely | unhurried",
		casual: "slow",
	},
	{
		words: "smart | intelligent | clever | bright",
		casual: "smart",
	},
	{
		words: "dumb | stupid | foolish | ignorant",
		casual: "stupid",
	},
	{
		words: "rich | wealthy | affluent | prosperous",
		casual: "rich",
	},
	{
		words: "poor | needy | broke",
		casual: "poor",
	},
	{
		words: "beautiful | gorgeous | stunning | attractive | pretty",
		casual: "pretty",
	},
	{
		words: "friend | buddy | pal",
		casual: "buddy",
	},
	{
		words: "vivid | vibrant | lively",
		casual: "lively",
	},
	{
		words: "various | different | several",
		casual: "different",
	},
	{
		words: "pursue | chase",
		casual: "chase",
	},
	{
		words: "major | main | primary | significant",
		casual: "main",
	},
	{
		words: "find | seek | look for",
		casual: "look for",
	},
	{
		words: "accurate | precise | exact | correct",
		casual: "exact",
	},
	{
		words: "vague | hazy | unclear",
		casual: "unclear",
	},
	{
		words: "top | peak | summit",
		casual: "top",
	},
	{
		words: "conservation | preservation",
		casual: "preservation",
	},
	{
		words: "competitor | rival | opponent",
		casual: "competitor",
	},
	{
		words: "blame | condemn",
		casual: "blame",
	},
	{
		words: "opinion | perspective | standpoint | view",
		casual: "opinion",
	},
	{
		words: "fame | prestige | reputation",
		casual: "reputation",
	},
	{
		words: "build | erect | establish",
		casual: "build",
	},
	{
		words: "big | large | massive | huge",
		casual: "big",
	},
	{
		words: "forever | perpetual",
		casual: "forever",
	},
	{
		words: "irritate | annoy | upset",
		casual: "annoy",
	},
	{
		words: "ever since | since then",
		casual: "ever since",
	},
	{
		words: "definitely | certainly | surely",
		casual: "definitely",
	},
	{
		words: "outgoing | extrovert",
		casual: "outgoing",
	},
	{
		words: "precisely | exactly | accurately | correctly | strictly",
		casual: "exactly",
	},
	{
		words: "completely | totally | absolutely | utterly",
		casual: "totally",
	},
	{
		words: "near | close | nearby | adjacent",
		casual: "near",
	},
	{
		words: "underneath | under | beneath | below | downstairs",
		casual: "under",
	},
	{
		words: "appointment | engagement | meeting",
		casual: "meeting",
	},
	{
		words: "cabinet | cupboard | locker",
		casual: "cabinet",
	},
	{
		words: "service | assistance | assist | support | aid | help",
		casual: "help",
	},
	{
		words: "purchase | buy | acquire | obtain",
		casual: "buy",
	},
	{
		words: "choose | pick | select",
		casual: "pick",
	},
	{
		words: "repair | mend | fix",
		casual: "fix",
	},
	{
		words: "keep | retain | hold on to",
		casual: "keep",
	},
	{
		words: "Extroverted | outgoing | sociable",
		casual: "outgoing, sociable",
	},
	{
		words: "leave | depart | take off",
		casual: "leave",
	},
	{
		words: "show | display | demonstrate",
		casual: "show",
	},
	{
		words: "express | convey | communicate",
		casual: "express",
	},
	{
		words: "tell | inform | notify",
		casual: "tell",
	},
	{
		words: "job | occupation | work | profession | career",
		casual: "job",
	},
	{
		words: "funny | humorous | amusing | comical | hilarious",
		casual: "funny",
	},
	{
		words: "kid | child",
		casual: "kid",
	},
	{
		words: "option | choice",
		casual: "choice",
	},
	{
		words: "mistake | error",
		casual: "mistake",
	},
	{
		words: "weird | strange | odd",
		casual: "weird",
	},
	{
		words: "tired | exhausted | beat",
		casual: "tired",
	},
	{
		words: "begin | start",
		casual: "start",
	},
	{
		words: "brave | courageous | bold",
		casual: "brave",
	},
	{
		words: "easy | simple",
		casual: "easy",
	},
	{
		words: "calm | peaceful",
		casual: "calm",
	},
	{
		words: "true | real",
		casual: "real",
	},
	{
		words: "wrong | incorrect",
		casual: "wrong",
	},
	{
		words: "end | finish | complete",
		casual: "finish",
	},
	{
		words: "famous | well-known | popular",
		casual: "famous",
	},
	{
		words: "sick | ill",
		casual: "sick",
	},
	{
		words: "ancient | old",
		casual: "old",
	},
	{
		words: "bright | shining",
		casual: "bright",
	},
	{
		words: "silent | quiet",
		casual: "quiet",
	},
	{
		words: "think | consider",
		casual: "think",
	},
	{
		words: "want | desire",
		casual: "want",
	},
	{
		words: "try | attempt",
		casual: "try",
	},
	{
		words: "live | reside",
		casual: "live",
	},
	{
		words: "die | pass away",
		casual: "die",
	},
	{
		words: "need | require | demand",
		casual: "need",
	},
	{
		words: "answer | reply",
		casual: "answer",
	},
	{
		words: "meet | encounter",
		casual: "meet",
	},
	{
		words: "enjoy | like | love | be fond of | be keen on | savor | relish",
		casual: "like | love",
	},
	{
		words: "grateful for | appreciate | thankful for | value | recognize | acknowledge",
		casual: "grateful for | appreciate",
	},
	{
		words: "remember | recall",
		casual: "remember",
	},
	{
		words: "obey | follow",
		casual: "follow",
	},
	{
		words: "permit | allow",
		casual: "allow",
	},
	{
		words: "reveal | disclose",
		casual: "reveal",
	},
	{
		words: "expand | enlarge | increase",
		casual: "increase",
	},
	{
		words: "reduce | decrease",
		casual: "decrease",
	},
	{
		words: "protect | defend",
		casual: "protect",
	},
	{
		words: "quit | resign",
		casual: "quit",
	},
	{
		words: "collect | gather",
		casual: "gather",
	},
	{
		words: "include | contain",
		casual: "include",
	},
	{
		words: "explain | clarify",
		casual: "explain",
	},
	{
		words: "predict | forecast",
		casual: "predict",
	},
	{
		words: "result | outcome",
		casual: "result",
	},
	{
		words: "sincere | genuine",
		casual: "sincere",
	},
	{
		words: "honest | frank | truthful",
		casual: "honest",
	},
	{
		words: "active | energetic",
		casual: "active",
	},
	{
		words: "dull | boring",
		casual: "boring",
	},
	{
		words: "generous | kind",
		casual: "kind",
	},
	{
		words: "serious",
		casual: "serious",
	},
	{
		words: "polite | courteous",
		casual: "polite",
	},
	{
		words: "rare | uncommon",
		casual: "rare",
	},
	{
		words: "afraid | scared",
		casual: "scared",
	},
	{
		words: "hide | conceal",
		casual: "hide",
	},
	{
		words: "accept | receive",
		casual: "accept",
	},
	{
		words: "discuss | debate",
		casual: "discuss",
	},
	{
		words: "rescue | save",
		casual: "save",
	},
	{
		words: "worry | be concerned",
		casual: "worry",
	},
	{
		words: "benefit | advantage",
		casual: "benefit",
	},
	{
		words: "chance | opportunity",
		casual: "chance",
	},
	{
		words: "reliable | trustworthy",
		casual: "reliable",
	},
	{
		words: "creative | imaginative",
		casual: "creative",
	},
	{ words: "very happy | thrilled", casual: "", },
	{ words: "very important | crucial", casual: "", },
	{ words: "very tired | exhausted", casual: "", },
	{ words: "very easy | effortless", casual: "", },
	{ words: "very hungry | starving", casual: "", },
	{ words: "very cold | freezing", casual: "", },
	{ words: "very worried | anxious", casual: "", },
	{ words: "very dangerous | perilous", casual: "", },
	{ words: "very busy | swamped", casual: "", },
	{ words: "very beautiful | stunning", casual: "", },
	{ words: "very angry | furious", casual: "", }, 
	{ words: "very expensive | exorbitant", casual: "", },
	{ words: "very scared | terrified", casual: "", },
	{ words: "very interesting | fascinating", casual: "", },
	{ words: "very good | excellent", casual: "", },
	
];


function LookupWordKey(word) {
	return String(word == null ? '' : word).toLowerCase()
		.replace(/\/[^\/]*\//g, ' ')
		.replace(/\([^)]*\)/g, ' ')
		.replace(/[.,!?;:"“”‘’()[\]{}]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
}

function LookupWordForms(word) {
	const key = LookupWordKey(word)
	if (!key) return []
	const forms = [key]
	if (key.length > 3) {
		if (key.slice(-3) == 'ies') forms.push(key.slice(0, -3) + 'y')
		if (key.slice(-2) == 'es') forms.push(key.slice(0, -2))
		if (key.slice(-1) == 's' && key.slice(-2) != 'ss') forms.push(key.slice(0, -1))
	}
	return forms.filter(Boolean)
}

function IsSameLookupWord(a, b) {
	const fa = LookupWordForms(a)
	const fb = LookupWordForms(b)
	return fa.some(e => fb.indexOf(e) >= 0)
}

function IsExisted(seq, word) {
	const targets = LookupWordForms(word)
	if (!targets.length) return false
	return String(seq == null ? '' : seq).split('|').some(function (ele) {
		const forms = LookupWordForms(ele)
		return forms.some(function (f) { return targets.indexOf(f) >= 0 })
	})
}

function EscapeSynonymHtml(text) {
	return String(text == null ? '' : text).replace(/[&<>"']/g, function (ch) {
		return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
	})
}

function StripSynonymIpa(text) {
	return String(text == null ? '' : text).replace(/\/[^\/]*\//g, ' ').replace(/\s+/g, ' ').trim()
}

function CasualBadgeHtml() {
	return '<span class="casual-badge" title="Từ thông dụng / thân mật" aria-label="Từ thông dụng / thân mật"><i class="fa fa-comments-o" aria-hidden="true"></i></span>'
}

function CasualWordsOf(item) {
	const raw = item && item.casual
	const values = Array.isArray(raw) ? raw : [raw]
	return values.reduce((words, value) => words.concat(
		String(value == null ? '' : value).split(/[|,]/).map(e => e.trim()).filter(Boolean)
	), [])
}

function IsCasualWord(word) {
	const lookup = LookupWordKey(word)
	if (!lookup) return false
	for (var i = 0; i < SynonymData.length; i++) {
		const casualWords = CasualWordsOf(SynonymData[i])
		if (casualWords.some(e => IsSameLookupWord(e, lookup))) return true
	}
	return false
}

function getWordCasualBadge(word) {
	return IsCasualWord(word) ? CasualBadgeHtml() : ''
}

function getWordSynonym(word) {
	const lookup = LookupWordKey(word)
	if (!lookup) return ''
	var arr = []
	var casualWords = []
	for (var i = 0; i < SynonymData.length; i++) {
		let words = SynonymData[i].words;
		if (IsExisted(words, lookup)) {
			casualWords = CasualWordsOf(SynonymData[i])
			arr = words.split('|')
			arr = arr.filter(e => !IsSameLookupWord(e, lookup))
			break
		}
	}
	var rr = arr.map(e => {
		let clean = StripSynonymIpa(e)
		if (casualWords.some(casual => IsSameLookupWord(clean, casual))) {
			return EscapeSynonymHtml(clean) + ' ' + CasualBadgeHtml()
		}
		return EscapeSynonymHtml(clean)
	}).filter(Boolean).join(' · ')
	return rr
}
