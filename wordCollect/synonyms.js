/*
Rà soát, lọc trùng, loại bỏ bớt các từ quá hàn lâm/hiếm dùng trong giao tiếp Mỹ hằng ngày
casual  ->  từ bình dân, phổ biến nhất
*/

var SYNONYMS = [{ title: "Synonyms", en: "" }];

let SynonymData = [
	{
		words: "create | produce",
		casual: "create",
		pron: "/kriˈeɪt/|/prəˈduːs/",
		type: "v",
		mean: "tạo ra, sản xuất",
	},
	{
		words: "vulnerability | weakness | fragility | susceptibility",
		casual: "Weakness",
		type: "n",
		mean: "điểm yếu, sự yếu đuối, lỗ hổng (dễ bị tổn thương)",
	}
	,
	{
		words: "approximately | about",
		casual: "about",
		type: "adv",
		mean: "xấp xỉ"
	}
	,
	{
		words: "fortune | luck",
		casual: "luck",
		type: "n",
		mean: "vận may mắn"
	},
	{
		words: "lucky | fortunate",
		casual: "lucky",
		type: "a",
		mean: "may mắn"
	},
	{
		words: "hazardous | perilous | dangerous",
		casual: "dangerous",
		type: "a",
		mean: "nguy hiểm"
	},
	{
		words: "denial | refusal | rejection",
		casual: "rejection",
		type: "n",
		mean: "sự từ chối"
	},
	{
		words: "deny | refuse | decline",
		casual: "refuse",
		type: "v",
		mean: "từ chối"
	},
	{
		words: "description | depiction | portrayal | representation",
		casual: "description",
		type: "n",
		mean: "miêu tả"
	},
	{
		words: "suffering | distress",
		casual: "suffering",
		type: "n",
		mean: "đau khổ"
	},
	{
		words: "intense | strong | vigorous",
		casual: "strong",
		type: "a",
		mean: "mạnh, dữ dội"
	},
	{
		words: "sense | feel",
		casual: "feel",
		type: "n",
		mean: "cảm giác"
	},
	{
		words: "autumn | fall",
		casual: "fall",
		type: "n",
		mean: "mùa thu"
	},
	{
		words: "participate | join",
		casual: "join",
		type: "v",
		mean: "tham gia"
	}
	,
	{
		words: "good health | fitness",
		casual: "fitness",
		type: "n",
		mean: "sức khỏe tốt"
	},
	{
		words: "convenient | comfortable | advantageous | available | comfy | practical",
		casual: "convenient",
		type: "a",
		mean: "tiện lợi"
	},
	{
		words: "focus | concentrate",
		casual: "focus",
		type: "v",
		mean: "tập trung"
	},
	{
		words: "supply | offer | provide | give",
		casual: "provide",
		type: "v",
		mean: "cung cấp"
	},
	{
		words: "cost | expense",
		casual: "cost",
		type: "n",
		mean: "chi phí"
	},
	{
		words: "deliberately | on purpose",
		casual: "on purpose",
		type: "adv",
		mean: "cố ý"
	},
	{
		words: "anonymous | unnamed | nameless",
		casual: "anonymous",
		type: "a",
		mean: "vô danh, ẩn danh"
	},
	{
		words: "reserve | book",
		casual: "book",
		type: "v",
		mean: "đặt trước"
	},
	{
		words: "commodity | merchandise | stock | goods",
		casual: "goods",
		type: "n",
		mean: "hàng hóa"
	},
	{
		words: "downturn | decline",
		casual: "decline",
		type: "n",
		mean: "sự suy thoái, sụt giảm"
	},
	{
		words: "intricate | complicated",
		casual: "complicated",
		type: "a",
		mean: "phức tạp"
	},
	{
		words: "wide | broad | large | extensive | vast",
		casual: "wide",
		type: "a",
		mean: "rộng rãi"
	},
	{
		words: "vision | look | outlook | regard",
		casual: "outlook",
		type: "n",
		mean: "góc nhìn, triển vọng"
	},
	{
		words: "appeal | attraction | attractiveness",
		casual: "appeal",
		type: "n",
		mean: "sự hấp dẫn"
	},
	{
		words: "classify | digest | distribute | sort",
		casual: "sort",
		type: "v",
		mean: "phân loại"
	},
	{
		words: "important | crucial | significant | vital | essential | considerable",
		casual: "important",
		type: "a",
		mean: "quan trọng, thiết yếu"
	},
	{
		words: "obtain | acquire | have | get",
		casual: "get",
		type: "v",
		mean: "đạt được, lấy được"
	},
	{
		words: "deliberation | consideration",
		casual: "consideration",
		type: "n",
		mean: "sự cân nhắc"
	},
	{
		words: "discrepancy | difference",
		casual: "difference",
		type: "n",
		mean: "sự khác nhau"
	},
	{
		words: "conduct | carry out | perform | do",
		casual: "do",
		type: "v",
		mean: "thực hiện"
	},
	{
		words: "refer | consult | check with",
		casual: "check with",
		type: "v",
		mean: "tham khảo, hỏi ý kiến"
	},
	{
		words: "eastern | western | southern | northern",
		casual: "eastern",
		type: "a,adv,n",
		mean: "đông tây nam bắc"
	},
	{
		words: "southeast | southwest | northeast | northwest",
		casual: "southeast",
		type: "a",
		mean: "đông nam - tây nam - đông bắc - tây bắc"
	},
	{
		words: "strengthen | boost | enhance | improve",
		casual: "boost",
		type: "v",
		mean: "tăng cường, cải thiện"
	},
	{
		words: "good | great | fine | favorable | fair",
		casual: "great",
		type: "a",
		mean: "tốt, tuyệt"
	},
	{
		words: "car | automobile",
		casual: "car",
		type: "n",
		mean: "ô tô"
	},
	{
		words: "many | multiple | numerous | a lot of",
		casual: "a lot of",
		type: "a",
		mean: "nhiều"
	},
	{
		words: "evil | wicked | cruel | mean",
		casual: "mean",
		type: "a",
		mean: "độc ác, xấu tính"
	},
	{
		words: "appropriate | suitable | right | fit",
		casual: "right",
		type: "a",
		mean: "thích hợp, phù hợp"
	},
	{
		words: "problem | issue | matter",
		casual: "issue",
		type: "n",
		mean: "vấn đề"
	},
	{
		words: "exciting | dramatic | thrilling",
		casual: "exciting",
		type: "a",
		mean: "phấn khởi, thú vị"
	},
	{
		words: "adjust | regulate",
		casual: "adjust",
		type: "v",
		mean: "điều chỉnh"
	},
	{
		words: "solve | resolve | tackle | fix",
		casual: "fix",
		type: "v",
		mean: "giải quyết"
	},
	{
		words: "overweight | obese",
		casual: "overweight",
		type: "a",
		mean: "thừa cân, béo phì"
	},
	{
		words: "increasingly | more and more",
		casual: "more and more",
		type: "adv",
		mean: "ngày càng tăng"
	},
	{
		words: "raw | uncooked",
		casual: "raw",
		type: "a",
		mean: "thô, chưa nấu chín"
	},
	{
		words: "clothes | clothing | apparel | garment | outfit",
		casual: "clothes",
		type: "n",
		mean: "quần áo, trang phục"
	},
	{
		words: "quite | pretty | fairly | a bit of | rather",
		casual: "pretty",
		type: "adv",
		mean: "khá"
	},
	{
		words: "abroad | overseas",
		casual: "overseas",
		type: "adv,a",
		mean: "ở nước ngoài"
	},
	{
		words: "teenager | youth | teen",
		casual: "teenager",
		type: "n",
		mean: "thanh thiếu niên"
	},
	{
		words: "responsibility | obligation",
		casual: "responsibility",
		type: "n",
		mean: "trách nhiệm"
	},
	{
		words: "ignore | put aside | neglect | overlook",
		casual: "ignore",
		type: "v",
		mean: "bỏ qua, lờ đi"
	},
	{
		words: "recommend | suggest | propose",
		casual: "suggest",
		type: "v",
		mean: "gợi ý, đề xuất"
	},
	{
		words: "appraise | judge | evaluate",
		casual: "judge",
		type: "v",
		mean: "đánh giá"
	},
	{
		words: "appearance | emergence",
		casual: "appearance",
		type: "n",
		mean: "sự xuất hiện"
	},
	{
		words: "disappear | vanish",
		casual: "disappear",
		type: "v",
		mean: "biến mất"
	},
	{
		words: "get rid of | eliminate",
		casual: "get rid of",
		type: "v",
		mean: "loại bỏ"
	},
	{
		words: "favorite | preference | first choice",
		casual: "favorite",
		type: "n,a",
		mean: "ưa thích"
	},
	{
		words: "principal | headmaster",
		casual: "principal",
		type: "n",
		mean: "hiệu trưởng"
	},
	{
		words: "wholesome | healthy",
		casual: "healthy",
		type: "a",
		mean: "lành mạnh"
	},
	{
		words: "personnel | staff | employees",
		casual: "staff",
		type: "n",
		mean: "nhân viên"
	},
	{
		words: "disease | illness | sickness",
		casual: "illness",
		type: "n",
		mean: "bệnh"
	},
	{
		words: "expert | specialist",
		casual: "expert",
		type: "n",
		mean: "chuyên gia"
	},
	{
		words: "obvious | apparent | clear | vivid",
		casual: "clear",
		type: "a",
		mean: "rõ ràng, sống động"
	},
	{
		words: "portion | serving",
		casual: "portion",
		type: "n",
		mean: "phần, khẩu phần"
	},
	{
		words: "common | universal | prevalent",
		casual: "common",
		type: "a",
		mean: "phổ biến"
	},
	{
		words: "abundant | ample | plentiful | plenty of",
		casual: "plenty of",
		type: "a",
		mean: "dồi dào, nhiều"
	},
	{
		words: "happy | joyful | cheerful",
		casual: "happy",
		type: "a",
		mean: "vui vẻ, hạnh phúc"
	},
	{
		words: "sad | unhappy | sorrowful",
		casual: "sad",
		type: "a",
		mean: "buồn"
	},
	{
		words: "tiny | petite | small | little",
		casual: "small",
		type: "a",
		mean: "bé, nhỏ"
	},
	{
		words: "quick | speedy | rapid | fast",
		casual: "fast",
		type: "a",
		mean: "nhanh"
	},
	{
		words: "slow | sluggish | leisurely | unhurried",
		casual: "slow",
		type: "a",
		mean: "chậm"
	},
	{
		words: "smart | intelligent | clever | bright",
		casual: "smart",
		type: "a",
		mean: "thông minh"
	},
	{
		words: "dumb | stupid | foolish | ignorant",
		casual: "stupid",
		type: "a",
		mean: "ngốc nghếch, thiếu hiểu biết"
	},
	{
		words: "rich | wealthy | affluent | prosperous",
		casual: "rich",
		type: "a",
		mean: "giàu có"
	},
	{
		words: "poor | needy | broke",
		casual: "poor",
		type: "a",
		mean: "nghèo"
	},
	{
		words: "beautiful | gorgeous | stunning | attractive | pretty",
		casual: "pretty",
		type: "a",
		mean: "xinh đẹp"
	},
	{
		words: "friend | buddy | pal",
		casual: "buddy",
		type: "n",
		mean: "bạn bè"
	},
	{
		words: "vivid | vibrant | lively",
		casual: "lively",
		type: "a",
		mean: "sống động, sôi nổi"
	},
	{
		words: "various | different | several",
		casual: "different",
		type: "a",
		mean: "khác nhau"
	},
	{
		words: "pursue | chase",
		casual: "chase",
		type: "v",
		mean: "theo đuổi"
	},
	{
		words: "major | main | primary | significant",
		casual: "main",
		type: "a",
		mean: "chính, chủ yếu"
	},
	{
		words: "find | seek | look for",
		casual: "look for",
		type: "v",
		mean: "tìm kiếm"
	},
	{
		words: "accurate | precise | exact | correct",
		casual: "exact",
		type: "a",
		mean: "chính xác, đúng"
	},
	{
		words: "vague | hazy | unclear",
		casual: "unclear",
		type: "a",
		mean: "không rõ ràng, mơ hồ"
	},
	{
		words: "top | peak | summit",
		casual: "top",
		type: "n",
		mean: "đỉnh"
	},
	{
		words: "conservation | preservation",
		casual: "preservation",
		type: "n",
		mean: "sự bảo tồn"
	},
	{
		words: "competitor | rival | opponent",
		casual: "competitor",
		type: "n",
		mean: "đối thủ"
	},
	{
		words: "blame | condemn",
		casual: "blame",
		type: "v",
		mean: "đổ lỗi"
	},
	{
		words: "opinion | perspective | standpoint | view",
		casual: "opinion",
		type: "n",
		mean: "quan điểm, góc nhìn"
	},
	{
		words: "fame | prestige | reputation",
		casual: "reputation",
		type: "n",
		mean: "danh tiếng"
	},
	{
		words: "build | erect | establish",
		casual: "build",
		type: "v",
		mean: "xây dựng"
	},
	{
		words: "big | large | massive | huge",
		casual: "big",
		type: "a",
		mean: "to lớn"
	},
	{
		words: "forever | perpetual",
		casual: "forever",
		type: "adv,a",
		mean: "mãi mãi"
	},
	{
		words: "irritate | annoy | upset",
		casual: "annoy",
		type: "v",
		mean: "làm phiền, làm khó chịu"
	},
	{
		words: "ever since | since then",
		casual: "ever since",
		type: "adv",
		mean: "từ đó trở đi"
	},
	{
		words: "definitely | certainly | surely",
		casual: "definitely",
		type: "adv",
		mean: "chắc chắn"
	},
	{
		words: "outgoing | extrovert",
		casual: "outgoing",
		type: "a,n",
		mean: "hướng ngoại"
	},
	{
		words: "precisely | exactly | accurately | correctly | strictly",
		casual: "exactly",
		type: "adv",
		mean: "chính xác, đúng đắn"
	},
	{
		words: "completely | totally | absolutely | utterly",
		casual: "totally",
		type: "adv",
		mean: "hoàn toàn, tuyệt đối"
	},
	{
		words: "near | close | nearby | adjacent",
		casual: "near",
		type: "prep,adv,a",
		mean: "gần, lân cận"
	},
	{
		words: "underneath | under | beneath | below | downstairs",
		casual: "under",
		type: "prep,adv",
		mean: "ở dưới, bên dưới"
	},
	{
		words: "appointment | engagement | meeting",
		casual: "meeting",
		type: "n",
		mean: "cuộc hẹn, cuộc gặp"
	},
	{
		words: "cabinet | cupboard | locker",
		casual: "cabinet",
		type: "n",
		mean: "tủ có cánh mở + kệ"
	},
	{
		words: "service | assistance | assist | support | aid | help",
		casual: "help",
		type: "n, v",
		mean: "sự giúp đỡ, hỗ trợ"
	},
	{
		words: "purchase | buy | acquire | obtain",
		casual: "buy",
		type: "v",
		mean: "mua"
	},
	{
		words: "choose | pick | select",
		casual: "pick",
		type: "v",
		mean: "chọn lựa"
	},
	{
		words: "repair | mend | fix",
		casual: "fix",
		type: "v",
		mean: "sửa chữa"
	},
	{
		words: "keep | retain | hold on to",
		casual: "keep",
		type: "v",
		mean: "giữ lại, duy trì"
	},
	{
		words: "Extroverted | outgoing | sociable",
		casual: "outgoing, sociable",
		type: "a",
		mean: "hướng ngoại"
	},
	{
		words: "leave | depart | take off",
		casual: "leave",
		type: "v",
		mean: "rời đi, khởi hành"
	},
	{
		words: "show | display | demonstrate",
		casual: "show",
		type: "v",
		mean: "cho thấy, trưng bày"
	},
	{
		words: "express | convey | communicate",
		casual: "express",
		type: "v",
		mean: "biểu đạt, làm rõ"
	},
	{
		words: "tell | inform | notify",
		casual: "tell",
		type: "v",
		mean: "nói, kể, thông báo"
	},
	{
		words: "job | occupation | work | profession | career",
		casual: "job",
		type: "n",
		mean: "công việc, nghề nghiệp"
	},
	{
		words: "funny | humorous | amusing | comical | hilarious",
		casual: "funny",
		type: "a",
		mean: "hài hước, buồn cười"
	},
	{
		words: "kid | child",
		casual: "kid",
		type: "n",
		mean: "đứa trẻ, trẻ em"
	},
	{
		words: "option | choice",
		casual: "choice",
		type: "n",
		mean: "sự lựa chọn"
	},
	{
		words: "mistake | error",
		casual: "mistake",
		type: "n",
		mean: "lỗi lầm, sai sót"
	},
	{
		words: "weird | strange | odd",
		casual: "weird",
		type: "a",
		mean: "kỳ lạ, khác thường"
	},
	{
		words: "tired | exhausted | beat",
		casual: "tired",
		type: "a",
		mean: "mệt mỏi, kiệt sức"
	},
	// Bổ sung từ ảnh
	{
		words: "begin | start",
		casual: "start",
		type: "v",
		mean: "bắt đầu"
	},
	{
		words: "brave | courageous | bold",
		casual: "brave",
		type: "a",
		mean: "dũng cảm"
	},
	{
		words: "easy | simple",
		casual: "easy",
		type: "a",
		mean: "dễ dàng, đơn giản"
	},
	{
		words: "calm | peaceful",
		casual: "calm",
		type: "a",
		mean: "bình tĩnh, yên bình"
	},
	{
		words: "true | real",
		casual: "real",
		type: "a",
		mean: "thật, đúng sự thật"
	},
	{
		words: "wrong | incorrect",
		casual: "wrong",
		type: "a",
		mean: "sai"
	},
	{
		words: "end | finish | complete",
		casual: "finish",
		type: "v",
		mean: "kết thúc, hoàn thành"
	},
	{
		words: "famous | well-known | popular",
		casual: "famous",
		type: "a",
		mean: "nổi tiếng"
	},
	{
		words: "sick | ill",
		casual: "sick",
		type: "a",
		mean: "ốm, bệnh"
	},
	{
		words: "ancient | old",
		casual: "old",
		type: "a",
		mean: "cổ xưa, cũ"
	},
	{
		words: "bright | shining",
		casual: "bright",
		type: "a",
		mean: "sáng, rực rỡ"
	},
	{
		words: "silent | quiet",
		casual: "quiet",
		type: "a",
		mean: "yên tĩnh, im lặng"
	},
	{
		words: "think | consider",
		casual: "think",
		type: "v",
		mean: "nghĩ, cân nhắc"
	},
	{
		words: "want | desire",
		casual: "want",
		type: "v",
		mean: "muốn, mong muốn"
	},
	{
		words: "try | attempt",
		casual: "try",
		type: "v",
		mean: "cố gắng, thử"
	},
	{
		words: "live | reside",
		casual: "live",
		type: "v",
		mean: "sống, cư trú"
	},
	{
		words: "die | pass away",
		casual: "die",
		type: "v",
		mean: "mất, qua đời"
	},
	{
		words: "need | require | demand",
		casual: "need",
		type: "v",
		mean: "cần, yêu cầu"
	},
	{
		words: "answer | reply",
		casual: "answer",
		type: "v",
		mean: "trả lời, hồi âm"
	},
	{
		words: "meet | encounter",
		casual: "meet",
		type: "v",
		mean: "gặp, tình cờ gặp"
	},
	{
		words: "enjoy | like | love | be fond of | be keen on | savor | relish",
		casual: "like | love",
		type: "v",
		mean: "thích, trân trọng"
	},
	{
		words: "grateful for | appreciate | thankful for | value | recognize | acknowledge",
		casual: "grateful for | appreciate",
		type: "v",
		mean: "biết ơn, trân trọng"
	},
	{
		words: "remember | recall",
		casual: "remember",
		type: "v",
		mean: "nhớ, gợi lại"
	},
	{
		words: "obey | follow",
		casual: "follow",
		type: "v",
		mean: "tuân theo, làm theo"
	},
	{
		words: "permit | allow",
		casual: "allow",
		type: "v",
		mean: "cho phép"
	},
	{
		words: "reveal | disclose",
		casual: "reveal",
		type: "v",
		mean: "tiết lộ"
	},
	{
		words: "expand | enlarge | increase",
		casual: "increase",
		type: "v",
		mean: "mở rộng, tăng lên"
	},
	{
		words: "reduce | decrease",
		casual: "decrease",
		type: "v",
		mean: "giảm, cắt giảm"
	},
	{
		words: "protect | defend",
		casual: "protect",
		type: "v",
		mean: "bảo vệ"
	},
	{
		words: "quit | resign",
		casual: "quit",
		type: "v",
		mean: "nghỉ, từ chức"
	},
	{
		words: "collect | gather",
		casual: "gather",
		type: "v",
		mean: "thu thập, gom lại"
	},
	{
		words: "include | contain",
		casual: "include",
		type: "v",
		mean: "bao gồm, chứa đựng"
	},
	{
		words: "explain | clarify",
		casual: "explain",
		type: "v",
		mean: "giải thích, làm rõ"
	},
	{
		words: "predict | forecast",
		casual: "predict",
		type: "v",
		mean: "dự đoán"
	},
	{
		words: "result | outcome",
		casual: "result",
		type: "n",
		mean: "kết quả"
	},
	{
		words: "sincere | genuine",
		casual: "sincere",
		type: "a",
		mean: "chân thành, thật lòng"
	},
	{
		words: "honest | frank | truthful",
		casual: "honest",
		type: "a",
		mean: "thành thật, thẳng thắn"
	},
	{
		words: "active | energetic",
		casual: "active",
		type: "a",
		mean: "năng động, tràn đầy năng lượng"
	},
	{
		words: "dull | boring",
		casual: "boring",
		type: "a",
		mean: "nhàm chán"
	},
	{
		words: "generous | kind",
		casual: "kind",
		type: "a",
		mean: "tốt bụng, hào phóng"
	},
	{
		words: "serious",
		casual: "serious",
		type: "a",
		mean: "nghiêm túc, nghiêm trọng"
	},
	{
		words: "polite | courteous",
		casual: "polite",
		type: "a",
		mean: "lịch sự"
	},
	{
		words: "rare | uncommon",
		casual: "rare",
		type: "a",
		mean: "hiếm"
	},
	{
		words: "afraid | scared",
		casual: "scared",
		type: "a",
		mean: "sợ hãi"
	},
	{
		words: "hide | conceal",
		casual: "hide",
		type: "v",
		mean: "giấu, che giấu"
	},
	{
		words: "accept | receive",
		casual: "accept",
		type: "v",
		mean: "chấp nhận, nhận"
	},
	{
		words: "discuss | debate",
		casual: "discuss",
		type: "v",
		mean: "thảo luận, tranh luận"
	},
	{
		words: "rescue | save",
		casual: "save",
		type: "v",
		mean: "cứu"
	},
	{
		words: "worry | be concerned",
		casual: "worry",
		type: "v",
		mean: "lo lắng"
	},
	{
		words: "benefit | advantage",
		casual: "benefit",
		type: "n",
		mean: "lợi ích, thuận lợi"
	},
	{
		words: "chance | opportunity",
		casual: "chance",
		type: "n",
		mean: "cơ hội"
	},
	{
		words: "reliable | trustworthy",
		casual: "reliable",
		type: "a",
		mean: "đáng tin cậy"
	},
	{
		words: "thank | appreciate",
		casual: "appreciate",
		type: "v | n,v",
		mean: "cảm ơn, cảm kích"
	},
	{
		words: "creative | imaginative",
		casual: "creative",
		pron: "/kriˈeɪtɪv/ | /ɪˈmædʒɪnətɪv/",
		type: "a",
		mean: "sáng tạo, giàu trí tưởng tượng"
	}
	,
	{ words: "very happy | thrilled", casual: "", type: "a", mean: "vui sướng, phấn khích tột độ", title: "Feeling" },
	{ words: "very important | crucial", casual: "", type: "a", mean: "quan trọng, then chốt", title: "Feeling" },
	{ words: "very tired | exhausted", casual: "", type: "a", mean: "kiệt sức, rả rời", title: "Feeling" },
	{ words: "very easy | effortless", casual: "", type: "a", mean: "dễ dàng", title: "Feeling" },
	{ words: "very hungry | starving", casual: "", type: "a", mean: "đói meo, đói lả", title: "Feeling" },
	{ words: "very cold | freezing", casual: "", type: "a", mean: "cóng, rét", title: "Feeling" },
	{ words: "very worried | anxious", casual: "", type: "a", mean: "bồn chồn, bất an", title: "Feeling" },
	{ words: "very dangerous | perilous", casual: "", type: "a", mean: "Rất nguy hiểm, đầy hiểm họa", title: "Feeling" },
	{ words: "very busy | swamped", casual: "", type: "a", mean: "Ngập đầu, bận tối mắt mũi", title: "Feeling" },
	{ words: "very beautiful | stunning", casual: "", type: "a", mean: "tuyệt đẹp", title: "Feeling" },
	{ words: "very angry | furious", casual: "", type: "a", mean: "giận sôi máu, nổi điên", title: "Feeling" },
	{ words: "very expensive | exorbitant", casual: "", type: "a", mean: "đắt cắt cổ", title: "Feeling" },
	{ words: "very scared | terrified", casual: "", type: "a", mean: "kinh hãi", title: "Feeling" },
	{ words: "very interesting | fascinating", casual: "", type: "a", mean: "cuốn hút, hấp dẫn kỳ lạ", title: "Feeling" },
	{ words: "very good | excellent", casual: "", type: "a", mean: "xuất sắc", title: "Feeling" },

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

// Cac nhom synonym se duoc tach thanh word entry de gop vao topic tuong ung
// (title; nhom khong co title se vao topic "?"). Tranh lap lai tung word trong file category.
function GetSynonymCategoryWords() {
	const rows = []
	for (var i = 0; i < SynonymData.length; i++) {
		const item = SynonymData[i] || {}
		const title = String(item.title || item.category_name || '?').trim() || '?'
		const words = String(item.words || '').split('|')
		const prons = String(item.pron || '').split('|')
		const rawType = String(item.type || '').trim()
		const types = rawType.indexOf('|') >= 0 ? rawType.split('|') : null
		for (var j = 0; j < words.length; j++) {
			const word = StripSynonymIpa(words[j])
			if (!word) continue
			rows.push({
				word: word,
				type: types ? String(types[j] || '').trim() : rawType,
				examples: [],
				pron: String(prons[j] || '').trim(),
				meaning: String(item.mean || '').trim(),
				title: title
			})
		}
	}
	return rows
}

function CasualBadgeHtml() {
	return '<span class="casual-badge" title="Từ thông dụng / thân mật" aria-label="Từ thông dụng / thân mật"><i class="fa fa-comments-o" aria-hidden="true"></i></span>'
}

function CasualWordsOf(item) {
	const raw = item && item.casual
	const values = Array.isArray(raw) ? raw : [raw]
	return values.reduce((words, value) => words.concat(
		String(value == null ? '' : value).split(/[|,]/).map(e => e.trim()).filter(Boolean)
	), [])
}

function IsCasualWord(word) {
	const lookup = LookupWordKey(word)
	if (!lookup) return false
	for (var i = 0; i < SynonymData.length; i++) {
		const casualWords = CasualWordsOf(SynonymData[i])
		if (casualWords.some(e => IsSameLookupWord(e, lookup))) return true
	}
	return false
}

function getWordCasualBadge(word) {
	return IsCasualWord(word) ? CasualBadgeHtml() : ''
}

function getWordSynonym(word) {
	const lookup = LookupWordKey(word)
	if (!lookup) return ''
	var arr = []
	var casualWords = []
	for (var i = 0; i < SynonymData.length; i++) {
		let words = SynonymData[i].words;
		if (IsExisted(words, lookup)) {
			casualWords = CasualWordsOf(SynonymData[i])
			arr = words.split('|')
			arr = arr.filter(e => !IsSameLookupWord(e, lookup))
			break
		}
	}
	var rr = arr.map(e => {
		let clean = StripSynonymIpa(e)
		if (casualWords.some(casual => IsSameLookupWord(clean, casual))) {
			return EscapeSynonymHtml(clean) + ' ' + CasualBadgeHtml()
		}
		return EscapeSynonymHtml(clean)
	}).filter(Boolean).join(' · ')
	return rr
}
