const kVerbForms = {
    make: { base: 'make', v_ing: 'making', v2_ed: null, v2_irregular: 'made', v3: 'made' },
    get: { base: 'get', v_ing: 'getting', v2_ed: null, v2_irregular: 'got', v3: 'got' },
    stay: { base: 'stay', v_ing: 'staying', v2_ed: 'stayed', v2_irregular: null, v3: 'stayed' },
    follow: { base: 'follow', v_ing: 'following', v2_ed: 'followed', v2_irregular: null, v3: 'followed' },
    stick: { base: 'stick', v_ing: 'sticking', v2_ed: null, v2_irregular: 'stuck', v3: 'stuck' },
    grab: { base: 'grab', v_ing: 'grabbing', v2_ed: 'grabbed', v2_irregular: null, v3: 'grabbed' },
    skip: { base: 'skip', v_ing: 'skipping', v2_ed: 'skipped', v2_irregular: null, v3: 'skipped' },
    take: { base: 'take', v_ing: 'taking', v2_ed: null, v2_irregular: 'took', v3: 'taken' },
    run: { base: 'run', v_ing: 'running', v2_ed: null, v2_irregular: 'ran', v3: 'run' },
    do: { base: 'do', v_ing: 'doing', v2_ed: null, v2_irregular: 'did', v3: 'done' },
    keep: { base: 'keep', v_ing: 'keeping', v2_ed: null, v2_irregular: 'kept', v3: 'kept' },
    develop: { base: 'develop', v_ing: 'developing', v2_ed: 'developed', v2_irregular: null, v3: 'developed' },
    break: { base: 'break', v_ing: 'breaking', v2_ed: null, v2_irregular: 'broke', v3: 'broken' },
    lead: { base: 'lead', v_ing: 'leading', v2_ed: null, v2_irregular: 'led', v3: 'led' },
    spend: { base: 'spend', v_ing: 'spending', v2_ed: null, v2_irregular: 'spent', v3: 'spent' },
    maintain: { base: 'maintain', v_ing: 'maintaining', v2_ed: 'maintained', v2_irregular: null, v3: 'maintained' },
    strike: { base: 'strike', v_ing: 'striking', v2_ed: null, v2_irregular: 'struck', v3: 'struck' },
    feel: { base: 'feel', v_ing: 'feeling', v2_ed: null, v2_irregular: 'felt', v3: 'felt' },
    be: { base: 'be', v_ing: 'being', v2_ed: null, v2_irregular: 'was/were', v3: 'been' },
    cheer: { base: 'cheer', v_ing: 'cheering', v2_ed: 'cheered', v2_irregular: null, v3: 'cheered' },
    brighten: { base: 'brighten', v_ing: 'brightening', v2_ed: 'brightened', v2_irregular: null, v3: 'brightened' },
    lose: { base: 'lose', v_ing: 'losing', v2_ed: null, v2_irregular: 'lost', v3: 'lost' },
    build: { base: 'build', v_ing: 'building', v2_ed: null, v2_irregular: 'built', v3: 'built' },
    boost: { base: 'boost', v_ing: 'boosting', v2_ed: 'boosted', v2_irregular: null, v3: 'boosted' },
    bring: { base: 'bring', v_ing: 'bringing', v2_ed: null, v2_irregular: 'brought', v3: 'brought' },
    pay: { base: 'pay', v_ing: 'paying', v2_ed: null, v2_irregular: 'paid', v3: 'paid' },
    gain: { base: 'gain', v_ing: 'gaining', v2_ed: 'gained', v2_irregular: null, v3: 'gained' },
    broaden: { base: 'broaden', v_ing: 'broadening', v2_ed: 'broadened', v2_irregular: null, v3: 'broadened' },
    improve: { base: 'improve', v_ing: 'improving', v2_ed: 'improved', v2_irregular: null, v3: 'improved' },
    overcome: { base: 'overcome', v_ing: 'overcoming', v2_ed: null, v2_irregular: 'overcame', v3: 'overcome' },
    pass: { base: 'pass', v_ing: 'passing', v2_ed: 'passed', v2_irregular: null, v3: 'passed' },
    meet: { base: 'meet', v_ing: 'meeting', v2_ed: null, v2_irregular: 'met', v3: 'met' },
    turn: { base: 'turn', v_ing: 'turning', v2_ed: 'turned', v2_irregular: null, v3: 'turned' },
    fall: { base: 'fall', v_ing: 'falling', v2_ed: null, v2_irregular: 'fell', v3: 'fallen' },
    land: { base: 'land', v_ing: 'landing', v2_ed: 'landed', v2_irregular: null, v3: 'landed' },
    work: { base: 'work', v_ing: 'working', v2_ed: 'worked', v2_irregular: null, v3: 'worked' },
    hit: { base: 'hit', v_ing: 'hitting', v2_ed: null, v2_irregular: 'hit', v3: 'hit' },
    earn: { base: 'earn', v_ing: 'earning', v2_ed: 'earned', v2_irregular: null, v3: 'earned' },
    switch: { base: 'switch', v_ing: 'switching', v2_ed: 'switched', v2_irregular: null, v3: 'switched' },
    share: { base: 'share', v_ing: 'sharing', v2_ed: 'shared', v2_irregular: null, v3: 'shared' },
    set: { base: 'set', v_ing: 'setting', v2_ed: null, v2_irregular: 'set', v3: 'set' },
    resolve: { base: 'resolve', v_ing: 'resolving', v2_ed: 'resolved', v2_irregular: null, v3: 'resolved' },
    strengthen: { base: 'strengthen', v_ing: 'strengthening', v2_ed: 'strengthened', v2_irregular: null, v3: 'strengthened' },
    have: { base: 'have', v_ing: 'having', v2_ed: null, v2_irregular: 'had', v3: 'had' },
    lend: { base: 'lend', v_ing: 'lending', v2_ed: null, v2_irregular: 'lent', v3: 'lent' },
    clear: { base: 'clear', v_ing: 'clearing', v2_ed: 'cleared', v2_irregular: null, v3: 'cleared' },
    pursue: { base: 'pursue', v_ing: 'pursuing', v2_ed: 'pursued', v2_irregular: null, v3: 'pursued' },
    pick: { base: 'pick', v_ing: 'picking', v2_ed: 'picked', v2_irregular: null, v3: 'picked' },
    go: { base: 'go', v_ing: 'going', v2_ed: null, v2_irregular: 'went', v3: 'gone' },
    read: { base: 'read', v_ing: 'reading', v2_ed: null, v2_irregular: 'read', v3: 'read' },
    relieve: { base: 'relieve', v_ing: 'relieving', v2_ed: 'relieved', v2_irregular: null, v3: 'relieved' },
    recharge: { base: 'recharge', v_ing: 'recharging', v2_ed: 'recharged', v2_irregular: null, v3: 'recharged' },
    explore: { base: 'explore', v_ing: 'exploring', v2_ed: 'explored', v2_irregular: null, v3: 'explored' },
    catch: { base: 'catch', v_ing: 'catching', v2_ed: null, v2_irregular: 'caught', v3: 'caught' },
    save: { base: 'save', v_ing: 'saving', v2_ed: 'saved', v2_irregular: null, v3: 'saved' },
    come: { base: 'come', v_ing: 'coming', v2_ed: null, v2_irregular: 'came', v3: 'come' },
    tell: { base: 'tell', v_ing: 'telling', v2_ed: null, v2_irregular: 'told', v3: 'told' },
    waste: { base: 'waste', v_ing: 'wasting', v2_ed: 'wasted', v2_irregular: null, v3: 'wasted' },
    bear: { base: 'bear', v_ing: 'bearing', v2_ed: null, v2_irregular: 'bore', v3: 'borne' },
    cease: { base: 'cease', v_ing: 'ceasing', v2_ed: 'ceased', v2_irregular: null, v3: 'ceased' },
    chair: { base: 'chair', v_ing: 'chairing', v2_ed: 'chaired', v2_irregular: null, v3: 'chaired' },
    close: { base: 'close', v_ing: 'closing', v2_ed: 'closed', v2_irregular: null, v3: 'closed' },
    dismiss: { base: 'dismiss', v_ing: 'dismissing', v2_ed: 'dismissed', v2_irregular: null, v3: 'dismissed' },
    draw: { base: 'draw', v_ing: 'drawing', v2_ed: null, v2_irregular: 'drew', v3: 'drawn' },
    launch: { base: 'launch', v_ing: 'launching', v2_ed: 'launched', v2_irregular: null, v3: 'launched' },
};


