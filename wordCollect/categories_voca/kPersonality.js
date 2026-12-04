
const kNouns = new Set([
    'Good listener',
    'People person',
    'Team player',
    'Perfectionist',
    'Control freak',
    'People pleaser',
    'Overachiever',
    'Workaholic',
    'Introvert',
    'Extrovert',
    'Know-it-all'
]);

const kPersonality = [
    // Positive personality
    'Generous',           // hào phóng
    'Friendly',            // thân thiện
    'Honest',              // trung thực
    'Confident',           // tự tin
    'Creative',            // sáng tạo
    'Optimistic',          // lạc quan
    'Adventurous',         // thích phiêu lưu
    'Curious',             // tò mò, ham tìm hiểu
    'Open-minded',         // cởi mở
    'Patient',             // kiên nhẫn
    'Humble',              // khiêm tốn
    'Reliable',            // đáng tin cậy
    'Easygoing',           // dễ tính
    'Empathetic',          // biết đồng cảm
    'Funny',               // hài hước
    'Kind',                // tốt bụng
    'Thoughtful',          // chu đáo, biết quan tâm
    'Considerate',         // biết nghĩ cho người khác
    'Supportive',          // luôn hỗ trợ, ủng hộ
    'Loyal',               // trung thành
    'Trustworthy',         // đáng tin cậy
    'Mature',              // chín chắn
    'Independent',         // độc lập
    'Polite',              // lịch sự
    'Approachable',        // dễ gần
    'Outgoing',            // hòa đồng, hướng ngoại
    'Passionate',          // nhiệt huyết
    'Hardworking',         // chăm chỉ
    'Driven',              // có ý chí phấn đấu
    'Proactive',           // chủ động
    'Disciplined',         // có kỷ luật
    'Consistent',          // kiên trì, ổn định
    'Adaptable',           // dễ thích nghi
    'Flexible',            // linh hoạt
    'Organized',           // ngăn nắp, có tổ chức
    'Observant',           // tinh ý
    'Down-to-earth',       // thực tế, gần gũi
    'Chill',                // thoải mái, dễ chịu
    'Laid-back',           // thư thái, không căng thẳng
    'Genuine',              // chân thật
    'Sweet',                // dễ thương, tốt bụng
    'Helpful',              // hay giúp đỡ
    'Self-aware',           // hiểu rõ bản thân
    'Assertive',            // biết thể hiện chính kiến
    'Witty',                // hóm hỉnh, thông minh
    'Talkative',            // nói nhiều
    'Chatty',               // thích trò chuyện
    'Shy',                  // nhút nhát
    'Introverted',          // hướng nội
    'Extroverted',          // hướng ngoại
    'Reserved',             // kín đáo, ít nói
    'Sensitive',            // nhạy cảm
    'Sentimental',          // giàu tình cảm, dễ xúc động
    'Nostalgic',            // hoài niệm

    // Negative personality
    'Stubborn',              // bướng bỉnh
    'Selfish',               // ích kỷ
    'Arrogant',              // kiêu ngạo
    'Lazy',                  // lười biếng
    'Greedy',                // tham lam
    'Jealous',               // ghen tị
    'Rude',                  // thô lỗ
    'Mean',                  // xấu tính, không tử tế
    'Impatient',             // thiếu kiên nhẫn
    'Moody',                 // thất thường
    'Grumpy',                // cáu kỉnh
    'Sarcastic',             // hay mỉa mai
    'Blunt',                 // thẳng tính, đôi khi thiếu tế nhị
    'Bossy',                 // thích sai khiến
    'Pushy',                 // hay ép buộc người khác
    'Clingy',                // bám dính, quá quấn quýt
    'Needy',                 // luôn cần sự quan tâm
    'Insecure',              // thiếu tự tin, bất an
    'Anxious',               // hay lo âu
    'Suspicious',            // đa nghi
    'Skeptical',             // hoài nghi
    'Judgmental',            // hay phán xét
    'Self-centered',         // chỉ nghĩ đến bản thân
    'Manipulative',          // thích thao túng
    'Two-faced',             // hai mặt
    'Fake',                  // giả tạo
    'Flaky',                 // hay thất hứa, thiếu đáng tin
    'Unreliable',            // không đáng tin
    'Irresponsible',         // vô trách nhiệm
    'Careless',              // bất cẩn
    'Forgetful',             // hay quên
    'Nosy',                  // tọc mạch
    'Gossipy',               // thích buôn chuyện
    'Dramatic',              // hay làm quá
    'Hot-headed',            // nóng tính
    'Short-tempered',        // dễ nổi nóng
    'Bitter',                // cay cú, cay nghiệt
    'Resentful',             // hay oán giận
    'Narrow-minded',         // hẹp hòi
    'Close-minded',          // bảo thủ, không cởi mở
    'Obnoxious',             // khó ưa, vô duyên
    'Toxic',                 // độc hại
    'Reckless',              // liều lĩnh
    'Impulsive',             // bốc đồng
    'Cruel',                 // tàn nhẫn
    'Petty',                 // nhỏ nhen
    'Defensive',             // hay tự ái, phòng thủ
    'Awkward',               // vụng về trong giao tiếp
    'Grounded',              // vững vàng, thực tế

    // Common personality nouns / labels
    'Good listener',         // người biết lắng nghe
    'People person',         // người giỏi giao tiếp, hòa đồng
    'Team player',           // người biết hợp tác
    'Perfectionist',         // người cầu toàn
    'Control freak',         // người thích kiểm soát
    'People pleaser',        // người hay chiều lòng người khác
    'Overachiever',          // người luôn cố đạt thành tích cao
    'Workaholic',            // người nghiện công việc
    'Introvert',             // người hướng nội
    'Extrovert',             // người hướng ngoại
    'Know-it-all'            // người tỏ ra cái gì cũng biết
].map(function (name) {
    return {
        word: name,
        type: kNouns.has(name) ? 'noun' : 'adjective',
        examples: [],
        category_name: 'Personality',
        color: '#8e24aa',
        noun: kNouns.has(name)
    };
});


