export type IconName = 'arrow' | 'chevron' | 'heart' | 'home' | 'sun' | 'moon' | 'check' | 'phone' | 'plus' | 'menu' | 'close';

export const groups = [
  { title: 'Our services', path: 'our-services', items: ['End of life care at home', 'Disability care agency', 'Elder care agency', 'Overnight support', 'Recovery care', 'Personal care assistants', 'Jewish care'] },
  { title: 'Conditions we care for', path: 'conditions', items: ['Mental health care', 'Cancer care', 'Dementia care', "Alzheimer’s care", 'Injury care options', 'Spinal injury home care', "Parkinson’s disease home care"] },
  { title: 'Locations', path: 'locations', items: ['London home care locations', 'Home care in Finchley'] },
  { title: 'About us', path: 'about-us', items: ['Our story', 'Care guide', 'FAQs', 'Costs', 'Request a brochure', 'Get Matt on Radio'] },
];

export const slug = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

export const services = [
  { title: 'Visiting care', text: 'A friendly face and a helping hand, whenever you need us.', icon: 'sun' as const, path: 'our-services', label: 'Care that fits your day' },
  { title: 'Live-in care', text: 'Round-the-clock reassurance, in the place you call home.', icon: 'home' as const, path: 'live-in-care', label: 'Always by your side' },
  { title: 'Specialist care', text: 'Thoughtful, tailored support for life’s more complex needs.', icon: 'heart' as const, path: 'conditions', label: 'Understanding you' },
  { title: 'Overnight care', text: 'Rest easy knowing someone is there, through the night.', icon: 'moon' as const, path: 'overnight-support', label: 'Peace of mind, all night' },
];

export const resources = [
  { title: 'Finding the right care', category: 'THE CARE GUIDE', text: 'A reassuring place to start when you’re exploring care for someone you love.', path: 'care-guide' },
  { title: 'Let’s talk about care costs', category: 'CLEAR, SIMPLE ADVICE', text: 'Understand what shapes the cost of care and the questions worth asking.', path: 'costs' },
  { title: 'Your questions, answered', category: 'HERE TO REASSURE YOU', text: 'Clear, thoughtful answers to help you feel more confident about care at home.', path: 'faqs' },
];

export const faqs = [
  ['How do we get started?', 'Start with a no-obligation conversation about what matters to you. We can then discuss an assessment, your preferences and a personalised support plan.'],
  ['Can care change as our needs change?', 'Yes. A care plan should be reviewed regularly with you and, where appropriate, your family and healthcare professionals. Tell us when your circumstances change.'],
  ['How much does home care cost?', 'Costs depend on the type of support, visit duration, location and frequency. Ask for an individual written quote before agreeing to a care arrangement.'],
  ['Can you support someone living with dementia?', 'Our proposed dementia support focuses on familiar routines, meaningful activities and a person-centred plan. Discuss specific requirements with the team before arranging care.'],
];

export const btn = 'inline-flex min-h-12 items-center justify-center gap-5 rounded-full bg-[#274c3c] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#173728] focus-visible:ring-2 focus-visible:ring-[#b65b45] focus-visible:ring-offset-4';

export const photos = {
  home: ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAACBJREFUeNpiYGBgAQD/AP///3/wD//G1TgAAAABJRU5CKkJvb2w=', 'A carer and an older woman sharing a happy moment at home'],
  kitchen: ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAACBJREFUeNpiYGBgAQD/AP///3/wD//G1TgAAAABJRU5CKkJvb2w=', 'An older man and his carer preparing fresh vegetables together'],
  garden: ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAACBJREFUeNpiYGBgAQD/AP///3/wD//G1TgAAAABJRU5CKkJvb2w=', 'An older woman enjoying a garden walk with her carer'],
  memories: ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAACBJREFUeNpiYGBgAQD/AP///3/wD//G1TgAAAABJRU5CKkJvb2w=', 'Looking through family photographs together over a cup of tea'],
  woodland: ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAACBJREFUeNpiYGBgAQD/AP///3/wD//G1TgAAAABJRU5CKkJvb2w=', 'Sunlight falling through a peaceful green woodland'],
  interior: ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAACBJREFUeNpiYGBgAQD/AP///3/wD//G1TgAAAABJRU5CKkJvb2w=', 'A light-filled, welcoming home interior'],
  flowers: ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAACBJREFUeNpiYGBgAQD/AP///3/wD//G1TgAAAABJRU5CKkJvb2w=', 'Flowers bringing a gentle touch of colour to the day'],
  london: ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAACBJREFUeNpiYGBgAQD/AP///3/wD//G1TgAAAABJRU5CKkJvb2w=', 'A view across London and its familiar landmarks'],
  planning: ['data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAACBJREFUeNpiYGBgAQD/AP///3/wD//G1TgAAAABJRU5CKkJvb2w=', 'Writing down thoughts and plans in a notebook'],
} as const;