const VOCAB_PHRASAL_VERBS_RAW = {
    title: "Phrasal Verbs",
    color: "#ff009d",
    words: [
        { "word": "carry out", "type": "v", "examples": [], "pron": "/ˈkæri ˈaʊt/", "meaning": "thực hiện, làm cho ra kết quả" },
        { "word": "set up", "type": "v", "examples": [], "pron": "/ˈset ˈʌp/", "meaning": "thiết lập, sắp xếp, chuẩn bị" },
        { "word": "take over", "type": "v", "examples": [], "pron": "/teɪk ˈəʊvər/", "meaning": "tiếp quản" },
        { "word": "take on", "type": "v", "examples": ["take on new responsibilities", "take on staff"], "pron": "/teɪk ˈɒn/", "meaning": "đảm nhận, tuyển thêm" },
        { "word": "put off", "type": "v", "examples": [], "pron": "/pʊt ˈɒf/", "meaning": "hoãn lại" },
        { "word": "call off", "type": "v", "examples": [], "pron": "/kɔːl ˈɒf/", "meaning": "hủy bỏ" },
        { "word": "carry on", "type": "v", "examples": [], "pron": "/ˈkæri ˈɒn/", "meaning": "tiếp tục" },
        { "word": "deal with", "type": "v", "examples": [], "pron": "/diːl wɪð/", "meaning": "giải quyết" },
        { "word": "sort out", "type": "v", "examples": [], "pron": "/sɔːt aʊt/", "meaning": "sắp xếp ổn thỏa" },
        { "word": "finish off", "type": "v", "examples": [], "pron": "/ˈfɪnɪʃ ɒf/", "meaning": "hoàn thành" },
        { "word": "get lost", "type": "v", "examples": [], "pron": "/ɡet ˈlɒst/", "meaning": "bị lạc" },
        { "word": "get up", "type": "v", "examples": [], "pron": "/ɡet ˈʌp/", "meaning": "thức dậy" },
        { "word": "stay up", "type": "v", "examples": [], "pron": "/steɪ ˈʌp/", "meaning": "thức, không đi ngủ" },
        { "word": "stay up late", "type": "v", "examples": [], "pron": "/steɪ ˈʌp ˈleɪt/", "meaning": "thức khuya" },
        { "word": "stay out late", "type": "v", "examples": [], "pron": "/steɪ ˈaʊt ˈleɪt/", "meaning": "đi/ở lại tới khuya" },
        { "word": "stick to", "type": "v", "examples": [], "pron": "/stɪk tuː/", "meaning": "bám sát, kiên trì theo" },
        { "word": "cheer up", "type": "v", "examples": [], "pron": "/tʃɪər ˈʌp/", "meaning": "làm ai đó vui lên, phấn chấn lên" },
        { "word": "bring back", "type": "v", "examples": [], "pron": "/brɪŋ ˈbæk/", "meaning": "gợi lại, mang trở lại" },
        { "word": "turn in", "type": "v", "examples": [], "pron": "/tɜːn ˈɪn/", "meaning": "nộp (bài tập, tài liệu)" },
        { "word": "keep up with", "type": "v", "examples": [], "pron": "/kiːp ˈʌp wɪð/", "meaning": "theo kịp" },
        { "word": "fall behind", "type": "v", "examples": [], "pron": "/fɔːl bɪˈhaɪnd/", "meaning": "tụt lại phía sau" },
        { "word": "fall out of", "type": "v", "examples": [], "pron": "/fɔːl ˈaʊt əv/", "meaning": "mất (liên lạc), rơi khỏi" },
        { "word": "clear up", "type": "v", "examples": [], "pron": "/klɪər ˈʌp/", "meaning": "hóa giải, làm sáng tỏ" },
        { "word": "take up", "type": "v", "examples": [], "pron": "/teɪk ˈʌp/", "meaning": "bắt đầu theo đuổi (sở thích, hoạt động)" },
        { "word": "pick up", "type": "v", "examples": [], "pron": "/pɪk ˈʌp/", "meaning": "học được, tiếp thu (kỹ năng mới)" },
        { "word": "come back", "type": "v", "examples": [], "pron": "/kʌm ˈbæk/", "meaning": "quay lại" },
        { "word": "come to terms with", "type": "v", "examples": [], "pron": "/kʌm tə ˈtɜːmz wɪð/", "meaning": "chấp nhận, quen với điều khó khăn" },
        { "word": "go out of business", "type": "v", "examples": [], "pron": "/ɡəʊ ˈaʊt əv ˈbɪznəs/", "meaning": "ngừng kinh doanh, phá sản" },
        { "word": "run out of", "type": "v", "examples": [], "pron": "/rʌn ˈaʊt əv/", "meaning": "hết, cạn kiệt" },
        { "word": "go by", "type": "v", "examples": [], "pron": "/ɡəʊ ˈbaɪ/", "meaning": "trôi qua (thời gian)" },
        { "word": "break off", "type": "v", "examples": [], "pron": "/breɪk ˈɒf/", "meaning": "đình chỉ, chấm dứt" },
        { "word": "lay off", "type": "v", "examples": [], "pron": "/leɪ ˈɒf/", "meaning": "cho nhân viên nghỉ việc (cắt giảm nhân sự)" },
        { "word": "get along", "type": "v", "examples": [], "pron": "/ɡet ˈælɒŋ/", "meaning": "thích nghi, hòa hợp với ai đó" },
        { "word": "break up", "type": "v", "examples": [], "pron": "/breɪk ˈʌp/", "meaning": "chấm dứt mối quan hệ (tình cảm)" },
        { "word": "make up", "type": "v", "examples": [], "pron": "/meɪk ʌp/", "meaning": "làm hòa, giảng hòa" },
        { "word": "fall out", "type": "v", "examples": [], "pron": "/fɔːl ˈaʊt/", "meaning": "cãi nhau, xích mích" },
        { "word": "look after", "type": "v", "examples": [], "pron": "/lʊk ˈæftər/", "meaning": "chăm sóc, trông nom" },
        { "word": "rely on", "type": "v", "examples": [], "pron": "/rɪˈlaɪ ɑːn/", "meaning": "dựa vào, tin cậy vào" },
        { "word": "look up to", "type": "v", "examples": [], "pron": "/lʊk ʌp tuː/", "meaning": "ngưỡng mộ, kính trọng" },
        { "word": "look down on", "type": "v", "examples": [], "pron": "/lʊk daʊn ɑːn/", "meaning": "coi thường, khinh thường" },
        { "word": "stand up for", "type": "v", "examples": [], "pron": "/stænd ʌp fɔːr/", "meaning": "bảo vệ, bênh vực ai đó" },
        { "word": "let down", "type": "v", "examples": [], "pron": "/let ˈdaʊn/", "meaning": "làm thất vọng, không làm được như mong đợi" }

    ]
};


