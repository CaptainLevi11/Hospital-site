export type Department = {
  id: string
  name: string
  nameMr: string
  slug: string
  summary: string
  summaryMr: string
  icon: string
  services: string[]
  head: string
  waitTime: string
}

export type Doctor = {
  id: string
  name: string
  title: string
  titleMr: string
  departmentId: string
  photo: string
  languages: string[]
  nextAvailable: string
  bio: string
  bioMr: string
}

export type NewsItem = {
  id: string
  title: string
  titleMr: string
  date: string
  excerpt: string
  excerptMr: string
  category: string
  categoryMr: string
}

export type DocumentEntry = {
  id: string
  cat: 'acts' | 'charter' | 'guidelines' | 'orders' | 'rti'
  title: string
  titleMr: string
}

export const documentEntries: DocumentEntry[] = [
  {
    id: '1',
    cat: 'charter',
    title: 'Citizen charter — facility standards (2026 draft)',
    titleMr: 'नागरिक घोषणापत्र — सुविधा मानके (२०२६ मसुदा)',
  },
  {
    id: '2',
    cat: 'guidelines',
    title: 'Infection prevention & control — district hospitals',
    titleMr: 'संसर्ग प्रतिबंध व नियंत्रण — जिल्हा रुग्णालये',
  },
  {
    id: '3',
    cat: 'orders',
    title: 'Circular: telemedicine hub staffing norms',
    titleMr: 'परिपत्रक: दूरचिकित्सा केंद्र कर्मचारी नियम',
  },
  {
    id: '4',
    cat: 'acts',
    title: 'Public health act — consolidated reference (demo)',
    titleMr: 'सार्वजनिक आरोग्य कायदा — एकत्रित संदर्भ (डेमो)',
  },
  {
    id: '5',
    cat: 'rti',
    title: 'RTI disclosure — quarterly report Q1 2026',
    titleMr: 'माहितीचा अधिकार प्रकटीकरण — तिमाही अहवाल Q1 2026',
  },
]

export const site = {
  name: 'Government Rural Hospital, Khultabad',
  nameMr: 'शासकीय ग्रामीण रुग्णालय, खुलताबाद',
  parentDept: 'Directorate of Health Services, Maharashtra State',
  parentDeptMr: 'आरोग्य सेवा संचालनालय, महाराष्ट्र शासन',
  district: 'Chhatrapati Sambhajinagar District',
  districtMr: 'छत्रपती संभाजीनगर जिल्हा',
  state: 'Government of Maharashtra',
  stateMr: 'महाराष्ट्र शासन',
  tagline:
    'A state-run rural hospital under the Maharashtra public health system — Khultabad taluka, Chhatrapati Sambhajinagar.',
  taglineMr:
    'महाराष्ट्र सार्वजनिक आरोग्य प्रणाली अंतर्गत शासकीय ग्रामीण रुग्णालय — खुलताबाद तालुका, छत्रपती संभाजीनगर.',
  phone: '+91-240-000-2400',
  emergencyPhone: '108',
  address:
    'Government Rural Hospital, Khultabad, Taluka Khultabad, Chhatrapati Sambhajinagar, Maharashtra — 431101',
  email: 'grh.khultabad.help@maharashtra.gov.example',
  hours: 'OPD: Mon–Sat 9:00–14:00 · Emergency services: 24×7',
}

/** Replace with official emblem files from competent authority when publishing */
export const branding = {
  emblemSrc: '/indian-emblem.png',
  phdLogoSrc: '/logo-phd-heart.svg',
  stateSealSrc: '/logo-maharashtra-seal.svg',
  satyameva: 'सत्यमेव जयते',
}

export type GalleryImage = {
  id: string
  src: string
  alt: string
  altMr: string
  caption?: string
  captionMr?: string
}

