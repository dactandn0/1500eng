
let kApp_Categories = `
Egyptians
`;

const kOther = filterUniqueHighlights(kApp_Categories).map(function (name) {
	return { word: name, type: 'word', examples: [], category_name: 'Other', color: '#ee02e2', noun: false };
});

kApp_Categories = kOther;

function filterUniqueHighlights(raw) {
	const seen = Object.create(null);
	return String(raw || '')
		.split(/[\n,]+/)
		.map(function (value) { return value.trim(); })
		.filter(function (value) {
			const key = value.toLowerCase();
			if (!value || seen[key]) return false;
			seen[key] = true;
			return true;
		});
}

const highlightPluralExceptions = {
	avocado: 'avocados',
	photo: 'photos',
	piano: 'pianos',
	child: 'children',
	man: 'men',
	woman: 'women',
	person: 'people',
	foot: 'feet',
	tooth: 'teeth',
	goose: 'geese',
	mouse: 'mice',
	ox: 'oxen',
	cactus: 'cacti',
	fungus: 'fungi',
	nucleus: 'nuclei',
	syllabus: 'syllabi',
	phenomenon: 'phenomena',
	criterion: 'criteria',
	datum: 'data',
	medium: 'media',
	bacterium: 'bacteria',
	analysis: 'analyses',
	basis: 'bases',
	crisis: 'crises',
	thesis: 'theses',
	diagnosis: 'diagnoses',
	oasis: 'oases',
	axis: 'axes',
	appendix: 'appendices',
	index: 'indices',
	matrix: 'matrices',
	vertex: 'vertices',
	vortex: 'vortices',
	quiz: 'quizzes',
	video: 'videos',
	radio: 'radios',
	studio: 'studios',
	zoo: 'zoos',
	kangaroo: 'kangaroos',
	bamboo: 'bamboos',
	tattoo: 'tattoos',
	portfolio: 'portfolios',
	scenario: 'scenarios',
	memo: 'memos',
	demo: 'demos',
	logo: 'logos',
	auto: 'autos',
	disco: 'discos',
	taco: 'tacos',
	burrito: 'burritos',
	pesto: 'pestos',
	risotto: 'risottos',
	espresso: 'espressos',
	cappuccino: 'cappuccinos',
	fiasco: 'fiascos',
	ghetto: 'ghettos',
	solo: 'solos',
	soprano: 'sopranos',
	concerto: 'concertos',
	virtuoso: 'virtuosos',
	kimono: 'kimonos',
	cello: 'cellos',
	manifesto: 'manifestos',
	memento: 'mementos',
	placebo: 'placebos',
	tempo: 'tempos',
	tuxedo: 'tuxedos',
	libretto: 'librettos',
	alto: 'altos',
	banjo: 'banjos',
	canto: 'cantos',
	dynamo: 'dynamos',
	embryo: 'embryos',
	fresco: 'frescos',
	gizmo: 'gizmos',
	inferno: 'infernos',
	kilo: 'kilos',
	nacho: 'nachos',
	poncho: 'ponchos',
	psycho: 'psychos',
	quarto: 'quartos',
	repo: 'repos',
	rhino: 'rhinos',
	sombrero: 'sombreros',
	stucco: 'stuccos',
	tango: 'tangos',
	taro: 'taros',
	typo: 'typos',
	weirdo: 'weirdos',
	zero: 'zeros',
	roof: 'roofs',
	chef: 'chefs',
	chief: 'chiefs',
	belief: 'beliefs',
	proof: 'proofs',
	safe: 'safes',
	cafe: 'cafes',
	giraffe: 'giraffes',
	handkerchief: 'handkerchiefs',
	cliff: 'cliffs',
	staff: 'staffs',
	sheriff: 'sheriffs',
	tariff: 'tariffs',
	reef: 'reefs',
	brief: 'briefs',
	grief: 'griefs',
	disbelief: 'disbeliefs',
	fife: 'fifes',
	strife: 'strifes',
	carafe: 'carafes',
	gaffe: 'gaffes'
};

