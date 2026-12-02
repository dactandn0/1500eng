var app = angular.module("nail1ListenApp", ['toastr', 'baseListenApp']);
app.controller("nail1ListenCtrl", function($scope, $rootScope, baseListenSubtitle) {
	baseListenSubtitle.create($scope, $rootScope, {
		data: (typeof LISTEN_DATA_NAIL1 !== 'undefined') ? LISTEN_DATA_NAIL1 : [],
		posKey: 'lstNail1Lesson',
		starKey: 'lstNail1Star',
		groupLabel: 'Nail 1',
		dbgName: '__nail1ListenDbg',
		header: {
			eyebrow: 'LISTENING LAB',
			title: 'Nail 1',
			desc: 'Nail salon lessons - listen with subtitles.',
			status: 'Nail 1'
		}
	});
});
