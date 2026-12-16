
var app = angular.module("vocaNotedApp", []);
app.controller("vocaNotedCtrl", function($scope, $location, $route) {
VocaNotedCtrl = $scope;

var kDatabase = []
$scope.dataWords = []
$scope.wordsShow = []
$scope.exSent = {}
$scope.openExHead = null
var lessonAudio = null
var examplesByHead = Object.create(null)
var wordDataIndex = null

$scope.removeNote = function (word, date) 
{
	stopLessonAudio();
	Helper_NoteRemoveWord(word, date);
	$scope.loadArray();
}

$scope.removeAllNoted = function () 
{
	stopLessonAudio();
	$scope.dataWords = [];
	Helper_NoteClearDB();
}

$scope.loadArray = function () {
	examplesByHead = Object.create(null);
	var days = Helper_NoteFetchDB() || [];
	var seenKeys = Object.create(null);
	// Moi word da luu (chi la string value cua field "word") -> tra json trong data.
	$scope.dataWords = days.map(function (day) {
		var words = [];
		(day.words || []).forEach(function (savedWord) {
			var info = findWordInfo(savedWord);
			var cleanWord = info.word || String(savedWord == null ? '' : savedWord);
			var dedupeKey = wordLookupKey(cleanWord);
			if (dedupeKey && seenKeys[dedupeKey]) return;
			if (dedupeKey) seenKeys[dedupeKey] = true;
			words.push({
				raw: savedWord,
				word: cleanWord,
				type: info.type || '',
				pronunciation: info.pronunciation || '',
				meaning: info.meaning || '',
				examples: info.examples || [],
				category: info.category || '',
				color: info.color || '',
				data: info.raw && typeof info.raw === 'object' ? info.raw : null
			});
		});
		return { date: day.date, words: words };
	}).filter(function (day) { return day.words.length > 0; });
};

function escapeNotedHtml(s) {
	return String(s == null ? '' : s)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function notedExampleText(value) {
	var s = (value && typeof value === 'object') ? (value.text || value.html || '') : value;
	return String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function notedLessonExample(word) {
	if (typeof Helper_GetBaseListenExampleRecord !== 'function') return '';
	try {
		var rec = Helper_GetBaseListenExampleRecord(word, { preferAudio: true });
		if (rec) return notedExampleText(rec.text || rec.en || rec.html || '');
	} catch (e) {}
	return '';
}

// Download giong baseListenSubtitle: tao tam #content-to-word roi goi Export2Doc.
$scope.exportNotedDoc = function (ev) {
	if (ev) {
		try { ev.preventDefault(); } catch (e) { }
		try { ev.stopPropagation(); } catch (e2) { }
	}
	var rows = '';
	($scope.dataWords || []).forEach(function (day) {
		if (!day.words || !day.words.length) return;
		rows += '<h3>' + escapeNotedHtml(day.date) + '</h3>';
		day.words.forEach(function (w) {
			var line = '<p><b>' + escapeNotedHtml(w.word) + '</b>';
			if (w.type) line += ' <i>(' + escapeNotedHtml(w.type) + ')</i>';
			if (w.pronunciation) line += ' ' + escapeNotedHtml(w.pronunciation);
			if (w.meaning) line += ' - ' + escapeNotedHtml(w.meaning);
			line += '</p>';
			// 1 cau vi du / 1 tu: uu tien cau lay tu lesson (baseListenSubtitle).
			var example = notedLessonExample(w.word);
			if (!example && w.examples && w.examples.length) {
				example = notedExampleText(w.examples[0]);
			}
			if (example) line += '<p style="margin-left:20px">- ' + escapeNotedHtml(example) + '</p>';
			rows += line;
		});
	});
	var prev = document.getElementById('content-to-word');
	if (prev) prev.id = 'content-to-word-prev';
	var temp = document.createElement('div');
	temp.id = 'content-to-word';
	temp.setAttribute('title', 'Saved vocabulary');
	temp.style.display = 'none';
	temp.innerHTML = rows || '<p></p>';
	document.body.appendChild(temp);
	var root = (typeof IndexCtrlScope !== 'undefined' && IndexCtrlScope.$root) ? IndexCtrlScope.$root : null;
	var wasVoca = root ? root.bVocaOfEbook : false;
	if (root) root.bVocaOfEbook = false;
	try {
		if (typeof IndexCtrlScope !== 'undefined' && typeof IndexCtrlScope.Export2Doc === 'function') IndexCtrlScope.Export2Doc();
		else if (typeof $scope.Export2Doc === 'function') $scope.Export2Doc();
		else { try { toastr.error('Khong tim thay ham Export2Doc'); } catch (e3) { } }
	} finally {
		if (root) root.bVocaOfEbook = wasVoca;
		if (temp.parentNode) temp.parentNode.removeChild(temp);
		if (prev) prev.id = 'content-to-word';
	}
};

$scope.$on('$viewContentLoaded', function(){
	$scope.loadArray();
});

$scope.$on('$destroy', stopLessonAudio);

function normalizeHead(value) {
	try {
		if (typeof Helper_BaseListenHead === 'function') return Helper_BaseListenHead(value).toLowerCase();
	} catch (e) {}
	try {
		if (typeof Helper_GetVocaFromWordFull === 'function') value = Helper_GetVocaFromWordFull(value);
	} catch (e2) {}
	return String(value == null ? '' : value).trim().toLowerCase();
}

function exampleKey(wordFull) {
	return normalizeHead(wordFull);
}
$scope.exampleKey = exampleKey;

function examplePlainText(value) {
	var s = (value && typeof value === 'object') ? (value.text || value.html || '') : value;
	return String(s == null ? '' : s)
		.replace(/<[^>]*>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

function normalizeLocalExample(value) {
	var html = String(value == null ? '' : value).trim();
	if (!html) return null;
	return { html: html, text: examplePlainText(html), fromLesson: false };
}

function wordLookupKey(value) {
	var s = '';
	if (value && typeof value === 'object') s = String(value.word || value.name || '');
	else s = String(value == null ? '' : value);
	s = s.replace(/<[^>]*>/g, ' ').trim();
	if (!s) return '';
	// Saved legacy full string ("word (n) /ipa/ meaning") -> chi lay phan headword.
	var cut = s.search(/\s+[\(\/]/);
	if (cut > 0) s = s.substring(0, cut);
	return s.replace(/\s+/g, ' ').trim().toLowerCase();
}

function wordEntryScore(entry) {
	if (!entry) return -1;
	return (entry.examples.length ? 10 + Math.min(entry.examples.length, 5) : 0) +
		(entry.meaning ? 1 : 0) +
		(entry.pronunciation ? 1 : 0) +
		(entry.type ? 1 : 0);
}

function makeWordEntry(item, topic) {
	if (!item) return null;
	var isObj = typeof item === 'object';
	var word = String(isObj ? (item.word || item.name || '') : item).trim();
	if (!word) return null;
	return {
		raw: item,
		word: word,
		type: isObj ? String(item.type || item.pos || '').trim() : '',
		pronunciation: isObj ? String(item.pronunciation || item.pron || item.ipa || '').trim() : '',
		meaning: isObj ? String(item.meaning || item.vi || '').trim() : '',
		examples: (isObj && Array.isArray(item.examples)) ? item.examples.slice() : [],
		category: topic && topic.title ? String(topic.title) : '',
		color: isObj ? String(item.color || '').trim() : '',
		topicColor: topic && topic.color ? String(topic.color).trim() : ''
	};
}

function buildWordDataIndex() {
	wordDataIndex = Object.create(null);
	function scan(topics) {
		if (!Array.isArray(topics)) return;
		for (var i = 0; i < topics.length; i++) {
			var topic = topics[i];
			if (!topic || !Array.isArray(topic.words)) continue;
			for (var j = 0; j < topic.words.length; j++) {
				var entry = makeWordEntry(topic.words[j], topic);
				if (!entry) continue;
				var key = wordLookupKey(entry.word);
				if (!key) continue;
				var prev = wordDataIndex[key];
				if (!prev || wordEntryScore(entry) > wordEntryScore(prev)) wordDataIndex[key] = entry;
			}
		}
	}
	try { scan(typeof VOCABULARY_DATA !== 'undefined' ? VOCABULARY_DATA : null); } catch (e) {}
	try { scan(typeof CATEGORIES_VOCA_DATA !== 'undefined' ? CATEGORIES_VOCA_DATA : null); } catch (e2) {}
	try { scan(typeof VocaToUI !== 'undefined' ? VocaToUI : null); } catch (e3) {}
}

function ensureWordDataIndex() {
	if (!wordDataIndex) buildWordDataIndex();
	return wordDataIndex;
}

function cleanWordToken(token) {
	return String(token == null ? '' : token)
		.replace(/^["'“”‘’(\[{.,!?;:]+|["'“”‘’)\]}.,!?;:]+$/g, '')
		.trim();
}

// Du lieu cu co the bi dinh meaning / Google translate / full string:
// "dad bo", "dedication su cong hien- dedication (n) /.../ ...".
// Tim word hop le trong data bat dau tu dau chuoi da luu.
function findWordByPrefix(savedWord) {
	var index = ensureWordDataIndex();
	var text = String(savedWord == null ? '' : savedWord).replace(/<[^>]*>/g, ' ');
	if (!text.trim()) return null;
	var tokens = text.split(/\s+/).map(cleanWordToken).filter(Boolean);
	if (!tokens.length) return null;
	var max = Math.min(tokens.length, 6);
	for (var len = max; len >= 1; len--) {
		var candidate = tokens.slice(0, len).join(' ').toLowerCase();
		if (index[candidate]) return index[candidate];
	}
	return null;
}

function findWordInfo(savedWord) {
	var index = ensureWordDataIndex();
	var key = wordLookupKey(savedWord);
	var found = key ? index[key] : null;
	if (!found) found = findWordByPrefix(savedWord);
	if (found) return found;
	var raw = String(savedWord == null ? '' : savedWord).trim();
	return {
		raw: savedWord,
		word: raw,
		type: '',
		pronunciation: '',
		meaning: '',
		examples: [],
		category: '',
		color: '',
		topicColor: ''
	};
}

function findExamples(wordFull) {
	var key = exampleKey(wordFull);
	if (!key) return [];
	if (Object.prototype.hasOwnProperty.call(examplesByHead, key)) return examplesByHead[key];
	var info = findWordInfo(wordFull);
	examplesByHead[key] = (info && info.examples) ? info.examples.slice() : [];
	return examplesByHead[key];
}

function fetchExamples(wordFull) {
	var list = [];
	var examples = findExamples(wordFull);
	for (var i = 0; i < examples.length; i++) {
		var local = normalizeLocalExample(examples[i]);
		if (local) list.push(local);
	}
	if (!list.length && typeof Helper_GetBaseListenExampleRecord === 'function') {
		try {
			var rec = Helper_GetBaseListenExampleRecord(wordFull, { random: true, preferAudio: true });
			if (rec && rec.html) {
				list.push({
					html: rec.html,
					text: rec.text || rec.en || '',
					fromLesson: true,
					lessonId: rec.lessonId,
					lessonTitle: rec.lessonTitle,
					route: rec.route,
					posKey: rec.posKey,
					subIndex: rec.subIndex,
					start: rec.start,
					end: rec.end,
					audioSrc: rec.audioSrc
				});
			}
		} catch (e) {}
	}
	if (!list.length && window.IndexCtrlScope && typeof IndexCtrlScope.fetchSentences === 'function') {
		try {
			var r = IndexCtrlScope.fetchSentences(wordFull);
			if (r && r.length) {
				for (var j = 0; j < r.length && list.length < 2; j++) {
					var fallback = normalizeLocalExample(r[j]);
					if (fallback) list.push(fallback);
				}
			}
		} catch (e2) {}
	}
	return list.slice(0, (list[0] && list[0].fromLesson) ? 1 : 2);
}

function copyTextToClipboard(text) {
	text = String(text == null ? '' : text).trim();
	if (!text) return;
	function fallback() {
		try {
			var ta = document.createElement('textarea');
			ta.value = text;
			ta.setAttribute('readonly', '');
			ta.style.position = 'fixed';
			ta.style.opacity = '0';
			document.body.appendChild(ta);
			ta.select();
			document.execCommand('copy');
			document.body.removeChild(ta);
		} catch (e) {}
	}
	try {
		if (navigator.clipboard && navigator.clipboard.writeText) {
			var p = navigator.clipboard.writeText(text);
			if (p && typeof p.catch === 'function') p.catch(fallback);
			return;
		}
	} catch (e) {}
	fallback();
}

$scope.wordClick = function (ev, wordFull) 
{
	stopLessonAudio();
	copyTextToClipboard(wordFull);
	try 
	{ 
		IndexCtrlScope.Index_Speak(ev, wordFull); 

	} catch (e) 
	{}

	var key = exampleKey(wordFull);

	if (!($scope.exSent[key])) 
		{
		$scope.exSent[key] = { loading: false, list: fetchExamples(wordFull) };
	}
	$scope.openExHead = ($scope.openExHead === key) ? null : key;
};

function stopLessonAudio() {
	if (!lessonAudio) return;
	var audio = lessonAudio;
	lessonAudio = null;
	try { audio.pause(); } catch (e) {}
	try {
		audio.removeAttribute('src');
		audio.load();
	} catch (e2) {}
}

function playLessonAudio(item) {
	stopLessonAudio();
	if (!item || !item.audioSrc || typeof Audio === 'undefined') {
		$scope.speakSentence(null, item);
		return;
	}
	var audio = new Audio(item.audioSrc);
	var start = Number(item.start) || 0;
	var end = Number(item.end) || 0;
	var settled = false;
	lessonAudio = audio;
	audio.preload = 'auto';

	function fail() {
		if (settled) return;
		settled = true;
		if (lessonAudio !== audio) return;
		stopLessonAudio();
		$scope.speakSentence(null, item);
	}

	function begin() {
		if (lessonAudio !== audio || settled) return;
		try { audio.currentTime = start; } catch (e) {}
		var p;
		try { p = audio.play(); } catch (e2) {
			fail();
			return;
		}
		if (p && typeof p.catch === 'function') p.catch(fail);
	}

	if (audio.readyState >= 1) begin();
	else {
		audio.addEventListener('loadedmetadata', begin, { once: true });
		audio.addEventListener('error', fail, { once: true });
	}
	audio.addEventListener('timeupdate', function () {
		if (end > start && audio.currentTime >= end) {
			settled = true;
			stopLessonAudio();
		}
	});
	audio.addEventListener('ended', function () {
		settled = true;
		if (lessonAudio === audio) stopLessonAudio();
	});
}

$scope.playExample = function (ev, item) {
	if (ev) { try { ev.stopPropagation(); } catch (e) {} }
	if (item && item.fromLesson && item.audioSrc) {
		playLessonAudio(item);
		return;
	}
	$scope.speakSentence(null, item);
};

$scope.openExampleLesson = function (ev, item) {
	if (ev) { try { ev.stopPropagation(); } catch (e) {} }
	if (!item || !item.fromLesson || !item.route || !item.posKey) return;
	try {
		localStorage.setItem(item.posKey, String(item.lessonId == null ? '' : item.lessonId) + '|' + (Number(item.subIndex) || 0));
	} catch (e2) {}
	stopLessonAudio();
	$scope.$evalAsync(function () {
		try {
			if ($location.path() === item.route) $route.reload();
			else $location.path(item.route);
		} catch (e3) {
			try { $location.path(item.route); } catch (e4) {}
		}
	});
};

$scope.speakSentence = function (ev, sen) {
	if (ev) { try { ev.stopPropagation(); } catch (e) {} }
	var txt = examplePlainText(sen);
	if (!txt) return;
	try {
		if (typeof Text2SpeechReplay === 'function') Text2SpeechReplay(txt);
		else Text2Speech(txt);
	} catch (e) {}
};

});
