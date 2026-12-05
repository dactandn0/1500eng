

const kCollocation = [
    'make progress',                // tiến bộ
    'later on',                     // sau này, lát nữa
    'get enough sleep',             // ngủ đủ giấc
    'follow a daily routine',       // tuân theo thói quen hằng ngày
    'make the bed',                 // dọn giường
    'grab a quick breakfast',       // ăn sáng vội
    'skip breakfast',               // bỏ bữa sáng
    'take a quick break',           // nghỉ giải lao nhanh
    'grab some coffee',             // làm một ly cà phê
    'get some fresh air',           // hít thở không khí trong lành
    'run errands',                  // chạy việc vặt
    'do chores',                    // làm việc nhà
    'keep things tidy',             // giữ mọi thứ gọn gàng
    'make time',                    // thu xếp thời gian
    'develop a habit',              // hình thành thói quen
    'break a bad habit',            // bỏ thói quen xấu
    'lead a busy life',             // sống cuộc sống bận rộn
    'hectic schedule',              // lịch trình bận rộn
    'spend time outdoors',          // dành thời gian ngoài trời
    'maintain a healthy routine',   // duy trì thói quen lành mạnh
    'strike a balance',             // đạt được sự cân bằng
    'mixed emotions',               // cảm xúc lẫn lộn
    'feel deeply grateful',         // cảm thấy vô cùng biết ơn
    'feel proud',                   // cảm thấy tự hào
    'be pleasantly surprised',      // ngạc nhiên một cách thú vị
    'emotionally drained',          // kiệt quệ tinh thần
    'stressed out',                 // căng thẳng tột độ
    'positive outlook',             // cái nhìn tích cực
    'brighten someone\'s day',      // làm ngày của ai đó tươi sáng hơn
    'lose one\'s temper',           // mất bình tĩnh, nổi nóng
    'keep one\'s cool',             // giữ bình tĩnh
    'bitterly disappointed',        // thất vọng tràn trề
    'fear of failure',              // nỗi sợ thất bại
    'strong connection',            // sự gắn kết mạnh mẽ
    'build self-confidence',        // xây dựng sự tự tin
    'boost one\'s mood',            // cải thiện tâm trạng
    'sense of belonging',           // cảm giác thuộc về
    'outgoing personality',         // tính cách hướng ngoại
    'sense of humor',               // khiếu hài hước
    'positive attitude',            // thái độ tích cực
    'strong work ethic',            // đạo đức nghề nghiệp tốt
    'short temper',                 // tính nóng nảy
    'genuine kindness',             // lòng tốt chân thành
    'caring nature',                // bản tính chu đáo
    'competitive streak',           // máu hơn thua
    'sense of responsibility',      // tinh thần trách nhiệm
    'pay close attention to detail',// chú ý kỹ đến từng chi tiết
    'creative mindset',             // tư duy sáng tạo
    'quick learner',                // người học nhanh
    'down to earth',                // thực tế, gần gũi
    'stubborn streak',              // tính bướng bỉnh
    'make a good impression',       // tạo ấn tượng tốt
    'gain practical knowledge',     // tích lũy kiến thức thực tế
    'critical thinking',            // tư duy phản biện
    'broaden my knowledge',         // mở rộng kiến thức
    'improve grades',               // cải thiện điểm số
    'solid foundation',             // nền tảng vững chắc
    'steady progress',              // tiến bộ đều đặn
    'overcome difficulties',        // vượt qua khó khăn
    'take detailed notes',          // ghi chép chi tiết
    'take a test',                  // làm bài kiểm tra
    'pass an exam',                 // vượt qua kỳ thi
    'meet the deadline',            // kịp hạn chót
    'lasting memories',             // kỷ niệm khó phai
    'build a career',               // xây dựng sự nghiệp
    'land a job',                   // kiếm được việc làm
    'gain work experience',         // tích lũy kinh nghiệm làm việc
    'work long hours',              // làm việc nhiều giờ
    'heavy workload',               // khối lượng công việc lớn
    'work well under pressure',     // làm việc tốt dưới áp lực
    'hit tight deadlines',          // hoàn thành đúng hạn gấp
    'work closely',                 // làm việc chặt chẽ
    'build professional relationships', // xây dựng quan hệ công việc
    'develop leadership skills',    // phát triển kỹ năng lãnh đạo
    'get a promotion',              // được thăng chức
    'earn a decent salary',         // kiếm mức lương khá
    'job satisfaction',             // sự hài lòng trong công việc
    'work life balance',            // cân bằng công việc - cuộc sống
    'career opportunities',         // cơ hội nghề nghiệp
    'switch careers',               // chuyển nghề
    'gain valuable experience',     // có được kinh nghiệm quý báu
    'make a living',                // kiếm sống
    'run a small business',         // điều hành doanh nghiệp nhỏ
    'take initiative',              // chủ động
    'strong leadership',            // khả năng lãnh đạo vững vàng
    'career challenges',            // thử thách nghề nghiệp
    'professional growth',          // phát triển chuyên môn
    'close-knit family',            // gia đình gắn bó khăng khít
    'spend quality time',           // dành thời gian chất lượng
    'strong family bonds',          // tình cảm gia đình bền chặt
    'close relationship',           // mối quan hệ thân thiết
    'share family responsibilities',// chia sẻ trách nhiệm gia đình
    'tight budget',                 // ngân sách eo hẹp
    'set a good example',           // làm gương tốt
    'emotional support',            // chỗ dựa tinh thần
    'unconditional love',           // tình yêu vô điều kiện
    'special occasions',            // những dịp đặc biệt
    'family get-together',          // buổi họp mặt gia đình
    'household chores',             // việc vặt trong nhà
    'resolve conflicts',            // giải quyết mâu thuẫn
    'generation gap',               // khoảng cách thế hệ
    'strengthen family ties',       // thắt chặt tình cảm gia đình
    'make new friends',             // kết bạn mới
    'make friends',                 // kết bạn
    'close friends',                // bạn thân
    'friends in common',            // bạn chung
    'stay in touch',                // giữ liên lạc
    'have a lot in common',         // có nhiều điểm chung
    'common interests',             // sở thích chung
    'build mutual trust',           // xây dựng lòng tin lẫn nhau
    'lend a hand',                  // giúp một tay
    'social circle',                // vòng tròn quan hệ xã hội
    'like minded people',           // những người cùng chí hướng
    'lasting impression',           // ấn tượng sâu sắc
    'get the conversation going',   // khơi mào cuộc trò chuyện
    'meaningful connections',       // những kết nối ý nghĩa
    'true friendships',             // tình bạn chân thành
    'develop a passion',            // nuôi dưỡng niềm đam mê
    'pursue interests',             // theo đuổi sở thích
    'spend free time',              // dành thời gian rảnh
    'make the most of',             // tận dụng tối đa
    'comfort zone',                 // vùng an toàn
    'daily practice',               // luyện tập hằng ngày
    'take a walk',                  // đi dạo
    'go for a stroll',              // đi dạo thong thả
    'read for pleasure',            // đọc sách giải trí
    'creative outlet',              // cách giải tỏa sáng tạo
    'relieve stress',               // giải tỏa căng thẳng
    'recharge my batteries',        // nạp lại năng lượng
    'explore new interests',        // khám phá sở thích mới
    'full-time career',             // sự nghiệp toàn thời gian

    // Bổ sung từ EnglishClub (collocations-common.php)
    'have a bath',                  // đi tắm bồn
    'have a drink',                 // uống một ly / đồ uống
    'have a good time',             // vui vẻ, có khoảng thời gian vui
    'have a haircut',               // cắt tóc
    'have a holiday',               // đi nghỉ lễ / kỳ nghỉ
    'have a problem',               // gặp vấn đề
    'have a relationship',          // có mối quan hệ
    'have a rest',                  // nghỉ ngơi
    'have lunch',                   // ăn trưa
    'have sympathy',                // thông cảm, đồng cảm
    'do business',                  // làm ăn, kinh doanh
    'do nothing',                   // không làm gì cả
    'do someone a favour',          // giúp ai đó một việc
    'do the cooking',               // nấu ăn
    'do the housework',             // làm việc nhà
    'do the shopping',              // đi mua sắm
    'do the washing up',            // rửa chén bát
    'do your best',                 // cố gắng hết sức
    'do your hair',                 // làm tóc / chải tóc
    'do your homework',             // làm bài tập về nhà
    'make a difference',            // tạo ra sự khác biệt
    'make a mess',                  // làm bừa bộn, gây rối tung
    'make a mistake',               // mắc lỗi
    'make a noise',                 // gây tiếng ồn
    'make an effort',               // nỗ lực, cố gắng
    'make furniture',               // làm đồ nội thất
    'make money',                   // kiếm tiền
    'make room',                    // nhường chỗ, dành chỗ
    'make trouble',                 // gây rắc rối
    'take a chance',                // nắm lấy cơ hội, đánh liều
    'take a look',                  // nhìn qua, xem qua
    'take a seat',                  // ngồi xuống
    'take a taxi',                  // bắt taxi
    'take an exam',                 // dự thi, làm bài thi
    'take notes',                   // ghi chú
    'take someone\'s place',        // thay thế chỗ của ai
    'take someone\'s temperature',  // đo nhiệt độ cho ai
    'break a habit',                // từ bỏ thói quen
    'break a leg',                  // chúc may mắn (thành ngữ)
    'break a promise',              // thất hứa
    'break a record',               // phá kỷ lục
    'break a window',               // làm vỡ cửa sổ
    'break someone\'s heart',       // làm ai đó đau lòng
    'break the ice',                // phá vỡ sự ngại ngùng ban đầu
    'break the law',                // phạm luật
    'break the news to someone',    // báo tin cho ai đó
    'break the rules',              // phá luật, vi phạm quy tắc
    'catch a ball',                 // bắt bóng
    'catch a bus',                  // bắt xe buýt
    'catch a chill',                // bị cảm lạnh / nhiễm lạnh
    'catch a cold',                 // bị cảm lạnh
    'catch a thief',                // bắt trộm
    'catch fire',                   // bốc cháy
    'catch sight of',               // thoáng thấy, bắt gặp
    'catch someone\'s attention',   // thu hút sự chú ý của ai
    'catch someone\'s eye',         // lọt vào mắt xanh / thu hút ánh nhìn của ai
    'catch the flu',                // bị cúm
    'pay a fine',                   // nộp phạt
    'pay attention',                // chú ý
    'pay by credit card',           // thanh toán bằng thẻ tín dụng
    'pay cash',                     // trả tiền mặt
    'pay interest',                 // trả lãi
    'pay someone a compliment',     // khen ngợi ai đó
    'pay someone a visit',          // đến thăm ai đó
    'pay the bill',                 // thanh toán hóa đơn
    'pay the price',                // trả giá
    'pay your respects',            // bày tỏ lòng kính trọng / chia buồn
    'save electricity',             // tiết kiệm điện
    'save energy',                  // tiết kiệm năng lượng
    'save money',                   // tiết kiệm tiền
    'save one\'s strength',         // giữ sức
    'save someone a seat',          // giữ chỗ cho ai
    'save someone\'s life',         // cứu mạng ai đó
    'save something to a disk',     // lưu tệp vào đĩa
    'save space',                   // tiết kiệm không gian / dung lượng
    'save time',                    // tiết kiệm thời gian
    'save yourself the trouble',    // đỡ phải mất công
    'keep a diary',                 // viết nhật ký
    'keep a promise',               // giữ lời hứa
    'keep a secret',                // giữ bí mật
    'keep an appointment',          // giữ đúng cuộc hẹn
    'keep calm',                    // giữ bình tĩnh
    'keep control',                 // giữ quyền kiểm soát
    'keep quiet',                   // giữ im lặng
    'keep someone\'s place',        // giữ chỗ cho ai
    'keep the change',              // giữ tiền thừa
    'come close',                   // đến gần, suýt nữa
    'come complete with',           // đi kèm đầy đủ với
    'come direct',                  // đi thẳng / liên hệ trực tiếp
    'come early',                   // đến sớm
    'come first',                   // đứng đầu, xếp thứ nhất
    'come into view',               // hiện ra trong tầm mắt
    'come last',                    // đứng cuối, về chót
    'come late',                    // đến muộn
    'come on time',                 // đến đúng giờ
    'come prepared',                // đến với sự chuẩn bị
    'come second',                  // về nhì, đứng thứ hai
    'come to a compromise',         // đi đến thỏa hiệp
    'come to a decision',           // đi đến quyết định
    'come to an agreement',         // đi đến thống nhất
    'come to an end',               // đi đến hồi kết
    'come to a standstill',         // rơi vào bế tắc / ngừng hẳn
    'come to a total of',           // tổng cộng lên tới
    'come under attack',            // bị tấn công
    'go abroad',                    // đi nước ngoài
    'go astray',                    // đi lạc, đi chệch hướng
    'go bad',                       // ôi thiu, hỏng (thức ăn)
    'go bald',                      // bị hói
    'go bankrupt',                  // bị phá sản
    'go blind',                     // bị mù
    'go crazy',                     // phát điên, trở nên cuồng nhiệt
    'go dark',                      // tắt đèn, tối sầm lại
    'go deaf',                      // bị điếc
    'go fishing',                   // đi câu cá
    'go mad',                       // phát điên, nổi giận
    'go missing',                   // mất tích
    'go on foot',                   // đi bộ
    'go online',                    // lên mạng, trực tuyến
    'go overseas',                  // đi ra nước ngoài
    'go quiet',                     // im ắng hẳn, trở nên yên tĩnh
    'go sailing',                   // đi thuyền buồm
    'go to war',                    // bước vào chiến tranh
    'go yellow',                    // ngả sang màu vàng
    'get a job',                    // kiếm được việc làm
    'get a shock',                  // bị sốc
    'get angry',                    // nổi giận
    'get divorced',                 // ly hôn
    'get drunk',                    // say xỉn
    'get frightened',               // bị hoảng sợ
    'get home',                     // về nhà
    'get married',                  // kết hôn
    'get nowhere',                  // chẳng đi đến đâu, dậm chân tại chỗ
    'get permission',               // xin phép, được phép
    'get pregnant',                 // có thai
    'get ready',                    // chuẩn bị sẵn sàng
    'get the impression',           // có ấn tượng rằng
    'get the message',              // hiểu ý, nắm được thông điệp
    'get the sack',                 // bị sa thải
    'get upset',                    // buồn bã, bực bội
    'get wet',                      // bị ướt
    'get worried',                  // trở nên lo lắng
    'bang on time',                 // cực kỳ đúng giờ
    'dead on time',                 // chuẩn xác từng phút
    'early 12th century',           // đầu thế kỷ 12
    'free time',                    // thời gian rảnh
    'from dawn till dusk',          // từ bình minh đến hoàng hôn
    'great deal of time',           // rất nhiều thời gian
    'late 20th century',            // cuối thế kỷ 20
    'make time for',                // dành thời gian cho
    'next few days',                // vài ngày tới
    'past few weeks',               // vài tuần qua
    'right on time',                // vừa vặn đúng giờ
    'spare time',                   // thời gian rảnh rỗi
    'spend some time',              // dành chút thời gian
    'take your time',               // cứ từ từ, đừng vội
    'tell someone the time',        // cho ai biết mấy giờ
    'time passes',                  // thời gian trôi qua
    'waste time',                   // lãng phí thời gian
    'annual turnover',              // doanh thu hằng năm
    'bear in mind',                 // ghi nhớ, lưu ý
    'cease trading',                // ngừng giao dịch / ngừng hoạt động
    'chair a meeting',              // chủ trì cuộc họp
    'close a deal',                 // chốt hợp đồng / thỏa thuận
    'close a meeting',              // kết thúc cuộc họp
    'come to the point',            // đi thẳng vào vấn đề
    'dismiss an offer',             // bác bỏ lời đề nghị
    'draw a conclusion',            // rút ra kết luận
    'draw your attention to',       // thu hút sự chú ý của bạn tới
    'launch a new product',         // ra mắt sản phẩm mới
    'go into partnership',          // hùn vốn làm ăn, hợp tác kinh doanh
    'make a loss',                  // làm ăn thua lỗ
    'make a profit',                // kiếm lời, có lãi
    'market forces',                // quy luật thị trường
    'sales figures',                // doanh số bán hàng
    'a ball of string',             // một cuộn dây
    'a bar of chocolate',           // một thanh sô-cô-la
    'a bottle of water',            // một chai nước
    'a bunch of carrots',           // một bó cà rốt
    'a cube of sugar',              // một viên đường
    'a pack of cards',              // một bộ bài
    'a pad of paper',               // một xấp giấy viết
].map(name => {
    return {
        word: name,
        type: 'Collocations',
        examples: [],
        category_name: 'Collocations',
        color: '#7700ff',
        noun: true
    };
});