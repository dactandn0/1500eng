/**
 * antonymLookup.js
 * Tra cứu nhanh từ đồng nghĩa (synonyms) & trái nghĩa (antonyms) khi touch từ trên phụ đề.
 */

const AntonymData = [
    {
        left: ['rich', 'wealthy', 'affluent'],
        right: ['poor', 'impoverished', 'destitute'],
        mean: 'giàu <-> nghèo'
    },
    {
        left: ['day', 'daytime'],
        right: ['night', 'nighttime'],
        mean: 'ban ngày <-> ban đêm'
    },
    {
        left: ['hot', 'warm', 'boiling'],
        right: ['cold', 'cool', 'freezing'],
        mean: 'nóng <-> lạnh'
    },
    {
        left: ['high', 'tall'],
        right: ['low', 'short'],
        mean: 'cao <-> thấp'
    },
    {
        left: ['open', 'unlock'],
        right: ['close', 'shut', 'lock'],
        mean: 'mở <-> đóng / khóa'
    },
    {
        left: ['early'],
        right: ['late', 'delayed'],
        mean: 'sớm <-> muộn'
    },
    {
        left: ['right', 'correct', 'true'],
        right: ['wrong', 'incorrect', 'false'],
        mean: 'đúng <-> sai'
    },
    {
        left: ['strong', 'powerful', 'tough'],
        right: ['weak', 'fragile', 'feeble'],
        mean: 'mạnh mẽ <-> yếu ớt'
    },
    {
        left: ['alive', 'living'],
        right: ['dead', 'deceased'],
        mean: 'còn sống <-> đã mất'
    },
    {
        left: ['accept', 'approve', 'agree'],
        right: ['reject', 'refuse', 'decline'],
        mean: 'chấp nhận <-> từ chối'
    },
    {
        left: ['honest', 'truthful', 'sincere'],
        right: ['dishonest', 'deceitful', 'lying'],
        mean: 'trung thực <-> dối trá'
    },
    {
        left: ['kind', 'generous', 'nice'],
        right: ['cruel', 'mean', 'harsh'],
        mean: 'tốt bụng <-> độc ác / khắc nghiệt'
    },
    {
        left: ['success', 'victory', 'achievement'],
        right: ['failure', 'defeat', 'loss'],
        mean: 'thành công <-> thất bại'
    },
    {
        left: ['win', 'beat', 'triumph'],
        right: ['lose', 'fail'],
        mean: 'thắng <-> thua'
    },
    {
        left: ['give', 'offer', 'provide'],
        right: ['take', 'receive', 'grab'],
        mean: 'cho / đưa <-> nhận / lấy'
    },
    {
        left: ['positive', 'optimistic', 'confident'],
        right: ['negative', 'pessimistic', 'doubtful'],
        mean: 'tích cực <-> tiêu cực'
    },
    {
        left: ['safe', 'secure', 'protected'],
        right: ['dangerous', 'risky', 'hazardous'],
        mean: 'an toàn <-> nguy hiểm'
    },
    {
        left: ['full', 'packed', 'crowded'],
        right: ['empty', 'vacant', 'hollow'],
        mean: 'đầy / đông <-> trống / rỗng'
    },
    {
        left: ['near', 'close', 'nearby'],
        right: ['far', 'distant', 'remote'],
        mean: 'gần <-> xa'
    },
    {
        left: ['hard', 'difficult', 'tough'],
        right: ['easy', 'simple', 'effortless'],
        mean: 'khó <-> dễ'
    },
    {
        left: ['old', 'ancient', 'aged'],
        right: ['new', 'modern', 'fresh'],
        mean: 'cũ / cổ xưa <-> mới / hiện đại'
    },
    {
        left: ['love', 'adore'],
        right: ['hate', 'detest'],
        mean: 'yêu <-> ghét'
    },
    {
        left: ['sit', 'be seated'],
        right: ['stand', 'stand up'],
        mean: 'ngồi <-> đứng'
    },
    {
        left: ['forgive', 'pardon'],
        right: ['blame', 'fault'],
        mean: 'tha thứ <-> đổ lỗi'
    },
    {
        left: ['calm', 'relaxed', 'composed'],
        right: ['angry', 'mad', 'furious'],
        mean: 'bình tĩnh <-> tức giận'
    },
    {
        left: ['allow', 'permit', 'let'],
        right: ['forbid', 'ban', 'prohibit', 'prevent'],
        mean: 'cho phép <-> cấm / ngăn cản'
    },
    {
        left: ['deep'],
        right: ['shallow'],
        mean: 'sâu <-> nông / cạn'
    },
    {
        left: ['gain', 'earn', 'acquire'],
        right: ['lose', 'miss'],
        mean: 'đạt được / thu được <-> mất'
    },
    {
        left: ['inside', 'indoor', 'within'],
        right: ['outside', 'outdoor'],
        mean: 'bên trong <-> bên ngoài'
    },
    {
        left: ['add', 'include'],
        right: ['subtract', 'remove', 'exclude'],
        mean: 'thêm / cộng <-> bớt / trừ / loại bỏ'
    },
    {
        left: ['major', 'main', 'primary'],
        right: ['minor', 'secondary'],
        mean: 'chính / lớn <-> phụ / nhỏ'
    },
    {
        left: ['advance', 'move forward', 'progress'],
        right: ['retreat', 'pull back'],
        mean: 'tiến lên <-> rút lui'
    },
    {
        left: ['clean', 'tidy', 'spotless'],
        right: ['dirty', 'filthy', 'messy'],
        mean: 'sạch sẽ <-> bẩn thỉu'
    },
    {
        left: ['bright', 'sunny', 'vivid'],
        right: ['dark', 'dim', 'dull'],
        mean: 'sáng / rực rỡ <-> tối / xỉn màu'
    },
    {
        left: ['fresh', 'new', 'crisp'],
        right: ['stale', 'old', 'spoiled'],
        mean: 'tươi / mới <-> ôi thiu / cũ'
    },
    {
        left: ['young', 'youthful'],
        right: ['old', 'elderly', 'aged'],
        mean: 'trẻ <-> già / cũ'
    },
    {
        left: ['known', 'familiar', 'well-known'],
        right: ['unknown', 'unfamiliar', 'obscure'],
        mean: 'được biết đến <-> chưa rõ / lạ'
    },
    {
        left: ['agree', 'concur'],
        right: ['disagree', 'object'],
        mean: 'đồng ý <-> không đồng ý'
    },
    {
        left: ['pure', 'clean', 'unadulterated'],
        right: ['impure', 'contaminated', 'tainted'],
        mean: 'tinh khiết / nguyên chất <-> lẫn tạp chất'
    },
    {
        left: ['hard', 'firm', 'solid'],
        right: ['soft', 'tender'],
        mean: 'cứng <-> mềm'
    },
    {
        left: ['wide', 'broad', 'spacious'],
        right: ['narrow', 'tight', 'cramped'],
        mean: 'rộng <-> hẹp'
    },
    {
        left: ['fair', 'just', 'impartial'],
        right: ['unfair', 'unjust', 'biased'],
        mean: 'công bằng <-> bất công'
    },
    {
        left: ['arrive', 'show up', 'get in'],
        right: ['depart', 'leave', 'head out'],
        mean: 'đến / tới <-> khởi hành / rời đi'
    },
    {
        left: ['complete', 'finished', 'whole'],
        right: ['incomplete', 'unfinished', 'partial'],
        mean: 'hoàn chỉnh / xong <-> chưa hoàn chỉnh'
    },
    {
        left: ['natural', 'organic', 'real'],
        right: ['artificial', 'synthetic', 'fake'],
        mean: 'tự nhiên <-> nhân tạo'
    },
    {
        left: ['build', 'construct', 'create'],
        right: ['destroy', 'demolish', 'ruin'],
        mean: 'xây dựng <-> phá hủy'
    },
    {
        left: ['harsh', 'rough', 'severe'],
        right: ['gentle', 'mild', 'tender'],
        mean: 'khắc nghiệt / thô bạo <-> nhẹ nhàng / dịu dàng'
    },
    {
        left: ['cheap', 'inexpensive', 'affordable'],
        right: ['expensive', 'costly', 'pricey'],
        mean: 'rẻ <-> đắt'
    },
    {
        left: ['equal', 'even', 'identical'],
        right: ['unequal', 'uneven'],
        mean: 'bằng nhau / ngang bằng <-> không bằng nhau'
    },
    {
        left: ['loud', 'noisy'],
        right: ['quiet', 'silent', 'hushed'],
        mean: 'ồn ào / to tiếng <-> yên tĩnh / im lặng'
    },
    {
        left: ['visible', 'noticeable', 'clear'],
        right: ['invisible', 'hidden', 'unseen'],
        mean: 'nhìn thấy được <-> vô hình / bị giấu'
    },
    {
        left: ['present', 'here', 'attending'],
        right: ['absent', 'away', 'missing'],
        mean: 'có mặt <-> vắng mặt'
    },
    {
        left: ['brave', 'courageous', 'bold'],
        right: ['cowardly', 'fearful', 'timid'],
        mean: 'dũng cảm <-> hèn nhát / nhút nhát'
    },
    {
        left: ['rise', 'go up', 'climb'],
        right: ['fall', 'drop', 'go down'],
        mean: 'tăng / mọc <-> giảm / lặn'
    },
    {
        left: ['increase', 'grow', 'raise'],
        right: ['decrease', 'shrink', 'drop'],
        mean: 'tăng lên <-> giảm xuống'
    },
    {
        left: ['approve', 'endorse', 'okay'],
        right: ['disapprove', 'oppose'],
        mean: 'chấp thuận / tán thành <-> không tán thành'
    },
    {
        left: ['public', 'open', 'shared'],
        right: ['private', 'personal', 'confidential'],
        mean: 'công khai / chung <-> riêng tư'
    },
    {
        left: ['past', 'former', 'previous'],
        right: ['future', 'upcoming', 'ahead'],
        mean: 'quá khứ <-> tương lai'
    },
    {
        left: ['patient', 'tolerant'],
        right: ['impatient', 'restless'],
        mean: 'kiên nhẫn <-> thiếu kiên nhẫn'
    },
    {
        left: ['simple', 'easy', 'straightforward'],
        right: ['complex', 'complicated', 'intricate'],
        mean: 'đơn giản <-> phức tạp'
    },
    {
        left: ['peace', 'harmony', 'calm'],
        right: ['conflict', 'war', 'clash'],
        mean: 'hòa bình / yên bình <-> xung đột'
    },
    {
        left: ['loyal', 'faithful', 'devoted'],
        right: ['disloyal', 'unfaithful', 'treacherous'],
        mean: 'trung thành <-> bất trung'
    }
];

