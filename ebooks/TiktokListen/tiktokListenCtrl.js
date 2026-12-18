var app = angular.module("tiktokListenApp", ['toastr', 'baseListenApp']);
app.controller("tiktokListenCtrl", function($scope, $rootScope, baseListenSubtitle) {
	baseListenSubtitle.create($scope, $rootScope, {
		data: (typeof LISTEN_DATA_TIKTOK !== 'undefined') ? LISTEN_DATA_TIKTOK : [],
		posKey: 'lstTiktokLesson',
		starKey: 'lstTiktokStar',
		groupLabel: 'TikTok',
		dbgName: '__tiktokListenDbg',
		header: {
			eyebrow: 'TikTok',
			title: 'TikTok',
			desc: '',
			status: 'TikTok'
		}
	});
});
