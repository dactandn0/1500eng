const kPlaceholderForms = {
    "someone's": ['my', 'your', 'her', 'his', 'its', 'their', 'our'],
    "one's": ['my', 'your', 'her', 'his', 'its', 'their', 'our'],
    "someone": ['me', 'you', 'him', 'her', 'us', 'them'],
    "yourself": ['myself', 'yourself', 'himself', 'herself', 'ourselves', 'themselves']
};

const kVerbForms = {
    be: { base: 'be', v1_present: 'am/is/are', v_ing: 'being', v2_ed: null, v2_irregular: 'was/were', v3: 'been' },    bear: { base: 'bear', v_ing: 'bearing', v2_ed: null, v2_irregular: 'bore', v3: 'borne' },
    boost: { base: 'boost', v_ing: 'boosting', v2_ed: 'boosted', v2_irregular: null, v3: 'boosted' },
    break: { base: 'break', v_ing: 'breaking', v2_ed: null, v2_irregular: 'broke', v3: 'broken' },
    brighten: { base: 'brighten', v_ing: 'brightening', v2_ed: 'brightened', v2_irregular: null, v3: 'brightened' },
    bring: { base: 'bring', v_ing: 'bringing', v2_ed: null, v2_irregular: 'brought', v3: 'brought' },
    broaden: { base: 'broaden', v_ing: 'broadening', v2_ed: 'broadened', v2_irregular: null, v3: 'broadened' },
    build: { base: 'build', v_ing: 'building', v2_ed: null, v2_irregular: 'built', v3: 'built' },
    call: { base: 'call', v_ing: 'calling', v2_ed: 'called', v2_irregular: null, v3: 'called' },
    carry: { base: 'carry', v_ing: 'carrying', v2_ed: 'carried', v2_irregular: null, v3: 'carried' },
    catch: { base: 'catch', v_ing: 'catching', v2_ed: null, v2_irregular: 'caught', v3: 'caught' },
    cease: { base: 'cease', v_ing: 'ceasing', v2_ed: 'ceased', v2_irregular: null, v3: 'ceased' },
    chair: { base: 'chair', v_ing: 'chairing', v2_ed: 'chaired', v2_irregular: null, v3: 'chaired' },
    change: { base: 'change', v_ing: 'changing', v2_ed: 'changed', v2_irregular: null, v3: 'changed' },
    charge: { base: 'charge', v_ing: 'charging', v2_ed: 'charged', v2_irregular: null, v3: 'charged' },
    cheer: { base: 'cheer', v_ing: 'cheering', v2_ed: 'cheered', v2_irregular: null, v3: 'cheered' },
    clear: { base: 'clear', v_ing: 'clearing', v2_ed: 'cleared', v2_irregular: null, v3: 'cleared' },
    close: { base: 'close', v_ing: 'closing', v2_ed: 'closed', v2_irregular: null, v3: 'closed' },
    come: { base: 'come', v_ing: 'coming', v2_ed: null, v2_irregular: 'came', v3: 'come' },
    cost: { base: 'cost', v_ing: 'costing', v2_ed: null, v2_irregular: 'cost', v3: 'cost' },
    deal: { base: 'deal', v_ing: 'dealing', v2_ed: null, v2_irregular: 'dealt', v3: 'dealt' },
    develop: { base: 'develop', v_ing: 'developing', v2_ed: 'developed', v2_irregular: null, v3: 'developed' },
    dismiss: { base: 'dismiss', v_ing: 'dismissing', v2_ed: 'dismissed', v2_irregular: null, v3: 'dismissed' },
    do: { base: 'do', v_ing: 'doing', v2_ed: null, v2_irregular: 'did', v3: 'done' },
    draw: { base: 'draw', v_ing: 'drawing', v2_ed: null, v2_irregular: 'drew', v3: 'drawn' },
    earn: { base: 'earn', v_ing: 'earning', v2_ed: 'earned', v2_irregular: null, v3: 'earned' },
    explore: { base: 'explore', v_ing: 'exploring', v2_ed: 'explored', v2_irregular: null, v3: 'explored' },
    face: { base: 'face', v_ing: 'facing', v2_ed: 'faced', v2_irregular: null, v3: 'faced' },
    fall: { base: 'fall', v_ing: 'falling', v2_ed: null, v2_irregular: 'fell', v3: 'fallen' },
    feel: { base: 'feel', v_ing: 'feeling', v2_ed: null, v2_irregular: 'felt', v3: 'felt' },
    finish: { base: 'finish', v_ing: 'finishing', v2_ed: 'finished', v2_irregular: null, v3: 'finished' },
    fly: { base: 'fly', v_ing: 'flying', v2_ed: null, v2_irregular: 'flew', v3: 'flown' },
    follow: { base: 'follow', v_ing: 'following', v2_ed: 'followed', v2_irregular: null, v3: 'followed' },
    gain: { base: 'gain', v_ing: 'gaining', v2_ed: 'gained', v2_irregular: null, v3: 'gained' },
    get: { base: 'get', v_ing: 'getting', v2_ed: null, v2_irregular: 'got', v3: 'got' },
    give: { base: 'give', v_ing: 'giving', v2_ed: null, v2_irregular: 'gave', v3: 'given' },
    go: { base: 'go', v_ing: 'going', v2_ed: null, v2_irregular: 'went', v3: 'gone' },
    grab: { base: 'grab', v_ing: 'grabbing', v2_ed: 'grabbed', v2_irregular: null, v3: 'grabbed' },
    hang: { base: 'hang', v_ing: 'hanging', v2_ed: null, v2_irregular: 'hung', v3: 'hung' },
    have: { base: 'have', v_ing: 'having', v2_ed: null, v2_irregular: 'had', v3: 'had' },
    hit: { base: 'hit', v_ing: 'hitting', v2_ed: null, v2_irregular: 'hit', v3: 'hit' },
    improve: { base: 'improve', v_ing: 'improving', v2_ed: 'improved', v2_irregular: null, v3: 'improved' },
    keep: { base: 'keep', v_ing: 'keeping', v2_ed: 'kept', v2_irregular: null, v3: 'kept' },
    land: { base: 'land', v_ing: 'landing', v2_ed: 'landed', v2_irregular: null, v3: 'landed' },
    launch: { base: 'launch', v_ing: 'launching', v2_ed: 'launched', v2_irregular: null, v3: 'launched' },
    lay: { base: 'lay', v_ing: 'laying', v2_ed: null, v2_irregular: 'laid', v3: 'laid' },
    lead: { base: 'lead', v_ing: 'leading', v2_ed: null, v2_irregular: 'led', v3: 'led' },
    lend: { base: 'lend', v_ing: 'lending', v2_ed: null, v2_irregular: 'lent', v3: 'lent' },
    let: { base: 'let', v_ing: 'letting', v2_ed: null, v2_irregular: 'let', v3: 'let' },
    live: { base: 'live', v_ing: 'living', v2_ed: 'lived', v2_irregular: null, v3: 'lived' },
    look: { base: 'look', v_ing: 'looking', v2_ed: 'looked', v2_irregular: null, v3: 'looked' },
    lose: { base: 'lose', v_ing: 'losing', v2_ed: null, v2_irregular: 'lost', v3: 'lost' },
    maintain: { base: 'maintain', v_ing: 'maintaining', v2_ed: 'maintained', v2_irregular: null, v3: 'maintained' },
    make: { base: 'make', v_ing: 'making', v2_ed: null, v2_irregular: 'made', v3: 'made' },
    meet: { base: 'meet', v_ing: 'meeting', v2_ed: null, v2_irregular: 'met', v3: 'met' },
    overcome: { base: 'overcome', v_ing: 'overcoming', v2_ed: null, v2_irregular: 'overcame', v3: 'overcome' },
    pass: { base: 'pass', v_ing: 'passing', v2_ed: 'passed', v2_irregular: null, v3: 'passed' },
    pay: { base: 'pay', v_ing: 'paying', v2_ed: null, v2_irregular: 'paid', v3: 'paid' },
    pick: { base: 'pick', v_ing: 'picking', v2_ed: 'picked', v2_irregular: null, v3: 'picked' },
    pursue: { base: 'pursue', v_ing: 'pursuing', v2_ed: 'pursued', v2_irregular: null, v3: 'pursued' },
    put: { base: 'put', v_ing: 'putting', v2_ed: null, v2_irregular: 'put', v3: 'put' },
    read: { base: 'read', v_ing: 'reading', v2_ed: null, v2_irregular: 'read', v3: 'read' },
    recharge: { base: 'recharge', v_ing: 'recharging', v2_ed: 'recharged', v2_irregular: null, v3: 'recharged' },
    relieve: { base: 'relieve', v_ing: 'relieving', v2_ed: 'relieved', v2_irregular: null, v3: 'relieved' },
    rely: { base: 'rely', v_ing: 'relying', v2_ed: 'relied', v2_irregular: null, v3: 'relied' },
    resolve: { base: 'resolve', v_ing: 'resolving', v2_ed: 'resolved', v2_irregular: null, v3: 'resolved' },
    roll: { base: 'roll', v_ing: 'rolling', v2_ed: 'rolled', v2_irregular: null, v3: 'rolled' },
    run: { base: 'run', v_ing: 'running', v2_ed: null, v2_irregular: 'ran', v3: 'run' },
    save: { base: 'save', v_ing: 'saving', v2_ed: 'saved', v2_irregular: null, v3: 'saved' },
    set: { base: 'set', v_ing: 'setting', v2_ed: null, v2_irregular: 'set', v3: 'set' },
    share: { base: 'share', v_ing: 'sharing', v2_ed: 'shared', v2_irregular: null, v3: 'shared' },
    skip: { base: 'skip', v_ing: 'skipping', v2_ed: 'skipped', v2_irregular: null, v3: 'skipped' },
    sort: { base: 'sort', v_ing: 'sorting', v2_ed: 'sorted', v2_irregular: null, v3: 'sorted' },
    spend: { base: 'spend', v_ing: 'spending', v2_ed: null, v2_irregular: 'spent', v3: 'spent' },
    stab: { base: 'stab', v_ing: 'stabbing', v2_ed: 'stabbed', v2_irregular: null, v3: 'stabbed' },
    stand: { base: 'stand', v_ing: 'standing', v2_ed: null, v2_irregular: 'stood', v3: 'stood' },
    stay: { base: 'stay', v_ing: 'staying', v2_ed: 'stayed', v2_irregular: null, v3: 'stayed' },
    stick: { base: 'stick', v_ing: 'sticking', v2_ed: null, v2_irregular: 'stuck', v3: 'stuck' },
    strengthen: { base: 'strengthen', v_ing: 'strengthening', v2_ed: 'strengthened', v2_irregular: null, v3: 'strengthened' },
    strike: { base: 'strike', v_ing: 'striking', v2_ed: null, v2_irregular: 'struck', v3: 'struck' },
    switch: { base: 'switch', v_ing: 'switching', v2_ed: 'switched', v2_irregular: null, v3: 'switched' },
    take: { base: 'take', v_ing: 'taking', v2_ed: null, v2_irregular: 'took', v3: 'taken' },
    talk: { base: 'talk', v_ing: 'talking', v2_ed: 'talked', v2_irregular: null, v3: 'talked' },
    tell: { base: 'tell', v_ing: 'telling', v2_ed: null, v2_irregular: 'told', v3: 'told' },
    think: { base: 'think', v_ing: 'thinking', v2_ed: null, v2_irregular: 'thought', v3: 'thought' },
    turn: { base: 'turn', v_ing: 'turning', v2_ed: 'turned', v2_irregular: null, v3: 'turned' },
    waste: { base: 'waste', v_ing: 'wasting', v2_ed: 'wasted', v2_irregular: null, v3: 'wasted' },
    work: { base: 'work', v_ing: 'working', v2_ed: 'worked', v2_irregular: null, v3: 'worked' },
};

