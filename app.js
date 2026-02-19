/* ==================== DATA ==================== */

const CATEGORY_COLORS = {
  restaurant: '#2ECC71',
  cafe: '#F39C12',
  bar: '#E74C3C',
  museum: '#3498DB',
  park: '#27AE60',
  shop: '#9B59B6',
  hotel: '#E67E22',
  viewpoint: '#1ABC9C',
  nature: '#27AE60',
  experience: '#8E44AD',
  hidden_gem: '#D4AC0D'
};

const PLACE_TYPES = [
  { id: 'restaurant', label: 'Restaurant' },
  { id: 'cafe', label: 'Cafe' },
  { id: 'bar', label: 'Bar' },
  { id: 'hotel', label: 'Hotel' },
  { id: 'viewpoint', label: 'Viewpoint' },
  { id: 'nature', label: 'Nature' },
  { id: 'shop', label: 'Shopping' },
  { id: 'museum', label: 'Museum' },
  { id: 'hidden_gem', label: 'Hidden Gem' }
];

const PRICE_LEVELS = ['$', '$$', '$$$', '$$$$'];

const FRIENDS = [
  { id: 1, name: 'olagrot3', displayName: 'Ola Grot', initial: 'O' },
  { id: 2, name: 'Monika Brzywczy', displayName: 'Monika Brzywczy', initial: 'M' },
  { id: 3, name: 'mkarnow', displayName: 'Marek Karnowski', initial: 'M' },
  { id: 4, name: 'jeremyuys', displayName: 'Jeremy Uys', initial: 'J' },
  { id: 5, name: 'jeremyuys98', displayName: 'Jeremy Uys Jr', initial: 'J' },
  { id: 6, name: 'wavesight0', displayName: 'Wave Sight', initial: 'W' }
];

