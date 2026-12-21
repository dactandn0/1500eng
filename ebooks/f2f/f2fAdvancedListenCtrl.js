var app = angular.module("f2fAdvancedListenApp", ['toastr', 'baseListenApp']);
app.controller("f2fAdvancedListenCtrl", function($scope, $rootScope, baseListenSubtitle) {
	baseListenSubtitle.create($scope, $rootScope, {
		data: (typeof LISTEN_DATA_F2F_ADVANCED !== 'undefined') ? LISTEN_DATA_F2F_ADVANCED : [],
		posKey: 'lstF2fAdvancedLesson',
		starKey: 'lstF2fAdvancedStar',
		groupLabel: 'F2F Advanced',
		dbgName: '__f2fAdvancedListenDbg',
		header: {
			eyebrow: 'LISTENING LAB',
			title: 'Face 2 Face Advanced',
			desc: 'Nghe + phụ đề chạy theo, chạm từ để nhảy tới.',
			status: 'F2F Advanced • CD1'
		}
	});
});
