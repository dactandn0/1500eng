// Danh sach video Youtube + Facebook, nhom theo category:
// { category: 'Shape', data: [ { title, url }, ... ] }
// Ho tro link watch?v=, youtu.be, shorts, embed + facebook reel/watch/video.
const YTB_DATA = [
	{
		category: 'Acrylic 31 DEC 2026',
		data: [
			{ title: '1', url: 'https://www.youtube.com/watch?v=WghAfM3wrLo' },
			{ title: '2', url: 'https://www.youtube.com/watch?v=0HKi62TfAMg' },
			{ title: '3', url: 'https://www.youtube.com/watch?v=gylGMRYy9J4' },
			{ title: '4', url: 'https://www.youtube.com/watch?v=gIFJPHMtWyQ' },
		]
	},
	{
		category: 'Shape',
		data: [
			{ title: 'Shape', url: 'https://www.youtube.com/watch?v=d1VBbJPZ9ww' },
			{ title: 'SquareShape', url: 'https://www.facebook.com/reel/1509325754525698' },
		]
	},
	{
		category: 'Drill',
		data: [
			{ title: 'Drill_1', url: 'https://www.facebook.com/reel/4452084235117857' },
			{ title: 'Drill_2', url: 'https://www.facebook.com/reel/2532057850650597' },
			{ title: 'Drill_3 (bit)', url: 'https://www.facebook.com/reel/2909600949416264' },
			{ title: 'Drill_4 (bit)', url: 'https://www.facebook.com/reel/3011237155913718' },
			{ title: 'Nipper', url: 'https://www.facebook.com/reel/2323648461813683' },
		]
	},
	{
		category: 'Son Gel',
		data: [
			{ title: 'SonGel', url: 'https://www.facebook.com/reel/306863618476107' },
			{ title: 'SonGel2', url: 'https://www.facebook.com/reel/1867283677641527' },
		]
	},
	{
		category: 'Đá',
		data: [
			{ title: 'NhặtDa', url: 'https://www.facebook.com/reel/987666564006459' },
		]
	},
	{
		category: 'English',
		data: [
			{ title: 'SmallTalk', url: 'https://www.facebook.com/reel/1383894739973300' },
			{ title: 'DailyActivies', url: 'https://www.facebook.com/reel/1926605448052379' },
		]
	},
	{
		category: 'Acrylic',
		data: [
			{ title: '', url: 'https://www.facebook.com/reel/1737974144362732' }
		]
	}
];

// Danh sach anh, nhom theo category:
// { category: 'Shape', data: [ { title, src }, ... ] }
// - src chi ten file (png/jpeg...): tu hieu media/images/, vd 'pic1.png'
// - Hoac duong dan day du / link http(s).
const IMG_DATA = [
	{
		category: 'Shape',
		data: [
			{ title: 'shape', src: 'shape.jpg' },
			{ title: 'BaseTop', src: 'BaseTop.jpg' },
			{ title: 'shape oval almond', src: 'shape_oval_almond.jpg' },
		]
	},
	{
		category: 'Son Gel',
		data: [
			{ title: 'SonGel HL 0', src: 'SonGel_HL_0.jpg' },
			{ title: 'SonGel HL 1', src: 'SonGel_HL_1.jpg' },
			{ title: 'SonGel tip', src: 'SonGel_tip.jpg' },
		]
	},
	{
		category: 'TG',
		data: [
			{ title: 'TG Full Color', src: 'TG_Full_Color.jpg' },
			{ title: 'TG Full NgocTrai', src: 'TG_Full_NgocTrai.jpg' },
			{ title: 'TG Sample', src: 'TG_Sample.jpg' },
			{ title: 'TG Sampler 2', src: 'TG_Sampler_2.jpg' },
			{ title: 'TG GS Raised', src: 'TG_GS_Raised.jpg' },
			{ title: 'TG GS Sink', src: 'TG_GS_Sink.jpg' },
		]
	},
	{
		category: 'Ombre',
		data: [
			{ title: 'ombre Sponge theory', src: 'ombre_Sponge_theory.jpg' },
			{ title: 'ombre Sponge practice', src: 'ombre_Sponge_practice.jpg' },
			{ title: 'ombre Brush', src: 'ombre_Brush.jpg' },
		]
	},
	{
		category: 'Cat Eye',
		data: [
			{ title: 'MM Design 9D', src: 'MM_Design_9D.jpg' },
			{ title: 'MM Design KimTUyen', src: 'MM_Design_KimTUyen.jpg' },
			{ title: 'MM design circle', src: 'MM_design_circle.jpg' },
			{ title: 'MM design Star', src: 'MM_design_Star.jpg' },
			{ title: 'MM theory', src: 'MM_theory.png' },
		]
	},
	{
		category: 'Đá',
		data: [
			{ title: 'CatDa TayThat (1)', src: 'CatDa_TayThat (1).jpg' },
			{ title: 'CatDa TayThat (2)', src: 'CatDa_TayThat (2).jpg' },
			{ title: 'CatDa TayThat (3)', src: 'CatDa_TayThat (3).jpg' },
		]
	},
	{
		category: 'Hóa đơn',
		data: [
			{ title: 'hoadon2', src: 'hoadon2.jpg' },
			{ title: 'hoadon3', src: 'hoadon3.jpg' },
		]
	},
	{
		category: 'Drill',
		data: [
			{ title: 'drill destroy', src: 'drill_destroy.png' },
		]
	},
	{
		category: 'French',
		data: [
			{ title: 'french', src: 'french.jpg' },
		]
	},
	{
		category: 'Hoa cúc',
		data: [
			{ title: 'HoaCuc Supply', src: 'HoaCuc_Supply.jpg' },
		]
	},
	{
		category: 'Khác',
		data: [
			{ title: 'shape HL', src: 'shape_HL.png' },
			{ title: 'Shapes', src: 'Shapes.jpg' },
		]
	},
];
