var app = angular.module("eslfastIntermediateListenApp", ['toastr', 'baseListenApp']);
app.controller("eslfastIntermediateListenCtrl", function($scope, $rootScope, baseListenSubtitle) {
	baseListenSubtitle.create($scope, $rootScope, {
		data: (typeof LISTEN_DATA_ESLFAST_INTERMEDIATE !== 'undefined') ? LISTEN_DATA_ESLFAST_INTERMEDIATE : [],
		posKey: 'lstEslfastIntermediateLesson',
		starKey: 'lstEslfastIntermediateStar',
		groupLabel: 'ESL Fast Intermediate',
		dbgName: '__eslfastIntermediateListenDbg',
		header: {
			eyebrow: 'ESL Fast',
			title: 'Intermediate Listening',
			desc: 'Nghe + phụ đề chạy theo, chọn category theo thư mục.',
			status: 'ESL Fast Intermediate'
		}
	});
});
