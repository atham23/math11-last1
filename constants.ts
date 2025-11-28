import { Topic, Quiz } from './types';

// Simple translation dictionary
export const DICTIONARY = {
  en: {
    dashboard: "Dashboard",
    syllabus: "Syllabus",
    aiTutor: "AI Tutor",
    exams: "Exam Prep",
    settings: "Settings",
    login: "Login",
    register: "Create Account",
    welcome: "Welcome back,",
    dailyLimit: "Daily Limit",
    timeLeft: "Time Left",
    askDoubt: "Ask a Doubt",
    askPlaceholder: "Type your math question or upload an image...",
    send: "Send",
    uploadImage: "Upload Image",
    topic: "Topic",
    startLesson: "Start Lesson",
    locked: "Time Limit Reached",
    lockedMsg: "You have used the app for 2 hours today. Come back tomorrow!",
    weakAreas: "Weak Areas",
    progress: "Progress",
    logout: "Logout",
    stats: "Statistics",
    completed: "Lessons Completed",
    doubts: "Doubts Solved",
    language: "Language",
    todayUsage: "Today's Usage",
    forgotPassword: "Forgot Password?",
    resetTitle: "Reset Password",
    sendOtp: "Send OTP",
    verifyOtp: "Verify OTP",
    resetBtn: "Reset Password",
    emailPlaceholder: "Enter your email",
    otpPlaceholder: "Enter 4-digit OTP",
    newPassPlaceholder: "Enter new password",
    backToLogin: "Back to Login",
    otpSent: "OTP sent successfully!",
    resetSuccess: "Password reset successfully. Please login.",
    // New Auth Strings
    verifyEmailTitle: "Verify Your Email",
    verifyEmailMsg: "We sent a verification code to your email. (Use 1234)",
    confirmBtn: "Confirm & Create Account",
    invalidCredentials: "Invalid email or password.",
    userExists: "User with this email already exists.",
    userNotFound: "No account found with this email.",
    accountCreated: "Account verified! Please login.",
    invalidOtp: "Invalid OTP. Please try again.",
    // Teacher Feature
    teacherCorner: "Teacher's Explanation",
    startClass: "Ask Teacher to Explain",
    teacherThinking: "Teacher is preparing the lesson...",
    teacherIntro: "Hello class! Today we are going to learn about"
  },
  ta: {
    dashboard: "முகப்பு",
    syllabus: "பாடத்திட்டம்",
    aiTutor: "AI ஆசிரியர்",
    exams: "தேர்வுப் பயிற்சி",
    settings: "அமைப்புகள்",
    login: "உள்நுழைய",
    register: "கணக்கை உருவாக்கு",
    welcome: "நல்வரவு,",
    dailyLimit: "தினசரி வரம்பு",
    timeLeft: "மீதமுள்ள நேரம்",
    askDoubt: "சந்தேகம் கேள்",
    askPlaceholder: "கணித கேள்வியை தட்டச்சு செய்யவும்...",
    send: "அனுப்பு",
    uploadImage: "படம் பதிவேற்று",
    topic: "தலைப்பு",
    startLesson: "பாடத்தைத் தொடங்கு",
    locked: "நேரம் முடிந்தது",
    lockedMsg: "இன்று 2 மணிநேர வரம்பை அடைந்துவிட்டீர்கள். நாளை மீண்டும் வரவும்!",
    weakAreas: "பலவீனமான பகுதிகள்",
    progress: "முன்னேற்றம்",
    logout: "வெளியேறு",
    stats: "புள்ளிவிவரங்கள்",
    completed: "முடித்த பாடங்கள்",
    doubts: "தீர்க்கப்பட்ட சந்தேகங்கள்",
    language: "மொழி",
    todayUsage: "இன்றைய பயன்பாடு",
    forgotPassword: "கடவுச்சொல்லை மறந்துவிட்டீர்களா?",
    resetTitle: "கடவுச்சொல்லை மீட்டமைக்கவும்",
    sendOtp: "OTP அனுப்பு",
    verifyOtp: "OTP சரிபார்",
    resetBtn: "மீட்டமை",
    emailPlaceholder: "மின்னஞ்சலை உள்ளிடவும்",
    otpPlaceholder: "4-இலக்க OTP ஐ உள்ளிடவும்",
    newPassPlaceholder: "புதிய கடவுச்சொல்லை உள்ளிடவும்",
    backToLogin: "உள்நுழைவுக்குத் திரும்பு",
    otpSent: "OTP வெற்றிகரமாக அனுப்பப்பட்டது!",
    resetSuccess: "கடவுச்சொல் வெற்றிகரமாக மீட்டமைக்கப்பட்டது. தயவுசெய்து உள்நுழையவும்.",
    // New Auth Strings
    verifyEmailTitle: "மின்னஞ்சலை உறுதிப்படுத்தவும்",
    verifyEmailMsg: "உங்கள் மின்னஞ்சலுக்கு குறியீட்டை அனுப்பினோம். (1234 ஐப் பயன்படுத்தவும்)",
    confirmBtn: "உறுதிப்படுத்தி கணக்கை உருவாக்கு",
    invalidCredentials: "தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்.",
    userExists: "இந்த மின்னஞ்சலில் ஏற்கனவே பயனர் உள்ளார்.",
    userNotFound: "இந்த மின்னஞ்சலில் கணக்கு எதுவும் இல்லை.",
    accountCreated: "கணக்கு சரிபார்க்கப்பட்டது! உள்நுழையவும்.",
    invalidOtp: "தவறான OTP. மீண்டும் முயற்சிக்கவும்.",
    // Teacher Feature
    teacherCorner: "ஆசிரியரின் விளக்கம்",
    startClass: "ஆசிரியரிடம் விளக்கம் கேட்கவும்",
    teacherThinking: "ஆசிரியர் பாடத்தை தயார் செய்கிறார்...",
    teacherIntro: "வணக்கம் மாணவர்களே! இன்று நாம் கற்கப்போகும் பாடம்"
  }
};

