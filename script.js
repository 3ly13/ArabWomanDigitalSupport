/* =========================================
   GIRL POWER
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const languageButton =
    document.getElementById("languageButton");

const startExploringButton =
    document.getElementById("startExploringButton");

const openAssistantButton =
    document.getElementById("openAssistantButton");

const assistantOpenButton =
    document.getElementById("assistantOpenButton");

const topicModal =
    document.getElementById("topicModal");

const topicModalContent =
    document.getElementById("topicModalContent");

const toolModal =
    document.getElementById("toolModal");

const toolModalContent =
    document.getElementById("toolModalContent");

const chatModal =
    document.getElementById("chatModal");

const chatMessages =
    document.getElementById("chatMessages");

const chatForm =
    document.getElementById("chatForm");

const chatInput =
    document.getElementById("chatInput");


/* =========================================
   LANGUAGE DATA
========================================= */

const translations = {

    en: {

        navHome: "Home",
        navExplore: "Explore",
        navAssistant: "Support Assistant",
        navToolkit: "Toolkit",
        navResources: "Resources",
        navAbout: "About",

        heroEyebrow:
            "DIGITAL SUPPORT FOR GIRLS & WOMEN",

        heroTitle:
            "You don't have to",

        heroTitleHighlight:
            "figure everything out alone.",

        heroDescription:
            "Girl Power is a digital space helping girls and young women understand what they're experiencing, explore supportive strategies, and discover pathways toward trusted help.",

        startExploring:
            "Start Exploring",

        talkToAssistant:
            "Talk to Lamar",

        heroNote:
            "Educational support • Bilingual • Designed with safety in mind",

        heroCardTitle:
            "A space to understand",

        heroCardText:
            "Explore what you're experiencing and find supportive next steps.",

        floatingOne:
            "You're not alone",

        floatingTwo:
            "One step at a time",

        exploreEyebrow:
            "EXPLORE",

        exploreTitle:
            "What are you experiencing?",

        exploreDescription:
            "Choose the topic that feels closest to what you're experiencing right now.",

        academicTitle:
            "Academic Pressure",

        academicDescription:
            "Feeling overwhelmed by school, exams, or expectations.",

        stressTitle:
            "Stress & Overwhelm",

        stressDescription:
            "When everything starts feeling like too much.",

        socialTitle:
            "Social Pressure",

        socialDescription:
            "Dealing with expectations from friends or society.",

        bullyingTitle:
            "Bullying",

        bullyingDescription:
            "Understanding bullying and finding ways to seek support.",

        familyTitle:
            "Family Pressure",

        familyDescription:
            "Managing expectations and difficult conversations.",

        confidenceTitle:
            "Confidence",

        confidenceDescription:
            "Building healthy confidence and self-belief.",

        relationshipsTitle:
            "Relationships",

        relationshipsDescription:
            "Learning about communication, respect, and boundaries.",

        isolationTitle:
            "Feeling Isolated",

        isolationDescription:
            "Finding ways to reconnect with people and support.",

        howEyebrow:
            "HOW IT WORKS",

        howTitle:
            "Understand. Support. Guide. Connect.",

        understandTitle:
            "Understand",

        understandText:
            "Explore what you're experiencing and learn more about it.",

        supportTitle:
            "Support",

        supportText:
            "Discover practical strategies that may help.",

        guideTitle:
            "Guide",

        guideText:
            "Find out what type of support might be appropriate.",

        connectTitle:
            "Connect",

        connectText:
            "Find trusted resources and pathways toward further help.",

        assistantEyebrow:
            "AI-ASSISTED SUPPORT",

        assistantTitle:
            "Start with a conversation.",

        assistantDescription:
            "Lamar is designed to help users explore what they're experiencing, learn about possible support strategies, and identify appropriate next steps.",

        assistantFeature1:
            "Supportive and non-judgmental",

        assistantFeature2:
            "Available in English and Arabic",

        assistantFeature3:
            "Designed to encourage trusted human support",

        openAssistant:
            "Open Lamar",

        assistantRole:
            "Support & Guidance Assistant",

        assistantMessage:
            "Hi. I'm Lamar. I'm here to help you explore what's been on your mind.",

        userMessage:
            "I've been feeling overwhelmed with school lately.",

        assistantResponse:
            "Let's take it one step at a time. We can explore what's making things feel overwhelming.",

        inputPlaceholder:
            "Start a conversation...",

        toolkitEyebrow:
            "TOOLKIT",

        toolkitTitle:
            "Small tools for difficult moments.",

        toolkitDescription:
            "Explore simple activities designed to help you pause, reflect, and decide on a next step.",

        resetTitle:
            "60-Second Reset",

        resetText:
            "Take a short guided pause when everything feels overwhelming.",

        reflectionTitle:
            "Reflection",

        reflectionText:
            "Put your thoughts into words and identify what matters most right now.",

        studyTitle:
            "Study Reset",

        studyText:
            "Break a stressful study session into smaller manageable steps.",

        conversationTitle:
            "Conversation Planner",

        conversationText:
            "Prepare for a difficult conversation with someone you trust.",

        tryTool:
            "Try it →",

        resourcesEyebrow:
            "RESOURCES",

        resourcesTitle:
            "Information you can come back to.",

        resourcesDescription:
            "Clear educational information about support, communication, boundaries, and seeking help.",

        resource1Title:
            "Understanding your feelings",

        resource1Text:
            "Learn how emotions can affect thoughts, decisions, relationships, and everyday life.",

        resource2Title:
            "Talking to someone you trust",

        resource2Text:
            "Ideas for starting a conversation with a trusted adult, friend, teacher, counselor, or family member.",

        resource3Title:
            "Knowing when to seek more support",

        resource3Text:
            "General guidance about situations where speaking with a qualified professional may be helpful.",

        resource4Title:
            "Healthy communication & boundaries",

        resource4Text:
            "Learn about respectful communication, personal boundaries, and asking for support.",

        aboutEyebrow:
            "ABOUT GIRL POWER",

        aboutTitle:
            "Technology that helps people find support.",

        aboutText1:
            "Girl Power was designed around a simple idea: finding information and knowing where to turn should be easier.",

        aboutText2:
            "The platform focuses on common challenges experienced by girls and young women and combines educational information, practical digital tools, and AI-assisted guidance.",

        aboutPoint1:
            "Accessible",

        aboutPoint2:
            "Bilingual",

        aboutPoint3:
            "Educational",

        aboutPoint4:
            "Safety-focused",

        footerDescription:
            "A digital support and guidance platform designed for girls and young women in Arab communities.",

        disclaimerTitle:
            "Important",

        disclaimer:
            "Girl Power provides general educational information and guidance. It does not diagnose conditions or replace professional medical or psychological care.",

        chatWelcome:
            "Hi, I'm Lamar. You can tell me what's been on your mind, and we can explore it together.",

        suggestionStress:
            "I'm feeling stressed",

        suggestionSchool:
            "School is overwhelming",

        suggestionAlone:
            "I feel alone",

        chatPlaceholder:
            "Write a message...",

        chatDisclaimer:
            "Lamar is an educational support tool and does not replace a qualified professional."
    },


    ar: {

        navHome: "الرئيسية",
        navExplore: "استكشفي",
        navAssistant: "مساعد الدعم",
        navToolkit: "أدوات الدعم",
        navResources: "المصادر",
        navAbout: "عن المشروع",

        heroEyebrow:
            "دعم رقمي للفتيات والنساء",

        heroTitle:
            "لستِ مضطرة إلى",

        heroTitleHighlight:
            "مواجهة كل شيء بمفردكِ.",

        heroDescription:
            "Girl Power هي مساحة رقمية تساعد الفتيات والشابات على فهم ما يمررن به واستكشاف طرق داعمة ومعرفة الخطوات المناسبة للحصول على المساعدة.",

        startExploring:
            "ابدئي الاستكشاف",

        talkToAssistant:
            "تحدثي مع لامار",

        heroNote:
            "دعم تعليمي • ثنائي اللغة • مصمم مع مراعاة السلامة",

        heroCardTitle:
            "مساحة للفهم",

        heroCardText:
            "استكشفي ما تمرين به واكتشفي خطوات داعمة يمكن أن تساعدكِ.",

        floatingOne:
            "لستِ وحدكِ",

        floatingTwo:
            "خطوة واحدة في كل مرة",

        exploreEyebrow:
            "استكشفي",

        exploreTitle:
            "ماذا تشعرين به؟",

        exploreDescription:
            "اختاري الموضوع الأقرب لما تمرين به الآن.",

        academicTitle:
            "الضغط الدراسي",

        academicDescription:
            "الشعور بالإرهاق بسبب الدراسة أو الامتحانات أو التوقعات.",

        stressTitle:
            "التوتر والإرهاق",

        stressDescription:
            "عندما تشعرين أن كل شيء أصبح أكثر من قدرتكِ على التحمل.",

        socialTitle:
            "الضغط الاجتماعي",

        socialDescription:
            "التعامل مع توقعات الأصدقاء أو المجتمع.",

        bullyingTitle:
            "التنمر",

        bullyingDescription:
            "فهم التنمر ومعرفة طرق طلب الدعم.",

        familyTitle:
            "الضغط العائلي",

        familyDescription:
            "التعامل مع التوقعات والمحادثات الصعبة.",

        confidenceTitle:
            "الثقة بالنفس",

        confidenceDescription:
            "بناء الثقة بالنفس بطريقة صحية وإيجابية.",

        relationshipsTitle:
            "العلاقات",

        relationshipsDescription:
            "التعرف على التواصل والاحترام والحدود الصحية.",

        isolationTitle:
            "الشعور بالعزلة",

        isolationDescription:
            "اكتشاف طرق للتواصل من جديد مع الآخرين والحصول على الدعم.",

        howEyebrow:
            "كيف يعمل؟",

        howTitle:
            "افهمي. احصلي على الدعم. اكتشفي الطريق. تواصلي.",

        understandTitle:
            "افهمي",

        understandText:
            "اكتشفي ما تمرين به وتعرفي على المزيد عنه.",

        supportTitle:
            "الدعم",

        supportText:
            "اكتشفي استراتيجيات عملية يمكن أن تساعدكِ.",

        guideTitle:
            "التوجيه",

        guideText:
            "اكتشفي نوع الدعم الذي قد يكون مناسبًا لكِ.",

        connectTitle:
            "التواصل",

        connectText:
            "اعثري على مصادر موثوقة وطرق مناسبة للحصول على المزيد من الدعم.",

        assistantEyebrow:
            "دعم بمساعدة الذكاء الاصطناعي",

        assistantTitle:
            "ابدئي بمحادثة.",

        assistantDescription:
            "صُمم لامار لمساعدتكِ على استكشاف ما تمرين به والتعرف على استراتيجيات دعم مناسبة واكتشاف الخطوات التالية.",

        assistantFeature1:
            "داعم وغير حُكمي",

        assistantFeature2:
            "متوفر باللغتين العربية والإنجليزية",

        assistantFeature3:
            "يشجع على طلب الدعم من أشخاص موثوقين",

        openAssistant:
            "افتحي لامار",

        assistantRole:
            "مساعد الدعم والتوجيه",

        assistantMessage:
            "مرحبًا، أنا لامار. أنا هنا لمساعدتكِ على استكشاف ما يدور في ذهنكِ.",

        userMessage:
            "أشعر بالإرهاق بسبب الدراسة مؤخرًا.",

        assistantResponse:
            "لنأخذ الأمر خطوة بخطوة. يمكننا استكشاف الأشياء التي تجعل الوضع يبدو مرهقًا.",

        inputPlaceholder:
            "ابدئي محادثة...",

        toolkitEyebrow:
            "أدوات الدعم",

        toolkitTitle:
            "أدوات صغيرة للحظات الصعبة.",

        toolkitDescription:
            "اكتشفي أنشطة بسيطة تساعدكِ على التوقف والتفكير وتحديد الخطوة التالية.",

        resetTitle:
            "استراحة 60 ثانية",

        resetText:
            "خذي لحظة قصيرة ومنظمة عندما تشعرين أن كل شيء أصبح مرهقًا.",

        reflectionTitle:
            "التفكير",

        reflectionText:
            "ضعي أفكاركِ في كلمات وحددي ما هو أهم شيء بالنسبة لكِ الآن.",

        studyTitle:
            "إعادة تنظيم الدراسة",

        studyText:
            "قسمي جلسة الدراسة المرهقة إلى خطوات صغيرة يمكن التعامل معها.",

        conversationTitle:
            "مخطط المحادثة",

        conversationText:
            "استعدي لمحادثة صعبة مع شخص تثقين به.",

        tryTool:
            "جربيها ←",

        resourcesEyebrow:
            "المصادر",

        resourcesTitle:
            "معلومات يمكنكِ العودة إليها.",

        resourcesDescription:
            "معلومات تعليمية واضحة عن الدعم والتواصل والحدود وطلب المساعدة.",

        resource1Title:
            "فهم مشاعركِ",

        resource1Text:
            "تعرفي على كيفية تأثير المشاعر في الأفكار والقرارات والعلاقات والحياة اليومية.",

        resource2Title:
            "التحدث مع شخص تثقين به",

        resource2Text:
            "أفكار لبدء محادثة مع شخص بالغ موثوق أو صديقة أو معلمة أو مرشدة أو أحد أفراد الأسرة.",

        resource3Title:
            "متى تحتاجين إلى دعم إضافي؟",

        resource3Text:
            "إرشادات عامة حول المواقف التي قد يكون فيها التحدث مع متخصص مؤهل مفيدًا.",

        resource4Title:
            "التواصل الصحي والحدود",

        resource4Text:
            "تعرفي على التواصل باحترام والحدود الشخصية وطلب الدعم.",

        aboutEyebrow:
            "عن GIRL POWER",

        aboutTitle:
            "تكنولوجيا تساعد الناس على الوصول إلى الدعم.",

        aboutText1:
            "تم تصميم Girl Power حول فكرة بسيطة: يجب أن يكون العثور على المعلومات ومعرفة أين يمكن طلب المساعدة أسهل.",

        aboutText2:
            "تركز المنصة على التحديات الشائعة التي تواجهها الفتيات والشابات وتجمع بين المعلومات التعليمية والأدوات الرقمية العملية والتوجيه بمساعدة الذكاء الاصطناعي.",

        aboutPoint1:
            "متاحة",

        aboutPoint2:
            "ثنائية اللغة",

        aboutPoint3:
            "تعليمية",

        aboutPoint4:
            "تركز على السلامة",

        footerDescription:
            "منصة رقمية للدعم والتوجيه مصممة للفتيات والشابات في المجتمعات العربية.",

        disclaimerTitle:
            "مهم",

        disclaimer:
            "تقدم Girl Power معلومات وإرشادات تعليمية عامة. لا تقوم بتشخيص الحالات ولا تحل محل الرعاية الطبية أو النفسية المتخصصة.",

        chatWelcome:
            "مرحبًا، أنا لامار. يمكنكِ إخباري بما يدور في ذهنكِ وسنستكشفه معًا.",

        suggestionStress:
            "أشعر بالتوتر",

        suggestionSchool:
            "الدراسة مرهقة",

        suggestionAlone:
            "أشعر بالوحدة",

        chatPlaceholder:
            "اكتبي رسالة...",

        chatDisclaimer:
            "لامار أداة دعم تعليمية ولا تحل محل المتخصص المؤهل."
    }

};


