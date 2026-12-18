var app = angular.module("aefListenApp", ['toastr', 'baseListenApp']);
app.controller("aefListenCtrl", function($scope, $rootScope, baseListenSubtitle) {
	baseListenSubtitle.create($scope, $rootScope, {
		data: (typeof LISTEN_DATA_AEF_5_SB !== 'undefined') ? LISTEN_DATA_AEF_5_SB : [],
		posKey: 'lstAefLesson',
		starKey: 'lstAefStar',
		groupLabel: 'AEF 5 SB',
		dbgName: '__aefDbg',
		header: {
			eyebrow: 'Student Book 5',
			title: 'American English File v3',
			desc: '',
			status: '10 Units Done'
		}
	});
});