// Tim entry trong kVerbForms theo base hoac bat ky dang chia nao (lost -> lose).
// Chi nhan 1 tu, tra null neu khong co.
function Helper_FindVerbInfo(word) {
    const key = String(word == null ? '' : word).trim().toLowerCase();
    if (!key || key.indexOf(' ') !== -1) return null;
    if (typeof kVerbForms === 'undefined' || !kVerbForms) return null;
    if (kVerbForms[key]) return { key: key, info: kVerbForms[key] };
    for (const base in kVerbForms) {
        if (!Object.prototype.hasOwnProperty.call(kVerbForms, base)) continue;
        const info = kVerbForms[base];
        const forms = [info.base, info.v1_present, info.v_ing, info.v2_ed, info.v2_irregular, info.v3];
        for (let i = 0; i < forms.length; i++) {
            const value = String(forms[i] || '').toLowerCase();
            if (!value) continue;
            const parts = value.split('/');
            for (let k = 0; k < parts.length; k++) {
                if (parts[k].trim() === key) return { key: base, info: info };
            }
        }
    }
    return null;
}

// Check 1 tu (ke ca dang chia) trong kVerbForms va tra ve chuoi chia:
// lose/lost -> lose - lost - lost. Tra '' neu khong co trong data.
function Helper_GetVerbFormsFromData(word) {
    const found = Helper_FindVerbInfo(word);
    if (!found) return '';
    const info = found.info;
    const base = String(info.base || found.key).trim();
    const v2 = String(info.v2_irregular || info.v2_ed || '').trim();
    const v3 = String(info.v3 || v2 || '').trim();
    return [base, v2, v3].filter(Boolean).join(' - ');
}

// Tra ve dong tu goc cua 1 dang chia (lost -> lose); '' neu khong co.
function Helper_GetVerbBase(word) {
    const found = Helper_FindVerbInfo(word);
    return found ? String(found.info.base || found.key).trim().toLowerCase() : '';
}