let currentLanguage = "en";


/* =========================================
   TRANSLATION FUNCTION
========================================= */

function updateLanguage() {

    const language =
        translations[currentLanguage];

    document.documentElement.lang =
        currentLanguage;

    document.documentElement.dir =
        currentLanguage === "ar"
            ? "rtl"
            : "ltr";

    document.body.classList.toggle(
        "rtl",
        currentLanguage === "ar"
    );


    document.querySelectorAll(
        "[data-i18n]"
    ).forEach(element => {

        const key =
            element.dataset.i18n;

        if (language[key]) {

            element.textContent =
                language[key];

        }

    });


    document.querySelectorAll(
        "[data-i18n-placeholder]"
    ).forEach(element => {

        const key =
            element.dataset.i18nPlaceholder;

        if (language[key]) {

            element.placeholder =
                language[key];

        }

    });


    languageButton.textContent =
        currentLanguage === "en"
            ? "AR"
            : "EN";
}


/* =========================================
   LANGUAGE BUTTON
========================================= */

languageButton.addEventListener(
    "click",
    () => {

        currentLanguage =
            currentLanguage === "en"
                ? "ar"
                : "en";

        updateLanguage();

    }
);


/* =========================================
   SCROLL BUTTONS
========================================= */

startExploringButton.addEventListener(
    "click",
    () => {

        document
            .getElementById("explore")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


openAssistantButton.addEventListener(
    "click",
    openChat
);


assistantOpenButton.addEventListener(
    "click",
    openChat
);


/* =========================================
   TOPIC CONTENT
========================================= */

const topicData = {

    academic: {

        icon: "📚",

        en: {

            title:
                "Academic Pressure",

            intro:
                "School, exams, deadlines, and expectations can sometimes feel overwhelming. Feeling pressure does not mean you are failing.",

            points: [

                "Try identifying the one task that needs your attention first.",

                "Break large assignments into smaller steps.",

                "Give yourself short breaks between focused periods.",

                "Consider talking to a trusted teacher, parent, counselor, or another supportive person if the pressure becomes difficult to manage."

            ],

            action:
                "Start by choosing one small task you can complete today."
        },

        ar: {

            title:
                "الضغط الدراسي",

            intro:
                "قد تبدو الدراسة والامتحانات والمواعيد النهائية والتوقعات مرهقة أحيانًا. الشعور بالضغط لا يعني أنكِ تفشلين.",

            points: [

                "حاولي تحديد المهمة التي تحتاج إلى اهتمامكِ أولًا.",

                "قسمي المهام الكبيرة إلى خطوات أصغر.",

                "خذي فترات راحة قصيرة بين فترات التركيز.",

                "إذا أصبح الضغط صعبًا، فكري في التحدث مع معلمة أو أحد الوالدين أو مرشدة أو شخص داعم تثقين به."

            ],

            action:
                "ابدئي باختيار مهمة صغيرة واحدة يمكنكِ إنجازها اليوم."
        }
    },


    stress: {

        icon: "🌿",

        en: {

            title:
                "Stress & Overwhelm",

            intro:
                "Stress can make ordinary responsibilities feel much harder. Pausing and identifying what is contributing to the feeling can be a useful first step.",

            points: [

                "Pause and take a few slow, comfortable breaths.",

                "Write down the things currently taking up your attention.",

                "Choose one thing you can realistically deal with first.",

                "Talk to someone you trust if the feeling continues or becomes difficult to handle."

            ],

            action:
                "You don't need to solve everything at once. Start with one small step."
        },

        ar: {

            title:
                "التوتر والإرهاق",

            intro:
                "يمكن أن يجعل التوتر المسؤوليات اليومية تبدو أصعب. التوقف للحظة ومعرفة الأشياء التي تساهم في هذا الشعور قد يكون خطوة أولى مفيدة.",

            points: [

                "توقفي للحظة وخذي أنفاسًا بطيئة ومريحة.",

                "اكتبي الأشياء التي تشغل تفكيركِ حاليًا.",

                "اختاري شيئًا واحدًا يمكنكِ التعامل معه أولًا.",

                "تحدثي مع شخص تثقين به إذا استمر الشعور أو أصبح من الصعب التعامل معه."

            ],

            action:
                "لا تحتاجين إلى حل كل شيء مرة واحدة. ابدئي بخطوة صغيرة."
        }
    },


    social: {

        icon: "🤝",

        en: {

            title:
                "Social Pressure",

            intro:
                "Friends, social media, and community expectations can sometimes create pressure to behave or look a certain way.",

            points: [

                "Remember that other people's expectations do not define your worth.",

                "Think about which relationships make you feel respected and supported.",

                "It is okay to set boundaries.",

                "Talk to someone you trust when social pressure becomes difficult."

            ],

            action:
                "Ask yourself: Which expectations are actually important to me?"
        },

        ar: {

            title:
                "الضغط الاجتماعي",

            intro:
                "قد تسبب الصديقات ووسائل التواصل الاجتماعي وتوقعات المجتمع ضغطًا للتصرف أو الظهور بطريقة معينة.",

            points: [

                "تذكري أن توقعات الآخرين لا تحدد قيمتكِ.",

                "فكري في العلاقات التي تجعلكِ تشعرين بالاحترام والدعم.",

                "من حقكِ وضع حدود.",

                "تحدثي مع شخص تثقين به عندما يصبح الضغط الاجتماعي صعبًا."

            ],

            action:
                "اسألي نفسكِ: أي من هذه التوقعات مهم بالنسبة لي فعلًا؟"
        }
    },


    bullying: {

        icon: "💬",

        en: {

            title:
                "Bullying",

            intro:
                "Bullying can affect how someone feels about school, friendships, and themselves. You do not have to handle it alone.",

            points: [

                "Consider telling a trusted adult about what is happening.",

                "Keep records of repeated online harassment when it is safe to do so.",

                "Avoid responding in ways that could escalate the situation.",

                "Seek support from your school or another trusted organization."

            ],

            action:
                "Think about one safe person you could talk to about what is happening."
        },

        ar: {

            title:
                "التنمر",

            intro:
                "يمكن أن يؤثر التنمر على الشعور تجاه المدرسة والصداقات والنفس. لا يجب أن تتعاملي معه بمفردكِ.",

            points: [

                "فكري في إخبار شخص بالغ تثقين به بما يحدث.",

                "احتفظي بسجل للمضايقات المتكررة عبر الإنترنت عندما يكون ذلك آمنًا.",

                "تجنبي الرد بطريقة قد تزيد الموقف سوءًا.",

                "اطلبي الدعم من المدرسة أو جهة موثوقة أخرى."

            ],

            action:
                "فكري في شخص آمن يمكنكِ التحدث معه عما يحدث."
        }
    },


    family: {

        icon: "🏠",

        en: {

            title:
                "Family Pressure",

            intro:
                "Family relationships can involve strong expectations and difficult conversations. Different perspectives do not automatically mean that your feelings are invalid.",

            points: [

                "Choose a calm time for important conversations.",

                "Explain how a situation affects you rather than only blaming someone.",

                "Consider involving a trusted adult when a conversation feels difficult.",

                "Give yourself time before responding to a stressful situation."

            ],

            action:
                "Think about what you would like the other person to understand."
        },

        ar: {

            title:
                "الضغط العائلي",

            intro:
                "قد تتضمن العلاقات العائلية توقعات قوية ومحادثات صعبة. اختلاف وجهات النظر لا يعني أن مشاعركِ غير مهمة.",

            points: [

                "اختاري وقتًا هادئًا للمحادثات المهمة.",

                "اشرحي كيف يؤثر الموقف عليكِ بدلًا من إلقاء اللوم فقط.",

                "فكري في إشراك شخص بالغ تثقين به عندما تكون المحادثة صعبة.",

                "امنحي نفسكِ وقتًا قبل الرد على موقف يسبب لكِ الضغط."

            ],

            action:
                "فكري فيما تريدين أن يفهمه الشخص الآخر."
        }
    },


    confidence: {

        icon: "✨",

        en: {

            title:
                "Confidence",

            intro:
                "Confidence can change over time. Building it can involve recognizing your abilities, values, and progress rather than comparing yourself with others.",

            points: [

                "Notice something you handled well recently.",

                "Set small goals that you can realistically work toward.",

                "Spend time with people who treat you with respect.",

                "Try to focus on progress rather than perfection."

            ],

            action:
                "Write down one thing you are proud of learning or improving."
        },

        ar: {

            title:
                "الثقة بالنفس",

            intro:
                "يمكن أن تتغير الثقة بالنفس مع الوقت. يمكن بناؤها من خلال معرفة قدراتكِ وقيمكِ وتقدمكِ بدلًا من مقارنة نفسكِ بالآخرين.",

            points: [

                "لاحظي شيئًا تعاملتِ معه بشكل جيد مؤخرًا.",

                "ضعي أهدافًا صغيرة يمكنكِ العمل عليها بشكل واقعي.",

                "اقضي وقتًا مع أشخاص يعاملونكِ باحترام.",

                "حاولي التركيز على التقدم بدلًا من الكمال."

            ],

            action:
                "اكتبي شيئًا واحدًا تفخرين بتعلمه أو تحسينه."
        }
    },


    relationships: {

        icon: "💛",

        en: {

            title:
                "Relationships",

            intro:
                "Healthy relationships involve respect, communication, trust, and boundaries.",

            points: [

                "Your boundaries deserve to be respected.",

                "Healthy communication allows people to express concerns without intimidation.",

                "Notice whether a relationship consistently makes you feel respected and safe.",

                "Talk to someone you trust when you are unsure about a relationship."

            ],

            action:
                "Think about what respect and healthy communication look like to you."
        },

        ar: {

            title:
                "العلاقات",

            intro:
                "العلاقات الصحية تتضمن الاحترام والتواصل والثقة والحدود.",

            points: [

                "حدودكِ تستحق الاحترام.",

                "يسمح التواصل الصحي للأشخاص بالتعبير عن مخاوفهم دون تخويف.",

                "لاحظي ما إذا كانت العلاقة تجعلكِ تشعرين بالاحترام والأمان بشكل مستمر.",

                "تحدثي مع شخص تثقين به إذا كنتِ غير متأكدة من علاقة معينة."

            ],

            action:
                "فكري في معنى الاحترام والتواصل الصحي بالنسبة لكِ."
        }
    },


    isolation: {

        icon: "🌎",

        en: {

            title:
                "Feeling Isolated",

            intro:
                "Feeling disconnected from other people can be difficult. Small steps toward connection can sometimes make a difference.",

            points: [

                "Send a simple message to someone you trust.",

                "Spend time in a shared activity or community space.",

                "Consider talking to someone about how isolated you have been feeling.",

                "Remember that asking for connection is not a weakness."

            ],

            action:
                "Think of one person you would feel comfortable reaching out to."
        },

        ar: {

            title:
                "الشعور بالعزلة",

            intro:
                "قد يكون الشعور بالانفصال عن الآخرين صعبًا. يمكن أن تحدث خطوات صغيرة نحو التواصل فرقًا.",

            points: [

                "أرسلي رسالة بسيطة إلى شخص تثقين به.",

                "اقضي وقتًا في نشاط مشترك أو مكان اجتماعي مناسب.",

                "فكري في التحدث مع شخص عن شعوركِ بالعزلة.",

                "تذكري أن طلب التواصل ليس ضعفًا."

            ],

            action:
                "فكري في شخص واحد تشعرين بالراحة عند التواصل معه."
        }
    }

};


/* =========================================
   OPEN TOPIC
========================================= */

document.querySelectorAll(
    ".topic-card"
).forEach(card => {

    card.addEventListener(
        "click",
        () => {

            const topic =
                topicData[card.dataset.topic];

            const content =
                topic[currentLanguage];

            const pointsHTML =
                content.points
                    .map(point =>
                        `<li>${point}</li>`
                    )
                    .join("");


            topicModalContent.innerHTML = `

                <div class="topic-icon">
                    ${topic.icon}
                </div>

                <h2>${content.title}</h2>

                <p>${content.intro}</p>

                <h3>
                    ${
                        currentLanguage === "en"
                            ? "Things you can try"
                            : "أشياء يمكنكِ تجربتها"
                    }
                </h3>

                <ul>
                    ${pointsHTML}
                </ul>

                <div class="modal-action">
                    <strong>
                        ${
                            currentLanguage === "en"
                                ? "A small next step"
                                : "خطوة صغيرة تالية"
                        }
                    </strong>

                    <p>
                        ${content.action}
                    </p>
                </div>

            `;

            openModal(topicModal);

        }
    );

});


/* =========================================
   TOOL DATA
========================================= */

const toolData = {

    reset: {

        en: {

            title:
                "60-Second Reset",

            content: `
                <p>Take a short pause and focus on the present moment.</p>

                <ol>
                    <li>Pause what you're doing for a moment.</li>
                    <li>Take a slow comfortable breath.</li>
                    <li>Notice a few things around you.</li>
                    <li>Relax your shoulders if they feel tense.</li>
                    <li>Choose one small next step.</li>
                </ol>

                <div class="modal-action">
                    You don't need to solve everything right now.
                </div>
            `
        },

        ar: {

            title:
                "استراحة 60 ثانية",

            content: `
                <p>خذي لحظة قصيرة وركزي على اللحظة الحالية.</p>

                <ol>
                    <li>توقفي للحظة عما تفعلينه.</li>
                    <li>خذي نفسًا بطيئًا ومريحًا.</li>
                    <li>لاحظي بعض الأشياء من حولكِ.</li>
                    <li>أرخي كتفيكِ إذا كانا متوترين.</li>
                    <li>اختاري خطوة صغيرة تالية.</li>
                </ol>

                <div class="modal-action">
                    لا تحتاجين إلى حل كل شيء الآن.
                </div>
            `
        }
    },


    reflection: {

        en: {

            title:
                "Reflection",

            content: `
                <p>Take a moment to put your thoughts into words.</p>

                <label>What is taking up most of your attention right now?</label>

                <textarea
                    class="reflection-box"
                    placeholder="Write whatever comes to mind..."
                    style="
                        width:100%;
                        min-height:140px;
                        margin-top:12px;
                        padding:12px;
                        border:1px solid #ddd6ee;
                        border-radius:12px;
                        resize:vertical;
                    "
                ></textarea>
            `
        },

        ar: {

            title:
                "التفكير",

            content: `
                <p>خذي لحظة لوضع أفكاركِ في كلمات.</p>

                <label>ما أكثر شيء يشغل تفكيركِ الآن؟</label>

                <textarea
                    class="reflection-box"
                    placeholder="اكتبي ما يخطر في بالكِ..."
                    style="
                        width:100%;
                        min-height:140px;
                        margin-top:12px;
                        padding:12px;
                        border:1px solid #ddd6ee;
                        border-radius:12px;
                        resize:vertical;
                    "
                ></textarea>
            `
        }
    },


    study: {

        en: {

            title:
                "Study Reset",

            content: `
                <p>Instead of thinking about everything you need to do, choose one small task.</p>

                <ol>
                    <li>Write down your main study task.</li>
                    <li>Break it into the smallest possible step.</li>
                    <li>Work on that step for a short focused period.</li>
                    <li>Take a short break.</li>
                    <li>Decide whether to continue or pause.</li>
                </ol>
            `
        },

        ar: {

            title:
                "إعادة تنظيم الدراسة",

            content: `
                <p>بدلًا من التفكير في كل ما يجب عليكِ فعله، اختاري مهمة صغيرة واحدة.</p>

                <ol>
                    <li>اكتبي مهمة الدراسة الأساسية.</li>
                    <li>قسميها إلى أصغر خطوة ممكنة.</li>
                    <li>اعملي على هذه الخطوة لفترة قصيرة من التركيز.</li>
                    <li>خذي استراحة قصيرة.</li>
                    <li>قرري ما إذا كنتِ ستواصلين أو تتوقفين قليلًا.</li>
                </ol>
            `
        }
    },


    conversation: {

        en: {

            title:
                "Conversation Planner",

            content: `
                <p>Preparing your thoughts can make difficult conversations feel more manageable.</p>

                <ol>
                    <li>What do I want the other person to understand?</li>
                    <li>How do I feel about the situation?</li>
                    <li>What would I like to happen next?</li>
                    <li>Who could support me before or after the conversation?</li>
                </ol>
            `
        },

        ar: {

            title:
                "مخطط المحادثة",

            content: `
                <p>قد يساعد ترتيب أفكاركِ على جعل المحادثات الصعبة أسهل.</p>

                <ol>
                    <li>ما الذي أريد أن يفهمه الشخص الآخر؟</li>
                    <li>كيف أشعر تجاه الموقف؟</li>
                    <li>ماذا أتمنى أن يحدث بعد ذلك؟</li>
                    <li>من يمكنه دعمي قبل المحادثة أو بعدها؟</li>
                </ol>
            `
        }
    }

};


/* =========================================
   OPEN TOOL
========================================= */

document.querySelectorAll(
    ".tool-card"
).forEach(card => {

    card.addEventListener(
        "click",
        () => {

            const tool =
                toolData[card.dataset.tool];

            const content =
                tool[currentLanguage];

            toolModalContent.innerHTML = `

                <h2>${content.title}</h2>

                ${content.content}

            `;

            openModal(toolModal);

        }
    );

});


/* =========================================
   MODAL FUNCTIONS
========================================= */

function openModal(modal) {

    modal.classList.add("active");

    document.body.classList.add("modal-open");

}


function closeModal(modal) {

    modal.classList.remove("active");

    document.body.classList.remove("modal-open");

}


document.getElementById(
    "closeTopicModal"
).addEventListener(
    "click",
    () => closeModal(topicModal)
);


document.getElementById(
    "closeToolModal"
).addEventListener(
    "click",
    () => closeModal(toolModal)
);


document.getElementById(
    "closeChatModal"
).addEventListener(
    "click",
    () => closeModal(chatModal)
);


/* Close when clicking background */

[
    topicModal,
    toolModal,
    chatModal
].forEach(modal => {

    modal.addEventListener(
        "click",
        event => {

            if (
                event.target === modal
            ) {

                closeModal(modal);

            }

        }
    );

});


/* ESC closes modal */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            [
                topicModal,
                toolModal,
                chatModal
            ].forEach(closeModal);

        }

    }
);


