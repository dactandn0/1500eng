
document.write('<script src="./wordCollect/synonyms.js?v=20261201-1" type="text/javascript"></script>');
document.write('<script src="./wordCollect/word_family.js?v=20261126-2" type="text/javascript"></script>');


var app = angular.module("wordCollectApp", []);
app.controller("wordCollectCtrl", function($scope, $rootScope, $timeout, $filter, $location, $route) {

const kSTORIES = ($rootScope.VocaToUI || []).concat(typeof CATEGORIES_VOCA_DATA !== 'undefined' ? CATEGORIES_VOCA_DATA : []);

$scope.storyTitles = []; 
$scope.storyId = -1;
$scope.story = {};
$scope.acc = -1;
$scope.words = [];
$scope.openCategories = {};
$scope.allCategoriesOpen = false;
$scope.wordSearch = '';
$scope.totalWords = 0;
$scope.wordPageSize = 10;
$scope.wordPage = 0;

// words da loc theo search (dung chung cho list + dem trang)
$scope.filteredWords = function (cat) {
	try {
		var arr = (cat && cat.words) || [];
		if (!$scope.wordSearch) return arr;
		return $filter('filter')(arr, $scope.wordSearch);
	} catch (e) { return (cat && cat.words) || []; }
};
$scope.wordPageCount = function (cat) {
	var n = $scope.filteredWords(cat).length;
	return n <= $scope.wordPageSize ? 1 : Math.ceil(n / $scope.wordPageSize);
};
$scope.wordPrevPage = function (cat) {
	var pc = $scope.wordPageCount(cat);
	$scope.wordPage = ($scope.wordPage - 1 + pc) % pc;
};
$scope.wordNextPage = function (cat) {
	var pc = $scope.wordPageCount(cat);
	$scope.wordPage = ($scope.wordPage + 1) % pc;
};

$scope.saveNoted = function(word) {
 	IndexCtrlScope.saveNoted (word);
}

$scope.IsWordSavedBefore = function(word) {
  return IndexCtrlScope.IsWordSavedBefore(word);
}

// =====================================================
// Cau vi du local (click word -> show 2 examples; click sentence -> speak)
// Tim trong stories san co (IndexCtrlScope.fetchSentences), lay 2 cau dau.
// =====================================================
$scope.exSent = {}; // headword -> { loading, list } (cache, fetch 1 lan)
$scope.openExHead = null; // headword dang mo example, chi 1 word mo tai 1 thoi diem
var lessonAudio = null;

$scope.wordHead = function (full) {
	try {
		if (typeof Helper_GetVocaFromWordFull === 'function') return Helper_GetVocaFromWordFull(full);
	} catch (e) {}
	return full;
};

$scope.wordClick = function (ev, word) {
	stopLessonAudio();
	try { IndexCtrlScope.Index_Speak(ev, word.full); } catch (e) {}
	var head = $scope.wordHead(word.full);
	if (!($scope.exSent[head])) {
		$scope.exSent[head] = { loading: false, list: fetchLocalExamples(word) };
	}
	// toggle: dang mo thi dong, nguoc lai dong word khac + mo word nay
	$scope.openExHead = ($scope.openExHead === head) ? null : head;
};

function examplePlainText(value) {
	var s = (value && typeof value === 'object') ? (value.text || value.html || '') : value;
	return String(s == null ? '' : s)
		.replace(/<[^>]*>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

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

function normalizeLocalExample(value) {
	var html = String(value == null ? '' : value).trim();
	if (!html) return null;
	return { html: html, text: examplePlainText(html), fromLesson: false };
}

// chi lấy sentence end with "." or "?"
function isValidExampleEnding(item) {
	var plain = examplePlainText(item);
	return /[.?\s]*[.]$|[.?]$/.test(plain) ? /[.]$|\?$/.test(plain.replace(/["')\]\s]+$/g, '')) : false;
}

function fetchLocalExamples(word) {
	var list = [];

	// From LessionStr
	if (typeof Helper_GetBaseListenExampleRecord === 'function') {
		try {
			var rec = Helper_GetBaseListenExampleRecord(word, { random: true, preferAudio: true });
			if (rec && rec.html) {
				var lessonEx = {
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
				};
				if (isValidExampleEnding(lessonEx)) list.push(lessonEx);
			}
		} catch (e) {}
	}

	// From data Json
	if (word && Array.isArray(word.examples)) {
		for (var i = 0; i < word.examples.length; i++) {
			var ex = normalizeLocalExample(word.examples[i]);
			if (ex && isValidExampleEnding(ex)) 
			{
				list.push(ex);
			}
		}
	}

	/* from kAllStories
	if (!list.length) {
		try {
			var head = '';
			if (word && typeof word === 'object') head = $scope.wordHead(word.full || word.word || '');
			else head = $scope.wordHead(word || '');
			var r = IndexCtrlScope.fetchSentences(head);
			if (r && r.length) {
				for (var j = 0; j < r.length && list.length < 2; j++) {
					var local = normalizeLocalExample(r[j]);
					if (local && isValidExampleEnding(local)) list.push(local);
				}
			}
		} catch (e2) {}
	}
	*/
	return list.slice(0, (list[0] && list[0].fromLesson) ? 1 : 2);
}

$scope.acc_isShow = function (id) {
	return $scope.openCategories[id] === true;
};

$scope.acc_click = function (id) {
	// single-open: mo header nay thi dong cac header khac
	var willOpen = !$scope.openCategories[id];
	$scope.openCategories = {};
	$scope.wordPage = 0;
	if (willOpen) $scope.openCategories[id] = true;
	$scope.allCategoriesOpen = $scope.storyTitles.length > 0 && $scope.storyTitles.every(function (_, index) {
		return $scope.openCategories[index] === true;
	});
	$scope.acc = willOpen ? id : -1;
	$scope.words = willOpen && $scope.storyTitles[id] ? $scope.storyTitles[id].words : [];
	if (willOpen) {
		try { localStorage.setItem("w3000_idx", id); } catch (e) {}
		// doi accordion render xong roi scroll toi tu dau tien
		$timeout(function () {
			try {
				var el = document.getElementById('wcat-' + id);
				if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
			} catch (e2) {}
		}, 60);
	}
};

$scope.openAll = function () {
	for (let i = 0; i < $scope.storyTitles.length; i++) {
		$scope.openCategories[i] = true;
	}
	$scope.allCategoriesOpen = true;
};

$scope.closeAll = function () {
	$scope.openCategories = {};
	$scope.allCategoriesOpen = false;
	$scope.acc = -1;
	$scope.words = [];
};

$scope.toggleAll = function () {
	if ($scope.allCategoriesOpen) {
		$scope.closeAll();
	} else {
		$scope.openAll();
	}
};

$scope.preProcess = function () {
	$scope.storyTitles.length = 0;
	$scope.totalWords = 0;
	for (let k = 0; k < kSTORIES.length; k++) {
		const story = kSTORIES[k];
		const words = Array.isArray(story.words) ? story.words.map(Helper_VocaWordToSlice) : [];
		$scope.storyTitles.push({
			title: story.title,
			num: words.length,
			words: words
		});
		$scope.totalWords += words.length;
	}

	$scope.storyTitles.sort(function (a, b) {
		return String(a.title || '').localeCompare(String(b.title || ''), undefined, {
			sensitivity: 'base'
		});
	});
};

$scope.loadData = function () {
	$scope.preProcess();
	const savedCategory = Helper_loadInt('w3000_idx', -1);
	if (savedCategory >= 0 && savedCategory < $scope.storyTitles.length) {
		$scope.acc_click(savedCategory);
	}
};

 $scope.$on('$viewContentLoaded', function(){
  });

$scope.loadData();

});