const kHumanBodyParts = [
	'Head',        // đầu
	'Hair',        // tóc
	'Face',        // khuôn mặt
	'Nose',        // mũi
	'Ear',         // tai
	'Eye',         // mắt
	'Neck',        // cổ
	'Lip',         // môi
	'Arm',         // cánh tay
	'Elbow',       // khuỷu tay (ảnh ghi nhầm 'Eldow')
	'Cheek',       // má
	'Hand',        // bàn tay
	'Chest',       // ngực
	'Wrist',       // cổ tay
	'Finger',      // ngón tay
	'Thumb',       // ngón cái
	'Palm',        // lòng bàn tay
	'Shoulder',    // vai
	'Leg',         // chân
	'Heel',        // gót chân
	'Knee',        // đầu gối
	'Foot',        // bàn chân
	'Armpit',      // nách
	'Ankle',       // mắt cá chân
	'Waist',       // eo
	'Nostrils',    // lỗ mũi
	'Toe',         // ngón chân
	'Calf',        // bắp chân
	'Forehead',    // trán
	'Back',        // lưng
	'Gum',         // nướu / lợi
	'Abdomen',     // vùng bụng
	'Belly',       // bụng
	'Tongue',      // lưỡi
	'Pupil',       // đồng tử / con ngươi
	'Umbilicus',   // rốn
	'Nail',        // móng tay / móng chân
	'Eyebrow',     // lông mày
	'Fist',        // nắm đấm
	'Kidney',      // thận
	'Lungs',       // phổi
	'Liver',       // gan
	'Ribs',        // xương sườn
	'Stomach',     // dạ dày
	'Heart'        // tim
].map(name => {
	return {
		word: name,
		type: 'noun',
		examples: [],
		category_name: 'HumanBodyPart',
		color: '#442c0d',
		noun: true
	};
});