export type PhotoKey = keyof typeof photos;

export const pagePhotos: Record<string, PhotoKey> = {
  'our-services': 'kitchen', conditions: 'memories', 'about-us': 'garden', 'our-story': 'kitchen',
  'end-of-life-care-at-home': 'flowers', 'disability-care-agency': 'garden', 'elder-care-agency': 'home',
  'overnight-support': 'interior', 'recovery-care': 'garden', 'personal-care-assistants': 'kitchen',
  'jewish-care': 'memories', 'mental-health-care': 'woodland', 'cancer-care': 'flowers',
  'dementia-care': 'memories', 'alzheimers-care': 'home', 'injury-care-options': 'garden',
  'spinal-injury-home-care': 'interior', 'parkinsons-disease-home-care': 'kitchen',
  'domiciliary-care': 'kitchen', 'live-in-care': 'interior', locations: 'london',
  'london-home-care-locations': 'london', 'home-care-in-finchley': 'garden',
  'care-guide': 'planning', costs: 'planning', faqs: 'flowers', 'contact-us': 'garden',
  'request-a-brochure': 'planning', 'get-matt-on-radio': 'memories',
};

export const details: Record<string, [string, string, string]> = {
  'end-of-life-care-at-home': ['End of life care at home', 'Comfort, dignity and familiar surroundings.', 'Sensitive support for you and those closest to you, working alongside your healthcare team to respect your wishes at every stage.'],
  'disability-care-agency': ['Disability care', 'Your independence. Your possibilities.', 'Practical, person-centred assistance that respects your choices and helps you enjoy everyday life in your own way.'],
  'elder-care-agency': ['Elderly care', 'A helping hand for a fuller life.', 'From a little companionship to daily personal care, explore reassuring support that adapts with you.'],
  'overnight-support': ['Overnight care', 'A restful night. A reassuring presence.', 'Explore sleeping-night or waking-night support for personal routines, mobility and reassurance after dark.'],
  'recovery-care': ['Recovery care', 'A little support on the road to recovery.', 'Short-term help after illness, surgery or a hospital stay, shaped around your discharge advice and recovery goals.'],
  'personal-care-assistants': ['Personal care assistants', 'Everyday care, with dignity at its heart.', 'Discreet assistance with washing, dressing, mobility and daily routines, always guided by your preferences.'],
  'jewish-care': ['Jewish care', 'Care that understands your traditions.', 'A personalised approach that respects Jewish customs, dietary preferences, festivals and the things that make home yours.'],
  'mental-health-care': ['Mental health care', 'Understanding starts with listening.', 'Consistent, compassionate support with daily structure and wellbeing, alongside advice from your mental health professionals.'],
  'cancer-care': ['Cancer care', 'Support through the difficult days.', 'Flexible help at home during treatment and recovery, from everyday practical tasks to a comforting conversation.'],
  'dementia-care': ['Dementia care', 'Familiar moments. Meaningful connections.', 'Patient, person-centred support built around familiar routines, personal history and a reassuring home environment.'],
  'alzheimers-care': ["Alzheimer’s care", "Seeing the person, not the condition.", 'Thoughtful help with everyday routines and meaningful activities that places individual preferences at the centre.'],
  'injury-care-options': ['Injury care options', 'Looking forward, at your own pace.', 'Flexible practical support during recovery from injury, shaped with you and your rehabilitation professionals.'],
  'spinal-injury-home-care': ['Spinal injury home care', 'More independence, on your terms.', 'Individual support for everyday tasks, mobility and personal care, coordinated with your clinical care plan.'],
  'parkinsons-disease-home-care': ["Parkinson’s care", 'The right support, as life changes.', 'A flexible approach to daily routines, mobility and personal care that responds to the way you feel each day.'],
  'domiciliary-care': ['Domiciliary care', 'Your home. Your routine. Our support.', 'Personalised visiting care that helps you stay independent, from a short daily visit to more regular assistance.'],
  'live-in-care': ['Live-in care', 'Life at home, with someone by your side.', 'A dedicated live-in care arrangement offers continuity, companionship and practical support in familiar surroundings.'],
};