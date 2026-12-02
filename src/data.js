import heroArch from './images/hero-arch.jpg';
import heritage from './images/heritage.jpg';
import heroFlat from './images/hero-flat.jpg';
import craft from './images/craft.jpg';
import companion from './images/companion.jpg';
import bench from './images/bench.jpg';
import materials from './images/materials.jpg';
import swGray from './images/sw-gray.jpg';
import swBlack from './images/sw-black.jpg';
import swMahogany from './images/sw-mahogany.jpg';
import swRose from './images/sw-rose.jpg';
import swPearl from './images/sw-pearl.jpg';

export const BUSINESS = {
  name: 'Burleson Monuments',
  legal: 'Burleson Monument Design & Mfg., Inc.',
  est: 1970,
  street: '216 East Ellison St.',
  city: 'Burleson, TX 76028',
  local: '817-295-2662',
  tollFree: '1-800-863-2662',
  email: 'info@burlesonmonuments.com',
};

export const IMG = { heroArch, heroFlat, heritage, craft, companion, bench, materials };

export const GRANITES = [
  { id: 'georgia-gray', name: 'Classic Georgia Gray', short: 'Georgia Gray', tone: '#b9bdc2', shade: '#8f949a', img: swGray,
    desc: 'Fine-grained light silver-grey mineral balance.',
    long: 'A fine-grained, light silver-grey granite with an even mineral balance. It reads calmly in natural light and suits both polished and rock-pitched finishes.',
    finishes: ['Polished', 'Honed', 'Rock-pitched'] },
  { id: 'midnight-black', name: 'Midnight Black', short: 'Midnight Black', tone: '#262b31', shade: '#10141a', img: swBlack,
    desc: 'Dense obsidian polish suited to fine hand-etching.',
    long: 'A dense, obsidian-dark granite whose polished surface is well suited to fine hand-etching and crisp lettering.',
    finishes: ['Polished', 'Honed'] },
  { id: 'texas-mahogany', name: 'Warm Texas Mahogany', short: 'Texas Mahogany', tone: '#7b4a40', shade: '#573027', img: swMahogany,
    desc: 'Deep plum-russet veining with warm mineral flecks.',
    long: 'A warm granite with deep plum-russet tones and mineral flecks, often paired with grey or black for contrast.',
    finishes: ['Polished', 'Honed', 'Rock-pitched'] },
  { id: 'morning-rose', name: 'Morning Rose', short: 'Morning Rose', tone: '#c4968a', shade: '#a47468', img: swRose,
    desc: 'Soft warm-blush crystalline structure.',
    long: 'A soft, warm-blush granite with a crystalline structure that catches the light gently.',
    finishes: ['Polished', 'Honed'] },
  { id: 'blue-gray-pearl', name: 'Blue-Gray Pearl', short: 'Blue-Gray Pearl', tone: '#6b7886', shade: '#4a5663', img: swPearl,
    desc: 'Cool slate undertone with subtle quartz shimmer.',
    long: 'A cool, slate-toned granite with a subtle quartz shimmer and a quietly reflective polish.',
    finishes: ['Polished', 'Honed', 'Rock-pitched'] },
];

export const FINISHES = [
  { name: 'Polished', desc: 'A mirror-smooth face that brings out the full depth of the stone’s colour and sharpens lettering.' },
  { name: 'Honed', desc: 'A soft, matte surface with a quiet, velvety character and no reflective glare.' },
  { name: 'Steeled margin', desc: 'A finely textured border that frames a polished face.' },
  { name: 'Rock-pitched', desc: 'A natural, hand-split edge that gives the stone its sculptural presence.' },
];

export const MEMORIALS = [
  { slug: 'single-monuments', no: '01', name: 'Single Monuments', tag: 'Upright Individual Tributes', kind: 'single',
    blurb: 'Timeless upright granite tablets and sculpted silhouettes designed to honor an individual life with grace, clarity, and enduring proportion.',
    profiles: ['Serpentine, oval, or architectural flat top'], profileShort: 'Serpentine, oval, or architectural flat top',
    finish: 'Polished face with steeled or rock-pitched margins', setting: 'Matching reinforced granite base & concrete foundation',
    image: 'heroFlat', imageAlt: 'A pale granite upright monument with carved scrollwork beneath live oaks' },
  { slug: 'companion-monuments', no: '02', name: 'Companion Monuments', tag: 'Shared Family Legacy', kind: 'companion',
    blurb: 'Wide upright monuments that give two names, shared dates, and a common design a single, balanced setting.',
    profiles: ['Pitched-top tablet', 'Serpentine or oval top', 'Architectural flat top'], profileShort: 'Pitched, serpentine, or flat-top tablet',
    finish: 'Polished panels with rock-pitched or steeled margins', setting: 'Granite base with reinforced foundation',
    image: 'companion', imageAlt: 'A dual-panel granite companion monument on a pitched base in a green cemetery lawn' },
  { slug: 'slant-markers', no: '03', name: 'Slant Markers', tag: 'Angled Architectural Presence', kind: 'slant',
    blurb: 'Low, angled granite markers that present lettering and design at a readable slope while keeping a quiet profile on the grounds.',
    profiles: ['Angled face on a low base'], profileShort: 'Angled face on a low base',
    finish: 'Polished face with a natural or steeled border', setting: 'Set level on a prepared foundation',
    image: 'materials', imageAlt: 'Polished and honed granite samples in grey, black and mahogany' },
  { slug: 'cremation-memorials', no: '04', name: 'Cremation Memorials', tag: 'Permanent Places of Reflection', kind: 'cremation',
    blurb: 'Compact granite memorials that give a cremation a lasting, personal place of remembrance, from a single marker to a family design.',
    profiles: ['Compact tablet', 'Low marker'], profileShort: 'Compact tablet or low marker',
    finish: 'Polished or honed face', setting: 'Set according to your cemetery’s guidelines',
    image: 'heroFlat', imageAlt: 'A granite memorial standing among old trees on quiet cemetery grounds' },
  { slug: 'memorial-benches', no: '05', name: 'Memorial Benches', tag: 'Sculpted Seating in Natural Stone', kind: 'bench',
    blurb: 'Granite benches that offer a place to sit and remember, pairing solid stone supports with a smooth seat and a personal inscription.',
    profiles: ['Curved garden bench', 'Straight bench'], profileShort: 'Curved or straight bench',
    finish: 'Polished inscription panel with pitched granite supports', setting: 'Placed on a prepared base in garden or cemetery grounds',
    image: 'bench', imageAlt: 'A curved granite memorial bench with a mahogany seat beside a garden path' },
];

