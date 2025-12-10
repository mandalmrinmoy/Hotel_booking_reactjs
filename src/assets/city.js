const citys=[
   {
      "id": 1,
      "name": "Jaipur",
      "state": "Rajasthan",
      "description": "Known as the Pink City, Jaipur is famous for its royal palaces, forts, and vibrant culture.",
      "image": "https://images.unsplash.com/photo-1504705759706-c5ee7158f8bb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGphaXB1cnxlbnwwfHwwfHx8MA%3D%3D",
      "best_time": "October to March",
      "top_attractions": ["Hawa Mahal", "Amber Fort", "City Palace", "Jantar Mantar"]
    },
    {
      "id": 2,
      "name": "Goa",
      "state": "Goa",
      "description": "India's most popular beach destination known for nightlife, water sports, and Portuguese architecture.",
      "image": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29hfGVufDB8fDB8fHww",
      "best_time": "November to February",
      "top_attractions": ["Calangute Beach", "Basilica of Bom Jesus", "Aguada Fort", "Dudhsagar Waterfalls"]
    },
    {
      "id": 3,
      "name": "Agra",
      "state": "Uttar Pradesh",
      "description": "Home of the iconic Taj Mahal, Agra represents Mughal architecture at its peak.",
      "image": "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWdyYXxlbnwwfHwwfHx8MA%3D%3D",
      "best_time": "November to February",
      "top_attractions": ["Taj Mahal", "Agra Fort", "Mehtab Bagh", "Fatehpur Sikri"]
    },
    {
      "id": 4,
      "name": "Manali",
      "state": "Himachal Pradesh",
      "description": "A beautiful hill station known for snow, mountains, adventure sports, and scenic views.",
      "image": "https://images.unsplash.com/photo-1597167231350-d057a45dc868?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFuYWxpfGVufDB8fDB8fHww",
      "best_time": "October to February",
      "top_attractions": ["Solang Valley", "Rohtang Pass", "Hidimba Temple", "Old Manali"]
    },
    {
      "id": 5,
      "name": "Mumbai",
      "state": "Maharashtra",
      "description": "The city of dreams, famous for Bollywood, nightlife, beaches, and Victorian architecture.",
      "image": "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bXVtYmFpfGVufDB8fDB8fHww",
      "best_time": "October to February",
      "top_attractions": ["Gateway of India", "Marine Drive", "Juhu Beach", "Elephanta Caves"]
    },
    {
      "id": 6,
      "name": "Kolkata",
      "state": "West Bengal",
      "description": "Known as the Cultural Capital of India with colonial architecture, art, literature, and food.",
      "image": "https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a29sa2F0YXxlbnwwfHwwfHx8MA%3D%3D",
      "best_time": "October to March",
      "top_attractions": ["Victoria Memorial", "Howrah Bridge", "Eco Park", "Indian Museum"]
    },
    {
      "id": 7,
      "name": "Delhi",
      "state": "Delhi",
      "description": "India’s capital with historic monuments, markets, food, and modern city life.",
      "image": "https://plus.unsplash.com/premium_photo-1661919589683-f11880119fb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGVsaGl8ZW58MHx8MHx8fDA%3D",
      "best_time": "October to March",
      "top_attractions": ["Red Fort", "India Gate", "Qutub Minar", "Lotus Temple"]
    },
    {
      "id": 8,
      "name": "Udaipur",
      "state": "Rajasthan",
      "description": "The City of Lakes, famous for palaces, lakes, and romantic views.",
      "image": "https://images.unsplash.com/photo-1589901164570-f9de6556e1c1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dWRhaXB1cnxlbnwwfHwwfHx8MA%3D%3D",
      "best_time": "September to March",
      "top_attractions": ["City Palace", "Lake Pichola", "Jag Mandir", "Fateh Sagar Lake"]
    },
    {
      "id": 9,
      "name": "Varanasi",
      "state": "Uttar Pradesh",
      "description": "World’s oldest living city known for ghats, temples, and spiritual vibes.",
      "image": "https://media.istockphoto.com/id/537988165/photo/varanasi.webp?a=1&b=1&s=612x612&w=0&k=20&c=12qNJSzaD01LG-v0C0VZhv6tp7HTLnGtBK-a0rvpRiw=",
      "best_time": "October to March",
      "top_attractions": ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Manikarnika Ghat", "Sarnath"]
    },
    {
      "id": 10,
      "name": "Rishikesh",
      "state": "Uttarakhand",
      "description": "The Yoga Capital of the World, known for Ganga aarti and adventure sports.",
      "image": "https://images.unsplash.com/photo-1607406374368-809f8ec7f118?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UmlzaGlrZXNofGVufDB8fDB8fHww",
      "best_time": "September to November",
      "top_attractions": ["Lakshman Jhula", "Triveni Ghat", "Ram Jhula", "River Rafting"]
    },
    {
      "id": 11,
      "name": "Shimla",
      "state": "Himachal Pradesh",
      "description": "A popular hill station known for colonial charm and snowfall.",
      "image": "https://plus.unsplash.com/premium_photo-1697729733902-f8c92710db07?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2hpbWxhfGVufDB8fDB8fHww",
      "best_time": "October to February",
      "top_attractions": ["Mall Road", "Kufri", "Jakhu Temple", "Christ Church"]
    },
    {
      "id": 12,
      "name": "Ooty",
      "state": "Tamil Nadu",
      "description": "The Queen of Hill Stations known for greenery, lakes, and tea gardens.",
      "image": "https://images.unsplash.com/photo-1638886540342-240980f60d25?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8b290eXxlbnwwfHwwfHx8MA%3D%3D",
      "best_time": "October to June",
      "top_attractions": ["Ooty Lake", "Botanical Garden", "Doddabetta Peak", "Tea Factory"]
    },
    {
      "id": 13,
      "name": "Mysore",
      "state": "Karnataka",
      "description": "Famous for its royal heritage, palaces, and Dasara festival.",
      "image": "https://images.unsplash.com/photo-1600112356915-089abb8fc71a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bXlzb3JlfGVufDB8fDB8fHww",
      "best_time": "October to February",
      "top_attractions": ["Mysore Palace", "Chamundi Hills", "Brindavan Gardens", "Zoo"]
    },
    {
      "id": 14,
      "name": "Darjeeling",
      "state": "West Bengal",
      "description": "Known for tea gardens, toy train, and beautiful views of Kanchenjunga.",
      "image": "https://media.istockphoto.com/id/512978969/photo/darjeeling-town-and-tea-plantation-with-himalaya-mountains.webp?a=1&b=1&s=612x612&w=0&k=20&c=SJ03zILzRXHk7Wo44EQPsitm4MZ5YunfRMgZs9Wh50g=",
      "best_time": "April to June",
      "top_attractions": ["Tiger Hill", "Toy Train", "Tea Gardens", "Batasia Loop"]
    },
    {
      "id": 15,
      "name": "Hyderabad",
      "state": "Telangana",
      "description": "City of Pearls known for Charminar, biryani, and tech hub.",
      "image": "https://images.unsplash.com/photo-1551161242-b5af797b7233?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aHlkZXJhYmFkfGVufDB8fDB8fHww",
      "best_time": "October to February",
      "top_attractions": ["Charminar", "Golconda Fort", "Ramoji Film City", "Hussain Sagar"]
    },
    {
      "id": 16,
      "name": "Chennai",
      "state": "Tamil Nadu",
      "description": "Known for beaches, temples, classical music, and South Indian food.",
      "image": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hlbm5haXxlbnwwfHwwfHx8MA%3D%3D",
      "best_time": "November to February",
      "top_attractions": ["Marina Beach", "Kapaleeshwarar Temple", "Fort St. George", "Elliot's Beach"]
    },
    {
      "id": 17,
      "name": "Pune",
      "state": "Maharashtra",
      "description": "A cultural city known for forts, weather, and IT parks.",
      "image": "https://images.unsplash.com/photo-1618805714320-f8825019c1be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cHVuZXxlbnwwfHwwfHx8MA%3D%3D",
      "best_time": "October to February",
      "top_attractions": ["Shaniwar Wada", "Sinhagad Fort", "Aga Khan Palace", "Khadakwasla Lake"]
    },
    {
      "id": 18,
      "name": "Ahmedabad",
      "state": "Gujarat",
      "description": "A UNESCO World Heritage City known for culture, food, and architecture.",
      "image": "https://plus.unsplash.com/premium_photo-1697730464803-fcede713753e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YWhtZWRhYmFkfGVufDB8fDB8fHww",
      "best_time": "November to February",
      "top_attractions": ["Sabarmati Ashram", "Kankaria Lake", "Jama Masjid", "Riverfront"]
    },
    {
      "id": 19,
      "name": "Andaman & Nicobar",
      "state": "Andaman Islands",
      "description": "Famous for beaches, scuba diving, coral reefs, and tropical beauty.",
      "image": "https://images.unsplash.com/photo-1640618792277-b91f3199f6a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YW5kYW1hbiUyMGFuZCUyMG5pY29iYXIlMjBpc2xhbmRzfGVufDB8fDB8fHww",
      "best_time": "October to May",
      "top_attractions": ["Havelock Island", "Radhanagar Beach", "Cellular Jail", "Scuba Diving"]
    },
    {
      "id": 20,
      "name": "Leh-Ladakh",
      "state": "Ladakh",
      "description": "A dream destination famous for mountains, monasteries, and road trips.",
      "image": "https://plus.unsplash.com/premium_photo-1661962344178-19930ba15492?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bGVoJTIwbGFkYWtofGVufDB8fDB8fHww",
      "best_time": "May to September",
      "top_attractions": ["Pangong Lake", "Nubra Valley", "Khardung La", "Leh Palace"]
    }
]
export const city = [
  {
    "id": 1,
    "name": "Jaipur",
    "state": "Rajasthan",
    "description": "Known as the Pink City, Jaipur is famous for its royal palaces, forts, and vibrant culture.",
      "image": "https://images.unsplash.com/photo-1504705759706-c5ee7158f8bb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGphaXB1cnxlbnwwfHwwfHx8MA%3D%3D",
    "best_time": "October to March",
    "top_attractions": ["Hawa Mahal", "Amber Fort", "City Palace", "Jantar Mantar"],
    "hotels": [
      {"name":"The Oberoi Rajvilas","rating":5,"price":"₹25,000/night","location":"Goner Rd, Jaipur","image":"https://example.com/oberoi_rajvilas.jpg","description":"Luxury heritage resort with large gardens and traditional Rajasthani architecture."},
      {"name":"Rambagh Palace","rating":5,"price":"₹30,000/night","location":"Bhawani Singh Rd, Jaipur","image":"https://example.com/rambagh_palace.jpg","description":"Historic palace-turned-hotel with royal rooms and fine dining."},
      {"name":"ITC Rajputana","rating":5,"price":"₹14,000/night","location":"Palace Road, Jaipur","image":"https://example.com/itc_rajputana.jpg","description":"Upscale hotel with contemporary comforts and city views."},
      {"name":"Jaipur Marriott Hotel","rating":5,"price":"₹12,000/night","location":"Jawahar Circle, Jaipur","image":"https://example.com/jaipur_marriott.jpg","description":"Modern business hotel near major city attractions."},
      {"name":"Hilton Jaipur","rating":5,"price":"₹10,500/night","location":"Hawa Sadak, Jaipur","image":"https://example.com/hilton_jaipur.jpg","description":"International chain with pool, spa and conference facilities."},
      {"name":"Clarks Amer","rating":4,"price":"₹8,500/night","location":"Jawahar Lal Nehru Marg, Jaipur","image":"https://example.com/clarks_amer.jpg","description":"Long-standing comfortable hotel close to transport links."},
      {"name":"Radisson Blu Jaipur","rating":5,"price":"₹9,500/night","location":"Tonk Road, Jaipur","image":"https://example.com/radisson_jaipur.jpg","description":"Contemporary hotel with good dining options."},
      {"name":"Lemon Tree Premier","rating":4,"price":"₹6,500/night","location":"Tonk Road, Jaipur","image":"https://example.com/lemon_tree_jaipur.jpg","description":"Value-for-money hotel with modern amenities."},
      {"name":"Trident Jaipur","rating":5,"price":"₹11,500/night","location":"Amber Fort Rd, Jaipur","image":"https://example.com/trident_jaipur.jpg","description":"Serene property with scenic gardens and attentive service."},
      {"name":"Fortune Select Metropolitan","rating":4,"price":"₹7,000/night","location":"Near Nehru Palace, Jaipur","image":"https://example.com/fortune_metropolitan.jpg","description":"Well-located hotel offering comfortable stays for families and business travelers."}
    ]
  },
  {
    "id": 2,
    "name": "Goa",
    "state": "Goa",
    "description": "India's most popular beach destination known for nightlife, water sports, and Portuguese architecture.",
      "image": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29hfGVufDB8fDB8fHww",
    "best_time": "November to February",
    "top_attractions": ["Calangute Beach", "Basilica of Bom Jesus", "Aguada Fort", "Dudhsagar Waterfalls"],
    "hotels": [
      {"name":"Taj Exotica Resort & Spa","rating":5,"price":"₹20,000/night","location":"Benaulim, South Goa","image":"https://example.com/taj_exotica.jpg","description":"Luxury beach resort with sprawling grounds and ocean views."},
      {"name":"The Leela Goa","rating":5,"price":"₹18,000/night","location":"Cavelossim","image":"https://example.com/leela_goa.jpg","description":"Upscale resort with lagoon-style pools and golf course."},
      {"name":"W Goa","rating":5,"price":"₹22,000/night","location":"Vagator","image":"https://example.com/w_goa.jpg","description":"Trendy beachfront hotel with lively F&B and nightlife."},
      {"name":"Taj Fort Aguada Resort","rating":5,"price":"₹17,500/night","location":"Sinquerim","image":"https://example.com/taj_fort_aguada.jpg","description":"Historic property near Aguada Fort with luxury amenities."},
      {"name":"Cidade de Goa","rating":4,"price":"₹9,000/night","location":"Vainguinim Beach","image":"https://example.com/cidade_de_goa.jpg","description":"Resort with family-friendly facilities and multiple restaurants."},
      {"name":"Alila Diwa Goa","rating":5,"price":"₹12,500/night","location":"Majorda","image":"https://example.com/alila_diwa.jpg","description":"Stylish resort set among paddy fields with contemporary design."},
      {"name":"Novotel Goa Resort & Spa","rating":4,"price":"₹8,500/night","location":"Candolim","image":"https://example.com/novotel_goa.jpg","description":"Comfortable international chain with good service."},
      {"name":"Cidade de Sol Boutique","rating":4,"price":"₹6,000/night","location":"Calangute","image":"https://example.com/cidade_sol.jpg","description":"Small boutique hotel close to beaches and markets."},
      {"name":"Ramada Caravela Beach Resort","rating":4,"price":"₹7,500/night","location":"Nagoa","image":"https://example.com/ramada_caravela.jpg","description":"Large resort with multiple pools and activities."},
      {"name":"Taj Holiday Village Resort","rating":4,"price":"₹9,000/night","location":"Colva","image":"https://example.com/taj_holiday_village.jpg","description":"Resort with Goan-style cottages and beachfront access."}
    ]
  },
  {
    "id": 3,
    "name": "Agra",
    "state": "Uttar Pradesh",
    "description": "Home of the iconic Taj Mahal, Agra represents Mughal architecture at its peak.",
      "image": "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWdyYXxlbnwwfHwwfHx8MA%3D%3D",
    "best_time": "November to February",
    "top_attractions": ["Taj Mahal", "Agra Fort", "Mehtab Bagh", "Fatehpur Sikri"],
    "hotels": [
      {"name":"The Oberoi Amarvilas","rating":5,"price":"₹28,000/night","location":"Taj Ganj, Agra","image":"https://example.com/oberoi_amarvilas.jpg","description":"Prime luxury hotel with direct Taj Mahal views from many rooms."},
      {"name":"ITC Mughal, a Luxury Collection Hotel","rating":5,"price":"₹15,000/night","location":"Taj Ganj","image":"https://example.com/itc_mughal.jpg","description":"Lavish property inspired by Mughal architecture with extensive gardens."},
      {"name":"Taj Hotel & Convention Centre, Agra","rating":5,"price":"₹12,000/night","location":"Taj Nagri","image":"https://example.com/taj_agra.jpg","description":"Large hotel near major attractions with modern amenities."},
      {"name":"Marriott Agra","rating":5,"price":"₹10,000/night","location":"Nagina Wala Bazar","image":"https://example.com/marriott_agra.jpg","description":"International standard hotel suited for business and leisure."},
      {"name":"Courtyard by Marriott Agra","rating":4,"price":"₹8,000/night","location":"GM Road","image":"https://example.com/courtyard_agra.jpg","description":"Comfortable mid-range option with reliable service."},
      {"name":"Hotel Clarks Shiraz","rating":4,"price":"₹4,500/night","location":"Fatehabad Road","image":"https://example.com/clarks_shiraz.jpg","description":"Popular mid-market hotel with good location."},
      {"name":"Crystal Sarovar Premiere","rating":4,"price":"₹6,500/night","location":"Sanjay Place","image":"https://example.com/crystal_sarovar.jpg","description":"Well-appointed hotel with pool and dining."},
      {"name":"Howard Plaza The Fern","rating":4,"price":"₹5,500/night","location":"Taj Nagri Phase 2","image":"https://example.com/howard_plaza.jpg","description":"Comfortable hotel near tourist spots."},
      {"name":"Hotel Taj Resorts","rating":3,"price":"₹3,000/night","location":"Tajganj","image":"https://example.com/taj_resorts_agra.jpg","description":"Budget-friendly hotel a short drive from the Taj."},
      {"name":"Zoya-Emma Hotel & Spa","rating":4,"price":"₹6,000/night","location":"Shastripuram","image":"https://example.com/zoya_emma.jpg","description":"Boutique-style hotel with spa services."}
    ]
  },
  {
    "id": 4,
    "name": "Manali",
    "state": "Himachal Pradesh",
    "description": "A beautiful hill station known for snow, mountains, adventure sports, and scenic views.",
      "image": "https://images.unsplash.com/photo-1597167231350-d057a45dc868?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFuYWxpfGVufDB8fDB8fHww",
    "best_time": "October to February",
    "top_attractions": ["Solang Valley", "Rohtang Pass", "Hidimba Temple", "Old Manali"],
    "hotels": [
      {"name":"The Himalayan","rating":5,"price":"₹9,000/night","location":"Old Manali","image":"https://example.com/the_himalayan_manali.jpg","description":"Upscale property with mountain views and cozy rooms."},
      {"name":"Solang Valley Resort","rating":4,"price":"₹6,500/night","location":"Solang Valley","image":"https://example.com/solang_resort.jpg","description":"Ideal for adventure seekers near skiing zones."},
      {"name":"Apple Country Resort","rating":4,"price":"₹5,500/night","location":"Manali Main","image":"https://example.com/apple_country.jpg","description":"Comfortable resort with gardens and balconies."},
      {"name":"Span Resort and Spa","rating":5,"price":"₹8,500/night","location":"Log Hut, Manali","image":"https://example.com/span_resort.jpg","description":"Luxury chalet-style resort with spa services."},
      {"name":"Johnson Lodge & Spa","rating":4,"price":"₹6,000/night","location":"Old Manali","image":"https://example.com/johnson_lodge.jpg","description":"Popular property offering good food and views."},
      {"name":"Hotel Snow Park","rating":3,"price":"₹3,500/night","location":"Mall Road","image":"https://example.com/snow_park.jpg","description":"Budget-friendly hotel in the town center."},
      {"name":"Manu Allaya Resort","rating":4,"price":"₹5,000/night","location":"Near Hidimba Temple","image":"https://example.com/manu_allaya.jpg","description":"Mid-range resort suitable for families."},
      {"name":"The Manali Inn","rating":3,"price":"₹2,800/night","location":"Mall Road","image":"https://example.com/manali_inn.jpg","description":"Basic accommodation very close to markets."},
      {"name":"River Country Resort","rating":4,"price":"₹5,200/night","location":"Beas River Bank","image":"https://example.com/river_country.jpg","description":"Resort with river views and outdoor seating."},
      {"name":"Hotel Mountain Top","rating":4,"price":"₹4,500/night","location":"Solan","image":"https://example.com/mountain_top.jpg","description":"Good value hotel with mountain vistas."}
    ]
  },
  {
    "id": 5,
    "name": "Mumbai",
    "state": "Maharashtra",
    "description": "The city of dreams, famous for Bollywood, nightlife, beaches, and Victorian architecture.",
      "image": "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bXVtYmFpfGVufDB8fDB8fHww",
    "best_time": "October to February",
    "top_attractions": ["Gateway of India", "Marine Drive", "Juhu Beach", "Elephanta Caves"],
    "hotels": [
      {"name":"The Taj Mahal Palace","rating":5,"price":"₹28,000/night","location":"Colaba","image":"https://example.com/taj_mahal_palace.jpg","description":"Iconic luxury hotel facing the Gateway of India."},
      {"name":"The Oberoi, Mumbai","rating":5,"price":"₹22,000/night","location":"Nariman Point","image":"https://example.com/oberoi_mumbai.jpg","description":"Elegant hotel known for impeccable service and sea views."},
      {"name":"ITC Maratha, a Luxury Collection Hotel","rating":5,"price":"₹14,000/night","location":"Andheri","image":"https://example.com/itc_maratha.jpg","description":"Grandeur property with large banquet spaces."},
      {"name":"JW Marriott Mumbai Sahar","rating":5,"price":"₹12,000/night","location":"Near Airport","image":"https://example.com/jw_marriott_mumbai.jpg","description":"Popular for business travelers and transit stays."},
      {"name":"Trident Nariman Point","rating":5,"price":"₹11,000/night","location":"Nariman Point","image":"https://example.com/trident_nariman.jpg","description":"Upscale hotel with sea-facing rooms."},
      {"name":"The Lalit Mumbai","rating":5,"price":"₹9,000/night","location":"Andheri East","image":"https://example.com/the_lalit_mumbai.jpg","description":"Large hotel with multiple dining options."},
      {"name":"Sahara Star","rating":5,"price":"₹10,500/night","location":"Near Airport","image":"https://example.com/sahara_star.jpg","description":"Luxury property with unique design and amenities."},
      {"name":"Residency Hotel - Juhu","rating":4,"price":"₹6,000/night","location":"Juhu","image":"https://example.com/residency_juhu.jpg","description":"Comfortable stay close to Juhu Beach."},
      {"name":"Hotel Marine Plaza","rating":4,"price":"₹7,500/night","location":"Marine Drive","image":"https://example.com/marine_plaza.jpg","description":"Good location on the seafront with pleasant views."},
      {"name":"The Gordon House Hotel","rating":4,"price":"₹5,500/night","location":"Colaba","image":"https://example.com/gordon_house.jpg","description":"Boutique hotel within walking distance to major attractions."}
    ]
  },
  {
    "id": 6,
    "name": "Kolkata",
    "state": "West Bengal",
    "description": "Known as the Cultural Capital of India with colonial architecture, art, literature, and food.",
      "image": "https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a29sa2F0YXxlbnwwfHwwfHx8MA%3D%3D",
    "best_time": "October to March",
    "top_attractions": ["Victoria Memorial", "Howrah Bridge", "Eco Park", "Indian Museum"],
    "hotels": [
      {"name":"The Oberoi Grand","rating":5,"price":"₹14,000/night","location":"Bow Barracks, Esplanade","image":"https://example.com/oberoi_grand_kolkata.jpg","description":"Heritage luxury hotel in the heart of the city."},
      {"name":"Taj Bengal","rating":5,"price":"₹12,000/night","location":"Ballygunge","image":"https://example.com/taj_bengal.jpg","description":"Upscale hotel with large gardens and fine dining."},
      {"name":"ITC Royal Bengal","rating":5,"price":"₹13,000/night","location":"Kolkata Airport Road","image":"https://example.com/itc_royal_bengal.jpg","description":"Large luxury hotel with contemporary Bengali motifs."},
      {"name":"The Park Kolkata","rating":5,"price":"₹9,000/night","location":"Park Street","image":"https://example.com/the_park_kolkata.jpg","description":"Stylish hotel known for nightlife and central location."},
      {"name":"Novotel Kolkata Hotel & Residences","rating":4,"price":"₹6,500/night","location":"Salt Lake","image":"https://example.com/novotel_kolkata.jpg","description":"Good for business travelers, modern facilities."},
      {"name":"Hyatt Regency Kolkata","rating":5,"price":"₹10,500/night","location":"Salt Lake","image":"https://example.com/hyatt_regency_kolkata.jpg","description":"Large international-standard hotel with pool and banquet halls."},
      {"name":"The Gateway Hotel EM Bypass","rating":4,"price":"₹6,000/night","location":"EM Bypass","image":"https://example.com/gateway_embypass.jpg","description":"Convenient for outbound travel and business events."},
      {"name":"Swissôtel Kolkata","rating":5,"price":"₹11,000/night","location":"Sector V, Salt Lake","image":"https://example.com/swissotel_kolkata.jpg","description":"Premium business hotel near IT hub."},
      {"name":"The Lalit Great Eastern Kolkata","rating":5,"price":"₹9,500/night","location":"Esplanade","image":"https://example.com/lalit_great_eastern.jpg","description":"Historic hotel blending colonial charm and modern comforts."},
      {"name":"Fortune Park Panchwati","rating":4,"price":"₹5,000/night","location":"Park Street","image":"https://example.com/fortune_park.jpg","description":"Reliable mid-range option in central Kolkata."}
    ]
  },
  {
    "id": 7,
    "name": "Delhi",
    "state": "Delhi",
    "description": "India’s capital with historic monuments, markets, food, and modern city life.",
      "image": "https://plus.unsplash.com/premium_photo-1661919589683-f11880119fb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGVsaGl8ZW58MHx8MHx8fDA%3D",
    "best_time": "October to March",
    "top_attractions": ["Red Fort", "India Gate", "Qutub Minar", "Lotus Temple"],
    "hotels": [
      {"name":"The Imperial New Delhi","rating":5,"price":"₹18,000/night","location":"Janpath","image":"https://example.com/imperial_delhi.jpg","description":"Iconic heritage hotel with colonial-era elegance."},
      {"name":"Taj Palace, New Delhi","rating":5,"price":"₹16,000/night","location":"Chanakyapuri","image":"https://example.com/taj_palace_delhi.jpg","description":"Luxury hotel popular with diplomats and business travelers."},
      {"name":"The Leela Palace","rating":5,"price":"₹20,000/night","location":"Chanakyapuri","image":"https://example.com/leela_palace_delhi.jpg","description":"Grand property with opulent interiors and fine dining."},
      {"name":"ITC Maurya","rating":5,"price":"₹15,000/night","location":"Sardar Patel Marg","image":"https://example.com/itc_maurya.jpg","description":"Prestigious hotel known for hospitality and large events."},
      {"name":"JW Marriott New Delhi Aerocity","rating":5,"price":"₹12,000/night","location":"Aerocity","image":"https://example.com/jw_marriott_aerocity.jpg","description":"Modern luxury near the international airport."},
      {"name":"Hyatt Regency Delhi","rating":5,"price":"₹10,000/night","location":"Bhikaji Cama Place","image":"https://example.com/hyatt_regency_delhi.jpg","description":"Popular for business conferences and events."},
      {"name":"The Claridges","rating":5,"price":"₹11,000/night","location":"Aurangzeb Road","image":"https://example.com/claridges.jpg","description":"Well-known upscale hotel with gardened grounds."},
      {"name":"Roseate House New Delhi","rating":5,"price":"₹9,500/night","location":"Gurgaon Border","image":"https://example.com/roseate_house.jpg","description":"Contemporary luxury with strong business facilities."},
      {"name":"Aloft New Delhi Aerocity","rating":4,"price":"₹6,500/night","location":"Aerocity","image":"https://example.com/aloft_aerocity.jpg","description":"Stylish mid-range option ideal for transit stays."},
      {"name":"Hotel Ajanta","rating":3,"price":"₹3,000/night","location":"Paharganj","image":"https://example.com/hotel_ajanta.jpg","description":"Budget-friendly, popular with tourists for location and price."}
    ]
  },
  {
    "id": 8,
    "name": "Udaipur",
    "state": "Rajasthan",
    "description": "The City of Lakes, famous for palaces, lakes, and romantic views.",
      "image": "https://images.unsplash.com/photo-1589901164570-f9de6556e1c1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dWRhaXB1cnxlbnwwfHwwfHx8MA%3D%3D",
    "best_time": "September to March",
    "top_attractions": ["City Palace", "Lake Pichola", "Jag Mandir", "Fateh Sagar Lake"],
    "hotels": [
      {"name":"Taj Lake Palace","rating":5,"price":"₹35,000/night","location":"Lake Pichola","image":"https://example.com/taj_lake_palace.jpg","description":"Floating palace hotel offering unparalleled lake views."},
      {"name":"The Leela Palace Udaipur","rating":5,"price":"₹22,000/night","location":"Tribal Research Centre Rd","image":"https://example.com/leela_udaipur.jpg","description":"Luxury hotel with lakeside location and refined service."},
      {"name":"The Oberoi Udaivilas","rating":5,"price":"₹28,000/night","location":"Haridasji Ki Magri","image":"https://example.com/oberoi_udaivilas.jpg","description":"Lavish property with expansive gardens and pool."},
      {"name":"Radisson Blu Udaipur Palace Resort & Spa","rating":5,"price":"₹9,000/night","location":"Khan Magri","image":"https://example.com/radisson_udaipur.jpg","description":"Comfortable resort with modern amenities."},
      {"name":"Trident Udaipur","rating":5,"price":"₹11,000/night","location":"Hiran Magri","image":"https://example.com/trident_udaipur.jpg","description":"Upscale hotel popular with families and couples."},
      {"name":"Jagat Niwas Palace Hotel","rating":4,"price":"₹6,000/night","location":"Gangaur Ghat","image":"https://example.com/jagat_niwas.jpg","description":"Heritage hotel on the lakefront with old-world charm."},
      {"name":"Mewar Haveli","rating":4,"price":"₹5,500/night","location":"City Palace Road","image":"https://example.com/mewar_haveli.jpg","description":"Boutique heritage property close to main attractions."},
      {"name":"Hotel Lakend","rating":3,"price":"₹3,500/night","location":"Near Fateh Sagar Lake","image":"https://example.com/hotel_lakend.jpg","description":"Budget option with lake views and basic amenities."},
      {"name":"Fateh Niwas","rating":3,"price":"₹3,200/night","location":"Bansi Ghat","image":"https://example.com/fateh_niwas.jpg","description":"Simple hotel with convenient access to boat rides."},
      {"name":"Hilton Udaipur Resort & Spa","rating":5,"price":"₹12,000/night","location":"Ratanada","image":"https://example.com/hilton_udaipur.jpg","description":"Modern resort with spa and conference facilities."}
    ]
  },
  {
    "id": 9,
    "name": "Varanasi",
    "state": "Uttar Pradesh",
    "description": "World’s oldest living city known for ghats, temples, and spiritual vibes.",
      "image": "https://media.istockphoto.com/id/537988165/photo/varanasi.webp?a=1&b=1&s=612x612&w=0&k=20&c=12qNJSzaD01LG-v0C0VZhv6tp7HTLnGtBK-a0rvpRiw=",
    "best_time": "October to March",
    "top_attractions": ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Manikarnika Ghat", "Sarnath"],
    "hotels": [
      {"name":"Taj Nadesar Palace","rating":5,"price":"₹14,000/night","location":"Nadesar Palace Road","image":"https://example.com/taj_nadesar.jpg","description":"Heritage palace with tranquil gardens."},
      {"name":"BrijRama Palace","rating":4,"price":"₹6,000/night","location":"Assi Ghat","image":"https://example.com/brijrama_palace.jpg","description":"Heritage property on the Ganges with terrace views."},
      {"name":"Ramada Plaza JHV Varanasi","rating":4,"price":"₹6,500/night","location":"Ramnagar","image":"https://example.com/ramada_varanasi.jpg","description":"Modern hotel with comfortable rooms and dining."},
      {"name":"Hotel Surya","rating":3,"price":"₹2,800/night","location":"Near Dashashwamedh Ghat","image":"https://example.com/hotel_surya.jpg","description":"Budget option very close to main ghats."},
      {"name":"Courtyard by Marriott Varanasi","rating":5,"price":"₹9,000/night","location":"Vasant Kunj Road","image":"https://example.com/courtyard_varanasi.jpg","description":"Contemporary hotel with good services."},
      {"name":"Hotel Ganges Grand","rating":3,"price":"₹3,200/night","location":"Dashashwamedh Ghat","image":"https://example.com/ganges_grand.jpg","description":"Simple accommodation with rooftop views."},
      {"name":"Nadesar Palace Heritage","rating":4,"price":"₹7,000/night","location":"Nadesar","image":"https://example.com/nadesar_heritage.jpg","description":"Smaller heritage hotel with personalized service."},
      {"name":"Pride Plaza Hotel Varanasi","rating":4,"price":"₹6,800/night","location":"Ajagara","image":"https://example.com/pride_plaza_varanasi.jpg","description":"Comfortable business hotel with event spaces."},
      {"name":"Hotel Clarks Varanasi","rating":4,"price":"₹5,500/night","location":"Kasi Viswanath Road","image":"https://example.com/clarks_varanasi.jpg","description":"Popular mid-range hotel for tourists."},
      {"name":"Ganges View Hotel","rating":3,"price":"₹3,500/night","location":"Assi Ghat","image":"https://example.com/ganges_view.jpg","description":"Budget-friendly with terrace overlooking the river."}
    ]
  },
  {
    "id": 10,
    "name": "Rishikesh",
    "state": "Uttarakhand",
    "description": "The Yoga Capital of the World, known for Ganga aarti and adventure sports.",
      "image": "https://images.unsplash.com/photo-1607406374368-809f8ec7f118?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UmlzaGlrZXNofGVufDB8fDB8fHww",
    "best_time": "September to November",
    "top_attractions": ["Lakshman Jhula", "Triveni Ghat", "Ram Jhula", "River Rafting"],
    "hotels": [
      {"name":"Ananda in the Himalayas (nearby)","rating":5,"price":"₹25,000/night","location":"Bir-Nauni (near Rishikesh)","image":"https://example.com/ananda.jpg","description":"World-class spa and wellness resort in the Himalayan foothills."},
      {"name":"Aloha on the Ganges","rating":4,"price":"₹5,000/night","location":"Rishikesh Main","image":"https://example.com/aloha_ganges.jpg","description":"Popular river-facing hotel with yoga programs."},
      {"name":"Ganga Kinare - A Riverside Boutique Hotel","rating":4,"price":"₹6,500/night","location":"Near Ganga Bank","image":"https://example.com/ganga_kinare.jpg","description":"Charming boutique hotel on the riverbank."},
      {"name":"EllBee Ganga View","rating":3,"price":"₹3,500/night","location":"Rishikesh","image":"https://example.com/ellbee_ganga.jpg","description":"Comfortable hotel with good views and basic amenities."},
      {"name":"Banjaar Tola","rating":4,"price":"₹7,000/night","location":"Rishikesh Outskirts","image":"https://example.com/banjaar_tola.jpg","description":"Eco-friendly retreat focused on nature and wellness."},
      {"name":"Parmarth Niketan Guest Rooms (nearby stay)","rating":3,"price":"₹2,000/night","location":"Pipalkoti Road","image":"https://example.com/parmarth_guest.jpg","description":"Simple rooms near the famous ashram."},
      {"name":"Live Free Hostel & Camps","rating":3,"price":"₹1,200/night","location":"Laxman Jhula Area","image":"https://example.com/live_free.jpg","description":"Backpacker-friendly accommodation and camping options."},
      {"name":"Hotel Ishan","rating":3,"price":"₹2,800/night","location":"Near Ram Jhula","image":"https://example.com/hotel_ishan.jpg","description":"Basic clean rooms with rooftop views."},
      {"name":"The Glasshouse on the Ganges","rating":4,"price":"₹6,000/night","location":"Rishikesh","image":"https://example.com/glasshouse.jpg","description":"Boutique property with modern design and river views."},
      {"name":"Aloha on the Ganges Luxury Camp","rating":4,"price":"₹4,500/night","location":"Campgrounds","image":"https://example.com/aloha_camp.jpg","description":"Glamorous camping experience by the river."}
    ]
  },
  {
    "id": 11,
    "name": "Shimla",
    "state": "Himachal Pradesh",
    "description": "A popular hill station known for colonial charm and snowfall.",
      "image": "https://plus.unsplash.com/premium_photo-1697729733902-f8c92710db07?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2hpbWxhfGVufDB8fDB8fHww",
    "best_time": "October to February",
    "top_attractions": ["Mall Road", "Kufri", "Jakhu Temple", "Christ Church"],
    "hotels": [
      {"name":"The Oberoi Cecil","rating":5,"price":"₹14,000/night","location":"Mall Road","image":"https://example.com/oberoi_cecil.jpg","description":"Historic colonial hotel with classic charm."},
      {"name":"Wildflower Hall, An Oberoi Resort (near Shimla)","rating":5,"price":"₹22,000/night","location":"Chharabra","image":"https://example.com/wildflower_hall.jpg","description":"Luxury mountain resort with panoramic Himalayan views."},
      {"name":"Clarkes Hotel","rating":4,"price":"₹6,000/night","location":"Mall Road","image":"https://example.com/clarkes_shimla.jpg","description":"Comfortable stay in a central location."},
      {"name":"The Laurels Resort","rating":4,"price":"₹5,500/night","location":"Chail Road","image":"https://example.com/laurels_resort.jpg","description":"Good mid-range option with scenic surroundings."},
      {"name":"Radisson Hotel Shimla","rating":4,"price":"₹7,000/night","location":"New Shimla","image":"https://example.com/radisson_shimla.jpg","description":"Modern amenities and comfortable rooms."},
      {"name":"Hotel Willow Banks","rating":3,"price":"₹3,000/night","location":"Mall Road","image":"https://example.com/willow_banks.jpg","description":"Budget-friendly option in town."},
      {"name":"Honeymoon Inn Shimla","rating":3,"price":"₹2,800/night","location":"Shimla","image":"https://example.com/honeymoon_inn.jpg","description":"Popular with couples and small families."},
      {"name":"Grey Hotel Shimla","rating":4,"price":"₹6,500/night","location":"Near Mall Road","image":"https://example.com/grey_hotel.jpg","description":"Boutique hotel with warm interiors."},
      {"name":"Summit Fern Resort","rating":4,"price":"₹5,200/night","location":"Shimla Hills","image":"https://example.com/summit_fern.jpg","description":"Quiet hillside resort with good service."},
      {"name":"Hotel Combermere","rating":3,"price":"₹3,200/night","location":"Mall Road","image":"https://example.com/combermere.jpg","description":"Simple hotel close to main attractions."}
    ]
  },
  {
    "id": 12,
    "name": "Ooty",
    "state": "Tamil Nadu",
    "description": "The Queen of Hill Stations known for greenery, lakes, and tea gardens.",
      "image": "https://images.unsplash.com/photo-1638886540342-240980f60d25?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8b290eXxlbnwwfHwwfHx8MA%3D%3D",
    "best_time": "October to June",
    "top_attractions": ["Ooty Lake", "Botanical Garden", "Doddabetta Peak", "Tea Factory"],
    "hotels": [
      {"name":"Savoy Ooty - IHCL SeleQtions","rating":5,"price":"₹10,000/night","location":"Charing Cross","image":"https://example.com/savoy_ooty.jpg","description":"Colonial-era luxury hotel with charming gardens."},
      {"name":"Glenmore Resort & Spa","rating":4,"price":"₹6,000/night","location":"Near Doddabetta","image":"https://example.com/glenmore.jpg","description":"Resort with panoramic hill views."},
      {"name":"Fortune Resorts Fern Hill","rating":4,"price":"₹5,500/night","location":"Ooty","image":"https://example.com/fortune_fern.jpg","description":"Comfortable mid-range resort with facilities."},
      {"name":"Sinclairs Retreat Ooty","rating":4,"price":"₹6,200/night","location":"Upper Ooty","image":"https://example.com/sinclairs_ooty.jpg","description":"Hilltop resort with pleasant surroundings."},
      {"name":"Sterling Ooty Elk Hill","rating":4,"price":"₹5,800/night","location":"Elk Hill","image":"https://example.com/sterling_ooty.jpg","description":"Good family-friendly resort in Ooty hills."},
      {"name":"Hotel Lakeview","rating":3,"price":"₹3,200/night","location":"Ooty Lake","image":"https://example.com/hotel_lakeview_ooty.jpg","description":"Simple hotel close to the lake and attractions."},
      {"name":"Hotel Meadow","rating":3,"price":"₹2,800/night","location":"Ooty Bazaar","image":"https://example.com/hotel_meadow.jpg","description":"Budget stay with decent amenities."},
      {"name":"Club Mahindra Derby Green","rating":4,"price":"₹7,000/night","location":"Ooty","image":"https://example.com/club_mahindra_derby.jpg","description":"Family resort with activities and good views."},
      {"name":"The Carlton Ooty","rating":4,"price":"₹6,500/night","location":"Ooty","image":"https://example.com/carlton_ooty.jpg","description":"Upscale option near central Ooty."},
      {"name":"Mountview Manor","rating":3,"price":"₹3,500/night","location":"Ooty","image":"https://example.com/mountview_manor.jpg","description":"Cozy guesthouse with homely atmosphere."}
    ]
  },
  {
    "id": 13,
    "name": "Mysore",
    "state": "Karnataka",
    "description": "Famous for its royal heritage, palaces, and Dasara festival.",
      "image": "https://images.unsplash.com/photo-1600112356915-089abb8fc71a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bXlzb3JlfGVufDB8fDB8fHww",
    "best_time": "October to February",
    "top_attractions": ["Mysore Palace", "Chamundi Hills", "Brindavan Gardens", "Zoo"],
    "hotels": [
      {"name":"The Windflower Resort & Spa","rating":4,"price":"₹6,500/night","location":"Near Mysore Palace","image":"https://example.com/windflower_mysore.jpg","description":"Comfortable resort with spa and pool."},
      {"name":"Radisson Blu Plaza Hotel Mysore","rating":5,"price":"₹8,500/night","location":"V.V. Mohalla","image":"https://example.com/radisson_mysore.jpg","description":"Modern hotel suited for business and leisure."},
      {"name":"Royal Orchid Metropole","rating":4,"price":"₹6,000/night","location":"Ashoka Road","image":"https://example.com/royal_orchid_metropole.jpg","description":"Heritage-style property with good service."},
      {"name":"Hotel Pai Vista","rating":3,"price":"₹3,000/night","location":"Near Bus Stand","image":"https://example.com/pai_vista.jpg","description":"Budget friendly and centrally located."},
      {"name":"Country Inn & Suites by Radisson","rating":4,"price":"₹5,500/night","location":"Hebbal","image":"https://example.com/country_inn_mysore.jpg","description":"Reliable mid-range chain hotel."},
      {"name":"Lalitha Mahal Palace Hotel","rating":5,"price":"₹10,000/night","location":"Lalitha Mahal Road","image":"https://example.com/lalitha_mahal.jpg","description":"Palace hotel with regal architecture."},
      {"name":"Southern Star Mysore","rating":4,"price":"₹5,800/night","location":"Srirampura","image":"https://example.com/southern_star.jpg","description":"Well-appointed hotel with modern amenities."},
      {"name":"Hotel Roopa","rating":3,"price":"₹2,800/night","location":"Near Railway Station","image":"https://example.com/hotel_roopa.jpg","description":"Popular budget hotel for tourists."},
      {"name":"Green Hotel Mysore","rating":4,"price":"₹4,500/night","location":"Gokulam","image":"https://example.com/green_hotel.jpg","description":"Eco-conscious property with comfortable rooms."},
      {"name":"Fortune JP Palace","rating":4,"price":"₹6,200/night","location":"Hebbal","image":"https://example.com/fortune_jp.jpg","description":"Convenient for business travelers with good conference facilities."}
    ]
  },
  {
    "id": 14,
    "name": "Darjeeling",
    "state": "West Bengal",
    "description": "Known for tea gardens, toy train, and beautiful views of Kanchenjunga.",
      "image": "https://media.istockphoto.com/id/512978969/photo/darjeeling-town-and-tea-plantation-with-himalaya-mountains.webp?a=1&b=1&s=612x612&w=0&k=20&c=SJ03zILzRXHk7Wo44EQPsitm4MZ5YunfRMgZs9Wh50g=",
    "best_time": "April to June",
    "top_attractions": ["Tiger Hill", "Toy Train", "Tea Gardens", "Batasia Loop"],
    "hotels": [
      {"name":"Mayfair Darjeeling","rating":5,"price":"₹9,500/night","location":"Lebong Cart Rd","image":"https://example.com/mayfair_darjeeling.jpg","description":"Premium mountain resort with panoramic views."},
      {"name":"Windamere Hotel","rating":4,"price":"₹7,000/night","location":"Dr Zakir Hussain Rd","image":"https://example.com/windamere.jpg","description":"Colonial-era hotel with historic charm."},
      {"name":"Summit Grace","rating":4,"price":"₹5,500/night","location":"Near Chowrasta","image":"https://example.com/summit_grace.jpg","description":"Comfortable stay close to main attractions."},
      {"name":"Dekeling Hotel","rating":3,"price":"₹3,200/night","location":"Church Rd","image":"https://example.com/dekeling.jpg","description":"Budget-friendly options with good views."},
      {"name":"Hotel Tibet International","rating":3,"price":"₹2,800/night","location":"Lebong Cart Rd","image":"https://example.com/tibet_international.jpg","description":"Simple hotel with convenient access."},
      {"name":"Glenburn Tea Estate (luxury cottages)","rating":5,"price":"₹12,000/night","location":"Near Darjeeling","image":"https://example.com/glenburn.jpg","description":"Tea estate cottages offering immersive nature stays."},
      {"name":"The Elgin","rating":4,"price":"₹6,800/night","location":"Dr Zakir Hussain Rd","image":"https://example.com/elgin_darjeeling.jpg","description":"Heritage property with elegant interiors."},
      {"name":"Hotel Dekeling","rating":3,"price":"₹3,000/night","location":"Darjeeling Bazaar","image":"https://example.com/hotel_dekeling2.jpg","description":"Basic accommodation suited for budget travelers."},
      {"name":"Hidden Valley Resort","rating":4,"price":"₹5,000/night","location":"Near Tea Gardens","image":"https://example.com/hidden_valley.jpg","description":"Quiet resort with garden views."},
      {"name":"The Elgin Heritage","rating":4,"price":"₹7,000/night","location":"Lebong Cart Rd","image":"https://example.com/elgin_heritage.jpg","description":"Comfortable stay with colonial ambience."}
    ]
  },
  {
    "id": 15,
    "name": "Hyderabad",
    "state": "Telangana",
    "description": "City of Pearls known for Charminar, biryani, and tech hub.",
      "image": "https://images.unsplash.com/photo-1551161242-b5af797b7233?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aHlkZXJhYmFkfGVufDB8fDB8fHww",
    "best_time": "October to February",
    "top_attractions": ["Charminar", "Golconda Fort", "Ramoji Film City", "Hussain Sagar"],
    "hotels": [
      {"name":"Taj Falaknuma Palace","rating":5,"price":"₹28,000/night","location":"Khairatabad","image":"https://example.com/taj_falaknuma.jpg","description":"Opulent palace hotel with historic grandeur."},
      {"name":"ITC Kohenur, a Luxury Collection Hotel","rating":5,"price":"₹12,000/night","location":"HITEC City","image":"https://example.com/itc_kohenur.jpg","description":"Modern luxury near the technology corridor."},
      {"name":"Trident Hyderabad","rating":5,"price":"₹10,000/night","location":"HITEC City","image":"https://example.com/trident_hyderabad.jpg","description":"Upscale hotel for business travelers."},
      {"name":"Hyatt Hyderabad Gachibowli","rating":5,"price":"₹11,000/night","location":"Gachibowli","image":"https://example.com/hyatt_gachibowli.jpg","description":"Luxury hotel close to IT parks and stadiums."},
      {"name":"Novotel Hyderabad Convention Centre","rating":4,"price":"₹7,500/night","location":"HITEC City","image":"https://example.com/novotel_hyd.jpg","description":"Convenient for events and conferences."},
      {"name":"Park Hyatt Hyderabad","rating":5,"price":"₹15,000/night","location":"Banjara Hills","image":"https://example.com/park_hyatt_hyd.jpg","description":"Premium luxury with refined amenities."},
      {"name":"The Golkonda Hotel","rating":4,"price":"₹5,500/night","location":"Abids","image":"https://example.com/golkonda_hotel.jpg","description":"Well-known local hotel with good service."},
      {"name":"Lemon Tree Premier, HITEC City","rating":4,"price":"₹6,000/night","location":"HITEC City","image":"https://example.com/lemon_tree_hyd.jpg","description":"Value hotel with modern comforts."},
      {"name":"Marriott Hotel & Convention Centre","rating":5,"price":"₹12,000/night","location":"Hitech City","image":"https://example.com/marriott_hyd.jpg","description":"Large hotel suitable for business gatherings."},
      {"name":"Hotel Deccan Serai (nearby)","rating":4,"price":"₹6,500/night","location":"Banjara Hills","image":"https://example.com/deccan_serai.jpg","description":"Comfortable property with good dining options."}
    ]
  },
  {
    "id": 16,
    "name": "Chennai",
    "state": "Tamil Nadu",
    "description": "Known for beaches, temples, classical music, and South Indian food.",
      "image": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hlbm5haXxlbnwwfHwwfHx8MA%3D%3D",
    "best_time": "November to February",
    "top_attractions": ["Marina Beach", "Kapaleeshwarar Temple", "Fort St. George", "Elliot's Beach"],
    "hotels": [
      {"name":"ITC Grand Chola","rating":5,"price":"₹15,000/night","location":"Guindy","image":"https://example.com/itc_grand_chola.jpg","description":"Luxurious large property with South Indian touches."},
      {"name":"Taj Coromandel","rating":5,"price":"₹12,000/night","location":"T. Nagar","image":"https://example.com/taj_coromandel.jpg","description":"Prestigious hotel in the city center."},
      {"name":"The Leela Palace Chennai","rating":5,"price":"₹18,000/night","location":"Adyar","image":"https://example.com/leela_palace_chennai.jpg","description":"Opulent seaside property with elegant rooms."},
      {"name":"Radisson Blu Hotel GRT Chennai","rating":4,"price":"₹7,000/night","location":"T Nagar","image":"https://example.com/radisson_blu_chennai.jpg","description":"Reliable mid-upscale hotel with good amenities."},
      {"name":"Hyatt Regency Chennai","rating":5,"price":"₹9,500/night","location":"T. Nagar","image":"https://example.com/hyatt_regency_chennai.jpg","description":"Popular hotel for business and leisure guests."},
      {"name":"The Raintree Hotel St. Mary's Road","rating":4,"price":"₹6,500/night","location":"Alwarpet","image":"https://example.com/raintree_stmarys.jpg","description":"Well-regarded boutique hotel with good dining."},
      {"name":"Comfort Inn Chennai","rating":3,"price":"₹3,200/night","location":"Anna Salai","image":"https://example.com/comfort_inn_chennai.jpg","description":"Budget-friendly option with decent facilities."},
      {"name":"GRT Grand Chennai","rating":4,"price":"₹6,000/night","location":"Mount Road","image":"https://example.com/grt_grand.jpg","description":"Comfortable hotel close to major shopping zones."},
      {"name":"The Residency Towers","rating":4,"price":"₹5,500/night","location":"VT Road","image":"https://example.com/residency_towers.jpg","description":"Good value hotel for tourists and business travelers."},
      {"name":"Green Park Hotel Chennai","rating":3,"price":"₹3,500/night","location":"Near Beach","image":"https://example.com/green_park_chennai.jpg","description":"Simple accommodation with beach access."}
    ]
  },
  {
    "id": 17,
    "name": "Pune",
    "state": "Maharashtra",
    "description": "A cultural city known for forts, weather, and IT parks.",
      "image": "https://images.unsplash.com/photo-1618805714320-f8825019c1be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cHVuZXxlbnwwfHwwfHx8MA%3D%3D",
    "best_time": "October to February",
    "top_attractions": ["Shaniwar Wada", "Sinhagad Fort", "Aga Khan Palace", "Khadakwasla Lake"],
    "hotels": [
      {"name":"JW Marriott Pune","rating":5,"price":"₹12,000/night","location":"Senapati Bapat Road","image":"https://example.com/jw_marriott_pune.jpg","description":"Upscale hotel with pool and event spaces."},
      {"name":"The Westin Pune Koregaon Park","rating":5,"price":"₹11,000/night","location":"Koregaon Park","image":"https://example.com/westin_pune.jpg","description":"Luxury property near nightlife and dining hubs."},
      {"name":"Conrad Pune","rating":5,"price":"₹10,500/night","location":"Bund Garden","image":"https://example.com/conrad_pune.jpg","description":"Contemporary luxury with modern facilities."},
      {"name":"Hyatt Pune","rating":5,"price":"₹9,000/night","location":"Viman Nagar","image":"https://example.com/hyatt_pune.jpg","description":"Business hotel close to the airport."},
      {"name":"Novotel Pune Viman Nagar","rating":4,"price":"₹6,500/night","location":"Viman Nagar","image":"https://example.com/novotel_pune.jpg","description":"Popular with both tourists and corporate guests."},
      {"name":"Hotel Shreyas Pune","rating":3,"price":"₹3,200/night","location":"Deccan Gymkhana","image":"https://example.com/hotel_shreyas.jpg","description":"Budget-friendly hotel in central Pune."},
      {"name":"Bentley by Taj","rating":5,"price":"₹8,500/night","location":"Kalyani Nagar","image":"https://example.com/bentley_taj.jpg","description":"Stylish boutique hotel favored by travelers."},
      {"name":"Fariyas Hotel Pune","rating":4,"price":"₹5,800/night","location":"Camp Area","image":"https://example.com/fariyas_pune.jpg","description":"Comfortable urban hotel with easy access to attractions."},
      {"name":"The Corinthians Resort & Club","rating":4,"price":"₹7,000/night","location":"Wadgaon Sheri","image":"https://example.com/corinthians.jpg","description":"Resort-style property with leisure facilities."},
      {"name":"Hyatt Centric Pune","rating":4,"price":"₹6,000/night","location":"Kalyani Nagar","image":"https://example.com/hyatt_centric_pune.jpg","description":"Modern hotel close to business districts."}
    ]
  },
  {
    "id": 18,
    "name": "Ahmedabad",
    "state": "Gujarat",
    "description": "A UNESCO World Heritage City known for culture, food, and architecture.",
      "image": "https://plus.unsplash.com/premium_photo-1697730464803-fcede713753e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YWhtZWRhYmFkfGVufDB8fDB8fHww",
    "best_time": "November to February",
    "top_attractions": ["Sabarmati Ashram", "Kankaria Lake", "Jama Masjid", "Riverfront"],
    "hotels": [
      {"name":"Taj Skyline Ahmedabad","rating":5,"price":"₹10,500/night","location":"Vastrapur","image":"https://example.com/taj_skyline.jpg","description":"Modern luxury with convenient city access."},
      {"name":"Hyatt Centric MG Road Ahmedabad","rating":5,"price":"₹9,500/night","location":"C.G. Road","image":"https://example.com/hyatt_ahmedabad.jpg","description":"Upscale hotel near shopping and dining."},
      {"name":"Courtyard by Marriott Ahmedabad","rating":4,"price":"₹6,500/night","location":"Prahlad Nagar","image":"https://example.com/courtyard_ahmedabad.jpg","description":"Popular for business travel with good facilities."},
      {"name":"The House of MG","rating":4,"price":"₹8,000/night","location":"Ashram Road","image":"https://example.com/house_of_mg.jpg","description":"Heritage boutique hotel in a restored mansion."},
      {"name":"Fortune Landmark","rating":4,"price":"₹6,000/night","location":"CG Road","image":"https://example.com/fortune_landmark.jpg","description":"Reliable mid-range property with decent services."},
      {"name":"Hotel Novotel Ahmedabad","rating":4,"price":"₹6,800/night","location":"Vastrapur","image":"https://example.com/novotel_ahmedabad.jpg","description":"Comfortable international chain hotel."},
      {"name":"Lemon Tree Premier","rating":4,"price":"₹5,500/night","location":"Navrangpura","image":"https://example.com/lemon_tree_ahd.jpg","description":"Value hotel with modern amenities."},
      {"name":"Ginger Ahmedabad","rating":3,"price":"₹2,800/night","location":"Railway Station Area","image":"https://example.com/ginger_ahd.jpg","description":"Budget chain hotel with basic comforts."},
      {"name":"Radisson Blu Hotel Ahmedabad","rating":5,"price":"₹9,000/night","location":"S.G. Highway","image":"https://example.com/radisson_ahd.jpg","description":"Business-friendly property with spacious rooms."},
      {"name":"The Fern Ahmedabad","rating":4,"price":"₹6,000/night","location":"Sarkhej","image":"https://example.com/fern_ahd.jpg","description":"Eco-friendly hotel with good service."}
    ]
  },
  {
    "id": 19,
    "name": "Andaman & Nicobar",
    "state": "Andaman Islands",
    "description": "Famous for beaches, scuba diving, coral reefs, and tropical beauty.",
      "image": "https://images.unsplash.com/photo-1640618792277-b91f3199f6a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YW5kYW1hbiUyMGFuZCUyMG5pY29iYXIlMjBpc2xhbmRzfGVufDB8fDB8fHww",
    "best_time": "October to May",
    "top_attractions": ["Havelock Island", "Radhanagar Beach", "Cellular Jail", "Scuba Diving"],
    "hotels": [
      {"name":"Taj Exotica Resort & Spa, Andamans","rating":5,"price":"₹18,000/night","location":"Havelock Island","image":"https://example.com/taj_exotica_andamans.jpg","description":"Luxury beachfront resort with water activities."},
      {"name":"Barefoot at Havelock","rating":4,"price":"₹7,000/night","location":"Havelock Island","image":"https://example.com/barefoot_havelock.jpg","description":"Beachfront property offering relaxed island vibes."},
      {"name":"Laxmanpur Beach Resort","rating":3,"price":"₹4,000/night","location":"Neil Island","image":"https://example.com/laxmanpur.jpg","description":"Simple beachfront cottages with direct access to the sand."},
      {"name":"Symphony Palms Beach Resort","rating":4,"price":"₹6,000/night","location":"Havelock Island","image":"https://example.com/symphony_palms.jpg","description":"Comfortable resort with diving packages."},
      {"name":"SeaShell Port Blair","rating":4,"price":"₹5,500/night","location":"Port Blair","image":"https://example.com/seashell_port_blair.jpg","description":"Good mid-range hotel near cellular jail and ferry services."},
      {"name":"Blue Corals Beach Resort","rating":4,"price":"₹6,200/night","location":"Havelock Island","image":"https://example.com/blue_corals.jpg","description":"Resort focusing on snorkeling and water sports."},
      {"name":"Peerless Resort Port Blair","rating":4,"price":"₹5,800/night","location":"Port Blair","image":"https://example.com/peerless_port_blair.jpg","description":"Comfortable property with decent facilities."},
      {"name":"Sea Princess Beach Resort","rating":3,"price":"₹3,500/night","location":"Neil Island","image":"https://example.com/sea_princess.jpg","description":"Budget beachfront accommodation."},
      {"name":"Munjo Resort Havelock","rating":4,"price":"₹6,000/night","location":"Havelock","image":"https://example.com/munjo_resort.jpg","description":"Popular with divers and small groups."},
      {"name":"Hotel Sentinel","rating":3,"price":"₹3,200/night","location":"Port Blair","image":"https://example.com/hotel_sentinel.jpg","description":"Economical hotel close to city amenities."}
    ]
  },
  {
    "id": 20,
    "name": "Leh-Ladakh",
    "state": "Ladakh",
    "description": "A dream destination famous for mountains, monasteries, and road trips.",
      "image": "https://plus.unsplash.com/premium_photo-1661962344178-19930ba15492?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bGVoJTIwbGFkYWtofGVufDB8fDB8fHww",
    "best_time": "May to September",
    "top_attractions": ["Pangong Lake", "Nubra Valley", "Khardung La", "Leh Palace"],
    "hotels": [
      {"name":"The Grand Dragon Ladakh","rating":4,"price":"₹9,000/night","location":"Leh","image":"https://example.com/grand_dragon.jpg","description":"Upscale hotel offering comfort at altitude."},
      {"name":"Ladakh Sarai","rating":4,"price":"₹6,000/night","location":"Near Leh Market","image":"https://example.com/ladakh_sarai.jpg","description":"Comfortable property with local decor."},
      {"name":"Hotel Omasila","rating":3,"price":"₹3,500/night","location":"Leh","image":"https://example.com/omasila.jpg","description":"Simple hotel popular with trekkers and tourists."},
      {"name":"The Indus Valley, Leh","rating":3,"price":"₹4,000/night","location":"Leh","image":"https://example.com/indus_valley.jpg","description":"Cozy hotel with friendly service."},
      {"name":"Nubra Ecolodge (near Nubra)","rating":4,"price":"₹7,000/night","location":"Nubra Valley","image":"https://example.com/nubra_ecolodge.jpg","description":"Eco-friendly stay offering nature experiences."},
      {"name":"Pangong Retreat (near Pangong)","rating":4,"price":"₹8,500/night","location":"Pangong Lake Vicinity","image":"https://example.com/pangong_retreat.jpg","description":"Camp-style luxury tents with lake views."},
      {"name":"Stok Palace Hotel","rating":4,"price":"₹5,500/night","location":"Stok, Leh","image":"https://example.com/stok_palace.jpg","description":"Heritage-style accommodation with local charm."},
      {"name":"Zostel Leh (hostel)","rating":3,"price":"₹800/night","location":"Leh Market","image":"https://example.com/zostel_leh.jpg","description":"Popular backpacker hostel with dorms and private rooms."},
      {"name":"Hotel Namgay Residency","rating":3,"price":"₹3,200/night","location":"Leh","image":"https://example.com/namgay_residency.jpg","description":"Budget hotel with clean rooms and warm food."},
      {"name":"Stok Kangri View Resort","rating":4,"price":"₹6,800/night","location":"Near Stok","image":"https://example.com/stok_kangri_view.jpg","description":"Resort with excellent mountain vistas and comfortable rooms."}
    ]
  }
];