const PLACES = [
  {
    id: 1,
    name: 'La cave Philipe de Givenchy',
    category: 'experience',
    price: '$$',
    lat: 52.2297,
    lng: 21.0122,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop',
    description: 'An intimate wine cave offering a curated selection of French and Polish wines. The sommelier-guided tastings take you through centuries of winemaking tradition in a beautifully restored cellar beneath the Old Town.',
    recommendedBy: FRIENDS[1],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 0,
    visits: 0,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 2,
    name: 'Bulke przez Bibulke',
    category: 'restaurant',
    price: '$',
    lat: 52.2350,
    lng: 21.0088,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
    description: 'A charming bakery and deli in the heart of Warsaw. Famous for their fresh sourdough bread and creative sandwiches made with locally sourced ingredients. Perfect for a quick but satisfying lunch.',
    recommendedBy: FRIENDS[0],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 3,
    visits: 5,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 3,
    name: 'Muzeum Narodowe',
    category: 'museum',
    price: '$$',
    lat: 52.2319,
    lng: 21.0245,
    image: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=400&h=300&fit=crop',
    description: 'The National Museum houses one of the largest collections of art in Poland. From medieval artifacts to modern masterpieces, the galleries span centuries of artistic achievement.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: true,
    bookmarked: true,
    likes: 12,
    visits: 28,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 4,
    name: 'Hala Koszyki',
    category: 'restaurant',
    price: '$$',
    lat: 52.2225,
    lng: 21.0161,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
    description: 'A beautifully restored market hall from 1909, now home to artisanal food vendors, craft cocktail bars, and a vibrant social scene. The perfect spot to spend an evening exploring diverse cuisines.',
    recommendedBy: FRIENDS[2],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 8,
    visits: 15,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 5,
    name: 'Cafe Bristol',
    category: 'cafe',
    price: '$$$',
    lat: 52.2405,
    lng: 21.0182,
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400&h=300&fit=crop',
    description: 'Located in the historic Hotel Bristol, this elegant cafe has been serving Warsaw\'s finest pastries and coffee since 1901. The Art Nouveau interior is worth the visit alone.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 6,
    visits: 10,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 6,
    name: 'Bar Bambino',
    category: 'bar',
    price: '$',
    lat: 52.2183,
    lng: 21.0155,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
    description: 'A legendary milk bar (bar mleczny) that has been serving affordable, traditional Polish meals since the communist era. Try the pierogi and barszcz for an authentic local experience.',
    recommendedBy: FRIENDS[3],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 4,
    visits: 7,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 7,
    name: 'Hala Gwardii',
    category: 'restaurant',
    price: '$',
    lat: 52.2371,
    lng: 21.0043,
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&h=300&fit=crop',
    description: 'A historic guardhouse converted into a vibrant weekend food market. Local vendors serve everything from traditional Polish dishes to international street food.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 5,
    visits: 12,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 8,
    name: 'Lazienki Park',
    category: 'nature',
    price: '$',
    lat: 52.2152,
    lng: 21.0355,
    image: 'https://images.unsplash.com/photo-1585938389612-a552a28d6914?w=400&h=300&fit=crop',
    description: 'The largest park in Warsaw, featuring the stunning Palace on the Isle, peacocks roaming freely, and free Chopin concerts in summer. A true oasis in the middle of the city.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: true,
    bookmarked: true,
    likes: 20,
    visits: 45,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 9,
    name: 'POLIN Museum',
    category: 'museum',
    price: '$$',
    lat: 52.2494,
    lng: 20.9932,
    image: 'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&h=300&fit=crop',
    description: 'The Museum of the History of Polish Jews tells the thousand-year story of the Jewish community in Poland through immersive, multimedia exhibitions in a stunning modern building.',
    recommendedBy: FRIENDS[4],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 15,
    visits: 22,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 10,
    name: 'Nowy Swiat Street',
    category: 'shop',
    price: '$$',
    lat: 52.2312,
    lng: 21.0198,
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=400&h=300&fit=crop',
    description: 'One of Warsaw\'s most elegant thoroughfares, lined with boutiques, galleries, and cafes. The pedestrian-friendly section is perfect for a leisurely afternoon of shopping.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 2,
    visits: 18,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 11,
    name: 'Elektrownia Powisle',
    category: 'shop',
    price: '$$$',
    lat: 52.2385,
    lng: 21.0290,
    image: 'https://images.unsplash.com/photo-1567449303078-57ad995bd329?w=400&h=300&fit=crop',
    description: 'A former power station transformed into a trendy shopping and dining destination. The industrial architecture contrasts beautifully with the modern boutiques and restaurants inside.',
    recommendedBy: FRIENDS[5],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 7,
    visits: 14,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 12,
    name: 'Charlotte Chleb i Wino',
    category: 'cafe',
    price: '$$',
    lat: 52.2262,
    lng: 21.0033,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop',
    description: 'A beloved bakery and wine bar in Mokotow district. Their freshly baked croissants are legendary, and the evening transforms it into a cozy wine spot with excellent charcuterie.',
    recommendedBy: FRIENDS[1],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 9,
    visits: 16,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 13,
    name: 'Wedel Chocolate Lounge',
    category: 'cafe',
    price: '$$',
    lat: 52.2288,
    lng: 21.0165,
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop',
    description: 'The flagship store of Poland\'s most famous chocolate brand. Their hot chocolate is legendarily thick and rich. The ornate interior transports you to a bygone era of elegance.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 11,
    visits: 25,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 14,
    name: 'Stary Dom',
    category: 'restaurant',
    price: '$$$',
    lat: 52.2499,
    lng: 21.0090,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
    description: 'Fine Polish dining in a beautifully restored Old Town townhouse. Chef Andrzej creates modern interpretations of traditional recipes using seasonal, locally sourced ingredients.',
    recommendedBy: FRIENDS[2],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 14,
    visits: 8,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 15,
    name: 'Plan B',
    category: 'bar',
    price: '$',
    lat: 52.2342,
    lng: 21.0128,
    image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400&h=300&fit=crop',
    description: 'A popular dive bar and club on Zbawiciela Square. Known for cheap drinks, eclectic music, and a diverse crowd. The terrace overlooking the roundabout is iconic in Warsaw nightlife.',
    recommendedBy: FRIENDS[3],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 6,
    visits: 20,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 16,
    name: 'Palace of Culture',
    category: 'viewpoint',
    price: '$$',
    lat: 52.2317,
    lng: 21.0060,
    image: 'https://images.unsplash.com/photo-1519197924294-4ba991a11128?w=400&h=300&fit=crop',
    description: 'The observation deck on the 30th floor offers the best panoramic views of Warsaw. Love it or hate it, this Stalinist skyscraper is the most recognizable landmark in the city.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 18,
    visits: 35,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 17,
    name: 'Wilanow Palace',
    category: 'museum',
    price: '$$',
    lat: 52.1653,
    lng: 21.0901,
    image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=400&h=300&fit=crop',
    description: 'Often called the Polish Versailles, this Baroque royal palace features magnificent gardens, period interiors, and rotating art exhibitions. A must-see on the outskirts of Warsaw.',
    recommendedBy: FRIENDS[0],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 10,
    visits: 19,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 18,
    name: 'Praga District',
    category: 'hidden_gem',
    price: '$',
    lat: 52.2556,
    lng: 21.0410,
    image: 'https://images.unsplash.com/photo-1499678329028-101435549a4e?w=400&h=300&fit=crop',
    description: 'The artsy, bohemian side of Warsaw across the Vistula. Wander through street art galleries, vintage shops, and authentic pre-war courtyards that survived WWII.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 13,
    visits: 22,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 19,
    name: 'Vistula Boulevards',
    category: 'nature',
    price: '$',
    lat: 52.2421,
    lng: 21.0282,
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=300&fit=crop',
    description: 'The newly renovated riverfront promenade is the heart of Warsaw\'s summer social scene. Beach bars, food trucks, and stunning sunset views over the Vistula River.',
    recommendedBy: FRIENDS[4],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 16,
    visits: 40,
    comments: [],
    city: 'Warsaw'
  },
  {
    id: 20,
    name: 'Targ Sniadaniowy',
    category: 'restaurant',
    price: '$',
    lat: 52.2321,
    lng: 20.9844,
    image: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=300&fit=crop',
    description: 'Warsaw\'s beloved weekend breakfast market, rotating between different locations. Local vendors serve creative brunch dishes, artisan coffee, and fresh juices.',
    recommendedBy: FRIENDS[5],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 7,
    visits: 11,
    comments: [],
    city: 'Warsaw'
  },
  // International places for world map
  {
    id: 21,
    name: 'Le Comptoir du Pantheon',
    category: 'restaurant',
    price: '$$$',
    lat: 48.8462,
    lng: 2.3464,
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=400&h=300&fit=crop',
    description: 'A classic Parisian brasserie facing the Pantheon. Traditional French cuisine served with flair in an authentic Left Bank setting.',
    recommendedBy: FRIENDS[1],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 4,
    visits: 6,
    comments: [],
    city: 'Paris'
  },
  {
    id: 22,
    name: 'Tate Modern',
    category: 'museum',
    price: '$',
    lat: 51.5076,
    lng: -0.0994,
    image: 'https://images.unsplash.com/photo-1545989253-02cc26577f88?w=400&h=300&fit=crop',
    description: 'One of the world\'s most visited modern art galleries, housed in a former power station on the Thames. Free entry to the permanent collection.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: true,
    bookmarked: false,
    likes: 22,
    visits: 50,
    comments: [],
    city: 'London'
  },
  {
    id: 23,
    name: 'Szimpla Kert',
    category: 'bar',
    price: '$',
    lat: 47.4963,
    lng: 19.0630,
    image: 'https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=400&h=300&fit=crop',
    description: 'Budapest\'s original ruin bar in the Jewish Quarter. A labyrinthine space filled with eclectic art, mismatched furniture, and an electric atmosphere.',
    recommendedBy: FRIENDS[3],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 19,
    visits: 33,
    comments: [],
    city: 'Budapest'
  },
  {
    id: 24,
    name: 'Cafe Central',
    category: 'cafe',
    price: '$$$',
    lat: 48.2106,
    lng: 16.3651,
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
    description: 'Vienna\'s most famous coffeehouse, frequented by Freud and Trotsky. Marble columns, vaulted ceilings, and legendary Sachertorte make this a quintessential Viennese experience.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 15,
    visits: 28,
    comments: [],
    city: 'Vienna'
  },
  {
    id: 25,
    name: 'Mercado de San Miguel',
    category: 'restaurant',
    price: '$$',
    lat: 40.4153,
    lng: -3.7090,
    image: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?w=400&h=300&fit=crop',
    description: 'A stunning iron and glass market near Plaza Mayor. Tapas, fresh seafood, Iberian ham, and Spanish wines in a beautifully restored 1916 structure.',
    recommendedBy: FRIENDS[2],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 11,
    visits: 19,
    comments: [],
    city: 'Madrid'
  },
  {
    id: 26,
    name: 'Keukenhof Gardens',
    category: 'nature',
    price: '$$',
    lat: 52.2697,
    lng: 4.5462,
    image: 'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=400&h=300&fit=crop',
    description: 'The Garden of Europe. Seven million tulips, daffodils, and hyacinths bloom across 79 acres each spring. Open only eight weeks per year, making every visit special.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 25,
    visits: 42,
    comments: [],
    city: 'Lisse'
  },
  {
    id: 27,
    name: 'Uffizi Gallery',
    category: 'museum',
    price: '$$$',
    lat: 43.7677,
    lng: 11.2553,
    image: 'https://images.unsplash.com/photo-1541367777708-7905fe3296c0?w=400&h=300&fit=crop',
    description: 'Houses priceless works by Botticelli, da Vinci, Raphael, and Michelangelo. The Vasari Corridor and views of the Arno add to the magic.',
    recommendedBy: FRIENDS[0],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 30,
    visits: 55,
    comments: [],
    city: 'Florence'
  },
  {
    id: 28,
    name: 'Rynek Underground',
    category: 'museum',
    price: '$$',
    lat: 50.0617,
    lng: 19.9371,
    image: 'https://images.unsplash.com/photo-1569959220895-38baf6bde60c?w=400&h=300&fit=crop',
    description: 'A fascinating underground museum beneath Krakow\'s Main Square. Walk through medieval market stalls and discover centuries of history buried beneath the city surface.',
    recommendedBy: FRIENDS[2],
    source: 'friend',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 8,
    visits: 14,
    comments: [],
    city: 'Krakow'
  },
  {
    id: 29,
    name: 'Nyhavn',
    category: 'viewpoint',
    price: '$',
    lat: 55.6801,
    lng: 12.5913,
    image: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=400&h=300&fit=crop',
    description: 'Copenhagen\'s iconic colorful waterfront. Once a busy commercial port, now lined with restaurants, historic ships, and the most photographed facades in Scandinavia.',
    recommendedBy: null,
    source: 'syrena',
    liked: false,
    visited: false,
    bookmarked: false,
    likes: 21,
    visits: 38,
    comments: [],
    city: 'Copenhagen'
  }
];

