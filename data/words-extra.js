// data/words-extra.js
// A larger pool of everyday words for the "which word contains this
// pair?" drills. Written as plain text lines — `ar | translit | meaning
// | category` — and the base-letter breakdown is DERIVED from the
// Arabic itself (see js/pairs.js `tokenize`), so there's no letter-id
// array to mistype. Words here are shown even when they contain letters
// you haven't learned yet: seeing your pair sitting among unfamiliar
// shapes is the whole point.

const RAW = `
كتب | kataba | he wrote | Verbs
قرأ | qara'a | he read | Verbs
ذهب | dhahaba | he went | Verbs
جلس | jalasa | he sat | Verbs
أكل | akala | he ate | Verbs
شرب | shariba | he drank | Verbs
نام | naama | he slept | Verbs
فتح | fataha | he opened | Verbs
سمع | sami'a | he heard | Verbs
لعب | la'iba | he played | Verbs
عمل | 'amila | he worked | Verbs
درس | darasa | he studied | Verbs
سأل | sa'ala | he asked | Verbs
وصل | wasala | he arrived | Verbs
دخل | dakhala | he entered | Verbs
خرج | kharaja | he went out | Verbs
رجع | raja'a | he returned | Verbs
حمل | hamala | he carried | Verbs
غسل | ghasala | he washed | Verbs
ركب | rakiba | he rode | Verbs
سكن | sakana | he lived | Verbs
فهم | fahima | he understood | Verbs
علم | 'alima | he knew | Verbs
طبخ | tabakha | he cooked | Verbs
ضحك | dahika | he laughed | Verbs
بكى | bakaa | he cried | Verbs
مشى | mashaa | he walked | Verbs
بدأ | bada'a | he began | Verbs
وقف | waqafa | he stood | Verbs
كان | kaana | he was | Verbs
قال | qaala | he said | Verbs
باع | baa'a | he sold | Verbs
زار | zaara | he visited | Verbs
سافر | saafara | he traveled | Verbs
ساعد | saa'ada | he helped | Verbs
أخذ | akhadha | he took | Verbs
أعطى | a'taa | he gave | Verbs
حاول | haawala | he tried | Verbs
شاهد | shaahada | he watched | Verbs
جاء | jaa'a | he came | Verbs
رأى | ra'aa | he saw | Verbs
ظن | zanna | he thought | Verbs
بحث | bahatha | he searched | Verbs
نظر | nazara | he looked | Verbs
ترك | taraka | he left | Verbs
ضرب | daraba | he hit | Verbs
قتل | qatala | he killed | Verbs
حب | hubb | love | Feelings
قلب | qalb | heart | Body
فرح | farah | joy | Feelings
حزن | huzn | sadness | Feelings
خوف | khawf | fear | Feelings
أمل | amal | hope | Feelings
سلم | silm | peace | Feelings
صبر | sabr | patience | Feelings
شوق | shawq | longing | Feelings
غضب | ghadab | anger | Feelings
سعادة | sa'aada | happiness | Feelings
صداقة | sadaaqa | friendship | Feelings
حياة | hayaat | life | Feelings
موت | mawt | death | Feelings
حلم | hulm | dream | Feelings
فكرة | fikra | idea | Feelings
ذكرى | dhikraa | memory | Feelings
عقل | 'aql | mind | Body
وجه | wajh | face | Body
جسم | jism | body | Body
ظهر | zahr | back | Body
بطن | batn | stomach | Body
كتف | katif | shoulder | Body
ركبة | rukba | knee | Body
إصبع | isba' | finger | Body
ساق | saaq | leg | Body
شفة | shafa | lip | Body
لسان | lisaan | tongue | Body
سن | sinn | tooth | Body
دم | dam | blood | Body
جلد | jild | skin | Body
ذقن | dhaqn | chin | Body
رقبة | raqaba | neck | Body
خد | khadd | cheek | Body
حاجب | haajib | eyebrow | Body
ظفر | zufr | fingernail | Body
كلمة | kalima | word | School
جملة | jumla | sentence | School
حرف | harf | letter | School
درس | dars | lesson | School
صف | saff | class | School
طالب | taalib | student | School
معلم | mu'allim | teacher | School
مدير | mudiir | principal | School
دفتر | daftar | notebook | School
ورقة | waraqa | sheet of paper | School
مسطرة | mistara | ruler | School
سبورة | sabbuura | blackboard | School
امتحان | imtihaan | exam | School
واجب | waajib | homework | School
سؤال | su'aal | question | School
جواب | jawaab | answer | School
لغة | lugha | language | School
عربية | 'arabiyya | Arabic | School
إنجليزية | inkiliiziyya | English | School
تاريخ | taariikh | history | School
علم | 'ilm | science | School
رياضيات | riyaadiyyaat | mathematics | School
رسم | rasm | drawing | School
موسيقى | muusiiqaa | music | School
جامعة | jaami'a | university | School
قاموس | qaamuus | dictionary | School
صحيفة | sahiifa | newspaper | School
مجلة | majalla | magazine | School
رسالة | risaala | letter / message | School
قصة | qissa | story | School
شعر | shi'r | poetry | School
خريطة | khariita | map | School
صورة | suura | picture | School
كمبيوتر | kumbyuutar | computer | Home
شاشة | shaasha | screen | Home
لوحة | lawha | board / painting | Home
باب | baab | door | Home
غرفة | ghurfa | room | Home
مطبخ | matbakh | kitchen | Home
حمام | hammaam | bathroom | Home
صالون | saaluun | living room | Home
سطح | sath | roof | Home
جدار | jidaar | wall | Home
سقف | saqf | ceiling | Home
أرض | ard | ground / earth | Home
نافذة | naafidha | window | Home
درج | daraj | stairs | Home
سجادة | sajjaada | carpet | Home
وسادة | wisaada | pillow | Home
بطانية | battaaniyya | blanket | Home
مرآة | mir'aa | mirror | Home
خزانة | khizaana | cupboard | Home
ثلاجة | thallaaja | refrigerator | Home
فرن | furn | oven | Home
صحن | sahn | plate | Home
كأس | ka's | cup | Home
ملعقة | mil'aqa | spoon | Home
سكين | sikkiin | knife | Home
شوكة | shawka | fork | Home
إبريق | ibriiq | pitcher | Home
مقعد | maq'ad | seat | Home
مظلة | mizalla | umbrella | Home
ساعة | saa'a | hour / clock | Time
دقيقة | daqiiqa | minute | Time
ثانية | thaaniya | second | Time
صباح | sabaah | morning | Time
مساء | masaa' | evening | Time
ليل | layl | night | Time
نهار | nahaar | daytime | Time
ظهر | zuhr | noon | Time
فجر | fajr | dawn | Time
عصر | 'asr | afternoon | Time
الآن | al-aan | now | Time
دائما | daa'iman | always | Time
أبدا | abadan | never / ever | Time
بعد | ba'd | after | Time
قبل | qabl | before | Time
مبكر | mubakkir | early | Time
متأخر | muta'akhkhir | late | Time
عيد | 'iid | holiday | Time
شتاء | shitaa' | winter | Time
ربيع | rabii' | spring | Time
صيف | sayf | summer | Time
خريف | khariif | autumn | Time
جمعة | jumu'a | Friday | Time
سبت | sabt | Saturday | Time
أحد | ahad | Sunday | Time
اثنين | ithnayn | Monday | Time
ثلاثاء | thulaathaa' | Tuesday | Time
أربعاء | arbi'aa' | Wednesday | Time
خميس | khamiis | Thursday | Time
عام | 'aam | year | Time
مطر | matar | rain | Nature
ثلج | thalj | snow | Nature
ريح | riih | wind | Nature
سحاب | sahaab | clouds | Nature
سماء | samaa' | sky | Nature
أرض | ard | earth | Nature
نهر | nahr | river | Nature
بحيرة | buhayra | lake | Nature
صحراء | sahraa' | desert | Nature
غابة | ghaaba | forest | Nature
جزيرة | jaziira | island | Nature
وادي | waadii | valley | Nature
حجر | hajar | stone | Nature
رمل | raml | sand | Nature
تراب | turaab | soil | Nature
عشب | 'ushb | grass | Nature
ورد | ward | roses | Nature
ورقة | waraqa | leaf | Nature
غيمة | ghayma | cloud | Nature
نار | naar | fire | Nature
هواء | hawaa' | air | Nature
كوكب | kawkab | planet | Nature
ضوء | daw' | light | Nature
ظل | zill | shade | Nature
برق | barq | lightning | Nature
رعد | ra'd | thunder | Nature
شاطئ | shaati' | beach | Nature
موجة | mawja | wave | Nature
ذئب | dhi'b | wolf | Animals
ثعلب | tha'lab | fox | Animals
دب | dubb | bear | Animals
قرد | qird | monkey | Animals
فأر | fa'r | mouse | Animals
أرنب | arnab | rabbit | Animals
غزال | ghazaal | gazelle | Animals
نمر | namir | tiger | Animals
ثور | thawr | bull | Animals
خروف | kharuuf | sheep | Animals
ماعز | maa'iz | goat | Animals
حمار | himaar | donkey | Animals
ضفدع | difda' | frog | Animals
سلحفاة | sulhafaat | turtle | Animals
نحلة | nahla | bee | Animals
نملة | namla | ant | Animals
فراشة | farraasha | butterfly | Animals
عصفور | 'usfuur | sparrow | Animals
حمامة | hamaama | dove | Animals
بطة | batta | duck | Animals
ديك | diik | rooster | Animals
نسر | nasr | eagle | Animals
ثعبان | thu'baan | snake | Animals
عقرب | 'aqrab | scorpion | Animals
حوت | huut | whale | Animals
دلفين | dulfiin | dolphin | Animals
تمساح | timsaah | crocodile | Animals
زرافة | zaraafa | giraffe | Animals
غراب | ghuraab | crow | Animals
بومة | buuma | owl | Animals
طعام | ta'aam | food | Food
فطور | futuur | breakfast | Food
غداء | ghadaa' | lunch | Food
عشاء | 'ashaa' | dinner | Food
فاكهة | faakiha | fruit | Food
خضار | khudaar | vegetables | Food
بطاطا | bataata | potato | Food
طماطم | tamaatim | tomato | Food
بصل | basal | onion | Food
ثوم | thuum | garlic | Food
خيار | khiyaar | cucumber | Food
جزر | jazar | carrots | Food
ليمون | laymuun | lemon | Food
عنب | 'inab | grapes | Food
تمر | tamr | dates | Food
فراولة | firaawla | strawberry | Food
مشمش | mishmish | apricot | Food
خوخ | khawkh | peach | Food
رمان | rummaan | pomegranate | Food
تين | tiin | figs | Food
بيض | bayd | eggs | Food
زبدة | zubda | butter | Food
عسل | 'asal | honey | Food
زيت | zayt | oil | Food
خل | khall | vinegar | Food
فلفل | filfil | pepper | Food
حمص | hummus | chickpeas | Food
فول | fuul | fava beans | Food
عدس | 'adas | lentils | Food
شوربة | shurba | soup | Food
سلطة | salata | salad | Food
حلوى | halwaa | sweets | Food
كعك | ka'k | cake | Food
شوكولاتة | shukulaata | chocolate | Food
مثلجات | muthallajaat | ice cream | Food
ثمن | thaman | price | Shopping
مال | maal | money | Shopping
نقود | nuquud | cash | Shopping
دكان | dukkaan | shop | Shopping
سعر | si'r | price | Shopping
رخيص | rakhiis | cheap | Shopping
غال | ghaalin | expensive | Shopping
هدية | hadiyya | gift | Shopping
بضاعة | bidaa'a | goods | Shopping
تاجر | taajir | merchant | Shopping
زبون | zabuun | customer | Shopping
كيس | kiis | bag | Shopping
بنك | bank | bank | Shopping
ثوب | thawb | garment | Clothes
قميص | qamiis | shirt | Clothes
بنطلون | bantaluun | trousers | Clothes
فستان | fustaan | dress | Clothes
جاكيت | jaakiit | jacket | Clothes
حذاء | hidhaa' | shoe | Clothes
جورب | jawrab | sock | Clothes
قبعة | qubba'a | hat | Clothes
حزام | hizaam | belt | Clothes
نظارة | nazzaara | glasses | Clothes
خاتم | khaatam | ring | Clothes
عقد | 'iqd | necklace | Clothes
ساعة | saa'a | watch | Clothes
سيارة | sayyaara | car | Travel
حافلة | haafila | bus | Travel
قطار | qitaar | train | Travel
طائرة | taa'ira | airplane | Travel
سفينة | safiina | ship | Travel
دراجة | darraaja | bicycle | Travel
طريق | tariiq | road | Travel
جسر | jisr | bridge | Travel
مطار | mataar | airport | Travel
ميناء | miinaa' | port | Travel
محطة | mahatta | station | Travel
تذكرة | tadhkira | ticket | Travel
حقيبة | haqiiba | suitcase | Travel
جواز | jawaaz | passport | Travel
فندق | funduq | hotel | Travel
سفر | safar | travel | Travel
رحلة | rihla | trip | Travel
وطن | watan | homeland | Travel
شمال | shamaal | north | Travel
جنوب | januub | south | Travel
شرق | sharq | east | Travel
غرب | gharb | west | Travel
يمين | yamiin | right | Travel
يسار | yasaar | left | Travel
قريب | qariib | near | Adjectives
بعيد | ba'iid | far | Adjectives
ثقيل | thaqiil | heavy | Adjectives
خفيف | khafiif | light | Adjectives
سهل | sahl | easy | Adjectives
صعب | sa'b | difficult | Adjectives
غني | ghanii | rich | Adjectives
فقير | faqiir | poor | Adjectives
قوي | qawii | strong | Adjectives
ضعيف | da'iif | weak | Adjectives
ذكي | dhakii | smart | Adjectives
كسلان | kaslaan | lazy | Adjectives
نظيف | nadhiif | clean | Adjectives
وسخ | wasikh | dirty | Adjectives
مفتوح | maftuuh | open | Adjectives
مغلق | mughlaq | closed | Adjectives
ممتلئ | mumtali' | full | Adjectives
فارغ | faarigh | empty | Adjectives
رطب | rutb | moist | Adjectives
جاف | jaaf | dry | Adjectives
لطيف | latiif | kind | Adjectives
شجاع | shujaa' | brave | Adjectives
كريم | kariim | generous | Adjectives
مريض | mariid | sick | Adjectives
تعبان | ta'baan | tired | Adjectives
جائع | jaa'i' | hungry | Adjectives
عطشان | 'atshaan | thirsty | Adjectives
غاضب | ghaadib | angry | Adjectives
مشغول | mashghuul | busy | Adjectives
حر | harr | hot | Adjectives
مهم | muhimm | important | Adjectives
ممتاز | mumtaaz | excellent | Adjectives
رائع | raa'i' | wonderful | Adjectives
غريب | ghariib | strange | Adjectives
عادي | 'aadii | ordinary | Adjectives
مفيد | mufiid | useful | Adjectives
حقيقي | haqiiqii | real | Adjectives
ثابت | thaabit | fixed | Adjectives
عالي | 'aalin | high | Adjectives
منخفض | munkhafid | low | Adjectives
واسع | waasi' | wide | Adjectives
ضيق | dayyiq | narrow | Adjectives
عميق | 'amiiq | deep | Adjectives
رفيع | rafii' | thin | Adjectives
سميك | samiik | thick | Adjectives
شرطي | shurtii | policeman | People
طبيب | tabiib | doctor | People
ممرضة | mumarrida | nurse | People
مهندس | muhandis | engineer | People
محامي | muhaamii | lawyer | People
مزارع | muzaari' | farmer | People
طباخ | tabbaakh | cook | People
خباز | khabbaaz | baker | People
سائق | saa'iq | driver | People
جندي | jundii | soldier | People
ملك | malik | king | People
ملكة | malika | queen | People
أمير | amiir | prince | People
رئيس | ra'iis | president | People
قاض | qaadin | judge | People
كاتب | kaatib | writer | People
شاعر | shaa'ir | poet | People
فنان | fannaan | artist | People
لاعب | laa'ib | player | People
ضيف | dayf | guest | People
جار | jaar | neighbor | People
طفل | tifl | child | People
ولد | walad | boy | People
فتاة | fataat | girl | People
شاب | shaab | young man | People
عجوز | 'ajuuz | old person | People
امرأة | imra'a | woman | People
إنسان | insaan | human | People
ناس | naas | people | People
شخص | shakhs | person | People
جمهور | jumhuur | public | People
عدو | 'aduww | enemy | People
حبيب | habiib | beloved | People
مسلم | muslim | Muslim | People
صلاة | salaah | prayer | Religion
قرآن | qur'aan | Quran | Religion
دين | diin | religion | Religion
جنة | janna | paradise | Religion
رمضان | ramadaan | Ramadan | Religion
حج | hajj | pilgrimage | Religion
زكاة | zakaah | almsgiving | Religion
كعبة | ka'ba | Kaaba | Religion
دعاء | du'aa' | supplication | Religion
سلام | salaam | greeting of peace | Religion
بسم | bismi | in the name of | Religion
حمد | hamd | praise | Religion
أخبار | akhbaar | news | Media
خبر | khabar | news item | Media
تلفزيون | tilfizyuun | television | Media
إذاعة | idhaa'a | radio | Media
فيلم | fiilm | film | Media
مسرح | masrah | theater | Media
أغنية | ughniyya | song | Media
لحن | lahn | melody | Media
صوت | sawt | voice | Media
كاميرا | kaamiraa | camera | Media
لعبة | lu'ba | game | Media
كرة | kura | ball | Media
رياضة | riyaada | sport | Media
فريق | fariiq | team | Media
هدف | hadaf | goal | Media
سباق | sibaaq | race | Media
سباحة | sibaaha | swimming | Media
جري | jary | running | Media
رقص | raqs | dance | Media
سياسة | siyaasa | politics | Society
حكومة | hukuuma | government | Society
شعب | sha'b | people / nation | Society
دولة | dawla | state | Society
قانون | qaanuun | law | Society
حرب | harb | war | Society
سلاح | silaah | weapon | Society
حدود | hudood | borders | Society
عاصمة | 'aasima | capital | Society
قرية | qarya | village | Society
حي | hayy | neighborhood | Society
منزل | manzil | home | Society
عمل | 'amal | work | Society
شركة | sharika | company | Society
مصنع | masna' | factory | Society
مزرعة | mazra'a | farm | Society
اقتصاد | iqtisaad | economy | Society
تجارة | tijaara | trade | Society
صحة | sihha | health | Society
دواء | dawaa' | medicine | Society
ألم | alam | pain | Society
حادث | haadith | accident | Society
نار | naar | flame | Society
خطر | khatar | danger | Society
أمن | amn | security | Society
حرية | hurriyya | freedom | Society
عدل | 'adl | justice | Society
حق | haqq | right / truth | Society
عالم | 'aalam | world | Society
كون | kawn | universe | Society
تقدم | taqaddum | progress | Society
مستقبل | mustaqbal | future | Society
ماضي | maadii | past | Society
حاضر | haadir | present | Society
فرصة | fursa | opportunity | Society
مشكلة | mushkila | problem | Society
حل | hall | solution | Society
سبب | sabab | reason | Society
نتيجة | natiija | result | Society
معنى | ma'naa | meaning | Society
مثل | mithl | like | Small words
كل | kull | every / all | Small words
بعض | ba'd | some | Small words
غير | ghayr | other than | Small words
أيضا | aydan | also | Small words
لكن | laakin | but | Small words
أو | aw | or | Small words
ثم | thumma | then | Small words
إذا | idhaa | if | Small words
لأن | li'anna | because | Small words
حتى | hattaa | until | Small words
عند | 'inda | at / with | Small words
مع | ma'a | with | Small words
في | fii | in | Small words
على | 'alaa | on | Small words
إلى | ilaa | to | Small words
عن | 'an | about | Small words
هذا | haadhaa | this (m.) | Small words
هذه | haadhihi | this (f.) | Small words
ذلك | dhaalika | that | Small words
هؤلاء | haa'ulaa' | these | Small words
الذي | alladhii | who / which | Small words
أين | ayna | where | Small words
لماذا | limaadhaa | why | Small words
كم | kam | how many | Small words
جدا | jiddan | very | Small words
قليل | qaliil | few | Small words
كثير | kathiir | many | Small words
`;

export const EXTRA_WORDS = RAW.trim().split('\n').map((line) => {
  const [ar, translit, meaning, category] = line.split('|').map((s) => s.trim());
  return { ar, translit, meaning, category: category || 'More words' };
});
