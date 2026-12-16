
Helper_saveDB = function(key, val = 0) {
	if (!key || key.trim().length===0) return
	localStorage.setItem(key, val);
}

Helper_loadInt = function(key, defVal = 0) {
	if (localStorage.hasOwnProperty(key)) {
		return parseInt(localStorage[key].trim());
	} else Helper_saveDB(key, defVal)
	return defVal;
}
Helper_loadFloat = function(key, defVal = 0) {
	if (localStorage.hasOwnProperty(key)) {
		return parseFloat(localStorage[key].trim());
	} else Helper_saveDB(key, defVal)
	return defVal;
}

Helper_loadStr = function(key, defVal = '') {
	if (localStorage.hasOwnProperty(key)) {
		return localStorage[key].trim();
	} else Helper_saveDB(key, defVal)
	return defVal;
}

Helper_loadAudioLoop = function() {
	return Helper_loadInt(kAudioLoopSaveKey, 1)
}

Helper_saveAudioLoop = function(val) {
	return Helper_saveDB(kAudioLoopSaveKey, val)
}


Helper_SeqNoteFetchDB = function() 
{
	return Helper_loadStr("vocaNotedSeq", "")
}

Helper_NoteFetchDB = function() 
{
	let dataWords = []
	const kDatabase = Helper_SeqNoteFetchDB()
	if (!kDatabase) return []

	let dates = kDatabase.trim().split("|").filter(String);
	for (var i = 0; i < dates.length; i++) 
	{
		let dateData = dates[i]
		const spt =  dateData.split('#')
		if (spt.length < 2) continue
		const words = spt[1].split('@').filter(String)
		if ( words.length	== 0 ) continue;
		const json = {
			date: spt[0],
			words: words
		}
		dataWords.push(json)
	}
//	console.log(dataWords)
	return dataWords;
}

Helper_NoteWordKey = function(word)
{
	let s = String(word == null ? '' : word).replace(/(<([^>]+)>)/ig, ' ').trim();
	if (!s) return '';
	// Legacy saved full string ("word (n) /ipa/ meaning") -> chi so sanh headword.
	const cut = s.search(/\s+[\(\/]/);
	if (cut > 0) s = s.substring(0, cut);
	// Du lieu cu co the dinh meaning tieng Viet / Google translate vao sau word.
	const viRe = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
	const parts = s.split(/\s+/);
	for (let i = 0; i < parts.length; i++) {
		if (viRe.test(parts[i])) {
			s = parts.slice(0, i).join(' ');
			break;
		}
	}
	s = s.replace(/\s+[-–—|]\s+.*$/, '');
	return s.replace(/^["'“”‘’(\[{.,!?;:\s]+|["'“”‘’)\]}.,!?;:\s]+$/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
}

Helper_IsWordSavedBefore = function(word) 
{
  const target = Helper_NoteWordKey(word)
  if (!target) return false

  // Check truc tiep tren raw localStorage: tranh truong hop du lieu cu bi loi
  // format (meaning/Google translate/ky tu phan cach) lam parse bi sai.
  const raw = Helper_SeqNoteFetchDB().toLowerCase()
  if (raw) {
    const esc = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const re = new RegExp('(^|[^a-z0-9])' + esc + '([^a-z0-9]|$)', 'i')
    if (re.test(raw)) return true
  }

  const days = Helper_NoteFetchDB()
  for (let i = 0; i < days.length; i++) {
    const words = days[i].words || []
    for (let k = 0; k < words.length; k++) {
      if (Helper_NoteWordKey(words[k]) === target) return true
    }
  }
  return false
} 

Helper_NoteRemoveWord = function(word, date) 
{
	let prev = Helper_SeqNoteFetchDB()
	let arr = prev.split('|').filter(String)
	const idx = arr.findIndex(ele => ele.includes(date))
	if (idx >= 0 ) // edit
	{
		let words = arr[idx].split('#')[1].split('@').filter(String)
		words = words.filter(ele => ele !== word)

		if (words.length > 0 ) 
		{
			const editedDate = '|' + date + '#' + words.join('@')
			// re-init 
			arr[idx] = editedDate
		} else
		{
			//remove date due to blank data
			arr.splice(idx, 1)
		}

		arr = arr.join('|')
		Helper_saveDB("vocaNotedSeq", arr);
	}
}

Helper_NoteClearDB = function() 
{
	Helper_saveDB("vocaNotedSeq", '');
}

// add
Helper_NoteAddWordToDB = function(word) 
{
	if (Helper_IsWordSavedBefore(word)) return false;
	let prev = Helper_SeqNoteFetchDB()
	let arr = prev.split('|').filter(String)
	const date = Helper_GetNow()
	const idx = arr.findIndex(ele => ele.includes(date))
	if (idx >= 0 ) // edit
	{
		let obj = arr[idx]
		obj += '@' + word
		arr[idx] = obj

		prev = arr.join('|')
	}
	else // add new
	{
		prev += '|' + date + '#' + word
	}

	Helper_saveDB("vocaNotedSeq", prev);
	return true;
}