const VOCAB_PHRASAL_VERBS_RAW = {
    title: "Phrasal Verbs",
    color: "#ff009d",
    words: [
        { "word": "roll out", "type": "phr.v", "examples": [], "pron": "/roʊl aʊt/", "meaning": "trình bày, công khai" },
        { "word": "break off", "type": "phr.v", "examples": [], "pron": "/breɪk ˈɒf/", "meaning": "đình chỉ, chấm dứt" },
        { "word": "break up", "type": "phr.v", "examples": [], "pron": "/breɪk ˈʌp/", "meaning": "chấm dứt mối quan hệ (tình cảm)" },
        { "word": "bring back", "type": "phr.v", "examples": [], "pron": "/brɪŋ ˈbæk/", "meaning": "gợi lại, mang trở lại" },
        { "word": "call for", "type": "phr.v", "examples": [], "pron": "/kɔːl fɔːr/", "meaning": "yêu cầu, kêu gọi" },
        { "word": "call off", "type": "phr.v", "examples": [], "pron": "/kɔːl ˈɒf/", "meaning": "hủy bỏ" },
        { "word": "call out", "type": "phr.v", "examples": [], "pron": "/kɔːl ˈaʊt/", "meaning": "chỉ trích, vạch mặt, lên án công khai" },
        { "word": "carry on", "type": "phr.v", "examples": [], "pron": "/ˈkæri ˈɒn/", "meaning": "tiếp tục" },
        { "word": "carry out", "type": "phr.v", "examples": [], "pron": "/ˈkæri ˈaʊt/", "meaning": "thực hiện, làm cho ra kết quả" },
        { "word": "cheer up", "type": "phr.v", "examples": [], "pron": "/tʃɪər ˈʌp/", "meaning": "làm ai đó vui lên, phấn chấn lên" },
        { "word": "clear up", "type": "phr.v", "examples": [], "pron": "/klɪər ˈʌp/", "meaning": "hóa giải, làm sáng tỏ" },
        { "word": "come back", "type": "phr.v", "examples": [], "pron": "/kʌm ˈbæk/", "meaning": "quay lại" },
        { "word": "come to terms with", "type": "phr.v", "examples": [], "pron": "/kʌm tə ˈtɜːmz wɪð/", "meaning": "chấp nhận, quen với điều khó khăn" },
        { "word": "deal with", "type": "phr.v", "examples": [], "pron": "/diːl wɪð/", "meaning": "giải quyết" },
        { "word": "fall behind", "type": "phr.v", "examples": [], "pron": "/fɔːl bɪˈhaɪnd/", "meaning": "tụt lại phía sau" },
        { "word": "fall out", "type": "phr.v", "examples": [], "pron": "/fɔːl ˈaʊt/", "meaning": "cãi nhau, xích mích" },
        { "word": "fall out of", "type": "phr.v", "examples": [], "pron": "/fɔːl ˈaʊt əv/", "meaning": "mất (liên lạc), rơi khỏi" },
        { "word": "finish off", "type": "phr.v", "examples": [], "pron": "/ˈfɪnɪʃ ɒf/", "meaning": "hoàn thành" },
        { "word": "get along", "type": "phr.v", "examples": [], "pron": "/ɡet ˈælɒŋ/", "meaning": "thích nghi, hòa hợp với ai đó" },
        { "word": "get lost", "type": "phr.v", "examples": [], "pron": "/ɡet ˈlɒst/", "meaning": "bị lạc" },
        { "word": "get up", "type": "phr.v", "examples": [], "pron": "/ɡet ˈʌp/", "meaning": "thức dậy" },
        { "word": "go by", "type": "phr.v", "examples": [], "pron": "/ɡəʊ ˈbaɪ/", "meaning": "trôi qua (thời gian)" },
        { "word": "go out of business", "type": "phr.v", "examples": [], "pron": "/ɡəʊ ˈaʊt əv ˈbɪznəs/", "meaning": "ngừng kinh doanh, phá sản" },
        { "word": "keep up with", "type": "phr.v", "examples": [], "pron": "/kiːp ˈʌp wɪð/", "meaning": "theo kịp" },
        { "word": "lay off", "type": "phr.v", "examples": [], "pron": "/leɪ ˈɒf/", "meaning": "cho nhân viên nghỉ việc (cắt giảm nhân sự)" },
        { "word": "let down", "type": "phr.v", "examples": [], "pron": "/let ˈdaʊn/", "meaning": "làm thất vọng, không làm được như mong đợi" },
        { "word": "look after", "type": "phr.v", "examples": [], "pron": "/lʊk ˈæftər/", "meaning": "chăm sóc, trông nom" },
        { "word": "look down on", "type": "phr.v", "examples": [], "pron": "/lʊk daʊn ɑːn/", "meaning": "coi thường, khinh thường" },
        { "word": "look up to", "type": "phr.v", "examples": [], "pron": "/lʊk ʌp tuː/", "meaning": "ngưỡng mộ, kính trọng" },
        { "word": "make up", "type": "phr.v", "examples": [], "pron": "/meɪk ʌp/", "meaning": "làm hòa, giảng hòa" },
        { "word": "pick up", "type": "phr.v", "examples": [], "pron": "/pɪk ˈʌp/", "meaning": "học được, tiếp thu (kỹ năng mới)" },
        { "word": "put off", "type": "phr.v", "examples": [], "pron": "/pʊt ˈɒf/", "meaning": "hoãn lại" },
        { "word": "rely on", "type": "phr.v", "examples": [], "pron": "/rɪˈlaɪ ɑːn/", "meaning": "dựa vào, tin cậy vào" },
        { "word": "run as", "type": "phr.v", "examples": [], "pron": "/rʌn æz/", "meaning": "ra tranh cử với tư cách" },
        { "word": "run out of", "type": "phr.v", "examples": [], "pron": "/rʌn ˈaʊt əv/", "meaning": "hết, cạn kiệt" },
        { "word": "set up", "type": "phr.v", "examples": [], "pron": "/ˈset ˈʌp/", "meaning": "thiết lập, sắp xếp, chuẩn bị" },
        { "word": "sort out", "type": "phr.v", "examples": [], "pron": "/sɔːt aʊt/", "meaning": "sắp xếp ổn thỏa" },
        { "word": "stand up for", "type": "phr.v", "examples": [], "pron": "/stænd ʌp fɔːr/", "meaning": "bảo vệ, bênh vực ai đó" },
        { "word": "stay out late", "type": "phr.v", "examples": [], "pron": "/steɪ ˈaʊt ˈleɪt/", "meaning": "đi/ở lại tới khuya" },
        { "word": "stay up", "type": "phr.v", "examples": [], "pron": "/steɪ ˈʌp/", "meaning": "thức, không đi ngủ" },
        { "word": "stay up late", "type": "phr.v", "examples": [], "pron": "/steɪ ˈʌp ˈleɪt/", "meaning": "thức khuya" },
        { "word": "stick to", "type": "phr.v", "examples": [], "pron": "/stɪk tuː/", "meaning": "bám sát, kiên trì theo" },
        { "word": "take on", "type": "phr.v", "examples": ["take on new responsibilities", "take on staff"], "pron": "/teɪk ˈɒn/", "meaning": "đảm nhận, tuyển thêm" },
        { "word": "take over", "type": "phr.v", "examples": [], "pron": "/teɪk ˈəʊvər/", "meaning": "tiếp quản" },
        { "word": "take up", "type": "phr.v", "examples": [], "pron": "/teɪk ˈʌp/", "meaning": "bắt đầu theo đuổi (sở thích, hoạt động)" },
        { "word": "turn in", "type": "phr.v", "examples": [], "pron": "/tɜːn ˈɪn/", "meaning": "nộp (bài tập, tài liệu)" },
    ]
};

