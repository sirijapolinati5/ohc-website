import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

/**
 * i18n for the For Farmers page.
 * Keys are the English strings themselves, so English needs no resource file:
 * a missing key simply renders the English text.
 */
const te: Record<string, string> = {
  // hero
  'FOR FARMERS': 'రైతుల కోసం',
  'Your farming journey.': 'మీ వ్యవసాయ ప్రయాణం.',
  'Supported at every stage.': 'ప్రతి దశలో మీకు తోడుగా.',
  'Every farm has different requirements. OHC helps you make informed decisions through scientific testing, suitable inputs, expert guidance and modern farming technology.':
    'ప్రతి పొలానికి అవసరాలు వేరు. శాస్త్రీయ పరీక్షలు, సరైన ఇన్‌పుట్‌లు, నిపుణుల మార్గదర్శనం మరియు ఆధునిక వ్యవసాయ సాంకేతికతతో సరైన నిర్ణయాలు తీసుకోవడానికి OHC మీకు సహాయం చేస్తుంది.',
  'Get Farmer Support': 'రైతు సహాయం పొందండి',
  'తెలుగులో చదవండి': 'Read in English',

  // steps
  'FROM SOIL TO HARVEST': 'నేల నుండి పంట వరకు',
  'A complete support system': 'మీ పొలానికి',
  'for your farm.': 'పూర్తి సహాయ వ్యవస్థ.',
  'STEP': 'దశ',
  'OF': '/',
  'Understand your soil': 'మీ నేలను అర్థం చేసుకోండి',
  'Soil testing, soil health assessment and microbial analysis help you understand your field’s requirements.':
    'నేల పరీక్ష, నేల ఆరోగ్య అంచనా మరియు సూక్ష్మజీవుల విశ్లేషణ మీ పొలం అవసరాలను అర్థం చేసుకోవడానికి సహాయపడతాయి.',
  'Plan your crop': 'మీ పంటను ప్లాన్ చేయండి',
  'Customized crop scheduling uses your soil report and crop needs to plan nutrition and management through the season.':
    'మీ నేల నివేదిక మరియు పంట అవసరాల ఆధారంగా సీజన్ మొత్తం పోషణ మరియు నిర్వహణను ప్రణాళిక చేసే ప్రత్యేక పంట షెడ్యూల్.',
  'Choose the right inputs': 'సరైన ఇన్‌పుట్‌లను ఎంచుకోండి',
  'Compare seeds, nutrients, biologicals and crop protection from multiple trusted brands under one roof.':
    'అనేక నమ్మకమైన బ్రాండ్‌ల విత్తనాలు, పోషకాలు, జీవ ఉత్పత్తులు మరియు పంట రక్షణను ఒకే చోట పోల్చి చూడండి.',
  'Get continuous crop support': 'నిరంతర పంట సహాయం పొందండి',
  'Ongoing crop advisory from our team helps you respond to changing field conditions at every stage.':
    'మా బృందం అందించే నిరంతర పంట సలహాలు ప్రతి దశలో మారుతున్న పొలం పరిస్థితులకు స్పందించడంలో సహాయపడతాయి.',
  'Adopt modern technology': 'ఆధునిక సాంకేతికతను అనుసరించండి',
  'Drone services, IoT and digital tools make precision farming practical and accessible for your fields.':
    'డ్రోన్ సేవలు, IoT మరియు డిజిటల్ సాధనాలు ఖచ్చితమైన వ్యవసాయాన్ని మీ పొలాలకు సులభంగా అందుబాటులోకి తెస్తాయి.',
  'Connect to market opportunities': 'మార్కెట్ అవకాశాలతో అనుసంధానం',
  'Explore market linkages and eligible premium produce opportunities beyond the harvest.':
    'పంట తర్వాత మార్కెట్ అనుసంధానాలు మరియు అర్హత ఉన్న ప్రీమియం ఉత్పత్తుల అవకాశాలను తెలుసుకోండి.',
  'Crop insurance support': 'పంట బీమా సహాయం',
  'Guidance on available crop insurance options to help protect your season against uncertainty.':
    'అనిశ్చితి నుండి మీ సీజన్‌ను రక్షించుకోవడానికి అందుబాటులో ఉన్న పంట బీమా ఎంపికలపై మార్గదర్శనం.',
  'Financial support': 'ఆర్థిక సహాయం',
  'Information on financing options and schemes that can help you invest in a stronger farm.':
    'మీ పొలాన్ని మరింత బలంగా చేయడానికి పెట్టుబడి పెట్టడంలో సహాయపడే ఆర్థిక ఎంపికలు మరియు పథకాల సమాచారం.',

  // guided journey
  'YOUR GUIDED JOURNEY': 'మీ మార్గదర్శక ప్రయాణం',
  'Enquire Now': 'ఇప్పుడే విచారించండి',
  'Previous': 'మునుపటి',
  'Next': 'తదుపరి',

  // brands
  'MULTIPLE BRANDS. ONE DESTINATION.': 'అనేక బ్రాండ్లు. ఒకే గమ్యం.',
  'The right choices': 'మీ పంటకు',
  'for your crop.': 'సరైన ఎంపికలు.',
  'OHC is not limited to one company’s products. Explore multiple agricultural brands and product categories under one roof. Enquire with our team for suitable products and availability.':
    'OHC ఒకే కంపెనీ ఉత్పత్తులకు పరిమితం కాదు. అనేక వ్యవసాయ బ్రాండ్లు మరియు ఉత్పత్తి విభాగాలను ఒకే చోట చూడండి. తగిన ఉత్పత్తులు మరియు లభ్యత కోసం మా బృందాన్ని సంప్రదించండి.',
  'EXPLORE BY CROP': 'పంట ప్రకారం చూడండి',
  'EXPLORE BY PRODUCT CATEGORY': 'ఉత్పత్తి విభాగం ప్రకారం చూడండి',
  'Paddy': 'వరి', 'Cotton': 'పత్తి', 'Groundnut': 'వేరుశనగ', 'Maize': 'మొక్కజొన్న', 'Chickpea': 'శనగ',
  'Black gram': 'మినుము', 'Green gram': 'పెసర', 'Red gram': 'కంది', 'Banana': 'అరటి', 'Chilli': 'మిరప', 'Sugarcane': 'చెరకు',
  'Seeds & planting materials': 'విత్తనాలు & నాటే సామగ్రి',
  'Fertilizers & specialty nutrients': 'ఎరువులు & ప్రత్యేక పోషకాలు',
  'Biofertilizers & biologicals': 'జీవ ఎరువులు & జీవ ఉత్పత్తులు',
  'Crop protection': 'పంట రక్షణ',
  'Organic inputs & soil conditioners': 'సేంద్రియ ఇన్‌పుట్‌లు & నేల మెరుగుదల',
  'Farm equipment & implements': 'వ్యవసాయ యంత్రాలు & పరికరాలు',
  'Irrigation & agricultural accessories': 'నీటిపారుదల & వ్యవసాయ ఉపకరణాలు',
  'Smart farming & soil-testing tools': 'స్మార్ట్ వ్యవసాయం & నేల పరీక్ష సాధనాలు',
  'Explore': 'చూడండి',

  // featured brand
  'Living soil': 'జీవమున్న నేల',
  'Microbial activity · root development': 'సూక్ష్మజీవుల చర్య · వేర్ల అభివృద్ధి',
  'FEATURED BRAND': 'ప్రత్యేక బ్రాండ్',
  'Biofactor Biologicals.': 'బయోఫ్యాక్టర్ బయోలాజికల్స్.',
  'Science that supports life.': 'జీవానికి తోడ్పడే శాస్త్రం.',
  'Science-driven biofertilizers, probiotics, minerals and biological innovations for soil health and microbial activity, root development, plant nutrition, biological crop protection, crop quality and stress management. Other selected agricultural brands are also available at OHC.':
    'నేల ఆరోగ్యం మరియు సూక్ష్మజీవుల చర్య, వేర్ల అభివృద్ధి, మొక్కల పోషణ, జీవ పంట రక్షణ, పంట నాణ్యత మరియు ఒత్తిడి నిర్వహణ కోసం శాస్త్రీయ జీవ ఎరువులు, ప్రోబయోటిక్స్, ఖనిజాలు మరియు జీవ ఆవిష్కరణలు. ఎంపిక చేసిన ఇతర వ్యవసాయ బ్రాండ్లు కూడా OHC లో లభిస్తాయి.',
  'ISO 9001 certified': 'ISO 9001 ధృవీకరణ',
  'GMP certified': 'GMP ధృవీకరణ',
  'FCO registered': 'FCO నమోదు',
  'DSIR recognised': 'DSIR గుర్తింపు',
  'Quality management': 'నాణ్యత నిర్వహణ',
  'Good manufacturing': 'మంచి తయారీ విధానాలు',
  'Fertilizer control order': 'ఎరువుల నియంత్రణ ఉత్తర్వు',
  'R&D recognition': 'పరిశోధన & అభివృద్ధి గుర్తింపు',

  // why OHC
  'WHY CHOOSE OHC': 'OHC నే ఎందుకు ఎంచుకోవాలి',
  'One destination. Multiple solutions.': 'ఒకే గమ్యం. అనేక పరిష్కారాలు.',
  'Informed decisions.': 'అవగాహనతో నిర్ణయాలు.',
  'Book Soil Testing': 'నేల పరీక్ష బుక్ చేయండి',
  'Request Crop Advisory': 'పంట సలహా కోరండి',
  'Visit Your Nearest OHC': 'మీ దగ్గరి OHC ని సందర్శించండి',
  'Access multiple agricultural brands.': 'అనేక వ్యవసాయ బ్రాండ్లు అందుబాటులో.',
  'Understand your soil before investing in inputs.': 'ఇన్‌పుట్‌లపై పెట్టుబడి పెట్టే ముందు మీ నేలను అర్థం చేసుకోండి.',
  'Get crop-specific recommendations.': 'పంటకు తగిన సిఫార్సులు పొందండి.',
  'Explore modern farming technologies.': 'ఆధునిక వ్యవసాయ సాంకేతికతలను తెలుసుకోండి.',
  'Learn sustainable and regenerative practices.': 'స్థిరమైన మరియు పునరుత్పాదక పద్ధతులు నేర్చుకోండి.',
  'Discover market-linkage opportunities.': 'మార్కెట్ అనుసంధాన అవకాశాలను కనుగొనండి.',
}

i18n.use(initReactI18next).init({
  resources: { te: { translation: te } },
  lng: 'en',
  fallbackLng: false,
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
  returnEmptyString: false,
})

export default i18n