/* ==================== STATE ==================== */

let currentTab = 'explore';
let miniMap = null;
let fullMap = null;
let fullMapMarkers = [];
let selectedPlaceId = null;
let popupPlaceId = null;
let mapInitialized = false;

// Filter state
let activeTypeFilters = new Set(PLACE_TYPES.map(t => t.id));
let activePriceFilters = new Set(PRICE_LEVELS);
let activeSources = new Set(['syrena', 'my_places']);
let activeFriends = new Set(FRIENDS.map(f => f.id));

/* ==================== INITIALIZATION ==================== */

document.addEventListener('DOMContentLoaded', function() {
  initMiniMap();
  renderRecommended();
  renderFriendsPicks();
  renderRecentDiscoveries();
  renderMyPlaces('all');
  renderFeed();
  renderFilterChips();
  renderFilterPriceChips();
  renderFilterSources();
  renderFilterFriends();
  renderProfileRecommendations();
});

/* ==================== MINI MAP ==================== */

function initMiniMap() {
  miniMap = L.map('mini-map', {
    zoomControl: false,
    attributionControl: false,
    dragging: false,
    scrollWheelZoom: false,
    doubleClickZoom: false,
    touchZoom: false
  }).setView([52.2297, 21.0122], 12);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19
  }).addTo(miniMap);

  // Add small markers for places
  PLACES.filter(p => p.city === 'Warsaw').forEach(function(place) {
    var color = CATEGORY_COLORS[place.category] || '#888';
    var marker = L.divIcon({
      className: '',
      html: '<div class="custom-marker" style="background:' + color + '"></div>',
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });
    L.marker([place.lat, place.lng], { icon: marker }).addTo(miniMap);
  });
}