// idiom (thành ngữ)
const VOCAB_IDIOMS_RAW = {
    title: "Idioms",
    color: "#7700ff",
    words: [
        { "word": "about to", "type": "idm", "examples": [], "pron": "/əˈbaʊt tuː/", "meaning": "sắp sửa, chuẩn bị làm gì (ngay tức thì)" },
        { "word": "after all", "type": "idm", "examples": [], "pron": "/ˈæftər ɔːl/", "meaning": "sau cùng, xét cho cùng, rốt cuộc thì" },
        { "word": "at least", "type": "idm", "examples": [], "pron": "/ət liːst/", "meaning": "ít nhất, dù sao thì (điều an ủi là...)" },
        { "word": "break the news", "type": "idm", "examples": [], "pron": "/breɪk ðə nuːz/", "meaning": "báo tin (thường là tin quan trọng hoặc tin xấu)" },
        // lesson2
        { "word": "change one's mind", "type": "idm", "examples": [], "pron": "/tʃeɪndʒ wʌnz maɪnd/", "meaning": "thay đổi ý kiến hoặc quyết định" },
        { "word": "cost an arm and a leg", "type": "idm", "examples": [], "pron": "/kɔːst ən ɑːrm ənd ə leɡ/", "meaning": "đắt cắt cổ, tốn rất nhiều tiền" },
        { "word": "dead-end job", "type": "idm", "examples": [], "pron": "/ˌded ˈend dʒɑːb/", "meaning": "công việc bế tắc, không có cơ hội thăng tiến" },
        { "word": "easier said than done", "type": "idm", "examples": [], "pron": "/ˈiː.zi.ər sed ðæn dʌn/", "meaning": "nói thì dễ, làm mới khó" },
        { "word": "face it", "type": "idm", "examples": [], "pron": "/feɪs ɪt/", "meaning": "nhìn thẳng vào sự thật, chấp nhận thực tế khó khăn" },
        { "word": "get canned", "type": "idm", "examples": [], "pron": "/ɡet kænt/", "meaning": "bị sa thải, mất việc" },
        { "word": "give one the creeps", "type": "idm", "examples": [], "pron": "/ɡɪv wʌn ðə kriːps/", "meaning": "làm ai đó rùng mình, nổi da gà, ghê sợ" },
        { "word": "give someone the ax", "type": "idm", "examples": [], "pron": "/ɡɪv ˈsʌm.wʌn ði æks/", "meaning": "sa thải, đuổi việc ai đó" },
        { "word": "go back to the drawing board", "type": "idm", "examples": [], "pron": "/ɡoʊ bæk tə ðə ˈdrɔː.ɪŋ bɔːrd/", "meaning": "làm lại từ đầu (vì lần trước thất bại)" },
        { "word": "go belly-up", "type": "idm", "examples": [], "pron": "/ɡoʊ ˈbel.i ʌp/", "meaning": "phá sản, sập tiệm" },
        { "word": "hang in there", "type": "idm", "examples": [], "pron": "/hæŋ ɪn ðer/", "meaning": "kiên trì lên, cố gắng giữ vững, đừng bỏ cuộc" },
        { "word": "if worse comes to worst", "type": "idm", "examples": [], "pron": "/ɪf wɜːrs kʌmz tə wɜːrst/", "meaning": "trong trường hợp xấu nhất" },
        { "word": "keep one's chin up", "type": "idm", "examples": [], "pron": "/kiːp wʌnz tʃɪn ʌp/", "meaning": "giữ tinh thần lạc quan, ngẩng cao đầu" },
        // other
        { "word": "keep one's cool", "type": "idm", "examples": [], "pron": "/kiːp wʌnz kuːl/", "meaning": "giữ bình tĩnh" },
        { "word": "last resort", "type": "idm", "examples": [], "pron": "/ˌlæst rɪˈzɔːrt/", "meaning": "phương án cuối cùng, giải pháp sau cùng" },
        { "word": "live from hand to mouth", "type": "idm", "examples": [], "pron": "/lɪv frəm hænd tə maʊθ/", "meaning": "sống chật vật, làm đủ ăn qua ngày" },
        { "word": "look on the bright side", "type": "idm", "examples": [], "pron": "/lʊk ɑːn ðə braɪt saɪd/", "meaning": "nhìn vào mặt tích cực, lạc quan" },
        { "word": "lose one's temper", "type": "idm", "examples": [], "pron": "/luːz wʌnz ˈtem.pər/", "meaning": "mất bình tĩnh, nổi nóng, nổi giận" },
        { "word": "make ends meet", "type": "idm", "examples": [], "pron": "/meɪk endz miːt/", "meaning": "xoay xở đủ sống, cân đối chi tiêu" },
        { "word": "make up one's mind", "type": "idm", "examples": [], "pron": "/meɪk ʌp wʌnz maɪnd/", "meaning": "quyết định, đưa ra quyết định" },
        { "word": "no point in", "type": "idm", "examples": [], "pron": "/noʊ pɔɪnt ɪn/", "meaning": "chẳng ích gì, vô ích khi làm gì" },
        { "word": "on full display", "type": "idm", "examples": [], "pron": "/ɒn fʊl dɪsˈpleɪ/", "meaning": "hiển thị toàn bộ, trưng bày công khai" },
        { "word": "out of work", "type": "idm", "examples": [], "pron": "/aʊt əv wɜːrk/", "meaning": "thất nghiệp, không có việc làm" },
        { "word": "put up with", "type": "idm", "examples": [], "pron": "/pʊt ʌp wɪð/", "meaning": "chịu đựng, nhẫn nhịn" },
        { "word": "real flop", "type": "idm", "examples": [], "pron": "/rɪəl flɑːp/", "meaning": "thất bại thảm hại, sự thất bại hoàn toàn" },
        { "word": "right-hand man", "type": "idm", "examples": [], "pron": "/ˌraɪt.hænd ˈmæn/", "meaning": "cánh tay phải, cộng sự/nhân viên đắc lực nhất" },
        { "word": "save the day", "type": "idm", "examples": [], "pron": "/seɪv ðə deɪ/", "meaning": "cứu vãn tình thế, giải nguy kịp lúc" },
        { "word": "set eyes on", "type": "idm", "examples": [], "pron": "/set aɪz ɑːn/", "meaning": "nhìn thấy, chạm mắt lần đầu" },
        { "word": "sharp as a tack", "type": "idm", "examples": [], "pron": "/ʃɑːrp əz ə tæk/", "meaning": "rất thông minh, sắc sảo, nhanh trí" },
        { "word": "stab someone in the back", "type": "idm", "examples": [], "pron": "/stæb ˈsʌm.wʌn ɪn ðə bæk/", "meaning": "đâm sau lưng, phản bội ai đó" },
        { "word": "stressed out", "type": "idm", "examples": [], "pron": "/strest aʊt/", "meaning": "căng thẳng tột độ, áp lực nặng nề" },
        { "word": "talk over", "type": "idm", "examples": [], "pron": "/tɔːk ˈoʊ.vər/", "meaning": "thảo luận, bàn bạc kỹ lưỡng" },
        { "word": "tell off", "type": "idm", "examples": [], "pron": "/tel ɔːf/", "meaning": "mắng, quở trách thẳng thừng" },
        { "word": "thank goodness", "type": "idm", "examples": [], "pron": "/θæŋk ˈɡʊd.nəs/", "meaning": "tạ ơn trời, may quá" },
        { "word": "think big", "type": "idm", "examples": [], "pron": "/θɪŋk bɪɡ/", "meaning": "nghĩ lớn, đặt mục tiêu cao" },
        { "word": "top dollar", "type": "idm", "examples": [], "pron": "/tɑːp ˈdɑː.lər/", "meaning": "giá cao nhất, rất nhiều tiền" },
        { "word": "what's the matter", "type": "idm", "examples": [], "pron": "/wʌts ðə ˈmæt.ər/", "meaning": "có chuyện gì thế, có vấn đề gì vậy" },
        { "word": "when pigs fly", "type": "idm", "examples": [], "pron": "/wen pɪɡz flaɪ/", "meaning": "không bao giờ xảy ra (mùa quýt)" },
    ]
};

