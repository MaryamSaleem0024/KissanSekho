export type Language = 'en' | 'ur';

/**
 * Single source of truth for all UI strings.
 * - `en` = English
 * - `ur` = Roman Urdu
 * Each screen also has a `narration` string used by the mic/listen button (TTS).
 */
export const strings: Record<Language, StringTree> = {
  en: {
    appName: 'Kissan Sekho',
    appTagline: 'Learn farming. Make better decisions.',
    common: {
      continue: 'Continue',
      next: 'Next',
      back: 'Back',
      skip: 'Skip',
      getStarted: 'Get Started',
      logout: 'Log out',
    },
    splash: {
      narration:
        'Welcome to Kissan Sekho. A learning app for young farmers. Tap the screen to begin.',
    },
    login: {
      title: 'Welcome',
      subtitle: 'Enter your email to sign in or create an account.',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      button: 'Continue with Email',
      errorInvalid: 'Please enter a valid email address.',
      narration:
        'This is the sign in screen. Type your email address, then press Continue with Email to log in.',
    },
    language: {
      title: 'Choose your language',
      subtitle: 'You can change this anytime using the toggle at the top.',
      english: 'English',
      urdu: 'Roman Urdu',
      narration:
        'This is the language screen. Pick the language you want the app to use. You can change it later with the toggle button.',
    },
    dashboard: {
      greeting: 'Assalam o Alaikum',
      welcomeBack: 'Welcome back',
      yourCrops: 'Your Crops',
      learn: 'Learn',
      askAI: 'Ask the AI',
      profile: 'Profile',
      narration:
        'This is your home screen. From here you can learn about crops, ask the AI a question, or open your profile. Pick an option to continue.',
    },
    cropBoarding: {
      title: 'Your experience with {crop}',
      subtitle: 'This helps us tailor lessons to your level.',
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      expert: 'Expert',
      save: 'Save & Start Learning',
      skip: 'Skip',
      narration:
        'Tell us your experience level with this crop. This helps us recommend the right lessons for you.',
    },
    cropDetails: {
      lessons: 'Lesson Playlist',
      dailyTips: 'Daily Tips & News',
      noTips: 'No tips yet. Check back soon.',
      startLesson: 'Start',
      narration:
        'This is the crop details screen. Browse the lesson playlist and check daily tips for this crop.',
    },
    chatbot: {
      title: 'Ask the AI',
      placeholder: 'Ask me farming question…',
      send: 'Send',
      sending: 'Thinking…',
      error: 'Something went wrong. Please try again.',
      retry: 'Retry',
      demoQuestion: 'My wheat crop is turning yellow, what should I do?',
      demoAnswer: 'Your wheat may have yellow rust. Apply fungicide (Tebuconazole 250 EC) at first sign. Ensure proper drainage.',
      demoWhy: 'Yellow rust can reduce yield by up to 40% if untreated. Early action saves your crop.',
      demoNext: 'Spray affected areas today. Repeat after 14 days if needed. Consult your local agriculture officer.',
      narration:
        'This is the AI chatbot. You can type or speak your farming question. The AI will give you a structured answer with what to do next.',
    },
    progress: {
      title: 'My Progress',
      narration:
        'This is your progress screen. Here you can see your learning activity and quiz scores.',
    },
    profile: {
      title: 'My Profile',
      loggedInAs: 'Logged in as',
      logout: 'Log out',
      narration:
        'This is your profile screen. You can see your account details and log out.',
    },
  },
  ur: {
    appName: 'Kissan Sekho',
    appTagline: 'Kheti seekhein. Behtar faislay lein.',
    common: {
      continue: 'Aagay barhein',
      next: 'Agla',
      back: 'Wapas',
      skip: 'Skip karein',
      getStarted: 'Shuru karein',
      logout: 'Log out',
    },
    splash: {
      narration:
        'Kissan Sekho mein khush aamdeed. Nojawano kisan ke liye learning app. Shuru karne ke liye screen par tap karein.',
    },
    login: {
      title: 'Khush aamdeed',
      subtitle: 'Sign in ya account banane ke liye apna email daalein.',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      button: 'Email se continue karein',
      errorInvalid: 'Bara e meherbani sahi email address daalein.',
      narration:
        'Yeh sign in screen hai. Apna email address type karein, phir Email se continue karein par daba kar login ho jayein.',
    },
    language: {
      title: 'Apni language chunein',
      subtitle: 'Aap isay top par toggle button se kabhi bhi badal sakte hain.',
      english: 'English',
      urdu: 'Roman Urdu',
      narration:
        'Yeh language screen hai. App ke liye language chunein. Aap ise baad mein toggle button se badal sakte hain.',
    },
    dashboard: {
      greeting: 'Assalam o Alaikum',
      welcomeBack: 'Wapas khush aamdeed',
      yourCrops: 'Aapki faslein',
      learn: 'Seekhein',
      askAI: 'AI se poochein',
      profile: 'Profile',
      narration:
        'Yeh aapki home screen hai. Yahan se aap faslein seekh sakte hain, AI se sawal pooch sakte hain, ya profile khol sakte hain. Aagay barhne ke liye koi option chunein.',
    },
    cropBoarding: {
      title: '{crop} mein aapka tajurba',
      subtitle: 'Yeh humein aapki level ke mutabiq sabak dena mein madad karega.',
      beginner: 'Shuruati',
      intermediate: 'Seekhta hua',
      expert: 'Mahir',
      save: 'Save karein aur seekhna shuru karein',
      skip: 'Skip karein',
      narration:
        'Humay batayein ke is fasl mein aapka kya tajurba hai. Yeh humein aapki level ke mutabiq sabak dena mein madad karega.',
    },
    cropDetails: {
      lessons: 'Sabak ki fehrist',
      dailyTips: 'Rozana tips aur khabrein',
      noTips: 'Filhaal koi tips nahi. Jald hi wapas aayein.',
      startLesson: 'Shuru karein',
      narration:
        'Yeh fasl ki tafseel screen hai. Sabak ki fehrist dekhein aur rozana tips check karein.',
    },
    chatbot: {
      title: 'AI se poochein',
      placeholder: 'Mujhe kheti ka sawal poochein…',
      send: 'Bhejein',
      sending: 'Soch raha hai…',
      error: 'Kuch masla ho gaya. Dobara koshish karein.',
      retry: 'Dobara karein',
      demoQuestion: 'Meri gandum ki fasl pilai ho rahi hai, kya karein?',
      demoAnswer: 'Aapki gandum mein yellow rust ho sakti hai. Tebuconazole 250 EC fungicide lagayein. Panni ki nikaasi behtar karein.',
      demoWhy: 'Yellow rust up to 40% tak paidaish kam kar sakti hai. Jaldi ilaaj aapki fasl bachata hai.',
      demoNext: 'Aaj he affected areas par spray karein. 14 din baad dubara karein agar zaroorat ho. Apne zari’e officer se raaye lein.',
      narration:
        'Yeh AI chatbot hai. Aap type ya bol kar kheti ka sawal pooch sakte hain. AI aapko jawab dega ke kya karein aur kyun karein.',
    },
    progress: {
      title: 'Meri Taraqqi',
      narration:
        'Yeh aapki progress screen hai. Yahan aap apni seekhne ki sargarmi aur quiz score dekh sakte hain.',
    },
    profile: {
      title: 'Meri Profile',
      loggedInAs: 'Login shuda',
      logout: 'Log out',
      narration:
        'Yeh aapki profile screen hai. Aap apne account ki maloomat dekh sakte hain aur log out kar sakte hain.',
    },
  },
};