export const GALLERY = [
  { id: 'companion', cat: 'Monuments', title: 'Dual-Panel Companion Monument', text: 'Balanced horizontal tablet with a pitched granite base in natural light.', image: 'companion', alt: 'Dual-panel granite companion monument on a pitched base in a green cemetery lawn', ratio: '4/2.5' },
  { id: 'bench', cat: 'Benches', title: 'Curved Garden Memorial Bench', text: 'Warm mahogany polished seat paired with solid pitched granite supports.', image: 'bench', alt: 'A person seated on a curved granite memorial bench beside a garden path', ratio: '4/3' },
  { id: 'materials', cat: 'Materials', title: 'Monumental Granite Study', text: 'Polished and honed mineral surfaces comparing grey, black, and mahogany grain.', image: 'materials', alt: 'Four granite samples in grey, black and mahogany on a wooden workbench', ratio: '1/1' },
  { id: 'classic', cat: 'Monuments', title: 'Classic Georgia Gray, Sculpted Serpentine Top', text: 'A pale upright tablet with carved scrollwork, set among live oaks.', image: 'heroFlat', alt: 'A pale granite upright monument with carved scrollwork beneath live oaks', ratio: '5/4' },
  { id: 'relief', cat: 'Materials', title: 'Hand-Finished Oak Leaf & Acorn Relief', text: 'Botanical relief carved by hand in the studio.', image: 'craft', alt: 'A craftsman’s hands finishing an oak leaf and acorn relief on a block of granite', ratio: '3/2' },
  { id: 'grounds', cat: 'Monuments', title: 'Quiet Grounds & Enduring Family Stones', text: 'Cemetery grounds under mature trees.', image: 'heritage', alt: 'Sunlit cemetery grounds with old trees and family stones', ratio: '4/3' },
];

export const FAQS = [
  { cat: 'Design', q: 'Where do we begin?', a: 'With a conversation. Share your details through the consultation form or call us, and we will arrange an in-person or telephone design consultation. There is no obligation.' },
  { cat: 'Design', q: 'Can we personalise the lettering and emblems?', a: 'Yes. Our designers balance classical serif inscriptions, meaningful emblems, and family dates in full-scale proofs before any stone is cut.' },
  { cat: 'Granite', q: 'Which granite colors are available?', a: 'We show Classic Georgia Gray, Midnight Black, Warm Texas Mahogany, Morning Rose, and Blue-Gray Pearl on our Granite Colors page, each in a range of finishes. Ask us about other stone.' },
  { cat: 'Granite', q: 'Can we see the stone in person?', a: 'Yes. You may see every stone in our yard in natural daylight before selecting a final finish or proportion. Our display yard is at 216 East Ellison St., Burleson, TX 76028.' },
  { cat: 'Proofs', q: 'Will we see a design before the stone is carved?', a: 'Yes. Detailed scale design drawings are reviewed with your family before any stone is carved.' },
  { cat: 'Cemetery', q: 'Do you work with our cemetery’s requirements?', a: 'We coordinate directly with cemetery officials on guidelines and foundation setting. Tell us the cemetery name in the form and we will take it from there.' },
  { cat: 'Ordering', q: 'Is there pressure to decide quickly?', a: 'No. Our consultations are unhurried and conducted without pressure or rush, whether you are planning ahead or honoring someone recently lost.' },
  { cat: 'Installation', q: 'How is the memorial installed?', a: 'Our craftsmen finish the stone and set it with careful level setting on site, on a reinforced granite base and concrete foundation where the memorial calls for it.' },
  { cat: 'Ordering', q: 'How long does a memorial take, and what does it cost?', a: 'Timing and cost depend on the design, the granite, and your cemetery’s requirements. Please call us on 817-295-2662 or 1-800-863-2662 and we will talk it through.' },
];

export const STORY_STEPS = [
  { n: 'I.', t: 'Stone Selection', d: 'Every block of monumental granite is chosen for uniform mineral structure, rich natural color, and lasting resilience across generations.' },
  { n: 'II.', t: 'Custom Layout & Typography', d: 'Memorial designers balance classical serif inscriptions, meaningful emblems, and family dates in full-scale proofs before any stone is cut.' },
  { n: 'III.', t: 'Deep Carving & Setting', d: 'Skilled craftsmen execute deep V-cut carving, sculptural relief, and hand-finishing, followed by careful level setting on site.' },
];