const VOCAB_COLLOCATIONS_RAW = {
    title: "Collocations",
    color: "#7700ff",
    words: [
        { word: "take care of", "type": "verb phrase", "examples": [], "pron": "/teɪk kɛər əv/", "meaning": "chăm sóc, quan tâm (người)" },
        { word: "care about", "type": "v", "examples": [], "pron": "/teɪk kɛər əv/", "meaning": "chăm sóc, quan tâm (người)" },
        { word: "interested in", "type": "v", "examples": [], "pron": "/ˈɪn.trə.stɪd ɪn/", "meaning": "quan tâm, hứng thú với (sự vật/việc)" },
        { word: 'a ball of string', meaning: 'một cuộn dây' },
        { word: 'a bar of chocolate', meaning: 'một thanh sô-cô-la' },
        { word: 'a bottle of water', meaning: 'một chai nước' },
        { word: 'a bunch of carrots', meaning: 'một bó cà rốt' },
        { word: 'a cube of sugar', meaning: 'một viên đường' },
        { word: 'a pack of cards', meaning: 'một bộ bài' },
        { word: 'a pad of paper', meaning: 'một xấp giấy viết' },
        { word: 'annual turnover', meaning: 'doanh thu hằng năm' },
        { word: 'bang on time', meaning: 'cực kỳ đúng giờ' },
        { word: 'be filled with', meaning: 'đầy ắp, tràn ngập' },
        { word: 'be nowhere to be found', meaning: 'không thấy đâu, bặt vô âm tín' },
        { word: 'be pleasantly surprised', meaning: 'ngạc nhiên một cách thú vị' },
        { word: 'bear in mind', meaning: 'ghi nhớ, lưu ý' },
        { word: 'bitterly disappointed', meaning: 'thất vọng tràn trề' },
        { word: 'boost one\'s mood', meaning: 'cải thiện tâm trạng' },
        { word: 'break a bad habit', meaning: 'bỏ thói quen xấu' },
        { word: 'break a habit', meaning: 'từ bỏ thói quen' },
        { word: 'break a leg', meaning: 'chúc may mắn (thành ngữ)' },
        { word: 'break a promise', meaning: 'thất hứa' },
        { word: 'break a record', meaning: 'phá kỷ lục' },
        { word: 'break a window', meaning: 'làm vỡ cửa sổ' },
        { word: 'break someone\'s heart', meaning: 'làm ai đó đau lòng' },
        { word: 'break the ice', meaning: 'phá vỡ sự ngại ngùng ban đầu' },
        { word: 'break the law', meaning: 'phạm luật' },
        { word: 'break the news to someone', meaning: 'báo tin cho ai đó' },
        { word: 'break the rules', meaning: 'phá luật, vi phạm quy tắc' },
        { word: 'brighten someone\'s day', meaning: 'làm ngày của ai đó tươi sáng hơn' },
        { word: 'broaden my knowledge', meaning: 'mở rộng kiến thức' },
        { word: 'build a career', meaning: 'xây dựng sự nghiệp' },
        { word: 'build mutual trust', meaning: 'xây dựng lòng tin lẫn nhau' },
        { word: 'build professional relationships', meaning: 'xây dựng quan hệ công việc' },
        { word: 'build self-confidence', meaning: 'xây dựng sự tự tin' },
        { word: 'career challenges', meaning: 'thử thách nghề nghiệp' },
        { word: 'career opportunities', meaning: 'cơ hội nghề nghiệp' },
        { word: 'caring nature', meaning: 'bản tính chu đáo' },
        { word: 'catch a ball', meaning: 'bắt bóng' },
        { word: 'catch a bus', meaning: 'bắt xe buýt' },
        { word: 'catch a chill', meaning: 'bị cảm lạnh / nhiễm lạnh' },
        { word: 'catch a cold', meaning: 'bị cảm lạnh' },
        { word: 'catch a thief', meaning: 'bắt trộm' },
        { word: 'catch fire', meaning: 'bốc cháy' },
        { word: 'catch sight of', meaning: 'thoáng thấy, bắt gặp' },
        { word: 'catch someone\'s attention', meaning: 'thu hút sự chú ý của ai' },
        { word: 'catch someone\'s eye', meaning: 'lọt vào mắt xanh / thu hút ánh nhìn của ai' },
        { word: 'catch the flu', meaning: 'bị cúm' },
        { word: 'cease trading', meaning: 'ngừng giao dịch / ngừng hoạt động' },
        { word: 'chair a meeting', meaning: 'chủ trì cuộc họp' },
        { word: 'charge someone with', meaning: 'buộc tội ai đó về' },
        { word: 'close a deal', meaning: 'chốt hợp đồng / thỏa thuận' },
        { word: 'close a meeting', meaning: 'kết thúc cuộc họp' },
        { word: 'close friends', meaning: 'bạn thân' },
        { word: 'close relationship', meaning: 'mối quan hệ thân thiết' },
        { word: 'close-knit family', meaning: 'gia đình gắn bó khăng khít' },
        { word: 'come close', meaning: 'đến gần, suýt nữa' },
        { word: 'come complete with', meaning: 'đi kèm đầy đủ với' },
        { word: 'come direct', meaning: 'đi thẳng / liên hệ trực tiếp' },
        { word: 'come early', meaning: 'đến sớm' },
        { word: 'come first', meaning: 'đứng đầu, xếp thứ nhất' },
        { word: 'come into view', meaning: 'hiện ra trong tầm mắt' },
        { word: 'come last', meaning: 'đứng cuối, về chót' },
        { word: 'come late', meaning: 'đến muộn' },
        { word: 'come on time', meaning: 'đến đúng giờ' },
        { word: 'come prepared', meaning: 'đến với sự chuẩn bị' },
        { word: 'come second', meaning: 'về nhì, đứng thứ hai' },
        { word: 'come to a compromise', meaning: 'đi đến thỏa hiệp' },
        { word: 'come to a decision', meaning: 'đi đến quyết định' },
        { word: 'come to a standstill', meaning: 'rơi vào bế tắc / ngừng hẳn' },
        { word: 'come to a total of', meaning: 'tổng cộng lên tới' },
        { word: 'come to an agreement', meaning: 'đi đến thống nhất' },
        { word: 'come to an end', meaning: 'đi đến hồi kết' },
        { word: 'come to the point', meaning: 'đi thẳng vào vấn đề' },
        { word: 'come under attack', meaning: 'bị tấn công' },
        { word: 'comfort zone', meaning: 'vùng an toàn' },
        { word: 'common interests', meaning: 'sở thích chung' },
        { word: 'competitive streak', meaning: 'máu hơn thua' },
        { word: 'creative mindset', meaning: 'tư duy sáng tạo' },
        { word: 'creative outlet', meaning: 'cách giải tỏa sáng tạo' },
        { word: 'critical thinking', meaning: 'tư duy phản biện' },
        { word: 'daily practice', meaning: 'luyện tập hằng ngày' },
        { word: 'dead on time', meaning: 'chuẩn xác từng phút' },
        { word: 'develop a habit', meaning: 'hình thành thói quen' },
        { word: 'develop a passion', meaning: 'nuôi dưỡng niềm đam mê' },
        { word: 'develop leadership skills', meaning: 'phát triển kỹ năng lãnh đạo' },
        { word: 'dismiss an offer', meaning: 'bác bỏ lời đề nghị' },
        { word: 'do business', meaning: 'làm ăn, kinh doanh' },
        { word: 'do chores', meaning: 'làm việc nhà' },
        { word: 'do nothing', meaning: 'không làm gì cả' },
        { word: 'do someone a favour', meaning: 'giúp ai đó một việc' },
        { word: 'do the cooking', meaning: 'nấu ăn' },
        { word: 'do the housework', meaning: 'làm việc nhà' },
        { word: 'do the shopping', meaning: 'đi mua sắm' },
        { word: 'do the washing up', meaning: 'rửa chén bát' },
        { word: 'do your best', meaning: 'cố gắng hết sức' },
        { word: 'do your hair', meaning: 'làm tóc / chải tóc' },
        { word: 'do your homework', meaning: 'làm bài tập về nhà' },
        { word: 'down to earth', meaning: 'thực tế, gần gũi' },
        { word: 'draw a conclusion', meaning: 'rút ra kết luận' },
        { word: 'draw your attention to', meaning: 'thu hút sự chú ý của bạn tới' },
        { word: 'early 12th century', meaning: 'đầu thế kỷ 12' },
        { word: 'earn a decent salary', meaning: 'kiếm mức lương khá' },
        { word: 'emotional support', meaning: 'chỗ dựa tinh thần' },
        { word: 'emotionally drained', meaning: 'kiệt quệ tinh thần' },
        { word: 'explore new interests', meaning: 'khám phá sở thích mới' },
        { word: 'family get-together', meaning: 'buổi họp mặt gia đình' },
        { word: 'fear of failure', meaning: 'nỗi sợ thất bại' },
        { word: 'feel deeply grateful', meaning: 'cảm thấy vô cùng biết ơn' },
        { word: 'feel proud', meaning: 'cảm thấy tự hào' },
        { word: 'follow a daily routine', meaning: 'tuân theo thói quen hằng ngày' },
        { word: 'free time', meaning: 'thời gian rảnh' },
        { word: 'friends in common', meaning: 'bạn chung' },
        { word: 'from dawn till dusk', meaning: 'từ bình minh đến hoàng hôn' },
        { word: 'full-time career', meaning: 'sự nghiệp toàn thời gian' },
        { word: 'gain practical knowledge', meaning: 'tích lũy kiến thức thực tế' },
        { word: 'gain valuable experience', meaning: 'có được kinh nghiệm quý báu' },
        { word: 'gain work experience', meaning: 'tích lũy kinh nghiệm làm việc' },
        { word: 'generation gap', meaning: 'khoảng cách thế hệ' },
        { word: 'genuine kindness', meaning: 'lòng tốt chân thành' },
        { word: 'get a job', meaning: 'kiếm được việc làm' },
        { word: 'get a promotion', meaning: 'được thăng chức' },
        { word: 'get a shock', meaning: 'bị sốc' },
        { word: 'get angry', meaning: 'nổi giận' },
        { word: 'get divorced', meaning: 'ly hôn' },
        { word: 'get drunk', meaning: 'say xỉn' },
        { word: 'get enough sleep', meaning: 'ngủ đủ giấc' },
        { word: 'get frightened', meaning: 'bị hoảng sợ' },
        { word: 'get home', meaning: 'về nhà' },
        { word: 'get married', meaning: 'kết hôn' },
        { word: 'get nowhere', meaning: 'chẳng đi đến đâu, dậm chân tại chỗ' },
        { word: 'get permission', meaning: 'xin phép, được phép' },
        { word: 'get pregnant', meaning: 'có thai' },
        { word: 'get ready', meaning: 'chuẩn bị sẵn sàng' },
        { word: 'get some fresh air', meaning: 'hít thở không khí trong lành' },
        { word: 'get the conversation going', meaning: 'khơi mào cuộc trò chuyện' },
        { word: 'get the impression', meaning: 'có ấn tượng rằng' },
        { word: 'get the message', meaning: 'hiểu ý, nắm được thông điệp' },
        { word: 'get the sack', meaning: 'bị sa thải' },
        { word: 'get upset', meaning: 'buồn bã, bực bội' },
        { word: 'get wet', meaning: 'bị ướt' },
        { word: 'get worried', meaning: 'trở nên lo lắng' },
        { word: 'go abroad', meaning: 'đi nước ngoài' },
        { word: 'go astray', meaning: 'đi lạc, đi chệch hướng' },
        { word: 'go bad', meaning: 'ôi thiu, hỏng (thức ăn)' },
        { word: 'go bald', meaning: 'bị hói' },
        { word: 'go bankrupt', meaning: 'bị phá sản' },
        { word: 'go blind', meaning: 'bị mù' },
        { word: 'go crazy', meaning: 'phát điên, trở nên cuồng nhiệt' },
        { word: 'go dark', meaning: 'tắt đèn, tối sầm lại' },
        { word: 'go deaf', meaning: 'bị điếc' },
        { word: 'go fishing', meaning: 'đi câu cá' },
        { word: 'go for a stroll', meaning: 'đi dạo thong thả' },
        { word: 'go into partnership', meaning: 'hùn vốn làm ăn, hợp tác kinh doanh' },
        { word: 'go mad', meaning: 'phát điên, nổi giận' },
        { word: 'go missing', meaning: 'mất tích' },
        { word: 'go on foot', meaning: 'đi bộ' },
        { word: 'go online', meaning: 'lên mạng, trực tuyến' },
        { word: 'go overseas', meaning: 'đi ra nước ngoài' },
        { word: 'go quiet', meaning: 'im ắng hẳn, trở nên yên tĩnh' },
        { word: 'go sailing', meaning: 'đi thuyền buồm' },
        { word: 'go to war', meaning: 'bước vào chiến tranh' },
        { word: 'go yellow', meaning: 'ngả sang màu vàng' },
        { word: 'grab a quick breakfast', meaning: 'ăn sáng vội' },
        { word: 'grab some coffee', meaning: 'làm một ly cà phê' },
        { word: 'great deal of time', meaning: 'rất nhiều thời gian' },
        // Bổ sung từ EnglishClub (collocations-common.php)
        { word: 'have a bath', meaning: 'đi tắm bồn' },
        { word: 'have a drink', meaning: 'uống một ly / đồ uống' },
        { word: 'have a good time', meaning: 'vui vẻ, có khoảng thời gian vui' },
        { word: 'have a haircut', meaning: 'cắt tóc' },
        { word: 'have a holiday', meaning: 'đi nghỉ lễ / kỳ nghỉ' },
        { word: 'have a lot in common', meaning: 'có nhiều điểm chung' },
        { word: 'have a problem', meaning: 'gặp vấn đề' },
        { word: 'have a relationship', meaning: 'có mối quan hệ' },
        { word: 'have a rest', meaning: 'nghỉ ngơi' },
        { word: 'have lunch', meaning: 'ăn trưa' },
        { word: 'have sympathy', meaning: 'thông cảm, đồng cảm' },
        { word: 'heavy workload', meaning: 'khối lượng công việc lớn' },
        { word: 'hectic schedule', meaning: 'lịch trình bận rộn' },
        { word: 'hit tight deadlines', meaning: 'hoàn thành đúng hạn gấp' },
        { word: 'household chores', meaning: 'việc vặt trong nhà' },
        { word: 'improve grades', meaning: 'cải thiện điểm số' },
        { word: 'job satisfaction', meaning: 'sự hài lòng trong công việc' },
        { word: 'keep a diary', meaning: 'viết nhật ký' },
        { word: 'keep a promise', meaning: 'giữ lời hứa' },
        { word: 'keep a secret', meaning: 'giữ bí mật' },
        { word: 'keep an appointment', meaning: 'giữ đúng cuộc hẹn' },
        { word: 'keep calm', meaning: 'giữ bình tĩnh' },
        { word: 'keep control', meaning: 'giữ quyền kiểm soát' },
        { word: 'keep quiet', meaning: 'giữ im lặng' },
        { word: 'keep someone\'s place', meaning: 'giữ chỗ cho ai' },
        { word: 'keep the change', meaning: 'giữ tiền thừa' },
        { word: 'keep things tidy', meaning: 'giữ mọi thứ gọn gàng' },
        { word: 'land a job', meaning: 'kiếm được việc làm' },
        { word: 'lasting impression', meaning: 'ấn tượng sâu sắc' },
        { word: 'lasting memories', meaning: 'kỷ niệm khó phai' },
        { word: 'late 20th century', meaning: 'cuối thế kỷ 20' },
        { word: 'later on', meaning: 'sau này, lát nữa' },
        { word: 'launch a new product', meaning: 'ra mắt sản phẩm mới' },
        { word: 'lead a busy life', meaning: 'sống cuộc sống bận rộn' },
        { word: 'lend a hand', meaning: 'giúp một tay' },
        { word: 'like minded people', meaning: 'những người cùng chí hướng' },
        { word: 'maintain a healthy routine', meaning: 'duy trì thói quen lành mạnh' },
        { word: 'make a difference', meaning: 'tạo ra sự khác biệt' },
        { word: 'make a good impression', meaning: 'tạo ấn tượng tốt' },
        { word: 'make a living', meaning: 'kiếm sống' },
        { word: 'make a loss', meaning: 'làm ăn thua lỗ' },
        { word: 'make a mess', meaning: 'làm bừa bộn, gây rối tung' },
        { word: 'make a mistake', meaning: 'mắc lỗi' },
        { word: 'make a noise', meaning: 'gây tiếng ồn' },
        { word: 'make a profit', meaning: 'kiếm lời, có lãi' },
        { word: 'make an effort', meaning: 'nỗ lực, cố gắng' },
        { word: 'make friends', meaning: 'kết bạn' },
        { word: 'make furniture', meaning: 'làm đồ nội thất' },
        { word: 'make money', meaning: 'kiếm tiền' },
        { word: 'make new friends', meaning: 'kết bạn mới' },
        { word: 'make progress', meaning: 'tiến bộ' },
        { word: 'make room', meaning: 'nhường chỗ, dành chỗ' },
        { word: 'make the most of', meaning: 'tận dụng tối đa' },
        { word: 'make time', meaning: 'thu xếp thời gian' },
        { word: 'make time for', meaning: 'dành thời gian cho' },
        { word: 'make trouble', meaning: 'gây rắc rối' },
        { word: 'market forces', meaning: 'quy luật thị trường' },
        { word: 'meaningful connections', meaning: 'những kết nối ý nghĩa' },
        { word: 'meet the deadline', meaning: 'kịp hạn chót' },
        { word: 'mixed emotions', meaning: 'cảm xúc lẫn lộn' },
        { word: 'next few days', meaning: 'vài ngày tới' },
        { word: 'outgoing personality', meaning: 'tính cách hướng ngoại' },
        { word: 'overcome difficulties', meaning: 'vượt qua khó khăn' },
        { word: 'pass an exam', meaning: 'vượt qua kỳ thi' },
        { word: 'past few weeks', meaning: 'vài tuần qua' },
        { word: 'pay a fine', meaning: 'nộp phạt' },
        { word: 'pay attention', meaning: 'chú ý' },
        { word: 'pay by credit card', meaning: 'thanh toán bằng thẻ tín dụng' },
        { word: 'pay cash', meaning: 'trả tiền mặt' },
        { word: 'pay close attention to detail', meaning: 'chú ý kỹ đến từng chi tiết' },
        { word: 'pay interest', meaning: 'trả lãi' },
        { word: 'pay someone a compliment', meaning: 'khen ngợi ai đó' },
        { word: 'pay someone a visit', meaning: 'đến thăm ai đó' },
        { word: 'pay the bill', meaning: 'thanh toán hóa đơn' },
        { word: 'pay the price', meaning: 'trả giá' },
        { word: 'pay your respects', meaning: 'bày tỏ lòng kính trọng / chia buồn' },
        { word: 'positive attitude', meaning: 'thái độ tích cực' },
        { word: 'positive outlook', meaning: 'cái nhìn tích cực' },
        { word: 'professional growth', meaning: 'phát triển chuyên môn' },
        { word: 'pursue interests', meaning: 'theo đuổi sở thích' },
        { word: 'quick learner', meaning: 'người học nhanh' },
        { word: 'read for pleasure', meaning: 'đọc sách giải trí' },
        { word: 'recharge my batteries', meaning: 'nạp lại năng lượng' },
        { word: 'relieve stress', meaning: 'giải tỏa căng thẳng' },
        { word: 'resolve conflicts', meaning: 'giải quyết mâu thuẫn' },
        { word: 'right on time', meaning: 'vừa vặn đúng giờ' },
        { word: 'run a small business', meaning: 'điều hành doanh nghiệp nhỏ' },
        { word: 'run errands', meaning: 'chạy việc vặt' },
        { word: 'sales figures', meaning: 'doanh số bán hàng' },
        { word: 'save electricity', meaning: 'tiết kiệm điện' },
        { word: 'save energy', meaning: 'tiết kiệm năng lượng' },
        { word: 'save money', meaning: 'tiết kiệm tiền' },
        { word: 'save one\'s strength', meaning: 'giữ sức' },
        { word: 'save someone a seat', meaning: 'giữ chỗ cho ai' },
        { word: 'save someone\'s life', meaning: 'cứu mạng ai đó' },
        { word: 'save something to a disk', meaning: 'lưu tệp vào đĩa' },
        { word: 'save space', meaning: 'tiết kiệm không gian / dung lượng' },
        { word: 'save time', meaning: 'tiết kiệm thời gian' },
        { word: 'save yourself the trouble', meaning: 'đỡ phải mất công' },
        { word: 'selective support', meaning: 'sự ủng hộ chọn lọc' },
        { word: 'sense of belonging', meaning: 'cảm giác thuộc về' },
        { word: 'sense of humor', meaning: 'khiếu hài hước' },
        { word: 'sense of responsibility', meaning: 'tinh thần trách nhiệm' },
        { word: 'set a good example', meaning: 'làm gương tốt' },
        { word: 'share family responsibilities', meaning: 'chia sẻ trách nhiệm gia đình' },
        { word: 'short temper', meaning: 'tính nóng nảy' },
        { word: 'skip breakfast', meaning: 'bỏ bữa sáng' },
        { word: 'social circle', meaning: 'vòng tròn quan hệ xã hội' },
        { word: 'solid foundation', meaning: 'nền tảng vững chắc' },
        { word: 'spare time', meaning: 'thời gian rảnh rỗi' },
        { word: 'special occasions', meaning: 'những dịp đặc biệt' },
        { word: 'spend free time', meaning: 'dành thời gian rảnh' },
        { word: 'spend quality time', meaning: 'dành thời gian chất lượng' },
        { word: 'spend some time', meaning: 'dành chút thời gian' },
        { word: 'spend time outdoors', meaning: 'dành thời gian ngoài trời' },
        { word: 'stay in touch', meaning: 'giữ liên lạc' },
        { word: 'steady progress', meaning: 'tiến bộ đều đặn' },
        { word: 'strengthen family ties', meaning: 'thắt chặt tình cảm gia đình' },
        { word: 'stressed out', meaning: 'căng thẳng tột độ' },
        { word: 'strike a balance', meaning: 'đạt được sự cân bằng' },
        { word: 'strong connection', meaning: 'sự gắn kết mạnh mẽ' },
        { word: 'strong family bonds', meaning: 'tình cảm gia đình bền chặt' },
        { word: 'strong leadership', meaning: 'khả năng lãnh đạo vững vàng' },
        { word: 'strong work ethic', meaning: 'đạo đức nghề nghiệp tốt' },
        { word: 'stubborn streak', meaning: 'tính bướng bỉnh' },
        { word: 'switch careers', meaning: 'chuyển nghề' },
        { word: 'take a chance', meaning: 'nắm lấy cơ hội, đánh liều' },
        { word: 'take a look', meaning: 'nhìn qua, xem qua' },
        { word: 'take a quick break', meaning: 'nghỉ giải lao nhanh' },
        { word: 'take a seat', meaning: 'ngồi xuống' },
        { word: 'take a taxi', meaning: 'bắt taxi' },
        { word: 'take a test', meaning: 'làm bài kiểm tra' },
        { word: 'take a walk', meaning: 'đi dạo' },
        { word: 'take an exam', meaning: 'dự thi, làm bài thi' },
        { word: 'take detailed notes', meaning: 'ghi chép chi tiết' },
        { word: 'take initiative', meaning: 'chủ động' },
        { word: 'take notes', meaning: 'ghi chú' },
        { word: 'take one\'s out to', meaning: 'mời ai đi đến.tới' },
        { word: 'take someone\'s place', meaning: 'thay thế chỗ của ai' },
        { word: 'take someone\'s temperature', meaning: 'đo nhiệt độ cho ai' },
        { word: 'take your time', meaning: 'cứ từ từ, đừng vội' },
        { word: 'tell someone the time', meaning: 'cho ai biết mấy giờ' },
        { word: 'the failure to protect', meaning: 'sự thất bại trong việc bảo vệ' },
        { word: 'tight budget', meaning: 'ngân sách eo hẹp' },
        { word: 'time passes', meaning: 'thời gian trôi qua' },
        { word: 'true friendships', meaning: 'tình bạn chân thành' },
        { word: 'unconditional love', meaning: 'tình yêu vô điều kiện' },
        { word: 'waste time', meaning: 'lãng phí thời gian' },
        { word: 'work closely', meaning: 'làm việc chặt chẽ' },
        { word: 'work life balance', meaning: 'cân bằng công việc - cuộc sống' },
        { word: 'work long hours', meaning: 'làm việc nhiều giờ' },
        { word: 'work well under pressure', meaning: 'làm việc tốt dưới áp lực' },
    ]
};

