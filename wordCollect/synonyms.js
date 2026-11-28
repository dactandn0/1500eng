/*
Rà soát, lọc trùng, loại bỏ bớt các từ quá hàn lâm/hiếm dùng trong giao tiếp Mỹ hằng ngày
*/

var SYNONYMS = [{ title: "Synonyms", en: "" }];

let SynonymData = [
	{
		words: "fortune | luck",
		us: "luck",
		type: "n",
		mean: "vận may mắn"
	},
	{
		words: "lucky | fortunate",
		us: "lucky",
		type: "a",
		mean: "may mắn"
	},
	{
		words: "hazardous | perilous | dangerous",
		us: "dangerous",
		type: "a",
		mean: "nguy hiểm"
	},
	{
		words: "denial | refusal | rejection",
		us: "rejection",
		type: "n",
		mean: "sự từ chối"
	},
	{
		words: "deny | refuse | decline",
		us: "refuse",
		type: "v",
		mean: "từ chối"
	},
	{
		words: "description | depiction",
		us: "description",
		type: "n",
		mean: "miêu tả"
	},
	{
		words: "suffering | distress",
		us: "suffering",
		type: "n",
		mean: "đau khổ"
	},
	{
		words: "intense | strong | vigorous",
		us: "strong",
		type: "a",
		mean: "mạnh, dữ dội"
	},
	{
		words: "sense | feel",
		us: "feel",
		type: "n",
		mean: "cảm giác"
	},
	{
		words: "autumn | fall",
		us: "fall",
		type: "n",
		mean: "mùa thu"
	},
	{
		words: "good health | fitness",
		us: "fitness",
		type: "n",
		mean: "sức khỏe tốt"
	},
	{
		words: "convenient | comfortable | advantageous | available | comfy | practical",
		us: "convenient",
		type: "a",
		mean: "tiện lợi"
	},
	{
		words: "focus | concentrate",
		us: "focus",
		type: "v",
		mean: "tập trung"
	},
	{
		words: "supply | offer | provide | give",
		us: "provide",
		type: "v",
		mean: "cung cấp"
	},
	{
		words: "cost | expense",
		us: "cost",
		type: "n",
		mean: "chi phí"
	},
	{
		words: "deliberately | on purpose",
		us: "on purpose",
		type: "adv",
		mean: "cố ý"
	},
	{
		words: "anonymous | unnamed | nameless",
		us: "anonymous",
		type: "a",
		mean: "vô danh, ẩn danh"
	},
	{
		words: "reserve | book",
		us: "book",
		type: "v",
		mean: "đặt trước"
	},
	{
		words: "commodity | merchandise | stock | goods",
		us: "goods",
		type: "n",
		mean: "hàng hóa"
	},
	{
		words: "downturn | decline",
		us: "decline",
		type: "n",
		mean: "sự suy thoái, sụt giảm"
	},
	{
		words: "intricate | complicated",
		us: "complicated",
		type: "a",
		mean: "phức tạp"
	},
	{
		words: "wide | broad | large | extensive | vast",
		us: "wide",
		type: "a",
		mean: "rộng rãi"
	},
	{
		words: "vision | look | outlook | regard",
		us: "outlook",
		type: "n",
		mean: "góc nhìn, triển vọng"
	},
	{
		words: "appeal | attraction | attractiveness",
		us: "appeal",
		type: "n",
		mean: "sự hấp dẫn"
	},
	{
		words: "classify | digest | distribute | sort",
		us: "sort",
		type: "v",
		mean: "phân loại"
	},
	{
		words: "important | crucial | significant | vital | essential | considerable",
		us: "important",
		type: "a",
		mean: "quan trọng, thiết yếu"
	},
	{
		words: "obtain | acquire | have | get",
		us: "get",
		type: "v",
		mean: "đạt được, lấy được"
	},
	{
		words: "deliberation | consideration",
		us: "consideration",
		type: "n",
		mean: "sự cân nhắc"
	},
	{
		words: "discrepancy | difference",
		us: "difference",
		type: "n",
		mean: "sự khác nhau"
	},
	{
		words: "conduct | carry out | perform | do",
		us: "do",
		type: "v",
		mean: "thực hiện"
	},
	{
		words: "refer | consult | check with",
		us: "check with",
		type: "v",
		mean: "tham khảo, hỏi ý kiến"
	},
	{
		words: "eastern | western | southern | northern",
		us: "eastern",
		type: "a,adv,n",
		mean: "đông tây nam bắc"
	},
	{
		words: "southeast | southwest | northeast | northwest",
		us: "southeast",
		type: "a",
		mean: "đông nam - tây nam - đông bắc - tây bắc"
	},
	{
		words: "strengthen | boost | enhance | improve",
		us: "boost",
		type: "v",
		mean: "tăng cường, cải thiện"
	},
	{
		words: "good | great | fine | favorable | fair",
		us: "great",
		type: "a",
		mean: "tốt, tuyệt"
	},
	{
		words: "car | automobile",
		us: "car",
		type: "n",
		mean: "ô tô"
	},
	{
		words: "many | multiple | numerous | a lot of",
		us: "a lot of",
		type: "a",
		mean: "nhiều"
	},
	{
		words: "evil | wicked | cruel | mean",
		us: "mean",
		type: "a",
		mean: "độc ác, xấu tính"
	},
	{
		words: "appropriate | suitable | right | fit",
		us: "right",
		type: "a",
		mean: "thích hợp, phù hợp"
	},
	{
		words: "problem | issue | matter",
		us: "issue",
		type: "n",
		mean: "vấn đề"
	},
	{
		words: "exciting | dramatic | thrilling",
		us: "exciting",
		type: "a",
		mean: "phấn khởi, thú vị"
	},
	{
		words: "adjust | regulate",
		us: "adjust",
		type: "v",
		mean: "điều chỉnh"
	},
	{
		words: "solve | resolve | tackle | fix",
		us: "fix",
		type: "v",
		mean: "giải quyết"
	},
	{
		words: "overweight | obese",
		us: "overweight",
		type: "a",
		mean: "thừa cân, béo phì"
	},
	{
		words: "increasingly | more and more",
		us: "more and more",
		type: "adv",
		mean: "ngày càng tăng"
	},
	{
		words: "raw | uncooked",
		us: "raw",
		type: "a",
		mean: "thô, chưa nấu chín"
	},
	{
		words: "clothes | clothing | apparel | garment | outfit",
		us: "clothes",
		type: "n",
		mean: "quần áo, trang phục"
	},
	{
		words: "quite | pretty | fairly | a bit of | rather",
		us: "pretty",
		type: "adv",
		mean: "khá"
	},
	{
		words: "abroad | overseas",
		us: "overseas",
		type: "adv,a",
		mean: "ở nước ngoài"
	},
	{
		words: "teenager | youth | teen",
		us: "teenager",
		type: "n",
		mean: "thanh thiếu niên"
	},
	{
		words: "responsibility | obligation",
		us: "responsibility",
		type: "n",
		mean: "trách nhiệm"
	},
	{
		words: "ignore | put aside | neglect | overlook",
		us: "ignore",
		type: "v",
		mean: "bỏ qua, lờ đi"
	},
	{
		words: "recommend | suggest | propose",
		us: "suggest",
		type: "v",
		mean: "gợi ý, đề xuất"
	},
	{
		words: "appraise | judge | evaluate",
		us: "judge",
		type: "v",
		mean: "đánh giá"
	},
	{
		words: "appearance | emergence",
		us: "appearance",
		type: "n",
		mean: "sự xuất hiện"
	},
	{
		words: "disappear | vanish",
		us: "disappear",
		type: "v",
		mean: "biến mất"
	},
	{
		words: "get rid of | eliminate",
		us: "get rid of",
		type: "v",
		mean: "loại bỏ"
	},
	{
		words: "favorite | preference | first choice",
		us: "favorite",
		type: "n,a",
		mean: "ưa thích"
	},
	{
		words: "principal | headmaster",
		us: "principal",
		type: "n",
		mean: "hiệu trưởng"
	},
	{
		words: "wholesome | healthy",
		us: "healthy",
		type: "a",
		mean: "lành mạnh"
	},
	{
		words: "personnel | staff | employees",
		us: "staff",
		type: "n",
		mean: "nhân viên"
	},
	{
		words: "disease | illness | sickness",
		us: "illness",
		type: "n",
		mean: "bệnh"
	},
	{
		words: "expert | specialist",
		us: "expert",
		type: "n",
		mean: "chuyên gia"
	},
	{
		words: "obvious | apparent | clear | vivid",
		us: "clear",
		type: "a",
		mean: "rõ ràng, sống động"
	},
	{
		words: "portion | serving",
		us: "portion",
		type: "n",
		mean: "phần, khẩu phần"
	},
	{
		words: "common | universal | prevalent",
		us: "common",
		type: "a",
		mean: "phổ biến"
	},
	{
		words: "abundant | ample | plentiful | plenty of",
		us: "plenty of",
		type: "a",
		mean: "dồi dào, nhiều"
	},
	{
		words: "happy | joyful | cheerful",
		us: "happy",
		type: "a",
		mean: "vui vẻ, hạnh phúc"
	},
	{
		words: "sad | unhappy | sorrowful",
		us: "sad",
		type: "a",
		mean: "buồn"
	},
	{
		words: "tiny | petite | small | little",
		us: "small",
		type: "a",
		mean: "bé, nhỏ"
	},
	{
		words: "quick | speedy | rapid | fast",
		us: "fast",
		type: "a",
		mean: "nhanh"
	},
	{
		words: "slow | sluggish | leisurely | unhurried",
		us: "slow",
		type: "a",
		mean: "chậm"
	},
	{
		words: "smart | intelligent | clever | bright",
		us: "smart",
		type: "a",
		mean: "thông minh"
	},
	{
		words: "dumb | stupid | foolish | ignorant",
		us: "stupid",
		type: "a",
		mean: "ngốc nghếch, thiếu hiểu biết"
	},
	{
		words: "rich | wealthy | affluent | prosperous",
		us: "rich",
		type: "a",
		mean: "giàu có"
	},
	{
		words: "poor | needy | broke",
		us: "poor",
		type: "a",
		mean: "nghèo"
	},
	{
		words: "beautiful | gorgeous | stunning | attractive | pretty",
		us: "pretty",
		type: "a",
		mean: "xinh đẹp"
	},
	{
		words: "friend | buddy | pal",
		us: "buddy",
		type: "n",
		mean: "bạn bè"
	},
	{
		words: "vivid | vibrant | lively",
		us: "lively",
		type: "a",
		mean: "sống động, sôi nổi"
	},
	{
		words: "various | different | several",
		us: "different",
		type: "a",
		mean: "khác nhau"
	},
	{
		words: "pursue | chase",
		us: "chase",
		type: "v",
		mean: "theo đuổi"
	},
	{
		words: "major | main | primary | significant",
		us: "main",
		type: "a",
		mean: "chính, chủ yếu"
	},
	{
		words: "find | seek | look for",
		us: "look for",
		type: "v",
		mean: "tìm kiếm"
	},
	{
		words: "accurate | precise | exact | correct",
		us: "exact",
		type: "a",
		mean: "chính xác, đúng"
	},
	{
		words: "vague | hazy | unclear",
		us: "unclear",
		type: "a",
		mean: "không rõ ràng, mơ hồ"
	},
	{
		words: "top | peak | summit",
		us: "top",
		type: "n",
		mean: "đỉnh"
	},
	{
		words: "conservation | preservation",
		us: "preservation",
		type: "n",
		mean: "sự bảo tồn"
	},
	{
		words: "competitor | rival | opponent",
		us: "competitor",
		type: "n",
		mean: "đối thủ"
	},
	{
		words: "blame | condemn",
		us: "blame",
		type: "v",
		mean: "đổ lỗi"
	},
	{
		words: "opinion | perspective | standpoint | view",
		us: "opinion",
		type: "n",
		mean: "quan điểm, góc nhìn"
	},
	{
		words: "fame | prestige | reputation",
		us: "reputation",
		type: "n",
		mean: "danh tiếng"
	},
	{
		words: "build | erect | establish",
		us: "build",
		type: "v",
		mean: "xây dựng"
	},
	{
		words: "big | large | massive | huge",
		us: "big",
		type: "a",
		mean: "to lớn"
	},
	{
		words: "forever | perpetual",
		us: "forever",
		type: "adv,a",
		mean: "mãi mãi"
	},
	{
		words: "irritate | annoy | upset",
		us: "annoy",
		type: "v",
		mean: "làm phiền, làm khó chịu"
	},
	{
		words: "ever since | since then",
		us: "ever since",
		type: "adv",
		mean: "từ đó trở đi"
	},
	{
		words: "definitely | certainly | surely",
		us: "definitely",
		type: "adv",
		mean: "chắc chắn"
	},
	{
		words: "outgoing | extrovert",
		us: "outgoing",
		type: "a,n",
		mean: "hướng ngoại"
	},
	{
		words: "precisely | exactly | accurately | correctly | strictly",
		us: "exactly",
		type: "adv",
		mean: "chính xác, đúng đắn"
	},
	{
		words: "completely | totally | absolutely | utterly",
		us: "totally",
		type: "adv",
		mean: "hoàn toàn, tuyệt đối"
	},
	{
		words: "underneath | under | beneath | below | downstairs",
		us: "under",
		type: "prep,adv",
		mean: "ở dưới, bên dưới"
	},
	{
		words: "appointment | engagement | meeting",
		us: "meeting",
		type: "n",
		mean: "cuộc hẹn, cuộc gặp"
	},
	{
		words: "service | assistance | support | aid | help",
		us: "help",
		type: "n,v",
		mean: "sự giúp đỡ, hỗ trợ"
	},
	{
		words: "purchase | buy",
		us: "buy",
		type: "v",
		mean: "mua"
	},
	{
		words: "choose | pick | select",
		us: "pick",
		type: "v",
		mean: "chọn lựa"
	},
	{
		words: "repair | mend | fix",
		us: "fix",
		type: "v",
		mean: "sửa chữa"
	},
	{
		words: "keep | retain | hold on to",
		us: "keep",
		type: "v",
		mean: "giữ lại, duy trì"
	},
	{
		words: "leave | depart | take off",
		us: "leave",
		type: "v",
		mean: "rời đi, khởi hành"
	},
	{
		words: "show | display | demonstrate",
		us: "show",
		type: "v",
		mean: "cho thấy, trưng bày"
	},
	{
		words: "tell | inform | let someone know",
		us: "tell",
		type: "v",
		mean: "nói cho biết, thông báo"
	},
	{
		words: "job | occupation | work",
		us: "job",
		type: "n",
		mean: "công việc, nghề nghiệp"
	},
	{
		words: "kid | child",
		us: "kid",
		type: "n",
		mean: "đứa trẻ, trẻ em"
	},
	{
		words: "option | choice",
		us: "choice",
		type: "n",
		mean: "sự lựa chọn"
	},
	{
		words: "mistake | error",
		us: "mistake",
		type: "n",
		mean: "lỗi lầm, sai sót"
	},
	{
		words: "weird | strange | odd",
		us: "weird",
		type: "a",
		mean: "kỳ lạ, khác thường"
	},
	{
		words: "tired | exhausted | beat",
		us: "tired",
		type: "a",
		mean: "mệt mỏi, kiệt sức"
	},
	// Bổ sung từ ảnh
	{
		words: "begin | start",
		us: "start",
		type: "v",
		mean: "bắt đầu"
	},
	{
		words: "brave | courageous | bold",
		us: "brave",
		type: "a",
		mean: "dũng cảm"
	},
	{
		words: "easy | simple",
		us: "easy",
		type: "a",
		mean: "dễ dàng, đơn giản"
	},
	{
		words: "calm | peaceful",
		us: "calm",
		type: "a",
		mean: "bình tĩnh, yên bình"
	},
	{
		words: "true | real",
		us: "real",
		type: "a",
		mean: "thật, đúng sự thật"
	},
	{
		words: "wrong | incorrect",
		us: "wrong",
		type: "a",
		mean: "sai"
	},
	{
		words: "end | finish | complete",
		us: "finish",
		type: "v",
		mean: "kết thúc, hoàn thành"
	},
	{
		words: "famous | well-known | popular",
		us: "famous",
		type: "a",
		mean: "nổi tiếng"
	},
	{
		words: "sick | ill",
		us: "sick",
		type: "a",
		mean: "ốm, bệnh"
	},
	{
		words: "ancient | old",
		us: "old",
		type: "a",
		mean: "cổ xưa, cũ"
	},
	{
		words: "bright | shining",
		us: "bright",
		type: "a",
		mean: "sáng, rực rỡ"
	},
	{
		words: "silent | quiet",
		us: "quiet",
		type: "a",
		mean: "yên tĩnh, im lặng"
	},
	{
		words: "think | consider",
		us: "think",
		type: "v",
		mean: "nghĩ, cân nhắc"
	},
	{
		words: "want | desire",
		us: "want",
		type: "v",
		mean: "muốn, mong muốn"
	},
	{
		words: "try | attempt",
		us: "try",
		type: "v",
		mean: "cố gắng, thử"
	},
	{
		words: "live | reside",
		us: "live",
		type: "v",
		mean: "sống, cư trú"
	},
	{
		words: "die | pass away",
		us: "die",
		type: "v",
		mean: "mất, qua đời"
	},
	{
		words: "need | require | demand",
		us: "need",
		type: "v",
		mean: "cần, yêu cầu"
	},
	{
		words: "answer | reply",
		us: "answer",
		type: "v",
		mean: "trả lời, hồi âm"
	},
	{
		words: "meet | encounter",
		us: "meet",
		type: "v",
		mean: "gặp, tình cờ gặp"
	},
	{
		words: "enjoy | appreciate",
		us: "enjoy",
		type: "v",
		mean: "thích, trân trọng"
	},
	{
		words: "remember | recall",
		us: "remember",
		type: "v",
		mean: "nhớ, gợi lại"
	},
	{
		words: "obey | follow",
		us: "follow",
		type: "v",
		mean: "tuân theo, làm theo"
	},
	{
		words: "permit | allow",
		us: "allow",
		type: "v",
		mean: "cho phép"
	},
	{
		words: "reveal | disclose",
		us: "reveal",
		type: "v",
		mean: "tiết lộ"
	},
	{
		words: "expand | enlarge | increase",
		us: "increase",
		type: "v",
		mean: "mở rộng, tăng lên"
	},
	{
		words: "reduce | decrease",
		us: "decrease",
		type: "v",
		mean: "giảm, cắt giảm"
	},
	{
		words: "protect | defend",
		us: "protect",
		type: "v",
		mean: "bảo vệ"
	},
	{
		words: "quit | resign",
		us: "quit",
		type: "v",
		mean: "nghỉ, từ chức"
	},
	{
		words: "collect | gather",
		us: "gather",
		type: "v",
		mean: "thu thập, gom lại"
	},
	{
		words: "include | contain",
		us: "include",
		type: "v",
		mean: "bao gồm, chứa đựng"
	},
	{
		words: "explain | clarify",
		us: "explain",
		type: "v",
		mean: "giải thích, làm rõ"
	},
	{
		words: "predict | forecast",
		us: "predict",
		type: "v",
		mean: "dự đoán"
	},
	{
		words: "result | outcome",
		us: "result",
		type: "n",
		mean: "kết quả"
	},
	{
		words: "sincere | genuine",
		us: "sincere",
		type: "a",
		mean: "chân thành, thật lòng"
	},
	{
		words: "honest | frank | truthful",
		us: "honest",
		type: "a",
		mean: "thành thật, thẳng thắn"
	},
	{
		words: "active | energetic",
		us: "active",
		type: "a",
		mean: "năng động, tràn đầy năng lượng"
	},
	{
		words: "dull | boring",
		us: "boring",
		type: "a",
		mean: "nhàm chán"
	},
	{
		words: "generous | kind",
		us: "kind",
		type: "a",
		mean: "tốt bụng, hào phóng"
	},
	{
		words: "serious",
		us: "serious",
		type: "a",
		mean: "nghiêm túc, nghiêm trọng"
	},
	{
		words: "polite | courteous",
		us: "polite",
		type: "a",
		mean: "lịch sự"
	},
	{
		words: "rare | uncommon",
		us: "rare",
		type: "a",
		mean: "hiếm"
	},
	{
		words: "afraid | scared",
		us: "scared",
		type: "a",
		mean: "sợ hãi"
	},
	{
		words: "hide | conceal",
		us: "hide",
		type: "v",
		mean: "giấu, che giấu"
	},
	{
		words: "accept | receive",
		us: "accept",
		type: "v",
		mean: "chấp nhận, nhận"
	},
	{
		words: "discuss | debate",
		us: "discuss",
		type: "v",
		mean: "thảo luận, tranh luận"
	},
	{
		words: "rescue | save",
		us: "save",
		type: "v",
		mean: "cứu"
	},
	{
		words: "worry | be concerned",
		us: "worry",
		type: "v",
		mean: "lo lắng"
	},
	{
		words: "benefit | advantage",
		us: "benefit",
		type: "n",
		mean: "lợi ích, thuận lợi"
	},
	{
		words: "chance | opportunity",
		us: "chance",
		type: "n",
		mean: "cơ hội"
	},
	{
		words: "reliable | trustworthy",
		us: "reliable",
		type: "a",
		mean: "đáng tin cậy"
	},
	{
		words: "thank | appreciate",
		us: "appreciate",
		type: "v",
		mean: "cảm ơn, cảm kích"
	},
	{
		words: "creative | imaginative",
		us: "creative",
		type: "a",
		mean: "sáng tạo, giàu trí tưởng tượng"
	}
];


