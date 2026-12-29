// VocaToUI: pool tu vung theo chu de (3K, IELTS 5K, 4000 x2, beginner reading, special).
// Dung o: trang Word Collection (duyet/hoc theo topic) + Quiz vocabulary (nguon boc cau hoi).
// Gan len $rootScope.VocaToUI de cac controller con dung chung.
var VocaToUI = VOCABULARY_DATA;

// VocaForSearch: VocaToUI + cum can tra cuu (phrasal verb, BAT_QUI_TAC).
// preProcess() tach moi dong en (<br>) thanh searchData[] -> o Search + tra dict khi click tu (getVocaFromDB).
var VocaForSearch = VocaToUI
	.concat(SYNONYMS)

// kAllStories: pool truyen/bai doc (Collins, TikTok).
// Dung o: tim cau vi du chua tu (doFetchSentences/fetchSentences) cho toast + modal vi du.
var kAllStories = collins_cd12
	.concat(TIKTOK_EBOOK1_DATA)
// .concat(bridge_cd1)
//  .concat(bridge_read_data)
//  .concat(complete_cd1)
//  .concat(complete_read_data)
//  .concat(listen_tracks)

let saveFromToastVal = '';
const searchData = [];
function preProcess() {
	for (let k = 0; k < VocaForSearch.length; k++) {
		const story = VocaForSearch[k];
		if (Array.isArray(story.words)) {
			for (let i = 0; i < story.words.length; i++) {
				searchData.push(Helper_VocaWordToFull(story.words[i]));
			}
		} else if (story.en) {
			const words = story.en.split('<br>');
			searchData.push(...words);
		}
	}
}
preProcess();

function isSearchWordChar(ch) {
	return /[a-z0-9_]/i.test(ch);
}
function hasWholeWord(haystack, needle) {
	if (!haystack || !needle) return false;
	let pos = haystack.indexOf(needle);
	while (pos >= 0) {
		const beforeOk = pos === 0 || !isSearchWordChar(haystack.charAt(pos - 1));
		const end = pos + needle.length;
		const afterOk = end >= haystack.length || !isSearchWordChar(haystack.charAt(end));
		if (beforeOk && afterOk) return true;
		pos = haystack.indexOf(needle, pos + 1);
	}
	return false;
}

const kLessonSearchIndex = [];
function addLessonSearchData(data, moduleLabel, route, posKey, moduleAlias) {
	const moduleKey = removeVietnameseTones((moduleLabel + ' ' + (moduleAlias || '')).toLowerCase());
	(data || []).forEach(function (ls) {
		if (!ls || ls.bIgnored) return;
		const title = String(ls.title || ls.id || '');
		const subItems = [];
		const subs = ls.subs || [];
		for (let i = 0; i < subs.length; i++) {
			const en = String((subs[i] && subs[i].en) || '');
			const vi = String((subs[i] && subs[i].vi) || '');
			if (!en && !vi) continue;
			subItems.push({
				idx: i,
				en: en,
				vi: vi,
				enKey: en ? removeVietnameseTones(en.toLowerCase()) : '',
				viKey: vi ? removeVietnameseTones(vi.toLowerCase()) : ''
			});
		}
		kLessonSearchIndex.push({
			id: ls.id,
			title: title,
			titleKey: removeVietnameseTones(title.toLowerCase()),
			moduleKey: moduleKey,
			subItems: subItems,
			moduleLabel: moduleLabel,
			route: route,
			posKey: posKey
		});
	});
}
addLessonSearchData(typeof LISTEN_DATA_ENC !== 'undefined' ? LISTEN_DATA_ENC : [], 'ENC', '/encListen', 'lstEncLesson', 'EnglishConversation_Premium_2nd');
addLessonSearchData(typeof LISTEN_DATA_MUSIC !== 'undefined' ? LISTEN_DATA_MUSIC : [], 'Music', '/musicListen', 'lstMusicLesson', 'Music');
addLessonSearchData(typeof LISTEN_DATA_SELAA !== 'undefined' ? LISTEN_DATA_SELAA : [], 'SELAA', '/selaaListen', 'lstSelaaLesson', 'SpeakEnglishLikeAnAmerican');
addLessonSearchData(typeof LISTEN_DATA_SSV5 !== 'undefined' ? LISTEN_DATA_SSV5 : [], 'SSV5', '/ssv5Listen', 'lstSsv5Lesson', 'Speaking_Sample_Vol5');
addLessonSearchData(typeof LISTEN_DATA_VOA !== 'undefined' ? LISTEN_DATA_VOA : [], 'VOA', '/voaListen', 'lstVoaLesson', 'VOA');
addLessonSearchData(typeof LISTEN_DATA_LPTD !== 'undefined' ? LISTEN_DATA_LPTD : [], 'LPTD', '/', 'lstLptdLesson', 'LPTD');
addLessonSearchData(typeof LISTEN_DATA_TFL !== 'undefined' ? LISTEN_DATA_TFL : [], 'TFL', '/tflListen', 'lstTflLesson', 'TacticsForListening');
addLessonSearchData(typeof LISTEN_DATA_AEF_5_SB !== 'undefined' ? LISTEN_DATA_AEF_5_SB : [], 'AEF 5 SB', '/aef5SBListen', 'lstAefLesson', 'AEF 5 SB');
addLessonSearchData(typeof LISTEN_DATA_AEF_5_WB !== 'undefined' ? LISTEN_DATA_AEF_5_WB : [], 'AEF 5 WB', '/aef5WBListen', 'lstAefWbLesson', 'AEF 5 WB');
addLessonSearchData(typeof LISTEN_DATA_FRIENDS !== 'undefined' ? LISTEN_DATA_FRIENDS : [], 'Friends', '/friendsListen', 'lstFriendsLesson', 'Friends Listening');
addLessonSearchData(typeof LISTEN_DATA_TIKTOK !== 'undefined' ? LISTEN_DATA_TIKTOK : [], 'TikTok', '/tiktokListen', 'lstTiktokLesson', 'TikTok Listening');
addLessonSearchData(typeof LISTEN_DATA_NAIL1 !== 'undefined' ? LISTEN_DATA_NAIL1 : [], 'Nail 1', '/nail1Listen', 'lstNail1Lesson', 'Nail 1 Listening');
addLessonSearchData(typeof LISTEN_DATA_F2F_ADVANCED !== 'undefined' ? LISTEN_DATA_F2F_ADVANCED : [], 'F2F Advanced', '/f2fAdvancedListen', 'lstF2fAdvancedLesson', 'Face 2 Face Advanced');
addLessonSearchData(typeof LISTEN_DATA_ESLFAST_INTERMEDIATE !== 'undefined' ? LISTEN_DATA_ESLFAST_INTERMEDIATE : [], 'ESL Fast Intermediate', '/eslfastIntermediateListen', 'lstEslfastIntermediateLesson', 'ESL Fast Intermediate eslfast');