/* =========================================
   LAMAR CHAT
========================================= */

function openChat() {

    openModal(chatModal);

    setTimeout(
        () => chatInput.focus(),
        100
    );

}


/*
    TEMPORARY LOCAL RESPONSE SYSTEM

    This is NOT the real AI yet.

    It lets us test the interface before
    connecting a secure AI backend.
*/

function getLamarResponse(message) {

    const text =
        message.toLowerCase();


    if (
        text.includes("school") ||
        text.includes("study") ||
        text.includes("exam") ||
        text.includes("دراسة") ||
        text.includes("مدرسة")
    ) {

        return currentLanguage === "en"

            ? "School pressure can feel like a lot. Try choosing one small task instead of thinking about everything at once. If the pressure keeps feeling difficult, consider talking to someone you trust."

            : "قد يكون ضغط الدراسة مرهقًا. حاولي اختيار مهمة صغيرة واحدة بدلًا من التفكير في كل شيء مرة واحدة. وإذا استمر الضغط وأصبح صعبًا، فكري في التحدث مع شخص تثقين به.";

    }


    if (
        text.includes("stress") ||
        text.includes("stressed") ||
        text.includes("overwhelmed") ||
        text.includes("توتر") ||
        text.includes("مرهق")
    ) {

        return currentLanguage === "en"

            ? "It sounds like things may feel overwhelming right now. You don't have to solve everything at once. What feels like the biggest source of pressure at the moment?"

            : "يبدو أن الأمور قد تكون مرهقة الآن. لا تحتاجين إلى حل كل شيء مرة واحدة. ما الشيء الذي تشعرين أنه يسبب لكِ أكبر قدر من الضغط في الوقت الحالي؟";

    }


    if (
        text.includes("alone") ||
        text.includes("lonely") ||
        text.includes("وحدة") ||
        text.includes("وحيدة")
    ) {

        return currentLanguage === "en"

            ? "Feeling disconnected can be difficult. Is there someone you trust who you might feel comfortable talking to or spending some time with?"

            : "قد يكون الشعور بالانفصال عن الآخرين صعبًا. هل يوجد شخص تثقين به وتشعرين بالراحة عند التحدث معه أو قضاء بعض الوقت معه؟";

    }


    if (
        text.includes("help") ||
        text.includes("مساعدة")
    ) {

        return currentLanguage === "en"

            ? "I'm here to help you explore the situation. If what you're experiencing is seriously affecting your wellbeing or safety, reaching out to a trusted adult or qualified professional can be an important next step."

            : "أنا هنا لمساعدتكِ على استكشاف الموقف. إذا كان ما تمرين به يؤثر بشكل كبير على سلامتكِ أو رفاهكِ، فقد يكون التواصل مع شخص بالغ موثوق أو متخصص مؤهل خطوة مهمة.";

    }


    return currentLanguage === "en"

        ? "Thank you for sharing that. We can take it one step at a time. Can you tell me a little more about what has been difficult recently?"

        : "شكرًا لمشاركة ذلك. يمكننا التعامل معه خطوة بخطوة. هل يمكنكِ أن تخبريني بالمزيد عما كان صعبًا عليكِ مؤخرًا؟";
}


/* =========================================
   ADD CHAT MESSAGE
========================================= */

function addChatMessage(
    text,
    sender
) {

    const message =
        document.createElement("div");

    message.className =
        `message ${sender}-message`;

    message.textContent =
        text;

    chatMessages.appendChild(
        message
    );

    chatMessages.scrollTop =
        chatMessages.scrollHeight;
}


/* =========================================
   CHAT FORM
========================================= */

chatForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const message =
            chatInput.value.trim();

        if (!message) return;


        addChatMessage(
            message,
            "user"
        );


        chatInput.value = "";


        setTimeout(
            () => {

                const response =
                    getLamarResponse(message);

                addChatMessage(
                    response,
                    "assistant"
                );

            },
            500
        );

    }
);


/* =========================================
   SUGGESTION BUTTONS
========================================= */

document.querySelectorAll(
    ".suggestion-button"
).forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const message =
                button.dataset.message;

            addChatMessage(
                message,
                "user"
            );


            setTimeout(
                () => {

                    const response =
                        getLamarResponse(
                            message
                        );

                    addChatMessage(
                        response,
                        "assistant"
                    );

                },
                500
            );

        }
    );

});


/* =========================================
   INITIALIZE
========================================= */

updateLanguage();