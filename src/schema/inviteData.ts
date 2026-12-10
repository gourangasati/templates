/**
 * Single contract between the website (input collector) and any invite template.
 * Templates receive exactly one prop: `data: InviteData`.
 */
export interface Person {
  firstName: string
  fullName: string
  /** e.g. "Suresh Verma & Anita Verma" */
  parents: string
  /** URL or data-URL. Optional: a illustrated placeholder is shown if empty. */
  photo?: string
}

export interface FamilyMember {
  side: 'groom' | 'bride'
  /** e.g. "Father of the Groom" */
  role: string
  name: string
  photo?: string
}

export interface LoveStoryItem {
  /** Short label shown inside the arch, e.g. "2019" */
  year: string
  title: string
  text: string
}

export interface InviteEvent {
  title: string
  /** ISO date: YYYY-MM-DD */
  date: string
  /** Display time, e.g. "7:00 PM" */
  time: string
  venueName: string
  dressCode?: string
}

export interface Venue {
  name: string
  /** e.g. "Mehendi & Sangeet" */
  celebrations: string
  address: string
  /** Free text used to centre the embedded map */
  mapQuery: string
  /** Optional direct Google Maps link for "Get Directions" */
  mapLink?: string
}

export interface GalleryItem {
  caption: string
  src?: string
}

export interface Wish {
  author: string
  message: string
}

export interface Contact {
  name: string
  role: string
  phone: string
}

export interface InviteData {
  /** Opening line, e.g. "Shree Ganeshay Namah" */
  blessing: string
  groom: Person
  bride: Person
  /** ISO datetime of the main ceremony; drives countdown + "Save the date" */
  weddingDate: string
  invitationText: string
  loveStory: LoveStoryItem[]
  family: FamilyMember[]
  events: InviteEvent[]
  venues: Venue[]
  gallery: GalleryItem[]
  wishes: Wish[]
  contacts: Contact[]
  rsvp: { enabled: boolean; heading: string }
  music?: { src: string; title?: string }
  /** Optional replacement for the bundled palace artwork (transparent PNG/WebP, ~2:1). */
  images?: { palace?: string }
  theme?: { primary: string; accent: string }
}

export const defaultInviteData: InviteData = {
  blessing: 'Shree Ganeshay Namah',
  groom: { firstName: 'Rahul', fullName: 'Rahul Verma', parents: 'Suresh Verma & Anita Verma' },
  bride: { firstName: 'Priya', fullName: 'Priya Sharma', parents: 'Rakesh Sharma & Sunita Sharma' },
  weddingDate: '2027-01-24T19:00:00',
  invitationText:
    'request the honour of your presence to celebrate the union of two souls and the joining of two families.',
  loveStory: [
    { year: '2019', title: 'March 2019 · First Hello', text: 'A mutual friend’s birthday, one shared chai, and a conversation that never really ended.' },
    { year: '2021', title: 'First Trip Together', text: 'A weekend in Manali that turned into a week — neither of us wanted to come back.' },
    { year: '2025', title: 'The Proposal', text: 'Over rooftop lights in Udaipur, under fairy lights, with both families secretly watching.' },
  ],
  family: [
    { side: 'groom', role: 'Father of the Groom', name: 'Suresh Verma' },
    { side: 'groom', role: 'Mother of the Groom', name: 'Anita Verma' },
    { side: 'groom', role: 'Brother of the Groom', name: 'Rohan Verma' },
    { side: 'bride', role: 'Father of the Bride', name: 'Rakesh Sharma' },
    { side: 'bride', role: 'Mother of the Bride', name: 'Sunita Sharma' },
    { side: 'bride', role: 'Sister of the Bride', name: 'Nisha Sharma' },
  ],
  events: [
    { title: 'Haldi', date: '2027-01-22', time: '4:00 PM', venueName: 'The Grand Lawns', dressCode: 'Green & Gold' },
    { title: 'Sangeet', date: '2027-01-23', time: '7:00 PM', venueName: 'The Grand Lawns', dressCode: 'Festive Indo-Western' },
    { title: 'Wedding', date: '2027-01-24', time: '7:00 PM', venueName: 'Sharma Residence', dressCode: 'Traditional Formal' },
    { title: 'Reception', date: '2027-01-25', time: '8:00 PM', venueName: 'The Grand Lawns', dressCode: 'Cocktail' },
  ],
  venues: [
    {
      name: 'The Grand Lawns',
      celebrations: 'Mehndi & Sangeet',
      address: 'Sector 44, Gurugram',
      mapQuery: 'The Grand Lotus Banquet & Lawn, Sector 44, Gurugram',
    },
    {
      name: 'Sharma Residence',
      celebrations: 'Haldi & Wedding',
      address: 'Model Town, New Delhi',
      mapQuery: 'Model Town, New Delhi',
    },
  ],
  gallery: [
    { caption: 'The Royal Couple' },
    { caption: 'The Palace Gate' },
    { caption: 'The Wedding Mandap' },
    { caption: 'Haldi Morning' },
    { caption: 'Lakeside Sunset' },
    { caption: 'Garden of Roses' },
    { caption: 'Evening Lights' },
  ],
  wishes: [
    { author: 'Anjali Mehta, Priya’s college friend', message: 'So happy for you both! Wishing you a lifetime of love and laughter.' },
    { author: 'Vikram Singh, Rahul’s cousin', message: 'Finally! Can’t wait to dance at your sangeet, bhai.' },
    { author: 'The Kapoor Family, Family friends', message: 'May your journey together be as beautiful as your love story.' },
  ],
  contacts: [
    { name: 'Suresh Verma', role: 'Groom’s side', phone: '+91 98765 43210' },
    { name: 'Rakesh Sharma', role: 'Bride’s side', phone: '+91 91234 56780' },
  ],
  rsvp: { enabled: true, heading: 'Will you join us?' },
  theme: { primary: '#8b0a28', accent: '#c9962e' },
}
