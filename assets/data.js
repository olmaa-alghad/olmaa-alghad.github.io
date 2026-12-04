/*
  محتوى موقع مدارس علماء الغد
  القسم: id, title, icon, intro, items
  البند: title, desc, links: [{label, url}], images: ["files/..."], files: [{label, url}]
  البند الفاضي يظهر بعبارة «يُضاف قريبًا»
*/
const SITE = {
  name: "مدارس علماء الغد",
  fullName: "متوسطة وثانوية علماء الغد",
  principal: "البندري العنزي",
  credit: "تصميم وتطوير: أ. بشرى العطوي",
  heroImage: "",      // صورة مبنى المدرسة، مثل "files/building.jpg"
  principalWord: "بسم الله، والحمد لله، والصلاة والسلام على رسول الله.\nأهلًا بكم في الموقع الرسمي لمتوسطة وثانوية علماء الغد، نافذتنا التي نطلّ منها على أسرنا الكريمة ومجتمعنا.\nنؤمن في علماء الغد بأن كل طالبة تحمل في داخلها بذرة تميّز، وأن دورنا أن نهيّئ لها بيئة آمنة ومحفّزة تنمو فيها معارفها ومهاراتها وقيمها، لتكون عضوًا فاعلًا يعتز بدينه ووطنه، ويسهم في بناء مستقبله بثقة.\nونسعى مع معلماتنا المتميزات وشركائنا من أولياء الأمور إلى تحقيق رؤيتنا في بناء جيل مبتكر منافس عالميًا، متطلعين إلى مزيد من التعاون والتواصل.\nسائلين الله لبناتنا التوفيق والسداد.",  // كلمة قائدة المدرسة
  vision: "بناء جيل مبتكر، منافس عالميًا.",
  mission: "تسعى مدارس علماء الغد إلى تقديم تعليم نوعي متكامل، يرتكز على بيئة تعليمية ذكية ومحفّزة، يقودها معلمون مؤهلون، وتدعمها شراكات مجتمعية فاعلة، بهدف تمكين المتعلمين من مهارات القرن الحادي والعشرين، وتعزيز الانتماء والمسؤولية الوطنية، وبناء قادة المستقبل.",

  quick: [
    { label: "الاختبارات المحاكية", icon: "exam", to: "resources/0" },
    { label: "المكتبة الرقمية", icon: "library", to: "resources/1" },
    { label: "جداول الاختبارات", icon: "calendar", to: "calendar/0" },
    { label: "صوتك مسموع", icon: "voice", to: "voice/0" }
  ],

  news: [
    // { date: "...", title: "...", desc: "...", image: "files/news/..." }
    { date: "يبدأ ١١ يناير", title: "مبادرة NextMind: بث المسلسل الكرتوني للذكاء الاصطناعي",
      desc: "كل يوم اثنين الساعة ٧ مساءً، من ١١ يناير إلى ١٩ أبريل (١٥ حلقة)، ثم الهاكاثون والحفل الختامي في ٦ مايو.",
      image: "files/programs/nextmind-timeline.jpg" },
    { date: "الخميس ١ / ٧ / ١٤٤٨هـ", title: "فعالية «الشتاء حول العالم»",
      desc: "نافذة ثقافية نتعرف من خلالها على عادات الشعوب وتقاليدها في استقبال فصل الشتاء، في ساحة المدرسة.",
      image: "files/news/winter-around-the-world.jpg" },
    { date: "الترشيح مفتوح", title: "الترشيح لجائزة الشيخ محمد بن صالح بن سلطان للتفوق العلمي",
      desc: "جائزة لدعم المتميزين من ذوي الإعاقة في مجالات التفوق العلمي، وحفظ القرآن الكريم والحديث الشريف، والإبداع.",
      image: "files/news/award-nomination.jpg" }
  ],

  sections: [
    { id: "calendar", title: "التقويم والجداول", icon: "calendar",
      intro: "جداول الاختبارات والمواعيد المهمة خلال العام الدراسي.",
      items: [
        { title: "جداول الاختبارات",
          desc: "جدول اختبارات الفترة الثانية – الفصل الدراسي الأول ١٤٤٨هـ – المرحلة المتوسطة\nمن الثلاثاء ٢١/٦ إلى الخميس ١/٧/١٤٤٨هـ\n\nتعليمات هامة: يُمنع الغياب، ولا يُعاد الاختبار للغائبات إلا بعذر طبي.",
          files: [{ label: "تحميل الجدول (PDF)", url: "files/calendar/exams-period2-term1-1448-intermediate.pdf" }],
          images: ["files/calendar/exams-period2-term1-1448-intermediate.jpg"] },
        { title: "مواعيد الاختبارات",
          desc: "الاختبار المعياري في مادتي الرياضيات والعلوم\nالثلاثاء ٢١ جمادى الآخرة ١٤٤٨هـ\n\nيُقدَّم الاختبار إلكترونيًا بحساب الطالبة، ولا يحتاج إلى استعداد مسبق، ومدته ٨٠ دقيقة تبدأ من وقت دخول الطالبة.\n\nطريقة الدخول من منصة مدرستي:\n١. اختيار «الاختبارات» من القائمة\n٢. ثم «الاختبارات المركزية»\n٣. ثم «الدخول بحساب مايكروسوفت»\n٤. ثم تحديد حدث الاختبار والضغط على «متابعة»\n\nدخول الطالبات على الاختبار ضروري جدًا، ونأمل إبلاغنا في حال وجود مشكلة في الدخول.",
          links: [{ label: "منصة مدرستي", url: "https://schools.madrasati.sa/" },
                  { label: "نظام «اختبار» – الرابط المباشر", url: "https://ekhtibar.moe.gov.sa/" }] },
        { title: "الإجازات الرسمية" },
        { title: "المناسبات والفعاليات" },
        { title: "مواعيد البرامج المدرسية" }
      ] },
    { id: "activities", title: "الأنشطة والفعاليات", icon: "star",
      intro: "أنشطة الطالبات وفعاليات المدرسة على مدار العام.",
      items: [
        { title: "معرض قسم العلوم: البيئة المستدامة",
          desc: "معرض لقسم العلوم بعنوان «البيئة المستدامة»، ضمّ أركانًا عن الطاقة الشمسية، والهيدروجين الأخضر، والكيمياء الخضراء، وإعادة التدوير، وطرق الري لترشيد استهلاك المياه، بمشاركة الطالبات.",
          videos: [{ src: "files/activities/science-expo-sustainability.mp4", poster: "files/activities/science-expo-sustainability.jpg" }] },
        { title: "لقاء توعوي: التنمر الإلكتروني والجرائم المعلوماتية",
          desc: "لقاء توعوي للطالبات قدّمته المحامية وجود العطوي، يوم الثلاثاء ٧/٦/١٤٤٨هـ في المسرح المدرسي، لرفع مستوى الوعي الرقمي والتعريف بالجرائم المعلوماتية وسبل الوقاية منها.",
          images: ["files/activities/cyberbullying-awareness.jpg"] },
        { title: "اليوم العالمي للأشخاص ذوي الإعاقة",
          desc: "تفعيل اليوم العالمي للأشخاص ذوي الإعاقة (٣ ديسمبر ٢٠٢٦) بقسم النشاط الطلابي، لنشر الوعي وتعزيز ثقافة الدمج، ومشاركة الطالبات وأولياء الأمور بأعمال فنية وفيديوهات وقصص ملهمة.",
          images: ["files/activities/disability-day-2026.jpg"] },
        { title: "لقاء تربوي لأولياء الأمور: دور الأسرة في زيادة الدافعية للتعلم",
          desc: "لقاء تربوي لأولياء الأمور عبر منصة زوم، بمشاركة د. حباب عبدالحي (استشاري علم النفس)، بتنظيم الموجهة الطلابية أ. فايزة العطوي.",
          images: ["files/activities/parents-meeting-motivation.jpg"] },
        { title: "اليوم الدولي للتسامح",
          desc: "فعالية اليوم الدولي للتسامح (١٦ نوفمبر ٢٠٢٦م): بصمات الطالبات على لوحة التسامح، وبطاقات القلوب، وكلمة الإذاعة، وعبارات من أولياء الأمور.\nومعها رسائل التسامح من الإدارة العامة للتعليم بمنطقة تبوك – وحدة الوعي الفكري.",
          videos: [{ src: "files/activities/tolerance-day.mp4", poster: "files/activities/tolerance-day.jpg" },
                   { src: "files/activities/tolerance-day-tabuk.mp4", poster: "files/activities/tolerance-day-tabuk.jpg" }] },
        { title: "حملة توعوية ضد الشبو",
          desc: "حملة توعوية بأضرار المخدرات أُقيمت في مركز مصادر التعلم، بإشراف الأستاذة دلال العنزي.",
          images: ["files/activities/anti-shabu-campaign.jpg"] },
        { title: "الأنشطة الطلابية" },
        { title: "المسابقات" },
        { title: "الإذاعة المدرسية",
          desc: "تنفيذ النشيد الوطني بشكل يومي عبر الإذاعة المدرسية.",
          videos: [{ src: "files/activities/national-anthem.mp4", poster: "files/activities/national-anthem.jpg" }] },
        { title: "معرض صور الفعاليات" }
      ] },
    { id: "programs", title: "البرامج والمشاريع", icon: "rocket",
      intro: "مبادرات المدرسة وبرامجها ومشاريع الطالبات.",
      items: [
        { group: "المبادرات", title: "مبادرة «رَواء»",
          desc: "«حبك يبدأ العطاء ولا ينتهي الأثر» — مبادرة لتوزيع المياه مجانًا على منسوبات المدرسة والطالبات، بالعافية مقدمًا.",
          videos: [{ src: "files/programs/rawaa-initiative.mp4", poster: "files/programs/rawaa-initiative.jpg" }] },
        { group: "المبادرات", title: "مبادرة «عطاء بلا حدود»",
          desc: "مبادرة لتهيئة مصلى المدرسة وتجهيزه بالمصاحف والكتب والمستلزمات، ليكون مكانًا يبعث على الخشوع والسكينة.",
          videos: [{ src: "files/programs/ataa-bila-hudood.mp4", poster: "files/programs/ataa-bila-hudood.jpg" }] },
        { group: "المبادرات", title: "ركن القراءة الحرة",
          desc: "القراءة تُثري عقلك، وتُنمّي خيالك، وتفتح آفاقك. ركن يوفّر للطالبات مساحة هادئة للقراءة ومشاركة الفائدة مع زميلاتهن: أحضري كتابك المفضل، وشاركي زميلاتك متعة قراءته.",
          images: ["files/programs/free-reading-corner.jpg"] },
        { group: "المبادرات", title: "مبادرة NextMind للذكاء الاصطناعي",
          desc: "في عام الذكاء الاصطناعي، انضمت مدارس علماء الغد إلى مبادرة NextMind بالشراكة مع شركة AIagents، في رحلة من التهيئة إلى التعلم ثم التحدي والتكريم:\n١. ورش عمل توعوية لأولياء الأمور والمعلمين، منها ورشة «أبناؤنا والذكاء الاصطناعي» (١٧ نوفمبر ٢٠٢٦)\n٢. بث المسلسل الكرتوني: من ١١ يناير إلى ١٩ أبريل، كل يوم اثنين الساعة ٧ مساءً (١٥ حلقة)\n٣. مرحلة الهاكاثون: استقبال المشاركات ٢٠–٢٦ أبريل، والتحكيم ٣٠ أبريل – ٣ مايو\n٤. الحفل الختامي: ٦ مايو، لتكريم المدارس المتميزة والشركاء والفائزين",
          links: [{ label: "موقع المبادرة", url: "https://nextmindsa.com" }],
          images: ["files/programs/nextmind-partnership.jpg", "files/programs/nextmind-timeline.jpg", "files/programs/nextmind-parents-workshop.jpg"] },
        { group: "موهبة ونسمو", title: "موهبة ونسمو" },
        { group: "المشاريع", title: "مشروع الفضاء",
          desc: "أعمال الطالبات في مشروع الفضاء: لوحات رقمية، ومجسمات للمجموعة الشمسية، ومجلة «My First Space Journal»، ولوحة «من المملكة إلى الفضاء» احتفاءً برواد الفضاء السعوديين.",
          images: ["files/space/planets-painting.jpg", "files/space/saudi-rocket.jpg", "files/space/space-journal.jpg", "files/space/kingdom-to-space-model.jpg", "files/space/lego-galaxy.jpg", "files/space/solar-system-board.jpg", "files/space/solar-system-model.jpg", "files/space/3d-planet.jpg"],
          videos: [{ src: "files/space/drawing-timelapse.mp4", poster: "files/space/drawing-timelapse-poster.jpg" }, { src: "files/space/solar-system-model.mp4", poster: "files/space/solar-system-model-poster.jpg" }] },
        { group: "المشاريع", title: "مشاريع التخرج – الصف الثالث الثانوي",
          desc: "مناقشة مشاريع التخرج لطالبات الصف الثالث الثانوي (مسار عام)، بإشراف الأستاذة أمل الرشيدي:\n• نظام بناء ذكي ذاتي التكيّف والإصلاح باستخدام المواد النانوية والروبوتات متعددة الوظائف\n• الكاميرا الذكية في الطرق النائية\n• ابتكار سمكة إلكترونية ذكية لتحديد تجمعات الأسماك وتحسين كفاءة الصيد وتقليل أثره البيئي\n• تصميم مرآة تفاعلية لتحليل الجسم وتطوير المستخدم في مجالات التقنية والموضة\n• دور التقنية الحديثة في تتبع الحجاج وتنظيم توزيعهم وتحسين سلامتهم الصحية في موسم الحج",
          videos: [{ src: "files/programs/grad-smart-building.mp4", poster: "files/programs/grad-smart-building.jpg" }, { src: "files/programs/grad-smart-camera.mp4", poster: "files/programs/grad-smart-camera.jpg" }, { src: "files/programs/grad-smart-fish.mp4", poster: "files/programs/grad-smart-fish.jpg" }, { src: "files/programs/grad-interactive-mirror.mp4", poster: "files/programs/grad-interactive-mirror.jpg" }, { src: "files/programs/grad-hajj-tech.mp4", poster: "files/programs/grad-hajj-tech.jpg" }] },
        { group: "المشاريع", title: "مشروع قسم اللغة الإنجليزية: The Culture and Society in Ancient Times",
          desc: "مشروع لقسم اللغة الإنجليزية عن الثقافة والمجتمع في العصور القديمة، بإشراف معلمات اللغة الإنجليزية.",
          videos: [{ src: "files/programs/english-ancient-times.mp4", poster: "files/programs/english-ancient-times.jpg" }] }
      ] },
    { id: "volunteer", title: "التطوع", icon: "hands",
      intro: "فرص التطوع وساعاته وشواهده.",
      items: [
        { title: "لوحة مبادرات العمل التطوعي",
          desc: "لوحة تعرض مبادرات العمل التطوعي التي نفذتها المدرسة، ضمن احتفاء اليوم الوطني السعودي «عزّنا بطبعنا».",
          images: ["files/volunteer/initiatives-board.jpg"],
          videos: [{ src: "files/volunteer/v01.mp4", poster: "files/volunteer/v01.jpg" }, { src: "files/volunteer/v02.mp4", poster: "files/volunteer/v02.jpg" }, { src: "files/volunteer/v03.mp4", poster: "files/volunteer/v03.jpg" }, { src: "files/volunteer/v04.mp4", poster: "files/volunteer/v04.jpg" }] },
        { title: "حملة جمع التبرعات",
          desc: "جمع الملابس والكتب والألعاب من الطالبات، في حاويات مخصصة لكل نوع، لإيصالها إلى المستفيدين.",
          images: ["files/volunteer/clothes-donation-1.jpg", "files/volunteer/clothes-donation-2.jpg", "files/volunteer/books-games-donation.jpg"] },
        { title: "ركن الهدايا والتبرعات العينية",
          desc: "ركن يضم الهدايا والتبرعات العينية المقدّمة ضمن مبادرات العمل التطوعي.",
          images: ["files/volunteer/gifts-table.jpg"],
          videos: [{ src: "files/volunteer/v05.mp4", poster: "files/volunteer/v05.jpg" }, { src: "files/volunteer/v06.mp4", poster: "files/volunteer/v06.jpg" }, { src: "files/volunteer/v07.mp4", poster: "files/volunteer/v07.jpg" }, { src: "files/volunteer/v09.mp4", poster: "files/volunteer/v09.jpg" }, { src: "files/volunteer/v10.mp4", poster: "files/volunteer/v10.jpg" }, { src: "files/volunteer/v12.mp4", poster: "files/volunteer/v12.jpg" }, { src: "files/volunteer/v15.mp4", poster: "files/volunteer/v15.jpg" }] },
        { title: "كلمة فعالية العمل التطوعي",
          desc: "كلمة الطالبات خلال فعالية العمل التطوعي.",
          videos: [{ src: "files/volunteer/v08.mp4", poster: "files/volunteer/v08.jpg" }, { src: "files/volunteer/v11.mp4", poster: "files/volunteer/v11.jpg" }, { src: "files/volunteer/v13.mp4", poster: "files/volunteer/v13.jpg" }, { src: "files/volunteer/v14.mp4", poster: "files/volunteer/v14.jpg" }] },
        { title: "فرص التطوع" },
        { title: "ساعات التطوع" },
        { title: "الشهادات" }
      ] },
    { id: "resources", title: "مصادر التعلم", icon: "library",
      intro: "مصادر وروابط تساعد الطالبات في التعلم والاستعداد للاختبارات.",
      items: [
        { title: "الاختبارات المحاكية",
          desc: "اختبارات محاكية تساعد الطالبات على الاستعداد لاختبارات القدرات والتحصيلي:\n• القدرات العامة (لفظي وكمي): لطالبات الصف الثاني الثانوي\n• التحصيلي: لطالبات الصف الثالث الثانوي في الرياضيات، والكيمياء، والأحياء، والفيزياء\nوفي الفيديو لقطات من تطبيق الاختبار المحاكي للطالبات في معمل الحاسب.",
          links: [{ label: "اختبار القدرات المحاكي", url: "https://jovial-travesseiro-ae888a.netlify.app" },
                  { label: "الاختبار التحصيلي المحاكي", url: "https://graceful-liger-8236e1.netlify.app" }],
          videos: [{ src: "files/resources/achievement-test-simulation.mp4", poster: "files/resources/achievement-test-simulation.jpg" }] },
        { title: "المكتبة الرقمية",
          desc: "اقرئي، تعلّمي، وارتقي. نافذتك إلى قراءة مفيدة: كتب تربوية وتعليمية ودينية، وقصص الأنبياء والصحابة، وقصص مرئية وناطقة؛ لتعزيز المعرفة والقيم وحب القراءة.",
          links: [{ label: "ادخلي المكتبة الرقمية", url: "https://future-scholars-digital-library.p64pxcsyfn.chatgpt.site/library.pdf" }],
          images: ["files/resources/digital-library.jpg"] },
        { title: "ملفات الأسبوع", desc: "ملفات تُرفع كل أسبوع، مرتبة حسب الصف." },
        { title: "روابط تعليمية" },
        { title: "أدلة إرشادية" },
        { title: "فيديوهات تعليمية" }
      ] },
    { id: "achievements", title: "إنجازاتنا", icon: "trophy",
      intro: "منجزات المدرسة والطالبات.",
      items: [
        { title: "المنجزات" },
        { title: "الطالبات المتميزات" },
        { title: "تكريم المجموعة الفائزة",
          desc: "عرض المجموعة الفائزة للوحة تصميم مستوحاة من «الشكل النجدي»، وهدايا تكريم الطالبات المبدعات مقدّمة من معلمتهن أ. رحاب: «فخورة بكِ وبعطائكِ».",
          images: ["files/achievements/winners-gifts.jpg"],
          videos: [{ src: "files/achievements/najdi-design-board.mp4", poster: "files/achievements/najdi-design-board.jpg" }] },
        { title: "شهادات الشكر والتكريم" },
        { title: "أولمبياد موهبة الوطني – إبداع ٢٠٢٧م",
          desc: "أولمبياد موهبة الوطني – المسار البحثي (إبداع ٢٠٢٧م): تُوّجت المرحلة المتوسطة بقلادة إبداع، ونالت المرحلة الثانوية الوسام الذهبي.",
          videos: [{ src: "files/achievements/mawhiba-olympiad-2027.mp4", poster: "files/achievements/mawhiba-olympiad-2027.jpg" }] },
        { title: "المركز الثاني في تحدي اللغة الإنجليزية",
          desc: "حصلت ثانوية علماء الغد على المركز الثاني على مستوى مدارس منطقة تبوك في مسابقة تحدي اللغة الإنجليزية – معهد Wall Street English، بإشراف الأستاذة أمل الرشيدي.",
          videos: [{ src: "files/achievements/english-challenge-tabuk.mp4", poster: "files/achievements/english-challenge-tabuk.jpg" }] }
      ] },
    { id: "voice", title: "صوتك مسموع", icon: "voice",
      intro: "رأيك يهمنا، وحقك محفوظ.",
      items: [
        { title: "صوتك مسموع", desc: "مساحتك الآمنة.. صوتك يصنع أثرًا. ركن يجمع التوجيه الطلابي، وصندوق «اكتبي سؤالك»، وانتخابات المجلس الطلابي، وخط مساندة الطفل 116111.",
          images: ["files/voice/safe-space-board.jpg"],
          videos: [{ src: "files/voice/safe-space-board.mp4", poster: "files/voice/safe-space-board-poster.jpg" }] },
        { title: "المجلس الطلابي",
          desc: "صوتك يصنع الفرق.. ومشاركتك تصنع الأثر. اجتماع المجلس الطلابي للتعريف بأهدافه ومهامه، بإشراف الموجهة الطلابية أ. فايزة العطوي.",
          videos: [{ src: "files/voice/student-council.mp4", poster: "files/voice/student-council.jpg" }] },
        { title: "حقوق المتعلمات والأمان الشخصي",
          desc: "تعلّمي بثقة.. عيشي بأمان.. اطلبي المساعدة عند الحاجة.",
          images: ["files/voice/learners-rights.jpg"] },
        { title: "خط مساندة الطفل", desc: "رقم مجاني لمن هم دون ١٨ سنة، للاستشارة والمساندة.\nوفي الأسفل توجيهات وزارة التعليم لأولياء الأمور حول حماية الطفل: بيئة آمنة.. طفولة مطمئنة.",
          links: [{ label: "اتصال 116111", url: "tel:116111" }],
          images: ["files/voice/child-protection-parents.jpg"] }
      ] },
    { id: "staff", title: "منسوبات المدرسة", icon: "people",
      intro: "الهيئة الإدارية والتعليمية.",
      items: [
        { title: "قائدة المدرسة", desc: "أ. البندري العنزي" },
        { title: "الوكيلة" },
        { title: "الهيئة التعليمية والإدارية" },
        { title: "اللجان المدرسية" }
      ] },
    { id: "about", title: "عن المدرسة", icon: "school",
      intro: "متوسطة وثانوية علماء الغد.",
      items: [
        { title: "الرؤية والرسالة", desc: "الرؤية: بناء جيل مبتكر، منافس عالميًا.", body: "vm" },
        { title: "الأهداف والقيم",
          desc: "#تعليمنا_قيم — تجسيد القيم المجتمعية وغرسها لدى الطالبات، بلوحات ثابتة وتسمية الفصول بهذه القيم: تعليمنا انتماء وطني، أمانة، تعاون، تسامح، عزيمة، التزام.",
          videos: [{ src: "files/about/values.mp4", poster: "files/about/values.jpg" }] },
        { title: "المرافق المدرسية" }
      ] },
    { id: "contact", title: "تواصلوا معنا", icon: "phone",
      intro: "يسعدنا تواصلكم.",
      items: [
        { title: "موقع المدرسة على الخريطة" },
        { title: "أرقام التواصل" },
        { title: "البريد الإلكتروني" },
        { title: "أوقات الدوام" }
      ] }
  ]
};