/* ==================== FULL MAP ==================== */

function initFullMap() {
  if (mapInitialized) return;

  fullMap = L.map('full-map', {
    zoomControl: false,
    attributionControl: false
  }).setView([52.2297, 21.0122], 13);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19
  }).addTo(fullMap);

  addMapMarkers();
  mapInitialized = true;
}

function addMapMarkers() {
  // Clear existing markers
  fullMapMarkers.forEach(function(m) { fullMap.removeLayer(m); });
  fullMapMarkers = [];

  PLACES.forEach(function(place) {
    var color = CATEGORY_COLORS[place.category] || '#888';
    var icon = L.divIcon({
      className: '',
      html: '<div style="position:relative;">' +
            '<div class="custom-marker" style="background:' + color + '"></div>' +
            '<div class="marker-label">' + place.name.substring(0, 20) + (place.name.length > 20 ? '...' : '') + '</div>' +
            '</div>',
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });

    var marker = L.marker([place.lat, place.lng], { icon: icon }).addTo(fullMap);
    marker.on('click', function() {
      showMapPopup(place.id);
    });
    marker.placeId = place.id;
    fullMapMarkers.push(marker);
  });
}

function showMapPopup(placeId) {
  var place = PLACES.find(function(p) { return p.id === placeId; });
  if (!place) return;

  popupPlaceId = placeId;
  var popup = document.getElementById('map-place-popup');
  document.getElementById('popup-image').src = place.image;
  document.getElementById('popup-badge').textContent = place.category.replace('_', ' ').toUpperCase() + ' ' + place.price;
  document.getElementById('popup-name').textContent = place.name;
  popup.style.display = 'flex';
}

function hideMapPopup() {
  document.getElementById('map-place-popup').style.display = 'none';
  popupPlaceId = null;
}

function openPlaceFromPopup() {
  if (popupPlaceId) {
    openPlaceDetail(popupPlaceId);
  }
}

/* ==================== NAVIGATION ==================== */

function switchTab(tab) {
  if (tab === currentTab) return;

  // Hide map popup when leaving map
  if (currentTab === 'map') {
    hideMapPopup();
  }

  document.querySelectorAll('.tab-content').forEach(function(el) {
    el.classList.remove('active');
  });
  document.querySelectorAll('.tab-item').forEach(function(el) {
    el.classList.remove('active');
  });

  document.getElementById('tab-' + tab).classList.add('active');
  document.querySelector('[data-tab="' + tab + '"]').classList.add('active');

  // Show/hide tab bar
  document.getElementById('tab-bar').style.display = (tab === 'map') ? 'none' : '';

  currentTab = tab;
}

