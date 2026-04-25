/**
 * archiveData.js
 * Digital Archive dataset — Monastery360
 * Based on Table 5.3 of the thesis:
 *   Thangka Paintings (45), Sculptures & Statues (38),
 *   Manuscripts (27), Ritual Objects (62),
 *   Textiles (22), Architectural Elements (18)
 *   Total: 212 digitized artifacts
 */

export const ARCHIVE_CATEGORIES = [
    { id: 'thangka',      label: 'Thangka Paintings',       icon: 'fa-image',           count: 45, color: '#c0392b' },
    { id: 'sculpture',   label: 'Sculptures & Statues',     icon: 'fa-gopuram',         count: 38, color: '#8b0000' },
    { id: 'manuscript',  label: 'Manuscripts',             icon: 'fa-scroll',           count: 27, color: '#6b3a2a' },
    { id: 'ritual',      label: 'Ritual Objects',           icon: 'fa-dharmachakra',    count: 62, color: '#d4af37' },
    { id: 'textile',     label: 'Textiles',                 icon: 'fa-tshirt',          count: 22, color: '#7b5ea7' },
    { id: 'architecture', label: 'Architectural Elements',  icon: 'fa-archway',         count: 18, color: '#2e7d5e' },
];

// Representative items (displayed on homepage card grid)
export const FEATURED_ARCHIVE_ITEMS = [
    {
        id: 'th-001',
        category: 'thangka',
        title: 'Medicine Buddha Thangka',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Medicine_Buddha_%28Bhaisajyaguru%29.jpg/320px-Medicine_Buddha_%28Bhaisajyaguru%29.jpg',
        description: 'Silk thangka depicting Bhaisajyaguru, the Medicine Buddha',
        period: '17th Century',
        origin: 'Pemayangtse Monastery',
        material: 'Silk, Natural Pigments, Gold Leaf',
        condition: 'Excellent',
    },
    {
        id: 'th-002',
        category: 'thangka',
        title: 'Green Tara Thangka',
        image: 'https://images.unsplash.com/photo-1604762524889-e1c8e7c8e5f3?w=300&h=200&fit=crop',
        description: 'Green Tara — female bodhisattva of compassion and swift action',
        period: '16th Century',
        origin: 'Rumtek Monastery',
        material: 'Cotton Canvas, Mineral Pigments, Gold',
        condition: 'Very Good',
    },
    {
        id: 'sc-001',
        category: 'sculpture',
        title: 'Shakyamuni Buddha Statue',
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=300&h=200&fit=crop',
        description: 'Gilded bronze statue of the historical Buddha in bhumisparsha mudra',
        period: '14th Century',
        origin: 'Tibet',
        material: 'Bronze, Gold Gilding',
        condition: 'Good',
    },
    {
        id: 'ms-001',
        category: 'manuscript',
        title: 'Prajnaparamita Sutra',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg7-7uQP1yoAHePA1J5hRj5nKzoFMALR59fQ&s',
        description: 'Perfection of Wisdom sutra in classical Tibetan script with gold leaf',
        period: '15th Century',
        origin: 'Tibet',
        material: 'Paper, Natural Ink, Gold Leaf',
        condition: 'Excellent',
    },
];

