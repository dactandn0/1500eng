var app = angular.module("encListenApp", ['toastr', 'baseListenApp']);
app.controller("encListenCtrl", function($scope, $rootScope, baseListenSubtitle) {
	baseListenSubtitle.create($scope, $rootScope, {
		data: (typeof LISTEN_DATA_ENC !== 'undefined') ? LISTEN_DATA_ENC : [],
		posKey: 'lstEncLesson',
		starKey: 'lstEncStar',
		groupLabel: 'ENC',
		dbgName: '__encListenDbg',
		header: {
			eyebrow: 'Jean Yates, PhD',
			title: 'English Conversation Premium 2nd',
			desc: '',
			status: 'Finished'
		}
	});
});