/** Add your own campus photos to `public/gallery/` and point `src` to `/gallery/your-file.jpg` */
export const hospitalGallery: GalleryImage[] = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1400&h=900&fit=crop',
    alt: 'Hospital ward with beds and equipment',
    altMr: 'पथक व साधनेसह वॉर्ड',
    caption: 'General ward — patient care area',
    captionMr: 'सामान्य वॉर्ड — रुग्ण सेवा क्षेत्र',
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1400&h=900&fit=crop',
    alt: 'Modern hospital corridor',
    altMr: 'आधुनिक रुग्णालय परिसर',
    caption: 'Outpatient corridor',
    captionMr: 'बाह्य रुग्ण परिसर',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1400&h=900&fit=crop',
    alt: 'Medical staff at work',
    altMr: 'काम करताना वैद्यकीय कर्मचारी',
    caption: 'Clinical team during OPD hours',
    captionMr: 'बाह्य रुग्ण वेळेत संघ',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1400&h=900&fit=crop',
    alt: 'Hospital reception and waiting area',
    altMr: 'स्वागतकक्ष व प्रतीक्षा क्षेत्र',
    caption: 'Registration & help desk',
    captionMr: 'नोंदणी व मदत कक्ष',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1400&h=900&fit=crop',
    alt: 'Ambulance and emergency entrance',
    altMr: 'रुग्णवाहिका व आपत्कालीन प्रवेश',
    caption: 'Emergency drop-off zone',
    captionMr: 'आपत्कालीन ठिकाण',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=1400&h=900&fit=crop',
    alt: 'Laboratory diagnostics area',
    altMr: 'प्रयोगशाळा निदान क्षेत्र',
    caption: 'Sample collection & lab services',
    captionMr: 'नमुना संकलन व प्रयोगशाळा सेवा',
  },
]

export type HospitalStaffMember = {
  id: string
  name: string
  nameMr: string
  title: string
  titleMr: string
  photo: string
  phone: string
  email: string
  info: string
  infoMr: string
}

/** Update with official names, photos, and contact from your establishment */
export const hospitalStaff: HospitalStaffMember[] = [
  {
    id: 's1',
    name: 'Dr. Anil Deshmukh',
    nameMr: 'डॉ. अनिल देशमुख',
    title: 'Medical Superintendent',
    titleMr: 'वैद्यकीय अधीक्षक',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
    phone: '+91-240-000-2401',
    email: 'ms.grh.khultabad@maharashtra.gov.example',
    info: 'Overall administration, quality of care, and liaison with district health office.',
    infoMr: 'एकूण प्रशासन, सेवा गुणवत्ता व जिल्हा आरोग्य कार्यालयाशी समन्वय.',
  },
  {
    id: 's2',
    name: 'Dr. Kavita Jadhav',
    nameMr: 'डॉ. कविता जाधव',
    title: 'Senior Medical Officer — OPD',
    titleMr: 'वरिष्ठ वैद्यकीय अधिकारी — बाह्य रुग्ण विभाग',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
    phone: '+91-240-000-2402',
    email: 'opd.grh.khultabad@maharashtra.gov.example',
    info: 'Outpatient services, referrals, and chronic disease programmes.',
    infoMr: 'बाह्य रुग्ण सेवा, संदर्भ व दीर्घकालीन आजार कार्यक्रम.',
  },
  {
    id: 's3',
    name: 'Shri. Ramesh Kulkarni',
    nameMr: 'श्री. रमेश कुलकर्णी',
    title: 'Hospital Manager (Administration)',
    titleMr: 'रुग्णालय व्यवस्थापक (प्रशासन)',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    phone: '+91-240-000-2403',
    email: 'admin.grh.khultabad@maharashtra.gov.example',
    info: 'Infrastructure, housekeeping, security, and citizen grievance coordination.',
    infoMr: 'पायाभूत सुविधा, स्वच्छता, सुरक्षा व नागरिक तक्रार समन्वय.',
  },
  {
    id: 's4',
    name: 'Smt. Priya Shinde',
    nameMr: 'सुश्री. प्रिया शिंदे',
    title: 'Chief Nursing Officer',
    titleMr: 'मुख्य नर्सिंग अधिकारी',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop',
    phone: '+91-240-000-2404',
    email: 'nursing.grh.khultabad@maharashtra.gov.example',
    info: 'Nursing standards, duty rosters, and maternal-newborn care protocols.',
    infoMr: 'नर्सिंग मानके, ड्युटी वेळापत्रक व माता-नवजात काळजी प्रोटोकॉल.',
  },
  {
    id: 's5',
    name: 'Shri. Vijay Patil',
    nameMr: 'श्री. विजय पाटील',
    title: 'Pharmacist In-Charge',
    titleMr: 'प्रभारी फार्मासिस्ट',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    phone: '+91-240-000-2405',
    email: 'pharmacy.grh.khultabad@maharashtra.gov.example',
    info: 'Drug inventory, generic medicines, and Jan Aushadhi linkage.',
    infoMr: 'औषध साठा, जेनेरिक औषधे व जन औषधी जोडणी.',
  },
  {
    id: 's6',
    name: 'Smt. Meera Sonawane',
    nameMr: 'सुश्री. मीरा सोनवणे',
    title: 'ASHA / Community Link Coordinator',
    titleMr: 'आशा / समुदाय दुवा समन्वयक',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    phone: '+91-240-000-2406',
    email: 'community.grh.khultabad@maharashtra.gov.example',
    info: 'Village outreach, immunisation camps, and follow-up with PHCs.',
    infoMr: 'ग्राम आउटरीच, लसीकरण शिबिरे व पीएचसीशी पाठपुरावा.',
  },
]

