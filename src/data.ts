export const groups = [
  { title: 'Our services', path: 'our-services', items: ['End of life care at home', 'Disability care agency', 'Elder care agency', 'Overnight support', 'Recovery care', 'Personal care assistants', 'Jewish care'] },
  { title: 'Conditions we care for', path: 'conditions', items: ['Mental health care', 'Cancer care', 'Dementia care', "Alzheimer's care", 'Injury care options', 'Spinal injury home care', "Parkinson's disease home care"] },
  { title: 'Locations', path: 'locations', items: ['London home care locations', 'Home care in Finchley'] },
  { title: 'About us', path: 'about-us', items: ['Our story', 'Care guide', 'FAQs', 'Costs', 'Request a brochure', 'Get Matt on Radio'] },
]

export const slug = (s: string) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')

export const details: Record<string, [string, string, string]> = {
  'end-of-life-care-at-home': ['End of life care at home', 'Comfort, dignity and familiar surroundings.', 'Sensitive support for you and those closest to you, working alongside your healthcare team to respect your wishes at every stage.'],
  'disability-care-agency': ['Disability care', 'Your independence. Your possibilities.', 'Practical, person-centred assistance that respects your choices and helps you enjoy everyday life in your own way.'],
  'elder-care-agency': ['Elderly care', 'A helping hand for a fuller life.', 'From a little companionship to daily personal care, explore reassuring support that adapts with you.'],
}