function highlightPluralForm(word) {
	const w = String(word == null ? '' : word).trim().toLowerCase();
	if (!w) return '';
	if (highlightPluralExceptions[w]) return highlightPluralExceptions[w];
	if (/(?:s|x|z|ch|sh)$/.test(w)) return w + 'es';
	if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ies';
	if (/fe$/.test(w)) return w.slice(0, -2) + 'ves';
	if (/f$/.test(w)) return w.slice(0, -1) + 'ves';
	if (/o$/.test(w)) return w + 'es';
	return w + 's';
}

function highlightTokenMatches(entryToken, textToken, allowPlural) {
	const a = String(entryToken == null ? '' : entryToken).trim().toLowerCase();
	const b = String(textToken == null ? '' : textToken).trim().toLowerCase();
	if (!a || !b) return false;
	if (a === b) return true;
	if (!allowPlural) return false;
	return highlightPluralForm(a) === b || highlightPluralForm(b) === a;
}

let highlightEntriesCache = null;
let highlightEntriesByFirstToken = null;
let highlightAllEntriesCache = null;

function normalizeHighlightWord(value) {
	return String(value == null ? '' : value).trim().replace(/\s+/g, ' ').toLowerCase();
}

function getBaseHighlightEntries() {
	const raw = Array.isArray(kApp_Categories)
		? kApp_Categories
		: String(kApp_Categories == null ? '' : kApp_Categories).split(/[\n,]+/);
	const seenByCategory = Object.create(null);
	const entries = [];
	raw.forEach(function (item) {
		const isObj = item && typeof item === 'object';
		const categoryName = isObj ? String(item.category_name || item.category || 'Other') : 'Other';
		const type = isObj ? String(item.type || item.pos || (item.noun ? 'noun' : '')).trim() : 'word';
		const explicitNoun = isObj && (item.noun === true || item.isNoun === true);
		const explicitNotNoun = isObj && (item.noun === false || item.isNoun === false);
		let noun = false;
		if (isObj) {
			if (explicitNotNoun) noun = false;
			else if (explicitNoun) noun = true;
			else if (type) noun = /\b(n|noun)\b/i.test(type);
			else noun = categoryName === 'Vegetable';
		}
		const entry = isObj
			? {
				name: String(item.word || item.name || '').trim(),
				type: type,
				examples: Array.isArray(item.examples) ? item.examples : [],
				category_name: categoryName,
				color: String(item.color || '').trim() || '#ff5303',
				noun: noun,
				pron: String(item.pron || item.pronunciation || item.ipa || '').trim(),
				meaning: String(item.meaning || item.vi || '').trim()
			}
			: {
				name: String(item == null ? '' : item).trim(),
				type: 'word',
				examples: [],
				category_name: 'Other',
				color: '#ff5303',
				noun: false,
				pron: '',
				meaning: ''
			};
		const key = String(categoryName || 'Other').toLowerCase() + '\u0000' + entry.name.toLowerCase();
		if (!entry.name || seenByCategory[key]) return;
		seenByCategory[key] = true;
		entries.push(entry);
	});
	return entries;
}

function getVocabHighlightEntries() {
	const topics = (typeof VOCABULARY_DATA !== 'undefined' && Array.isArray(VOCABULARY_DATA)) ? VOCABULARY_DATA : [];
	const entries = [];
	topics.forEach(function (topic) {
		if (!topic || !Array.isArray(topic.words)) return;
		const categoryName = String(topic.title || '').trim();
		if (!categoryName) return;
		const categoryColor = String(topic.color || '#ff5303').trim() || '#ff5303';
		topic.words.forEach(function (item) {
			const isObj = item && typeof item === 'object';
			const name = String(isObj ? (item.word || item.name || '') : item).trim();
			if (!name) return;
			const type = isObj ? String(item.type || (item.noun ? 'noun' : '')).trim() : 'word';
			const explicitNoun = isObj && (item.noun === true || item.isNoun === true);
			const explicitNotNoun = isObj && (item.noun === false || item.isNoun === false);
			entries.push({
				name: name,
				type: type,
				examples: isObj && Array.isArray(item.examples) ? item.examples : [],
				category_name: categoryName,
				color: (isObj && String(item.color || '').trim()) || categoryColor,
				noun: explicitNotNoun ? false : (explicitNoun || /\b(n|noun)\b/i.test(type) || categoryName.toLowerCase() === 'vegetable')
			});
		});
	});
	return entries;
}