export const stats = [
  { labelKey: 'beds' as const, value: '50+' },
  { labelKey: 'specialists' as const, value: '12+' },
  { labelKey: 'visits' as const, value: '18k+' },
  { labelKey: 'satisfaction' as const, value: '94%' },
]

export type SchemeId =
  | 'nhm'
  | 'asha'
  | 'telemedicine'
  | 'mjpay'
  | 'sickle'
  | 'training'
  | 'maternal'

export const schemeItems: { id: SchemeId; tier: 'state' | 'central'; icon: string }[] = [
  { id: 'nhm', tier: 'central', icon: '🏥' },
  { id: 'maternal', tier: 'state', icon: '👶' },
  { id: 'asha', tier: 'state', icon: '🤝' },
  { id: 'telemedicine', tier: 'state', icon: '💻' },
  { id: 'mjpay', tier: 'state', icon: '📇' },
  { id: 'sickle', tier: 'central', icon: '🧬' },
  { id: 'training', tier: 'state', icon: '📚' },
]

export const helplineItems = [
  { id: '108', number: '108', labelKey: 'e108' as const },
  { id: '104', number: '104', labelKey: 'e104' as const },
  { id: '102', number: '102', labelKey: 'e102' as const },
  { id: '155388', number: '155388', labelKey: 'e155' as const },
  { id: '1075', number: '1075', labelKey: 'e1075' as const },
  { id: '14416', number: '14416', labelKey: 'e144' as const },
]

export const importantLinks = [
  { labelKey: 'phdmh', href: 'https://phd.maharashtra.gov.in/en/' },
  { labelKey: 'nhportal', href: 'https://www.mohfw.gov.in/' },
  { labelKey: 'nhm', href: 'https://nhm.gov.in/' },
  { labelKey: 'abdm', href: 'https://abdm.gov.in/' },
  { labelKey: 'esanjeevani', href: 'https://esanjeevaniopd.in/' },
  { labelKey: 'ogd', href: 'https://data.gov.in/' },
  { labelKey: 'india', href: 'https://www.india.gov.in/' },
]

export const departments: Department[] = [
  {
    id: '1',
    name: 'Cardiology',
    nameMr: 'हृदयरोग',
    slug: 'cardiology',
    summary:
      'Advanced heart and vascular care with minimally invasive options and rapid chest-pain protocols.',
    summaryMr:
      'कम आक्रमक उपचार पर्याय व छातीत दुखण्यासाठी द्रुत प्रोटोकॉलसह प्रगत हृदय व रक्तवाहिनी सेवा.',
    icon: '♥',
    services: [
      'Electrophysiology',
      'Structural heart',
      'Cardiac rehab',
      'Preventive cardiology',
    ],
    head: 'Dr. Elena Marquez',
    waitTime: 'Avg. new patient: 5 days',
  },
  {
    id: '2',
    name: 'Orthopedics',
    nameMr: 'अस्थिविकार',
    slug: 'orthopedics',
    summary:
      'Sports medicine, joint replacement, and spine programs focused on faster, safer recovery.',
    summaryMr:
      'क्रीडा वैद्यक, सांधे प्रतिस्थापन व मण्डर कार्यक्रम — जलद व सुरक्षित पुनर्प्राप्तीवर भर.',
    icon: '🦴',
    services: [
      'Joint replacement',
      'Sports injuries',
      'Spine clinic',
      'Hand & wrist',
    ],
    head: 'Dr. James Okonkwo',
    waitTime: 'Avg. new patient: 4 days',
  },
  {
    id: '3',
    name: 'Women’s Health',
    nameMr: 'स्त्री आरोग्य',
    slug: 'womens-health',
    summary:
      'Full-spectrum OB/GYN, midwifery, breast health, and maternal-fetal medicine.',
    summaryMr:
      'संपूर्ण प्रसूती/स्त्रीरोग, परिचारिका सेवा, स्तन आरोग्य व माता-भ्रूण वैद्यक.',
    icon: '◉',
    services: [
      'Obstetrics',
      'Gynecology',
      'Fertility consults',
      'Breast imaging',
    ],
    head: 'Dr. Priya Nair',
    waitTime: 'Avg. new patient: 6 days',
  },
  {
    id: '4',
    name: 'Pediatrics',
    nameMr: 'बालरोग',
    slug: 'pediatrics',
    summary:
      'Family-centered care from newborn through adolescence, including urgent same-day visits.',
    summaryMr:
      'नवजात ते किशोरवयापर्यंत कुटुंब-केंद्रित सेवा; तातडीच्या दिवस-भरातील भेटीसह.',
    icon: '★',
    services: [
      'Well-child visits',
      'Asthma & allergy',
      'Behavioral health',
      'Teen health',
    ],
    head: 'Dr. Sam Rivera',
    waitTime: 'Same-day slots available',
  },
  {
    id: '5',
    name: 'Neurology',
    nameMr: 'मज्जासंस्था विकार',
    slug: 'neurology',
    summary:
      'Stroke center certification, epilepsy, movement disorders, and headache clinic.',
    summaryMr:
      'पक्षाघात केंद्र मान्यता, अपस्मार, हालचाल विकार व डोकेदुखी दवाखाना.',
    icon: '◎',
    services: [
      'Stroke care',
      'Epilepsy monitoring',
      'MS & neuroimmunology',
      'Headache program',
    ],
    head: 'Dr. Yuki Tanaka',
    waitTime: 'Avg. new patient: 7 days',
  },
  {
    id: '6',
    name: 'Emergency & Trauma',
    nameMr: 'आपत्कालीन व आघात',
    slug: 'emergency',
    summary:
      'Level II trauma center with dedicated pediatric ER and behavioral health crisis team.',
    summaryMr:
      'स्तर II आघात केंद्र; वेगळे बाल आपत्कालीन व वर्तन आरोग्य संकट पथक.',
    icon: '⚡',
    services: [
      '24/7 emergency',
      'Trauma surgery',
      'Rapid imaging',
      'Behavioral crisis',
    ],
    head: 'Dr. Omar Haddad',
    waitTime: 'Walk-in; triage on arrival',
  },
]

