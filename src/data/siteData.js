import machineShop from '../../photos/foundry division and machine shop division.jpeg'
import foundryEntry from '../../photos/foundry entry.jpeg'
import fireSystem from '../../photos/fire system.jpeg'
import office from '../../photos/office.jpeg'
import roads from '../../photos/In side roads.jpeg'
import outside from '../../photos/out side area.jpeg'
import parking from '../../photos/car parking.jpeg'

export const companyPhotos = {
  machineShop,
  foundryEntry,
  fireSystem,
  office,
  roads,
  outside,
  parking,
}

export const products = [
  { title: 'CI Castings', subtitle: 'Cast iron', grades: ['CI-FG-260'] },
  { title: 'SGI Castings', subtitle: 'Spheroidal graphite iron', grades: ['SG-450/10', 'SG-450/12', 'SG-500-7', 'SG-550/6'] },
  { title: 'Custom Metal Components', subtitle: 'Enquiry-led requirements', grades: [] },
]

export const facilities = [
  { title: 'Shot Blasting Machine', detail: 'Shot blasting equipment shown in the factory collage.', image: companyPhotos.machineShop, crop: 'top-left', alt: 'Shot blasting machine inside the Trident Metallics production facility' },
  { title: 'Machining Production Line', detail: 'Production equipment and parts on the machine shop floor.', image: companyPhotos.machineShop, crop: 'top-right', alt: 'Machining production line inside the Trident Metallics facility' },
  { title: 'Industrial Manufacturing Facility', detail: 'Interior view of the manufacturing floor.', image: companyPhotos.machineShop, crop: 'bottom-left', alt: 'Interior view across the industrial manufacturing facility' },
  { title: 'Robotic Automation Line', detail: 'Robotic equipment within the production area.', image: companyPhotos.machineShop, crop: 'bottom-right', alt: 'Robotic automation equipment on the production line' },
]

export const galleryItems = [
  { label: 'Foundry entrance', category: 'Infrastructure', image: companyPhotos.foundryEntry, alt: 'Trident Metallics facility entrance' },
  { label: 'Office area', category: 'Infrastructure', image: companyPhotos.office, alt: 'Trident Metallics office building' },
  { label: 'Fire safety system', category: 'Facilities', image: companyPhotos.fireSystem, alt: 'Facility fire safety pumps and pipework' },
  { label: 'Internal roads', category: 'Infrastructure', image: companyPhotos.roads, alt: 'Internal roads across the facility grounds' },
  { label: 'Outdoor area', category: 'Infrastructure', image: companyPhotos.outside, alt: 'Outdoor grounds at the facility' },
  { label: 'Parking area', category: 'Infrastructure', image: companyPhotos.parking, alt: 'Parking area at the facility' },
]

export const company = {
  address: ['GAT No. 598/2, A/P Rui', 'District Kolhapur', 'Maharashtra 416116', 'India'],
  emails: ['tridentmetallic@gmail.com', 'tridentmetalic.tm@gmail.com'],
  phones: ['+91 98224 12364', '+91 75229 92249', '+91 88888 78477', '+91 94220 49473'],
  whatsapp: '919822412364',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=GAT+No+598%2F2%2C+Rui%2C+Kolhapur%2C+Maharashtra+416116',
}