// Full Sri Lanka Year 11 Syllabus (Textbook Structure)
export const SYLLABUS: Topic[] = [
  {
    id: 'real-numbers',
    nameEn: 'Real Numbers & Indices',
    nameTa: 'மெய் எண்களும் சுட்டிகளும்',
    icon: 'Hash',
    lessons: [
      {
        id: 'real-1',
        titleEn: 'Real Numbers',
        titleTa: 'மெய் எண்கள்',
        descriptionEn: 'Irrational numbers and Surds.',
        descriptionTa: 'விகிதமுறா எண்களும் சேடுகளும்.',
        content: '# Real Numbers\n\nIdentifying rational and irrational numbers. Simplifying surds.'
      },
      {
        id: 'real-2',
        titleEn: 'Indices and Logarithms',
        titleTa: 'சுட்டிகளும் மடக்கைகளும்',
        descriptionEn: 'Scientific notation, Laws of indices, and Logarithms.',
        descriptionTa: 'விஞ்ஞான முறைக்குறிப்பு, சுட்டி விதிகள் மற்றும் மடக்கைகள்.',
        content: '# Indices\n\n$a^m \\times a^n = a^{m+n}$\n$a^m \\div a^n = a^{m-n}$'
      }
    ]
  },
  {
    id: 'mensuration',
    nameEn: 'Surface Area and Volume',
    nameTa: 'மேற்பரப்பளவும் கனவளவும்',
    icon: 'Box',
    lessons: [
      {
        id: 'mens-1',
        titleEn: 'Surface Area of Solids',
        titleTa: 'திண்மங்களின் மேற்பரப்பளவு',
        descriptionEn: 'Right circular cylinder, prism, pyramid, cone, and sphere.',
        descriptionTa: 'செவ்வட்ட உருளை, அரியம், கூம்பகம், செவ்வட்டக் கூம்பு மற்றும் கோளம்.',
        content: '# Surface Area\n\n- Cylinder: $2\\pi r(r+h)$\n- Cone: $\\pi r(r+l)$\n- Sphere: $4\\pi r^2$'
      },
      {
        id: 'mens-2',
        titleEn: 'Volume of Solids',
        titleTa: 'திண்மங்களின் கனவளவு',
        descriptionEn: 'Volume of cylinder, prism, cone, and sphere.',
        descriptionTa: 'உருளை, அரியம், கூம்பு மற்றும் கோளத்தின் கனவளவு.',
        content: '# Volume\n\n- Cylinder: $\\pi r^2 h$\n- Cone: $\\frac{1}{3}\\pi r^2 h$\n- Sphere: $\\frac{4}{3}\\pi r^3$'
      }
    ]
  },
  {
    id: 'financial',
    nameEn: 'Commercial Arithmetic',
    nameTa: 'நிதிக் கணிதம்',
    icon: 'Percent',
    lessons: [
      {
        id: 'fin-1',
        titleEn: 'Percentages',
        titleTa: 'சதவீதம்',
        descriptionEn: 'Taxes (Income tax, VAT, Rates) and Interest (Simple/Compound).',
        descriptionTa: 'வரிகள் (வருமான வரி, VAT, இறைவரி) மற்றும் வட்டி (எளிய/கூட்டு).',
        content: '# Percentages\n\nCalculating tax amounts and interest rates.'
      },
      {
        id: 'fin-2',
        titleEn: 'Share Market',
        titleTa: 'பங்குச் சந்தை',
        descriptionEn: 'Investing in shares, dividends, and capital gains.',
        descriptionTa: 'பங்குகளில் முதலீடு செய்தல், பங்குலாபம் மற்றும் மூலதன இலாபம்.',
        content: '# Share Market\n\n- Investment = Market Price × Number of Shares\n- Dividend Income = Dividend per Share × Number of Shares'
      }
    ]
  },
  {
    id: 'algebra',
    nameEn: 'Algebraic Expressions',
    nameTa: 'அட்சரகணித கோவைகள்',
    icon: 'FunctionSquare',
    lessons: [
      {
        id: 'alg-1',
        titleEn: 'Binomial Expressions',
        titleTa: 'ஈருறுப்புக் கோவைகள்',
        descriptionEn: 'Expansion of binomial expressions.',
        descriptionTa: 'ஈருறுப்புக் கோவைகளை விரிவுபடுத்தல்.',
        content: '# Binomial Expansion\n\n$(a+b)^2 = a^2 + 2ab + b^2$\n$(a+b)(c+d) = ac + ad + bc + bd$'
      },
      {
        id: 'alg-2',
        titleEn: 'Algebraic Fractions',
        titleTa: 'அட்சரகணிதப் பின்னங்கள்',
        descriptionEn: 'Simplification, multiplication, and division.',
        descriptionTa: 'சுருக்கல், பெருக்கல் மற்றும் வகுத்தல்.',
        content: '# Algebraic Fractions\n\nFind Common Denominator to add/subtract.'
      }
    ]
  },
  {
    id: 'graphs',
    nameEn: 'Graphs',
    nameTa: 'வரைபுகள்',
    icon: 'TrendingUp',
    lessons: [
      {
        id: 'graph-1',
        titleEn: 'Quadratic Graphs',
        titleTa: 'இருபடி வரைபுகள்',
        descriptionEn: 'Graphs of function $y = ax^2 + bx + c$.',
        descriptionTa: '$y = ax^2 + bx + c$ எனும் சார்பின் வரைபுகள்.',
        content: '# Quadratic Graphs\n\n- Finding the turning point.\n- Axis of symmetry.\n- Maximum/Minimum value.'
      }
    ]
  },
  {
    id: 'equations',
    nameEn: 'Equations and Formulae',
    nameTa: 'சமன்பாடுகளும் சூத்திரங்களும்',
    icon: 'Minimize2',
    lessons: [
      {
        id: 'eq-1',
        titleEn: 'Quadratic Equations',
        titleTa: 'இருபடிச் சமன்பாடுகள்',
        descriptionEn: 'Solving by factorization and formula.',
        descriptionTa: 'காரணிப்படுத்தல் மற்றும் சூத்திரம் மூலம் தீர்த்தல்.',
        content: '# Quadratic Formula\n\n$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$'
      },
      {
        id: 'eq-2',
        titleEn: 'Formulae',
        titleTa: 'சூத்திரங்கள்',
        descriptionEn: 'Changing the subject of a formula.',
        descriptionTa: 'எழுவாயை மாற்றம் செய்தல்.',
        content: '# Formulae\n\nRearranging equations to isolate a specific variable.'
      }
    ]
  },
  {
    id: 'progressions',
    nameEn: 'Progressions',
    nameTa: 'விருத்திகள்',
    icon: 'List',
    lessons: [
      {
        id: 'prog-1',
        titleEn: 'Arithmetic Progressions',
        titleTa: 'கூட்டுத் தொடர்',
        descriptionEn: 'nth term and sum of A.P.',
        descriptionTa: 'கூட்டுத் தொடரின் n-ஆம் உறுப்பு மற்றும் கூட்டுத்தொகை.',
        content: '# A.P.\n\n$T_n = a + (n-1)d$'
      },
      {
        id: 'prog-2',
        titleEn: 'Geometric Progressions',
        titleTa: 'பெருக்கல் தொடர்',
        descriptionEn: 'nth term of G.P.',
        descriptionTa: 'பெருக்கல் தொடரின் n-ஆம் உறுப்பு.',
        content: '# G.P.\n\n$T_n = ar^{n-1}$'
      }
    ]
  },
  {
    id: 'geometry',
    nameEn: 'Geometry',
    nameTa: 'கேத்திரகணிதம்',
    icon: 'Triangle',
    lessons: [
      {
        id: 'geo-1',
        titleEn: 'Angles in a Circle',
        titleTa: 'வட்டத்தில் கோணங்கள்',
        descriptionEn: 'Theorems related to angles subtended by arcs.',
        descriptionTa: 'விற்களினால் எதிரமைக்கப்படும் கோணங்கள் தொடர்பான தேற்றங்கள்.',
        content: '# Circle Theorems\n\nAngle at center is twice the angle at circumference.'
      },
      {
        id: 'geo-2',
        titleEn: 'Cyclic Quadrilaterals',
        titleTa: 'வட்ட நாற்கரங்கள்',
        descriptionEn: 'Properties of cyclic quadrilaterals.',
        descriptionTa: 'வட்ட நாற்கரங்களின் பண்புகள்.',
        content: '# Cyclic Quadrilaterals\n\nOpposite angles add up to 180°.'
      },
      {
        id: 'geo-3',
        titleEn: 'Tangents',
        titleTa: 'தொடலிகள்',
        descriptionEn: 'Tangents and chords properties.',
        descriptionTa: 'தொடலிகள் மற்றும் நாண்கள் தொடர்பான பண்புகள்.',
        content: '# Tangents\n\nAngle between tangent and chord is equal to angle in the alternate segment.'
      }
    ]
  },
  {
    id: 'constructions',
    nameEn: 'Constructions',
    nameTa: 'அமைப்புக்கள்',
    icon: 'Compass',
    lessons: [
      {
        id: 'const-1',
        titleEn: 'Incircle and Circumcircle',
        titleTa: 'உள்வட்டம் மற்றும் சுற்றுவட்டம்',
        descriptionEn: 'Constructing incircle and circumcircle of a triangle.',
        descriptionTa: 'முக்கோணியின் உள்வட்டம் மற்றும் சுற்றுவட்டம் அமைத்தல்.',
        content: '# Constructions\n\n- Incenter: Intersection of angle bisectors.\n- Circumcenter: Intersection of perpendicular bisectors.'
      }
    ]
  },
  {
    id: 'coord',
    nameEn: 'Coordinate Geometry',
    nameTa: 'ஆள்கூற்று வடிவவியல்',
    icon: 'Move',
    lessons: [
      {
        id: 'coord-1',
        titleEn: 'Straight Lines',
        titleTa: 'நேர்கோடுகள்',
        descriptionEn: 'Distance, Midpoint, Gradient, and Equation of a line.',
        descriptionTa: 'தூரம், நடுப்புள்ளி, படித்திறன் மற்றும் நேர்கோட்டின் சமன்பாடு.',
        content: '# Coordinate Geometry\n\n$y = mx + c$'
      }
    ]
  },
  {
    id: 'matrices',
    nameEn: 'Matrices',
    nameTa: 'தாயங்கள்',
    icon: 'Grid',
    lessons: [
      {
        id: 'mat-1',
        titleEn: 'Introduction to Matrices',
        titleTa: 'தாயங்கள் அறிமுகம்',
        descriptionEn: 'Addition, Subtraction and Multiplication of matrices.',
        descriptionTa: 'தாயங்களின் கூட்டல், கழித்தல் மற்றும் பெருக்கல்.',
        content: '# Matrices\n\nMatrix multiplication involves rows multiplied by columns.'
      }
    ]
  },
  {
    id: 'sets',
    nameEn: 'Sets & Probability',
    nameTa: 'தொடைகள் மற்றும் நிகழ்தகவு',
    icon: 'Layers',
    lessons: [
      {
        id: 'sets-1',
        titleEn: 'Sets',
        titleTa: 'தொடைகள்',
        descriptionEn: 'Problems involving 3 sets.',
        descriptionTa: 'மூன்று தொடைகள் தொடர்பான பிரச்சினைகள்.',
        content: '# Sets\n\nUsing Venn diagrams to solve logic problems.'
      },
      {
        id: 'prob-1',
        titleEn: 'Probability',
        titleTa: 'நிகழ்தகவு',
        descriptionEn: 'Dependent events and Tree diagrams.',
        descriptionTa: 'சார் நிகழ்ச்சிகள் மற்றும் மர வரைபடங்கள்.',
        content: '# Tree Diagrams\n\nVisualizing probability of combined events.'
      }
    ]
  },
  {
    id: 'trig',
    nameEn: 'Trigonometry',
    nameTa: 'திரிகோணமிதி',
    icon: 'Activity',
    lessons: [
      {
        id: 'trig-1',
        titleEn: 'Sine and Cosine Rules',
        titleTa: 'சைன் மற்றும் கோசைன் விதிகள்',
        descriptionEn: 'Solving triangles.',
        descriptionTa: 'முக்கோணிகளைத் தீர்த்தல்.',
        content: '# Sine Rule\n\n$\\frac{a}{\\sin A} = \\frac{b}{\\sin B}$'
      }
    ]
  },
  {
    id: 'data',
    nameEn: 'Data Representation',
    nameTa: 'தரவுகளை வகைகுறித்தல்',
    icon: 'BarChart2',
    lessons: [
      {
        id: 'data-1',
        titleEn: 'Data Interpretation',
        titleTa: 'தரவுகளைப் பொருள்கோடல்',
        descriptionEn: 'Quartiles and Interquartile range.',
        descriptionTa: 'கால்மானங்கள் மற்றும் இடையிக்கால்மான வீச்சு.',
        content: '# Data\n\nCumulative frequency curves are used to find quartiles.'
      }
    ]
  }
];

export const MOCK_QUIZ: Quiz = {
  id: 'q1',
  titleEn: 'Algebra Basics',
  questions: [
    {
      id: '1',
      question: 'Solve for x: 2x + 4 = 10',
      options: ['2', '3', '4', '5'],
      correctIndex: 1
    },
    {
      id: '2',
      question: 'Expand: (x + 2)(x - 2)',
      options: ['x² + 4', 'x² - 4', 'x² + 2x - 4', 'x² - 2x + 4'],
      correctIndex: 1
    },
    {
      id: '3',
      question: 'The value of 2x² when x = 3 is:',
      options: ['12', '18', '36', '6'],
      correctIndex: 1
    }
  ]
};