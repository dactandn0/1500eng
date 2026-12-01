const kNouns = new Set([
	'Good listener',
	'Perfectionist',
	'Control freak',
	'People pleaser',
	'Overachiever',
	'Workaholic',
	'Introvert',
	'Extrovert',
	'Ambivert'
]);

const kPersonality = [
	'Generous',   		// hào phóng
	'Friendly',   		// thân thiện
	'Honest',			// trung thực
	'Confident',		// tự tin
	'Creative',			// sáng tạo
	'Optimistic',		// lạc quan
	'Adventurous',		// thích phiêu lưu
	'Curious',			// tò mò
	'Open-minded',		// cởi mở
	'Patient',			// kiên nhẫn
	'Stubborn',			// bướng bỉnh
	'Outgoing',			// hướng ngoại
	'Ambitious',		// tham vọng
	'Humble',			// khiêm tốn
	'Reliable',			// đáng tin cậy
	'Sensitive',		// nhạy cảm
	'Selfish',			// ích kỷ
	'Easygoing',		// dễ tính
	'Empathetic',		// thấu cảm
	'Charismatic',		// có sức hút
	'Resilient',		// kiên cường
	'Conscientious',	// có trách nhiệm, tận tâm
	'Assertive',		// quyết đoán
	'Pragmatic',		// thực dụng
	'Spontaneous',		// ngẫu hứng, tự phát
	'Witty',			// hóm hỉnh
	'Diligent',			// siêng năng
	'Compassionate', 	// đầy lòng trắc ẩn
	'Tactful',			// khéo léo
	'Cynical',			// hoài nghi (đời)
	'Arrogant',			// kiêu ngạo
	'Grumpy',			// cáu kỉnh
	'Gullible',			// dễ tin người
	'Reckless',			// liều lĩnh
	'Moody',			// thất thường
	'Sarcastic',		// mỉa mai
	'Vindictive',		// thù dai
	'Introverted',		// hướng nội
	'Extroverted',		// hướng ngoại
	'Pessimistic',		// bi quan
	'Meticulous',		// tỉ mỉ
	'Impulsive',		// bốc đồng
	'Altruistic', 		// vị tha
	'Manipulative', 	// thao túng
	'Resourceful', 		// có tài xoay sở
	'Blunt',			// thẳng thắn (đôi khi hơi thô)
	'Observant', 		// tinh ý
	'Rude',				// thô lỗ
	'Evil',				// xấu xa
	'Cruel',			// tàn nhẫn
	'Greedy',			// tham lam
	'Jealous',			// ghen tị
	'Lazy',				// lười biếng
	'Cowardly',			// hèn nhát
	'Hypocritical',		// đạo đức giả
	'Petty',			// nhỏ nhen
	'Hostile',			// thù địch
	'Callous',			// nhẫn tâm
	'Snobbish',			// kiêu căng, trưởng giả
	'Deceitful', 		// dối trá
	'Impatient', 		// thiếu kiên nhẫn
	'Bossy', 			// hống hách
	'Good listener', 	// người biết lắng nghe
	'Kind',				// tốt bụng
	'Down-to-earth',	// thực tế, gần gũi, không màu mè
	'Chill',			// thoải mái, điềm tĩnh
	'Laid-back',		// thư thái, không hay lo âu
	'Genuine',			// chân thật, sống thật
	'Considerate',		// chu đáo, biết nghĩ cho người khác
	'Thoughtful',		// sâu sắc, hay quan tâm
	'Supportive',		// luôn ủng hộ, hỗ trợ
	'Loyal',			// trung thành
	'Trustworthy',		// đáng tin cậy
	'Mature',			// trưởng thành, chín chắn
	'Independent',		// độc lập
	'Self-aware',		// tự nhận thức rõ bản thân
	'Modest',			// khiêm tốn (không khoe khoang)
	'Polite',			// lịch sự
	'Courteous',		// nhã nhặn, lịch thiệp
	'Respectful',		// biết tôn trọng người khác
	'Approachable',		// dễ gần
	'Affectionate',		// tình cảm, hay thể hiện yêu thương
	'Passionate',		// nhiệt huyết
	'Driven',			// có động lực phấn đấu cao
	'Proactive',		// chủ động
	'Disciplined',		// kỷ luật
	'Consistent',		// nhất quán, kiên trì
	'Adaptable',		// dễ thích nghi
	'Flexible',			// linh hoạt
	'Detail-oriented',	// chú trọng chi tiết
	'Organized',		// ngăn nắp, có tổ chức
	'Talkative',		// nói nhiều, hoạt ngôn
	'Chatty',			// hay tám chuyện
	'Reserved',			// kín đáo, dè dặt
	'Shy',				// nhút nhát
	'Awkward',			// ngượng ngùng, vụng về giao tiếp
	'Nostalgic',		// hoài niệm
	'Sentimental',		// đa sầu đa cảm, nặng tình cảm
	'Emotional',		// dễ xúc động, sống tình cảm
	'Insecure',			// tự ti, bất an
	'Suspicious',		// đa nghi
	'Skeptical',		// hoài nghi, không dễ tin ngay
	'Paranoid',			// hay lo sợ vô cớ, đa nghi quá mức
	'Anxious',			// hay lo âu
	'Neurotic',			// hay lo âu, nhạy cảm thái quá
	'Perfectionist',	// người cầu toàn
	'Control freak',	// người thích kiểm soát mọi thứ
	'People pleaser',	// người hay chiều lòng người khác
	'Overachiever',		// người tham thành tích
	'Workaholic',		// người nghiện công việc
	'Introvert',		// người hướng nội
	'Extrovert',		// người hướng ngoại
	'Ambivert',			// người hướng trung
	'Pushy',			// hay ép buộc, lấn lướt người khác
	'Needy',			// hay đòi hỏi sự quan tâm
	'Clingy',			// bám dính
	'Passive-aggressive', // gây hấn thụ động
	'Defensive',		// hay phòng thủ, tự ái khi bị góp ý
	'Judgmental',		// hay phán xét
	'Self-centered',	// chỉ biết nghĩ cho bản thân
	'Conceited',		// tự phụ
	'Vain',				// hão huyền, quá để ý vẻ bề ngoài
	'Shallow',			// nông cạn
	'Two-faced',		// hai mặt, giả tạo
	'Fake',				// giả tạo
	'Flaky',			// hay thất hứa, bùng kèo phút chót
	'Unreliable',		// không đáng tin cậy
	'Irresponsible',	// vô trách nhiệm
	'Careless',			// bất cẩn
	'Clumsy',			// hậu đậu, vụng về
	'Forgetful',		// hay quên
	'Nosy',				// tọc mạch, hay xía vào chuyện người khác
	'Gossipy',			// hay buôn chuyện
	'Dramatic',			// hay làm quá lên (drama)
	'Hot-headed',		// nóng tính
	'Short-tempered',	// dễ nổi nóng
	'Bitter',			// cay nghiệt, ôm hận
	'Resentful',		// oán giận, để bụng
	'Narrow-minded',	// bảo thủ, hẹp hòi
	'Close-minded',		// không chịu tiếp thu cái mới
	'Ignorant',			// thiếu hiểu biết, phớt lờ
	'Obnoxious',		// khó ưa, đáng ghét, ồn ào vô duyên
	'Creepy',			// rùng rợn, biến thái, gây khó chịu
	'Shady',			// mờ ám, không minh bạch
	'Toxic',			// độc hại
	'Narcissistic',		// ái kỷ
	'Codependent',		// phụ thuộc cảm xúc quá mức
	'Grounded'			// vững vàng, thực tế, không ảo tưởng
].map(function (name) {
	return {
		name: name,
		category_name: 'Personality',
		color: '#8e24aa',
		noun: kNouns.has(name)
	};
});