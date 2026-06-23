import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Hotel, 
  Star, 
  Coffee, 
  Compass, 
  Utensils, 
  Camera, 
  Moon,
  Clock,
  Navigation,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

const mockHotels = {
  tokyo: [
    { name: 'Aman Tokyo', rating: 4.9, price: '$650/night', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=400&q=80', tag: 'Luxury Oasis' },
    { name: 'Hotel Gracery Shinjuku', rating: 4.5, price: '$180/night', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80', tag: 'Godzilla View' },
  ],
  santorini: [
    { name: 'Grace Hotel Santorini', rating: 4.9, price: '$720/night', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80', tag: 'Infinity Pool' },
    { name: 'Charisma Suites', rating: 4.8, price: '$450/night', image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=400&q=80', tag: 'Sunset Views' },
  ],
  banff: [
    { name: 'Fairmont Banff Springs', rating: 4.8, price: '$480/night', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80', tag: 'Castle in Rockies' },
    { name: 'Banff Aspen Lodge', rating: 4.4, price: '$160/night', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=400&q=80', tag: 'Cozy Fireplace' },
  ],
  default: [
    { name: 'Grand Horizon Resort', rating: 4.7, price: '$280/night', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80', tag: 'Top Rated' },
    { name: 'Centennial Boutique Hotel', rating: 4.5, price: '$140/night', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80', tag: 'Central Spot' },
  ]
};

const itineraryData = {
  tokyo: [
    {
      day: 1, title: 'Arrival & Shibuya Vibes',
      events: [
        { time: '09:00 AM', title: 'Arrival at Narita Airport', desc: 'Pick up pocket Wi-Fi and board the Narita Express train.', icon: Compass },
        { time: '01:00 PM', title: 'Check in & Lunch at Harajuku', desc: 'Savor high-quality gyoza or pancakes in Takeshita Street.', icon: Utensils },
        { time: '03:30 PM', title: 'Meiji Jingu Shrine Stroll', desc: 'Walk under massive torii gates in a quiet forest.', icon: Camera },
        { time: '07:30 PM', title: 'Shibuya Crossing Experience', desc: 'Witness the iconic scramble and dine at a local Izakaya.', icon: Moon },
      ]
    },
    {
      day: 2, title: 'Historic Senso-ji & Akihabara Tech',
      events: [
        { time: '09:30 AM', title: 'Senso-ji Temple Visit', desc: 'Tokyos oldest temple. Try traditional snacks along Nakamise Street.', icon: Compass },
        { time: '01:00 PM', title: 'Sushi Lunch near Ueno', desc: 'Eat fresh conveyor-belt sushi with local matcha tea.', icon: Utensils },
        { time: '03:00 PM', title: 'Akihabara Electronics Hub', desc: 'Explore massive gaming outlets, manga stores, and retro arcades.', icon: Camera },
        { time: '07:00 PM', title: 'Robot Dinner or Local Ramen', desc: 'Grab a rich bowl of Tonkotsu ramen in Shinjuku.', icon: Moon },
      ]
    }
  ],
  santorini: [
    {
      day: 1, title: 'Cliffside Calderas & Caldera Walk',
      events: [
        { time: '10:00 AM', title: 'Fira Port Arrival', desc: 'Arrange airport/ferry transfer to the hotel.', icon: Compass },
        { time: '01:00 PM', title: 'Lunch with Caldera Views', desc: 'Enjoy fresh Greek salad and grilled octopus in Firostefani.', icon: Utensils },
        { time: '03:30 PM', title: 'Hiking from Fira to Imerovigli', desc: 'Subtle scenic hike along the volcanic cliff edges.', icon: Camera },
        { time: '07:00 PM', title: 'Evening Wine Tasting', desc: 'Sample local Assyrtiko white wines with cheese boards.', icon: Moon },
      ]
    },
    {
      day: 2, title: 'Catamaran Cruise & Oia Sunsets',
      events: [
        { time: '09:30 AM', title: 'Morning Catamaran Cruise', desc: 'Sail past Red Beach and volcanic hot springs. Snorkeling included.', icon: Compass },
        { time: '01:30 PM', title: 'BBQ Lunch on Boat', desc: 'Enjoy freshly prepared chicken skewers and seafood on board.', icon: Utensils },
        { time: '04:00 PM', title: 'Oia Village Exploration', desc: 'Shop along marble pathways and spot iconic blue domes.', icon: Camera },
        { time: '07:30 PM', title: 'Oia Castle Sunset Viewing', desc: 'Secure a spot early to witness the famous golden sunset.', icon: Moon },
      ]
    }
  ],
  banff: [
    {
      day: 1, title: 'Glacial Lakes & Gondolas',
      events: [
        { time: '09:00 AM', title: 'Lake Louise Scenic Walk', desc: 'Stroll around the turquoise lake, or rent a red canoe.', icon: Camera },
        { time: '12:30 PM', title: 'Lunch at Fairmont Chateau Louise', desc: 'Dine with massive window frames looking over glaciers.', icon: Utensils },
        { time: '03:00 PM', title: 'Banff Gondola Summit', desc: 'Ride to Sulphur Mountain top. Explore the boardwalk trails.', icon: Compass },
        { time: '07:00 PM', title: 'Hot Springs & Steak Dinner', desc: 'Soak in the Banff Upper Hot Springs, then head to town.', icon: Moon },
      ]
    },
    {
      day: 2, title: 'Canyons & Wildlife Spottings',
      events: [
        { time: '09:00 AM', title: 'Johnston Canyon Hike', desc: 'Walk along suspended catwalks leading to Lower and Upper waterfalls.', icon: Compass },
        { time: '01:00 PM', title: 'Picnic at Two Jack Lake', desc: 'Relax near Mount Rundle. Watch for elk or mountain goats.', icon: Camera },
        { time: '03:30 PM', title: 'Minnewanka Boat Cruise', desc: '1-hour interpretative cruise on Banffs largest lake.', icon: Compass },
        { time: '07:00 PM', title: 'Local Craft Brewery Dine', desc: 'Indulge in wood-fired pizza and mountain beers in Banff Town.', icon: Moon },
      ]
    }
  ],
  default: [
    {
      day: 1, title: 'Discovery & Highlights',
      events: [
        { time: '09:00 AM', title: 'Arrival & Check-in', desc: 'Arrive at the destination, settle in, and organize local transit.', icon: Compass },
        { time: '12:30 PM', title: 'Local Cuisine Explorer', desc: 'Savor regional specialties at a highly-reviewed cafe.', icon: Utensils },
        { time: '03:00 PM', title: 'Historic Center Tour', desc: 'Guided walking tour around key heritage landmarks.', icon: Camera },
        { time: '07:30 PM', title: 'Welcome Sunset Dinner', desc: 'Relaxing meal overlooking panoramic vistas.', icon: Moon },
      ]
    },
    {
      day: 2, title: 'Nature & Local Gems',
      events: [
        { time: '09:30 AM', title: 'Scenic Viewpoint Hike', desc: 'Gentle walk to the highest local point for photographs.', icon: Camera },
        { time: '01:00 PM', title: 'Market Food Tasting', desc: 'Sample street food stalls and buy regional souvenirs.', icon: Utensils },
        { time: '03:30 PM', title: 'Botanical Gardens Stroll', desc: 'Wander through serene plant exhibitions and greenhouses.', icon: Compass },
        { time: '07:00 PM', title: 'Relaxing Spa & Lounge Dinner', desc: 'Sip mocktails or local brews while reflecting on the trip.', icon: Moon },
      ]
    }
  ]
};

// Mock map routes based on destination
const mapData = {
  tokyo: {
    points: [
      { name: 'Narita Airport', x: 260, y: 50, label: 'NRT' },
      { name: 'Asakusa (Senso-ji)', x: 190, y: 100, label: 'Temple' },
      { name: 'Shibuya Scramble', x: 70, y: 190, label: 'Shibuya' },
      { name: 'Meiji Shrine', x: 60, y: 140, label: 'Shrine' },
      { name: 'Akihabara', x: 170, y: 140, label: 'Akiha' }
    ],
    path: 'M 260,50 L 190,100 L 170,140 L 60,140 L 70,190'
  },
  santorini: {
    points: [
      { name: 'Fira Port', x: 100, y: 150, label: 'Port' },
      { name: 'Oia Village', x: 80, y: 50, label: 'Oia' },
      { name: 'Imerovigli', x: 140, y: 100, label: 'Cliffs' },
      { name: 'Red Beach', x: 220, y: 220, label: 'Beach' },
      { name: 'Volcano islet', x: 50, y: 190, label: 'Volcano' }
    ],
    path: 'M 100,150 L 50,190 L 220,220 L 140,100 L 80,50'
  },
  banff: {
    points: [
      { name: 'Calgary Airport', x: 280, y: 200, label: 'YYC' },
      { name: 'Banff Town', x: 180, y: 160, label: 'Banff' },
      { name: 'Johnston Canyon', x: 130, y: 110, label: 'Canyon' },
      { name: 'Lake Louise', x: 80, y: 70, label: 'Louise' },
      { name: 'Two Jack Lake', x: 200, y: 120, label: 'Scenic' }
    ],
    path: 'M 280,200 L 180,160 L 200,120 L 130,110 L 80,70'
  },
  default: {
    points: [
      { name: 'Main Airport', x: 50, y: 80, label: 'Airport' },
      { name: 'Boutique Hotel', x: 130, y: 140, label: 'Hotel' },
      { name: 'Attraction A', x: 220, y: 80, label: 'Sights' },
      { name: 'Scenic Park', x: 240, y: 180, label: 'Nature' },
      { name: 'Food Plaza', x: 160, y: 220, label: 'Market' }
    ],
    path: 'M 50,80 L 130,140 L 220,80 L 240,180 L 160,220'
  }
};

export default function GeneratedItinerary({ currentTrip }) {
  const [activeDay, setActiveDay] = useState(1);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const getDestKey = () => {
    if (!currentTrip) return 'default';
    const dest = currentTrip.destination.toLowerCase();
    if (dest.includes('tokyo')) return 'tokyo';
    if (dest.includes('santorini')) return 'santorini';
    if (dest.includes('banff')) return 'banff';
    return 'default';
  };

  const destKey = getDestKey();
  const hotels = mockHotels[destKey] || mockHotels.default;
  const daysItinerary = itineraryData[destKey] || itineraryData.default;
  const mapConfig = mapData[destKey] || mapData.default;

  // Make sure the active day isn't larger than what we have mock data for
  const maxDay = daysItinerary.length;
  const currentDayData = daysItinerary.find(d => d.day === Math.min(activeDay, maxDay)) || daysItinerary[0];

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header Info */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-sky-600 font-bold tracking-wider uppercase bg-sky-50 px-3 py-1 rounded-full border border-sky-100">AI Recommendation Engine</span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2">{currentTrip?.destination || 'Your Personalized Destination'}</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {currentTrip?.startDate || 'Jul 15'} to {currentTrip?.endDate || 'Jul 20'} • {currentTrip?.travelers || '2'} travelers • Budget limit: ${currentTrip?.budget || '3,000'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {currentTrip?.interests?.map((tag, idx) => (
            <span key={idx} className="bg-sky-50/50 text-sky-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-sky-100">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Itinerary Timeline Column (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-sky-500" />
                <span>Daily Schedule</span>
              </h3>
              
              {/* Day selection tabs */}
              <div className="flex space-x-1 bg-slate-50 p-1 rounded-xl border border-slate-100">
                {Array.from({ length: currentTrip?.days ? Math.min(currentTrip.days, 3) : 2 }, (_, i) => i + 1).map((d) => (
                  <button
                    key={d}
                    onClick={() => setActiveDay(d)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${activeDay === d ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-500 hover:text-sky-600'}`}
                  >
                    Day {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-l-2 border-dashed border-sky-200 ml-4 pl-6 space-y-6 pb-2">
              <p className="text-xs text-amber-600 font-bold bg-amber-50 inline-block px-2.5 py-1 rounded-lg border border-amber-100 mt-1 mb-2">
                Theme: {currentDayData.title}
              </p>

              {currentDayData.events.map((event, index) => {
                const EventIcon = event.icon;
                return (
                  <div key={index} className="relative group">
                    {/* Floating node dot */}
                    <div className="absolute -left-[35px] top-1 bg-white border-2 border-sky-500 text-sky-600 p-1.5 rounded-full h-8 w-8 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                      <EventIcon className="h-4 w-4" />
                    </div>

                    <div className="bg-slate-50/50 hover:bg-slate-50 p-4 rounded-2xl border border-slate-100 group-hover:border-sky-100 transition-all">
                      <div className="flex items-center space-x-2 text-xs font-bold text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{event.time}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mt-1.5">{event.title}</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">{event.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hotel Suggestions */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Hotel className="h-5 w-5 text-sky-500" />
              <span>Recommended Accommodations</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {hotels.map((hotel, idx) => (
                <div key={idx} className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:scale-[1.01] hover:shadow-md transition-all flex flex-col justify-between">
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-[10px] font-bold text-slate-900 px-2.5 py-1 rounded-lg border border-slate-200 shadow-sm">
                      {hotel.tag}
                    </span>
                  </div>
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-bold text-slate-900 leading-tight">{hotel.name}</h4>
                        <div className="flex items-center space-x-1 text-xs font-bold text-amber-500 shrink-0 ml-2">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span>{hotel.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">Highly matches your budget category</p>
                    </div>
                    
                    <div className="flex justify-between items-center border-t border-slate-50 pt-3">
                      <span className="text-sm font-extrabold text-sky-600">{hotel.price}</span>
                      <button className="text-xs font-bold text-slate-600 hover:text-sky-600 flex items-center space-x-1">
                        <span>Book Room</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Map Column (1 col) */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 sticky top-24">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Estimated Route Path</h3>
              <Navigation className="h-5 w-5 text-sky-500 rotate-45" />
            </div>

            {/* SVG Vector Map Mockup */}
            <div className="relative bg-slate-950 aspect-[4/5] w-full rounded-2xl overflow-hidden border border-slate-800">
              {/* Grid pattern overlay */}
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Vector Lines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 350">
                {/* Route Path Line */}
                <path 
                  d={mapConfig.path} 
                  fill="none" 
                  stroke="url(#skyGradient)" 
                  strokeWidth="3" 
                  strokeDasharray="6,4"
                  className="animate-pulse"
                />

                {/* Animated connection dash */}
                <path 
                  d={mapConfig.path} 
                  fill="none" 
                  stroke="#38bdf8" 
                  strokeWidth="3" 
                  strokeDasharray="20 150"
                  strokeDashoffset="170"
                  className="animate-[shimmer_5s_infinite_linear]"
                />

                <defs>
                  <linearGradient id="skyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0284c7" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>

                {/* Map Point Markers */}
                {mapConfig.points.map((pt, i) => (
                  <g 
                    key={i} 
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPoint(pt)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  >
                    {/* Ring highlight on hover */}
                    {hoveredPoint?.name === pt.name && (
                      <circle cx={pt.x} cy={pt.y} r="10" fill="#38bdf8" fillOpacity="0.3" className="animate-ping" />
                    )}
                    <circle cx={pt.x} cy={pt.y} r="6" fill={i === 0 ? '#38bdf8' : i === mapConfig.points.length - 1 ? '#f59e0b' : '#ffffff'} stroke="#0f172a" strokeWidth="2" />
                    <text 
                      x={pt.x} 
                      y={pt.y - 10} 
                      textAnchor="middle" 
                      fill="#94a3b8" 
                      fontSize="9" 
                      fontWeight="bold"
                      className="select-none pointer-events-none"
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Float Map Tooltip */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3.5 rounded-xl text-xs text-slate-300">
                {hoveredPoint ? (
                  <div>
                    <p className="font-bold text-white text-sm">{hoveredPoint.name}</p>
                    <p className="text-[10px] text-sky-400 font-semibold mt-0.5">Route Marker {mapConfig.points.indexOf(hoveredPoint) + 1}</p>
                  </div>
                ) : (
                  <div>
                    <p className="font-bold text-white">Route Map View</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Hover over nodes to see destination stops.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Weather Tip overlay */}
            <div className="bg-sky-50 text-sky-800 p-4 rounded-2xl border border-sky-100 flex items-start space-x-3 text-xs leading-relaxed font-semibold">
              <Navigation className="h-4 w-4 text-sky-500 mt-0.5 shrink-0" />
              <span>
                Transit recommendation: Use local rail pass. Estimated transit time between points is 22 minutes average.
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
