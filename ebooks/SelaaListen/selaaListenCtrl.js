var app = angular.module("selaaListenApp", ['toastr', 'baseListenApp']);
app.controller("selaaListenCtrl", function($scope, $rootScope, baseListenSubtitle) {
	baseListenSubtitle.create($scope, $rootScope, {
		data: (typeof LISTEN_DATA_SELAA !== 'undefined') ? LISTEN_DATA_SELAA : [],
		posKey: 'lstSelaaLesson',
		starKey: 'lstSelaaStar',
		groupLabel: 'SELAA',
		dbgName: '__selaaListenDbg',
		header: {
			eyebrow: '300+ idioms & expressions',
			title: 'Speak English Like An American',
			desc: '',
			status: 'Finished'
		}
	});
});
