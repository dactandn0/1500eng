// include data
document.write('<script src="./media/media_data.js?v=20261219-2" type="text/javascript"></script>');

var app = angular.module("mediaApp", ['ngSanitize']);
app.controller("mediaCtrl", function($scope, $rootScope, $sce) {

$scope.tab = 'video'; // 'video' | 'image'
$scope.category = 'all';
$scope.categories = [];

function ytbId(url) {
	var m = String(url || '').match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{6,})/);
	return m ? m[1] : '';
}

function fbEmbed(url) {
	// Facebook reel/watch/video -> dung plugin player chinh chu
	// VD: https://www.facebook.com/reel/1383894739973300
	try {
		const u = String(url || '');
		if (/facebook\.com\/(reel|watch|.*\/videos?)/i.test(u)) {
			return 'https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent(u);
		}
	} catch (e) {}
	return '';
}

// Ho tro ca 2 dang: nhom { category, data: [...] } hoac phan tu phang { title, url/src, category }
function eachItem(groups, visit) {
	(groups || []).forEach(function (g) {
		if (g && typeof g.category === 'string' && Array.isArray(g.data)) {
			g.data.forEach(function (v) { visit(v, g.category); });
		} else if (g) {
			visit(g, g.category || 'Khác');
		}
	});
}

var videos = [];
eachItem(typeof YTB_DATA !== 'undefined' ? YTB_DATA : [], function (v, category) {
	var id = ytbId(v.url);
	videos.push({
		title: v.title || id || v.url,
		embed: id ? 'https://www.youtube.com/embed/' + id : fbEmbed(v.url),
		category: category || 'Khác'
	});
});
$scope.videos = videos;

var images = [];
eachItem(typeof IMG_DATA !== 'undefined' ? IMG_DATA : [], function (v, category) {
	var src = v.src || '';
	// ten file tran (pic1.png, photo.jpeg) -> tu hieu media/images/
	if (src && src.indexOf('/') < 0 && src.indexOf('http') !== 0 && src.indexOf('data:') !== 0) {
		src = 'media/images/' + src;
	}
	images.push({
		title: v.title || '',
		src: src,
		category: category || 'Khác'
	});
});
$scope.images = images;

function currentList() {
	return $scope.tab === 'video' ? $scope.videos : $scope.images;
}

function refreshCategories() {
	var seen = {};
	$scope.categories = currentList().reduce(function (out, v) {
		if (v.category && !seen[v.category]) {
			seen[v.category] = true;
			out.push(v.category);
		}
		return out;
	}, []);
}

$scope.setTab = function (t) {
	$scope.tab = t;
	$scope.category = 'all';
	refreshCategories();
};

$scope.setCategory = function (c) {
	$scope.category = c;
};

// filter predicate cho ng-repeat: 'all' = hien tat ca
$scope.categoryFilter = function (v) {
	return $scope.category === 'all' || v.category === $scope.category;
};

$scope.countCategory = function (c) {
	return currentList().filter(function (v) { return v.category === c; }).length;
};

$scope.trust = function (url) {
	try { return $sce.trustAsResourceUrl(url); } catch (e) { return url; }
};

refreshCategories();

});