/**
 * Tạo danh sách các dạng từ ứng viên để fallback khi từ trên HTML là số nhiều hoặc chia thì.
 * Ví dụ: "packed" -> ["packed", "pack"], "dies" -> ["dies", "die", "dy"]
 */
function getCandidateForms(rawWord) {
    const w = String(rawWord || '').toLowerCase().trim();
    if (!w) return [];

    const candidates = new Set([w]);

    if (w.endsWith('ies') && w.length > 3) {
        candidates.add(w.slice(0, -3) + 'y');
    }
    if (w.endsWith('ves') && w.length > 3) {
        candidates.add(w.slice(0, -3) + 'f');
        candidates.add(w.slice(0, -3) + 'fe');
    }
    if (w.endsWith('es') && w.length > 2) {
        candidates.add(w.slice(0, -2));
    }
    if (w.endsWith('s') && !w.endsWith('ss') && w.length > 1) {
        candidates.add(w.slice(0, -1));
    }
    if (w.endsWith('ed') && w.length > 2) {
        candidates.add(w.slice(0, -2)); // packed -> pack
        candidates.add(w.slice(0, -1)); // closed -> close
        if (w.endsWith('ied') && w.length > 3) {
            candidates.add(w.slice(0, -3) + 'y'); // tried -> try
        }
        // Gấp đôi phụ âm cuối: stopped -> stop, planned -> plan
        const stem = w.slice(0, -2);
        if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
            candidates.add(stem.slice(0, -1));
        }
    }
    if (w.endsWith('ing') && w.length > 3) {
        const stem = w.slice(0, -3);
        candidates.add(stem); // closing -> clos (ít gặp), winning -> winn
        candidates.add(stem + 'e'); // closing -> close, living -> live
        if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
            candidates.add(stem.slice(0, -1)); // winning -> win
        }
    }

    return Array.from(candidates);
}

