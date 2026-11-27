// data/words.js
// A curated beginner word list. `letters` is the exact base-letter
// (not positional-form) breakdown of the written word — the same
// ids used everywhere else — so progress.unlockedWords() can filter
// this list down to words whose every letter you've actually
// unlocked, live, as your curriculum grows. `marks`, when present,
// additionally gates on hamza-seat/vowel marks you've unlocked.

export const WORDS = [
  // ---- greetings & basics ----
  { ar: 'مرحبا', translit: 'marhaban', meaning: 'hello', letters: ['miim', 'raa', 'haa8', 'baa', 'alif'], category: 'Greetings & Basics' },
  { ar: 'سلام', translit: 'salaam', meaning: 'peace / hello', letters: ['siin', 'laam', 'alif', 'miim'], category: 'Greetings & Basics' },
  { ar: 'شكرا', translit: 'shukran', meaning: 'thank you', letters: ['shiin', 'kaaf', 'raa', 'alif'], category: 'Greetings & Basics' },
  { ar: 'عفوا', translit: "'afwan", meaning: "you're welcome", letters: ['ayn', 'faa', 'waaw', 'alif'], category: 'Greetings & Basics' },
  { ar: 'نعم', translit: "na'am", meaning: 'yes', letters: ['nuun', 'ayn', 'miim'], category: 'Greetings & Basics' },
  { ar: 'لا', translit: 'laa', meaning: 'no', letters: ['laam', 'alif'], category: 'Greetings & Basics' },
  { ar: 'من', translit: 'man', meaning: 'who', letters: ['miim', 'nuun'], category: 'Greetings & Basics' },
  { ar: 'ما', translit: 'maa', meaning: 'what', letters: ['miim', 'alif'], category: 'Greetings & Basics' },
  { ar: 'كيف', translit: 'kayfa', meaning: 'how', letters: ['kaaf', 'yaa', 'faa'], category: 'Greetings & Basics' },
  { ar: 'متى', translit: 'mataa', meaning: 'when', letters: ['miim', 'taa', 'alifMaqsura'], category: 'Greetings & Basics' },
  { ar: 'هنا', translit: 'hunaa', meaning: 'here', letters: ['haa7', 'nuun', 'alif'], category: 'Greetings & Basics' },
  { ar: 'هناك', translit: 'hunaaka', meaning: 'there', letters: ['haa7', 'nuun', 'alif', 'kaaf'], category: 'Greetings & Basics' },

  // ---- pronouns ----
  { ar: 'أنا', translit: 'ana', meaning: 'I', letters: ['alif', 'nuun', 'alif'], marks: ['hamzaAlif'], category: 'Pronouns' },
  { ar: 'أنت', translit: 'anta', meaning: 'you (m.)', letters: ['alif', 'nuun', 'taa'], marks: ['hamzaAlif'], category: 'Pronouns' },
  { ar: 'هو', translit: 'huwa', meaning: 'he', letters: ['haa7', 'waaw'], category: 'Pronouns' },
  { ar: 'هي', translit: 'hiya', meaning: 'she', letters: ['haa7', 'yaa'], category: 'Pronouns' },
  { ar: 'نحن', translit: 'nahnu', meaning: 'we', letters: ['nuun', 'haa8', 'nuun'], category: 'Pronouns' },
  { ar: 'هم', translit: 'hum', meaning: 'they (m.)', letters: ['haa7', 'miim'], category: 'Pronouns' },
  { ar: 'أنتم', translit: 'antum', meaning: 'you all (m.)', letters: ['alif', 'nuun', 'taa', 'miim'], marks: ['hamzaAlif'], category: 'Pronouns' },

  // ---- family ----
  { ar: 'أب', translit: 'ab', meaning: 'father', letters: ['alif', 'baa'], marks: ['hamzaAlif'], category: 'Family' },
  { ar: 'أم', translit: 'umm', meaning: 'mother', letters: ['alif', 'miim'], marks: ['hamzaAlif'], category: 'Family' },
  { ar: 'أخ', translit: 'akh', meaning: 'brother', letters: ['alif', 'khaa'], marks: ['hamzaAlif'], category: 'Family' },
  { ar: 'أخت', translit: 'ukht', meaning: 'sister', letters: ['alif', 'khaa', 'taa'], marks: ['hamzaAlif'], category: 'Family' },
  { ar: 'ابن', translit: 'ibn', meaning: 'son', letters: ['alif', 'baa', 'nuun'], category: 'Family' },
  { ar: 'بنت', translit: 'bint', meaning: 'daughter', letters: ['baa', 'nuun', 'taa'], category: 'Family' },
  { ar: 'جد', translit: 'jadd', meaning: 'grandfather', letters: ['jiim', 'daal'], category: 'Family' },
  { ar: 'جدة', translit: 'jadda', meaning: 'grandmother', letters: ['jiim', 'daal', 'taaMarbuta'], category: 'Family' },
  { ar: 'عائلة', translit: "'aa'ila", meaning: 'family', letters: ['ayn', 'alif', 'yaa', 'laam', 'taaMarbuta'], marks: ['hamzaYaa'], category: 'Family' },
  { ar: 'زوج', translit: 'zawj', meaning: 'husband', letters: ['zaay', 'waaw', 'jiim'], category: 'Family' },
  { ar: 'زوجة', translit: 'zawja', meaning: 'wife', letters: ['zaay', 'waaw', 'jiim', 'taaMarbuta'], category: 'Family' },
  { ar: 'عم', translit: "'amm", meaning: 'paternal uncle', letters: ['ayn', 'miim'], category: 'Family' },
  { ar: 'خال', translit: 'khaal', meaning: 'maternal uncle', letters: ['khaa', 'alif', 'laam'], category: 'Family' },
  { ar: 'صديق', translit: 'sadiiq', meaning: 'friend (m.)', letters: ['saad', 'daal', 'yaa', 'qaaf'], category: 'Family' },

  // ---- numbers 1-10 ----
  { ar: 'واحد', translit: 'waahid', meaning: 'one', letters: ['waaw', 'alif', 'haa8', 'daal'], category: 'Numbers' },
  { ar: 'اثنان', translit: 'ithnaan', meaning: 'two', letters: ['alif', 'thaa', 'nuun', 'alif', 'nuun'], category: 'Numbers' },
  { ar: 'ثلاثة', translit: 'thalaatha', meaning: 'three', letters: ['thaa', 'laam', 'alif', 'thaa', 'taaMarbuta'], category: 'Numbers' },
  { ar: 'أربعة', translit: "arba'a", meaning: 'four', letters: ['alif', 'raa', 'baa', 'ayn', 'taaMarbuta'], marks: ['hamzaAlif'], category: 'Numbers' },
  { ar: 'خمسة', translit: 'khamsa', meaning: 'five', letters: ['khaa', 'miim', 'siin', 'taaMarbuta'], category: 'Numbers' },
  { ar: 'ستة', translit: 'sitta', meaning: 'six', letters: ['siin', 'taa', 'taaMarbuta'], category: 'Numbers' },
  { ar: 'سبعة', translit: "sab'a", meaning: 'seven', letters: ['siin', 'baa', 'ayn', 'taaMarbuta'], category: 'Numbers' },
  { ar: 'ثمانية', translit: 'thamaaniya', meaning: 'eight', letters: ['thaa', 'miim', 'alif', 'nuun', 'yaa', 'taaMarbuta'], category: 'Numbers' },
  { ar: 'تسعة', translit: "tis'a", meaning: 'nine', letters: ['taa', 'siin', 'ayn', 'taaMarbuta'], category: 'Numbers' },
  { ar: 'عشرة', translit: "'ashara", meaning: 'ten', letters: ['ayn', 'shiin', 'raa', 'taaMarbuta'], category: 'Numbers' },

  // ---- colors ----
  { ar: 'أحمر', translit: 'ahmar', meaning: 'red', letters: ['alif', 'haa8', 'miim', 'raa'], marks: ['hamzaAlif'], category: 'Colors' },
  { ar: 'أزرق', translit: 'azraq', meaning: 'blue', letters: ['alif', 'zaay', 'raa', 'qaaf'], marks: ['hamzaAlif'], category: 'Colors' },
  { ar: 'أخضر', translit: 'akhdar', meaning: 'green', letters: ['alif', 'khaa', 'daad', 'raa'], marks: ['hamzaAlif'], category: 'Colors' },
  { ar: 'أصفر', translit: 'asfar', meaning: 'yellow', letters: ['alif', 'saad', 'faa', 'raa'], marks: ['hamzaAlif'], category: 'Colors' },
  { ar: 'أسود', translit: 'aswad', meaning: 'black', letters: ['alif', 'siin', 'waaw', 'daal'], marks: ['hamzaAlif'], category: 'Colors' },
  { ar: 'أبيض', translit: 'abyad', meaning: 'white', letters: ['alif', 'baa', 'yaa', 'daad'], marks: ['hamzaAlif'], category: 'Colors' },
  { ar: 'بني', translit: 'bunni', meaning: 'brown', letters: ['baa', 'nuun', 'yaa'], category: 'Colors' },
  { ar: 'وردي', translit: 'wardi', meaning: 'pink', letters: ['waaw', 'raa', 'daal', 'yaa'], category: 'Colors' },
  { ar: 'بنفسجي', translit: 'banafsaji', meaning: 'purple', letters: ['baa', 'nuun', 'faa', 'siin', 'jiim', 'yaa'], category: 'Colors' },
  { ar: 'برتقالي', translit: 'burtuqaali', meaning: 'orange (color)', letters: ['baa', 'raa', 'taa', 'qaaf', 'alif', 'laam', 'yaa'], category: 'Colors' },

  // ---- food & drink ----
  { ar: 'خبز', translit: 'khubz', meaning: 'bread', letters: ['khaa', 'baa', 'zaay'], category: 'Food & Drink' },
  { ar: 'ماء', translit: "maa'", meaning: 'water', letters: ['miim', 'alif'], marks: ['hamza'], category: 'Food & Drink' },
  { ar: 'حليب', translit: 'haliib', meaning: 'milk', letters: ['haa8', 'laam', 'yaa', 'baa'], category: 'Food & Drink' },
  { ar: 'شاي', translit: 'shaay', meaning: 'tea', letters: ['shiin', 'alif', 'yaa'], category: 'Food & Drink' },
  { ar: 'قهوة', translit: 'qahwa', meaning: 'coffee', letters: ['qaaf', 'haa7', 'waaw', 'taaMarbuta'], category: 'Food & Drink' },
  { ar: 'تفاح', translit: 'tuffaah', meaning: 'apple', letters: ['taa', 'faa', 'alif', 'haa8'], category: 'Food & Drink' },
  { ar: 'موز', translit: 'mawz', meaning: 'banana', letters: ['miim', 'waaw', 'zaay'], category: 'Food & Drink' },
  { ar: 'برتقال', translit: 'burtuqaal', meaning: 'orange (fruit)', letters: ['baa', 'raa', 'taa', 'qaaf', 'alif', 'laam'], category: 'Food & Drink' },
  { ar: 'عصير', translit: "'asiir", meaning: 'juice', letters: ['ayn', 'saad', 'yaa', 'raa'], category: 'Food & Drink' },
  { ar: 'سكر', translit: 'sukkar', meaning: 'sugar', letters: ['siin', 'kaaf', 'raa'], category: 'Food & Drink' },
  { ar: 'ملح', translit: 'milh', meaning: 'salt', letters: ['miim', 'laam', 'haa8'], category: 'Food & Drink' },
  { ar: 'أرز', translit: 'aruzz', meaning: 'rice', letters: ['alif', 'raa', 'zaay'], marks: ['hamzaAlif'], category: 'Food & Drink' },
  { ar: 'لحم', translit: 'lahm', meaning: 'meat', letters: ['laam', 'haa8', 'miim'], category: 'Food & Drink' },
  { ar: 'سمك', translit: 'samak', meaning: 'fish', letters: ['siin', 'miim', 'kaaf'], category: 'Food & Drink' },
  { ar: 'جبن', translit: 'jubn', meaning: 'cheese', letters: ['jiim', 'baa', 'nuun'], category: 'Food & Drink' },

  // ---- household / objects ----
  { ar: 'بيت', translit: 'bayt', meaning: 'house', letters: ['baa', 'yaa', 'taa'], category: 'Household & Objects' },
  { ar: 'باب', translit: 'baab', meaning: 'door', letters: ['baa', 'alif', 'baa'], category: 'Household & Objects' },
  { ar: 'شباك', translit: 'shubbaak', meaning: 'window', letters: ['shiin', 'baa', 'alif', 'kaaf'], category: 'Household & Objects' },
  { ar: 'طاولة', translit: 'taawila', meaning: 'table', letters: ['taa8', 'alif', 'waaw', 'laam', 'taaMarbuta'], category: 'Household & Objects' },
  { ar: 'كرسي', translit: 'kursi', meaning: 'chair', letters: ['kaaf', 'raa', 'siin', 'yaa'], category: 'Household & Objects' },
  { ar: 'سرير', translit: 'sariir', meaning: 'bed', letters: ['siin', 'raa', 'yaa', 'raa'], category: 'Household & Objects' },
  { ar: 'كتاب', translit: 'kitaab', meaning: 'book', letters: ['kaaf', 'taa', 'alif', 'baa'], category: 'Household & Objects' },
  { ar: 'قلم', translit: 'qalam', meaning: 'pen', letters: ['qaaf', 'laam', 'miim'], category: 'Household & Objects' },
  { ar: 'مفتاح', translit: 'miftaah', meaning: 'key', letters: ['miim', 'faa', 'taa', 'alif', 'haa8'], category: 'Household & Objects' },
  { ar: 'مصباح', translit: 'misbaah', meaning: 'lamp', letters: ['miim', 'saad', 'baa', 'alif', 'haa8'], category: 'Household & Objects' },
  { ar: 'حقيبة', translit: 'haqiiba', meaning: 'bag', letters: ['haa8', 'qaaf', 'yaa', 'baa', 'taaMarbuta'], category: 'Household & Objects' },
  { ar: 'ساعة', translit: "saa'a", meaning: 'clock / hour', letters: ['siin', 'alif', 'ayn', 'taaMarbuta'], category: 'Household & Objects' },
  { ar: 'هاتف', translit: 'haatif', meaning: 'telephone', letters: ['haa7', 'alif', 'taa', 'faa'], category: 'Household & Objects' },

  // ---- places ----
  { ar: 'مدرسة', translit: 'madrasa', meaning: 'school', letters: ['miim', 'daal', 'raa', 'siin', 'taaMarbuta'], category: 'Places' },
  { ar: 'مسجد', translit: 'masjid', meaning: 'mosque', letters: ['miim', 'siin', 'jiim', 'daal'], category: 'Places' },
  { ar: 'سوق', translit: 'suuq', meaning: 'market', letters: ['siin', 'waaw', 'qaaf'], category: 'Places' },
  { ar: 'مستشفى', translit: 'mustashfaa', meaning: 'hospital', letters: ['miim', 'siin', 'taa', 'shiin', 'faa', 'alifMaqsura'], category: 'Places' },
  { ar: 'مطعم', translit: "mat'am", meaning: 'restaurant', letters: ['miim', 'taa8', 'ayn', 'miim'], category: 'Places' },
  { ar: 'مكتبة', translit: 'maktaba', meaning: 'library', letters: ['miim', 'kaaf', 'taa', 'baa', 'taaMarbuta'], category: 'Places' },
  { ar: 'حديقة', translit: 'hadiiqa', meaning: 'garden / park', letters: ['haa8', 'daal', 'yaa', 'qaaf', 'taaMarbuta'], category: 'Places' },
  { ar: 'شارع', translit: "shaari'", meaning: 'street', letters: ['shiin', 'alif', 'raa', 'ayn'], category: 'Places' },
  { ar: 'مدينة', translit: 'madiina', meaning: 'city', letters: ['miim', 'daal', 'yaa', 'nuun', 'taaMarbuta'], category: 'Places' },
  { ar: 'بلد', translit: 'balad', meaning: 'country', letters: ['baa', 'laam', 'daal'], category: 'Places' },

  // ---- animals ----
  { ar: 'قطة', translit: 'qitta', meaning: 'cat', letters: ['qaaf', 'taa8', 'taaMarbuta'], category: 'Animals' },
  { ar: 'كلب', translit: 'kalb', meaning: 'dog', letters: ['kaaf', 'laam', 'baa'], category: 'Animals' },
  { ar: 'حصان', translit: 'hisaan', meaning: 'horse', letters: ['haa8', 'saad', 'alif', 'nuun'], category: 'Animals' },
  { ar: 'أسد', translit: 'asad', meaning: 'lion', letters: ['alif', 'siin', 'daal'], marks: ['hamzaAlif'], category: 'Animals' },
  { ar: 'فيل', translit: 'fiil', meaning: 'elephant', letters: ['faa', 'yaa', 'laam'], category: 'Animals' },
  { ar: 'طائر', translit: "taa'ir", meaning: 'bird', letters: ['taa8', 'alif', 'yaa', 'raa'], marks: ['hamzaYaa'], category: 'Animals' },
  { ar: 'سمكة', translit: 'samaka', meaning: 'a fish', letters: ['siin', 'miim', 'kaaf', 'taaMarbuta'], category: 'Animals' },
  { ar: 'جمل', translit: 'jamal', meaning: 'camel', letters: ['jiim', 'miim', 'laam'], category: 'Animals' },
  { ar: 'دجاجة', translit: 'dajaaja', meaning: 'chicken', letters: ['daal', 'jiim', 'alif', 'jiim', 'taaMarbuta'], category: 'Animals' },
  { ar: 'بقرة', translit: 'baqara', meaning: 'cow', letters: ['baa', 'qaaf', 'raa', 'taaMarbuta'], category: 'Animals' },

  // ---- body parts ----
  { ar: 'رأس', translit: "ra's", meaning: 'head', letters: ['raa', 'alif', 'siin'], marks: ['hamzaAlif'], category: 'Body Parts' },
  { ar: 'عين', translit: "'ayn", meaning: 'eye', letters: ['ayn', 'yaa', 'nuun'], category: 'Body Parts' },
  { ar: 'أذن', translit: 'udhun', meaning: 'ear', letters: ['alif', 'dhaal', 'nuun'], marks: ['hamzaAlif'], category: 'Body Parts' },
  { ar: 'أنف', translit: 'anf', meaning: 'nose', letters: ['alif', 'nuun', 'faa'], marks: ['hamzaAlif'], category: 'Body Parts' },
  { ar: 'فم', translit: 'fam', meaning: 'mouth', letters: ['faa', 'miim'], category: 'Body Parts' },
  { ar: 'يد', translit: 'yad', meaning: 'hand', letters: ['yaa', 'daal'], category: 'Body Parts' },
  { ar: 'رجل', translit: 'rijl', meaning: 'foot / leg', letters: ['raa', 'jiim', 'laam'], category: 'Body Parts' },
  { ar: 'قلب', translit: 'qalb', meaning: 'heart', letters: ['qaaf', 'laam', 'baa'], category: 'Body Parts' },
  { ar: 'شعر', translit: "sha'r", meaning: 'hair', letters: ['shiin', 'ayn', 'raa'], category: 'Body Parts' },

  // ---- time & days ----
  { ar: 'يوم', translit: 'yawm', meaning: 'day', letters: ['yaa', 'waaw', 'miim'], category: 'Time & Days' },
  { ar: 'أسبوع', translit: "usbuu'", meaning: 'week', letters: ['alif', 'siin', 'baa', 'waaw', 'ayn'], marks: ['hamzaAlif'], category: 'Time & Days' },
  { ar: 'شهر', translit: 'shahr', meaning: 'month', letters: ['shiin', 'haa7', 'raa'], category: 'Time & Days' },
  { ar: 'سنة', translit: 'sana', meaning: 'year', letters: ['siin', 'nuun', 'taaMarbuta'], category: 'Time & Days' },
  { ar: 'اليوم', translit: 'al-yawm', meaning: 'today', letters: ['alif', 'laam', 'yaa', 'waaw', 'miim'], category: 'Time & Days' },
  { ar: 'غدا', translit: 'ghadan', meaning: 'tomorrow', letters: ['ghayn', 'daal', 'alif'], category: 'Time & Days' },
  { ar: 'أمس', translit: 'ams', meaning: 'yesterday', letters: ['alif', 'miim', 'siin'], marks: ['hamzaAlif'], category: 'Time & Days' },

  // ---- adjectives ----
  { ar: 'كبير', translit: 'kabiir', meaning: 'big', letters: ['kaaf', 'baa', 'yaa', 'raa'], category: 'Adjectives' },
  { ar: 'صغير', translit: 'saghiir', meaning: 'small', letters: ['saad', 'ghayn', 'yaa', 'raa'], category: 'Adjectives' },
  { ar: 'جميل', translit: 'jamiil', meaning: 'beautiful', letters: ['jiim', 'miim', 'yaa', 'laam'], category: 'Adjectives' },
  { ar: 'طويل', translit: 'tawiil', meaning: 'tall / long', letters: ['taa8', 'waaw', 'yaa', 'laam'], category: 'Adjectives' },
  { ar: 'قصير', translit: 'qasiir', meaning: 'short', letters: ['qaaf', 'saad', 'yaa', 'raa'], category: 'Adjectives' },
  { ar: 'جديد', translit: 'jadiid', meaning: 'new', letters: ['jiim', 'daal', 'yaa', 'daal'], category: 'Adjectives' },
  { ar: 'قديم', translit: 'qadiim', meaning: 'old', letters: ['qaaf', 'daal', 'yaa', 'miim'], category: 'Adjectives' },
  { ar: 'سعيد', translit: "sa'iid", meaning: 'happy', letters: ['siin', 'ayn', 'yaa', 'daal'], category: 'Adjectives' },
  { ar: 'حزين', translit: 'haziin', meaning: 'sad', letters: ['haa8', 'zaay', 'yaa', 'nuun'], category: 'Adjectives' },
  { ar: 'سريع', translit: "sarii'", meaning: 'fast', letters: ['siin', 'raa', 'yaa', 'ayn'], category: 'Adjectives' },
  { ar: 'حار', translit: 'haarr', meaning: 'hot', letters: ['haa8', 'alif', 'raa'], category: 'Adjectives' },
  { ar: 'بارد', translit: 'baarid', meaning: 'cold', letters: ['baa', 'alif', 'raa', 'daal'], category: 'Adjectives' },
  { ar: 'جيد', translit: 'jayyid', meaning: 'good', letters: ['jiim', 'yaa', 'daal'], category: 'Adjectives' },

  // ---- nature ----
  { ar: 'شمس', translit: 'shams', meaning: 'sun', letters: ['shiin', 'miim', 'siin'], category: 'Nature' },
  { ar: 'قمر', translit: 'qamar', meaning: 'moon', letters: ['qaaf', 'miim', 'raa'], category: 'Nature' },
  { ar: 'نجمة', translit: 'najma', meaning: 'star', letters: ['nuun', 'jiim', 'miim', 'taaMarbuta'], category: 'Nature' },
  { ar: 'بحر', translit: 'bahr', meaning: 'sea', letters: ['baa', 'haa8', 'raa'], category: 'Nature' },
  { ar: 'جبل', translit: 'jabal', meaning: 'mountain', letters: ['jiim', 'baa', 'laam'], category: 'Nature' },
  { ar: 'شجرة', translit: 'shajara', meaning: 'tree', letters: ['shiin', 'jiim', 'raa', 'taaMarbuta'], category: 'Nature' },
  { ar: 'زهرة', translit: 'zahra', meaning: 'flower', letters: ['zaay', 'haa7', 'raa', 'taaMarbuta'], category: 'Nature' },
  { ar: 'نور', translit: 'nuur', meaning: 'light', letters: ['nuun', 'waaw', 'raa'], category: 'Nature' },
];
