var app = angular.module("ssv5ListenApp", ['toastr', 'baseListenApp']);
app.controller("ssv5ListenCtrl", function($scope, $rootScope, baseListenSubtitle) {
	baseListenSubtitle.create($scope, $rootScope, {
		data: (typeof LISTEN_DATA_SSV5 !== 'undefined') ? LISTEN_DATA_SSV5 : [],
		posKey: 'lstSsv5Lesson',
		starKey: 'lstSsv5Star',
		groupLabel: 'SSV5',
		dbgName: '__ssv5ListenDbg',
		header: {
			eyebrow: 'IELTS Speaking Review – Vol 5',
			title: 'Speaking Sample Vol5',
			desc: 'Speaking Sample Vol5 - listen with subtitles.',
			status: 'SSV5'
		}
	});
});
