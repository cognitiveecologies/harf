// data/words-more.js
// Second batch of everyday words, written to fill in thin letter pairs
// (pairs that appeared in fewer than 3 words in words.js + words-extra.js).
// Same plain-text format as words-extra.js: `ar | translit | meaning | category`.

const RAW = `
بتر | batara | he cut off | Verbs
بتلة | batla | petal | Nature
ثبت | thabata | he stood firm | Verbs
بث | bathth | broadcast | Media
بجعة | bajaa'a | swan | Animals
بجامة | bijaama | pajamas | Clothes
بخار | bukhaar | steam | Nature
بخيل | bakhiil | stingy | Adjectives
بخور | bakhuur | incense | Home
بذرة | badhra | seed | Nature
بذلة | badhla | suit | Clothes
بذل | badhala | he spent effort | Verbs
بزاق | buzaaq | saliva | Body
بسيط | basiit | simple | Adjectives
بستان | bustaan | garden | Nature
بسمة | basma | smile | Feelings
ملابس | malaabis | clothes | Clothes
بشر | bashar | humankind | People
بشرى | bushraa | good news | Feelings
بصر | basar | eyesight | Body
بصمة | basma | fingerprint | Body
نبض | nabd | pulse | Body
بضع | bid'a | a few | Small words
ببغاء | babbaghaa' | parrot | Animals
بغل | baghl | mule | Animals
بقاء | baqaa' | survival | Feelings
بقال | baqqaal | grocer | People
بقعة | buq'a | spot | Home
بكاء | bukaa' | crying | Feelings
بكرة | bukra | tomorrow | Time
بمعنى | bima'naa | meaning | Small words
بمفرده | bimufradihi | alone | Small words
بهجة | bahja | delight | Feelings
بهو | bahw | hall | Home
بهار | bahaar | spices | Food
شبه | shibh | resemblance | Small words
بهي | bahii | radiant | Adjectives
تثاؤب | tathaa'ub | yawning | Body
تجربة | tajriba | experiment | School
اجتماع | ijtimaa' | meeting | Society
اجتهاد | ijtihaad | effort | School
تحت | taht | under | Small words
تحية | tahiyya | greeting | Greetings & Basics
تحدث | tahaddatha | he spoke | Verbs
تخت | takht | bed / throne | Home
تخرج | takharruj | graduation | School
تدريب | tadriib | training | School
تدفئة | tadfi'a | heating | Home
تدخين | tadkhiin | smoking | Society
تذوق | tadhawwuq | tasting | Food
تذكر | tadhakkara | he remembered | Verbs
تزلج | tazalluj | skiing | Media
تزوج | tazawwaja | he married | Verbs
تسلية | tasliya | entertainment | Media
تسجيل | tasjiil | recording | Media
تسوق | tasawwuq | shopping | Shopping
تشرين | tishriin | October / November | Time
تشجيع | tashjii' | encouragement | Feelings
تصوير | taswiir | photography | Media
تصميم | tasmiim | design | School
تضاريس | tadaariis | terrain | Nature
تضحية | tadhiya | sacrifice | Feelings
تطبيق | tatbiiq | application | School
تطور | tatawwur | development | Society
تطوع | tatawwu' | volunteering | Society
انتظار | intizaar | waiting | Feelings
تعلم | ta'allum | learning | School
تعب | ta'ab | tiredness | Feelings
تعبير | ta'biir | expression | School
تعاون | ta'aawun | cooperation | Society
تغيير | taghyiir | change | Society
تغذية | taghdhiya | nutrition | Food
تكلم | takallama | he spoke | Verbs
تكييف | takyiif | air conditioning | Home
تكرار | tikraar | repetition | School
تنظيف | tanzfiif | cleaning | Home
تنس | tinis | tennis | Media
تنوع | tanawwu' | diversity | Society
تهنئة | tahni'a | congratulation | Greetings & Basics
تهمة | tuhma | accusation | Society
توت | tuut | berries | Food
توقف | tawaqqafa | he stopped | Verbs
توفير | tawfiir | saving | Shopping
تيار | tayyaar | current | Nature
تيس | tays | billy goat | Animals
ثبات | thabaat | stability | Feelings
ثخين | thakhiin | thick | Adjectives
ثدي | thadi | breast | Body
ثروة | tharwa | wealth | Shopping
ثرثرة | tharthara | chatter | Feelings
ثغر | thaghr | mouth | Body
ثقة | thiqa | trust | Feelings
ثقافة | thaqaafa | culture | Society
ثقب | thuqb | hole | Home
ثنائي | thunaa'ii | dual | School
ثمرة | thamara | fruit | Food
ثمين | thamiin | valuable | Adjectives
ثياب | thiyaab | clothes | Clothes
جثة | juththa | corpse | Society
جحيم | jahiim | hell | Religion
نجح | najaha | he succeeded | Verbs
جذر | jadhr | root | Nature
جذع | jidhi' | trunk | Nature
جذاب | jadhdhaab | attractive | Adjectives
جزء | juz' | part | School
جزمة | jazma | boots | Clothes
جسد | jasad | body | Body
جسور | jusuur | bridges | Travel
جشع | jashi' | greedy | Adjectives
جعل | ja'ala | he made | Verbs
جغرافيا | jughraafiyaa | geography | School
جفاف | jafaaf | drought | Nature
جفن | jafn | eyelid | Body
جهاز | jihaaz | device | Home
جهد | juhd | effort | Feelings
جهل | jahl | ignorance | Feelings
جيب | jayb | pocket | Clothes
جيش | jaysh | army | Society
جيل | jiil | generation | Society
جيران | jiiraan | neighbors | People
حتما | hatman | definitely | Small words
حثيث | hathiith | swift | Adjectives
حجرة | hujra | room | Home
حجة | hujja | excuse | Society
حذر | hadhar | caution | Feelings
حذف | hadhf | deletion | School
حسن | hasan | good | Adjectives
حساب | hisaab | calculation | School
حسد | hasad | envy | Feelings
حشرة | hashara | insect | Animals
حشد | hashd | crowd | Society
حصة | hissa | portion / class | School
حصار | hisaar | siege | Society
حصاد | hasaad | harvest | Nature
حضارة | hadaara | civilization | Society
حضن | hidn | embrace | Feelings
حضور | hudhuur | presence | Society
حطب | hatab | firewood | Nature
حطام | hutaam | debris | Nature
حظ | hazz | luck | Feelings
لحظة | lahza | moment | Time
حفل | haflun | party | Media
حفيد | hafiid | grandson | Family
حفرة | hufra | hole | Nature
حكاية | hikaaya | tale | School
حكم | hukm | rule | Society
حكيم | hakiim | wise | Adjectives
حوض | hawd | basin | Home
حول | hawla | around | Small words
حوار | hiwaar | dialogue | School
خارج | khaarij | outside | Small words
خاص | khaass | private | Adjectives
خالد | khaalid | eternal | Adjectives
خاتمة | khaatima | conclusion | School
خاف | khaafa | he feared | Verbs
ختم | khatm | stamp | School
ختام | khitaam | conclusion | School
خجل | khajal | shyness | Feelings
خدمة | khidma | service | Society
خدع | khada'a | he deceived | Verbs
خذلان | khudhlaan | letdown | Feelings
خزف | khazaf | pottery | Home
خس | khass | lettuce | Food
خسارة | khasaara | loss | Society
خشب | khashab | wood | Nature
خشن | khashin | rough | Adjectives
خصم | khasm | opponent | People
خصر | khasr | waist | Body
خضراء | khadraa' | green (f.) | Colors
خطأ | khata' | mistake | School
خطة | khutta | plan | Society
خطاب | khitaab | speech | Society
خفاش | khuffaash | bat | Animals
خفض | khafd | lowering | Society
خلف | khalf | behind | Small words
خلق | khalq | creation | Religion
خلية | khaliyya | cell | School
خمر | khamr | wine | Food
خمار | khimaar | veil | Clothes
خنزير | khinziir | pig | Animals
خنجر | khanjar | dagger | Society
خندق | khandaq | trench | Society
خوذة | khudha | helmet | Clothes
خيمة | khayma | tent | Home
خيط | khayt | thread | Home
خير | khayr | good | Adjectives
خيال | khayaal | imagination | Feelings
دبابة | dabbaaba | tank | Society
أدب | adab | literature | School
دبوس | dabbuus | pin | Home
حدث | hadatha | it happened | Verbs
دجاج | dajaaj | chicken | Food
دحرج | dahraja | he rolled | Verbs
دخان | dukhaan | smoke | Nature
دخول | dukhuul | entering | Travel
مدخل | madkhal | entrance | Home
دزينة | duzziina | dozen | Shopping
دستور | dustuur | constitution | Society
دسم | dasim | fatty | Food
دش | dush | shower | Home
دعوة | da'wa | invitation | Society
دعم | da'm | support | Society
دفء | dif' | warmth | Feelings
دفع | daf' | payment | Shopping
دقة | diqqa | accuracy | School
دكتور | duktuur | doctor | People
دليل | daliil | guide | Travel
دلو | dalw | bucket | Home
دمشق | dimashq | Damascus | Travel
دمعة | dam'a | tear | Body
دمية | dumya | doll | Media
دنيا | dunyaa | world | Society
دهن | duhn | oil / fat | Food
دهشة | dahsha | astonishment | Feelings
ذبابة | dhubaaba | fly | Animals
ذبح | dhabh | slaughter | Religion
ذخيرة | dhakhiira | ammunition | Society
ذرة | dhurra | corn | Food
ذراع | dhiraa' | arm | Body
ذعر | dhu'r | panic | Feelings
ذكر | dhakar | male | People
ذكاء | dhakaa' | intelligence | Feelings
ذل | dhull | humiliation | Feelings
ذنب | dhanb | sin | Religion
ذو | dhuu | possessor of | Small words
ذيل | dhayl | tail | Animals
رتبة | rutba | rank | Society
ترتيب | tartiib | order | School
رثاء | rithaa' | elegy | School
رخام | rukhaam | marble | Home
رخصة | rukhsa | license | Society
رذاذ | radhaadh | drizzle | Nature
رز | ruzz | rice | Food
رزق | rizq | provision | Religion
رشاش | rashshaash | sprayer | Home
رشوة | rishwa | bribe | Society
رصيف | rasiif | sidewalk | Travel
رصاص | rasaas | lead / bullet | Society
رضا | ridaa | contentment | Feelings
رضيع | radii' | infant | People
رطب | ratb | moist | Adjectives
رغيف | raghiif | loaf | Food
رغبة | raghba | desire | Feelings
رغم | raghm | despite | Small words
برلمان | barlamaan | parliament | Society
رنين | raniin | ringing | Home
رهن | rahn | pledge | Society
رهيب | rahiib | terrible | Adjectives
روح | ruuh | spirit | Religion
رواية | riwaaya | novel | School
روضة | rawda | kindergarten | School
زبيب | zabiib | raisins | Food
زجاج | zujaaj | glass | Home
زجاجة | zujaaja | bottle | Home
زحام | zihaam | crowd | Travel
زحف | zahf | crawl | Verbs
زخرف | zakhrafa | he decorated | Verbs
زعيم | za'iim | leader | People
زعتر | za'tar | thyme | Food
زعفران | za'faraan | saffron | Food
زغرودة | zaghruuda | ululation | Media
زفاف | zifaaf | wedding | Society
زفير | zafiir | exhalation | Body
زقاق | zuqaaq | alley | Travel
زكام | zukaam | cold | Body
زلزال | zilzaal | earthquake | Nature
زمن | zaman | time | Time
زميل | zamiil | colleague | People
زمرد | zumurrud | emerald | Shopping
زنجبيل | zanjabiil | ginger | Food
زنزانة | zinzaana | cell | Society
زهد | zuhd | asceticism | Religion
زواج | zawaaj | marriage | Society
زوار | zuwwaar | visitors | People
زيارة | ziyaara | visit | Society
زيادة | ziyaada | increase | Shopping
سحر | sihr | magic | Media
سحلية | sihliyya | lizard | Animals
سحب | sahaba | he pulled | Verbs
سخن | sukhn | hot / warm | Adjectives
سخرية | sukhriyya | mockery | Feelings
سخيف | sakhiif | silly | Adjectives
سد | sadd | dam | Nature
سداد | sadaad | payment | Shopping
سذاجة | sadhaaja | naivety | Feelings
سطر | satr | line | School
سطل | satl | bucket | Home
سفارة | sifaara | embassy | Travel
سفرجل | safarjal | quince | Food
سقط | saqata | he fell | Verbs
سقوط | suquut | fall | Society
سنبلة | sunbula | ear of grain | Nature
سنجاب | sinjaab | squirrel | Animals
سهم | sahm | arrow | Society
سهرة | sahra | evening party | Time
سهر | sahira | he stayed up | Verbs
شبكة | shabaka | net | Home
شبح | shabah | ghost | Media
شبعان | shab'aan | full | Adjectives
شتلة | shatla | seedling | Nature
شتم | shatama | he insulted | Verbs
شجن | shajan | sorrow | Feelings
شجيرة | shujayra | shrub | Nature
شحم | shahm | fat | Food
شحن | shahn | shipping | Shopping
شحاذ | shahhaadh | beggar | People
شخير | shakhiir | snoring | Body
شخصية | shakhsiyya | personality | People
شديد | shadiid | severe | Adjectives
شدة | shidda | intensity | Feelings
شذى | shadhaa | fragrance | Nature
شطرنج | shatranj | chess | Media
شطيرة | shatiira | sandwich | Food
شظية | shazziyya | splinter | Body
شعاع | shu'aa' | ray | Nature
شعلة | shu'la | flame | Nature
شغل | shughl | work | Society
شغف | shaghaf | passion | Feelings
شغب | shaghab | riot | Society
شفاء | shifaa' | healing | Society
شفرة | shafra | blade | Home
شفاف | shaffaaf | transparent | Adjectives
شقة | shaqqa | apartment | Home
شقيق | shaqiiq | brother | Family
شقراء | shaqraa' | blonde (f.) | People
شك | shakk | doubt | Feelings
شكل | shakl | shape | School
شكوى | shakwaa | complaint | Society
شلال | shallaal | waterfall | Nature
شلل | shalal | paralysis | Body
شنطة | shanta | bag | Shopping
شنب | shanab | mustache | Body
شهادة | shahaada | certificate | School
شهيد | shahiid | martyr | Society
شهية | shahiyya | appetite | Food
شوارع | shawaari' | streets | Travel
شواء | shiwaa' | grill | Food
شيء | shay' | thing | Small words
شيخ | shaykh | elder | People
شيطان | shaytaan | devil | Religion
صبي | sabiyy | boy | People
صبغ | sabgh | dye | Home
صخرة | sakhra | rock | Nature
صخب | sakhab | noise | Feelings
صدر | sadr | chest | Body
صدى | sadaa | echo | Nature
صداع | sudaa' | headache | Body
صدق | sidq | truth | Feelings
صرخة | sarkha | scream | Feelings
صرف | sarf | spending | Shopping
صراع | siraa' | struggle | Society
صرصور | sursuur | cockroach | Animals
اصطدم | istadama | he collided | Verbs
اصطبل | istabl | stable | Animals
صعود | su'uud | ascent | Travel
صغر | sighar | smallness | Adjectives
إصغاء | isghaa' | listening | School
صقر | saqr | falcon | Animals
صك | sakk | deed | Society
صمت | samt | silence | Feelings
صمام | simaam | valve | Home
صندوق | sunduuq | box | Home
صناعة | sinaa'a | industry | Society
صنبور | sunbuur | tap | Home
صنف | sinf | category | School
صهر | sihr | son-in-law | Family
صهيل | sahiil | neighing | Animals
صوف | suuf | wool | Clothes
صوم | sawm | fasting | Religion
صيد | sayd | hunting | Media
صيدلية | saydaliyya | pharmacy | Society
صين | siin | China | Travel
ضبط | dabt | control | Society
ضباب | dabaab | fog | Nature
ضبع | dab' | hyena | Animals
ضجيج | dajiij | noise | Feelings
ضجر | dajar | boredom | Feelings
ضحية | dahiyya | victim | Society
ضخم | dakhm | huge | Adjectives
ضد | didd | against | Small words
ضرر | darar | harm | Society
ضرورة | daruura | necessity | Society
ضريبة | dariiba | tax | Society
ضعف | da'f | weakness | Feelings
ضغط | daght | pressure | Society
ضفة | diffa | bank (of river) | Nature
ضفيرة | dafiira | braid | Body
ضلع | dil' | rib | Body
ضمير | damiir | conscience | Feelings
ضمان | damaan | guarantee | Shopping
ضوضاء | dawdaa' | noise | Feelings
ضيعة | day'a | estate | Society
طجن | tajin | tagine | Food
طحين | tahiin | flour | Food
طحال | tihaal | spleen | Body
طحلب | tuhlub | algae | Nature
طرف | taraf | edge | Small words
طرد | tard | parcel | Shopping
طعم | ta'm | taste | Food
طغيان | tughyaan | tyranny | Society
طفولة | tufuula | childhood | Feelings
طقس | taqs | weather | Nature
طقم | taqm | set | Home
طلب | talab | request | Society
طلاب | tullaab | students | School
طلاء | tilaa' | paint | Home
طمع | tama' | greed | Feelings
طموح | tumuuh | ambition | Feelings
طنين | taniin | buzz | Nature
طهارة | tahaara | purity | Religion
طهي | tahy | cooking | Food
طوق | tawq | collar | Clothes
طوفان | tuufaan | flood | Nature
طوب | tuub | bricks | Home
طيار | tayyaar | pilot | People
طيب | tayyib | good | Adjectives
طين | tiin | mud | Nature
طيف | tayf | spectrum | Nature
ظاهر | zaahir | apparent | Adjectives
ظالم | zaalim | unjust | Adjectives
ظاهرة | zaahira | phenomenon | School
ظبي | zabyy | gazelle | Animals
ظرف | zarf | envelope | School
ظلام | zalaam | darkness | Nature
ظلم | zulm | injustice | Society
عظم | 'azm | bone | Body
عظيم | 'aziim | great | Adjectives
منظمة | munazzama | organization | Society
أظافر | azaafir | fingernails | Body
أظلم | azlama | it grew dark | Verbs
إظهار | izhaar | showing | School
حفظ | hifz | memorizing | School
غليظ | ghaliiz | thick | Adjectives
غيظ | ghayz | rage | Feelings
عتبة | 'ataba | threshold | Home
عتيق | 'atiiq | ancient | Adjectives
عثمان | 'uthmaan | Othman | People
عجل | 'ijl | calf | Animals
عجب | 'ajab | wonder | Feelings
عجين | 'ajiin | dough | Food
عذر | 'udhr | excuse | Feelings
عذاب | 'adhaab | torment | Feelings
عذب | 'adhb | sweet | Adjectives
عزيز | 'aziiz | dear | Adjectives
عزف | 'azf | playing music | Media
عزلة | 'uzla | isolation | Feelings
عسكر | 'askar | army | Society
عشق | 'ishq | passionate love | Feelings
عضو | 'udw | member | Society
عضلة | 'adala | muscle | Body
عطر | 'itr | perfume | Shopping
عطلة | 'utla | holiday | Time
عفريت | 'ifriit | imp | Media
عفن | 'afan | mold | Home
عكس | 'aks | opposite | School
عكاز | 'ukkaaz | crutch | Body
عهد | 'ahd | era | Time
عود | 'uud | oud | Media
عودة | 'awda | return | Travel
عوض | 'iwad | compensation | Shopping
غبار | ghubaar | dust | Nature
غباء | ghabaa' | stupidity | Feelings
غبي | ghabiyy | stupid | Adjectives
غثيان | ghathayaan | nausea | Body
غجري | ghajarii | gypsy | People
غد | ghad | tomorrow | Time
غدر | ghadr | betrayal | Feelings
غدة | ghudda | gland | Body
غذاء | ghidhaa' | food | Food
غروب | ghuruub | sunset | Nature
غزة | ghazza | Gaza | Travel
غزو | ghazw | invasion | Society
غسالة | ghassaala | washing machine | Home
غش | ghashsh | cheating | Society
غشاء | ghishaa' | membrane | Body
غصن | ghusn | branch | Nature
غطاء | ghitaa' | cover | Home
غطس | ghatasa | he dove | Verbs
غفران | ghufraan | forgiveness | Religion
غفوة | ghafwa | nap | Time
غلاف | ghilaaf | cover | School
غلة | ghalla | crop | Nature
غلط | ghalat | mistake | School
غلاء | ghalaa' | high prices | Shopping
غموض | ghumuud | mystery | Feelings
غناء | ghinaa' | singing | Media
غنم | ghanam | sheep | Animals
غوص | ghaws | diving | Media
غول | ghuul | ogre | Media
غيب | ghayb | the unseen | Religion
غيرة | ghayra | jealousy | Feelings
غيث | ghayth | rain | Nature
فبراير | fibraayir | February | Time
فتور | futuur | lukewarmness | Feelings
فتوى | fatwaa | religious ruling | Religion
فجأة | faj'atan | suddenly | Small words
فجل | fujl | radish | Food
فحم | fahm | coal | Nature
فحص | fahs | examination | School
فخر | fakhr | pride | Feelings
فخ | fakhkh | trap | Home
فخار | fakhkhaar | pottery | Home
فدية | fidya | ransom | Society
فداء | fidaa' | sacrifice | Feelings
فدان | faddaan | acre | Nature
فزع | faza' | fright | Feelings
فزاعة | fazzaa'a | scarecrow | Nature
فسيح | fasiih | spacious | Adjectives
فشل | fashal | failure | Feelings
فشار | fushaar | popcorn | Food
فصل | fasl | season / chapter | Time
فصيح | fasiih | eloquent | Adjectives
فضة | fidda | silver | Shopping
فضاء | fadaa' | space | Nature
فضول | fudhuul | curiosity | Feelings
فضل | fadl | merit | Feelings
فطر | futr | mushroom | Food
فظيع | fazii' | terrible | Adjectives
فعل | fi'l | verb / deed | School
فعلا | fi'lan | indeed | Small words
فقط | faqat | only | Small words
فقد | faqd | loss | Feelings
فقه | fiqh | jurisprudence | Religion
فكر | fikr | thought | Feelings
فكاهة | fukaaha | humor | Feelings
فلاح | fallaah | peasant | People
فلسطين | filastiin | Palestine | Travel
فلك | falak | orbit | Nature
فن | fann | art | Media
فنجان | finjaan | cup | Home
فهد | fahd | cheetah | Animals
فهرس | fihris | index | School
فوق | fawqa | above | Small words
فوز | fawz | victory | Media
فوضى | fawdaa | chaos | Society
فيروس | fayruus | virus | Society
قبر | qabr | grave | Religion
قبيلة | qabiila | tribe | Society
قتال | qitaal | fighting | Society
قتيل | qatiil | slain | Society
قثاء | qith-thaa' | cucumber | Food
قحط | qaht | drought | Nature
قدم | qadam | foot | Body
قدر | qadar | destiny | Religion
قدرة | qudra | ability | Feelings
قذر | qadhir | filthy | Adjectives
قذيفة | qadhiifa | shell | Society
قرار | qaraar | decision | Society
قرن | qarn | century | Time
قزم | qazam | dwarf | People
قزح | quzah | rainbow | Nature
قسم | qism | section | School
قسوة | qaswa | cruelty | Feelings
قس | qass | priest | People
قش | qashsh | straw | Nature
قشرة | qishra | peel | Food
قشطة | qishta | cream | Food
قصر | qasr | palace | Home
قصيدة | qasiida | poem | School
قضاء | qadaa' | judiciary | Society
قضية | qadiyya | case | Society
قضيب | qadiib | rod | Home
قطن | qutn | cotton | Clothes
قطر | qatar | Qatar | Travel
قعر | qa'r | bottom | Nature
قفل | qufl | lock | Home
قفز | qafaza | he jumped | Verbs
قفص | qafas | cage | Home
قفاز | quffaaz | glove | Clothes
قمح | qamh | wheat | Food
قمة | qimma | summit | Nature
قنبلة | qunbula | bomb | Society
قناة | qanaat | channel | Media
قنفذ | qunfudh | hedgehog | Animals
قنديل | qindiil | lantern | Home
قهر | qahr | oppression | Society
قوس | qaws | bow | Nature
قوة | quwwa | power | Society
قول | qawl | saying | School
قيمة | qiima | value | Shopping
قيد | qayd | restraint | Society
قيادة | qiyaada | leadership | Society
قيلولة | qaylula | siesta | Time
كثافة | kathaafa | density | School
كثيب | kathiib | dune | Nature
كحل | kuhl | kohl | Clothes
كحول | kuhuul | alcohol | Food
كحة | kuhha | cough | Body
كدمة | kadma | bruise | Body
كذب | kadhib | lie | Feelings
كذلك | kadhaalika | likewise | Small words
كزبرة | kuzbara | coriander | Food
كسل | kasal | laziness | Feelings
كسر | kasr | breaking | Verbs
كسوة | kiswa | clothing | Clothes
كستناء | kastanaa' | chestnut | Food
كشف | kashf | discovery | School
كشك | kushk | kiosk | Shopping
كشمش | kishmish | currants | Food
كظم | kazama | he suppressed | Verbs
كعب | ka'b | heel | Body
كف | kaff | palm | Body
كفن | kafan | shroud | Religion
كفاءة | kafaa'a | competence | Society
كلية | kulliyya | faculty | School
كمثرى | kummathraa | pear | Food
كمال | kamaal | perfection | Feelings
كمية | kammiyya | quantity | School
كنز | kanz | treasure | Shopping
كنيسة | kaniisa | church | Religion
كنبة | kanaba | sofa | Home
كنغر | kanghar | kangaroo | Animals
كهف | kahf | cave | Nature
كهرباء | kahrabaa' | electricity | Home
كهل | kahl | middle-aged man | People
كوب | kuub | glass | Home
كوخ | kuukh | hut | Home
كيلو | kiilu | kilo | Shopping
كيمياء | kiimiyaa' | chemistry | School
ملتقى | multaqaa | meeting place | Travel
لتر | litr | liter | Shopping
لثة | litha | gum | Body
لثام | lithaam | veil | Clothes
لجنة | lajna | committee | Society
لجام | lijaam | bridle | Animals
ثلج | thalj | ice | Nature
ملخص | mulakhkhas | summary | School
لذيذ | ladhiidh | delicious | Food
لذة | ladhdha | pleasure | Feelings
لزج | lazij | sticky | Adjectives
لزوم | luzuum | necessity | Society
جلسة | jalsa | session | Society
لسع | las'a | sting | Body
لص | liss | thief | People
لصق | lasaqa | he glued | Verbs
ملصق | mulsaq | poster | Home
سلطان | sultaan | sultan | People
لغز | lughz | riddle | Media
لغم | laghm | mine | Society
لقب | laqab | title | People
لقاء | liqaa' | meeting | Society
لقمة | luqma | bite | Food
لكمة | lakma | punch | Media
لن | lan | will not | Small words
لندن | lundun | London | Travel
لهجة | lahja | dialect | School
لهب | lahab | flame | Nature
لهو | lahw | amusement | Media
لون | lawn | color | Colors
لوح | lawh | board | School
لوز | lawz | almonds | Food
ليلة | layla | night | Time
ليس | laysa | is not | Small words
مبروك | mabruuk | congratulations | Greetings & Basics
مبنى | mabnaa | building | Home
مبلغ | mablagh | amount | Shopping
مباراة | mubaaraah | match | Media
متحف | mathaf | museum | Travel
متجر | matjar | store | Shopping
مثلث | muthallath | triangle | School
مثال | mithaal | example | School
مجموعة | majmuu'a | group | Society
مجتمع | mujtama' | society | Society
محل | mahall | shop | Shopping
محفظة | mihfaza | wallet | Shopping
محيط | muhiit | ocean | Nature
محمد | muhammad | Muhammad | People
مخ | mukhkh | brain | Body
مخبز | makhbaz | bakery | Shopping
مخزن | makhzan | warehouse | Shopping
مخلب | mikhlab | claw | Animals
مذياع | midhyaa' | radio | Media
مذكرة | mudhakkira | memo | School
مذاق | madhaaq | flavor | Food
مزيج | maziij | mixture | Food
مزمار | mizmaar | flute | Media
مضيف | mudiif | host | People
مضحك | mudhik | funny | Adjectives
مضغ | madgh | chewing | Food
مظهر | mazhar | appearance | School
مظاهرة | muzaahara | demonstration | Society
مغرب | maghrib | sunset / west | Time
مغسلة | maghsala | sink | Home
مغامرة | mughaamara | adventure | Media
مقهى | maqhaa | cafe | Shopping
مقص | miqass | scissors | Home
مقال | maqaal | article | School
نبات | nabaat | plant | Nature
نبي | nabiyy | prophet | Religion
نبيذ | nabiidh | wine | Food
نبع | nab' | spring | Nature
نثر | nathr | prose | School
أنثى | unthaa | female | People
نجاح | najaah | success | Society
نجار | najjaar | carpenter | People
نجم | najm | star | Nature
نحل | nahl | bees | Animals
نحو | nahw | grammar | School
نحيف | nahiif | thin | Adjectives
نخلة | nakhla | palm tree | Nature
نخيل | nakhiil | palm trees | Nature
نذر | nadhr | vow | Religion
منذ | mundhu | since | Small words
نرجس | narjis | narcissus | Nature
نرد | nard | dice | Media
نزل | nazala | he descended | Verbs
نزهة | nuzha | outing | Media
نزيف | nazif | bleeding | Body
نسيم | nasiim | breeze | Nature
نسخة | nuskha | copy | School
نساء | nisaa' | women | People
نشاط | nashaat | activity | Media
نشيد | nashiid | anthem | Media
نشرة | nashra | bulletin | Media
نصف | nisf | half | School
نصر | nasr | victory | Media
نص | nass | text | School
نصيحة | nasiiha | advice | Society
نضج | nudj | ripeness | Nature
نضال | nidaal | struggle | Society
نطق | nutq | pronunciation | School
نطاق | nitaaq | scope | Society
نظام | nizaam | system | Society
نعناع | na'naa' | mint | Food
نعل | na'l | sole | Clothes
نعمة | ni'ma | blessing | Religion
نغمة | naghma | tone | Media
نفس | nafs | self | Feelings
نفط | naft | oil | Nature
نفق | nafaq | tunnel | Travel
نقطة | nuqta | point | School
نقل | naql | transport | Travel
نقش | naqsh | engraving | Home
نكتة | nukta | joke | Media
نكهة | nakha | flavor | Food
نمو | numuww | growth | Nature
نموذج | namuudhaj | model | School
نهاية | nihaaya | end | Time
نوم | nawm | sleep | Body
نوع | naw' | kind | School
نيل | niil | Nile | Travel
نية | niyya | intention | Feelings
نيسان | niisaan | April | Time
هادئ | haadi' | calm | Adjectives
هام | haamm | important | Adjectives
هاجر | haajara | he migrated | Verbs
هبة | hiba | gift | Shopping
هبوط | hubuut | landing | Travel
هتاف | hutaaf | chant | Media
هتف | hatafa | he chanted | Verbs
لهث | lahatha | he panted | Verbs
هجوم | hujuum | attack | Society
هجرة | hijra | migration | Travel
هجاء | hijaa' | spelling | School
هذيان | hadhayaan | delirium | Feelings
هزيمة | hazima | defeat | Media
هزة | hazza | tremor | Nature
هش | hashsh | fragile | Adjectives
هضبة | hadaba | plateau | Nature
هضم | hadm | digestion | Body
هطول | hutuul | rainfall | Nature
هفوة | hafwa | slip | Feelings
هلال | hilaal | crescent | Nature
هل | hal | (question word) | Small words
هلع | hala' | panic | Feelings
همس | hams | whisper | Feelings
هموم | humuum | worries | Feelings
همزة | hamza | hamza | School
هندسة | handasa | engineering | School
هنود | hunuud | Indians | People
هواية | hiwaaya | hobby | Media
هوى | hawaa | love / whim | Feelings
هيكل | haykal | structure | Home
هيبة | hayba | awe | Feelings
هيئة | hay'a | body / appearance | Society
وبر | wabar | fur | Animals
وباء | wabaa' | epidemic | Society
وثيقة | wathiiqa | document | School
وثب | wathb | leap | Verbs
وحيد | wahiid | alone | Adjectives
وحش | wahsh | monster | Media
وحدة | wahda | unit | School
وحل | wahl | mud | Nature
وخز | wakhz | prick | Body
وزن | wazn | weight | School
وزير | waziir | minister | People
وزة | wazza | goose | Animals
وشاح | wishaah | scarf | Clothes
وشم | washm | tattoo | Body
وصف | wasf | description | School
وصية | wasiyya | will | Society
وصفة | wasfa | recipe | Food
وضع | wad' | situation | Society
وضوء | wudhuu' | ablution | Religion
وضوح | wuduuh | clarity | Feelings
وظيفة | waziifa | job | Society
وعد | wa'd | promise | Society
وعي | wa'y | awareness | Feelings
وعاء | wi'aa' | container | Home
وغد | waghd | rascal | People
وفاة | wafaat | death | Society
وفد | wafd | delegation | Society
وفاء | wafaa' | loyalty | Feelings
وهم | wahm | illusion | Feelings
وهج | wahaj | glow | Nature
ويل | wayl | woe | Feelings
ليث | layth | lion | Animals
يجب | yajib | must | Small words
يحب | yuhibb | he loves | Verbs
صحيح | sahiih | correct | Adjectives
مسيحي | masiihii | Christian | People
يخت | yakht | yacht | Travel
تلميذ | tilmiidh | pupil | School
يزيد | yaziid | Yazid | People
ريشة | riisha | feather | Animals
عيش | 'aysh | bread / life | Food
معيشة | ma'iisha | livelihood | Society
صيغة | siigha | formula | School
بليغ | baliigh | eloquent | Adjectives
فيه | fiihi | in it | Small words
عليه | 'alayhi | on him | Small words
إليه | ilayhi | to him | Small words
شبيه | shabiih | similar | Adjectives
شيك | shiik | check | Shopping
يكتب | yaktub | he writes | Verbs
أريكة | ariika | couch | Home
اشتراك | ishtiraak | subscription | Shopping
اشتاق | ishtaaqa | he longed | Verbs
اغتسل | ightasala | he bathed | Verbs
إغلاق | ighlaaq | closing | Shopping
أغسطس | aghustus | August | Time
اهتمام | ihtimaam | interest | Feelings
أهل | ahl | family | Family
أهلا | ahlan | welcome | Greetings & Basics
أهم | ahamm | more important | Adjectives
أهرام | ahraam | pyramids | Travel
`;

export const MORE_WORDS = RAW.trim().split('\n').map((line) => {
  const [ar, translit, meaning, category] = line.split('|').map((s) => s.trim());
  return { ar, translit, meaning, category: category || 'More words' };
});
