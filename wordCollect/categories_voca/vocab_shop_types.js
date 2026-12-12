// (Các loại cửa hàng & địa điểm)

const VOCAB_SHOP_TYPES = {
  title: "Shop Types",
  color: "#8400ff",
  words: [
    {"word": "bakery", "type": "n", "examples": [], "pron": "/ˈbeɪ.kər.i/", "meaning": "tiệm bánh"},
    {"word": "barbershop", "type": "n", "examples": [], "pron": "/ˈbɑː.bə.ʃɒp/", "meaning": "tiệm cắt tóc nam"},
    {"word": "bookshop", "type": "n", "examples": [], "pron": "/ˈbʊk.ʃɒp/", "meaning": "tiệm sách"},
    {"word": "bookstall", "type": "n", "examples": [], "pron": "/ˈbʊk.stɔːl/", "meaning": "quầy bán sách"},
    {"word": "butcher's / butcher shop", "type": "n", "examples": [], "pron": "/ˈbʊtʃ.əz/", "meaning": "cửa hàng thịt"},
    {"word": "candy store", "type": "n", "examples": [], "pron": "/ˈkæn.di stɔːr/", "meaning": "cửa hàng kẹo"},
    {"word": "convenience store", "type": "n", "examples": [], "pron": "/kənˈviː.ni.əns stɔːr/", "meaning": "cửa hàng tiện lợi"},
    {"word": "drugstore", "type": "n", "examples": [], "pron": "/ˈdrʌɡ.stɔːr/", "meaning": "tiệm thuốc"},
    {"word": "dry cleaner's", "type": "n", "examples": [], "pron": "/ˌdraɪˈkliː.nəz/", "meaning": "tiệm giặt ủi"},
    {"word": "flower shop", "type": "n", "examples": [], "pron": "/ˈflaʊər ʃɒp/", "meaning": "cửa hàng hoa"},
    {"word": "food stall", "type": "n", "examples": [], "pron": "/fuːd stɔːl/", "meaning": "quầy bán đồ ăn"},
    {"word": "gift shop", "type": "n", "examples": [], "pron": "/ˈɡɪft ʃɒp/", "meaning": "cửa hàng đồ lưu niệm"},
    {"word": "greengrocer's", "type": "n", "examples": [], "pron": "/ˈɡriːŋ.ɡrəʊ.səz/", "meaning": "cửa hàng bán rau quả"},
    {"word": "grocery store", "type": "n", "examples": [], "pron": "/ˈɡrəʊ.sər.i stɔːr/", "meaning": "cửa hàng tạp hóa"},
    {"word": "liquor store", "type": "n", "examples": [], "pron": "/ˈlɪk.ə stɔːr/", "meaning": "cửa hàng rượu"},
    {"word": "newspaper kiosk", "type": "n", "examples": [], "pron": "/ˈnjuːzpeɪ.pər ˈkiː.ɒsk/", "meaning": "sạp báo"},
    {"word": "pet shop", "type": "n", "examples": [], "pron": "/pet ʃɒp/", "meaning": "tiệm thú cưng"},
    {"word": "shoe store / shoe shop", "type": "n", "examples": [], "pron": "/ʃuː stɔːr/", "meaning": "tiệm giày"},
    {"word": "shop / store", "type": "n", "examples": [], "pron": "/ʃɒp/ - /stɔːr/", "meaning": "cửa hàng"},
    {"word": "shopping mall", "type": "n", "examples": [], "pron": "/ˈʃɒp.ɪŋ ˌmɔːl/", "meaning": "trung tâm mua sắm"},
    {"word": "sports center", "type": "n", "examples": [], "pron": "/ˈspɔːrts sentər/", "meaning": "trung tâm thể thao"},
    {"word": "toy store", "type": "n", "examples": [], "pron": "/tɔɪ stɔːr/", "meaning": "cửa hàng đồ chơi"}
  ]
};