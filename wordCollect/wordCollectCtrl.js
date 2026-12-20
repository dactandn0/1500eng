
document.write('<script src="./wordCollect/synonyms.js?v=20261201-1" type="text/javascript"></script>');
document.write('<script src="./wordCollect/word_family.js?v=20261126-2" type="text/javascript"></script>');


var app = angular.module("wordCollectApp", []);
app.controller("wordCollectCtrl", function($scope, $rootScope, $timeout, $filter, $location, $route, toastr) {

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

// Khi search: hien category co chua tu khop HOAC co ten category khop.
$scope.visibleCategories = function () {
	var list = $scope.storyTitles || [];
	if (!$scope.wordSearch) return list;
	var q = String($scope.wordSearch).toLowerCase();
	return list.filter(function (cat) {
		if (String(cat.title || '').toLowerCase().indexOf(q) >= 0) return true;
		return $scope.filteredWords(cat).length > 0;
	});
};

// So tu hien tren header category khi search (uu tien so tu khop;
// neu chi khop ten category thi hien tong so tu cua category).
$scope.categoryMatchCount = function (cat) {
	var n = $scope.filteredWords(cat).length;
	if (n) return n;
	var q = String($scope.wordSearch || '').toLowerCase();
	if (q && String(cat.title || '').toLowerCase().indexOf(q) >= 0) return cat.num;
	return 0;
};

$scope.visibleWordCount = function () {
	var list = $scope.visibleCategories();
	var total = 0;
	for (var i = 0; i < list.length; i++) total += $scope.categoryMatchCount(list[i]);
	return total;
};

function escapeWordDocHtml(s) {
	return String(s == null ? '' : s)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

function wordDocExampleText(value) {
	var s = (value && typeof value === 'object') ? (value.text || value.html || '') : value;
	return String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function wordDocLessonExample(word) {
	if (typeof Helper_GetBaseListenExampleRecord !== 'function') return '';
	try {
		var rec = Helper_GetBaseListenExampleRecord(word, { preferAudio: true });
		if (rec) return wordDocExampleText(rec.text || rec.en || rec.html || '');
	} catch (e) {}
	return '';
}

// Download 1 category ra file Word, dung chung Export2Doc voi cac module khac.
// from/to la index 1-based, inclusive; luon lay tu category goc (bo qua search).
$scope.exportCategoryDoc = function (category, ev) {
	if (ev) {
		try { ev.preventDefault(); } catch (e) { }
		try { ev.stopPropagation(); } catch (e2) { }
	}
	if (!category) return;
	var source = Array.isArray(category.words) ? category.words : [];
	var from = parseInt(category.downloadFrom, 10);
	var to = parseInt(category.downloadTo, 10);
	if (isNaN(from) || from < 1) from = 1;
	if (isNaN(to) || to < 1) to = source.length;
	if (from > source.length) from = source.length;
	if (to > source.length) to = source.length;
	var words = source.slice(from - 1, to);
	if (!words.length) {
		try { toastr.error('Invalid range'); } catch (e4) { }
		return;
	}
	var rows = '';
	for (var i = 0; i < words.length; i++) {
		var w = words[i] || {};
		var line = '<p><b>' + escapeWordDocHtml(w.word || w.full || '') + '</b>';
		if (w.type) line += ' <i>(' + escapeWordDocHtml(w.type) + ')</i>';
		if (w.pronunciation) line += ' ' + escapeWordDocHtml(w.pronunciation);
		if (w.meaning) line += ' - ' + escapeWordDocHtml(w.meaning);
		line += '</p>';
		// 1 cau vi du / 1 tu: uu tien cau lay tu lesson (baseListenSubtitle).
		var example = wordDocLessonExample(w.word || w.full || '');
		if (!example && Array.isArray(w.examples) && w.examples.length) {
			example = wordDocExampleText(w.examples[0]);
		}
		if (example) line += '<p style="margin-left:20px">- ' + escapeWordDocHtml(example) + '</p>';
		rows += line;
	}
	var title = (category.title || 'vocabulary') + '_' + from + '_' + to;
	var prev = document.getElementById('content-to-word');
	if (prev) prev.id = 'content-to-word-prev';
	var temp = document.createElement('div');
	temp.id = 'content-to-word';
	temp.setAttribute('title', title);
	temp.style.display = 'none';
	temp.innerHTML = rows || '<p></p>';
	document.body.appendChild(temp);
	var root = (typeof IndexCtrlScope !== 'undefined' && IndexCtrlScope.$root) ? IndexCtrlScope.$root : null;
	var wasVoca = root ? root.bVocaOfEbook : false;
	if (root) root.bVocaOfEbook = false;
	try {
		if (typeof IndexCtrlScope !== 'undefined' && typeof IndexCtrlScope.Export2Doc === 'function') IndexCtrlScope.Export2Doc();
		else { try { toastr.error('Khong tim thay ham Export2Doc'); } catch (e3) { } }
	} finally {
		if (root) root.bVocaOfEbook = wasVoca;
		if (temp.parentNode) temp.parentNode.removeChild(temp);
		if (prev) prev.id = 'content-to-word';
	}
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
	if (!word) return;
	var spoken = word.word || word.full;
	try { IndexCtrlScope.Index_Speak(ev, spoken); } catch (e) {
		try { if (typeof ngClickSpeechShowToast === 'function') ngClickSpeechShowToast(spoken, false, true); } catch (e2) {}
	}
	var head = word.head || $scope.wordHead(spoken);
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
	} else {
		$scope.speakSentence(null, item);
	}
	// Touch example: show toast Google dich cau vi du.
	var txt = examplePlainText(item);
	if (txt) {
		try {
			if (typeof ngClickSpeechShowToast === 'function') ngClickSpeechShowToast(txt, true, false);
		} catch (e2) {}
	}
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

// CAREFULLY: examples depend on subtitle audio -> dont cut them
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
				list.push(lessonEx);
			}
		} catch (e) {}
	}

	// From data Json
	if (word && Array.isArray(word.examples)) {
		for (var i = 0; i < word.examples.length; i++) {
			var ex = normalizeLocalExample(word.examples[i]);
			list.push(ex);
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

$scope.acc_click = function (id, forceOpen) {
	// single-open: mo header nay thi dong cac header khac
	var willOpen = forceOpen === true ? true : !$scope.openCategories[id];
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

// Click ten category:
// - Dang search -> xoa search (hien tat ca category), mo + nhay toi category vua tim.
// - Binh thuong -> toggle accordion nhu cu.
$scope.categoryHeaderClick = function (id) {
	if ($scope.wordSearch) {
		$scope.wordSearch = '';
		$scope.wordPage = 0;
		$scope.acc_click(id, true);
		return;
	}
	$scope.acc_click(id);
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
		const words = Array.isArray(story.words)
			? story.words.filter(function (w) { return !(w && w.hiddenRender); }).map(function (w) {
				var sliced = Helper_VocaWordToSlice(w);
				sliced.head = $scope.wordHead(sliced.word || sliced.full);
				return sliced;
			})
			: [];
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
	// Giu index goc cho accordion (khi search list bi filter).
	$scope.storyTitles.forEach(function (cat, idx) { cat.idx = idx; });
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