function expandCollocationNames(list, verbMap) {
    const seen = Object.create(null);
    const out = [];

    list.forEach(function (phrase) {
        const clean = String(phrase || '').trim();
        if (!clean) return;

        const parts = clean.split(/\s+/);
        const first = parts[0].toLowerCase();
        const rest = parts.slice(1).join(' ');
        const info = verbMap[first];

        const forms = info
            ? [info.base, info.v_ing, info.v2_ed, info.v2_irregular, info.v3]
                .filter(Boolean)
                .flatMap(function (v) { return v.indexOf('/') !== -1 ? v.split('/') : [v]; })
                .map(function (v) { return rest ? (v + ' ' + rest) : v; })
            : [clean];

        forms.forEach(function (item) {
            const key = item.toLowerCase();
            if (!seen[key]) {
                seen[key] = true;
                out.push(item);
            }
        });
    });

    return out;
}

const VOCAB_PHRASAL_VERBS = (function () {
    const seen = Object.create(null);
    const out = [];
    const title = String(VOCAB_PHRASAL_VERBS_RAW.title || 'Phrasal Verbs');
    const color = String(VOCAB_PHRASAL_VERBS_RAW.color || '#ff009d');
    const words = Array.isArray(VOCAB_PHRASAL_VERBS_RAW.words) ? VOCAB_PHRASAL_VERBS_RAW.words : [];

    words.forEach(function (item) {
        const phrase = String(item && item.word || '').trim();
        if (!phrase) return;
        const names = expandCollocationNames([phrase], kVerbForms);
        names.forEach(function (name) {
            const key = name.toLowerCase();
            if (seen[key]) return;
            seen[key] = true;
            out.push({
                word: name,
                type: 'phr.v',
                examples: Array.isArray(item.examples) ? item.examples.slice() : [],
                pronunciation: String(item.pron || item.pronunciation || '').trim(),
                meaning: String(item.meaning || '').trim(),
                category_name: title,
                color: color,
                noun: false
            });
        });
    });

    return {
        title: title,
        color: color,
        words: out
    };
})();