function getHighlightEntries() {
	if (highlightEntriesCache) return highlightEntriesCache;
	const seen = Object.create(null);
	const entries = [];
	getBaseHighlightEntries().concat(getVocabHighlightEntries()).forEach(function (entry) {
		const key = normalizeHighlightWord(entry.name);
		if (!key || seen[key]) return;
		seen[key] = true;
		entries.push(entry);
	});
	highlightEntriesCache = entries;
	highlightEntriesByFirstToken = Object.create(null);
	function addToIndex(token, entry) {
		if (!token) return;
		if (!highlightEntriesByFirstToken[token]) highlightEntriesByFirstToken[token] = [];
		highlightEntriesByFirstToken[token].push(entry);
	}
	entries.forEach(function (entry) {
		const tokens = normalizeHighlightWord(entry.name).split(' ');
		addToIndex(tokens[0], entry);
		const plural = highlightPluralForm(tokens[0]);
		if (plural && plural !== tokens[0]) addToIndex(plural, entry);
	});
	return entries;
}

// Toan bo entry (giu ca word trung o nhieu category) de lay het ten category cua 1 tu.
function getAllHighlightEntries() {
	if (!highlightAllEntriesCache) {
		highlightAllEntriesCache = getBaseHighlightEntries().concat(getVocabHighlightEntries());
	}
	return highlightAllEntriesCache;
}

function getUniqueHighlights() {
	return getHighlightEntries().map(function (entry) { return entry.name; });
}

function getHighlightCategories(word) {
	const key = String(word == null ? '' : word).trim().toLowerCase()
		.replace(/^[^a-z0-9\u00C0-\u024F]+|[^a-z0-9\u00C0-\u024F]+$/g, '');
	if (!key) return [];
	const keyTokens = key.split(/\s+/);
	const candidates = getAllHighlightEntries();
	const matches = [];
	for (let i = 0; i < candidates.length; i++) {
		const entry = candidates[i];
		const entryTokens = entry.name.toLowerCase().split(/\s+/);
		if (entryTokens.length !== keyTokens.length) continue;
		let exact = true;
		for (let j = 0; j < entryTokens.length; j++) {
			if (!highlightTokenMatches(entryTokens[j], keyTokens[j], true)) {
				exact = false;
				break;
			}
		}
		if (exact) {
			matches.push({ name: entry.category_name, color: entry.color || '#ff5303' });
		}
	}
	const seen = Object.create(null);
	const out = [];
	for (const m of matches) {
		const k = String(m.name || '').toLowerCase();
		if (!k || seen[k]) continue;
		seen[k] = true;
		out.push(m);
	}
	return out;
}
function getHighlightCategory(word) {
	const cats = getHighlightCategories(word);
	return cats.length ? cats[0] : null;
}

// Word Collection topics built from the highlight category data.
const CATEGORIES_VOCA_DATA = (function () {
	const order = [];
	const byName = Object.create(null);
	getBaseHighlightEntries().forEach(function (entry) {
		const name = String(entry.category_name || 'Other');
		if (name === 'Nail' && typeof VOCAB_NAIL !== 'undefined' && VOCAB_NAIL && Array.isArray(VOCAB_NAIL.words) && VOCAB_NAIL.words.length) return;
		if (!byName[name]) {
			byName[name] = { title: name, words: [] };
			order.push(name);
		}
		byName[name].words.push({
			word: entry.name,
			type: entry.type || '',
			examples: entry.examples || [],
			category_name: entry.category_name,
			color: entry.color,
			noun: entry.noun,
			pron: entry.pron || '',
			meaning: entry.meaning || '',
		});
	});
	return order.map(function (name) { return byName[name]; });
})();