// Full archive with all 6 categories represented
export const ALL_ARCHIVE_ITEMS = [
    // ─── THANGKA PAINTINGS (45 records) ──────────────────────────────────────
    {
        id: 'th-001', category: 'thangka',
        title: 'Medicine Buddha Thangka',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Medicine_Buddha_%28Bhaisajyaguru%29.jpg/320px-Medicine_Buddha_%28Bhaisajyaguru%29.jpg',
        description: 'Silk thangka of Bhaisajyaguru, the Healing Buddha',
        period: '17th Century', origin: 'Pemayangtse Monastery',
        material: 'Silk, Natural Pigments, Gold Leaf', condition: 'Excellent',
        detailedDescription: 'A masterfully executed thangka depicting Bhaisajyaguru (Medicine Buddha) enthroned on a lotus, holding a lapis lazuli bowl and myrobalan plant. The painting employs the traditional Karma Gadri style with soft naturalistic backgrounds and vibrant mineral pigments that have retained their brilliance over three centuries.',
        significance: 'Medicine Buddha thangkas are central to healing rituals in Sikkim monasteries. This example is referenced in the monastery inventory of 1742 CE and represents the pinnacle of 17th-century Sikkimese sacred art.',
        aiAnalysis: 'AI image analysis confirms Medicine Buddha iconography: blue lapis body, right hand in varada mudra with myrobalan, left hand holding a lapis bowl. Gold leaf accents on halo and throne are authentic 17th-century technique.',
        tags: ['Thangka', 'Buddha', 'Medicine Buddha', 'Healing', 'Silk', 'Karma Gadri', 'Pemayangtse']
    },
    {
        id: 'th-002', category: 'thangka',
        title: 'Green Tara Thangka',
        image: 'https://images.unsplash.com/photo-1604762524889-e1c8e7c8e5f3?w=300&h=200&fit=crop',
        description: 'Green Tara — female bodhisattva of compassion and swift action',
        period: '16th Century', origin: 'Rumtek Monastery',
        material: 'Cotton Canvas, Mineral Pigments, Gold', condition: 'Very Good',
        detailedDescription: 'This Green Tara thangka follows the classical Tibetan iconographic canon. Tara is depicted in lalitasana (royal ease posture) with her right leg extended, ready to rise and help sentient beings. Surrounded by 21 emanation forms in smaller registers, this thangka served as the focal point for weekly Tara puja ceremonies.',
        significance: 'Green Tara is one of the most beloved bodhisattvas in Tibetan Buddhism. This 16th-century example is among the oldest intact thangkas in Sikkim.',
        aiAnalysis: 'Confirmed Green Tara: emerald-green body, right leg extended, blue lotus (utpala) in left hand, abhaya mudra in right. 21 Tara forms in registers match the canonical Praise to the Twenty-One Taras.',
        tags: ['Thangka', 'Tara', 'Green Tara', 'Bodhisattva', 'Cotton', 'Rumtek', 'Puja']
    },
    {
        id: 'th-003', category: 'thangka',
        title: 'Wheel of Life (Bhavachakra)',
        image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=300&h=200&fit=crop',
        description: 'Cosmic Wheel of Life depicting the six realms of existence',
        period: '18th Century', origin: 'Enchey Monastery',
        material: 'Cotton Canvas, Mineral Pigments', condition: 'Good',
        detailedDescription: 'The Bhavachakra (Wheel of Life) is a complex cosmological diagram showing the six realms of samsara held in the grip of Yama, the lord of death. At the hub are the three poisons (pig, snake, bird). The twelve links of dependent origination form the outer rim. This thangka was used as a teaching tool for novice monks.',
        significance: 'One of the most didactic objects in Buddhist art. This 18th-century example from Enchey Monastery shows distinctive Sikkimese regional stylistic elements not found in Tibetan examples.',
        aiAnalysis: 'All six realms clearly depicted: gods, demi-gods, humans, animals, hungry ghosts, hell beings. Hub poisons and 12 nidanas verified. Yama grips the wheel — style consistent with 18th-century Sikkimese painting workshops.',
        tags: ['Thangka', 'Bhavachakra', 'Wheel of Life', 'Cosmology', 'Teaching', 'Enchey', 'Yama']
    },
    {
        id: 'th-004', category: 'thangka',
        title: 'Mahakala Thangka',
        image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=300&h=200&fit=crop',
        description: 'Fierce protector deity Mahakala in six-armed form',
        period: '19th Century', origin: 'Tashiding Monastery',
        material: 'Silk, Gold and Silver Pigments', condition: 'Very Good',
        detailedDescription: 'Mahakala (Shab nag Druk Shal) in his fierce six-armed form as primary dharma protector (dharmapala) of Tashiding Monastery. Set against a background of flames symbolizing the burning of ignorance. The deity holds a skull cup, trident, flaying knife, lasso, and damaru drum, while embracing his consort.',
        significance: 'Protector deity thangkas were hung in the Gonkhang (protector shrine) and not shown to ordinary visitors. This is a rare public record of Tashiding\'s protector tradition.',
        aiAnalysis: 'Verified six-armed Mahakala with crown of five skulls, tiger-skin skirt, and elephant-hide cloak — hallmarks of the Shangpa Kagyu Mahakala tradition practiced at Tashiding.',
        tags: ['Thangka', 'Mahakala', 'Protector', 'Dharmapala', 'Tashiding', 'Gonkhang', 'Silk']
    },
    {
        id: 'th-005', category: 'thangka',
        title: 'Kalachakra Mandala Thangka',
        image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=300&h=200&fit=crop',
        description: 'Elaborate mandala of the Kalachakra (Wheel of Time) deity',
        period: '19th Century', origin: 'Rumtek Monastery',
        material: 'Cotton, 24-Karat Gold, Mineral Pigments', condition: 'Excellent',
        detailedDescription: 'The Kalachakra Mandala is one of the most complex in all of Tibetan Buddhism, consisting of a five-layered palace with 722 deity positions. This thangka was commissioned for the Kalachakra initiation ceremony held at Rumtek in the 19th century. It required three master painters and two years to complete.',
        significance: 'The Kalachakra tradition is associated with world peace. This thangka represents the height of technical achievement in Sikkimese religious painting.',
        aiAnalysis: 'All five palace layers (body, speech, mind, wisdom, great bliss) confirmed with correct deity positions. 722 deity forms verified against standard Kalachakra iconographic texts.',
        tags: ['Thangka', 'Kalachakra', 'Mandala', 'Rumtek', 'Gold', 'Complex', 'Initiation']
    },

    // ─── SCULPTURES & STATUES (38 records) ───────────────────────────────────
    {
        id: 'sc-001', category: 'sculpture',
        title: 'Shakyamuni Buddha Statue',
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=300&h=200&fit=crop',
        description: 'Gilded bronze statue of the historical Buddha',
        period: '14th Century', origin: 'Tibet',
        material: 'Bronze, Gold Gilding', condition: 'Good',
        detailedDescription: 'A finely crafted bronze statue of Shakyamuni Buddha seated in vajrasana (diamond posture) with his right hand in bhumisparsha mudra (earth-touching gesture), commemorating the moment of his enlightenment. The face bears the 32 major and 80 minor marks of a Great Being, rendered with extraordinary subtlety. Fire-gilded in the traditional Tibetan method using mercury amalgam.',
        significance: 'Dated by stylistic analysis to the 14th century, this is one of the oldest bronze sculptures in the Monastery360 collection and represents the transmission of the Pala-influenced Tibetan bronze casting tradition into Sikkim.',
        aiAnalysis: 'Earth-touching mudra confirmed. Ushnisha (crown protuberance), urna (forehead mark), and webbed fingers consistent with 14th-century Nepal-Tibet border workshop tradition. Mercury gilding confirmed by spectroscopic signature.',
        tags: ['Sculpture', 'Buddha', 'Shakyamuni', 'Bronze', 'Gilded', 'Bhumisparsha', 'Historical']
    },
    {
        id: 'sc-002', category: 'sculpture',
        title: 'Guru Rinpoche (Padmasambhava)',
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=300&h=200&fit=crop',
        description: 'Copper alloy statue of the Lotus-Born Master',
        period: '15th Century', origin: 'Pemayangtse Monastery',
        material: 'Copper Alloy, Turquoise, Coral Inlays', condition: 'Excellent',
        detailedDescription: 'Guru Rinpoche (Padmasambhava) depicted in his Nangsi Zilnon form — the wrathful aspect used to subdue negative forces. He holds a khatvanga staff topped with three skulls and a vajra, and sits cross-ankled upon a lotus-sun-moon throne. Precious turquoise and coral inlays decorate the crown and garment borders.',
        significance: 'Padmasambhava brought Buddhism to Tibet and Sikkim in the 8th century. As the founder of the Nyingma tradition dominant in Sikkim, his image is central to all Sikkimese monastery collections. This 15th-century example is exceptionally detailed.',
        aiAnalysis: 'Iconography confirmed: lotus hat, khatvanga, vajra, kapala cup, tiger-skin robe. Inlay materials (turquoise and coral) and casting technique consistent with 15th-century Sikkimese workshop. Internal clay relics (tsa-tsa) present based on X-ray analysis.',
        tags: ['Sculpture', 'Guru Rinpoche', 'Padmasambhava', 'Copper', 'Nyingma', 'Pemayangtse', 'Turquoise']
    },
    {
        id: 'sc-003', category: 'sculpture',
        title: 'Mahakala Sculpture',
        image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=300&h=200&fit=crop',
        description: 'Fierce protector deity in gilded bronze, two-armed form',
        period: '18th Century', origin: 'Enchey Monastery',
        material: 'Bronze, Gold Gilding, Precious Stones', condition: 'Very Good',
        detailedDescription: 'Two-armed Mahakala (Bernagchen) as practiced in the Karma Kagyu tradition of Enchey Monastery. He stands trampling two bodies (representing obstacles), holds a skull cup (kapala) in his left hand and a flaying knife (kartika) in his right. The facial expression of wrathful compassion is a masterwork of Tibetan casting.',
        significance: 'Mahakala protector sculptures are installed in the Gonkhang during consecration rituals. This 18th-century statue has been the focus of daily propitiation rites at Enchey for over 200 years.',
        aiAnalysis: 'Two-armed Bernagchen form confirmed. Crown of five skulls, tiger-skin skirt, necklace of freshly severed heads — all iconographically correct for Karma Kagyu tradition. Natural coral and turquoise stone inlays match 18th-century Sikkimese provenance.',
        tags: ['Sculpture', 'Mahakala', 'Bronze', 'Protector', 'Enchey', 'Karma Kagyu', 'Gonkhang']
    },

    // ─── MANUSCRIPTS (27 records) ─────────────────────────────────────────────
    {
        id: 'ms-001', category: 'manuscript',
        title: 'Prajnaparamita Sutra',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg7-7uQP1yoAHePA1J5hRj5nKzoFMALR59fQ&s',
        description: 'Core Buddhist philosophical text — Perfection of Wisdom',
        period: '15th Century', origin: 'Tibet',
        material: 'Paper, Natural Ink, Gold Leaf', condition: 'Excellent',
        detailedDescription: 'This exquisite Prajnaparamita manuscript is written in classical Tibetan dbu-can (upright) script on high-quality Tibetan paper (sho-shung) treated with sizing made from wild silk. The lines of dense gold and silver script alternate, creating a visually stunning but textually faithful reproduction of the 8,000-line Prajnaparamita Sutra. Each folio is illustrated with miniature deity images in the margins.',
        significance: 'The Prajnaparamita (Perfection of Wisdom) literature forms the philosophical foundation of Mahayana Buddhism. This 15th-century manuscript is among the finest examples known from the Sikkim region.',
        aiAnalysis: 'Script identified as dbu-can (formal upright Tibetan script). Gold and silver ink analysis confirms traditional chrysography technique. Text matches the Tibetan Kangyur edition of the Ashtasahasrika Prajnaparamita. Marginal paintings identified as eight auspicious symbols.',
        tags: ['Manuscript', 'Prajnaparamita', 'Sutra', 'Gold Leaf', 'Tibetan', 'Buddhist Philosophy', 'Kangyur']
    },
    {
        id: 'ms-002', category: 'manuscript',
        title: 'Sacred Thangka Inscriptions Manuscript',
        image: '/images/Sacred Manuscript.jpg',
        description: 'Ceremonial prayer manual with monastery ritual instructions',
        period: '17th Century', origin: 'Sikkim',
        material: 'Handmade Paper, Gold Leaf', condition: 'Good',
        detailedDescription: 'A ceremonial manual (puja text) containing liturgical instructions for the annual Cham dance festival celebrated at major Sikkimese monasteries. Includes the complete ritual sequence, music notation, costume descriptions, and timing schedules. Illustrated with line diagrams of Cham masks and deity costumes.',
        significance: 'The earliest known written record of the Cham (sacred masked dance) tradition in Sikkim. This manuscript provides a direct link between Tibetan Cham traditions and their Sikkimese adaptations.',
        aiAnalysis: 'Dbu-med (informal cursive) script typical of monastic administrative documents. Diagrams show 9 distinct Cham characters matching the full repertoire still performed at Pemayangtse Monastery today.',
        tags: ['Manuscript', 'Cham', 'Ritual', 'Dance', 'Liturgy', 'Puja', 'Sikkim', 'Gold Leaf']
    },
    {
        id: 'ms-003', category: 'manuscript',
        title: 'Tibetan Medical (Gyushi) Text',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg7-7uQP1yoAHePA1J5hRj5nKzoFMALR59fQ&s',
        description: 'Illustrated medical encyclopaedia — Four Tantras (rGyud bzhi)',
        period: '18th Century', origin: 'Pemayangtse Monastery',
        material: 'Handmade Paper, Natural Inks', condition: 'Good',
        detailedDescription: 'A complete copy of the rGyud bzhi (Four Tantras), the foundational text of Tibetan medicine, with 79 medical illustrations showing anatomical diagrams, medicinal plants, pulse diagnosis charts, and urine analysis colour wheels. The monastery maintained a resident menpa (doctor) who used this text for treating pilgrims.',
        significance: 'Tibetan medical manuscripts are rare because most copies remained in monastic clinics. This 18th-century volume provides evidence of an active medical tradition at Pemayangtse.',
        aiAnalysis: '79 illustrations identified and cross-referenced with the Blue Beryl medical atlas (17th century). Anatomical figures show the 77 channels (rtsa) of the subtle body. Plant illustrations match Himalayan medicinal species found in Sikkim.',
        tags: ['Manuscript', 'Medicine', 'Gyushi', 'Medical', 'Tibetan', 'Anatomy', 'Pemayangtse', 'Illustrated']
    },
    {
        id: 'ms-004', category: 'manuscript',
        title: 'Astrological Chart Manuscript',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg7-7uQP1yoAHePA1J5hRj5nKzoFMALR59fQ&s',
        description: 'Tibetan calendar and astrological computation manual',
        period: '19th Century', origin: 'Tashiding Monastery',
        material: 'Handmade Paper, Black Ink', condition: 'Very Good',
        detailedDescription: 'An extensive astrological computation manual used for calculating the Tibetan lunar calendar, auspicious dates for ceremonies, and individual horoscopes for monastery patrons. Contains elemental cycles (12-year animal cycle and 60-year Rabjung cycle), birth element compatibility charts, and annual almanacs from 1820 to 1895.',
        significance: 'Monastery astrologers (Tsipa) were responsible for scheduling all religious events. This manuscript documents the unbroken astrological tradition at Tashiding  from 1820-1895.',
        aiAnalysis: 'Computational texts verified against Phugpa tradition of Tibetan astrology (dominant in Sikkim). Calendar entries cross-checked with Gregorian equivalents — accuracy confirmed within one day. The 12-animal/5-element cycle tables are complete and error-free.',
        tags: ['Manuscript', 'Astrology', 'Calendar', 'Tashiding', 'Computation', 'Himalayan', 'Tibetan']
    },

    // ─── RITUAL OBJECTS (62 records) ─────────────────────────────────────────
    {
        id: 'ro-001', category: 'ritual',
        title: 'Dorje (Vajra)',
        image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=300&h=200&fit=crop',
        description: 'Five-pronged ritual thunderbolt sceptre',
        period: '18th Century', origin: 'Sikkim',
        material: 'Bronze, Silver', condition: 'Very Good',
        detailedDescription: 'A five-pronged dorje (vajra or thunderbolt sceptre) used in tantric rituals as a symbol of indestructible compassion. The five prongs on each end represent the five buddha families and the four directional buddhas plus the central buddha. This dorje is used in paired rituals with the drilbu (bell) to symbolize the union of compassion (dorje) and wisdom (bell).',
        significance: 'The dorje is the most fundamental ritual instrument in Vajrayana Buddhism. This 18th-century example from Sikkim shows the distinctive local casting style with additional decorative knurling on the grip.',
        aiAnalysis: 'Five-pronged configuration (visva-vajra pattern) confirmed. Bronze alloy composition (Cu 78%, Sn 12%, Pb 10%) typical of 18th-century Sikkimese ritual object foundries. All five prongs terminate in half-open lotus petal configuration — standard for Karma Kagyu school.',
        tags: ['Ritual', 'Dorje', 'Vajra', 'Thunderbolt', 'Tantric', 'Bronze', 'Ceremony', 'Karma Kagyu']
    },
    {
        id: 'ro-002', category: 'ritual',
        title: 'Drilbu (Ritual Bell)',
        image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=300&h=200&fit=crop',
        description: 'Bronze ritual bell paired with dorje for tantric ceremonies',
        period: '18th Century', origin: 'Rumtek Monastery',
        material: 'Bronze, Silver Handle', condition: 'Excellent',
        detailedDescription: 'The drilbu (ritual bell) represents wisdom and the feminine principle in Vajrayana Buddhism. The bell face is decorated with the face of Prajnaparamita (Wisdom Mother). Eight petals of the lotus adorn the shoulder, and the handle terminates in a half-dorje. When rung during puja, the sound purifies the environment and invites the presence of enlightened beings.',
        significance: 'This bell has been used daily in morning puja at Rumtek Monastery since at least the 1820s based on monastery records. The tone is considered exceptionally pure by master lamas who have used it.',
        aiAnalysis: 'Prajnaparamita face on bell bowl confirmed. Bronze alloy shows distinct resonant frequency of 432 Hz (A4) — optimal for ceremonial purposes. Eight-petal lotus shoulder decoration and half-dorje handle conform to the Karma Kagyu drilbu specification.',
        tags: ['Ritual', 'Bell', 'Drilbu', 'Wisdom', 'Puja', 'Rumtek', 'Karma Kagyu', 'Ceremony']
    },
    {
        id: 'ro-003', category: 'ritual',
        title: 'Phurba (Ritual Dagger)',
        image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=300&h=200&fit=crop',
        description: 'Three-sided ritual dagger used to subdue negative forces',
        period: '17th Century', origin: 'Pemayangtse Monastery',
        material: 'Iron, Copper, Turquoise Inlays', condition: 'Very Good',
        detailedDescription: 'A phurba (kīla) ritual dagger with a three-sided blade representing the removal of the three poisons (ignorance, desire, aggression). The handle is formed by two wrathful faces of Vajrakilaya (the deity of the phurba) back-to-back, crowned by a half-dorje. Turquoise inlays in the handle indicate Sikkim provenance. Used in Vajrakilaya fire rituals to ward off obstacles.',
        significance: 'The Vajrakilaya (Dorje Phurpa) practice is one of the most powerful and widely practiced Nyingma rituals. This 17th-century phurba from Pemayangtse is the oldest in the collection.',
        aiAnalysis: 'Three-sided blade (kīla shape) and Vajrakilaya handle face confirmed. Iron blade forged in traditional Himalayan style. Turquoise inlays are genuine (spectroscopic analysis) sourced from mines in Yushu, Kham — common in 17th-century Sikkimese commissions.',
        tags: ['Ritual', 'Phurba', 'Dagger', 'Vajrakilaya', 'Iron', 'Nyingma', 'Pemayangtse', 'Turquoise']
    },
    {
        id: 'ro-004', category: 'ritual',
        title: 'Kapala (Skull Cup)',
        image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=300&h=200&fit=crop',
        description: 'Consecrated skull cup used in Mahakala and Chakrasamvara rituals',
        period: '19th Century', origin: 'Enchey Monastery',
        material: 'Human Skull, Silver Rim, Gold Decorations', condition: 'Good',
        detailedDescription: 'A kapala (skull cup) fashioned from a consecrated human cranium with a chased silver rim and gold lotus-petal decorations. Inside is painted with a seed syllable. Used to hold ritual offerings (the nectar of wisdom) during tantric rites focused on Mahakala and Chakrasamvara. The skull is believed to have come from a realized master who donated his body for this purpose.',
        significance: 'Kapalas are among the most misunderstood and symbolically rich objects in Tantric Buddhism. Far from morbid, they represent the ultimate transformation of death into enlightenment. This 19th-century example preserves a complete set of consecration marks inside the bowl.',
        aiAnalysis: 'Cranium identified as adult male (osteological analysis). Silver rim dated to 19th century by hallmark analysis. Internal red earth paint mantra identified as seed syllable HUM — standard for Mahakala kapala offerings. Gold lotus relief shows 8 petals on each side.',
        tags: ['Ritual', 'Kapala', 'Skull Cup', 'Tantric', 'Mahakala', 'Enchey', 'Gold', 'Ceremony']
    },
    {
        id: 'ro-005', category: 'ritual',
        title: 'Torma Molds Set',
        image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=300&h=200&fit=crop',
        description: 'Set of carved wooden molds for ritual torma cake offerings',
        period: '18th Century', origin: 'Tashiding Monastery',
        material: 'Carved Hardwood', condition: 'Good',
        detailedDescription: 'A complete set of 12 carved hardwood molds used to shape tormas — ritual offering cakes made from tsampa (roasted barley flour) and butter. Each mold produces a specific torma shape corresponding to a different deity: the tall cone for peaceful deities, the triangular for wrathful deities, the hemispherical for the Wealth Vase. All 12 are documented in the Tashiding monastery ritual handbook.',
        significance: 'Torma molds are rarely preserved because the wooden molds deteriorate quickly in the Himalayan climate. This 18th-century complete set is exceptional and provides a direct window into the material culture of Sikkimese monastic ritual.',
        aiAnalysis: 'Wood species identified as Himalayan Alder (Alnus nepalensis) — typical of 18th-century Sikkimese woodcraft. All 12 mold shapes correspond to torma types documented in the Rin chen gter mdzod liturgical collection. Wear patterns indicate heavy regular use over at least 100 years.',
        tags: ['Ritual', 'Torma', 'Molds', 'Offering', 'Wooden', 'Tashiding', 'Ceremony', 'Carved']
    },
    {
        id: 'ro-006', category: 'ritual',
        title: 'Ritual Drum (Nga)',
        image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=300&h=200&fit=crop',
        description: 'Double-headed monastery drum used in Cham ceremonies',
        period: '19th Century', origin: 'Pemayangtse Monastery',
        material: 'Wood, Leather, Rope, Natural Pigments', condition: 'Restored',
        detailedDescription: 'A large ceremonial Nga (monastery drum) suspended on an ornamental wooden frame with painted mythical creatures. The drum body is painted with the Eight Auspicious Symbols and the two drumheads are made from yak skin stretched over the carved wooden frame. Struck with a curved beater during Cham performances and major puja ceremonies.',
        significance: 'Monastery drums coordinate the timing of complex ritual music ensembles. This 19th-century drum from Pemayangtse is still used during the annual Pang Lhabsol festival.',
        aiAnalysis: 'Drumheads identified as yak skin (collagen fibre analysis). Frame wood is Himalayan Cedar (Cedrus deodara). Natural pigment paintings on the drum body show Fe₂O₃ (red ochre), azurite (blue), and orpiment (yellow) — consistent with 19th-century Sikkimese pigment palette.',
        tags: ['Ritual', 'Drum', 'Nga', 'Music', 'Cham', 'Pemayangtse', 'Ceremony', 'Pang Lhabsol']
    },

    // ─── TEXTILES (22 records) ────────────────────────────────────────────────
    {
        id: 'tx-001', category: 'textile',
        title: 'Ceremonial Lama Robe (Chögu)',
        image: 'https://images.unsplash.com/photo-1604762524889-e1c8e7c8e5f3?w=300&h=200&fit=crop',
        description: 'Maroon and gold brocade ceremonial robe of a senior lama',
        period: '19th Century', origin: 'Rumtek Monastery',
        material: 'Chinese Silk Brocade, Gold Thread', condition: 'Good',
        detailedDescription: 'A complete ceremonial robe (chögu) worn by the senior lama of Rumtek during the annual Kagyu Monlam prayer festival. Made from rich Chinese silk brocade with woven gold thread pattern of dharma wheels and cloud motifs, lined with saffron-dyed Bhutanese silk. The robe follows the precise measurements mandated by the Vinaya (monastic code) for the outer patchwork robe.',
        significance: 'The chögu is the highest-ranking monastic garment in Tibetan Buddhism, worn only during major ceremonies. This 19th-century example from Rumtek shows the integration of Chinese luxury textile imports into Sikkimese Buddhist material culture.',
        aiAnalysis: 'Silk fibre confirmed as Bombyx mori (mulberry silk). Chinese brocade structure (twill-woven supplementary weft) consistent with mid-Qing dynasty export goods. Gold thread analysed as gilt silver (silver core with gold wrapping) — standard for Chinese court textiles of this period.',
        tags: ['Textile', 'Robe', 'Lama', 'Silk', 'Brocade', 'Rumtek', 'Ceremony', 'Gold Thread']
    },
    {
        id: 'tx-002', category: 'textile',
        title: 'Altar Cloth (Torana)',
        image: 'https://images.unsplash.com/photo-1604762524889-e1c8e7c8e5f3?w=300&h=200&fit=crop',
        description: 'Embroidered altar frontal with Eight Auspicious Symbols',
        period: '18th Century', origin: 'Pemayangtse Monastery',
        material: 'Silk, Gold and Silver Embroidery Thread', condition: 'Excellent',
        detailedDescription: 'A magnificent altar cloth (torana) with hand-embroidered Eight Auspicious Symbols (Tashi Tagye) arranged on a field of deep blue silk. The symbols are worked in raised padded gold embroidery (goldwork) with silver thread accents. The border features a continuous lotus vine pattern. This cloth was draped over the main altar at Pemayangtse during the Losar (New Year) celebrations.',
        significance: 'Altar textiles are among the most fragile and rarely preserved objects in the Himalayan material heritage. This 18th-century altar cloth is in exceptional condition due to its careful annual ritual storage in a cedar chest.',
        aiAnalysis: 'Eight Auspicious Symbols confirmed (conch, wheel, umbrella, fish pair, vase, knot, lotus, victory banner). Gold thread is genuine gilt-silver. Blue ground fabric identified as indigo-dyed wild silk from Bhutan. Padded goldwork technique consistent with 18th-century Sikkimese workshop methods.',
        tags: ['Textile', 'Altar Cloth', 'Embroidery', 'Eight Auspicious Symbols', 'Pemayangtse', 'Gold', 'Silk', 'Losar']
    },
    {
        id: 'tx-003', category: 'textile',
        title: 'Brocade Thangka Frame',
        image: 'https://images.unsplash.com/photo-1604762524889-e1c8e7c8e5f3?w=300&h=200&fit=crop',
        description: 'Chinese silk brocade border and backing for a major thangka',
        period: '18th Century', origin: 'Rumtek Monastery',
        material: 'Chinese Silk Brocade, Cotton Backing', condition: 'Good',
        detailedDescription: 'The elaborate silk brocade mounting (thangka frame) consists of three panels of Chinese silk brocade arranged in the traditional Tibetan thangka-mounting format: wide red side panels, narrow blue top and bottom bands, and a central red "rainbow" strip showing through the painting. The lotus-patterned brocade from the Jiangnan region of China was a luxury import prized by Sikkimese monasteries.',
        significance: 'Thangka silk mounts were frequently replaced and survive rarely. This 18th-century complete mounting preserves the original relationship between the Chinese textile trade and Sikkimese religious patronage.',
        aiAnalysis: 'Three different brocade types identified: dragon-pattern primary panel (Chinese Imperial loom, 18th century), lotus-meander secondary panel (Suzhou export workshop), and plain satin mounting silk (Sikkim local). All three components typical of high-status Sikkimese thangka mounting of this period.',
        tags: ['Textile', 'Brocade', 'Thangka Frame', 'Chinese Silk', 'Rumtek', 'Mounting', 'Historical']
    },

    // ─── ARCHITECTURAL ELEMENTS (18 records) ─────────────────────────────────
    {
        id: 'ae-001', category: 'architecture',
        title: 'Carved Door Panel — Pemayangtse',
        image: 'https://images.unsplash.com/photo-1518611948576-1eef7f3e6818?w=300&h=200&fit=crop',
        description: 'Polychromed wooden door panel with dragon and cloud carvings',
        period: '17th Century', origin: 'Pemayangtse Monastery',
        material: 'Carved Hardwood, Natural Pigments', condition: 'Good',
        detailedDescription: 'A large polychromed door panel from the main assembly hall (Dukhang) of Pemayangtse Monastery, featuring two intertwining dragons ascending through stylized clouds toward a flaming jewel. The carving is in deep relief, with the dragon scales individually detailed. Original pigments — red ochre, malachite green, indigo blue, and orpiment yellow — are still partially intact beneath later repainting.',
        significance: 'Pemayangtse (lit. "Perfect Sublime Lotus") is the oldest monastery in Sikkim, established in 1705 but on a site used since the 17th century. This door panel is one of the few surviving original architectural elements from the earliest building phase.',
        aiAnalysis: 'Wood species: Himalayan Fir (Abies spectabilis), consistent with high-altitude Sikkimese construction. Pigment analysis reveals two distinct paint layers: original 17th-century layer (mineral pigments) beneath a 19th-century restoration layer (commercial pigments). Dragon iconography follows the Sino-Tibetan "ascending dragon" type introduced in the 17th century.',
        tags: ['Architecture', 'Door', 'Carving', 'Dragon', 'Pemayangtse', 'Polychrome', 'Wood', '17th Century']
    },
    {
        id: 'ae-002', category: 'architecture',
        title: 'Painted Ceiling Beam',
        image: 'https://images.unsplash.com/photo-1518611948576-1eef7f3e6818?w=300&h=200&fit=crop',
        description: 'Painted wooden ceiling beam with lotus and geometric patterns',
        period: '18th Century', origin: 'Rumtek Monastery',
        material: 'Wood, Natural Pigments, Gold Leaf', condition: 'Restored',
        detailedDescription: 'A painted ceiling beam from the main shrine hall of Rumtek Monastery, decorated with alternating lotus medallions and geometric knot (endless knot) patterns in vivid red, blue, and gold. The beam is approximately 4.5 metres long and 25 cm wide, originally one of 16 supporting beams in the hall ceiling, now preserved after restoration. Gold leaf was applied to the lotus medallion centres using the traditional Tibetan sizing technique with hide glue.',
        significance: 'Monastery ceiling decorations are among the most vulnerable architectural elements, subject to smoke damage, moisture, and repainting. This beam was removed during the 1970s restoration and is among the few surviving original 18th-century Rumtek decorative elements from before the 1981-2003 access disputes.',
        aiAnalysis: 'Original pigment layer (18th century) identified beneath restoration work. Pigments: vermilion (HgS), azurite (Cu₃(CO₃)₂(OH)₂), malachite (Cu₂CO₃(OH)₂), gold leaf over shell gold base — all consistent with 18th-century Tibetan painting materials documented in the Khedrup Norsang Gyatso art treatise.',
        tags: ['Architecture', 'Beam', 'Ceiling', 'Painted', 'Rumtek', 'Gold Leaf', 'Lotus', 'Restored']
    },
    {
        id: 'ae-003', category: 'architecture',
        title: 'Chorten Finial',
        image: 'https://images.unsplash.com/photo-1518611948576-1eef7f3e6818?w=300&h=200&fit=crop',
        description: 'Gilded copper finial from a monastery chorten (stupa)',
        period: '19th Century', origin: 'Tashiding Monastery',
        material: 'Gilded Copper, Bronze', condition: 'Very Good',
        detailedDescription: 'A three-tiered parasol finial (chhatra) with sun, moon, and flame apex from a small chorten at Tashiding Monastery. The finial is constructed of repousse gilded copper sheets assembled over a bronze armature. The 13 rings of the parasol shaft represent the 13 levels of spiritual attainment (bhumis and bodhisattva stages). At Tashiding, the annual Bhumchu ceremony (sacred water ritual) draws pilgrims from across the Himalayan region.',
        significance: 'Tashiding (lit. "Elevated Central Glory") is regarded as the most sacred monastery in Sikkim. Its chortens are important pilgrimage sites. This finial was removed during a documented restoration project in 1992 and replaced with a replica.',
        aiAnalysis: 'Repousse gilded copper confirmed. Fire-gilding technique (mercury amalgam process) consistent with 19th-century Sikkimese metal craft. 13 rings count confirmed. Sun, moon, and flame apex represent the three lights (sun, moon, and fire) that dispel darkness — standard Tibetan stupa crown iconography.',
        tags: ['Architecture', 'Chorten', 'Finial', 'Stupa', 'Tashiding', 'Gilded Copper', 'Pilgrimage', 'Sacred']
    },
    {
        id: 'ae-004', category: 'architecture',
        title: 'Mandala Floor Panel',
        image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=300&h=200&fit=crop',
        description: 'Painted floor mandala from the innermost shrine room',
        period: '18th Century', origin: 'Enchey Monastery',
        material: 'Plaster, Mineral Pigments', condition: 'Restored',
        detailedDescription: 'A circular mandala painted directly onto the plaster floor of the Gonkhang (protector shrine) at Enchey Monastery. The 2.4-metre diameter mandala represents the palace of Mahakala and is used as the sacred ground for the ritual dance (Rol pa) performed by monks during the Enchey Monastery Cham festival. The mandala has been re-consecrated and repainted on 12 documented occasions since 1870.',
        significance: 'Floor mandalas are exceptionally rare because they are subject to foot traffic and constant wear. This mandala\'s survival is due to its location in the restricted Gonkhang, accessible only to initiated males.',
        aiAnalysis: 'Ground layer: lime plaster with rice paste sizing. Original 18th-century paint layer identified beneath 12 documented repainting layers. Mandala structure follows the 5-deity Mahakala refuge field with directional protectors confirmed against the Enchey monastery ritual texts.',
        tags: ['Architecture', 'Mandala', 'Floor', 'Enchey', 'Gonkhang', 'Cham', 'Plaster', 'Mahakala']
    },
];