export type StringTree = {
  appName: string;
  appTagline: string;
  common: {
    continue: string;
    next: string;
    back: string;
    skip: string;
    getStarted: string;
    logout: string;
  };
  splash: { narration: string };
  login: {
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    button: string;
    errorInvalid: string;
    narration: string;
  };
  language: {
    title: string;
    subtitle: string;
    english: string;
    urdu: string;
    narration: string;
  };
  dashboard: {
    greeting: string;
    welcomeBack: string;
    yourCrops: string;
    learn: string;
    askAI: string;
    profile: string;
    narration: string;
  };
  cropBoarding: {
    title: string;
    subtitle: string;
    beginner: string;
    intermediate: string;
    expert: string;
    save: string;
    skip: string;
    narration: string;
  };
  cropDetails: {
    lessons: string;
    dailyTips: string;
    noTips: string;
    startLesson: string;
    narration: string;
  };
  chatbot: {
    title: string;
    placeholder: string;
    send: string;
    sending: string;
    error: string;
    retry: string;
    demoQuestion: string;
    demoAnswer: string;
    demoWhy: string;
    demoNext: string;
    narration: string;
  };
  progress: {
    title: string;
    narration: string;
  };
  profile: {
    title: string;
    loggedInAs: string;
    logout: string;
    narration: string;
  };
};
