function removeVietnameseTones(str) {
	str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
	str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
	str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
	str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
	str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
	str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
	str = str.replace(/đ/g, "d");
	str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, "A");
	str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, "E");
	str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, "I");
	str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, "O");
	str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, "U");
	str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, "Y");
	str = str.replace(/Đ/g, "D");
	// Some system encode vietnamese combining accent as individual utf-8 characters
	// Một vài bộ encode coi các dấu mũ, dấu chữ như một kí tự riêng biệt nên thêm hai dòng này
	str = str.replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, ""); // ̀ ́ ̃ ̉ ̣  huyền, sắc, ngã, hỏi, nặng
	str = str.replace(/\u02C6|\u0306|\u031B/g, ""); // ˆ ̆ ̛  Â, Ê, Ă, Ơ, Ư
	// Remove extra spaces
	// Bỏ các khoảng trắng liền nhau
	str = str.replace(/ + /g, " ");
	str = str.trim();
	// Remove punctuations
	// Bỏ dấu câu, kí tự đặc biệt
	str = str.replace(/!|@|%|\^|\*|\(|\)|\+|\=|\<|\>|\?|\/|,|\.|\:|\;|\'|\"|\&|\#|\[|\]|~|\$|_|`|-|{|}|\||\\/g, " ");
	return str;
}


function getLastWord(splitChar, string) {
	const str = string.split(splitChar);
	return str[str.length - 1];
}

function deleteLastWord(splitChar, string) {
	if (!string.includes(splitChar)) return string;
	const lastW = getLastWord(splitChar, string)
	return string.replace(splitChar + lastW, "");
}

function ValidateWord(word, minL = 2) {
	let result = true;
	word = word.trim().toLowerCase();
	if (!isAsciiString(word)) result = false;

	const arr = ['<br>', '</br>', '<b>', '</b>', '/', '(', ')', '[', ']', '<u>', '</u>'];
	for (let i = 0; i < arr.length; i++) {
		const bList = arr[i];
		if (word.indexOf(bList) >= 0) {
			result = false;
		}
	}
	return result;
}

// for word3000.js
function _scrollIntoView(idx) {
	const ele = document.getElementsByClassName("scroll")[idx];
	setTimeout(function() {
		if (ele)
			ele.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
	}, 100);
}

preprocess();

window.onscroll = function() {
	scrollFunction()
};

function scrollFunction() {
	const mybutton = document.getElementById("btn_back_to_top");

	if (!mybutton) return;
	if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
		mybutton.style.display = "block";
	} else {
		mybutton.style.display = "none";
	}
}


function shuffle(array) {
	return array.sort(function() {
		return .5 - Math.random();
	});
}

function isAsciiString(text) {
	const r = /(?:[\u0000-\u007F]+|[\u0370-\u03FF]+)/g.test(text) && !isInArr(text, TIENGVIET_ARR);
	return r;
}