export const doctors: Doctor[] = [
  {
    id: 'd1',
    name: 'Elena Marquez, MD',
    title: 'Chief of Cardiology',
    titleMr: 'हृदयरोग विभाग प्रमुख',
    departmentId: '1',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
    languages: ['English', 'Spanish'],
    nextAvailable: 'Wed, May 7',
    bio: 'Board-certified interventional cardiologist with a focus on structural heart disease.',
    bioMr: 'संरचनात्मक हृदयरोगावर भर असलेले प्रमाणित हस्तक्षेप करणारे हृदयरोग तज्ज्ञ.',
  },
  {
    id: 'd2',
    name: 'James Okonkwo, MD',
    title: 'Orthopedic Surgeon',
    titleMr: 'अस्थिविकार शल्यचिकित्सक',
    departmentId: '2',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
    languages: ['English'],
    nextAvailable: 'Tue, May 6',
    bio: 'Hip and knee replacement specialist; directs our enhanced recovery program.',
    bioMr: 'नितंब व गुडघा प्रतिस्थापन तज्ज्ञ; सुधारित पुनर्प्राप्ती कार्यक्रमाचे नेतृत्व.',
  },
  {
    id: 'd3',
    name: 'Priya Nair, MD',
    title: 'OB/GYN — Maternal-Fetal Medicine',
    titleMr: 'प्रसूती/स्त्रीरोग — माता-भ्रूण वैद्यक',
    departmentId: '3',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop',
    languages: ['English', 'Malayalam'],
    nextAvailable: 'Mon, May 5',
    bio: 'High-risk pregnancy care with collaborative planning for complex deliveries.',
    bioMr: 'जटिल प्रसूतीसाठी सहयोगी नियोजनासह उच्च जोखीम गरोदरपणा काळजी.',
  },
  {
    id: 'd4',
    name: 'Sam Rivera, MD',
    title: 'Pediatrician',
    titleMr: 'बालरोग तज्ज्ञ',
    departmentId: '4',
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop',
    languages: ['English', 'Spanish'],
    nextAvailable: 'Today (urgent)',
    bio: 'Advocate for vaccine education and adolescent mental health screening.',
    bioMr: 'लस शिक्षण व किशोरवयीन मानसिक आरोग्य तपासणीचे समर्थक.',
  },
  {
    id: 'd5',
    name: 'Yuki Tanaka, MD, PhD',
    title: 'Neurologist',
    titleMr: 'मज्जासंस्था तज्ज्ञ',
    departmentId: '5',
    photo: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop',
    languages: ['English', 'Japanese'],
    nextAvailable: 'Thu, May 8',
    bio: 'Epilepsy specialist; leads our long-term monitoring unit.',
    bioMr: 'अपस्मार तज्ज्ञ; दीर्घकालीन देखरेख विभागाचे प्रमुख.',
  },
  {
    id: 'd6',
    name: 'Omar Haddad, MD',
    title: 'Emergency Medicine',
    titleMr: 'आपत्कालीन वैद्यक',
    departmentId: '6',
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop',
    languages: ['English', 'Arabic'],
    nextAvailable: 'On duty — ER',
    bio: 'Trauma medical director; focuses on airway management and disaster readiness.',
    bioMr: 'आघात वैद्यकीय संचालक; वायुमार्ग व्यवस्थापन व आपत्ती तयारीवर भर.',
  },
  {
    id: 'd7',
    name: 'Amelia Chen, PA-C',
    title: 'Family Medicine',
    titleMr: 'कुटुंब वैद्यक',
    departmentId: '4',
    photo: 'https://images.unsplash.com/photo-1651008376814-b90baee60c1f?w=400&h=400&fit=crop',
    languages: ['English', 'Mandarin'],
    nextAvailable: 'Fri, May 9',
    bio: 'Chronic disease management and preventive care for all ages.',
    bioMr: 'दीर्घकालीन आजार व्यवस्थापन व सर्व वयोगटांसाठी प्रतिबंधात्मक काळजी.',
  },
  {
    id: 'd8',
    name: 'Marcus Webb, MD',
    title: 'Sports Medicine',
    titleMr: 'क्रीडा वैद्यक',
    departmentId: '2',
    photo: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&h=400&fit=crop',
    languages: ['English'],
    nextAvailable: 'Sat, May 10',
    bio: 'Former team physician; ultrasound-guided injections and return-to-play protocols.',
    bioMr: 'माजी संघ वैद्यक; अल्ट्रासाउंड मार्गदर्शित इंजेक्शन व खेळात परतण्याचे प्रोटोकॉल.',
  },
]