var app = angular.module("myApp", [
	'vocaNotedApp',
	// 'ebookNotedApp',
	'configUIApp',
	'spkBookApp',
	'tiktokApp',
	'mediaApp',
	'subLessonApp',
	'encListenApp',
	'musicListenApp',
	'selaaListenApp',
	'ssv5ListenApp',
	'voaListenApp',
	'tflListenApp',
	'lptdListenApp',
	'aefListenApp',
	'aefWbListenApp',
	'friendsListenApp',
	'tiktokListenApp',
	'nail1ListenApp',
	'f2fAdvancedListenApp',
	'eslfastIntermediateListenApp',
	'wordCollectApp', 'quizApp',
	'modalApp', 'audioApp', 'audioLoopRadioApp',
	'ngSanitize', 'ngRoute', 'toastr'
]);
app.config(function ($routeProvider) {
	$routeProvider
		//	.when('/', { templateUrl: 'wordCollect/wordCollect.html', controller: 'wordCollectCtrl' }) 
		.when('/configUI', {
			templateUrl: 'vocaNoted/configUI.html?v=20261104-1',
			controller: 'configUICtrl'
		})
		.when('/vocaNoted', {
			templateUrl: 'vocaNoted/vocaNoted.html?v=20261216-2',
			controller: 'vocaNotedCtrl'
		})
		.when('/wordCollect', {
			templateUrl: 'wordCollect/wordCollect.html?v=20261220-3',
			controller: 'wordCollectCtrl'
		})
		.when('/quiz', {
			templateUrl: 'quiz/Quiz.html',
			controller: 'quizCtrl'
		})
		// .when('/ebookNoted', {templateUrl: 'vocaNoted/ebookNoted.html', controller: 'ebookNotedCtrl'})
		.when('/tflListen', {
			templateUrl: 'ebooks/TacticsForListening/tflListen.html',
			controller: 'tflListenCtrl'
		})
		.when('/aef5SBListen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'aefListenCtrl'
		})
		.when('/aef5WBListen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'aefWbListenCtrl'
		})
		.when('/friendsListen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'friendsListenCtrl'
		})
		.when('/tiktokListen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'tiktokListenCtrl'
		})
		.when('/nail1Listen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'nail1ListenCtrl'
		})
		.when('/f2fAdvancedListen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'f2fAdvancedListenCtrl'
		})
		.when('/eslfastIntermediateListen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'eslfastIntermediateListenCtrl'
		})
		.when('/encListen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'encListenCtrl'
		})
		.when('/musicListen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'musicListenCtrl'
		})
		.when('/selaaListen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'selaaListenCtrl'
		})
		.when('/ssv5Listen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'ssv5ListenCtrl'
		})
		.when('/voaListen', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'voaListenCtrl'
		})
		.when('/subLesson', {
			templateUrl: 'subLesson/subLesson.html',
			controller: 'subLessonCtrl'
		})
		.when('/', {
			templateUrl: 'includes/baseListenSubtitle.html?v=20261230-1',
			controller: 'lptdListenCtrl'
		})
		.when('/spkBook', {
			templateUrl: 'ebooks/spkBook/spkBook.html',
			controller: 'spkBookCtrl'
		})
		.when('/tiktok', {
			templateUrl: 'ebooks/tiktok/tiktok.html',
			controller: 'tiktokCtrl'
		})
		.when('/media', {
			templateUrl: 'media/media.html?v=20261219-1',
			controller: 'mediaCtrl'
		})
		.when('/sampleSpeaking', {
			templateUrl: 'ebooks/sampleSpeaking/sampleSpeaking.html',
			controller: 'sampleSpeakingCtrl'
		})
		.otherwise({
			redirectTo: '/'
		});
}); // route

