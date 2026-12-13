let WORD_FAMILY_DATA = [
	"true (a) | truly (adv) | truth (n) | truthful (a) | truthfulness (n)",
	"fortunate (a) | unfortunate (a)",
	"unlucky (a) | lucky (a)",
	"enjoyable (a) | enjoy (v)",
	"inaccurate (a) | accurate (a)",
	"information (n) | misinformation (n)",
	"natural (a) | nature (n) | naturalness (n)",
	"photograph (n) | photography (n) | photographic (a)",
	"archaeological (a) | archaeology (n) | archaeologist (n)",   // khảo cổ học
	"approach (n,v) | approachable (a)",
	"itching (n)| itchy (a)",				// ngứa
	"invent (v)| inventor (n) | invention (n)",
	"investigation (n)| investigate (v) | investigative (a) | investigatory (a)",
	"define (v)| redefine (v)",
	"motivational (a)| motivation (n) | motivate (v)",
	"construction (n)| reconstruction (n)",
	"secure (a)| security (n)",
	"competition (n)| compete (v) | competitor (n)",
	"flexibility (n)| flexible (v)",
	"reservation (n)| reserve (v)",
	"conservation (n)| conserve (v)",
	"defense (n)| defender (n)| defend (n)",
	"environment (n)| environmental (a)| environmentally (adv)",
	"erosion (n)| erode (v)",			// xói mòn
	"extent (n)| extend (v)",
	"extensive (a)| extensively (adv)",
	"pollution (n)| pollutant (n)| pollute (v)",
	"stability (n)| stabilize (v)| stable (a)",
	"evolution (n)| evolve (v)| evolutionary (a)",
	"fascination (n)| fascinate (v)| fascinating (a)",
	"migration (n)| migrant (n)| migrate (v)| migratory (a)",							// di cư
	"navigation (n)| navigator (n)| navigate (v)| navigational (a)",					// điều hướng
	"observation (n)| observer (n)| observe (v)| observant (a)",
	"adaptation (n)| adapt (v)| adaptable (a)",
	"observation (n)| observer (n)| observe (v)| observant (a)",
	"adaptation (n)| adapt (v)| adaptable (a)",
	"diversity (n)| diversification (n)| diversify (v)| diverse (a)",
	"extreme (n)| extreme (a)| extremely (adv)",
	"resilience (n)| resilient (a)| resiliently (adv)",
	"stress (n,v)| stressor (n)| stressful (a)",
	"violence (n)| violent (a)| violently (adv)",
	"complication (n)| complicate (v)| complicated (a)",
	"comfortable (a)| uncomfortable (a)",
	"coordination (n)| coordinate (v)| coordinated (a)",
	"demonstration (n)| demonstrate (v)| demonstrative (a)",
	"performance (n)| performer (n)| perform (v)",
	"tolerance (n)| tolerant (a)| tolerate (v)",
	"peace (n)| peaceful (a)| peacefully (adv)",
	"anxiety (n)| anxious (a)| anxiously (adv)",
	"protester (n)| protest (n,v)| protesting (a)",
	"vision (n)| visual (a)| visually (adv)",
	"development (n)| developer (n)| develop (v)",
	"entertainment (n)| entertainer (n)| entertain (v)| entertaining (a)",
	"revolution (n)| revolutionary (a)| revolutionize (v)",
	"permanence (n)| permanent (a)| permanently (adv)",
	"popularity (n)| popularize (v)| popular (a) | popularly (adv)",
	"survival (n)| survivor (n)",
	"trainer (n)| train (v)| trained (a)",
	"despicable (n)| deceitful  (a)| dishonest (a) | caddish (a) | deceitfully (adv) | dishonestly (adv)",
	"authority (n)| authorize (v)| authoritative (a)| authoritatively (adv)",
	"deliberation (n)| deliberate (v)| deliberate (a)| deliberately (adv)",
	"emotion (n)| emotionally (adv)| emotional (a)",
	"industry (n)| industrial (a) | industrious (a)| industriously (adv)",
	"intellect (n)| intellectual (n,a) | intellectually (adv)",
	"reluctance (n)| reluctant (a)| reluctantly (adv)",
	"efficiency (n)| efficiency (a)| efficiently (adv)",
	"generator (n)| generation (n)| generate (v)",
	"illuminator (n)| illumination (n)| illuminate (v)",
	"innovation (n)| innovator (n)| innovative (a)",
	"intensity (n)| intensify (v)| intense (a)| intensely (adv)",
	"reflector (n)| reflection (n)| reflect (v)| reflective (a)",
	"architect (n)| architecture (n)| architectural (a)| architecturally (adv)",
	"decoration (n)| decorator (n)| decorate (v)| decorative (a)",
	"destruction (n)| destroy (v)| destructive (a)",
	"disruption (n)| disrupt (v)| disruptive (a)",
	"expansion (n)| expand (v)| expandable (a)",
	"operation (n)| operator (n)| operate (v)",
	"importance (n)| important (a)| importantly (adv)",
	"appeal (n,v) | appealing (a)",
	"class (n)| classification (n)| classify (v)",
	"commuter (n)| commute (n,v)",					// đi lại
	"consumer (n)| consumption (n) | consumer (v)",
	"mark (n)| mark (v) | marked (a) | markedly (adv)",
	"money (n)| monetary (a) | monetarily (adv)",
	"agriculture (n)| agricultural (a) | agriculturally (adv)",
	"culture (n)| cultural (a) | culturally (adv)",   //
	"creator (n)| creation (n) | create (v) | creative (a) | creatively (adv)",
	"excavation (n)| excavator (n) | excavate (v)",
	"literacy (n)| illiteracy (n) | literate (a) | illiterate (a)",
	"mythology (n)| myth (n) | mythological (a)",
	"specialty (n)| specialization (n) | specialize (v) | specialized (a)",
	"difficulty (n)| difficult (a) | difficultly (adv)",
	"kindness (n)| kind (a) | kindly (adv)",
	"consistency (n)| consistent (a) | consistently (adv)",
	"responsibility (n)| responsible (a) | responsibly (adv) | inresponsible (a) | irresponsibly (adv)",   // trách nhiệm
	"cooperative (a)| cooperate (v) | cooperation (n) | cooperatively (adv)",   // hợp tác
	"curious (a)| curiosity (n) | curiously (adv)",   // tò mò												
]


function getWordFamily(word)
{
	word = word.toLowerCase()
	var arr = []
	for (var i = 0; i < WORD_FAMILY_DATA.length; i++) 
	{
		let words = WORD_FAMILY_DATA[i];
		if (IsExisted(words, word))
		{
			arr = words.split('|')
			arr = arr.filter(e => !IsSameLookupWord(e, word))
			break
		}
	}
	var rr = arr.map(e => e.trim()).filter(Boolean).join(' · ')
	return rr
}


//	console.log( getWordFamily('information'))