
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
	$scope.dataWords = Helper_NoteFetchDB();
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

function findExamples(wordFull) {
	var key = exampleKey(wordFull);
	if (!key) return [];
	if (Object.prototype.hasOwnProperty.call(examplesByHead, key)) return examplesByHead[key];
	var found = null;
	function scan(topics) {
		if (found || !Array.isArray(topics)) return;
		for (var i = 0; i < topics.length && !found; i++) {
			var topic = topics[i];
			if (!topic || !Array.isArray(topic.words)) continue;
			for (var j = 0; j < topic.words.length; j++) {
				var item = topic.words[j];
				var isObj = item && typeof item === 'object';
				var name = isObj ? (item.word || item.name || '') : item;
				if (normalizeHead(name) !== key) continue;
				if (isObj && Array.isArray(item.examples) && item.examples.length) {
					found = item.examples.slice();
					break;
				}
			}
		}
	}
	try { scan(typeof VOCABULARY_DATA !== 'undefined' ? VOCABULARY_DATA : null); } catch (e) {}
	try { scan(typeof CATEGORIES_VOCA_DATA !== 'undefined' ? CATEGORIES_VOCA_DATA : null); } catch (e2) {}
	try { scan(typeof VocaToUI !== 'undefined' ? VocaToUI : null); } catch (e3) {}
	examplesByHead[key] = found || [];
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

$scope.wordClick = function (ev, wordFull) 
{
	stopLessonAudio();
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