function Helper_GetVocaFromWordFull(wordFull) {
	wordFull = Helper_RemoveHTMLtag(wordFull);
	
	//get verb-ed, Vpp
	if (wordFull.indexOf(kVERB_3_COL) !== -1) return wordFull.split(kVERB_3_COL)[0];

	let result = "";
	const lastSpaceIdx = wordFull.lastIndexOf(" ");
	if (lastSpaceIdx == -1) return wordFull;

	// ?
	//result = wordFull.substring(0, wordFull.lastIndexOf(" "));
	result = wordFull;
	result = result.replace(/[\(\/].+/gi, '').trim();
	
	//console.log('wordFull: ' + wordFull);
	//console.log(result);

	return result
}

// arrow up scroll
window.topFunction = function() {
	window.scrollTo({
		top: 0,
		behavior: 'smooth'
	});
}

function ArrayRemove(arr, eleName) {
	return arr.filter((item) => {
		return item !== eleName
	});
}

function Helper_RemoveHTMLtag(input) {
	const rrr = input.replace(/(<([^>]+)>)/ig, '')
	return rrr;
}

window.Helper_Speak = function(event, txt) {
	const target = Helper_GetVocaFromWordFull(txt);
	Text2Speech(target)
}



// New vocabulary schema: {word, type, pronunciation, meaning, examples}.
// Build the legacy "word (pos) /ipa/ meaning" string used by search/toast/quiz.
function Helper_VocaWordToFull(w) {
	if (w == null) return '';
	if (typeof w === 'string') return w;
	if (w.full) return w.full;
	var s = String(w.word || w.name || '').trim();
	var type = String(w.type || w.pos || '').trim();
	if (type) s += ' (' + type + ')';
	var pron = String(w.pronunciation || w.ipa || '').trim();
	if (pron) s += ' ' + pron;
	var meaning = String(w.meaning || w.vi || '').trim();
	if (meaning) s += ' ' + meaning;
	return s.trim();
}

function Helper_VocaWordToSlice(w) {
	var isObj = w && typeof w === 'object';
	var word = isObj ? String(w.word || w.name || '').trim() : String(w == null ? '' : w).trim();
	var type = isObj ? String(w.type || '').trim() : '';
	var meaning = isObj ? String(w.meaning || '').trim() : '';
	var pronunciation = isObj ? String(w.pronunciation || '').trim() : '';
	var full = Helper_VocaWordToFull(w);
	var p1 = word + (type ? ' (' + type + ')' : '');
	if (typeof Helper_hlUncNoun === 'function') p1 = Helper_hlUncNoun(p1);
	var p2 = (pronunciation ? pronunciation + ' ' : '') + meaning;
	return {
		p1: p1,
		p2: p2,
		full: full,
		word: word,
		type: type,
		meaning: meaning,
		pronunciation: pronunciation,
		examples: (isObj && Array.isArray(w.examples)) ? w.examples : []
	};
}

var Helper_BaseListenExampleCache = Object.create(null);
var Helper_BaseListenExampleIndex = null;

function Helper_BaseListenEscapeHtml(s) {
	return String(s == null ? '' : s)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

function Helper_BaseListenTokenize(text) {
	var s = String(text == null ? '' : text);
	var re = /[A-Za-z0-9\u00C0-\u024F]+(?:['\u2019][A-Za-z0-9\u00C0-\u024F]+)*/g;
	var out = [];
	var m;
	while ((m = re.exec(s))) {
		out.push({ text: m[0], lower: m[0].toLowerCase(), start: m.index, end: m.index + m[0].length });
	}
	return out;
}

function Helper_BaseListenSources() {
	var out = [];
	function add(arr) {
		if (Array.isArray(arr)) out.push(arr);
	}
	try { if (typeof LISTEN_DATA_VOA !== 'undefined') add(LISTEN_DATA_VOA); } catch (e) { }
	try { if (typeof LISTEN_DATA_SELAA !== 'undefined') add(LISTEN_DATA_SELAA); } catch (e) { }
	try { if (typeof LISTEN_DATA_MUSIC !== 'undefined') add(LISTEN_DATA_MUSIC); } catch (e) { }
	try { if (typeof LISTEN_DATA_ENC !== 'undefined') add(LISTEN_DATA_ENC); } catch (e) { }
	try { if (typeof LISTEN_DATA_SSV5 !== 'undefined') add(LISTEN_DATA_SSV5); } catch (e) { }
	try { if (typeof LISTEN_DATA_LPTD !== 'undefined') add(LISTEN_DATA_LPTD); } catch (e) { }
	try { if (typeof LISTEN_DATA_AEF_5_SB !== 'undefined') add(LISTEN_DATA_AEF_5_SB); } catch (e) { }
	try { if (typeof LISTEN_DATA_AEF_5_WB !== 'undefined') add(LISTEN_DATA_AEF_5_WB); } catch (e) { }
	try { if (typeof LISTEN_DATA_TFL !== 'undefined') add(LISTEN_DATA_TFL); } catch (e) { }
	try { if (typeof LISTEN_DATA_FRIENDS !== 'undefined') add(LISTEN_DATA_FRIENDS); } catch (e) { }
	try { if (typeof LISTEN_DATA_TIKTOK !== 'undefined') add(LISTEN_DATA_TIKTOK); } catch (e) { }
	try { if (typeof LISTEN_DATA_NAIL1 !== 'undefined') add(LISTEN_DATA_NAIL1); } catch (e) { }
	return out;
}

function Helper_BaseListenBuildIndex() {
	var refs = [];
	var byToken = Object.create(null);
	var seenLesson = Object.create(null);
	var sources = Helper_BaseListenSources();
	function addLesson(lesson) {
		if (!lesson || !Array.isArray(lesson.subs)) return;
		var key = String(lesson.id || '') + '\u0001' + String(lesson.title || '') + '\u0001' + lesson.subs.length;
		if (seenLesson[key]) return;
		seenLesson[key] = true;
		for (var i = 0; i < lesson.subs.length; i++) {
			var sub = lesson.subs[i];
			if (!sub) continue;
			var en = String(sub.en == null ? '' : sub.en).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
			if (!en) continue;
			var tokens = Helper_BaseListenTokenize(en);
			if (!tokens.length) continue;
			var ref = { en: en, tokens: tokens, lesson: lesson, sub: sub, order: refs.length };
			refs.push(ref);
			var seenTok = Object.create(null);
			for (var j = 0; j < tokens.length; j++) {
				var tok = tokens[j].lower;
				if (seenTok[tok]) continue;
				seenTok[tok] = true;
				if (!byToken[tok]) byToken[tok] = [];
				byToken[tok].push(ref);
			}
		}
	}
	for (var s = 0; s < sources.length; s++) {
		var list = sources[s];
		for (var k = 0; k < list.length; k++) addLesson(list[k]);
	}
	Helper_BaseListenExampleIndex = { refs: refs, byToken: byToken };
	return Helper_BaseListenExampleIndex;
}

function Helper_BaseListenHead(word) {
	var s = '';
	if (word && typeof word === 'object') s = String(word.word || word.name || '');
	else s = String(word == null ? '' : word);
	if (!s) return '';
	try { if (typeof Helper_GetVocaFromWordFull === 'function') s = Helper_GetVocaFromWordFull(s); } catch (e) { }
	try { if (typeof Helper_RemoveHTMLtag === 'function') s = Helper_RemoveHTMLtag(s); } catch (e) { }
	s = s.replace(/\s*\([^)]*\)\s*/g, ' ');
	s = s.replace(/\/[^/]*\//g, ' ');
	s = s.split('/')[0];
	s = s.replace(/[\u2018\u2019]/g, "'");
	s = s.replace(/\s+/g, ' ').trim();
	s = s.replace(/^[\-•*+\s]+/, '').replace(/[\s:;,.!?-]+$/, '');
	return s;
}

function Helper_BaseListenWordForms(word) {
	var w = String(word || '').toLowerCase().trim();
	var forms = Object.create(null);
	if (!w) return [];
	forms[w] = true;
	function add(v) {
		v = String(v == null ? '' : v).toLowerCase().trim();
		if (v) forms[v] = true;
	}
	try {
		add(Helper_N_V_Add_S_ES(w));
		add(Helper_N_V_Add_ING(w));
		add(Helper_Add_ED(w));
		add(Helper_A_Add_LY(w));
		add(Helper_A_Add_ER(w));
		add(Helper_A_Add_EST(w));
	} catch (e) { }
	if (/ies$/.test(w)) add(w.slice(0, -3) + 'y');
	else if (/es$/.test(w)) add(w.slice(0, -2));
	if (/s$/.test(w) && !/ss$/.test(w)) add(w.slice(0, -1));
	if (/ied$/.test(w)) add(w.slice(0, -3) + 'y');
	else if (/ed$/.test(w)) add(w.slice(0, -2));
	if (/ing$/.test(w)) {
		add(w.slice(0, -3));
		add(w.slice(0, -3) + 'e');
		if (w.length > 4) add(w.slice(0, -4));
	}
	return Object.keys(forms);
}

function Helper_BaseListenPhraseVariants(seq) {
	var out = [seq];
	if (!seq.length) return out;
	var forms = Helper_BaseListenWordForms(seq[0]);
	for (var i = 0; i < forms.length; i++) {
		if (forms[i] === seq[0]) continue;
		var v = seq.slice();
		v[0] = forms[i];
		out.push(v);
	}
	return out;
}

function Helper_BaseListenPhraseMatch(ref, seq) {
	var toks = ref.tokens;
	if (!seq.length || seq.length > toks.length) return null;
	for (var i = 0; i + seq.length <= toks.length; i++) {
		var ok = true;
		for (var j = 0; j < seq.length; j++) {
			if (toks[i + j].lower !== seq[j]) { ok = false; break; }
		}
		if (ok) return { start: toks[i].start, end: toks[i + seq.length - 1].end };
	}
	return null;
}

function Helper_BaseListenSingleMatch(ref, forms) {
	for (var f = 0; f < forms.length; f++) {
		for (var i = 0; i < ref.tokens.length; i++) {
			if (ref.tokens[i].lower === forms[f]) {
				return { start: ref.tokens[i].start, end: ref.tokens[i].end };
			}
		}
	}
	return null;
}

function Helper_BaseListenHighlight(text, match) {
	return Helper_BaseListenEscapeHtml(text.slice(0, match.start)) +
		'<b>' + Helper_BaseListenEscapeHtml(text.slice(match.start, match.end)) + '</b>' +
		Helper_BaseListenEscapeHtml(text.slice(match.end));
}

function Helper_GetBaseListenExample(word) {
	var head = Helper_BaseListenHead(word);
	if (!head) return null;
	var key = head.toLowerCase();
	if (Object.prototype.hasOwnProperty.call(Helper_BaseListenExampleCache, key)) {
		return Helper_BaseListenExampleCache[key];
	}
	var index = Helper_BaseListenExampleIndex || Helper_BaseListenBuildIndex();
	if (!index || !index.refs.length) return null;
	var tokens = Helper_BaseListenTokenize(head);
	if (!tokens.length) {
		Helper_BaseListenExampleCache[key] = null;
		return null;
	}
	var seq = tokens.map(function (t) { return t.lower; });
	var candidates = [];
	var seen = new Set();
	function addRefsFor(form) {
		var arr = index.byToken[form];
		if (!arr) return;
		for (var i = 0; i < arr.length; i++) {
			if (seen.has(arr[i])) continue;
			seen.add(arr[i]);
			candidates.push(arr[i]);
		}
	}
	candidates.sort(function (a, b) { return a.order - b.order; });
	var i, m;
	if (seq.length === 1) {
		var forms = Helper_BaseListenWordForms(seq[0]);
		for (i = 0; i < forms.length; i++) addRefsFor(forms[i]);
		candidates.sort(function (a, b) { return a.order - b.order; });
		for (i = 0; i < candidates.length; i++) {
			m = Helper_BaseListenSingleMatch(candidates[i], forms);
			if (m) {
				var html = Helper_BaseListenHighlight(candidates[i].en, m);
				Helper_BaseListenExampleCache[key] = html;
				return html;
			}
		}
	} else {
		var firstForms = Helper_BaseListenWordForms(seq[0]);
		for (i = 0; i < firstForms.length; i++) addRefsFor(firstForms[i]);
		candidates.sort(function (a, b) { return a.order - b.order; });
		var variants = Helper_BaseListenPhraseVariants(seq);
		for (i = 0; i < candidates.length; i++) {
			for (var v = 0; v < variants.length; v++) {
				m = Helper_BaseListenPhraseMatch(candidates[i], variants[v]);
				if (m) {
					var html2 = Helper_BaseListenHighlight(candidates[i].en, m);
					Helper_BaseListenExampleCache[key] = html2;
					return html2;
				}
			}
		}
	}
	Helper_BaseListenExampleCache[key] = null;
	return null;
}