/**
 * Xây dựng Map index để tra cứu O(1).
 * Mỗi key trỏ tới mảng các nhóm { matchedAs, synonyms, antonyms, mean }.
 */
function buildAntonymIndex(data = AntonymData) {
    const index = new Map();

    const addToIndex = (word, synonyms, antonyms, mean) => {
        const key = String(word || '').toLowerCase().trim();
        if (!key) return;

        if (!index.has(key)) {
            index.set(key, []);
        }

        const list = index.get(key);
        const syns = synonyms.filter(w => String(w).toLowerCase().trim() !== key);
        const ants = [...antonyms];

        // Tránh thêm trùng hoàn toàn cùng 1 nhóm
        const exists = list.some(
            entry =>
                entry.synonyms.join('|') === syns.join('|') &&
                entry.antonyms.join('|') === ants.join('|')
        );
        if (!exists) {
            list.push({
                synonyms: syns,
                antonyms: ants,
                mean: mean || ''
            });
        }
    };

    for (const item of data) {
        const left = Array.isArray(item.left) ? item.left : [];
        const right = Array.isArray(item.right) ? item.right : [];

        for (const w of left) {
            addToIndex(w, left, right, item.mean);
        }
        for (const w of right) {
            addToIndex(w, right, left, item.mean);
        }
    }

    return index;
}