function showMapView() {
  document.querySelectorAll('.tab-content').forEach(function(el) {
    el.classList.remove('active');
  });
  document.getElementById('tab-map').classList.add('active');
  document.getElementById('tab-bar').style.display = 'none';
  currentTab = 'map';

  // Initialize map on first open
  setTimeout(function() {
    initFullMap();
    if (fullMap) fullMap.invalidateSize();
  }, 100);
}

function hideMapView() {
  hideMapPopup();
  document.getElementById('tab-map').classList.remove('active');
  document.getElementById('tab-explore').classList.add('active');
  document.getElementById('tab-bar').style.display = '';

  // Re-activate explore tab button
  document.querySelectorAll('.tab-item').forEach(function(el) {
    el.classList.remove('active');
  });
  document.querySelector('[data-tab="explore"]').classList.add('active');
  currentTab = 'explore';
}

function centerOnUser() {
  if (fullMap) {
    fullMap.setView([52.2297, 21.0122], 14, { animate: true });
  }
}

/* ==================== PROFILE ==================== */

function openProfile() {
  document.getElementById('profile-overlay').classList.add('active');
  document.getElementById('profile-sheet').classList.add('active');
}

function closeProfile() {
  document.getElementById('profile-overlay').classList.remove('active');
  document.getElementById('profile-sheet').classList.remove('active');
}

function editProfile() {
  // Placeholder
}

function signOut() {
  if (confirm('Are you sure you want to sign out?')) {
    closeProfile();
  }
}

function deleteAccount() {
  if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
    closeProfile();
  }
}

/* ==================== FILTER ==================== */

function toggleMapFilter() {
  var overlay = document.getElementById('filter-overlay');
  var sheet = document.getElementById('filter-sheet');
  overlay.classList.toggle('active');
  sheet.classList.toggle('active');
}

function renderFilterChips() {
  var container = document.getElementById('filter-type-chips');
  container.innerHTML = PLACE_TYPES.map(function(type) {
    var isActive = activeTypeFilters.has(type.id);
    return '<button class="filter-chip' + (isActive ? ' active' : '') + '" data-type="' + type.id + '" onclick="toggleTypeFilter(\'' + type.id + '\')">' +
           type.label + '</button>';
  }).join('');
}

function renderFilterPriceChips() {
  var container = document.getElementById('filter-price-chips');
  container.innerHTML = PRICE_LEVELS.map(function(price) {
    var isActive = activePriceFilters.has(price);
    return '<button class="filter-chip filter-price-chip' + (isActive ? ' active' : '') + '" data-price="' + price + '" onclick="togglePriceFilter(\'' + price + '\')">' +
           price + '</button>';
  }).join('');
}