app.controller("indexCtrl", ['$scope', 'appAlert', '$location', 'toastr', '$rootScope', '$http', '$route',
	function ($scope, appAlert, $location, toastr, $rootScope, $http, $route) {

		// Nut noi showVi.html (Voca / Show Vi / Sentence / Download) CHI HIEN o cac route nay.
		// Muon them trang: them path vao mang (VD: '/lptd').
		const FLOAT_BTNS_ROUTES = ['/tiktok'];

		$rootScope.$on('$routeChangeStart', function () {
			$rootScope.bVocaOfEbook = false;
			$rootScope.vocaEbook = [];
			// doi route -> tat nut Show Vi con sot tu ebook (storyHasVi chi set khi mo unit)
			$rootScope.storyHasVi = false;
			$rootScope.bShowVi = 0;
		});


		window.IndexCtrlScope = $scope;

		// for word3000Ctrl
		$rootScope.VocaToUI = VocaToUI
		$rootScope.VocaForSearch = VocaForSearch
		$rootScope.AllStories = (typeof kAllStories !== 'undefined') ? kAllStories : [];

		$scope.searchDataResult = [];
		$scope.search = "";
		$scope.sentenceSearches = [];
		$scope.lessonSearchResult = [];
		$scope.lessonSearchTotal = 0;

		$scope.bTransSentenOnClick = 0;

		// clear Search data when routed
		$scope.$on('$routeChangeSuccess', function ($event, next, current) {
			$scope.clearSearch();
			// Nut noi + legend ngu phap: mac dinh AN, chi hien o FLOAT_BTNS_ROUTES
			try {
				const p = ($location.path() || '');
				$rootScope.showFloatBtns = FLOAT_BTNS_ROUTES.indexOf(p) >= 0;
				$rootScope.hideFloatBtns = !$rootScope.showFloatBtns;
				const lg = document.getElementById('grammarLegend');
				if (lg) lg.style.display = $rootScope.hideFloatBtns ? 'none' : '';
			} catch (e) { }
		});

		$scope.clearSearch = function () {
			$scope.search = '';
			$scope.searchDataResult = [];
			$scope.sentenceSearches = [];
			$scope.lessonSearchResult = [];
			$scope.lessonSearchTotal = 0;
			// document.getElementById("searchTyping").focus();
		};

		$scope.saveNoted = function (word, isFromToastr) {
			word = removeHtmlTags(String(word == null ? '' : word)).trim()
			if (word.length >= 2) {
				if (Helper_IsWordSavedBefore(word)) {
					toastr.error("Existed. Save failed")
					return
				}
				const added = Helper_NoteAddWordToDB(word);
				if (added === false) {
					toastr.error("Existed. Save failed")
					return
				}
				try { if (typeof SupaSync_save === 'function') SupaSync_save(word, ''); } catch (e) { }
				if ($location.path().indexOf('vocaNoted') >= 0) {
					VocaNotedCtrl.loadArray();
				}

				toastr.success("Saved: " + word, {
					allowHtml: true
				});

				//  if (!isFromToastr) $scope.clearSearch()
			} else {
				toastr.error("Invalid word. Save failed")
			}
		}

		$scope.IsWordSavedBefore = function (word) {
			return Helper_IsWordSavedBefore(word);
		}

		// Nut Voca (showVi.html): bat/tat panel + scroll dung unit/story dang mo
		$scope.toggleVocaOfEbook = function () {
			$rootScope.bVocaOfEbook = !$rootScope.bVocaOfEbook;
			if (!$rootScope.bVocaOfEbook) return;
			// doi ng-show render xong roi moi scroll
			setTimeout(function () {
				try {
					const groups = $rootScope.vocaEbook || [];
					const cur = $rootScope.currentStory;
					let idx = -1;
					if (cur) {
						for (let i = 0; i < groups.length; i++) {
							if (groups[i].lesson === cur) { idx = i; break; }
						}
					}
					const container = document.getElementById('VocaOfEbook');
					if (!container) return;
					const heads = container.querySelectorAll('.voca-ebook-group');
					// story dang mo khong co group rieng (lesson khong co voca) -> ve dau panel
					const target = (idx >= 0 && heads[idx]) ? heads[idx] : container;
					target.scrollIntoView({ behavior: 'smooth', block: 'start' });
				} catch (e) { }
			}, 120);
		}

		$scope.searchLessons = function (search) {
			const q = String(search || '').trim();
			$scope.lessonSearchResult = [];
			$scope.lessonSearchTotal = 0;
			if (q.length < 2) return;

			const hits = [];
			for (let i = 0; i < kLessonSearchIndex.length; i++) {
				const ls = kLessonSearchIndex[i];
				let score = -1;
				let snippet = '';
				let subIdx = 0;
				if (ls.titleKey === q) {
					score = 0;
				} else if (ls.titleKey.indexOf(q) === 0) {
					score = 1;
				} else if (ls.titleKey.indexOf(q) >= 0) {
					score = 2;
				} else {
					for (let j = 0; j < ls.subItems.length; j++) {
						const it = ls.subItems[j];
						if (it.enKey && hasWholeWord(it.enKey, q)) {
							score = 3;
							snippet = it.en;
							subIdx = it.idx;
							break;
						}
						if (it.viKey && hasWholeWord(it.viKey, q)) {
							score = 3;
							snippet = it.vi;
							subIdx = it.idx;
							break;
						}
					}
					if (score < 0 && hasWholeWord(ls.moduleKey, q)) score = 4;
				}
				if (score >= 0) hits.push({ ls: ls, score: score, snippet: snippet, subIdx: subIdx });
			}

			hits.sort(function (a, b) {
				if (a.score !== b.score) return a.score - b.score;
				return a.ls.title.localeCompare(b.ls.title);
			});
			$scope.lessonSearchTotal = hits.length;
			$scope.lessonSearchResult = hits.slice(0, 50).map(function (h) {
				let snippet = h.snippet || '';
				if (snippet.length > 140) snippet = snippet.slice(0, 137) + '...';
				return {
					id: h.ls.id,
					title: h.ls.title,
					moduleLabel: h.ls.moduleLabel,
					route: h.ls.route,
					posKey: h.ls.posKey,
					snippet: snippet,
					subIdx: h.subIdx
				};
			});
		};

		$scope.openLessonSearch = function (ls) {
			if (!ls) return;
			const subIdx = (typeof ls.subIdx === 'number' && ls.subIdx >= 0) ? ls.subIdx : 0;
			try { localStorage.setItem(ls.posKey, String(ls.id) + '|' + subIdx); } catch (e) { }
			$scope.clearSearch();
			$scope.$evalAsync(function () {
				try {
					if ($location.path() === ls.route) {
						$route.reload();
					} else {
						$location.path(ls.route);
					}
				} catch (e) {
					try { $location.path(ls.route); } catch (e2) { }
				}
			});
		};

		$scope.searchTyping = function () {
			$scope.sentenceSearches = [];
			const raw = ($scope.search || '').trim();
			const search = raw ? removeVietnameseTones(raw.toLowerCase()) : '';
			$scope.searchLessons(search);

			$scope.searchDataResult = [];
			if (searchData.length == 0) return true;
			if (search.length <= 2) return;
			for (let i = 0; i < searchData.length; i++) {
				const dataVN = searchData[i];
				const data = removeVietnameseTones(dataVN.toLowerCase());

				if (hasWholeWord(data, search)) {
					$scope.searchDataResult.push(dataVN);
				}

			} // for
		}

		$scope.findSameWord = function () {
			for (let i = 0; i < searchData.length - 1; i++) {
				const word1 = Helper_GetVocaFromWordFull(searchData[i]);
				if (word1.length == 0) continue;
				for (let k = i + 1; k < searchData.length; k++) {
					const word2 = Helper_GetVocaFromWordFull(searchData[k]);
					if (word1 === word2) {
						console.log("findSameWord: " + word1);
						break;
					}
				}
			}
		}

		window.saveFromToastr = function () {
			if (saveFromToastVal.trim().length > 0)
				$scope.saveNoted(saveFromToastVal, true)
		}

		// search
		$scope.Index_Speak = function (event, word) {
			word = Helper_GetVocaFromWordFull(word)
			ngClickSpeechShowToast(word)
		}

		$scope.Index_NoteVoca_Speak = function (word) {
			word = word.replace(/\/.*\//gi, '').replace(/\:.+\:/gi, '.')
			const parts = word.split(' ')
			let concatWord = ''
			parts.forEach(ele => {
				if (TIENGVIET_ARR.includes(ele)) return; // ~ continue
				if (/^[A-Za-z\.,!\?'\-\:]+$/gi.test(ele)) // keep we'd, he's, Mr.Vas
				{
					concatWord += ' ' + ele
				}
			})
			ngClickSpeechShowToast(concatWord, true)
		}

		// vocaEbook Touch
		$scope.vocaEbookSpeech = function (event, voca, lesson, idx, idxParent) {
			event.stopPropagation()
			const sentences = doFetchSentences(voca, [lesson])
			if (sentences) {
				$scope.sentenceForVoca = ' - ' + sentences[0]
				$scope.vocaIdx = idx
				$scope.lessonIdx = idxParent
			}
			ngClickSpeechShowToast(voca, false)
		}


		$scope.toggleTransSenten = function () {
			$scope.bTransSentenOnClick = !$scope.bTransSentenOnClick
		}

		// ng-click word to speech
		$scope.ClickWordToSpeech = function (event, forceWord) {
			console.log("ClickWordToSpeech: " + event.target.innerText)
			event.stopPropagation()
			if ($scope.bTransSentenOnClick && !$rootScope.bShowVi && !forceWord) // dont active in showVi-mode
			{
				let pNode = event.target
				do {
					pNode = pNode.parentNode
				}
				while (pNode.nodeName != 'ZUI');
				// long text needn't show
				ngClickSpeechShowToastUseNode(pNode)
			} else {
				const touchedWord = Helper_getTouchTextEvent(event);
				ngClickSpeechShowToast(touchedWord)
			}

		}

		function wordHintRow(label, text, allowHtml) {
			if (!text) return ''
			return '<div class="toast-hint-row"><span class="toast-hint-label">' + escapeToastText(label) +
				'</span><span class="toast-hint-value">' + (allowHtml ? text : escapeToastText(text)) + '</span></div>'
		}

		// Lay phan type trong "word (type) ..." cua searchData (vd "lose (v) ..." -> "v").
		function getTypeFromWordFull(wordFull) {
			const plain = (typeof Helper_RemoveHTMLtag === 'function')
				? Helper_RemoveHTMLtag(String(wordFull || ''))
				: String(wordFull || '');
			const m = plain.match(/\(([^)]*)\)/);
			return m ? m[1].trim() : '';
		}

		getVocaFromDB = function (touchedWord) {
			// chuan hoa de tra dict: trim + lowercase + bo dau cau dinh kem
			// (vd dau cau "Almond" hay cuoi cau "almond." van match "almond")
			const lookup = String(touchedWord == null ? '' : touchedWord).trim().toLowerCase()
				.replace(/^['"“”‘’\s.,!?;:()\[\]]+|['"“”‘’\s.,!?;:()\[\]]+$/g, '');
			// Neu touch dang chia (lost) -> tra ve dong tu goc (lose) de lay data + dang chia.
			const verbBase = (typeof Helper_GetVerbBase === 'function') ? Helper_GetVerbBase(lookup) : '';
			const wordSynonyms = (typeof getWordSynonym === 'function') ? getWordSynonym(lookup) : ''
			const wordFamily = (typeof getWordFamily === 'function') ? getWordFamily(lookup) : ''
			const wordSameSounds = (typeof getWordSameSound === 'function') ? getWordSameSound(lookup) : ''
			const wordAntonymText = (typeof formatAntonymToastText === 'function') ? formatAntonymToastText(lookup) : ''
			const wordAntonyms = wordAntonymText ? escapeToastText(wordAntonymText).replace(/\n/g, '<br>') : ''

			let json_full = ''
			let found = false
			let hitCount = 0
			let totalHits = 0
			const typeList = []
			for (let i = 0; i < searchData.length; i++) {
				const wordFull = searchData[i]
				const word = Helper_GetVocaFromWordFull(wordFull).toLowerCase();
				// console.log("searchData: " + wordFull + " -> " + word)
				if (word === lookup || (verbBase && word === verbBase) ||
					Helper_IsFormOfWord(word, lookup) ||
					(verbBase && Helper_IsFormOfWord(word, verbBase))) {
					totalHits++
					const typeText = getTypeFromWordFull(wordFull)
					if (typeText && typeList.indexOf(typeText) === -1) typeList.push(typeText)
					if (hitCount < 2) {
						json_full += (hitCount > 0 ? '<br>' : '') + '- ' + wordFull
						hitCount++
					}
					found = true
				}
			}

			// Dong tu: chi hien dang chia khi type co "v"/"verb" (khong tim thay type -> coi nhu dong tu).
			const verbForms = (typeof Helper_GetVerbFormsFromData === 'function')
				? Helper_GetVerbFormsFromData(lookup) : ''
			const hasVerbType = typeList.some(function (t) { return /\b(v|verb)\b/i.test(t) })
			const showVerbForms = !!verbForms && (hasVerbType || !typeList.length)

			const hintHtml = (showVerbForms || wordFamily || wordSynonyms || wordSameSounds || wordAntonyms)
				? '<div class="toast-hints">' +
				(showVerbForms ? wordHintRow('Verb', verbForms) : '') +
				wordHintRow('Family', wordFamily) +
				wordHintRow('Synonyms', wordSynonyms, true) +
				wordHintRow('Antonyms', wordAntonyms, true) +
				wordHintRow('Same sound', wordSameSounds) +
				'</div>'
				: ''

			if (json_full.includes('(count/uncount)')) {
				json_full = json_full.replace('(count/uncount)', '');
				json_full += '<br><i class="text-danger">Count/Uncount</i>';
			} else if (json_full.toLowerCase().includes('(uncount)')) {
				json_full = json_full.replace(/\(uncount\)/i, '');
				json_full += '<br><i class="text-danger">Uncount</i>';
			} 

			if (found) json_full += hintHtml + '<br><small><i>Found ' + totalHits + ' in data</i></small>'

			if (!found) {
				json_full = hintHtml
			}

			return {
				full: json_full,
				found: found
			}
		}

		function escapeToastText(text) {
			return String(text == null ? '' : text).replace(/[&<>"']/g, function (ch) {
				return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
			});
		}

		function googleErrText(err) {
			try {
				if (typeof err === 'string') return escapeToastText(err);
				const parts = [];
				if (err) {
					if (err.status != null) {
						parts.push('HTTP ' + err.status + (err.statusText ? ' ' + err.statusText : ''));
					}
					if (err.xhrStatus) parts.push(err.xhrStatus);
					let data = err.data;
					if (data != null) {
						if (typeof data !== 'string') {
							try { data = JSON.stringify(data); } catch (e) { data = String(data); }
						}
						data = String(data).replace(/\s+/g, ' ').trim();
						if (data.length > 240) data = data.slice(0, 240) + '...';
						if (data) parts.push(data);
					}
					if (!parts.length && err.message) parts.push(err.message);
				}
				return escapeToastText(parts.join(' | ') || 'unknown error');
			} catch (e) {
				return 'unknown error';
			}
		}

		ngClickSpeechShowToast = function (touchedWord, IgnoreShowTouched, PlayTTS, MixMedia, CategoryName, CategoryColor) {
			// Start TTS first: clipboard/dictionary/Google failures must not kill speech.
			if (PlayTTS !== false) {
				try {
					if (MixMedia && typeof Text2SpeechMixMedia === 'function') Text2SpeechMixMedia(touchedWord);
					else Text2Speech(touchedWord);
				} catch (e) { }
			}
			try {
				if (navigator.clipboard && navigator.clipboard.writeText) {
					const p = navigator.clipboard.writeText(touchedWord);
					if (p && typeof p.catch === 'function') p.catch(function () { });
				}
			} catch (e) { }
			let category = null;
			if (CategoryName) category = [{ name: CategoryName, color: CategoryColor || '' }];
			else if (typeof getHighlightCategories === 'function') category = getHighlightCategories(touchedWord);
			else if (typeof getHighlightCategory === 'function') category = getHighlightCategory(touchedWord) ? [getHighlightCategory(touchedWord)] : [];
			const result = getVocaFromDB(touchedWord)
			const casualBadge = (typeof getWordCasualBadge === 'function') ? getWordCasualBadge(touchedWord) : ''
			// luon goi GOOGLE TRANS API + ghep voi dict trong data (neu co)
			Helper_GG_API($http, touchedWord).then(res => {
				let vietnamese = '';
				// Google tra nhieu segment (moi cau 1 segment) -> ghep het, khong lay cau dau
				try { vietnamese = (res.data[0] || []).map(function (seg) { return seg[0] || ''; }).join(''); } catch (e) { vietnamese = ''; }
				doShowToast((IgnoreShowTouched ? '' : touchedWord + casualBadge) + ' <span class="gg-badge" title="Translated by Google"><i class="fa fa-google" aria-hidden="true"></i></span> ' + vietnamese + '<br>' + result.full, IgnoreShowTouched, touchedWord, category);
				//GOOGLE_ERROR_SHOWN = false; // reset
			}, err => {
				try { console.error('Google translate error', err); } catch (e) { }
				const ggErr = googleErrText(err);
				// Google loi: van show dict neu co; chua co dict thi bao loi 1 lan
				if (result.found) {
					doShowToast(result.full + '<br><span class="text-danger">Google: ' + ggErr + '</span>', IgnoreShowTouched, touchedWord, category);
				} else //if (!GOOGLE_ERROR_SHOWN) 
				{
					//GOOGLE_ERROR_SHOWN = true;
					doShowToast(' <span class="gg-badge" title="Translated by Google"><i class="fa fa-google" aria-hidden="true"></i></span> <span class="text-danger">error: ' + ggErr + '</span>', true, "", category);
				}
			});
		}

		ngClickSpeechShowToastUseNode = function (pNode) {
			let touched = pNode.innerText;
			touched = touched.replace(/^\w*(B|G|W|M)*\d*\s*\:+\s*/gi, '').replace(/;/gi, ',').replace(/&/gi, 'and') // remove W: M:

			ngClickSpeechShowToast(touched, true);

			pNode.style.textDecoration = 'underline'
			setTimeout(() => {
				pNode.style.textDecoration = ''
			}, Helper_loadFloat(Helper_ToastTimeOutKey, HELPER_TOASTER_TIMEOUT_DEF) * 1000 // s
			);
		}

		let wikiImgSeq = 0;

		function toastWordCount(s) {
			let t = String(s == null ? '' : s);
			try { t = Helper_RemoveHTMLtag(t); } catch (e) { }
			t = t.replace(/&/g, ' ').replace(/\s+/g, ' ').trim();
			if (!t) return 0;
			return t.split(' ').length;
		}

		// 1-3 từ: short | 4-15 từ: medium | 16+ từ: long (vuot 25: cu 5 tu +2s)
		function toastTimeoutFor(touchedWord, isLongText) {
			const n = toastWordCount(touchedWord);
			if (n >= 1 && n <= TOAST_SHORT_MAX_WORDS)
				return Helper_loadFloat(Helper_ToastTimeOutKey, HELPER_TOASTER_TIMEOUT_DEF);
			if (n >= TOAST_LONG_MIN_WORDS) {
				const base = Helper_loadFloat(Helper_ToastTimeOutLongKey, HELPER_TOASTER_TIMEOUT_LONG_DEF);
				const max = Helper_loadInt(Helper_ToastTimeOutMaxKey, HELPER_TOASTER_TIMEOUT_MAX_DEF) || HELPER_TOASTER_TIMEOUT_MAX_DEF;
				let t = base;
				if (n > 25) t = base + Math.ceil((n - 25) / 5) * 2;
				return Math.min(t, Math.max(max, 30));
			}
			if (n > TOAST_SHORT_MAX_WORDS)
				return Helper_loadFloat(Helper_ToastTimeOutMedKey, HELPER_TOASTER_TIMEOUT_MED_DEF);
			return isLongText
				? Helper_loadFloat(Helper_ToastTimeOutLongKey, HELPER_TOASTER_TIMEOUT_LONG_DEF)
				: Helper_loadFloat(Helper_ToastTimeOutKey, HELPER_TOASTER_TIMEOUT_DEF);
		}

		function doShowToast(content, isLongText, touchedWord, category) {
			const canSave = !(isLongText || Helper_IsWordSavedBefore(touchedWord));
			let btnSave = '<div class="toast-footer">' +
				(canSave ? '<button class="btn btn-sm btn-success toast-save-btn" onclick="saveFromToastr()">Save</button>' : '') +
				'</div>';
			let toasterTimeout = toastTimeoutFor(touchedWord, isLongText);
			// Save button chi luu dung value cua field word (khong luu content toast).
			if (canSave) saveFromToastVal = String(touchedWord == null ? '' : touchedWord).replace(/(<([^>]+)>)/ig, '').trim();
			const cats = Array.isArray(category) ? category : (category ? [category] : []);
			if (cats.length) {
				const manyCats = cats.length > 2;
				const badgeSize = manyCats ? ';font-size:.7rem' : '';
				const badges = cats.map(cat => {
					const catColor = cat.color || '#ee02e2';
					return '<span class="hl-category-badge" style="color:' + escapeToastText(catColor) + ';font-weight:600' + badgeSize + '">[' + escapeToastText(cat.name) + ']</span>';
				}).join(' ');
				content = badges + '<br>' + content;
			}

			// Chế độ click one-word: nhúng sẵn placeholder ảnh, fetch xong điền đúng toast này
			let wikiImgId = null;
			if (!isLongText && /^[A-Za-z][A-Za-z'\-]*$/.test(touchedWord || '')) {
				wikiImgId = 'toastWikiImg' + (++wikiImgSeq);
				//content = '<img id="' + wikiImgId + '" class="toast-wiki-img" style="display:none" alt="">' + content;
			}

			// Timer đếm ngược (tiny) + progress bar đã bật ở options
			const totalMs = toasterTimeout * 1000; // s -> ms
			const toastTimerId = 'toastTimer' + (++wikiImgSeq);
			content = '<span id="' + toastTimerId + '" class="toast-timer"></span>' + content;

			const t = toastr.info(btnSave, content, {
				allowHtml: true,
				progressBar: true,
				timeOut: totalMs,
				tapToDismiss: true
			});
			// Click vao toast tu tat
			try {
				if (t && t.el && t.el[0]) {
					t.el[0].addEventListener('click', function () {
						try { toastr.remove(t.toastId); } catch (e2) { }
					});
				}
			} catch (e) { }
			// Click NGOAI toast (2 ben trai phai...) dong tat ca toast dang mo
			if (!window.__toastOutsideClickBound) {
				document.addEventListener('click', function (e) {
					try {
						if (e.target && e.target.closest && e.target.closest('.toast')) return; // click trong toast -> bo qua
						const toasts = document.querySelectorAll('.toast');
						if (toasts.length) toastr.clear();
					} catch (ex) { }
				});
				window.__toastOutsideClickBound = true;
			}

			(function (id, total) {
				const t0 = Date.now();
				const iv = setInterval(function () {
					const el = document.getElementById(id);
					if (!el) { clearInterval(iv); return; }
					const left = Math.max(0, total - (Date.now() - t0));
					el.textContent = Math.ceil(left / 1000) + 's';
					if (left <= 0) clearInterval(iv);
				}, 250);
			})(toastTimerId, totalMs);

			// Ghi engine TTS vua phat (Using Eleven/Edge/Browser) vao toast moi nhat
			setTimeout(function () {
				try {
					let eng = '';
					try { eng = window.__lastTtsEngine || ''; } catch (e) { }
					if (!eng) return;
					const nice = eng.indexOf('el') === 0 ? 'Eleven'
						: (eng.indexOf('edge') === 0 ? 'Edge' : 'Browser');
					const box = document.getElementById('toast-container');
					const list = box ? box.querySelectorAll('.toast-info') : [];
					const last = list.length ? list[list.length - 1] : null;
					if (last && !last.querySelector('.tts-engine-note')) {
						const div = document.createElement('div');
						div.className = 'tts-engine-note';
						div.textContent = 'TTS: ' + nice;
						const footer = last.querySelector('.toast-footer');
						(footer || last).appendChild(div);
					}
				} catch (e) { }
			}, 1500);

			if (wikiImgId) {
				wikiThumbUrl(touchedWord).then(function (src) {
					if (!src) return;
					const img = document.getElementById(wikiImgId);
					if (!img) return; // toast đã tắt
					img.onload = function () { img.style.display = ''; };
					img.onerror = function () { img.remove(); };
					img.src = src;
				});
			}
		}

		function wikiThumbUrl(word) {
			const url = 'https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(word);
			return fetch(url).then(function (r) {
				if (!r.ok) return null;
				return r.json();
			}).then(function (data) {
				if (data && data.thumbnail && data.thumbnail.source) return data.thumbnail.source;
				if (data && data.originalimage && data.originalimage.source) return data.originalimage.source;
				return null;
			}).catch(function () { return null; });
		}

		$scope.showConfirmModal = function (wordFull, date) {
			appAlert.confirm({
				title: 'Confirm delete!',
				message: 'Do you want to delete this record ?',
				dataSent: wordFull,
			}, function (isOk) {
				if (isOk) {
					if (wordFull.indexOf("all") >= 0)
						VocaNotedCtrl.removeAllNoted();
					else
						VocaNotedCtrl.removeNote(wordFull, date)
				}
			});
		};

		doFetchSentences = function (word, StoriesData) {
			if (word === '') return 0;

			const word_s_es = Helper_N_V_Add_S_ES(word);
			const word_ing = Helper_N_V_Add_ING(word);

			const ptrn = new RegExp(String.raw`[^\.\?!<>:"-]*\b(${word}|${word_s_es}|${word_ing})\b.*?[\?|\.|!"]+?`, 'gi');

			const shuffleStories = shuffle(StoriesData);

			for (let i = 0; i < shuffleStories.length; i++) {
				if (!shuffleStories[i].en) continue;
				const para = shuffleStories[i].en.replaceAll("<br>", '.');
				const results = para.match(ptrn); // array

				if (results) {
					const regex = new RegExp(`\\b(${word}|${word_s_es})`, 'gi')
					for (let j = 0; j < results.length; j++) {
						const nn = results[j];
						if (!nn.match(regex)) continue
						const match = nn.match(regex)[0];
						results[j] = nn.replaceAll(match, "<b>" + match + "</b>");
					}
					return (results);
				}
			}
			return 0;
		}

		// wordFull like:  Sea n /siː/ Biển
		$scope.fetchSentences = function (wordFull) {
			const word = Helper_GetVocaFromWordFull(wordFull);
			const local = doFetchSentences(word, kAllStories);
			if (local && local.length) return local;
			try {
				if (typeof Helper_GetBaseListenExample === 'function') {
					const baseEx = Helper_GetBaseListenExample(word);
					if (baseEx) return [baseEx];
				}
			} catch (e) { }
			return local;
		}

		$scope.fetchSentenceSearch = function () {
			$scope.sentenceSearches = $scope.fetchSentences($scope.search);
		}

		$scope.loadData = function () {
			if (HELPER_FOR_TEST) $scope.findSameWord();
		};



		$scope.$on('$viewContentLoaded', function () {
			$scope.loadData();

		}) // viewContentLoaded

		$scope.Export2Doc = function () {
			let html = '';
			let _DOM = document.getElementById('VocaOfEbook');
			let title = 'voca_of_ebook';
			// File export tu wordCollect/vocaNoted: ep style gon de giam line spacing.
			let headStyle = '';
			if (!$rootScope.bVocaOfEbook) {
				_DOM = document.getElementById('content-to-word');
				if (!_DOM) return;
				title = _DOM.getAttribute("title") || 'lesson';
				headStyle = "<style>body,div,p,span,b,strong,i,h1,h2,h3{font-family:'Times New Roman',serif;font-size:13pt;}p{margin:0 0 2pt 0;line-height:1.15;}h1,h2,h3{margin:4pt 0 2pt 0;line-height:1.15;}hr{margin:3pt 0;}</style>";
			}
			const preHtml = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Export HTML To Doc</title>" + headStyle + "</head><body>";
			const postHtml = "</body></html>";

			html = title + '<hr>' + _DOM.innerHTML.replaceAll('[X]', '').replaceAll('[Ex]', '');
			html = preHtml + html + postHtml;

			const blob = new Blob(['\ufeff', html], {
				type: 'application/msword'
			});
			let filename = String(title).replace(/[\\/:*?"<>|]+/g, '_').trim();
			if (!filename) filename = 'lesson';
			filename += '.doc';

			const downloadBlob = function () {
				if (navigator.msSaveOrOpenBlob) {
					navigator.msSaveOrOpenBlob(blob, filename);
					return;
				}
				const url = URL.createObjectURL(blob);
				const downloadLink = document.createElement("a");
				downloadLink.href = url;
				downloadLink.download = filename;
				downloadLink.style.display = 'none';
				document.body.appendChild(downloadLink);
				downloadLink.click();
				setTimeout(function () {
					if (downloadLink.parentNode) downloadLink.parentNode.removeChild(downloadLink);
					URL.revokeObjectURL(url);
				}, 10000);
			};

			const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
				(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
			if (isIOS && typeof File !== 'undefined' && navigator.share && navigator.canShare) {
				try {
					const file = new File([blob], filename, { type: 'application/msword' });
					if (navigator.canShare({ files: [file] })) {
						navigator.share({ files: [file], title: title }).catch(function (err) {
							if (err && err.name === 'AbortError') return;
							downloadBlob();
						});
						return;
					}
				} catch (e) { }
			}
			downloadBlob();
		}

	}
]); //end of ctrl

app.directive('compile', ['$compile', function ($compile) {
	return function (scope, element, attrs) {
		scope.$watch(
			function (scope) {
				return scope.$eval(attrs.compile);
			},
			function (value) {
				element.html(value);
				$compile(element.contents())(scope);
			}
		);
	};
}])


// ht tps://github.com/Foxandxss/angular-toastr
app.config(function (toastrConfig) {
	angular.extend(toastrConfig, {
		autoDismiss: true,
		containerId: 'toast-container',
		maxOpened: 0,
		newestOnTop: true,
		positionClass: 'toast-bottom-center',
		preventDuplicates: false,
		preventOpenDuplicates: false,
		target: 'body',
		timeOut: 5000,
		tapToDismiss: true,
	});
});