var app = angular.module("voaListenApp", ['toastr', 'baseListenApp']);
app.controller("voaListenCtrl", function($scope, $rootScope, baseListenSubtitle) {
	baseListenSubtitle.create($scope, $rootScope, {
		data: (typeof LISTEN_DATA_VOA !== 'undefined') ? LISTEN_DATA_VOA : [],
		posKey: 'lstVoaLesson',
		starKey: 'lstVoaStar',
		groupLabel: 'VOA',
		dbgName: '__voaListenDbg',
		header: {
			eyebrow: '80 Bilingual EN-VI Lessons',
			title: 'VOA',
			desc: '',
			status: 'Not finished'
		}
	});
});