// Tra ve [{ name, generated }]: generated = true la dang chia dong tu (tu sinh),
// false la cum goc (base) -> chi cum goc duoc render o wordCollect.
function expandCollocationNames(list, verbMap) {
    const seen = Object.create(null);
    const out = [];

    (Array.isArray(list) ? list : [list]).forEach(function (phrase) {
        const clean = String(phrase || '').trim();
        if (!clean) return;

        const parts = clean.split(/\s+/);
        const first = parts[0].toLowerCase();
        const rest = parts.slice(1).join(' ');
        const info = verbMap[first];

        const forms = info
            ? Object.keys(info)
                .filter(function (k) { return k !== 'v2_ed' || info[k]; })
                .map(function (k) {
                    const value = info[k];
                    if (!value) return [];
                    const isBase = (k === 'base');
                    const values = value.indexOf('/') !== -1 ? value.split('/') : [value];
                    return values.map(function (v) {
                        return { name: rest ? (v + ' ' + rest) : v, generated: !isBase };
                    });
                })
                .flatMap(function (arr) { return arr; })
            : [{ name: clean, generated: false }];

        forms.forEach(function (item) {
            const key = item.name.toLowerCase();
            if (!seen[key]) {
                seen[key] = true;
                out.push(item);
            }
        });
    });

    return out;
}

