// Occasion definitions
export const occasions = [
  {
    id: 'corporate',
    name: 'Corporate Event',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80',
    path: '/occasion/corporate',
  },
  {
    id: 'achievement',
    name: 'Achievement Party',
    image: 'https://plus.unsplash.com/premium_photo-1661883982941-50af7720a6ff?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    path: '/occasion/achievement',
  },
  {
    id: 'social-gathering',
    name: 'Social Gathering',
    image: 'https://images.unsplash.com/photo-1530023367847-a683933f4172?auto=format&fit=crop&q=80',
    path: '/occasion/social-gathering',
  },
  {
    id: 'birthday',
    name: 'Birthday Party',
    image: 'https://plus.unsplash.com/premium_photo-1692880429643-c0f3c9489046?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    path: '/occasion/birthday',
  },
  {
    id: 'engagement',
    name: 'Engagement',
    image: 'https://images.unsplash.com/photo-1511253819057-5408d4d70465?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    path: '/occasion/engagement',
  },
  {
    id: 'wedding',
    name: 'Wedding',
    image: 'https://images.unsplash.com/photo-1505944357431-27579db47558?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    path: '/occasion/wedding',
  },
  {
    id: 'reception',
    name: 'Reception',
    image: 'https://images.unsplash.com/photo-1712314947761-a8d718bd8c32?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    path: '/occasion/reception',
  },
  {
    id: 'anniversary',
    name: 'Anniversary',
    image: 'https://plus.unsplash.com/premium_photo-1710699924860-4973b4f85f3e?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    path: '/occasion/anniversary',
  },
  {
    id: 'get-together',
    name: 'Get-Together',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGdldCUyMHRvZ2V0aGVyJTIwcGFydHl8ZW58MHwwfDB8fHww',
    path: '/occasion/get-together',
  },
  {
    id: 'house-party',
    name: 'House Party',
    image: 'https://plus.unsplash.com/premium_photo-1663012971986-ca9c8a0c832c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    path: '/occasion/house-party',
  },
  {
    id: 'dj-party',
    name: 'DJ Party',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    path: '/occasion/dj-party',
  },
]

// Occasion → category mapping
export const occasionCategories = {
  corporate: ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','event-locations'],
  achievement: ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','sweet-vendors','flower-vendors','singers-orchestras-bands','event-locations'],
  'social-gathering': ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','flower-vendors','singers-orchestras-bands','event-locations','makeup-artists'],
  birthday: ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','sweet-vendors','flower-vendors','singers-orchestras-bands','attire-renting','attire-buying','event-locations','makeup-artists'],
  engagement: ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','sweet-vendors','flower-vendors','singers-orchestras-bands','attire-renting','attire-buying','event-locations','makeup-artists','priest-rituals','gold-jewellery','artificial-jewellery'],
  wedding: ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','sweet-vendors','flower-vendors','singers-orchestras-bands','attire-renting','attire-buying','event-locations','makeup-artists','priest-rituals','gold-jewellery','artificial-jewellery'],
  reception: ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','sweet-vendors','flower-vendors','singers-orchestras-bands','attire-renting','attire-buying','event-locations','makeup-artists','priest-rituals','gold-jewellery','artificial-jewellery'],
  anniversary: ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','sweet-vendors','flower-vendors','singers-orchestras-bands','attire-renting','attire-buying','event-locations','makeup-artists','priest-rituals','gold-jewellery','artificial-jewellery'],
  'get-together': ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','sweet-vendors','flower-vendors','singers-orchestras-bands','event-locations','makeup-artists'],
  'house-party': ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','sweet-vendors','flower-vendors','singers-orchestras-bands'],
  'dj-party': ['invitation-cards','tent-vendors','event-decorators','caterers','photographers-videographers','security-guards','singers-orchestras-bands','event-locations'],
}

// Category display names
export const categoryDisplayNames = {
  'invitation-cards': 'Invitation Card Vendors',
  'tent-vendors': 'Tent Vendors',
  'event-decorators': 'Event Decorators',
  'caterers': 'Caterers',
  'photographers-videographers': 'Photographers and Videographers',
  'security-guards': 'Security Guards',
  'sweet-vendors': 'Sweet Vendors',
  'flower-vendors': 'Flower Vendors',
  'singers-orchestras-bands': 'Singers / Orchestra / Instrumentalists / Bands',
  'attire-renting': 'Attire Renting Shops',
  'attire-buying': 'Attire Buying Shops',
  'event-locations': 'Event Locations and Venues Selection',
  'makeup-artists': 'Makeup Artists Booking',
  'priest-rituals': 'Priest for Sacred Rituals',
  'gold-jewellery': 'Gold Jewellery Shops',
  'artificial-jewellery': 'Artificial Jewellery Shops',
}

// Category icons (emoji)
export const categoryIcons = {
  'invitation-cards': '📬',
  'tent-vendors': '⛺',
  'event-decorators': '🎀',
  'caterers': '🍽️',
  'photographers-videographers': '📸',
  'security-guards': '🔒',
  'sweet-vendors': '🍬',
  'flower-vendors': '💐',
  'singers-orchestras-bands': '🎵',
  'attire-renting': '👗',
  'attire-buying': '🛍️',
  'event-locations': '📍',
  'makeup-artists': '💄',
  'priest-rituals': '🙏',
  'gold-jewellery': '💍',
  'artificial-jewellery': '✨',
}
