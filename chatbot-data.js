const chatbotData = {
    en: [
        {
            keywords: ["hello", "hi", "hey"],
            answer: "Hello! Welcome to Mahmoud's portfolio."
        },
        {
            keywords: ["name", "who are you"],
            answer: "My name is Mahmoud Bedear. I am a freelancer and Data Science enthusiast."
        },
        {
            keywords: ["skills", "skill"],
            answer: "My interests include Python, Excel, Data Science, and Web Development."
        },
        {
            keywords: ["projects", "project", "work"],
            answer: "You can explore my projects in the Projects section of this website."
        },
        {
            keywords: ["contact", "email"],
            answer: "You can contact me through the Contact section."
        },
        {
            keywords: ["python"],
            answer: "Python is one of the programming languages I am currently learning."
        }
    ],

    ar: [
        {
            keywords: ["مرحبا", "أهلا", "اهلا", "السلام"],
            answer: "أهلاً بك في الموقع الشخصي لمحمود!"
        },
        {
            keywords: ["اسمك", "مين انت", "من أنت"],
            answer: "أنا محمود بدير، مستقل ومهتم بمجال علم البيانات."
        },
        {
            keywords: ["مهارات", "مهاراتك"],
            answer: "أهتم بالبرمجة باستخدام Python وExcel وتحليل البيانات وتطوير المواقع."
        },
        {
            keywords: ["مشاريع", "مشروع", "أعمال"],
            answer: "يمكنك استكشاف مشاريعي من قسم المشاريع في الموقع."
        },
        {
            keywords: ["تواصل", "اتصال", "ايميل", "بريد"],
            answer: "يمكنك التواصل معي من خلال قسم تواصل معي."
        },
        {
            keywords: ["بايثون", "برمجة"],
            answer: "بايثون من لغات البرمجة التي أعمل على تعلمها وتطوير مهاراتي فيها."
        }
    ],

    fallback: {
        en: "Sorry, I don't have an answer for that yet. Try asking about my skills, projects, or contact information.",
        ar: "عذراً، ليست لدي إجابة عن هذا السؤال حالياً. يمكنك السؤال عن مهاراتي أو مشاريعي أو طرق التواصل."
    }
};
