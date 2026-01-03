import { Language } from '@/types';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    'app.name': 'Kissan-Mitra',
    'app.tagline': 'AI-Powered Farming',
    
    // Home / Role Selection
    'home.badge': 'AI-Powered Farming Decisions',
    'home.title': 'Kissan-Mitra',
    'home.subtitle': 'Empowering farmers with AI-driven crop disease detection, soil intelligence, and direct market access',
    'home.whoAreYou': 'Who are you?',
    
    // Roles
    'role.farmer': 'Farmer',
    'role.farmer.desc': 'Upload crop images, detect diseases, get treatment advice, and list your produce',
    'role.farmer.action': 'Continue as Farmer',
    'role.wholesaler': 'Mandi / Wholesaler',
    'role.wholesaler.desc': 'Browse farmer listings, check AI-verified crop health, and connect directly',
    'role.wholesaler.action': 'Continue as Wholesaler',
    
    // Features
    'feature.diseaseDetection': 'Disease Detection',
    'feature.diseaseDetection.desc': 'AI-powered crop health analysis from photos',
    'feature.soilIntelligence': 'Soil Intelligence',
    'feature.soilIntelligence.desc': 'Coming soon: Smart crop recommendations',
    'feature.marketAccess': 'Market Access',
    'feature.marketAccess.desc': 'Direct connection to buyers',
    
    // Dashboard
    'dashboard.welcome': 'Welcome, Farmer! 👨‍🌾',
    'dashboard.welcomeSubtitle': 'What would you like to do today?',
    'dashboard.farmOverview': '📊 Farm Overview',
    'dashboard.services': 'Farmer Services',
    'dashboard.servicesSubtitle': 'Everything you need to manage your farm efficiently',
    
    // Tabs
    'tab.home': 'Home',
    'tab.scan': 'Scan',
    'tab.meds': 'Meds',
    'tab.rentals': 'Rentals',
    'tab.schemes': 'Schemes',
    
    // Tab Info
    'tabInfo.home.title': 'Welcome, Farmer! 👨‍🌾',
    'tabInfo.home.subtitle': 'What would you like to do today?',
    'tabInfo.disease.title': 'Crop Health Scanner',
    'tabInfo.disease.subtitle': 'Upload a photo to detect diseases',
    'tabInfo.soil.title': 'Soil Analysis',
    'tabInfo.soil.subtitle': 'Analyze your soil for best crops',
    'tabInfo.market.title': 'Market Access',
    'tabInfo.market.subtitle': 'Connect with buyers and sell crops',
    'tabInfo.analytics.title': 'Farm Analytics',
    'tabInfo.analytics.subtitle': 'Insights, predictions & trends',
    'tabInfo.medicines.title': 'Medicine Store',
    'tabInfo.medicines.subtitle': 'Buy quality agri-medicines',
    'tabInfo.rentals.title': 'Equipment Rental',
    'tabInfo.rentals.subtitle': 'Rent farming equipment easily',
    'tabInfo.schemes.title': 'Government Schemes',
    'tabInfo.schemes.subtitle': 'Explore subsidies & benefits',
    'tabInfo.weather.title': 'Weather Advisory',
    'tabInfo.weather.subtitle': 'Hyperlocal weather forecasts',
    
    // Quick Stats
    'stat.cropHealth': 'Crop Health',
    'stat.good': 'Good',
    'stat.lastChecked': 'Last checked 2 days ago',
    'stat.marketTrend': 'Market Trend',
    'stat.priceIncrease': 'Wheat price increase',
    'stat.alerts': 'Alerts',
    'stat.weatherWarnings': 'Weather warnings',
    'stat.nextTask': 'Next Task',
    'stat.fertilizer': 'Fertilizer',
    'stat.dueIn': 'Due in 3 days',
    
    // Quick Actions
    'action.plantDisease': 'Plant Disease',
    'action.plantDisease.desc': 'Upload crop photos to detect diseases and get treatment recommendations.',
    'action.detectDisease': 'Detect Disease',
    'action.soilAnalysis': 'Soil Analysis',
    'action.soilAnalysis.desc': 'Analyze your soil health and get recommendations for the best crops.',
    'action.analyzeSoil': 'Analyze Soil',
    'action.equipmentRental': 'Equipment Rental',
    'action.equipmentRental.desc': 'Rent or share farming equipment with other farmers in your area.',
    'action.findEquipment': 'Find Equipment',
    'action.govSchemes': 'Government Schemes',
    'action.govSchemes.desc': 'Explore various agricultural schemes, subsidies and get assistance with applications.',
    'action.exploreSchemes': 'Explore Schemes',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.submit': 'Submit',
    'common.back': 'Back',
  },
  
  hi: {
    // Header
    'app.name': 'किसान-मित्र',
    'app.tagline': 'AI-संचालित खेती',
    
    // Home / Role Selection
    'home.badge': 'AI-संचालित खेती के निर्णय',
    'home.title': 'किसान-मित्र',
    'home.subtitle': 'AI-संचालित फसल रोग पहचान, मिट्टी की जानकारी और सीधे बाजार पहुंच के साथ किसानों को सशक्त बनाना',
    'home.whoAreYou': 'आप कौन हैं?',
    
    // Roles
    'role.farmer': 'किसान',
    'role.farmer.desc': 'फसल की तस्वीरें अपलोड करें, रोग का पता लगाएं, उपचार सलाह पाएं और अपनी उपज सूचीबद्ध करें',
    'role.farmer.action': 'किसान के रूप में जारी रखें',
    'role.wholesaler': 'मंडी / थोक व्यापारी',
    'role.wholesaler.desc': 'किसान सूची देखें, AI-सत्यापित फसल स्वास्थ्य जांचें और सीधे जुड़ें',
    'role.wholesaler.action': 'थोक व्यापारी के रूप में जारी रखें',
    
    // Features
    'feature.diseaseDetection': 'रोग पहचान',
    'feature.diseaseDetection.desc': 'तस्वीरों से AI-संचालित फसल स्वास्थ्य विश्लेषण',
    'feature.soilIntelligence': 'मिट्टी की जानकारी',
    'feature.soilIntelligence.desc': 'जल्द आ रहा है: स्मार्ट फसल सिफारिशें',
    'feature.marketAccess': 'बाजार पहुंच',
    'feature.marketAccess.desc': 'खरीदारों से सीधा संपर्क',
    
    // Dashboard
    'dashboard.welcome': 'स्वागत है, किसान! 👨‍🌾',
    'dashboard.welcomeSubtitle': 'आज आप क्या करना चाहेंगे?',
    'dashboard.farmOverview': '📊 खेत का अवलोकन',
    'dashboard.services': 'किसान सेवाएं',
    'dashboard.servicesSubtitle': 'अपने खेत को कुशलता से प्रबंधित करने के लिए सब कुछ',
    
    // Tabs
    'tab.home': 'होम',
    'tab.scan': 'स्कैन',
    'tab.meds': 'दवाई',
    'tab.rentals': 'किराया',
    'tab.schemes': 'योजनाएं',
    
    // Tab Info
    'tabInfo.home.title': 'स्वागत है, किसान! 👨‍🌾',
    'tabInfo.home.subtitle': 'आज आप क्या करना चाहेंगे?',
    'tabInfo.disease.title': 'फसल स्वास्थ्य स्कैनर',
    'tabInfo.disease.subtitle': 'रोग पता लगाने के लिए फोटो अपलोड करें',
    'tabInfo.soil.title': 'मिट्टी विश्लेषण',
    'tabInfo.soil.subtitle': 'सर्वोत्तम फसलों के लिए मिट्टी का विश्लेषण करें',
    'tabInfo.market.title': 'बाजार पहुंच',
    'tabInfo.market.subtitle': 'खरीदारों से जुड़ें और फसल बेचें',
    'tabInfo.analytics.title': 'खेत विश्लेषण',
    'tabInfo.analytics.subtitle': 'अंतर्दृष्टि, भविष्यवाणियां और रुझान',
    'tabInfo.medicines.title': 'दवाई की दुकान',
    'tabInfo.medicines.subtitle': 'गुणवत्ता कृषि दवाइयां खरीदें',
    'tabInfo.rentals.title': 'उपकरण किराया',
    'tabInfo.rentals.subtitle': 'खेती के उपकरण आसानी से किराए पर लें',
    'tabInfo.schemes.title': 'सरकारी योजनाएं',
    'tabInfo.schemes.subtitle': 'सब्सिडी और लाभ देखें',
    'tabInfo.weather.title': 'मौसम सलाह',
    'tabInfo.weather.subtitle': 'स्थानीय मौसम पूर्वानुमान',
    
    // Quick Stats
    'stat.cropHealth': 'फसल स्वास्थ्य',
    'stat.good': 'अच्छा',
    'stat.lastChecked': '2 दिन पहले जांचा गया',
    'stat.marketTrend': 'बाजार रुझान',
    'stat.priceIncrease': 'गेहूं की कीमत में वृद्धि',
    'stat.alerts': 'अलर्ट',
    'stat.weatherWarnings': 'मौसम चेतावनी',
    'stat.nextTask': 'अगला कार्य',
    'stat.fertilizer': 'खाद',
    'stat.dueIn': '3 दिन में',
    
    // Quick Actions
    'action.plantDisease': 'पौधे का रोग',
    'action.plantDisease.desc': 'रोग का पता लगाने और उपचार सिफारिशें प्राप्त करने के लिए फसल की तस्वीरें अपलोड करें।',
    'action.detectDisease': 'रोग पहचानें',
    'action.soilAnalysis': 'मिट्टी विश्लेषण',
    'action.soilAnalysis.desc': 'अपनी मिट्टी के स्वास्थ्य का विश्लेषण करें और सर्वोत्तम फसलों के लिए सिफारिशें प्राप्त करें।',
    'action.analyzeSoil': 'मिट्टी जांचें',
    'action.equipmentRental': 'उपकरण किराया',
    'action.equipmentRental.desc': 'अपने क्षेत्र के अन्य किसानों के साथ खेती के उपकरण किराए पर लें या साझा करें।',
    'action.findEquipment': 'उपकरण खोजें',
    'action.govSchemes': 'सरकारी योजनाएं',
    'action.govSchemes.desc': 'विभिन्न कृषि योजनाओं, सब्सिडी का पता लगाएं और आवेदनों में सहायता प्राप्त करें।',
    'action.exploreSchemes': 'योजनाएं देखें',
    
    // Common
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'त्रुटि',
    'common.success': 'सफल',
    'common.cancel': 'रद्द करें',
    'common.save': 'सहेजें',
    'common.submit': 'जमा करें',
    'common.back': 'वापस',
  },
  
  mr: {
    // Header
    'app.name': 'किसान-मित्र',
    'app.tagline': 'AI-संचालित शेती',
    
    // Home / Role Selection
    'home.badge': 'AI-संचालित शेती निर्णय',
    'home.title': 'किसान-मित्र',
    'home.subtitle': 'AI-संचालित पीक रोग ओळख, माती बुद्धिमत्ता आणि थेट बाजार प्रवेशासह शेतकऱ्यांना सक्षम करणे',
    'home.whoAreYou': 'तुम्ही कोण आहात?',
    
    // Roles
    'role.farmer': 'शेतकरी',
    'role.farmer.desc': 'पीक प्रतिमा अपलोड करा, रोग ओळखा, उपचार सल्ला मिळवा आणि तुमची उत्पादने सूचीबद्ध करा',
    'role.farmer.action': 'शेतकरी म्हणून सुरू ठेवा',
    'role.wholesaler': 'मंडी / घाऊक व्यापारी',
    'role.wholesaler.desc': 'शेतकरी यादी ब्राउझ करा, AI-सत्यापित पीक आरोग्य तपासा आणि थेट कनेक्ट करा',
    'role.wholesaler.action': 'घाऊक व्यापारी म्हणून सुरू ठेवा',
    
    // Features
    'feature.diseaseDetection': 'रोग ओळख',
    'feature.diseaseDetection.desc': 'फोटोंमधून AI-संचालित पीक आरोग्य विश्लेषण',
    'feature.soilIntelligence': 'माती बुद्धिमत्ता',
    'feature.soilIntelligence.desc': 'लवकरच येत आहे: स्मार्ट पीक शिफारसी',
    'feature.marketAccess': 'बाजार प्रवेश',
    'feature.marketAccess.desc': 'खरेदीदारांशी थेट संपर्क',
    
    // Dashboard
    'dashboard.welcome': 'स्वागत आहे, शेतकरी! 👨‍🌾',
    'dashboard.welcomeSubtitle': 'आज तुम्हाला काय करायचे आहे?',
    'dashboard.farmOverview': '📊 शेत आढावा',
    'dashboard.services': 'शेतकरी सेवा',
    'dashboard.servicesSubtitle': 'तुमचे शेत कार्यक्षमतेने व्यवस्थापित करण्यासाठी सर्व काही',
    
    // Tabs
    'tab.home': 'होम',
    'tab.scan': 'स्कॅन',
    'tab.meds': 'औषधे',
    'tab.rentals': 'भाडे',
    'tab.schemes': 'योजना',
    
    // Tab Info
    'tabInfo.home.title': 'स्वागत आहे, शेतकरी! 👨‍🌾',
    'tabInfo.home.subtitle': 'आज तुम्हाला काय करायचे आहे?',
    'tabInfo.disease.title': 'पीक आरोग्य स्कॅनर',
    'tabInfo.disease.subtitle': 'रोग ओळखण्यासाठी फोटो अपलोड करा',
    'tabInfo.soil.title': 'माती विश्लेषण',
    'tabInfo.soil.subtitle': 'सर्वोत्तम पिकांसाठी मातीचे विश्लेषण करा',
    'tabInfo.market.title': 'बाजार प्रवेश',
    'tabInfo.market.subtitle': 'खरेदीदारांशी कनेक्ट करा आणि पीक विक्री करा',
    'tabInfo.analytics.title': 'शेत विश्लेषण',
    'tabInfo.analytics.subtitle': 'अंतर्दृष्टी, अंदाज आणि ट्रेंड',
    'tabInfo.medicines.title': 'औषध दुकान',
    'tabInfo.medicines.subtitle': 'दर्जेदार कृषी औषधे खरेदी करा',
    'tabInfo.rentals.title': 'उपकरण भाडे',
    'tabInfo.rentals.subtitle': 'शेती उपकरणे सहज भाड्याने घ्या',
    'tabInfo.schemes.title': 'सरकारी योजना',
    'tabInfo.schemes.subtitle': 'सबसिडी आणि फायदे शोधा',
    'tabInfo.weather.title': 'हवामान सल्ला',
    'tabInfo.weather.subtitle': 'स्थानिक हवामान अंदाज',
    
    // Quick Stats
    'stat.cropHealth': 'पीक आरोग्य',
    'stat.good': 'चांगले',
    'stat.lastChecked': '२ दिवसांपूर्वी तपासले',
    'stat.marketTrend': 'बाजार ट्रेंड',
    'stat.priceIncrease': 'गव्हाच्या किमतीत वाढ',
    'stat.alerts': 'सूचना',
    'stat.weatherWarnings': 'हवामान इशारे',
    'stat.nextTask': 'पुढील कार्य',
    'stat.fertilizer': 'खत',
    'stat.dueIn': '३ दिवसांत',
    
    // Quick Actions
    'action.plantDisease': 'पीक रोग',
    'action.plantDisease.desc': 'रोग ओळखण्यासाठी आणि उपचार शिफारसी मिळवण्यासाठी पीक फोटो अपलोड करा.',
    'action.detectDisease': 'रोग ओळखा',
    'action.soilAnalysis': 'माती विश्लेषण',
    'action.soilAnalysis.desc': 'तुमच्या मातीच्या आरोग्याचे विश्लेषण करा आणि सर्वोत्तम पिकांसाठी शिफारसी मिळवा.',
    'action.analyzeSoil': 'माती तपासा',
    'action.equipmentRental': 'उपकरण भाडे',
    'action.equipmentRental.desc': 'तुमच्या भागातील इतर शेतकऱ्यांसोबत शेती उपकरणे भाड्याने घ्या किंवा शेअर करा.',
    'action.findEquipment': 'उपकरणे शोधा',
    'action.govSchemes': 'सरकारी योजना',
    'action.govSchemes.desc': 'विविध कृषी योजना, सबसिडी शोधा आणि अर्जांमध्ये मदत मिळवा.',
    'action.exploreSchemes': 'योजना पहा',
    
    // Common
    'common.loading': 'लोड होत आहे...',
    'common.error': 'त्रुटी',
    'common.success': 'यशस्वी',
    'common.cancel': 'रद्द करा',
    'common.save': 'जतन करा',
    'common.submit': 'सबमिट करा',
    'common.back': 'मागे',
  },
  
  pa: {
    // Header
    'app.name': 'ਕਿਸਾਨ-ਮਿੱਤਰ',
    'app.tagline': 'AI-ਸੰਚਾਲਿਤ ਖੇਤੀ',
    
    // Home / Role Selection
    'home.badge': 'AI-ਸੰਚਾਲਿਤ ਖੇਤੀ ਫੈਸਲੇ',
    'home.title': 'ਕਿਸਾਨ-ਮਿੱਤਰ',
    'home.subtitle': 'AI-ਸੰਚਾਲਿਤ ਫਸਲ ਰੋਗ ਪਛਾਣ, ਮਿੱਟੀ ਦੀ ਜਾਣਕਾਰੀ ਅਤੇ ਸਿੱਧੀ ਮੰਡੀ ਪਹੁੰਚ ਨਾਲ ਕਿਸਾਨਾਂ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਉਣਾ',
    'home.whoAreYou': 'ਤੁਸੀਂ ਕੌਣ ਹੋ?',
    
    // Roles
    'role.farmer': 'ਕਿਸਾਨ',
    'role.farmer.desc': 'ਫਸਲ ਦੀਆਂ ਤਸਵੀਰਾਂ ਅਪਲੋਡ ਕਰੋ, ਰੋਗ ਪਛਾਣੋ, ਇਲਾਜ ਸਲਾਹ ਲਵੋ ਅਤੇ ਆਪਣੀ ਉਪਜ ਸੂਚੀਬੱਧ ਕਰੋ',
    'role.farmer.action': 'ਕਿਸਾਨ ਵਜੋਂ ਜਾਰੀ ਰੱਖੋ',
    'role.wholesaler': 'ਮੰਡੀ / ਥੋਕ ਵਿਕਰੇਤਾ',
    'role.wholesaler.desc': 'ਕਿਸਾਨ ਸੂਚੀਆਂ ਬ੍ਰਾਊਜ਼ ਕਰੋ, AI-ਪ੍ਰਮਾਣਿਤ ਫਸਲ ਸਿਹਤ ਜਾਂਚੋ ਅਤੇ ਸਿੱਧਾ ਜੁੜੋ',
    'role.wholesaler.action': 'ਥੋਕ ਵਿਕਰੇਤਾ ਵਜੋਂ ਜਾਰੀ ਰੱਖੋ',
    
    // Features
    'feature.diseaseDetection': 'ਰੋਗ ਪਛਾਣ',
    'feature.diseaseDetection.desc': 'ਤਸਵੀਰਾਂ ਤੋਂ AI-ਸੰਚਾਲਿਤ ਫਸਲ ਸਿਹਤ ਵਿਸ਼ਲੇਸ਼ਣ',
    'feature.soilIntelligence': 'ਮਿੱਟੀ ਦੀ ਜਾਣਕਾਰੀ',
    'feature.soilIntelligence.desc': 'ਜਲਦੀ ਆ ਰਿਹਾ: ਸਮਾਰਟ ਫਸਲ ਸਿਫਾਰਸ਼ਾਂ',
    'feature.marketAccess': 'ਮੰਡੀ ਪਹੁੰਚ',
    'feature.marketAccess.desc': 'ਖਰੀਦਦਾਰਾਂ ਨਾਲ ਸਿੱਧਾ ਸੰਪਰਕ',
    
    // Dashboard
    'dashboard.welcome': 'ਜੀ ਆਇਆਂ ਨੂੰ, ਕਿਸਾਨ! 👨‍🌾',
    'dashboard.welcomeSubtitle': 'ਅੱਜ ਤੁਸੀਂ ਕੀ ਕਰਨਾ ਚਾਹੋਗੇ?',
    'dashboard.farmOverview': '📊 ਖੇਤ ਸੰਖੇਪ',
    'dashboard.services': 'ਕਿਸਾਨ ਸੇਵਾਵਾਂ',
    'dashboard.servicesSubtitle': 'ਆਪਣੇ ਖੇਤ ਨੂੰ ਕੁਸ਼ਲਤਾ ਨਾਲ ਪ੍ਰਬੰਧਿਤ ਕਰਨ ਲਈ ਸਭ ਕੁਝ',
    
    // Tabs
    'tab.home': 'ਘਰ',
    'tab.scan': 'ਸਕੈਨ',
    'tab.meds': 'ਦਵਾਈਆਂ',
    'tab.rentals': 'ਕਿਰਾਇਆ',
    'tab.schemes': 'ਯੋਜਨਾਵਾਂ',
    
    // Tab Info
    'tabInfo.home.title': 'ਜੀ ਆਇਆਂ ਨੂੰ, ਕਿਸਾਨ! 👨‍🌾',
    'tabInfo.home.subtitle': 'ਅੱਜ ਤੁਸੀਂ ਕੀ ਕਰਨਾ ਚਾਹੋਗੇ?',
    'tabInfo.disease.title': 'ਫਸਲ ਸਿਹਤ ਸਕੈਨਰ',
    'tabInfo.disease.subtitle': 'ਰੋਗ ਪਛਾਣਨ ਲਈ ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ',
    'tabInfo.soil.title': 'ਮਿੱਟੀ ਵਿਸ਼ਲੇਸ਼ਣ',
    'tabInfo.soil.subtitle': 'ਵਧੀਆ ਫਸਲਾਂ ਲਈ ਮਿੱਟੀ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ',
    'tabInfo.market.title': 'ਮੰਡੀ ਪਹੁੰਚ',
    'tabInfo.market.subtitle': 'ਖਰੀਦਦਾਰਾਂ ਨਾਲ ਜੁੜੋ ਅਤੇ ਫਸਲ ਵੇਚੋ',
    'tabInfo.analytics.title': 'ਖੇਤ ਵਿਸ਼ਲੇਸ਼ਣ',
    'tabInfo.analytics.subtitle': 'ਅੰਤਰਦ੍ਰਿਸ਼ਟੀ, ਭਵਿੱਖਬਾਣੀਆਂ ਅਤੇ ਰੁਝਾਨ',
    'tabInfo.medicines.title': 'ਦਵਾਈ ਦੁਕਾਨ',
    'tabInfo.medicines.subtitle': 'ਗੁਣਵੱਤਾ ਖੇਤੀ ਦਵਾਈਆਂ ਖਰੀਦੋ',
    'tabInfo.rentals.title': 'ਸਾਜ਼ੋ-ਸਮਾਨ ਕਿਰਾਇਆ',
    'tabInfo.rentals.subtitle': 'ਖੇਤੀ ਸਾਜ਼ੋ-ਸਮਾਨ ਆਸਾਨੀ ਨਾਲ ਕਿਰਾਏ ਤੇ ਲਵੋ',
    'tabInfo.schemes.title': 'ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ',
    'tabInfo.schemes.subtitle': 'ਸਬਸਿਡੀਆਂ ਅਤੇ ਲਾਭ ਦੇਖੋ',
    'tabInfo.weather.title': 'ਮੌਸਮ ਸਲਾਹ',
    'tabInfo.weather.subtitle': 'ਸਥਾਨਕ ਮੌਸਮ ਪੂਰਵ ਅਨੁਮਾਨ',
    
    // Quick Stats
    'stat.cropHealth': 'ਫਸਲ ਸਿਹਤ',
    'stat.good': 'ਚੰਗੀ',
    'stat.lastChecked': '2 ਦਿਨ ਪਹਿਲਾਂ ਜਾਂਚੀ',
    'stat.marketTrend': 'ਮੰਡੀ ਰੁਝਾਨ',
    'stat.priceIncrease': 'ਕਣਕ ਦੀ ਕੀਮਤ ਵਾਧਾ',
    'stat.alerts': 'ਸੁਚੇਤਨਾ',
    'stat.weatherWarnings': 'ਮੌਸਮ ਚੇਤਾਵਨੀਆਂ',
    'stat.nextTask': 'ਅਗਲਾ ਕੰਮ',
    'stat.fertilizer': 'ਖਾਦ',
    'stat.dueIn': '3 ਦਿਨਾਂ ਵਿੱਚ',
    
    // Quick Actions
    'action.plantDisease': 'ਪੌਦੇ ਦਾ ਰੋਗ',
    'action.plantDisease.desc': 'ਰੋਗ ਪਛਾਣਨ ਅਤੇ ਇਲਾਜ ਸਿਫਾਰਸ਼ਾਂ ਲੈਣ ਲਈ ਫਸਲ ਦੀਆਂ ਤਸਵੀਰਾਂ ਅਪਲੋਡ ਕਰੋ।',
    'action.detectDisease': 'ਰੋਗ ਪਛਾਣੋ',
    'action.soilAnalysis': 'ਮਿੱਟੀ ਵਿਸ਼ਲੇਸ਼ਣ',
    'action.soilAnalysis.desc': 'ਆਪਣੀ ਮਿੱਟੀ ਦੀ ਸਿਹਤ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ ਅਤੇ ਸਭ ਤੋਂ ਵਧੀਆ ਫਸਲਾਂ ਲਈ ਸਿਫਾਰਸ਼ਾਂ ਲਵੋ।',
    'action.analyzeSoil': 'ਮਿੱਟੀ ਜਾਂਚੋ',
    'action.equipmentRental': 'ਸਾਜ਼ੋ-ਸਮਾਨ ਕਿਰਾਇਆ',
    'action.equipmentRental.desc': 'ਆਪਣੇ ਖੇਤਰ ਦੇ ਹੋਰ ਕਿਸਾਨਾਂ ਨਾਲ ਖੇਤੀ ਸਾਜ਼ੋ-ਸਮਾਨ ਕਿਰਾਏ ਤੇ ਲਓ ਜਾਂ ਸਾਂਝਾ ਕਰੋ।',
    'action.findEquipment': 'ਸਾਜ਼ੋ-ਸਮਾਨ ਲੱਭੋ',
    'action.govSchemes': 'ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ',
    'action.govSchemes.desc': 'ਵੱਖ-ਵੱਖ ਖੇਤੀ ਯੋਜਨਾਵਾਂ, ਸਬਸਿਡੀਆਂ ਦੀ ਭਾਲ ਕਰੋ ਅਤੇ ਅਰਜ਼ੀਆਂ ਵਿੱਚ ਮਦਦ ਲਵੋ।',
    'action.exploreSchemes': 'ਯੋਜਨਾਵਾਂ ਦੇਖੋ',
    
    // Common
    'common.loading': 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
    'common.error': 'ਗਲਤੀ',
    'common.success': 'ਸਫਲ',
    'common.cancel': 'ਰੱਦ ਕਰੋ',
    'common.save': 'ਸੰਭਾਲੋ',
    'common.submit': 'ਜਮ੍ਹਾਂ ਕਰੋ',
    'common.back': 'ਵਾਪਸ',
  },
  
  te: {
    // Header
    'app.name': 'కిసాన్-మిత్ర',
    'app.tagline': 'AI-ఆధారిత వ్యవసాయం',
    
    // Home / Role Selection
    'home.badge': 'AI-ఆధారిత వ్యవసాయ నిర్ణయాలు',
    'home.title': 'కిసాన్-మిత్ర',
    'home.subtitle': 'AI-ఆధారిత పంట వ్యాధి గుర్తింపు, నేల తెలివితేటలు మరియు ప్రత్యక్ష మార్కెట్ యాక్సెస్‌తో రైతులను శక్తివంతం చేయడం',
    'home.whoAreYou': 'మీరు ఎవరు?',
    
    // Roles
    'role.farmer': 'రైతు',
    'role.farmer.desc': 'పంట చిత్రాలు అప్‌లోడ్ చేయండి, వ్యాధులను గుర్తించండి, చికిత్స సలహా పొందండి మరియు మీ ఉత్పత్తులను జాబితా చేయండి',
    'role.farmer.action': 'రైతుగా కొనసాగించండి',
    'role.wholesaler': 'మండి / హోల్‌సేలర్',
    'role.wholesaler.desc': 'రైతు జాబితాలను బ్రౌజ్ చేయండి, AI-ధృవీకరించిన పంట ఆరోగ్యాన్ని తనిఖీ చేయండి మరియు నేరుగా కనెక్ట్ అవ్వండి',
    'role.wholesaler.action': 'హోల్‌సేలర్‌గా కొనసాగించండి',
    
    // Features
    'feature.diseaseDetection': 'వ్యాధి గుర్తింపు',
    'feature.diseaseDetection.desc': 'ఫోటోల నుండి AI-ఆధారిత పంట ఆరోగ్య విశ్లేషణ',
    'feature.soilIntelligence': 'నేల తెలివితేటలు',
    'feature.soilIntelligence.desc': 'త్వరలో రాబోతోంది: స్మార్ట్ పంట సిఫార్సులు',
    'feature.marketAccess': 'మార్కెట్ యాక్సెస్',
    'feature.marketAccess.desc': 'కొనుగోలుదారులతో ప్రత్యక్ష సంబంధం',
    
    // Dashboard
    'dashboard.welcome': 'స్వాగతం, రైతు! 👨‍🌾',
    'dashboard.welcomeSubtitle': 'ఈరోజు మీరు ఏమి చేయాలనుకుంటున్నారు?',
    'dashboard.farmOverview': '📊 వ్యవసాయ అవలోకనం',
    'dashboard.services': 'రైతు సేవలు',
    'dashboard.servicesSubtitle': 'మీ వ్యవసాయాన్ని సమర్థవంతంగా నిర్వహించడానికి అన్నీ',
    
    // Tabs
    'tab.home': 'హోమ్',
    'tab.scan': 'స్కాన్',
    'tab.meds': 'మందులు',
    'tab.rentals': 'అద్దె',
    'tab.schemes': 'పథకాలు',
    
    // Tab Info
    'tabInfo.home.title': 'స్వాగతం, రైతు! 👨‍🌾',
    'tabInfo.home.subtitle': 'ఈరోజు మీరు ఏమి చేయాలనుకుంటున్నారు?',
    'tabInfo.disease.title': 'పంట ఆరోగ్య స్కానర్',
    'tabInfo.disease.subtitle': 'వ్యాధులను గుర్తించడానికి ఫోటో అప్‌లోడ్ చేయండి',
    'tabInfo.soil.title': 'నేల విశ్లేషణ',
    'tabInfo.soil.subtitle': 'ఉత్తమ పంటల కోసం మీ నేలను విశ్లేషించండి',
    'tabInfo.market.title': 'మార్కెట్ యాక్సెస్',
    'tabInfo.market.subtitle': 'కొనుగోలుదారులతో కనెక్ట్ అవ్వండి మరియు పంటలను అమ్మండి',
    'tabInfo.analytics.title': 'వ్యవసాయ విశ్లేషణలు',
    'tabInfo.analytics.subtitle': 'అంతర్దృష్టులు, అంచనాలు & ట్రెండ్‌లు',
    'tabInfo.medicines.title': 'మందుల దుకాణం',
    'tabInfo.medicines.subtitle': 'నాణ్యమైన వ్యవసాయ మందులు కొనండి',
    'tabInfo.rentals.title': 'పరికరాల అద్దె',
    'tabInfo.rentals.subtitle': 'వ్యవసాయ పరికరాలను సులభంగా అద్దెకు తీసుకోండి',
    'tabInfo.schemes.title': 'ప్రభుత్వ పథకాలు',
    'tabInfo.schemes.subtitle': 'సబ్సిడీలు & ప్రయోజనాలను అన్వేషించండి',
    'tabInfo.weather.title': 'వాతావరణ సలహా',
    'tabInfo.weather.subtitle': 'హైపర్‌లోకల్ వాతావరణ అంచనాలు',
    
    // Quick Stats
    'stat.cropHealth': 'పంట ఆరోగ్యం',
    'stat.good': 'మంచిది',
    'stat.lastChecked': '2 రోజుల క్రితం తనిఖీ చేయబడింది',
    'stat.marketTrend': 'మార్కెట్ ట్రెండ్',
    'stat.priceIncrease': 'గోధుమ ధర పెరుగుదల',
    'stat.alerts': 'హెచ్చరికలు',
    'stat.weatherWarnings': 'వాతావరణ హెచ్చరికలు',
    'stat.nextTask': 'తదుపరి పని',
    'stat.fertilizer': 'ఎరువు',
    'stat.dueIn': '3 రోజుల్లో',
    
    // Quick Actions
    'action.plantDisease': 'మొక్క వ్యాధి',
    'action.plantDisease.desc': 'వ్యాధిని గుర్తించి చికిత్స సిఫార్సులు పొందడానికి పంట ఫోటోలు అప్‌లోడ్ చేయండి.',
    'action.detectDisease': 'వ్యాధిని గుర్తించండి',
    'action.soilAnalysis': 'మట్టి విశ్లేషణ',
    'action.soilAnalysis.desc': 'మీ మట్టి ఆరోగ్యాన్ని విశ్లేషించండి మరియు ఉత్తమ పంటలకు సిఫార్సులు పొందండి.',
    'action.analyzeSoil': 'మట్టిని పరీక్షించండి',
    'action.equipmentRental': 'పరికరాల అద్దె',
    'action.equipmentRental.desc': 'మీ ప్రాంతంలోని ఇతర రైతులతో వ్యవసాయ పరికరాలను అద్దెకు తీసుకోండి లేదా పంచుకోండి.',
    'action.findEquipment': 'పరికరాలను కనుగొనండి',
    'action.govSchemes': 'ప్రభుత్వ పథకాలు',
    'action.govSchemes.desc': 'వివిధ వ్యవసాయ పథకాలు, సబ్సిడీలను అన్వేషించండి మరియు దరఖాస్తులలో సహాయం పొందండి.',
    'action.exploreSchemes': 'పథకాలను అన్వేషించండి',
    
    // Common
    'common.loading': 'లోడ్ అవుతోంది...',
    'common.error': 'లోపం',
    'common.success': 'విజయవంతం',
    'common.cancel': 'రద్దు చేయండి',
    'common.save': 'సేవ్ చేయండి',
    'common.submit': 'సమర్పించండి',
    'common.back': 'వెనుకకు',
  },
  
  ta: {
    // Header
    'app.name': 'கிசான்-மித்ரா',
    'app.tagline': 'AI-இயக்கப்படும் விவசாயம்',
    
    // Home / Role Selection
    'home.badge': 'AI-இயக்கப்படும் விவசாய முடிவுகள்',
    'home.title': 'கிசான்-மித்ரா',
    'home.subtitle': 'AI-இயக்கப்படும் பயிர் நோய் கண்டறிதல், மண் அறிவு மற்றும் நேரடி சந்தை அணுகல் மூலம் விவசாயிகளை வலுப்படுத்துதல்',
    'home.whoAreYou': 'நீங்கள் யார்?',
    
    // Roles
    'role.farmer': 'விவசாயி',
    'role.farmer.desc': 'பயிர் படங்களை பதிவேற்றவும், நோய்களைக் கண்டறியவும், சிகிச்சை ஆலோசனை பெறவும், உங்கள் விளைபொருளை பட்டியலிடவும்',
    'role.farmer.action': 'விவசாயியாக தொடரவும்',
    'role.wholesaler': 'மண்டி / மொத்த விற்பனையாளர்',
    'role.wholesaler.desc': 'விவசாயி பட்டியல்களை உலாவவும், AI-சரிபார்க்கப்பட்ட பயிர் ஆரோக்கியத்தை சரிபார்க்கவும், நேரடியாக இணையவும்',
    'role.wholesaler.action': 'மொத்த விற்பனையாளராக தொடரவும்',
    
    // Features
    'feature.diseaseDetection': 'நோய் கண்டறிதல்',
    'feature.diseaseDetection.desc': 'புகைப்படங்களிலிருந்து AI-இயக்கப்படும் பயிர் ஆரோக்கிய பகுப்பாய்வு',
    'feature.soilIntelligence': 'மண் அறிவு',
    'feature.soilIntelligence.desc': 'விரைவில் வருகிறது: புத்திசாலி பயிர் பரிந்துரைகள்',
    'feature.marketAccess': 'சந்தை அணுகல்',
    'feature.marketAccess.desc': 'வாங்குபவர்களுடன் நேரடி இணைப்பு',
    
    // Dashboard
    'dashboard.welcome': 'வரவேற்கிறோம், விவசாயி! 👨‍🌾',
    'dashboard.welcomeSubtitle': 'இன்று நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?',
    'dashboard.farmOverview': '📊 பண்ணை கண்ணோட்டம்',
    'dashboard.services': 'விவசாயி சேவைகள்',
    'dashboard.servicesSubtitle': 'உங்கள் பண்ணையை திறமையாக நிர்வகிக்க தேவையான அனைத்தும்',
    
    // Tabs
    'tab.home': 'முகப்பு',
    'tab.scan': 'ஸ்கேன்',
    'tab.meds': 'மருந்துகள்',
    'tab.rentals': 'வாடகை',
    'tab.schemes': 'திட்டங்கள்',
    
    // Tab Info
    'tabInfo.home.title': 'வரவேற்கிறோம், விவசாயி! 👨‍🌾',
    'tabInfo.home.subtitle': 'இன்று நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?',
    'tabInfo.disease.title': 'பயிர் ஆரோக்கிய ஸ்கேனர்',
    'tabInfo.disease.subtitle': 'நோய்களைக் கண்டறிய புகைப்படம் பதிவேற்றவும்',
    'tabInfo.soil.title': 'மண் பகுப்பாய்வு',
    'tabInfo.soil.subtitle': 'சிறந்த பயிர்களுக்கு உங்கள் மண்ணை பகுப்பாய்வு செய்யவும்',
    'tabInfo.market.title': 'சந்தை அணுகல்',
    'tabInfo.market.subtitle': 'வாங்குபவர்களுடன் இணையவும் மற்றும் பயிர்களை விற்கவும்',
    'tabInfo.analytics.title': 'பண்ணை பகுப்பாய்வு',
    'tabInfo.analytics.subtitle': 'நுண்ணறிவுகள், கணிப்புகள் & போக்குகள்',
    'tabInfo.medicines.title': 'மருந்து கடை',
    'tabInfo.medicines.subtitle': 'தரமான விவசாய மருந்துகள் வாங்கவும்',
    'tabInfo.rentals.title': 'உபகரண வாடகை',
    'tabInfo.rentals.subtitle': 'விவசாய உபகரணங்களை எளிதாக வாடகைக்கு எடுக்கவும்',
    'tabInfo.schemes.title': 'அரசு திட்டங்கள்',
    'tabInfo.schemes.subtitle': 'மானியங்கள் மற்றும் நன்மைகளை ஆராயுங்கள்',
    'tabInfo.weather.title': 'வானிலை ஆலோசனை',
    'tabInfo.weather.subtitle': 'உள்ளூர் வானிலை முன்னறிவிப்புகள்',
    
    // Quick Stats
    'stat.cropHealth': 'பயிர் ஆரோக்கியம்',
    'stat.good': 'நல்லது',
    'stat.lastChecked': '2 நாட்களுக்கு முன் சரிபார்க்கப்பட்டது',
    'stat.marketTrend': 'சந்தை போக்கு',
    'stat.priceIncrease': 'கோதுமை விலை உயர்வு',
    'stat.alerts': 'எச்சரிக்கைகள்',
    'stat.weatherWarnings': 'வானிலை எச்சரிக்கைகள்',
    'stat.nextTask': 'அடுத்த பணி',
    'stat.fertilizer': 'உரம்',
    'stat.dueIn': '3 நாட்களில்',
    
    // Quick Actions
    'action.plantDisease': 'தாவர நோய்',
    'action.plantDisease.desc': 'நோயைக் கண்டறிந்து சிகிச்சை பரிந்துரைகளைப் பெற பயிர் புகைப்படங்களை பதிவேற்றவும்.',
    'action.detectDisease': 'நோயைக் கண்டறியவும்',
    'action.soilAnalysis': 'மண் பகுப்பாய்வு',
    'action.soilAnalysis.desc': 'உங்கள் மண் ஆரோக்கியத்தை பகுப்பாய்வு செய்து சிறந்த பயிர்களுக்கான பரிந்துரைகளைப் பெறுங்கள்.',
    'action.analyzeSoil': 'மண்ணை பரிசோதிக்கவும்',
    'action.equipmentRental': 'உபகரண வாடகை',
    'action.equipmentRental.desc': 'உங்கள் பகுதியில் உள்ள மற்ற விவசாயிகளுடன் விவசாய உபகரணங்களை வாடகைக்கு எடுக்கவும் அல்லது பகிர்ந்து கொள்ளவும்.',
    'action.findEquipment': 'உபகரணங்களைக் கண்டறியவும்',
    'action.govSchemes': 'அரசு திட்டங்கள்',
    'action.govSchemes.desc': 'பல்வேறு விவசாய திட்டங்கள், மானியங்களை ஆராயவும் மற்றும் விண்ணப்பங்களில் உதவி பெறவும்.',
    'action.exploreSchemes': 'திட்டங்களை ஆராயுங்கள்',
    
    // Common
    'common.loading': 'ஏற்றுகிறது...',
    'common.error': 'பிழை',
    'common.success': 'வெற்றி',
    'common.cancel': 'ரத்து செய்',
    'common.save': 'சேமி',
    'common.submit': 'சமர்ப்பி',
    'common.back': 'பின்',
  },
};
