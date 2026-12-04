const kHousing = [
    // Danh sách gốc (đã chỉnh lại chú thích chuẩn Mỹ)
    'Apartment',        // căn hộ (thường là đi thuê)
    'Dormitory',        // ký túc xá (thường gọi tắt là Dorm)
    'Villa',            // biệt thự nghỉ dưỡng
    'Mansion',          // dinh thự / biệt thự lớn
    'Low-rise',         // toà nhà thấp tầng (thay cho Low block)
    'Cottage',          // nhà nhỏ ở vùng quê / nhà tranh
    'Hut',              // lều / chòi
    'Basement',         // tầng hầm
    'Castle',           // lâu đài
    'Temple',           // đền
    'Pagoda',           // chùa
    'Cabin',            // nhà gỗ (thường ở trong rừng/núi)
    'Skyscraper',       // nhà chọc trời
    'Palace',           // cung điện    
    'Townhouse',        // nhà phố

    // Bổ sung từ thông dụng ở Mỹ
    'Condo',            // căn hộ chung cư (sở hữu riêng)
    'Studio',           // căn hộ studio (1 phòng thông suốt)
    'Duplex',           // nhà song lập (2 hộ chung 1 khối nhà)
    'Penthouse',        // căn hộ áp mái
    'Single-family home', // nhà riêng độc lập
    'Mobile home',      // nhà di động
    'Bungalow',         // nhà gỗ 1 tầng có hiên
    'Loft',             // căn hộ gác xép / trần cao
    'Row house',        // nhà ống liền kề
    'Ranch house',      // nhà trệt trải dài kiểu Mỹ
    'High-rise',        // tòa nhà cao tầng
    'Nursing home',     // viện dưỡng lão
    'Shelter'           // nhà tạm trú
].map(name => {
    return {
        word: name,
        type: 'n',
        examples: [],
        category_name: 'Housing',
        color: '#f7aa47',
        noun: true
    };
});


// 2. Các phòng & bộ phận của ngôi nhà (House Part)
const kHousePart = [
    'Living room',        // phòng khách
    'Bedroom',            // phòng ngủ
    'Kitchen',            // nhà bếp
    'Bathroom',           // phòng tắm / nhà vệ sinh
    'Dining room',        // phòng ăn
    'Laundry room',       // phòng giặt ủi
    'Guest room',         // phòng cho khách
    'Home office',        // phòng làm việc tại nhà
    'Nursery',            // phòng em bé
    'Basement',           // tầng hầm
    'Attic',              // gác mái
    'Garage',             // nhà để xe
    'Hallway',            // hành lang
    'Closet',             // tủ âm tường / phòng chứa quần áo
    'Pantry',             // kho chứa thực phẩm khô
    'Porch',              // hiên trước nhà
    'Patio',              // sân hiên lát gạch sau nhà
    'Deck',               // sàn gỗ ngoài trời sau nhà
    'Balcony',            // ban công
    'Stairs',             // cầu thang
    'Entryway',           // lối vào / tiền sảnh
    'Mudroom',            // phòng đệm để giày dép, áo khoác
    'Fireplace',          // lò sưởi
    'Driveway',           // đường lái xe vào gara
    'Backyard',           // sân sau
    'Front yard'          // sân trước
].map(name => ({
    word: name,
    type: 'noun',
    examples: [],
    category_name: 'House Part',
    color: '#a5391b', // Đổi sang màu cam san hô để phân biệt với Housing
    noun: true
}));