function expandPhraseVariants(phrase, verbMap, placeholderMap) {
    const clean = String(phrase || '').trim();
    if (!clean) return [];

    // Buoc 1: Bung dong tu dau cum qua kVerbForms (giu nguyen phan duoi).
    // Moi item: { name, generated } - generated=true la dang chia, se bi an khi render.
    let variants = expandCollocationNames(clean, verbMap);

    // Buoc 2: Bung cac placeholder (someone's, one's, someone, yourself) qua kPlaceholderForms.
    // Cum goc luon duoc giu lai (generated=false) de render; ban thay the la tu sinh.
    Object.keys(placeholderMap || {}).forEach(function (token) {
        const replacements = placeholderMap[token];
        if (!Array.isArray(replacements) || !replacements.length) return;

        const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const testRe = new RegExp('\\b' + escaped + '\\b', 'i');
        const replaceRe = new RegExp('\\b' + escaped + '\\b', 'gi');
        const next = [];
        const seen = Object.create(null);

        variants.forEach(function (item) {
            const baseKey = item.name.toLowerCase();
            if (!seen[baseKey]) {
                seen[baseKey] = true;
                next.push(item);
            }
            if (!testRe.test(item.name)) return;
            replacements.forEach(function (rep) {
                const replaced = item.name.replace(replaceRe, rep);
                const key = replaced.toLowerCase();
                if (!seen[key]) {
                    seen[key] = true;
                    next.push({ name: replaced, generated: true });
                }
            });
        });

        variants = next;
    });

    return variants;
}

