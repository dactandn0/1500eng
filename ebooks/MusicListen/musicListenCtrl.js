var app = angular.module("musicListenApp", ['toastr', 'baseListenApp']);
app.controller("musicListenCtrl", function($scope, $rootScope, baseListenSubtitle) {
	baseListenSubtitle.create($scope, $rootScope, {
		data: (typeof LISTEN_DATA_MUSIC !== 'undefined') ? LISTEN_DATA_MUSIC : [],
		posKey: 'lstMusicLesson',
		starKey: 'lstMusicStar',
		groupLabel: 'Music',
		dbgName: '__musicListenDbg',
		header: {
			eyebrow: 'LISTENING LAB',
			title: 'Music',
			desc: 'Music - listen with subtitles.',
			status: 'Music'
		}
	});
});
