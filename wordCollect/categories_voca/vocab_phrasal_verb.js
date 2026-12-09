const kPlaceholderForms = {
    "one's": ['my', 'your', 'her', 'his', 'its', 'their', 'our'],
    "someone": ['me', 'you', 'him', 'her', 'us', 'them']
};

const kVerbForms = {
    be: { base: 'be', v_ing: 'being', v2_ed: null, v2_irregular: 'was/were', v3: 'been' },
    bear: { base: 'bear', v_ing: 'bearing', v2_ed: null, v2_irregular: 'bore', v3: 'borne' },
    boost: { base: 'boost', v_ing: 'boosting', v2_ed: 'boosted', v2_irregular: null, v3: 'boosted' },
    break: { base: 'break', v_ing: 'breaking', v2_ed: null, v2_irregular: 'broke', v3: 'broken' },
    brighten: { base: 'brighten', v_ing: 'brightening', v2_ed: 'brightened', v2_irregular: null, v3: 'brightened' },
    bring: { base: 'bring', v_ing: 'bringing', v2_ed: null, v2_irregular: 'brought', v3: 'brought' },
    broaden: { base: 'broaden', v_ing: 'broadening', v2_ed: 'broadened', v2_irregular: null, v3: 'broadened' },
    build: { base: 'build', v_ing: 'building', v2_ed: null, v2_irregular: 'built', v3: 'built' },
    catch: { base: 'catch', v_ing: 'catching', v2_ed: null, v2_irregular: 'caught', v3: 'caught' },
    cease: { base: 'cease', v_ing: 'ceasing', v2_ed: 'ceased', v2_irregular: null, v3: 'ceased' },
    chair: { base: 'chair', v_ing: 'chairing', v2_ed: 'chaired', v2_irregular: null, v3: 'chaired' },
    change: { base: 'change', v_ing: 'changing', v2_ed: 'changed', v2_irregular: null, v3: 'changed' },
    cheer: { base: 'cheer', v_ing: 'cheering', v2_ed: 'cheered', v2_irregular: null, v3: 'cheered' },
    clear: { base: 'clear', v_ing: 'clearing', v2_ed: 'cleared', v2_irregular: null, v3: 'cleared' },
    close: { base: 'close', v_ing: 'closing', v2_ed: 'closed', v2_irregular: null, v3: 'closed' },
    come: { base: 'come', v_ing: 'coming', v2_ed: null, v2_irregular: 'came', v3: 'come' },
    cost: { base: 'cost', v_ing: 'costing', v2_ed: null, v2_irregular: 'cost', v3: 'cost' },
    develop: { base: 'develop', v_ing: 'developing', v2_ed: 'developed', v2_irregular: null, v3: 'developed' },
    dismiss: { base: 'dismiss', v_ing: 'dismissing', v2_ed: 'dismissed', v2_irregular: null, v3: 'dismissed' },
    do: { base: 'do', v_ing: 'doing', v2_ed: null, v2_irregular: 'did', v3: 'done' },
    draw: { base: 'draw', v_ing: 'drawing', v2_ed: null, v2_irregular: 'drew', v3: 'drawn' },
    earn: { base: 'earn', v_ing: 'earning', v2_ed: 'earned', v2_irregular: null, v3: 'earned' },
    explore: { base: 'explore', v_ing: 'exploring', v2_ed: 'explored', v2_irregular: null, v3: 'explored' },
    face: { base: 'face', v_ing: 'facing', v2_ed: 'faced', v2_irregular: null, v3: 'faced' },
    fall: { base: 'fall', v_ing: 'falling', v2_ed: null, v2_irregular: 'fell', v3: 'fallen' },
    feel: { base: 'feel', v_ing: 'feeling', v2_ed: null, v2_irregular: 'felt', v3: 'felt' },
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
    keep: { base: 'keep', v_ing: 'keeping', v2_ed: null, v2_irregular: 'kept', v3: 'kept' },
    land: { base: 'land', v_ing: 'landing', v2_ed: 'landed', v2_irregular: null, v3: 'landed' },
    launch: { base: 'launch', v_ing: 'launching', v2_ed: 'launched', v2_irregular: null, v3: 'launched' },
    lead: { base: 'lead', v_ing: 'leading', v2_ed: null, v2_irregular: 'led', v3: 'led' },
    lend: { base: 'lend', v_ing: 'lending', v2_ed: null, v2_irregular: 'lent', v3: 'lent' },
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
    resolve: { base: 'resolve', v_ing: 'resolving', v2_ed: 'resolved', v2_irregular: null, v3: 'resolved' },
    run: { base: 'run', v_ing: 'running', v2_ed: null, v2_irregular: 'ran', v3: 'run' },
    save: { base: 'save', v_ing: 'saving', v2_ed: 'saved', v2_irregular: null, v3: 'saved' },
    set: { base: 'set', v_ing: 'setting', v2_ed: null, v2_irregular: 'set', v3: 'set' },
    share: { base: 'share', v_ing: 'sharing', v2_ed: 'shared', v2_irregular: null, v3: 'shared' },
    skip: { base: 'skip', v_ing: 'skipping', v2_ed: 'skipped', v2_irregular: null, v3: 'skipped' },
    spend: { base: 'spend', v_ing: 'spending', v2_ed: null, v2_irregular: 'spent', v3: 'spent' },
    stab: { base: 'stab', v_ing: 'stabbing', v2_ed: 'stabbed', v2_irregular: null, v3: 'stabbed' },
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

// idiom (thành ngữ)
const VOCAB_IDIOMS_RAW = {
    title: "Idioms",
    color: "#7700ff",
    words: [
        { "word": "about to", "type": "idm", "examples": [], "pron": "/əˈbaʊt tuː/", "meaning": "sắp sửa, chuẩn bị làm gì (ngay tức thì)" },
        { "word": "after all", "type": "idm", "examples": [], "pron": "/ˈæftər ɔːl/", "meaning": "sau cùng, xét cho cùng, rốt cuộc thì" },
        { "word": "at least", "type": "idm", "examples": [], "pron": "/ət liːst/", "meaning": "ít nhất, dù sao thì (điều an ủi là...)" },
        { "word": "break the news", "type": "idm", "examples": [], "pron": "/breɪk ðə nuːz/", "meaning": "báo tin (thường là tin quan trọng hoặc tin xấu)" },
        { "word": "cost an arm and a leg", "type": "idm", "examples": [], "pron": "/kɔːst ən ɑːrm ənd ə leɡ/", "meaning": "đắt cắt cổ, tốn rất nhiều tiền" },
        { "word": "dead-end job", "type": "idm", "examples": [], "pron": "/ˌded ˈend dʒɑːb/", "meaning": "công việc bế tắc, không có cơ hội thăng tiến" },
        { "word": "face it", "type": "idm", "examples": [], "pron": "/feɪs ɪt/", "meaning": "nhìn thẳng vào sự thật, chấp nhận thực tế khó khăn" },
        { "word": "give one the creeps", "type": "idm", "examples": [], "pron": "/ɡɪv wʌn ðə kriːps/", "meaning": "làm ai đó rùng mình, nổi da gà, ghê sợ" },
        { "word": "go back to the drawing board", "type": "idm", "examples": [], "pron": "/ɡoʊ bæk tə ðə ˈdrɔː.ɪŋ bɔːrd/", "meaning": "làm lại từ đầu (vì lần trước thất bại)" },
        { "word": "go belly-up", "type": "idm", "examples": [], "pron": "/ɡoʊ ˈbel.i ʌp/", "meaning": "phá sản, sập tiệm" },
        { "word": "give someone the ax", "type": "idm", "examples": [], "pron": "/ɡɪv ˈsʌm.wʌn ði æks/", "meaning": "sa thải, đuổi việc ai đó" },
        { "word": "lose one's temper", "type": "idm", "examples": [], "pron": "/luːz wʌnz ˈtem.pər/", "meaning": "mất bình tĩnh, nổi nóng, nổi giận" },
        { "word": "make up one's mind", "type": "idm", "examples": [], "pron": "/meɪk ʌp wʌnz maɪnd/", "meaning": "quyết định, đưa ra quyết định" },
        { "word": "no point in", "type": "idm", "examples": [], "pron": "/noʊ pɔɪnt ɪn/", "meaning": "chẳng ích gì, vô ích khi làm gì" },
        { "word": "put up with", "type": "idm", "examples": [], "pron": "/pʊt ʌp wɪð/", "meaning": "chịu đựng, nhẫn nhịn" },
        { "word": "real flop", "type": "idm", "examples": [], "pron": "/rɪəl flɑːp/", "meaning": "thất bại thảm hại, sự thất bại hoàn toàn" },
        { "word": "save the day", "type": "idm", "examples": [], "pron": "/seɪv ðə deɪ/", "meaning": "cứu vãn tình thế, giải nguy kịp lúc" },
        { "word": "sharp as a tack", "type": "idm", "examples": [], "pron": "/ʃɑːrp əz ə tæk/", "meaning": "rất thông minh, sắc sảo, nhanh trí" },
        { "word": "talk over", "type": "idm", "examples": [], "pron": "/tɔːk ˈoʊ.vər/", "meaning": "thảo luận, bàn bạc kỹ lưỡng" },
        { "word": "top dollar", "type": "idm", "examples": [], "pron": "/tɑːp ˈdɑː.lər/", "meaning": "giá cao nhất, rất nhiều tiền" },

        // lesson2
        { "word": "change one's mind", "type": "idm", "examples": [], "pron": "/tʃeɪndʒ wʌnz maɪnd/", "meaning": "thay đổi ý kiến hoặc quyết định" },
        { "word": "easier said than done", "type": "idm", "examples": [], "pron": "/ˈiː.zi.ər sed ðæn dʌn/", "meaning": "nói thì dễ, làm mới khó" },
        { "word": "get canned", "type": "idm", "examples": [], "pron": "/ɡet kæmd/", "meaning": "bị sa thải, mất việc" },
        { "word": "hang in there", "type": "idm", "examples": [], "pron": "/hæŋ ɪn ðer/", "meaning": "kiên trì lên, cố gắng giữ vững, đừng bỏ cuộc" },
        { "word": "if worse comes to worst", "type": "idm", "examples": [], "pron": "/ɪf wɜːrs kʌmz tə wɜːrst/", "meaning": "trong trường hợp xấu nhất" },
        { "word": "keep one's chin up", "type": "idm", "examples": [], "pron": "/kiːp wʌnz tʃɪn ʌp/", "meaning": "giữ tinh thần lạc quan, ngẩng cao đầu" },
        { "word": "last resort", "type": "idm", "examples": [], "pron": "/ˌlæst rɪˈzɔːrt/", "meaning": "phương án cuối cùng, giải pháp sau cùng" },
        { "word": "live from hand to mouth", "type": "idm", "examples": [], "pron": "/lɪv frəm hænd tə maʊθ/", "meaning": "sống chật vật, làm đủ ăn qua ngày" },
        { "word": "look on the bright side", "type": "idm", "examples": [], "pron": "/lʊk ɑːn ðə braɪt saɪd/", "meaning": "nhìn vào mặt tích cực, lạc quan" },
        { "word": "make ends meet", "type": "idm", "examples": [], "pron": "/meɪk endz miːt/", "meaning": "xoay xở đủ sống, cân đối chi tiêu" },
        { "word": "make up one's mind", "type": "idm", "examples": [], "pron": "/meɪk ʌp wʌnz maɪnd/", "meaning": "quyết định, đưa ra quyết định" },
        { "word": "out of work", "type": "idm", "examples": [], "pron": "/aʊt əv wɜːrk/", "meaning": "thất nghiệp, không có việc làm" },
        { "word": "right-hand man", "type": "idm", "examples": [], "pron": "/ˌraɪt.hænd ˈmæn/", "meaning": "cánh tay phải, cộng sự/nhân viên đắc lực nhất" },
        { "word": "set eyes on", "type": "idm", "examples": [], "pron": "/set aɪz ɑːn/", "meaning": "nhìn thấy, chạm mắt lần đầu" },
        { "word": "stab someone in the back", "type": "idm", "examples": [], "pron": "/stæb ˈsʌm.wʌn ɪn ðə bæk/", "meaning": "đâm sau lưng, phản bội ai đó" },
        { "word": "stressed out", "type": "idm", "examples": [], "pron": "/strest aʊt/", "meaning": "căng thẳng tột độ, áp lực nặng nề" },
        { "word": "tell off", "type": "idm", "examples": [], "pron": "/tel ɔːf/", "meaning": "mắng, quở trách thẳng thừng" },
        { "word": "thank goodness", "type": "idm", "examples": [], "pron": "/θæŋk ˈɡʊd.nəs/", "meaning": "tạ ơn trời, may quá" },
        { "word": "think big", "type": "idm", "examples": [], "pron": "/θɪŋk bɪɡ/", "meaning": "nghĩ lớn, đặt mục tiêu cao" },
        { "word": "what's the matter", "type": "idm", "examples": [], "pron": "/wʌts ðə ˈmæt.ər/", "meaning": "có chuyện gì thế, có vấn đề gì vậy" },
        { "word": "when pigs fly", "type": "idm", "examples": [], "pron": "/wen pɪɡz flaɪ/", "meaning": "không bao giờ xảy ra (mùa quýt)" },
        { "word": "when pigs fly", "type": "idm", "examples": [], "pron": "/wen pɪɡz flaɪ/", "meaning": "không bao giờ xảy ra (mùa quýt)" },

         // other
        { "word": "keep one's cool", "type": "idm", "examples": [], "pron": "/kiːp wʌnz kuːl/", "meaning": "giữ bình tĩnh" },
    ]
};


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

function expandPhraseVariants(phrase, verbMap, placeholderMap) {
    const clean = String(phrase || '').trim();
    if (!clean) return [];

    // Bước 1: Bung động từ đầu cụm qua kVerbForms
    let variants = expandCollocationNames(clean, verbMap);

    // Bước 2: Bung các placeholder (one's, someone, ...) qua kPlaceholderForms
    Object.keys(placeholderMap || {}).forEach(function (token) {
        const replacements = placeholderMap[token];
        if (!Array.isArray(replacements) || !replacements.length) return;

        const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp('\\b' + escaped + '\\b', 'gi');
        const next = [];
        const seen = Object.create(null);

        variants.forEach(function (item) {
            if (regex.test(item)) {
                replacements.forEach(function (rep) {
                    const replaced = item.replace(regex, rep);
                    const key = replaced.toLowerCase();
                    if (!seen[key]) {
                        seen[key] = true;
                        next.push(replaced);
                    }
                });
            } else {
                const key = item.toLowerCase();
                if (!seen[key]) {
                    seen[key] = true;
                    next.push(item);
                }
            }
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
        names.forEach(function (name) {
            const key = name.toLowerCase();
            if (seen[key]) return;
            seen[key] = true;

            out.push({
                word: name,
                type: defaultType,
                examples: Array.isArray(item.examples) ? item.examples.slice() : [],
                pronunciation: String(item.pron || item.pronunciation || '').trim(),
                meaning: String(item.meaning || '').trim(),
                category_name: title,
                color: color,
                noun: Boolean(opts.noun)
            });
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