function buildVocabCollection(rawConfig, options) {
    const opts = options || {};
    const seen = Object.create(null);
    const out = [];
    const cfg = rawConfig || {};
    const title = String(cfg.title || opts.defaultTitle || 'Vocabulary');
    const color = String(cfg.color || opts.defaultColor || '#ff009d');
    const defaultType = String(opts.type || 'v');
    const words = Array.isArray(cfg.words) ? cfg.words : [];

    words.forEach(function (item) {
        const phrase = String(item && item.word || '').trim();
        if (!phrase) return;

        const names = expandPhraseVariants(phrase, kVerbForms, kPlaceholderForms);
        names.forEach(function (entry) {
            const name = String(entry && entry.name || '').trim();
            if (!name) return;
            const key = name.toLowerCase();
            if (seen[key] !== undefined) {
                // Trung: uu tien hien thi ban goc (base) hon ban dong tu tu sinh.
                const exist = out[seen[key]];
                if (exist && exist.hiddenRender && !entry.generated) {
                    delete exist.hiddenRender;
                    exist.word = name;
                }
                return;
            }
            seen[key] = out.length;

            const word = {
                word: name,
                type: defaultType,
                examples: Array.isArray(item.examples) ? item.examples.slice() : [],
                pronunciation: String(item.pron || item.pronunciation || '').trim(),
                meaning: String(item.meaning || '').trim(),
                category_name: title,
                color: color,
                noun: Boolean(opts.noun)
            };
            // Dang chia dong tu -> an khoi wordCollect html + khong tinh length.
            if (entry.generated) word.hiddenRender = true;
            out.push(word);
        });
    });

    return {
        title: title,
        color: color,
        words: out
    };
}

const VOCAB_PHRASAL_VERBS = buildVocabCollection(VOCAB_PHRASAL_VERBS_RAW, {
    defaultTitle: 'Phrasal Verbs',
    defaultColor: '#ff009d',
    type: 'phr.v',
    noun: false
});

const VOCAB_IDIOMS = buildVocabCollection(VOCAB_IDIOMS_RAW, {
    defaultTitle: 'Idioms',
    defaultColor: '#7700ff',
    type: 'idm',
    noun: false
});

const VOCAB_COLLOCATIONS = buildVocabCollection(VOCAB_COLLOCATIONS_RAW, {
    defaultTitle: 'Collocations',
    defaultColor: '#7700ff',
    type: 'colloc',
    noun: false
});