function renderFilterSources() {
  var container = document.getElementById('filter-sources');
  var sources = [
    { id: 'syrena', label: 'Recommended by Syrena', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' },
    { id: 'my_places', label: 'My Places', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' }
  ];

  container.innerHTML = sources.map(function(s) {
    var isActive = activeSources.has(s.id);
    return '<button class="filter-source' + (isActive ? ' active' : '') + '" data-source="' + s.id + '" onclick="toggleSource(\'' + s.id + '\')">' +
           s.icon + s.label + '</button>';
  }).join('');
}

function renderFilterFriends() {
  var container = document.getElementById('filter-friends-list');
  container.innerHTML = FRIENDS.map(function(friend) {
    var isChecked = activeFriends.has(friend.id);
    return '<div class="filter-friend" onclick="toggleFriendFilter(' + friend.id + ')">' +
           '<div class="friend-avatar-initial">' + friend.initial + '</div>' +
           '<span class="friend-name">' + friend.name + '</span>' +
           '<div class="friend-check' + (isChecked ? ' checked' : '') + '">' +
           '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' +
           '</div></div>';
  }).join('');
}

function toggleTypeFilter(typeId) {
  if (activeTypeFilters.has(typeId)) {
    activeTypeFilters.delete(typeId);
  } else {
    activeTypeFilters.add(typeId);
  }
  renderFilterChips();
}

function togglePriceFilter(price) {
  if (activePriceFilters.has(price)) {
    activePriceFilters.delete(price);
  } else {
    activePriceFilters.add(price);
  }
  renderFilterPriceChips();
}

function toggleSource(sourceId) {
  if (activeSources.has(sourceId)) {
    activeSources.delete(sourceId);
  } else {
    activeSources.add(sourceId);
  }
  renderFilterSources();
}

function toggleFriendFilter(friendId) {
  if (activeFriends.has(friendId)) {
    activeFriends.delete(friendId);
  } else {
    activeFriends.add(friendId);
  }
  renderFilterFriends();
}

function applyFilters() {
  if (!fullMap) {
    toggleMapFilter();
    return;
  }

  // Remove all markers
  fullMapMarkers.forEach(function(m) { fullMap.removeLayer(m); });
  fullMapMarkers = [];

  // Add filtered markers
  var filteredPlaces = PLACES.filter(function(place) {
    if (!activeTypeFilters.has(place.category)) return false;
    if (!activePriceFilters.has(place.price)) return false;

    if (place.source === 'syrena' && !activeSources.has('syrena')) return false;
    if (place.source === 'friend') {
      if (!place.recommendedBy) return false;
      if (!activeFriends.has(place.recommendedBy.id)) return false;
    }
    if (place.bookmarked && activeSources.has('my_places')) return true;

    return true;
  });

  filteredPlaces.forEach(function(place) {
    var color = CATEGORY_COLORS[place.category] || '#888';
    var icon = L.divIcon({
      className: '',
      html: '<div style="position:relative;">' +
            '<div class="custom-marker" style="background:' + color + '"></div>' +
            '<div class="marker-label">' + place.name.substring(0, 20) + (place.name.length > 20 ? '...' : '') + '</div>' +
            '</div>',
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });

    var marker = L.marker([place.lat, place.lng], { icon: icon }).addTo(fullMap);
    marker.on('click', function() {
      showMapPopup(place.id);
    });
    marker.placeId = place.id;
    fullMapMarkers.push(marker);
  });

  // Update badge count
  document.getElementById('places-count-badge').textContent = filteredPlaces.length + ' places';

  hideMapPopup();
  toggleMapFilter();
}

/* ==================== RENDER EXPLORE SECTIONS ==================== */

function createPlaceCard(place) {
  return '<div class="place-card" onclick="openPlaceDetail(' + place.id + ')">' +
         '<img class="place-card-image" src="' + place.image + '" alt="' + place.name + '" loading="lazy">' +
         '<div class="place-card-info">' +
         '<div class="place-card-name">' + place.name + '</div>' +
         '<div class="place-card-category">' + place.category.replace('_', ' ') + ' ' + place.price + '</div>' +
         '</div></div>';
}

function renderRecommended() {
  var container = document.getElementById('recommended-list');
  var recommended = PLACES.filter(function(p) { return p.source === 'syrena'; }).slice(0, 8);
  container.innerHTML = recommended.map(createPlaceCard).join('');
}

function renderFriendsPicks() {
  var container = document.getElementById('friends-picks-list');
  var picks = PLACES.filter(function(p) { return p.source === 'friend'; }).slice(0, 8);
  container.innerHTML = picks.map(createPlaceCard).join('');
}

function renderRecentDiscoveries() {
  var container = document.getElementById('recent-discoveries-list');
  var recent = PLACES.slice(0, 6);
  container.innerHTML = recent.map(function(place) {
    return '<div class="list-item" onclick="openPlaceDetail(' + place.id + ')">' +
           '<img class="list-item-image" src="' + place.image + '" alt="' + place.name + '" loading="lazy">' +
           '<div class="list-item-info">' +
           '<div class="list-item-name">' + place.name + '</div>' +
           '<div class="list-item-category">' + place.category.replace('_', ' ') + ' ' + place.price + '</div>' +
           '<div class="list-item-location">' + place.city + '</div>' +
           '</div>' +
           '<svg class="list-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>' +
           '</div>';
  }).join('');
}

/* ==================== MY PLACES ==================== */

function filterMyPlaces(filter) {
  // Update tab buttons
  document.querySelectorAll('.places-tab').forEach(function(btn) {
    btn.classList.toggle('active', btn.getAttribute('data-filter') === filter);
  });
  renderMyPlaces(filter);
}

function renderMyPlaces(filter) {
  var container = document.getElementById('my-places-list');
  var places;

  if (filter === 'visited') {
    places = PLACES.filter(function(p) { return p.visited; });
  } else if (filter === 'wishlist') {
    places = PLACES.filter(function(p) { return p.bookmarked && !p.visited; });
  } else {
    places = PLACES.filter(function(p) { return p.visited || p.bookmarked; });
  }

  if (places.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:40px 0;color:var(--text-tertiary);">' +
                          '<p>No places yet</p></div>';
    return;
  }

  container.innerHTML = places.map(function(place) {
    return '<div class="list-item" onclick="openPlaceDetail(' + place.id + ')">' +
           '<img class="list-item-image" src="' + place.image + '" alt="' + place.name + '" loading="lazy">' +
           '<div class="list-item-info">' +
           '<div class="list-item-name">' + place.name + '</div>' +
           '<div class="list-item-category">' + place.category.replace('_', ' ') + ' ' + place.price + '</div>' +
           '<div class="list-item-location">' + place.city + '</div>' +
           '</div>' +
           '<svg class="list-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>' +
           '</div>';
  }).join('');
}

/* ==================== FEED ==================== */

function renderFeed() {
  var container = document.getElementById('feed-list');
  var feedItems = [
    { friend: FRIENDS[1], action: 'recommended a new place', place: PLACES[0], time: '2h ago' },
    { friend: FRIENDS[0], action: 'visited', place: PLACES[1], time: '5h ago' },
    { friend: FRIENDS[3], action: 'recommended a new place', place: PLACES[5], time: '1d ago' },
    { friend: FRIENDS[2], action: 'added to wishlist', place: PLACES[3], time: '1d ago' },
    { friend: FRIENDS[4], action: 'visited', place: PLACES[8], time: '2d ago' },
    { friend: FRIENDS[5], action: 'recommended a new place', place: PLACES[10], time: '3d ago' },
    { friend: FRIENDS[2], action: 'visited', place: PLACES[13], time: '4d ago' },
    { friend: FRIENDS[0], action: 'added to wishlist', place: PLACES[16], time: '5d ago' }
  ];

  container.innerHTML = feedItems.map(function(item) {
    return '<div class="feed-item">' +
           '<div class="feed-header">' +
           '<div class="feed-avatar">' + item.friend.initial + '</div>' +
           '<div class="feed-user-info">' +
           '<div class="feed-user-name">' + item.friend.name + '</div>' +
           '<div class="feed-time">' + item.time + '</div>' +
           '</div></div>' +
           '<div class="feed-text">' + item.friend.displayName.split(' ')[0] + ' ' + item.action + '</div>' +
           '<div class="feed-place-card" onclick="openPlaceDetail(' + item.place.id + ')">' +
           '<img class="feed-place-img" src="' + item.place.image + '" alt="' + item.place.name + '" loading="lazy">' +
           '<div>' +
           '<div class="feed-place-name">' + item.place.name + '</div>' +
           '<div class="feed-place-category">' + item.place.category.replace('_', ' ') + ' ' + item.place.price + '</div>' +
           '</div></div></div>';
  }).join('');
}

/* ==================== PROFILE RECOMMENDATIONS ==================== */

function renderProfileRecommendations() {
  var container = document.getElementById('profile-recommendations');
  var topPlace = PLACES.find(function(p) { return p.visited; }) || PLACES[0];
  container.innerHTML = '<div class="place-card" onclick="openPlaceDetail(' + topPlace.id + ')">' +
                        '<img class="place-card-image" src="' + topPlace.image + '" alt="' + topPlace.name + '" loading="lazy">' +
                        '<div class="place-card-info">' +
                        '<div class="place-card-name">' + topPlace.name + '</div>' +
                        '<div class="place-card-category">' + topPlace.category.replace('_', ' ') + ' ' + topPlace.price + '</div>' +
                        '</div></div>';
}

/* ==================== PLACE DETAIL ==================== */

function openPlaceDetail(placeId) {
  var place = PLACES.find(function(p) { return p.id === placeId; });
  if (!place) return;

  selectedPlaceId = placeId;

  // Populate detail sheet
  document.getElementById('place-detail-image').src = place.image;
  document.getElementById('place-detail-badge').textContent = place.category.replace('_', ' ').toUpperCase() + ' ' + place.price;
  document.getElementById('place-detail-name').textContent = place.name;

  // Recommended by
  var recSection = document.getElementById('place-detail-recommended');
  if (place.recommendedBy) {
    recSection.style.display = '';
    document.getElementById('place-detail-recommender-avatar').textContent = place.recommendedBy.initial;
    document.getElementById('place-detail-recommender-name').textContent = place.recommendedBy.displayName;
  } else {
    recSection.style.display = 'none';
  }

  // Notes
  document.getElementById('place-detail-notes').textContent = place.description;

  // Stats
  document.getElementById('place-likes-count').textContent = place.likes;
  document.getElementById('place-visits-count').textContent = place.visits;
  document.getElementById('place-comments-count').textContent = place.comments.length;

  // Action states
  updateLikeBtn(place);
  updateVisitedBtn(place);
  updateMarkVisitedBtn(place);

  // Conversation
  renderConversation(place);

  // Show sheet
  document.getElementById('place-detail-overlay').classList.add('active');
  document.getElementById('place-detail-sheet').classList.add('active');

  // Scroll to top
  document.getElementById('place-detail-body').scrollTop = 0;
}

function closePlaceDetail() {
  document.getElementById('place-detail-overlay').classList.remove('active');
  document.getElementById('place-detail-sheet').classList.remove('active');
  selectedPlaceId = null;
}

function updateLikeBtn(place) {
  var btn = document.getElementById('like-btn');
  if (place.liked) {
    btn.classList.add('active');
  } else {
    btn.classList.remove('active');
  }
}

function updateVisitedBtn(place) {
  var btn = document.getElementById('visited-btn');
  if (place.visited) {
    btn.classList.add('visited-active');
  } else {
    btn.classList.remove('visited-active');
  }
}

function updateMarkVisitedBtn(place) {
  var btn = document.getElementById('mark-visited-btn');
  if (place.visited) {
    btn.textContent = 'Visited';
    btn.classList.add('visited');
  } else {
    btn.textContent = 'Mark as Visited';
    btn.classList.remove('visited');
  }
}

function toggleLike() {
  var place = PLACES.find(function(p) { return p.id === selectedPlaceId; });
  if (!place) return;

  place.liked = !place.liked;
  place.likes += place.liked ? 1 : -1;
  document.getElementById('place-likes-count').textContent = place.likes;
  updateLikeBtn(place);
}

function toggleVisitedDetail() {
  var place = PLACES.find(function(p) { return p.id === selectedPlaceId; });
  if (!place) return;

  place.visited = !place.visited;
  place.visits += place.visited ? 1 : -1;
  document.getElementById('place-visits-count').textContent = place.visits;
  updateVisitedBtn(place);
  updateMarkVisitedBtn(place);
}

function markAsVisited() {
  var place = PLACES.find(function(p) { return p.id === selectedPlaceId; });
  if (!place) return;

  if (!place.visited) {
    place.visited = true;
    place.visits += 1;
    document.getElementById('place-visits-count').textContent = place.visits;
    updateVisitedBtn(place);
    updateMarkVisitedBtn(place);
  }
}

function bookmarkPlace() {
  var place = PLACES.find(function(p) { return p.id === selectedPlaceId; });
  if (!place) return;
  place.bookmarked = !place.bookmarked;
}

function sharePlace() {
  var place = PLACES.find(function(p) { return p.id === selectedPlaceId; });
  if (!place) return;

  if (navigator.share) {
    navigator.share({
      title: place.name,
      text: place.description,
      url: window.location.href
    });
  }
}

function getDirections() {
  var place = PLACES.find(function(p) { return p.id === selectedPlaceId; });
  if (!place) return;

  var url = 'https://www.google.com/maps/dir/?api=1&destination=' + place.lat + ',' + place.lng;
  window.open(url, '_blank');
}

/* ==================== CONVERSATION ==================== */

function renderConversation(place) {
  var container = document.getElementById('conversation-list');
  if (place.comments.length === 0) {
    container.innerHTML = '<p class="conversation-empty">Start the conversation</p>';
    return;
  }

  container.innerHTML = place.comments.map(function(comment) {
    return '<div class="conversation-message">' +
           '<img class="conversation-message-avatar" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face" alt="">' +
           '<div class="conversation-message-content">' +
           '<div class="conversation-message-name">' + comment.author + '</div>' +
           '<div class="conversation-message-text">' + comment.text + '</div>' +
           '<div class="conversation-message-time">' + comment.time + '</div>' +
           '</div></div>';
  }).join('');
}

function handleConversationInput(event) {
  if (event.key !== 'Enter') return;

  var input = document.getElementById('conversation-input');
  var text = input.value.trim();
  if (!text) return;

  var place = PLACES.find(function(p) { return p.id === selectedPlaceId; });
  if (!place) return;

  place.comments.push({
    author: 'Aleksandra',
    text: text,
    time: 'Just now'
  });

  input.value = '';
  document.getElementById('place-comments-count').textContent = place.comments.length;
  renderConversation(place);
}

/* ==================== SEARCH ==================== */

function handleSearch(query) {
  query = query.toLowerCase().trim();
  if (!query) {
    renderRecommended();
    renderFriendsPicks();
    renderRecentDiscoveries();
    return;
  }

  var results = PLACES.filter(function(p) {
    return p.name.toLowerCase().includes(query) ||
           p.category.toLowerCase().includes(query) ||
           p.city.toLowerCase().includes(query);
  });

  // Update recent discoveries with search results
  var container = document.getElementById('recent-discoveries-list');
  if (results.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:40px 0;color:var(--text-tertiary);">' +
                          '<p>No places found</p></div>';
    return;
  }

  container.innerHTML = results.map(function(place) {
    return '<div class="list-item" onclick="openPlaceDetail(' + place.id + ')">' +
           '<img class="list-item-image" src="' + place.image + '" alt="' + place.name + '" loading="lazy">' +
           '<div class="list-item-info">' +
           '<div class="list-item-name">' + place.name + '</div>' +
           '<div class="list-item-category">' + place.category.replace('_', ' ') + ' ' + place.price + '</div>' +
           '<div class="list-item-location">' + place.city + '</div>' +
           '</div>' +
           '<svg class="list-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>' +
           '</div>';
  }).join('');
}