function LookupWordKey(word) {
	return String(word == null ? '' : word).toLowerCase()
		.replace(/\/[^\/]*\//g, ' ')
		.replace(/\([^)]*\)/g, ' ')
		.replace(/[.,!?;:"“”‘’()[\]{}]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
}

function LookupWordForms(word) {
	const key = LookupWordKey(word)
	if (!key) return []
	const forms = [key]
	if (key.length > 3) {
		if (key.slice(-3) == 'ies') forms.push(key.slice(0, -3) + 'y')
		if (key.slice(-2) == 'es') forms.push(key.slice(0, -2))
		if (key.slice(-1) == 's' && key.slice(-2) != 'ss') forms.push(key.slice(0, -1))
	}
	return forms.filter(Boolean)
}

function IsSameLookupWord(a, b) {
	const fa = LookupWordForms(a)
	const fb = LookupWordForms(b)
	return fa.some(e => fb.indexOf(e) >= 0)
}

function IsExisted(seq, word) {
	const targets = LookupWordForms(word)
	if (!targets.length) return false
	return String(seq == null ? '' : seq).split('|').some(function (ele) {
		const forms = LookupWordForms(ele)
		return forms.some(function (f) { return targets.indexOf(f) >= 0 })
	})
}

function EscapeSynonymHtml(text) {
	return String(text == null ? '' : text).replace(/[&<>"']/g, function (ch) {
		return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
	})
}

function StripSynonymIpa(text) {
	return String(text == null ? '' : text).replace(/\/[^\/]*\//g, ' ').replace(/\s+/g, ' ').trim()
}

function UsFlagBadgeHtml() {
	return '<span class="us-badge" title="Từ thông dụng ở Mỹ" aria-label="Từ thông dụng ở Mỹ">' +
		'<svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" focusable="false">' +
		'<rect width="20" height="14" fill="#fff"/>' +
		'<g fill="#b22234">' +
		'<rect y="0" width="20" height="1.08"/><rect y="2.15" width="20" height="1.08"/>' +
		'<rect y="4.31" width="20" height="1.08"/><rect y="6.46" width="20" height="1.08"/>' +
		'<rect y="8.62" width="20" height="1.08"/><rect y="10.77" width="20" height="1.08"/>' +
		'<rect y="12.92" width="20" height="1.08"/>' +
		'</g><rect width="8" height="7.54" fill="#3c3b6e"/>' +
		'<g fill="#fff">' +
		'<circle cx="1.3" cy="1.3" r=".38"/><circle cx="4" cy="1.3" r=".38"/><circle cx="6.7" cy="1.3" r=".38"/>' +
		'<circle cx="2.65" cy="3.1" r=".38"/><circle cx="5.35" cy="3.1" r=".38"/>' +
		'<circle cx="1.3" cy="4.9" r=".38"/><circle cx="4" cy="4.9" r=".38"/><circle cx="6.7" cy="4.9" r=".38"/>' +
		'<circle cx="2.65" cy="6.7" r=".38"/><circle cx="5.35" cy="6.7" r=".38"/>' +
		'</g></svg></span>'
}

function UsWordsOf(item) {
	const raw = item && item.us
	if (Array.isArray(raw)) return raw.map(e => String(e == null ? '' : e).trim()).filter(Boolean)
	return String(raw == null ? '' : raw).split('|').map(e => e.trim()).filter(Boolean)
}

function IsUsCommonWord(word) {
	const lookup = LookupWordKey(word)
	if (!lookup) return false
	for (var i = 0; i < SynonymData.length; i++) {
		const usWords = UsWordsOf(SynonymData[i])
		if (usWords.some(e => IsSameLookupWord(e, lookup))) return true
	}
	return false
}

function getWordUsBadge(word) {
	return IsUsCommonWord(word) ? UsFlagBadgeHtml() : ''
}

function getWordSynonym(word) {
	const lookup = LookupWordKey(word)
	if (!lookup) return ''
	var arr = []
	var usWords = []
	for (var i = 0; i < SynonymData.length; i++) {
		let words = SynonymData[i].words;
		if (IsExisted(words, lookup)) {
			usWords = UsWordsOf(SynonymData[i])
			arr = words.split('|')
			arr = arr.filter(e => !IsSameLookupWord(e, lookup))
			break
		}
	}
	var rr = arr.map(e => {
		let clean = StripSynonymIpa(e)
		if (usWords.some(us => IsSameLookupWord(clean, us))) {
			return EscapeSynonymHtml(clean) + ' ' + UsFlagBadgeHtml()
		}
		return EscapeSynonymHtml(clean)
	}).filter(Boolean).join(' · ')
	return rr
}