export const newsItems: NewsItem[] = [
  {
    id: 'n1',
    title: 'New outpatient cardiac rehab wing opens June 1',
    titleMr: 'नवीन बाह्य रुग्ण हृदय पुनर्वसन विभाग १ जूनपासून',
    date: '2026-04-28',
    excerpt:
      'Expanded monitoring and supervised exercise with evening hours for working patients.',
    excerptMr:
      'नोकरी करणाऱ्या रुग्णांसाठी संध्याकाळच्या वेळेत विस्तृत देखरेख व पर्यवेक्षित व्यायाम.',
    category: 'Campus news',
    categoryMr: 'रुग्णालय बातम्या',
  },
  {
    id: 'n2',
    title: 'Flu and COVID vaccines: walk-in Saturdays',
    titleMr: 'फ्लू व कोविड लस: शनिवारी थेट भेट',
    date: '2026-04-15',
    excerpt:
      'No appointment needed 9 a.m.–2 p.m. at the main lobby clinic through summer.',
    excerptMr:
      'उन्हाळ्यात मुख्य प्रांगण दवाखान्यात सकाळी ९ ते दुपारी २ वाजेपर्यंत नोंदणी नको.',
    category: 'Community',
    categoryMr: 'समुदाय',
  },
  {
    id: 'n3',
    title: 'Telehealth now available for follow-up neurology visits',
    titleMr: 'पाठपुरावा मज्जासंस्था भेटींसाठी दूरचिकित्सा उपलब्ध',
    date: '2026-04-02',
    excerpt:
      'Eligible patients can meet their neurologist securely from home when clinically appropriate.',
    excerptMr:
      'पात्र रुग्ण क्लिनिकदृष्ट्या योग्य असल्यास घरून सुरक्षितपणे मज्जासंस्था तज्ज्ञांशी संवाद साधू शकतात.',
    category: 'Digital health',
    categoryMr: 'डिजिटल आरोग्य',
  },
]

export function getDepartmentBySlug(slug: string): Department | undefined {
  return departments.find((d) => d.slug === slug)
}

export function getDoctorById(id: string): Doctor | undefined {
  return doctors.find((d) => d.id === id)
}

export function getDepartmentName(id: string, locale: 'en' | 'mr' = 'en'): string {
  const d = departments.find((x) => x.id === id)
  if (!d) return locale === 'mr' ? 'सामान्य' : 'General'
  return locale === 'mr' ? d.nameMr : d.name
}

export function getDepartmentCopy(d: Department, locale: 'en' | 'mr'): { name: string; summary: string } {
  return locale === 'mr' ? { name: d.nameMr, summary: d.summaryMr } : { name: d.name, summary: d.summary }
}

export function getDepartmentSlug(id: string): string | undefined {
  return departments.find((d) => d.id === id)?.slug
}