const AntonymIndex = buildAntonymIndex(AntonymData);

/**
 * Tra cứu quan hệ từ cho từ người dùng vừa touch.
 * Trả về mảng các kết quả khớp hoặc null nếu không có trong data.
 */
function getWordRelation(word, index = AntonymIndex) {
    const candidates = getCandidateForms(word);
    for (const form of candidates) {
        if (index.has(form)) {
            return index.get(form).map(entry => ({
                word: String(word || '').trim(),
                matchedForm: form,
                synonyms: entry.synonyms,
                antonyms: entry.antonyms,
                mean: entry.mean
            }));
        }
    }
    return null;
}

/**
 * Định dạng nội dung toast khi touch vào từ.
 * Ví dụ touch "full" (nhãn "Antonyms" do toast thêm vào):
 * empty, vacant, hollow
 * đầy / đông <-> trống / rỗng
 */
function formatAntonymToastText(word, index = AntonymIndex) {
    const results = getWordRelation(word, index);
    if (!results || !results.length) return '';

    return results
        .map(res => {
            const lines = [];
            if (res.antonyms && res.antonyms.length) {
                lines.push(res.antonyms.join(', '));
            }
            if (res.mean) {
                lines.push(res.mean);
            }
            return lines.join('\n');
        })
        .join('\n\n');
}

/**
 * Hàm gọi khi touch từ trên phụ đề:
 * - Tự động nối với toast hiện có của dự án nếu truyền `showToastFn`
 * - Mặc định trả về text để bạn tự hiển thị
 */
function handleTouchAntonym(word, showToastFn) {
    const msg = formatAntonymToastText(word);
    if (!msg) return null;

    if (typeof showToastFn === 'function') {
        showToastFn(msg);
    }
    return msg;
}

// Export hỗ trợ cả trình duyệt (window) và CommonJS / ES module nếu cần
if (typeof window !== 'undefined') {
    window.AntonymData = AntonymData;
    window.buildAntonymIndex = buildAntonymIndex;
    window.AntonymIndex = AntonymIndex;
    window.getWordRelation = getWordRelation;
    window.formatAntonymToastText = formatAntonymToastText;
    window.handleTouchAntonym = handleTouchAntonym;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AntonymData,
        buildAntonymIndex,
        AntonymIndex,
        getWordRelation,
        formatAntonymToastText,
        handleTouchAntonym
    };
}