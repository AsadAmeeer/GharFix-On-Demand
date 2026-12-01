const mongoose = require('mongoose');
const User = require('./models/User');
const WorkerProfile = require('./models/WorkerProfile');
const Booking = require('./models/Booking');
const Review = require('./models/Review');
const dotenv = require('dotenv');

dotenv.config();

const adminUser = {
  "_id": "admin-1",
  "name": "GharFix Administrator",
  "email": "admin@gharfix.com",
  "phone": "0300-8792151",
  "role": "admin"
};
delete adminUser._id;
adminUser.password = 'password123';
adminUser.address = { street: '123 Service Lane', city: 'Mailsi', pincode: '61110' };

const customerUsers = [
  {
    "_id": "cust-1",
    "name": "Ahmed Khan",
    "email": "ahmed.customer@gmail.com",
    "phone": "0300-4567891",
    "role": "customer",
    "address": {
      "street": "House 45, Street 12, Gulberg III",
      "city": "Lahore",
      "pincode": "54000"
    }
  },
  {
    "_id": "cust-2",
    "name": "Sara Fatima",
    "email": "sara.fatima@gmail.com",
    "phone": "0321-2345678",
    "role": "customer",
    "address": {
      "street": "Apt 4B, Sea View Apartments, Clifton",
      "city": "Karachi",
      "pincode": "75600"
    }
  },
  {
    "_id": "cust-3",
    "name": "Bilal Sheikh",
    "email": "bilal.sheikh@gmail.com",
    "phone": "0333-5678901",
    "role": "customer",
    "address": {
      "street": "House 18, Street 40, F-10/2",
      "city": "Islamabad",
      "pincode": "44000"
    }
  },
  {
    "_id": "cust-4",
    "name": "Aisha Malik",
    "email": "aisha.malik@gmail.com",
    "phone": "0345-6789012",
    "role": "customer",
    "address": {
      "street": "Sector B, Bahria Town",
      "city": "Rawalpindi",
      "pincode": "46000"
    }
  },
  {
    "_id": "cust-5",
    "name": "Hamza Tariq",
    "email": "hamza.tariq@gmail.com",
    "phone": "0301-7890123",
    "role": "customer",
    "address": {
      "street": "Bosan Road, Gulgasht Colony",
      "city": "Multan",
      "pincode": "60000"
    }
  },
  {
    "_id": "cust-demo",
    "name": "Asad Ameer",
    "email": "asad.customer@gmail.com",
    "phone": "0300-1122334",
    "role": "customer",
    "address": {
      "street": "House 12, DHA Phase 2",
      "city": "Lahore",
      "pincode": "54792"
    }
  }
].map(c => {
  const { _id, ...rest } = c;
  rest.password = 'password123';
  return rest;
});

const generatedWorkers = [
  {
    "_id": "w-ele-1",
    "profession": "electrician",
    "experience": 10,
    "description": "Experienced electrical technician with strong expertise in modern concealed lighting, distribution box upgrades, and power backup solutions. Available for prompt on-site service across Chaklala and greater Rawalpindi.",
    "hourlyRate": 1000,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 29,
    "location": {
      "city": "Rawalpindi",
      "area": "Chaklala"
    },
    "skills": [
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting"
    ],
    "userId": {
      "_id": "u-ele-1",
      "name": "Kashif Chaudhry",
      "email": "kashif.electrician1@gharfix.com",
      "phone": "0302-1048271",
      "profileImage": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-2",
    "profession": "electrician",
    "experience": 3,
    "description": "Reliable expert in domestic wiring, UPS and battery maintenance, heavy load appliance wiring, and 3-phase meter connections. Available for prompt on-site service across Model Town and greater Gujranwala.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 52,
    "location": {
      "city": "Gujranwala",
      "area": "Model Town"
    },
    "skills": [
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring"
    ],
    "userId": {
      "_id": "u-ele-2",
      "name": "Ghulam Leghari",
      "email": "ghulam.electrician2@gharfix.com",
      "phone": "0321-1096573",
      "profileImage": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-3",
    "profession": "electrician",
    "experience": 12,
    "description": "Certified residential and commercial electrician. Specialist in solar panel inverters, automatic changeover switches, and fault tracing. Available for prompt on-site service across Wapda Town and greater Lahore.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 75,
    "location": {
      "city": "Lahore",
      "area": "Wapda Town"
    },
    "skills": [
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points"
    ],
    "userId": {
      "_id": "u-ele-3",
      "name": "Salman Mehmood",
      "email": "salman.electrician3@gharfix.com",
      "phone": "0331-1144875",
      "profileImage": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-4",
    "profession": "electrician",
    "experience": 5,
    "description": "Professional electrician specializing in emergency short-circuit repairs, smart home automation, and energy-efficient load balancing. Available for prompt on-site service across MDA Chowk and greater Multan.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 13,
    "location": {
      "city": "Multan",
      "area": "MDA Chowk"
    },
    "skills": [
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points"
    ],
    "userId": {
      "_id": "u-ele-4",
      "name": "Sheraz Gill",
      "email": "sheraz.electrician4@gharfix.com",
      "phone": "0335-1193177",
      "profileImage": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-5",
    "profession": "electrician",
    "experience": 14,
    "description": "Specialized in false ceiling lights, chandelier mounting, high voltage breaker repairs, and generator wiring for homes and shops. Available for prompt on-site service across Paris Road and greater Sialkot.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 36,
    "location": {
      "city": "Sialkot",
      "area": "Paris Road"
    },
    "skills": [
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting"
    ],
    "userId": {
      "_id": "u-ele-5",
      "name": "Irfan Javed",
      "email": "irfan.electrician5@gharfix.com",
      "phone": "0312-1241479",
      "profileImage": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-6",
    "profession": "electrician",
    "experience": 7,
    "description": "Experienced electrical technician with strong expertise in modern concealed lighting, distribution box upgrades, and power backup solutions. Available for prompt on-site service across North Nazimabad and greater Karachi.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 59,
    "location": {
      "city": "Karachi",
      "area": "North Nazimabad"
    },
    "skills": [
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup"
    ],
    "userId": {
      "_id": "u-ele-6",
      "name": "Ejaz Chaudhry",
      "email": "ejaz.electrician6@gharfix.com",
      "phone": "0301-1289781",
      "profileImage": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-7",
    "profession": "electrician",
    "experience": 16,
    "description": "Reliable expert in domestic wiring, UPS and battery maintenance, heavy load appliance wiring, and 3-phase meter connections. Available for prompt on-site service across Ghulam Muhammad Abad and greater Faisalabad.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 82,
    "location": {
      "city": "Faisalabad",
      "area": "Ghulam Muhammad Abad"
    },
    "skills": [
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup"
    ],
    "userId": {
      "_id": "u-ele-7",
      "name": "Kashif Leghari",
      "email": "kashif.electrician7@gharfix.com",
      "phone": "0306-1338083",
      "profileImage": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-8",
    "profession": "electrician",
    "experience": 9,
    "description": "Certified residential and commercial electrician. Specialist in solar panel inverters, automatic changeover switches, and fault tracing. Available for prompt on-site service across Zarghoon Road and greater Quetta.",
    "hourlyRate": 800,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 20,
    "location": {
      "city": "Quetta",
      "area": "Zarghoon Road"
    },
    "skills": [
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points"
    ],
    "userId": {
      "_id": "u-ele-8",
      "name": "Ghulam Mehmood",
      "email": "ghulam.electrician8@gharfix.com",
      "phone": "0323-1386385",
      "profileImage": "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-9",
    "profession": "electrician",
    "experience": 18,
    "description": "Professional electrician specializing in emergency short-circuit repairs, smart home automation, and energy-efficient load balancing. Available for prompt on-site service across F-7 and greater Islamabad.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 43,
    "location": {
      "city": "Islamabad",
      "area": "F-7"
    },
    "skills": [
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches"
    ],
    "userId": {
      "_id": "u-ele-9",
      "name": "Salman Gill",
      "email": "salman.electrician9@gharfix.com",
      "phone": "0334-1434687",
      "profileImage": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-10",
    "profession": "electrician",
    "experience": 11,
    "description": "Specialized in false ceiling lights, chandelier mounting, high voltage breaker repairs, and generator wiring for homes and shops. Available for prompt on-site service across Cantt and greater Peshawar.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 66,
    "location": {
      "city": "Peshawar",
      "area": "Cantt"
    },
    "skills": [
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches"
    ],
    "userId": {
      "_id": "u-ele-10",
      "name": "Sheraz Javed",
      "email": "sheraz.electrician10@gharfix.com",
      "phone": "0346-1482989",
      "profileImage": "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-11",
    "profession": "electrician",
    "experience": 4,
    "description": "Experienced electrical technician with strong expertise in modern concealed lighting, distribution box upgrades, and power backup solutions. Available for prompt on-site service across Latifabad and greater Hyderabad.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 89,
    "location": {
      "city": "Hyderabad",
      "area": "Latifabad"
    },
    "skills": [
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup"
    ],
    "userId": {
      "_id": "u-ele-11",
      "name": "Irfan Chaudhry",
      "email": "irfan.electrician11@gharfix.com",
      "phone": "0300-1531291",
      "profileImage": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-12",
    "profession": "electrician",
    "experience": 13,
    "description": "Reliable expert in domestic wiring, UPS and battery maintenance, heavy load appliance wiring, and 3-phase meter connections. Available for prompt on-site service across Peshawar Road and greater Rawalpindi.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 27,
    "location": {
      "city": "Rawalpindi",
      "area": "Peshawar Road"
    },
    "skills": [
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring"
    ],
    "userId": {
      "_id": "u-ele-12",
      "name": "Ejaz Leghari",
      "email": "ejaz.electrician12@gharfix.com",
      "phone": "0304-1579593",
      "profileImage": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-13",
    "profession": "electrician",
    "experience": 6,
    "description": "Certified residential and commercial electrician. Specialist in solar panel inverters, automatic changeover switches, and fault tracing. Available for prompt on-site service across Wapda Town and greater Gujranwala.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 50,
    "location": {
      "city": "Gujranwala",
      "area": "Wapda Town"
    },
    "skills": [
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring"
    ],
    "userId": {
      "_id": "u-ele-13",
      "name": "Kashif Mehmood",
      "email": "kashif.electrician13@gharfix.com",
      "phone": "0322-1627895",
      "profileImage": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-14",
    "profession": "electrician",
    "experience": 15,
    "description": "Professional electrician specializing in emergency short-circuit repairs, smart home automation, and energy-efficient load balancing. Available for prompt on-site service across Faisal Town and greater Lahore.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 73,
    "location": {
      "city": "Lahore",
      "area": "Faisal Town"
    },
    "skills": [
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches"
    ],
    "userId": {
      "_id": "u-ele-14",
      "name": "Ghulam Gill",
      "email": "ghulam.electrician14@gharfix.com",
      "phone": "0333-1676197",
      "profileImage": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-15",
    "profession": "electrician",
    "experience": 8,
    "description": "Specialized in false ceiling lights, chandelier mounting, high voltage breaker repairs, and generator wiring for homes and shops. Available for prompt on-site service across MDA Chowk and greater Multan.",
    "hourlyRate": 1000,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 11,
    "location": {
      "city": "Multan",
      "area": "MDA Chowk"
    },
    "skills": [
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting"
    ],
    "userId": {
      "_id": "u-ele-15",
      "name": "Salman Javed",
      "email": "salman.electrician15@gharfix.com",
      "phone": "0345-1724499",
      "profileImage": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-16",
    "profession": "electrician",
    "experience": 17,
    "description": "Experienced electrical technician with strong expertise in modern concealed lighting, distribution box upgrades, and power backup solutions. Available for prompt on-site service across Cantt and greater Sialkot.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 34,
    "location": {
      "city": "Sialkot",
      "area": "Cantt"
    },
    "skills": [
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting"
    ],
    "userId": {
      "_id": "u-ele-16",
      "name": "Sheraz Chaudhry",
      "email": "sheraz.electrician16@gharfix.com",
      "phone": "0313-1772801",
      "profileImage": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-17",
    "profession": "electrician",
    "experience": 10,
    "description": "Reliable expert in domestic wiring, UPS and battery maintenance, heavy load appliance wiring, and 3-phase meter connections. Available for prompt on-site service across Bahadurabad and greater Karachi.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 57,
    "location": {
      "city": "Karachi",
      "area": "Bahadurabad"
    },
    "skills": [
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring"
    ],
    "userId": {
      "_id": "u-ele-17",
      "name": "Irfan Leghari",
      "email": "irfan.electrician17@gharfix.com",
      "phone": "0302-1821103",
      "profileImage": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-18",
    "profession": "electrician",
    "experience": 3,
    "description": "Certified residential and commercial electrician. Specialist in solar panel inverters, automatic changeover switches, and fault tracing. Available for prompt on-site service across Ghulam Muhammad Abad and greater Faisalabad.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 80,
    "location": {
      "city": "Faisalabad",
      "area": "Ghulam Muhammad Abad"
    },
    "skills": [
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points"
    ],
    "userId": {
      "_id": "u-ele-18",
      "name": "Ejaz Mehmood",
      "email": "ejaz.electrician18@gharfix.com",
      "phone": "0321-1869405",
      "profileImage": "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-19",
    "profession": "electrician",
    "experience": 12,
    "description": "Professional electrician specializing in emergency short-circuit repairs, smart home automation, and energy-efficient load balancing. Available for prompt on-site service across Jinnah Road and greater Quetta.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 18,
    "location": {
      "city": "Quetta",
      "area": "Jinnah Road"
    },
    "skills": [
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points"
    ],
    "userId": {
      "_id": "u-ele-19",
      "name": "Kashif Gill",
      "email": "kashif.electrician19@gharfix.com",
      "phone": "0331-1917707",
      "profileImage": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-20",
    "profession": "electrician",
    "experience": 5,
    "description": "Specialized in false ceiling lights, chandelier mounting, high voltage breaker repairs, and generator wiring for homes and shops. Available for prompt on-site service across F-10 and greater Islamabad.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 41,
    "location": {
      "city": "Islamabad",
      "area": "F-10"
    },
    "skills": [
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting"
    ],
    "userId": {
      "_id": "u-ele-20",
      "name": "Ghulam Javed",
      "email": "ghulam.electrician20@gharfix.com",
      "phone": "0335-1966009",
      "profileImage": "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-21",
    "profession": "electrician",
    "experience": 14,
    "description": "Experienced electrical technician with strong expertise in modern concealed lighting, distribution box upgrades, and power backup solutions. Available for prompt on-site service across University Town and greater Peshawar.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 64,
    "location": {
      "city": "Peshawar",
      "area": "University Town"
    },
    "skills": [
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup"
    ],
    "userId": {
      "_id": "u-ele-21",
      "name": "Salman Chaudhry",
      "email": "salman.electrician21@gharfix.com",
      "phone": "0312-2014311",
      "profileImage": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-22",
    "profession": "electrician",
    "experience": 7,
    "description": "Reliable expert in domestic wiring, UPS and battery maintenance, heavy load appliance wiring, and 3-phase meter connections. Available for prompt on-site service across Saddar and greater Hyderabad.",
    "hourlyRate": 800,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 87,
    "location": {
      "city": "Hyderabad",
      "area": "Saddar"
    },
    "skills": [
      "AC Electrical Points",
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup"
    ],
    "userId": {
      "_id": "u-ele-22",
      "name": "Sheraz Leghari",
      "email": "sheraz.electrician22@gharfix.com",
      "phone": "0301-2062613",
      "profileImage": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-23",
    "profession": "electrician",
    "experience": 16,
    "description": "Certified residential and commercial electrician. Specialist in solar panel inverters, automatic changeover switches, and fault tracing. Available for prompt on-site service across Commercial Market and greater Rawalpindi.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 25,
    "location": {
      "city": "Rawalpindi",
      "area": "Commercial Market"
    },
    "skills": [
      "Smart WiFi Switches",
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points"
    ],
    "userId": {
      "_id": "u-ele-23",
      "name": "Irfan Mehmood",
      "email": "irfan.electrician23@gharfix.com",
      "phone": "0306-2110915",
      "profileImage": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-24",
    "profession": "electrician",
    "experience": 9,
    "description": "Professional electrician specializing in emergency short-circuit repairs, smart home automation, and energy-efficient load balancing. Available for prompt on-site service across Satellite Town and greater Gujranwala.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 48,
    "location": {
      "city": "Gujranwala",
      "area": "Satellite Town"
    },
    "skills": [
      "Electric Geyser Fitting",
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches"
    ],
    "userId": {
      "_id": "u-ele-24",
      "name": "Ejaz Gill",
      "email": "ejaz.electrician24@gharfix.com",
      "phone": "0323-2159217",
      "profileImage": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-ele-25",
    "profession": "electrician",
    "experience": 18,
    "description": "Specialized in false ceiling lights, chandelier mounting, high voltage breaker repairs, and generator wiring for homes and shops. Available for prompt on-site service across Bahria Town and greater Lahore.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.9,
    "totalReviews": 71,
    "location": {
      "city": "Lahore",
      "area": "Bahria Town"
    },
    "skills": [
      "Power Submeter Setup",
      "UPS Wiring",
      "AC Electrical Points",
      "Smart WiFi Switches"
    ],
    "userId": {
      "_id": "u-ele-25",
      "name": "Kashif Javed",
      "email": "kashif.electrician25@gharfix.com",
      "phone": "0334-2207519",
      "profileImage": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-26",
    "profession": "plumber",
    "experience": 9,
    "description": "Experienced sanitary specialist for luxury bathroom fittings, automatic pressure pumps, and instant geyser installations. Available for prompt on-site service across Tariq Road and greater Karachi.",
    "hourlyRate": 800,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 79,
    "location": {
      "city": "Karachi",
      "area": "Tariq Road"
    },
    "skills": [
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser"
    ],
    "userId": {
      "_id": "u-plu-26",
      "name": "Ahmed Gujjar",
      "email": "ahmed.plumber26@gharfix.com",
      "phone": "0306-2255046",
      "profileImage": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-27",
    "profession": "plumber",
    "experience": 18,
    "description": "Skilled plumber specializing in kitchen sink drainage, overhead water tank piping, and reverse osmosis (RO) drinking water units. Available for prompt on-site service across Civil Lines and greater Faisalabad.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 17,
    "location": {
      "city": "Faisalabad",
      "area": "Civil Lines"
    },
    "skills": [
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair"
    ],
    "userId": {
      "_id": "u-plu-27",
      "name": "Shahbaz Nizami",
      "email": "shahbaz.plumber27@gharfix.com",
      "phone": "0323-2303348",
      "profileImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-28",
    "profession": "plumber",
    "experience": 11,
    "description": "Master plumber with extensive expertise in PPRC/PVC plumbing, water booster pumps, and hidden wall leakage diagnostics. Available for prompt on-site service across Zarghoon Road and greater Quetta.",
    "hourlyRate": 700,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 40,
    "location": {
      "city": "Quetta",
      "area": "Zarghoon Road"
    },
    "skills": [
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement"
    ],
    "userId": {
      "_id": "u-plu-28",
      "name": "Rizwan Akram",
      "email": "rizwan.plumber28@gharfix.com",
      "phone": "0334-2351650",
      "profileImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-29",
    "profession": "plumber",
    "experience": 4,
    "description": "Quick response emergency plumber for pipe bursts, main line blockages, tap replacements, and water motor troubleshooting. Available for prompt on-site service across F-7 and greater Islamabad.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 63,
    "location": {
      "city": "Islamabad",
      "area": "F-7"
    },
    "skills": [
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement"
    ],
    "userId": {
      "_id": "u-plu-29",
      "name": "Haris Sheikh",
      "email": "haris.plumber29@gharfix.com",
      "phone": "0346-2399952",
      "profileImage": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-30",
    "profession": "plumber",
    "experience": 13,
    "description": "Professional plumbing contractor providing durable sanitary installations, sewer line de-choking, and bathroom renovation work. Available for prompt on-site service across Cantt and greater Peshawar.",
    "hourlyRate": 950,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 86,
    "location": {
      "city": "Peshawar",
      "area": "Cantt"
    },
    "skills": [
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser"
    ],
    "userId": {
      "_id": "u-plu-30",
      "name": "Raheel Khattak",
      "email": "raheel.plumber30@gharfix.com",
      "phone": "0300-2448254",
      "profileImage": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-31",
    "profession": "plumber",
    "experience": 6,
    "description": "Experienced sanitary specialist for luxury bathroom fittings, automatic pressure pumps, and instant geyser installations. Available for prompt on-site service across Latifabad and greater Hyderabad.",
    "hourlyRate": 900,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 24,
    "location": {
      "city": "Hyderabad",
      "area": "Latifabad"
    },
    "skills": [
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting"
    ],
    "userId": {
      "_id": "u-plu-31",
      "name": "Nadeem Gujjar",
      "email": "nadeem.plumber31@gharfix.com",
      "phone": "0304-2496556",
      "profileImage": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-32",
    "profession": "plumber",
    "experience": 15,
    "description": "Skilled plumber specializing in kitchen sink drainage, overhead water tank piping, and reverse osmosis (RO) drinking water units. Available for prompt on-site service across Peshawar Road and greater Rawalpindi.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 47,
    "location": {
      "city": "Rawalpindi",
      "area": "Peshawar Road"
    },
    "skills": [
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting"
    ],
    "userId": {
      "_id": "u-plu-32",
      "name": "Ahmed Nizami",
      "email": "ahmed.plumber32@gharfix.com",
      "phone": "0322-2544858",
      "profileImage": "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-33",
    "profession": "plumber",
    "experience": 8,
    "description": "Master plumber with extensive expertise in PPRC/PVC plumbing, water booster pumps, and hidden wall leakage diagnostics. Available for prompt on-site service across Wapda Town and greater Gujranwala.",
    "hourlyRate": 800,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 70,
    "location": {
      "city": "Gujranwala",
      "area": "Wapda Town"
    },
    "skills": [
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement"
    ],
    "userId": {
      "_id": "u-plu-33",
      "name": "Shahbaz Akram",
      "email": "shahbaz.plumber33@gharfix.com",
      "phone": "0333-2593160",
      "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-34",
    "profession": "plumber",
    "experience": 17,
    "description": "Quick response emergency plumber for pipe bursts, main line blockages, tap replacements, and water motor troubleshooting. Available for prompt on-site service across Bahria Town and greater Lahore.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 93,
    "location": {
      "city": "Lahore",
      "area": "Bahria Town"
    },
    "skills": [
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair"
    ],
    "userId": {
      "_id": "u-plu-34",
      "name": "Rizwan Sheikh",
      "email": "rizwan.plumber34@gharfix.com",
      "phone": "0345-2641462",
      "profileImage": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-35",
    "profession": "plumber",
    "experience": 10,
    "description": "Professional plumbing contractor providing durable sanitary installations, sewer line de-choking, and bathroom renovation work. Available for prompt on-site service across New Multan and greater Multan.",
    "hourlyRate": 700,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 31,
    "location": {
      "city": "Multan",
      "area": "New Multan"
    },
    "skills": [
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair"
    ],
    "userId": {
      "_id": "u-plu-35",
      "name": "Haris Khattak",
      "email": "haris.plumber35@gharfix.com",
      "phone": "0313-2689764",
      "profileImage": "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-36",
    "profession": "plumber",
    "experience": 3,
    "description": "Experienced sanitary specialist for luxury bathroom fittings, automatic pressure pumps, and instant geyser installations. Available for prompt on-site service across Cantt and greater Sialkot.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 54,
    "location": {
      "city": "Sialkot",
      "area": "Cantt"
    },
    "skills": [
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting"
    ],
    "userId": {
      "_id": "u-plu-36",
      "name": "Raheel Gujjar",
      "email": "raheel.plumber36@gharfix.com",
      "phone": "0302-2738066",
      "profileImage": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-37",
    "profession": "plumber",
    "experience": 12,
    "description": "Skilled plumber specializing in kitchen sink drainage, overhead water tank piping, and reverse osmosis (RO) drinking water units. Available for prompt on-site service across PECHS and greater Karachi.",
    "hourlyRate": 950,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 77,
    "location": {
      "city": "Karachi",
      "area": "PECHS"
    },
    "skills": [
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair"
    ],
    "userId": {
      "_id": "u-plu-37",
      "name": "Nadeem Nizami",
      "email": "nadeem.plumber37@gharfix.com",
      "phone": "0321-2786368",
      "profileImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-38",
    "profession": "plumber",
    "experience": 5,
    "description": "Master plumber with extensive expertise in PPRC/PVC plumbing, water booster pumps, and hidden wall leakage diagnostics. Available for prompt on-site service across Civil Lines and greater Faisalabad.",
    "hourlyRate": 900,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 15,
    "location": {
      "city": "Faisalabad",
      "area": "Civil Lines"
    },
    "skills": [
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair"
    ],
    "userId": {
      "_id": "u-plu-38",
      "name": "Ahmed Akram",
      "email": "ahmed.plumber38@gharfix.com",
      "phone": "0331-2834670",
      "profileImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-39",
    "profession": "plumber",
    "experience": 14,
    "description": "Quick response emergency plumber for pipe bursts, main line blockages, tap replacements, and water motor troubleshooting. Available for prompt on-site service across Jinnah Road and greater Quetta.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 38,
    "location": {
      "city": "Quetta",
      "area": "Jinnah Road"
    },
    "skills": [
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair"
    ],
    "userId": {
      "_id": "u-plu-39",
      "name": "Shahbaz Sheikh",
      "email": "shahbaz.plumber39@gharfix.com",
      "phone": "0335-2882972",
      "profileImage": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-40",
    "profession": "plumber",
    "experience": 7,
    "description": "Professional plumbing contractor providing durable sanitary installations, sewer line de-choking, and bathroom renovation work. Available for prompt on-site service across F-10 and greater Islamabad.",
    "hourlyRate": 800,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 61,
    "location": {
      "city": "Islamabad",
      "area": "F-10"
    },
    "skills": [
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser"
    ],
    "userId": {
      "_id": "u-plu-40",
      "name": "Rizwan Khattak",
      "email": "rizwan.plumber40@gharfix.com",
      "phone": "0312-2931274",
      "profileImage": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-41",
    "profession": "plumber",
    "experience": 16,
    "description": "Experienced sanitary specialist for luxury bathroom fittings, automatic pressure pumps, and instant geyser installations. Available for prompt on-site service across University Town and greater Peshawar.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 84,
    "location": {
      "city": "Peshawar",
      "area": "University Town"
    },
    "skills": [
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser"
    ],
    "userId": {
      "_id": "u-plu-41",
      "name": "Haris Gujjar",
      "email": "haris.plumber41@gharfix.com",
      "phone": "0301-2979576",
      "profileImage": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-42",
    "profession": "plumber",
    "experience": 9,
    "description": "Skilled plumber specializing in kitchen sink drainage, overhead water tank piping, and reverse osmosis (RO) drinking water units. Available for prompt on-site service across Saddar and greater Hyderabad.",
    "hourlyRate": 700,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 22,
    "location": {
      "city": "Hyderabad",
      "area": "Saddar"
    },
    "skills": [
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair"
    ],
    "userId": {
      "_id": "u-plu-42",
      "name": "Raheel Nizami",
      "email": "raheel.plumber42@gharfix.com",
      "phone": "0306-3027878",
      "profileImage": "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-43",
    "profession": "plumber",
    "experience": 18,
    "description": "Master plumber with extensive expertise in PPRC/PVC plumbing, water booster pumps, and hidden wall leakage diagnostics. Available for prompt on-site service across Commercial Market and greater Rawalpindi.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 45,
    "location": {
      "city": "Rawalpindi",
      "area": "Commercial Market"
    },
    "skills": [
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement"
    ],
    "userId": {
      "_id": "u-plu-43",
      "name": "Nadeem Akram",
      "email": "nadeem.plumber43@gharfix.com",
      "phone": "0323-3076180",
      "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-44",
    "profession": "plumber",
    "experience": 11,
    "description": "Quick response emergency plumber for pipe bursts, main line blockages, tap replacements, and water motor troubleshooting. Available for prompt on-site service across Satellite Town and greater Gujranwala.",
    "hourlyRate": 950,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 68,
    "location": {
      "city": "Gujranwala",
      "area": "Satellite Town"
    },
    "skills": [
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement"
    ],
    "userId": {
      "_id": "u-plu-44",
      "name": "Ahmed Sheikh",
      "email": "ahmed.plumber44@gharfix.com",
      "phone": "0334-3124482",
      "profileImage": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-45",
    "profession": "plumber",
    "experience": 4,
    "description": "Professional plumbing contractor providing durable sanitary installations, sewer line de-choking, and bathroom renovation work. Available for prompt on-site service across Model Town and greater Lahore.",
    "hourlyRate": 900,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 91,
    "location": {
      "city": "Lahore",
      "area": "Model Town"
    },
    "skills": [
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser"
    ],
    "userId": {
      "_id": "u-plu-45",
      "name": "Shahbaz Khattak",
      "email": "shahbaz.plumber45@gharfix.com",
      "phone": "0346-3172784",
      "profileImage": "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-46",
    "profession": "plumber",
    "experience": 13,
    "description": "Experienced sanitary specialist for luxury bathroom fittings, automatic pressure pumps, and instant geyser installations. Available for prompt on-site service across New Multan and greater Multan.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 29,
    "location": {
      "city": "Multan",
      "area": "New Multan"
    },
    "skills": [
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting"
    ],
    "userId": {
      "_id": "u-plu-46",
      "name": "Rizwan Gujjar",
      "email": "rizwan.plumber46@gharfix.com",
      "phone": "0300-3221086",
      "profileImage": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-47",
    "profession": "plumber",
    "experience": 6,
    "description": "Skilled plumber specializing in kitchen sink drainage, overhead water tank piping, and reverse osmosis (RO) drinking water units. Available for prompt on-site service across Sambrial Road and greater Sialkot.",
    "hourlyRate": 800,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 52,
    "location": {
      "city": "Sialkot",
      "area": "Sambrial Road"
    },
    "skills": [
      "Float Valve Replacement",
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting"
    ],
    "userId": {
      "_id": "u-plu-47",
      "name": "Haris Nizami",
      "email": "haris.plumber47@gharfix.com",
      "phone": "0304-3269388",
      "profileImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-48",
    "profession": "plumber",
    "experience": 15,
    "description": "Master plumber with extensive expertise in PPRC/PVC plumbing, water booster pumps, and hidden wall leakage diagnostics. Available for prompt on-site service across Gulberg and greater Karachi.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 75,
    "location": {
      "city": "Karachi",
      "area": "Gulberg"
    },
    "skills": [
      "Water Motor Repair",
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement"
    ],
    "userId": {
      "_id": "u-plu-48",
      "name": "Raheel Akram",
      "email": "raheel.plumber48@gharfix.com",
      "phone": "0322-3317690",
      "profileImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-49",
    "profession": "plumber",
    "experience": 8,
    "description": "Quick response emergency plumber for pipe bursts, main line blockages, tap replacements, and water motor troubleshooting. Available for prompt on-site service across Civil Lines and greater Faisalabad.",
    "hourlyRate": 700,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 13,
    "location": {
      "city": "Faisalabad",
      "area": "Civil Lines"
    },
    "skills": [
      "Instant Gas Geyser",
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair"
    ],
    "userId": {
      "_id": "u-plu-49",
      "name": "Nadeem Sheikh",
      "email": "nadeem.plumber49@gharfix.com",
      "phone": "0333-3365992",
      "profileImage": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-plu-50",
    "profession": "plumber",
    "experience": 17,
    "description": "Professional plumbing contractor providing durable sanitary installations, sewer line de-choking, and bathroom renovation work. Available for prompt on-site service across Samungli Road and greater Quetta.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.8,
    "totalReviews": 36,
    "location": {
      "city": "Quetta",
      "area": "Samungli Road"
    },
    "skills": [
      "Commode & Basin Fitting",
      "Shower Mixture Repair",
      "Float Valve Replacement",
      "Water Motor Repair"
    ],
    "userId": {
      "_id": "u-plu-50",
      "name": "Ahmed Khattak",
      "email": "ahmed.plumber50@gharfix.com",
      "phone": "0345-3414294",
      "profileImage": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-51",
    "profession": "carpenter",
    "experience": 8,
    "description": "Experienced carpenter for IKEA and imported furniture assembly, solid sheesham wood polishing, and custom door manufacturing. Available for prompt on-site service across Latifabad and greater Hyderabad.",
    "hourlyRate": 1150,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 44,
    "location": {
      "city": "Hyderabad",
      "area": "Latifabad"
    },
    "skills": [
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets"
    ],
    "userId": {
      "_id": "u-car-51",
      "name": "Ejaz Ahmed",
      "email": "ejaz.carpenter51@gharfix.com",
      "phone": "0322-3461821",
      "profileImage": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-52",
    "profession": "carpenter",
    "experience": 17,
    "description": "Professional furniture repair specialist providing bed frame reinforcement, wooden paneling, and antique restoration. Available for prompt on-site service across Peshawar Road and greater Rawalpindi.",
    "hourlyRate": 1250,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 67,
    "location": {
      "city": "Rawalpindi",
      "area": "Peshawar Road"
    },
    "skills": [
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly"
    ],
    "userId": {
      "_id": "u-car-52",
      "name": "Kashif Abbasi",
      "email": "kashif.carpenter52@gharfix.com",
      "phone": "0333-3510123",
      "profileImage": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-53",
    "profession": "carpenter",
    "experience": 10,
    "description": "Master craftsman specializing in bespoke modular kitchen cabinets, high-gloss UV sheets, and sliding bedroom wardrobes. Available for prompt on-site service across Wapda Town and greater Gujranwala.",
    "hourlyRate": 900,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 90,
    "location": {
      "city": "Gujranwala",
      "area": "Wapda Town"
    },
    "skills": [
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment"
    ],
    "userId": {
      "_id": "u-car-53",
      "name": "Ghulam Shinwari",
      "email": "ghulam.carpenter53@gharfix.com",
      "phone": "0345-3558425",
      "profileImage": "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-54",
    "profession": "carpenter",
    "experience": 3,
    "description": "Expert woodworker skilled in sliding door hardware, soft-close hydraulic drawer channels, and termite-damaged wood replacement. Available for prompt on-site service across Model Town and greater Lahore.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 28,
    "location": {
      "city": "Lahore",
      "area": "Model Town"
    },
    "skills": [
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment"
    ],
    "userId": {
      "_id": "u-car-54",
      "name": "Salman Qureshi",
      "email": "salman.carpenter54@gharfix.com",
      "phone": "0313-3606727",
      "profileImage": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-55",
    "profession": "carpenter",
    "experience": 12,
    "description": "Skilled wood craftsman for full residential carpentry, window frame alignments, decorative wood trims, and lock replacements. Available for prompt on-site service across Shah Rukn-e-Alam and greater Multan.",
    "hourlyRate": 1100,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 51,
    "location": {
      "city": "Multan",
      "area": "Shah Rukn-e-Alam"
    },
    "skills": [
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets"
    ],
    "userId": {
      "_id": "u-car-55",
      "name": "Sheraz Durrani",
      "email": "sheraz.carpenter55@gharfix.com",
      "phone": "0302-3655029",
      "profileImage": "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-56",
    "profession": "carpenter",
    "experience": 5,
    "description": "Experienced carpenter for IKEA and imported furniture assembly, solid sheesham wood polishing, and custom door manufacturing. Available for prompt on-site service across Cantt and greater Sialkot.",
    "hourlyRate": 1200,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 74,
    "location": {
      "city": "Sialkot",
      "area": "Cantt"
    },
    "skills": [
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish"
    ],
    "userId": {
      "_id": "u-car-56",
      "name": "Irfan Ahmed",
      "email": "irfan.carpenter56@gharfix.com",
      "phone": "0321-3703331",
      "profileImage": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-57",
    "profession": "carpenter",
    "experience": 14,
    "description": "Professional furniture repair specialist providing bed frame reinforcement, wooden paneling, and antique restoration. Available for prompt on-site service across Bahadurabad and greater Karachi.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 12,
    "location": {
      "city": "Karachi",
      "area": "Bahadurabad"
    },
    "skills": [
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish"
    ],
    "userId": {
      "_id": "u-car-57",
      "name": "Ejaz Abbasi",
      "email": "ejaz.carpenter57@gharfix.com",
      "phone": "0331-3751633",
      "profileImage": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-58",
    "profession": "carpenter",
    "experience": 7,
    "description": "Master craftsman specializing in bespoke modular kitchen cabinets, high-gloss UV sheets, and sliding bedroom wardrobes. Available for prompt on-site service across Kohinoor City and greater Faisalabad.",
    "hourlyRate": 950,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 35,
    "location": {
      "city": "Faisalabad",
      "area": "Kohinoor City"
    },
    "skills": [
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment"
    ],
    "userId": {
      "_id": "u-car-58",
      "name": "Kashif Shinwari",
      "email": "kashif.carpenter58@gharfix.com",
      "phone": "0335-3799935",
      "profileImage": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-59",
    "profession": "carpenter",
    "experience": 16,
    "description": "Expert woodworker skilled in sliding door hardware, soft-close hydraulic drawer channels, and termite-damaged wood replacement. Available for prompt on-site service across Jinnah Road and greater Quetta.",
    "hourlyRate": 1050,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 58,
    "location": {
      "city": "Quetta",
      "area": "Jinnah Road"
    },
    "skills": [
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery"
    ],
    "userId": {
      "_id": "u-car-59",
      "name": "Ghulam Qureshi",
      "email": "ghulam.carpenter59@gharfix.com",
      "phone": "0312-3848237",
      "profileImage": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-60",
    "profession": "carpenter",
    "experience": 9,
    "description": "Skilled wood craftsman for full residential carpentry, window frame alignments, decorative wood trims, and lock replacements. Available for prompt on-site service across F-10 and greater Islamabad.",
    "hourlyRate": 1150,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 81,
    "location": {
      "city": "Islamabad",
      "area": "F-10"
    },
    "skills": [
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery"
    ],
    "userId": {
      "_id": "u-car-60",
      "name": "Salman Durrani",
      "email": "salman.carpenter60@gharfix.com",
      "phone": "0301-3896539",
      "profileImage": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-61",
    "profession": "carpenter",
    "experience": 18,
    "description": "Experienced carpenter for IKEA and imported furniture assembly, solid sheesham wood polishing, and custom door manufacturing. Available for prompt on-site service across University Town and greater Peshawar.",
    "hourlyRate": 1250,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 19,
    "location": {
      "city": "Peshawar",
      "area": "University Town"
    },
    "skills": [
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish"
    ],
    "userId": {
      "_id": "u-car-61",
      "name": "Sheraz Ahmed",
      "email": "sheraz.carpenter61@gharfix.com",
      "phone": "0306-3944841",
      "profileImage": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-62",
    "profession": "carpenter",
    "experience": 11,
    "description": "Professional furniture repair specialist providing bed frame reinforcement, wooden paneling, and antique restoration. Available for prompt on-site service across Saddar and greater Hyderabad.",
    "hourlyRate": 900,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 42,
    "location": {
      "city": "Hyderabad",
      "area": "Saddar"
    },
    "skills": [
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly"
    ],
    "userId": {
      "_id": "u-car-62",
      "name": "Irfan Abbasi",
      "email": "irfan.carpenter62@gharfix.com",
      "phone": "0323-3993143",
      "profileImage": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-63",
    "profession": "carpenter",
    "experience": 4,
    "description": "Master craftsman specializing in bespoke modular kitchen cabinets, high-gloss UV sheets, and sliding bedroom wardrobes. Available for prompt on-site service across Commercial Market and greater Rawalpindi.",
    "hourlyRate": 1000,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 65,
    "location": {
      "city": "Rawalpindi",
      "area": "Commercial Market"
    },
    "skills": [
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly"
    ],
    "userId": {
      "_id": "u-car-63",
      "name": "Ejaz Shinwari",
      "email": "ejaz.carpenter63@gharfix.com",
      "phone": "0334-4041445",
      "profileImage": "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-64",
    "profession": "carpenter",
    "experience": 13,
    "description": "Expert woodworker skilled in sliding door hardware, soft-close hydraulic drawer channels, and termite-damaged wood replacement. Available for prompt on-site service across Satellite Town and greater Gujranwala.",
    "hourlyRate": 1100,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 88,
    "location": {
      "city": "Gujranwala",
      "area": "Satellite Town"
    },
    "skills": [
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery"
    ],
    "userId": {
      "_id": "u-car-64",
      "name": "Kashif Qureshi",
      "email": "kashif.carpenter64@gharfix.com",
      "phone": "0346-4089747",
      "profileImage": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-65",
    "profession": "carpenter",
    "experience": 6,
    "description": "Skilled wood craftsman for full residential carpentry, window frame alignments, decorative wood trims, and lock replacements. Available for prompt on-site service across Johar Town and greater Lahore.",
    "hourlyRate": 1200,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 26,
    "location": {
      "city": "Lahore",
      "area": "Johar Town"
    },
    "skills": [
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets"
    ],
    "userId": {
      "_id": "u-car-65",
      "name": "Ghulam Durrani",
      "email": "ghulam.carpenter65@gharfix.com",
      "phone": "0300-4138049",
      "profileImage": "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-66",
    "profession": "carpenter",
    "experience": 15,
    "description": "Experienced carpenter for IKEA and imported furniture assembly, solid sheesham wood polishing, and custom door manufacturing. Available for prompt on-site service across Shah Rukn-e-Alam and greater Multan.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 49,
    "location": {
      "city": "Multan",
      "area": "Shah Rukn-e-Alam"
    },
    "skills": [
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets"
    ],
    "userId": {
      "_id": "u-car-66",
      "name": "Salman Ahmed",
      "email": "salman.carpenter66@gharfix.com",
      "phone": "0304-4186351",
      "profileImage": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-67",
    "profession": "carpenter",
    "experience": 8,
    "description": "Professional furniture repair specialist providing bed frame reinforcement, wooden paneling, and antique restoration. Available for prompt on-site service across Sambrial Road and greater Sialkot.",
    "hourlyRate": 950,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 72,
    "location": {
      "city": "Sialkot",
      "area": "Sambrial Road"
    },
    "skills": [
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly"
    ],
    "userId": {
      "_id": "u-car-67",
      "name": "Sheraz Abbasi",
      "email": "sheraz.carpenter67@gharfix.com",
      "phone": "0322-4234653",
      "profileImage": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-68",
    "profession": "carpenter",
    "experience": 17,
    "description": "Master craftsman specializing in bespoke modular kitchen cabinets, high-gloss UV sheets, and sliding bedroom wardrobes. Available for prompt on-site service across Gulshan-e-Iqbal and greater Karachi.",
    "hourlyRate": 1050,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 10,
    "location": {
      "city": "Karachi",
      "area": "Gulshan-e-Iqbal"
    },
    "skills": [
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment"
    ],
    "userId": {
      "_id": "u-car-68",
      "name": "Irfan Shinwari",
      "email": "irfan.carpenter68@gharfix.com",
      "phone": "0333-4282955",
      "profileImage": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-69",
    "profession": "carpenter",
    "experience": 10,
    "description": "Expert woodworker skilled in sliding door hardware, soft-close hydraulic drawer channels, and termite-damaged wood replacement. Available for prompt on-site service across Kohinoor City and greater Faisalabad.",
    "hourlyRate": 1150,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 33,
    "location": {
      "city": "Faisalabad",
      "area": "Kohinoor City"
    },
    "skills": [
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment"
    ],
    "userId": {
      "_id": "u-car-69",
      "name": "Ejaz Qureshi",
      "email": "ejaz.carpenter69@gharfix.com",
      "phone": "0345-4331257",
      "profileImage": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-70",
    "profession": "carpenter",
    "experience": 3,
    "description": "Skilled wood craftsman for full residential carpentry, window frame alignments, decorative wood trims, and lock replacements. Available for prompt on-site service across Samungli Road and greater Quetta.",
    "hourlyRate": 1250,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 56,
    "location": {
      "city": "Quetta",
      "area": "Samungli Road"
    },
    "skills": [
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets"
    ],
    "userId": {
      "_id": "u-car-70",
      "name": "Kashif Durrani",
      "email": "kashif.carpenter70@gharfix.com",
      "phone": "0313-4379559",
      "profileImage": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-71",
    "profession": "carpenter",
    "experience": 12,
    "description": "Experienced carpenter for IKEA and imported furniture assembly, solid sheesham wood polishing, and custom door manufacturing. Available for prompt on-site service across G-9 and greater Islamabad.",
    "hourlyRate": 900,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 79,
    "location": {
      "city": "Islamabad",
      "area": "G-9"
    },
    "skills": [
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish"
    ],
    "userId": {
      "_id": "u-car-71",
      "name": "Ghulam Ahmed",
      "email": "ghulam.carpenter71@gharfix.com",
      "phone": "0302-4427861",
      "profileImage": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-72",
    "profession": "carpenter",
    "experience": 5,
    "description": "Professional furniture repair specialist providing bed frame reinforcement, wooden paneling, and antique restoration. Available for prompt on-site service across Hayatabad and greater Peshawar.",
    "hourlyRate": 1000,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 17,
    "location": {
      "city": "Peshawar",
      "area": "Hayatabad"
    },
    "skills": [
      "Termite Wood Treatment",
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish"
    ],
    "userId": {
      "_id": "u-car-72",
      "name": "Salman Abbasi",
      "email": "salman.carpenter72@gharfix.com",
      "phone": "0321-4476163",
      "profileImage": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-73",
    "profession": "carpenter",
    "experience": 14,
    "description": "Master craftsman specializing in bespoke modular kitchen cabinets, high-gloss UV sheets, and sliding bedroom wardrobes. Available for prompt on-site service across Hirabad and greater Hyderabad.",
    "hourlyRate": 1100,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 40,
    "location": {
      "city": "Hyderabad",
      "area": "Hirabad"
    },
    "skills": [
      "Bed Headboard Upholstery",
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment"
    ],
    "userId": {
      "_id": "u-car-73",
      "name": "Sheraz Shinwari",
      "email": "sheraz.carpenter73@gharfix.com",
      "phone": "0331-4524465",
      "profileImage": "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-74",
    "profession": "carpenter",
    "experience": 7,
    "description": "Expert woodworker skilled in sliding door hardware, soft-close hydraulic drawer channels, and termite-damaged wood replacement. Available for prompt on-site service across Satellite Town and greater Rawalpindi.",
    "hourlyRate": 1200,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 63,
    "location": {
      "city": "Rawalpindi",
      "area": "Satellite Town"
    },
    "skills": [
      "Modular Kitchen Cabinets",
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery"
    ],
    "userId": {
      "_id": "u-car-74",
      "name": "Irfan Qureshi",
      "email": "irfan.carpenter74@gharfix.com",
      "phone": "0335-4572767",
      "profileImage": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-car-75",
    "profession": "carpenter",
    "experience": 16,
    "description": "Skilled wood craftsman for full residential carpentry, window frame alignments, decorative wood trims, and lock replacements. Available for prompt on-site service across Cantt and greater Gujranwala.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.7,
    "totalReviews": 86,
    "location": {
      "city": "Gujranwala",
      "area": "Cantt"
    },
    "skills": [
      "Solid Sheesham Wood Polish",
      "Imported Furniture Assembly",
      "Termite Wood Treatment",
      "Bed Headboard Upholstery"
    ],
    "userId": {
      "_id": "u-car-75",
      "name": "Ejaz Durrani",
      "email": "ejaz.carpenter75@gharfix.com",
      "phone": "0312-4621069",
      "profileImage": "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-76",
    "profession": "painter",
    "experience": 7,
    "description": "Specialist in moisture dampness (seelan) wall treatment, chemical waterproofing, and modern accent wall velvet textures. Available for prompt on-site service across Cantt and greater Sialkot.",
    "hourlyRate": 850,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 94,
    "location": {
      "city": "Sialkot",
      "area": "Cantt"
    },
    "skills": [
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel"
    ],
    "userId": {
      "_id": "u-pai-76",
      "name": "Nadeem Rehman",
      "email": "nadeem.painter76@gharfix.com",
      "phone": "0331-4668596",
      "profileImage": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-77",
    "profession": "painter",
    "experience": 16,
    "description": "Expert in exterior rockwall texture, high-gloss gate spray painting, and UV heat-reflective chemical coatings for roofs. Available for prompt on-site service across PECHS and greater Karachi.",
    "hourlyRate": 650,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 32,
    "location": {
      "city": "Karachi",
      "area": "PECHS"
    },
    "skills": [
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior"
    ],
    "userId": {
      "_id": "u-pai-77",
      "name": "Ahmed Butt",
      "email": "ahmed.painter77@gharfix.com",
      "phone": "0335-4716898",
      "profileImage": "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-78",
    "profession": "painter",
    "experience": 9,
    "description": "Professional painter with deep knowledge of ICI Dulux and Berger premium finishes, wall putty smoothness, and exterior weather coats. Available for prompt on-site service across Madina Town and greater Faisalabad.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 55,
    "location": {
      "city": "Faisalabad",
      "area": "Madina Town"
    },
    "skills": [
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep"
    ],
    "userId": {
      "_id": "u-pai-78",
      "name": "Shahbaz Mazari",
      "email": "shahbaz.painter78@gharfix.com",
      "phone": "0312-4765200",
      "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-79",
    "profession": "painter",
    "experience": 18,
    "description": "Neat and tidy residential painter providing complete floor and furniture masking, crack filling, and smooth ceiling distemper. Available for prompt on-site service across Jinnah Road and greater Quetta.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 78,
    "location": {
      "city": "Quetta",
      "area": "Jinnah Road"
    },
    "skills": [
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep"
    ],
    "userId": {
      "_id": "u-pai-79",
      "name": "Rizwan Ali",
      "email": "rizwan.painter79@gharfix.com",
      "phone": "0301-4813502",
      "profileImage": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-80",
    "profession": "painter",
    "experience": 11,
    "description": "Skilled decorator specializing in contemporary wall colors, stencil wall art, woodwork enamel, and wallpaper application. Available for prompt on-site service across F-10 and greater Islamabad.",
    "hourlyRate": 650,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 16,
    "location": {
      "city": "Islamabad",
      "area": "F-10"
    },
    "skills": [
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel"
    ],
    "userId": {
      "_id": "u-pai-80",
      "name": "Haris Ansari",
      "email": "haris.painter80@gharfix.com",
      "phone": "0306-4861804",
      "profileImage": "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-81",
    "profession": "painter",
    "experience": 4,
    "description": "Specialist in moisture dampness (seelan) wall treatment, chemical waterproofing, and modern accent wall velvet textures. Available for prompt on-site service across University Town and greater Peshawar.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 39,
    "location": {
      "city": "Peshawar",
      "area": "University Town"
    },
    "skills": [
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment"
    ],
    "userId": {
      "_id": "u-pai-81",
      "name": "Raheel Rehman",
      "email": "raheel.painter81@gharfix.com",
      "phone": "0323-4910106",
      "profileImage": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-82",
    "profession": "painter",
    "experience": 13,
    "description": "Expert in exterior rockwall texture, high-gloss gate spray painting, and UV heat-reflective chemical coatings for roofs. Available for prompt on-site service across Saddar and greater Hyderabad.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 62,
    "location": {
      "city": "Hyderabad",
      "area": "Saddar"
    },
    "skills": [
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment"
    ],
    "userId": {
      "_id": "u-pai-82",
      "name": "Nadeem Butt",
      "email": "nadeem.painter82@gharfix.com",
      "phone": "0334-4958408",
      "profileImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-83",
    "profession": "painter",
    "experience": 6,
    "description": "Professional painter with deep knowledge of ICI Dulux and Berger premium finishes, wall putty smoothness, and exterior weather coats. Available for prompt on-site service across Commercial Market and greater Rawalpindi.",
    "hourlyRate": 650,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 85,
    "location": {
      "city": "Rawalpindi",
      "area": "Commercial Market"
    },
    "skills": [
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep"
    ],
    "userId": {
      "_id": "u-pai-83",
      "name": "Ahmed Mazari",
      "email": "ahmed.painter83@gharfix.com",
      "phone": "0346-5006710",
      "profileImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-84",
    "profession": "painter",
    "experience": 15,
    "description": "Neat and tidy residential painter providing complete floor and furniture masking, crack filling, and smooth ceiling distemper. Available for prompt on-site service across Satellite Town and greater Gujranwala.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 23,
    "location": {
      "city": "Gujranwala",
      "area": "Satellite Town"
    },
    "skills": [
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting"
    ],
    "userId": {
      "_id": "u-pai-84",
      "name": "Shahbaz Ali",
      "email": "shahbaz.painter84@gharfix.com",
      "phone": "0300-5055012",
      "profileImage": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-85",
    "profession": "painter",
    "experience": 8,
    "description": "Skilled decorator specializing in contemporary wall colors, stencil wall art, woodwork enamel, and wallpaper application. Available for prompt on-site service across DHA and greater Lahore.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 46,
    "location": {
      "city": "Lahore",
      "area": "DHA"
    },
    "skills": [
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting"
    ],
    "userId": {
      "_id": "u-pai-85",
      "name": "Rizwan Ansari",
      "email": "rizwan.painter85@gharfix.com",
      "phone": "0304-5103314",
      "profileImage": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-86",
    "profession": "painter",
    "experience": 17,
    "description": "Specialist in moisture dampness (seelan) wall treatment, chemical waterproofing, and modern accent wall velvet textures. Available for prompt on-site service across Gulgasht Colony and greater Multan.",
    "hourlyRate": 650,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 69,
    "location": {
      "city": "Multan",
      "area": "Gulgasht Colony"
    },
    "skills": [
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment"
    ],
    "userId": {
      "_id": "u-pai-86",
      "name": "Haris Rehman",
      "email": "haris.painter86@gharfix.com",
      "phone": "0322-5151616",
      "profileImage": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-87",
    "profession": "painter",
    "experience": 10,
    "description": "Expert in exterior rockwall texture, high-gloss gate spray painting, and UV heat-reflective chemical coatings for roofs. Available for prompt on-site service across Sambrial Road and greater Sialkot.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 92,
    "location": {
      "city": "Sialkot",
      "area": "Sambrial Road"
    },
    "skills": [
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior"
    ],
    "userId": {
      "_id": "u-pai-87",
      "name": "Raheel Butt",
      "email": "raheel.painter87@gharfix.com",
      "phone": "0333-5199918",
      "profileImage": "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-88",
    "profession": "painter",
    "experience": 3,
    "description": "Professional painter with deep knowledge of ICI Dulux and Berger premium finishes, wall putty smoothness, and exterior weather coats. Available for prompt on-site service across Gulberg and greater Karachi.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 30,
    "location": {
      "city": "Karachi",
      "area": "Gulberg"
    },
    "skills": [
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior"
    ],
    "userId": {
      "_id": "u-pai-88",
      "name": "Nadeem Mazari",
      "email": "nadeem.painter88@gharfix.com",
      "phone": "0345-5248220",
      "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-89",
    "profession": "painter",
    "experience": 12,
    "description": "Neat and tidy residential painter providing complete floor and furniture masking, crack filling, and smooth ceiling distemper. Available for prompt on-site service across Madina Town and greater Faisalabad.",
    "hourlyRate": 650,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 53,
    "location": {
      "city": "Faisalabad",
      "area": "Madina Town"
    },
    "skills": [
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting"
    ],
    "userId": {
      "_id": "u-pai-89",
      "name": "Ahmed Ali",
      "email": "ahmed.painter89@gharfix.com",
      "phone": "0313-5296522",
      "profileImage": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-90",
    "profession": "painter",
    "experience": 5,
    "description": "Skilled decorator specializing in contemporary wall colors, stencil wall art, woodwork enamel, and wallpaper application. Available for prompt on-site service across Samungli Road and greater Quetta.",
    "hourlyRate": 750,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 76,
    "location": {
      "city": "Quetta",
      "area": "Samungli Road"
    },
    "skills": [
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel"
    ],
    "userId": {
      "_id": "u-pai-90",
      "name": "Shahbaz Ansari",
      "email": "shahbaz.painter90@gharfix.com",
      "phone": "0302-5344824",
      "profileImage": "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-91",
    "profession": "painter",
    "experience": 14,
    "description": "Specialist in moisture dampness (seelan) wall treatment, chemical waterproofing, and modern accent wall velvet textures. Available for prompt on-site service across G-9 and greater Islamabad.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 14,
    "location": {
      "city": "Islamabad",
      "area": "G-9"
    },
    "skills": [
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel"
    ],
    "userId": {
      "_id": "u-pai-91",
      "name": "Rizwan Rehman",
      "email": "rizwan.painter91@gharfix.com",
      "phone": "0321-5393126",
      "profileImage": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-92",
    "profession": "painter",
    "experience": 7,
    "description": "Expert in exterior rockwall texture, high-gloss gate spray painting, and UV heat-reflective chemical coatings for roofs. Available for prompt on-site service across Hayatabad and greater Peshawar.",
    "hourlyRate": 650,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 37,
    "location": {
      "city": "Peshawar",
      "area": "Hayatabad"
    },
    "skills": [
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior"
    ],
    "userId": {
      "_id": "u-pai-92",
      "name": "Haris Butt",
      "email": "haris.painter92@gharfix.com",
      "phone": "0331-5441428",
      "profileImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-93",
    "profession": "painter",
    "experience": 16,
    "description": "Professional painter with deep knowledge of ICI Dulux and Berger premium finishes, wall putty smoothness, and exterior weather coats. Available for prompt on-site service across Hirabad and greater Hyderabad.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 60,
    "location": {
      "city": "Hyderabad",
      "area": "Hirabad"
    },
    "skills": [
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep"
    ],
    "userId": {
      "_id": "u-pai-93",
      "name": "Raheel Mazari",
      "email": "raheel.painter93@gharfix.com",
      "phone": "0335-5489730",
      "profileImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-94",
    "profession": "painter",
    "experience": 9,
    "description": "Neat and tidy residential painter providing complete floor and furniture masking, crack filling, and smooth ceiling distemper. Available for prompt on-site service across Satellite Town and greater Rawalpindi.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 83,
    "location": {
      "city": "Rawalpindi",
      "area": "Satellite Town"
    },
    "skills": [
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep"
    ],
    "userId": {
      "_id": "u-pai-94",
      "name": "Nadeem Ali",
      "email": "nadeem.painter94@gharfix.com",
      "phone": "0312-5538032",
      "profileImage": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-95",
    "profession": "painter",
    "experience": 18,
    "description": "Skilled decorator specializing in contemporary wall colors, stencil wall art, woodwork enamel, and wallpaper application. Available for prompt on-site service across Cantt and greater Gujranwala.",
    "hourlyRate": 650,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 21,
    "location": {
      "city": "Gujranwala",
      "area": "Cantt"
    },
    "skills": [
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel"
    ],
    "userId": {
      "_id": "u-pai-95",
      "name": "Ahmed Ansari",
      "email": "ahmed.painter95@gharfix.com",
      "phone": "0301-5586334",
      "profileImage": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-96",
    "profession": "painter",
    "experience": 11,
    "description": "Specialist in moisture dampness (seelan) wall treatment, chemical waterproofing, and modern accent wall velvet textures. Available for prompt on-site service across Gulberg and greater Lahore.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 44,
    "location": {
      "city": "Lahore",
      "area": "Gulberg"
    },
    "skills": [
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment"
    ],
    "userId": {
      "_id": "u-pai-96",
      "name": "Shahbaz Rehman",
      "email": "shahbaz.painter96@gharfix.com",
      "phone": "0306-5634636",
      "profileImage": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-97",
    "profession": "painter",
    "experience": 4,
    "description": "Expert in exterior rockwall texture, high-gloss gate spray painting, and UV heat-reflective chemical coatings for roofs. Available for prompt on-site service across Gulgasht Colony and greater Multan.",
    "hourlyRate": 850,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 67,
    "location": {
      "city": "Multan",
      "area": "Gulgasht Colony"
    },
    "skills": [
      "Wall Putty Base Prep",
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment"
    ],
    "userId": {
      "_id": "u-pai-97",
      "name": "Rizwan Butt",
      "email": "rizwan.painter97@gharfix.com",
      "phone": "0323-5682938",
      "profileImage": "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-98",
    "profession": "painter",
    "experience": 13,
    "description": "Professional painter with deep knowledge of ICI Dulux and Berger premium finishes, wall putty smoothness, and exterior weather coats. Available for prompt on-site service across Kashmir Road and greater Sialkot.",
    "hourlyRate": 650,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 90,
    "location": {
      "city": "Sialkot",
      "area": "Kashmir Road"
    },
    "skills": [
      "Gate Spray Painting",
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep"
    ],
    "userId": {
      "_id": "u-pai-98",
      "name": "Haris Mazari",
      "email": "haris.painter98@gharfix.com",
      "phone": "0334-5731240",
      "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-99",
    "profession": "painter",
    "experience": 6,
    "description": "Neat and tidy residential painter providing complete floor and furniture masking, crack filling, and smooth ceiling distemper. Available for prompt on-site service across DHA and greater Karachi.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 28,
    "location": {
      "city": "Karachi",
      "area": "DHA"
    },
    "skills": [
      "Wood & Metal Enamel",
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting"
    ],
    "userId": {
      "_id": "u-pai-99",
      "name": "Raheel Ali",
      "email": "raheel.painter99@gharfix.com",
      "phone": "0346-5779542",
      "profileImage": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-pai-100",
    "profession": "painter",
    "experience": 15,
    "description": "Skilled decorator specializing in contemporary wall colors, stencil wall art, woodwork enamel, and wallpaper application. Available for prompt on-site service across Madina Town and greater Faisalabad.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.6,
    "totalReviews": 51,
    "location": {
      "city": "Faisalabad",
      "area": "Madina Town"
    },
    "skills": [
      "Anti-Fungal Treatment",
      "Weather Sheet Exterior",
      "Wall Putty Base Prep",
      "Gate Spray Painting"
    ],
    "userId": {
      "_id": "u-pai-100",
      "name": "Nadeem Ansari",
      "email": "nadeem.painter100@gharfix.com",
      "phone": "0300-5827844",
      "profileImage": "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-101",
    "profession": "mason",
    "experience": 6,
    "description": "Master mason specializing in bathroom renovation, slope screeding for roof rainwater runoff, and durable boundary wall construction. Available for prompt on-site service across University Town and greater Peshawar.",
    "hourlyRate": 1000,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 59,
    "location": {
      "city": "Peshawar",
      "area": "University Town"
    },
    "skills": [
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed"
    ],
    "userId": {
      "_id": "u-mas-101",
      "name": "Irfan Yousafzai",
      "email": "irfan.mason101@gharfix.com",
      "phone": "0334-5875371",
      "profileImage": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-102",
    "profession": "mason",
    "experience": 15,
    "description": "Experienced builder for crack stitch repairs, waterproof cement plastering, and staircase marble fabrication. Available for prompt on-site service across Saddar and greater Hyderabad.",
    "hourlyRate": 950,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 82,
    "location": {
      "city": "Hyderabad",
      "area": "Saddar"
    },
    "skills": [
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration"
    ],
    "userId": {
      "_id": "u-mas-102",
      "name": "Ejaz Malik",
      "email": "ejaz.mason102@gharfix.com",
      "phone": "0346-5923673",
      "profileImage": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-103",
    "profession": "mason",
    "experience": 8,
    "description": "Senior civil mason expert in laser-level porcelain tile laying, diamond marble floor grinding, and solid brickwork. Available for prompt on-site service across Commercial Market and greater Rawalpindi.",
    "hourlyRate": 900,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 20,
    "location": {
      "city": "Rawalpindi",
      "area": "Commercial Market"
    },
    "skills": [
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster"
    ],
    "userId": {
      "_id": "u-mas-103",
      "name": "Kashif Hashmi",
      "email": "kashif.mason103@gharfix.com",
      "phone": "0300-5971975",
      "profileImage": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-104",
    "profession": "mason",
    "experience": 17,
    "description": "Skilled craftsman for lawn interlocking pavers, heavy-duty porch flooring, granite kitchen countertops, and structural alterations. Available for prompt on-site service across Satellite Town and greater Gujranwala.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 43,
    "location": {
      "city": "Gujranwala",
      "area": "Satellite Town"
    },
    "skills": [
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster"
    ],
    "userId": {
      "_id": "u-mas-104",
      "name": "Ghulam Iqbal",
      "email": "ghulam.mason104@gharfix.com",
      "phone": "0304-6020277",
      "profileImage": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-105",
    "profession": "mason",
    "experience": 10,
    "description": "Professional stone and tile mason providing precise zero-gap tile jointing, durable foundation repair, and plastering. Available for prompt on-site service across Gulberg and greater Lahore.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 66,
    "location": {
      "city": "Lahore",
      "area": "Gulberg"
    },
    "skills": [
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed"
    ],
    "userId": {
      "_id": "u-mas-105",
      "name": "Salman Mughal",
      "email": "salman.mason105@gharfix.com",
      "phone": "0322-6068579",
      "profileImage": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-106",
    "profession": "mason",
    "experience": 3,
    "description": "Master mason specializing in bathroom renovation, slope screeding for roof rainwater runoff, and durable boundary wall construction. Available for prompt on-site service across Bosan Road and greater Multan.",
    "hourlyRate": 1100,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 89,
    "location": {
      "city": "Multan",
      "area": "Bosan Road"
    },
    "skills": [
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting"
    ],
    "userId": {
      "_id": "u-mas-106",
      "name": "Sheraz Yousafzai",
      "email": "sheraz.mason106@gharfix.com",
      "phone": "0333-6116881",
      "profileImage": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-107",
    "profession": "mason",
    "experience": 12,
    "description": "Experienced builder for crack stitch repairs, waterproof cement plastering, and staircase marble fabrication. Available for prompt on-site service across Sambrial Road and greater Sialkot.",
    "hourlyRate": 1050,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 27,
    "location": {
      "city": "Sialkot",
      "area": "Sambrial Road"
    },
    "skills": [
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting"
    ],
    "userId": {
      "_id": "u-mas-107",
      "name": "Irfan Malik",
      "email": "irfan.mason107@gharfix.com",
      "phone": "0345-6165183",
      "profileImage": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-108",
    "profession": "mason",
    "experience": 5,
    "description": "Senior civil mason expert in laser-level porcelain tile laying, diamond marble floor grinding, and solid brickwork. Available for prompt on-site service across Gulshan-e-Iqbal and greater Karachi.",
    "hourlyRate": 1000,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 50,
    "location": {
      "city": "Karachi",
      "area": "Gulshan-e-Iqbal"
    },
    "skills": [
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster"
    ],
    "userId": {
      "_id": "u-mas-108",
      "name": "Ejaz Hashmi",
      "email": "ejaz.mason108@gharfix.com",
      "phone": "0313-6213485",
      "profileImage": "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-109",
    "profession": "mason",
    "experience": 14,
    "description": "Skilled craftsman for lawn interlocking pavers, heavy-duty porch flooring, granite kitchen countertops, and structural alterations. Available for prompt on-site service across Peoples Colony and greater Faisalabad.",
    "hourlyRate": 950,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 73,
    "location": {
      "city": "Faisalabad",
      "area": "Peoples Colony"
    },
    "skills": [
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry"
    ],
    "userId": {
      "_id": "u-mas-109",
      "name": "Kashif Iqbal",
      "email": "kashif.mason109@gharfix.com",
      "phone": "0302-6261787",
      "profileImage": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-110",
    "profession": "mason",
    "experience": 7,
    "description": "Professional stone and tile mason providing precise zero-gap tile jointing, durable foundation repair, and plastering. Available for prompt on-site service across Samungli Road and greater Quetta.",
    "hourlyRate": 900,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 11,
    "location": {
      "city": "Quetta",
      "area": "Samungli Road"
    },
    "skills": [
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry"
    ],
    "userId": {
      "_id": "u-mas-110",
      "name": "Ghulam Mughal",
      "email": "ghulam.mason110@gharfix.com",
      "phone": "0321-6310089",
      "profileImage": "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-111",
    "profession": "mason",
    "experience": 16,
    "description": "Master mason specializing in bathroom renovation, slope screeding for roof rainwater runoff, and durable boundary wall construction. Available for prompt on-site service across G-9 and greater Islamabad.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 34,
    "location": {
      "city": "Islamabad",
      "area": "G-9"
    },
    "skills": [
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting"
    ],
    "userId": {
      "_id": "u-mas-111",
      "name": "Salman Yousafzai",
      "email": "salman.mason111@gharfix.com",
      "phone": "0331-6358391",
      "profileImage": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-112",
    "profession": "mason",
    "experience": 9,
    "description": "Experienced builder for crack stitch repairs, waterproof cement plastering, and staircase marble fabrication. Available for prompt on-site service across Hayatabad and greater Peshawar.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 57,
    "location": {
      "city": "Peshawar",
      "area": "Hayatabad"
    },
    "skills": [
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration"
    ],
    "userId": {
      "_id": "u-mas-112",
      "name": "Sheraz Malik",
      "email": "sheraz.mason112@gharfix.com",
      "phone": "0335-6406693",
      "profileImage": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-113",
    "profession": "mason",
    "experience": 18,
    "description": "Senior civil mason expert in laser-level porcelain tile laying, diamond marble floor grinding, and solid brickwork. Available for prompt on-site service across Hirabad and greater Hyderabad.",
    "hourlyRate": 1100,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 80,
    "location": {
      "city": "Hyderabad",
      "area": "Hirabad"
    },
    "skills": [
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration"
    ],
    "userId": {
      "_id": "u-mas-113",
      "name": "Irfan Hashmi",
      "email": "irfan.mason113@gharfix.com",
      "phone": "0312-6454995",
      "profileImage": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-114",
    "profession": "mason",
    "experience": 11,
    "description": "Skilled craftsman for lawn interlocking pavers, heavy-duty porch flooring, granite kitchen countertops, and structural alterations. Available for prompt on-site service across Satellite Town and greater Rawalpindi.",
    "hourlyRate": 1050,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 18,
    "location": {
      "city": "Rawalpindi",
      "area": "Satellite Town"
    },
    "skills": [
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry"
    ],
    "userId": {
      "_id": "u-mas-114",
      "name": "Ejaz Iqbal",
      "email": "ejaz.mason114@gharfix.com",
      "phone": "0301-6503297",
      "profileImage": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-115",
    "profession": "mason",
    "experience": 4,
    "description": "Professional stone and tile mason providing precise zero-gap tile jointing, durable foundation repair, and plastering. Available for prompt on-site service across Cantt and greater Gujranwala.",
    "hourlyRate": 1000,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 41,
    "location": {
      "city": "Gujranwala",
      "area": "Cantt"
    },
    "skills": [
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed"
    ],
    "userId": {
      "_id": "u-mas-115",
      "name": "Kashif Mughal",
      "email": "kashif.mason115@gharfix.com",
      "phone": "0306-6551599",
      "profileImage": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-116",
    "profession": "mason",
    "experience": 13,
    "description": "Master mason specializing in bathroom renovation, slope screeding for roof rainwater runoff, and durable boundary wall construction. Available for prompt on-site service across Cavalry Ground and greater Lahore.",
    "hourlyRate": 950,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 64,
    "location": {
      "city": "Lahore",
      "area": "Cavalry Ground"
    },
    "skills": [
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed"
    ],
    "userId": {
      "_id": "u-mas-116",
      "name": "Ghulam Yousafzai",
      "email": "ghulam.mason116@gharfix.com",
      "phone": "0323-6599901",
      "profileImage": "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-117",
    "profession": "mason",
    "experience": 6,
    "description": "Experienced builder for crack stitch repairs, waterproof cement plastering, and staircase marble fabrication. Available for prompt on-site service across Bosan Road and greater Multan.",
    "hourlyRate": 900,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 87,
    "location": {
      "city": "Multan",
      "area": "Bosan Road"
    },
    "skills": [
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration"
    ],
    "userId": {
      "_id": "u-mas-117",
      "name": "Salman Malik",
      "email": "salman.mason117@gharfix.com",
      "phone": "0334-6648203",
      "profileImage": "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-118",
    "profession": "mason",
    "experience": 15,
    "description": "Senior civil mason expert in laser-level porcelain tile laying, diamond marble floor grinding, and solid brickwork. Available for prompt on-site service across Kashmir Road and greater Sialkot.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 25,
    "location": {
      "city": "Sialkot",
      "area": "Kashmir Road"
    },
    "skills": [
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster"
    ],
    "userId": {
      "_id": "u-mas-118",
      "name": "Sheraz Hashmi",
      "email": "sheraz.mason118@gharfix.com",
      "phone": "0346-6696505",
      "profileImage": "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-119",
    "profession": "mason",
    "experience": 8,
    "description": "Skilled craftsman for lawn interlocking pavers, heavy-duty porch flooring, granite kitchen countertops, and structural alterations. Available for prompt on-site service across Korangi and greater Karachi.",
    "hourlyRate": 800,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 48,
    "location": {
      "city": "Karachi",
      "area": "Korangi"
    },
    "skills": [
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster"
    ],
    "userId": {
      "_id": "u-mas-119",
      "name": "Irfan Iqbal",
      "email": "irfan.mason119@gharfix.com",
      "phone": "0300-6744807",
      "profileImage": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-120",
    "profession": "mason",
    "experience": 17,
    "description": "Professional stone and tile mason providing precise zero-gap tile jointing, durable foundation repair, and plastering. Available for prompt on-site service across Peoples Colony and greater Faisalabad.",
    "hourlyRate": 1100,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 71,
    "location": {
      "city": "Faisalabad",
      "area": "Peoples Colony"
    },
    "skills": [
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed"
    ],
    "userId": {
      "_id": "u-mas-120",
      "name": "Ejaz Mughal",
      "email": "ejaz.mason120@gharfix.com",
      "phone": "0304-6793109",
      "profileImage": "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-121",
    "profession": "mason",
    "experience": 10,
    "description": "Master mason specializing in bathroom renovation, slope screeding for roof rainwater runoff, and durable boundary wall construction. Available for prompt on-site service across Cantt and greater Quetta.",
    "hourlyRate": 1050,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 94,
    "location": {
      "city": "Quetta",
      "area": "Cantt"
    },
    "skills": [
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting"
    ],
    "userId": {
      "_id": "u-mas-121",
      "name": "Kashif Yousafzai",
      "email": "kashif.mason121@gharfix.com",
      "phone": "0322-6841411",
      "profileImage": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-122",
    "profession": "mason",
    "experience": 3,
    "description": "Experienced builder for crack stitch repairs, waterproof cement plastering, and staircase marble fabrication. Available for prompt on-site service across G-11 and greater Islamabad.",
    "hourlyRate": 1000,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 32,
    "location": {
      "city": "Islamabad",
      "area": "G-11"
    },
    "skills": [
      "Lintel & Beam Plaster",
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting"
    ],
    "userId": {
      "_id": "u-mas-122",
      "name": "Ghulam Malik",
      "email": "ghulam.mason122@gharfix.com",
      "phone": "0333-6889713",
      "profileImage": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-123",
    "profession": "mason",
    "experience": 12,
    "description": "Senior civil mason expert in laser-level porcelain tile laying, diamond marble floor grinding, and solid brickwork. Available for prompt on-site service across Ring Road and greater Peshawar.",
    "hourlyRate": 950,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 55,
    "location": {
      "city": "Peshawar",
      "area": "Ring Road"
    },
    "skills": [
      "Brick Masonry",
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster"
    ],
    "userId": {
      "_id": "u-mas-123",
      "name": "Salman Hashmi",
      "email": "salman.mason123@gharfix.com",
      "phone": "0345-6938015",
      "profileImage": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-124",
    "profession": "mason",
    "experience": 5,
    "description": "Skilled craftsman for lawn interlocking pavers, heavy-duty porch flooring, granite kitchen countertops, and structural alterations. Available for prompt on-site service across Qasimabad and greater Hyderabad.",
    "hourlyRate": 900,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 78,
    "location": {
      "city": "Hyderabad",
      "area": "Qasimabad"
    },
    "skills": [
      "Roof Slope Rainwater Screed",
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry"
    ],
    "userId": {
      "_id": "u-mas-124",
      "name": "Sheraz Iqbal",
      "email": "sheraz.mason124@gharfix.com",
      "phone": "0313-6986317",
      "profileImage": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-mas-125",
    "profession": "mason",
    "experience": 14,
    "description": "Professional stone and tile mason providing precise zero-gap tile jointing, durable foundation repair, and plastering. Available for prompt on-site service across Tench Bhatta and greater Rawalpindi.",
    "hourlyRate": 850,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.5,
    "totalReviews": 16,
    "location": {
      "city": "Rawalpindi",
      "area": "Tench Bhatta"
    },
    "skills": [
      "Staircase Marble Fitting",
      "Wall Dismantling & Alteration",
      "Lintel & Beam Plaster",
      "Brick Masonry"
    ],
    "userId": {
      "_id": "u-mas-125",
      "name": "Irfan Mughal",
      "email": "irfan.mason125@gharfix.com",
      "phone": "0302-7034619",
      "profileImage": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-126",
    "profession": "cleaner",
    "experience": 5,
    "description": "Specialist in underground and overhead drinking water tank descaling, chlorine sanitization, and heavy grease removal. Available for prompt on-site service across Cantt and greater Multan.",
    "hourlyRate": 750,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 24,
    "location": {
      "city": "Multan",
      "area": "Cantt"
    },
    "skills": [
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning"
    ],
    "userId": {
      "_id": "u-cle-126",
      "name": "Raheel Jamali",
      "email": "raheel.cleaner126@gharfix.com",
      "phone": "0345-7082146",
      "profileImage": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-127",
    "profession": "cleaner",
    "experience": 14,
    "description": "Skilled housekeeping team leader providing deep bathroom acid washing, grout stain removal, and pest control fumigation. Available for prompt on-site service across Sambrial Road and greater Sialkot.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 47,
    "location": {
      "city": "Sialkot",
      "area": "Sambrial Road"
    },
    "skills": [
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control"
    ],
    "userId": {
      "_id": "u-cle-127",
      "name": "Nadeem Raza",
      "email": "nadeem.cleaner127@gharfix.com",
      "phone": "0313-7130448",
      "profileImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-128",
    "profession": "cleaner",
    "experience": 7,
    "description": "Equipped with industrial extraction vacuum and steam washers for thorough move-in deep cleaning, sofa and carpet sanitization. Available for prompt on-site service across Gulberg and greater Karachi.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 70,
    "location": {
      "city": "Karachi",
      "area": "Gulberg"
    },
    "skills": [
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish"
    ],
    "userId": {
      "_id": "u-cle-128",
      "name": "Ahmed Rajput",
      "email": "ahmed.cleaner128@gharfix.com",
      "phone": "0302-7178750",
      "profileImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-129",
    "profession": "cleaner",
    "experience": 16,
    "description": "Professional post-renovation cleanup expert removing paint splatters, cement debris, and deep scrubbing floor tiles. Available for prompt on-site service across D Ground and greater Faisalabad.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 93,
    "location": {
      "city": "Faisalabad",
      "area": "D Ground"
    },
    "skills": [
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish"
    ],
    "userId": {
      "_id": "u-cle-129",
      "name": "Shahbaz Bangash",
      "email": "shahbaz.cleaner129@gharfix.com",
      "phone": "0321-7227052",
      "profileImage": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-130",
    "profession": "cleaner",
    "experience": 9,
    "description": "Reliable cleaner providing crystal clear streak-free window cleaning, high-speed marble buffing, and upholstered furniture wash. Available for prompt on-site service across Samungli Road and greater Quetta.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 31,
    "location": {
      "city": "Quetta",
      "area": "Samungli Road"
    },
    "skills": [
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning"
    ],
    "userId": {
      "_id": "u-cle-130",
      "name": "Rizwan Masih",
      "email": "rizwan.cleaner130@gharfix.com",
      "phone": "0331-7275354",
      "profileImage": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-131",
    "profession": "cleaner",
    "experience": 18,
    "description": "Specialist in underground and overhead drinking water tank descaling, chlorine sanitization, and heavy grease removal. Available for prompt on-site service across G-9 and greater Islamabad.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 54,
    "location": {
      "city": "Islamabad",
      "area": "G-9"
    },
    "skills": [
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning"
    ],
    "userId": {
      "_id": "u-cle-131",
      "name": "Haris Jamali",
      "email": "haris.cleaner131@gharfix.com",
      "phone": "0335-7323656",
      "profileImage": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-132",
    "profession": "cleaner",
    "experience": 11,
    "description": "Skilled housekeeping team leader providing deep bathroom acid washing, grout stain removal, and pest control fumigation. Available for prompt on-site service across Hayatabad and greater Peshawar.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 77,
    "location": {
      "city": "Peshawar",
      "area": "Hayatabad"
    },
    "skills": [
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning"
    ],
    "userId": {
      "_id": "u-cle-132",
      "name": "Raheel Raza",
      "email": "raheel.cleaner132@gharfix.com",
      "phone": "0312-7371958",
      "profileImage": "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-133",
    "profession": "cleaner",
    "experience": 4,
    "description": "Equipped with industrial extraction vacuum and steam washers for thorough move-in deep cleaning, sofa and carpet sanitization. Available for prompt on-site service across Hirabad and greater Hyderabad.",
    "hourlyRate": 750,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 15,
    "location": {
      "city": "Hyderabad",
      "area": "Hirabad"
    },
    "skills": [
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish"
    ],
    "userId": {
      "_id": "u-cle-133",
      "name": "Nadeem Rajput",
      "email": "nadeem.cleaner133@gharfix.com",
      "phone": "0301-7420260",
      "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-134",
    "profession": "cleaner",
    "experience": 13,
    "description": "Professional post-renovation cleanup expert removing paint splatters, cement debris, and deep scrubbing floor tiles. Available for prompt on-site service across Satellite Town and greater Rawalpindi.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 38,
    "location": {
      "city": "Rawalpindi",
      "area": "Satellite Town"
    },
    "skills": [
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash"
    ],
    "userId": {
      "_id": "u-cle-134",
      "name": "Ahmed Bangash",
      "email": "ahmed.cleaner134@gharfix.com",
      "phone": "0306-7468562",
      "profileImage": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-135",
    "profession": "cleaner",
    "experience": 6,
    "description": "Reliable cleaner providing crystal clear streak-free window cleaning, high-speed marble buffing, and upholstered furniture wash. Available for prompt on-site service across Cantt and greater Gujranwala.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 61,
    "location": {
      "city": "Gujranwala",
      "area": "Cantt"
    },
    "skills": [
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash"
    ],
    "userId": {
      "_id": "u-cle-135",
      "name": "Shahbaz Masih",
      "email": "shahbaz.cleaner135@gharfix.com",
      "phone": "0323-7516864",
      "profileImage": "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-136",
    "profession": "cleaner",
    "experience": 15,
    "description": "Specialist in underground and overhead drinking water tank descaling, chlorine sanitization, and heavy grease removal. Available for prompt on-site service across Township and greater Lahore.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 84,
    "location": {
      "city": "Lahore",
      "area": "Township"
    },
    "skills": [
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning"
    ],
    "userId": {
      "_id": "u-cle-136",
      "name": "Rizwan Jamali",
      "email": "rizwan.cleaner136@gharfix.com",
      "phone": "0334-7565166",
      "profileImage": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-137",
    "profession": "cleaner",
    "experience": 8,
    "description": "Skilled housekeeping team leader providing deep bathroom acid washing, grout stain removal, and pest control fumigation. Available for prompt on-site service across Cantt and greater Multan.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 22,
    "location": {
      "city": "Multan",
      "area": "Cantt"
    },
    "skills": [
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control"
    ],
    "userId": {
      "_id": "u-cle-137",
      "name": "Haris Raza",
      "email": "haris.cleaner137@gharfix.com",
      "phone": "0346-7613468",
      "profileImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-138",
    "profession": "cleaner",
    "experience": 17,
    "description": "Equipped with industrial extraction vacuum and steam washers for thorough move-in deep cleaning, sofa and carpet sanitization. Available for prompt on-site service across Kashmir Road and greater Sialkot.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 45,
    "location": {
      "city": "Sialkot",
      "area": "Kashmir Road"
    },
    "skills": [
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control"
    ],
    "userId": {
      "_id": "u-cle-138",
      "name": "Raheel Rajput",
      "email": "raheel.cleaner138@gharfix.com",
      "phone": "0300-7661770",
      "profileImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-139",
    "profession": "cleaner",
    "experience": 10,
    "description": "Professional post-renovation cleanup expert removing paint splatters, cement debris, and deep scrubbing floor tiles. Available for prompt on-site service across DHA and greater Karachi.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 68,
    "location": {
      "city": "Karachi",
      "area": "DHA"
    },
    "skills": [
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash"
    ],
    "userId": {
      "_id": "u-cle-139",
      "name": "Nadeem Bangash",
      "email": "nadeem.cleaner139@gharfix.com",
      "phone": "0304-7710072",
      "profileImage": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-140",
    "profession": "cleaner",
    "experience": 3,
    "description": "Reliable cleaner providing crystal clear streak-free window cleaning, high-speed marble buffing, and upholstered furniture wash. Available for prompt on-site service across D Ground and greater Faisalabad.",
    "hourlyRate": 750,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 91,
    "location": {
      "city": "Faisalabad",
      "area": "D Ground"
    },
    "skills": [
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning"
    ],
    "userId": {
      "_id": "u-cle-140",
      "name": "Ahmed Masih",
      "email": "ahmed.cleaner140@gharfix.com",
      "phone": "0322-7758374",
      "profileImage": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-141",
    "profession": "cleaner",
    "experience": 12,
    "description": "Specialist in underground and overhead drinking water tank descaling, chlorine sanitization, and heavy grease removal. Available for prompt on-site service across Cantt and greater Quetta.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 29,
    "location": {
      "city": "Quetta",
      "area": "Cantt"
    },
    "skills": [
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning"
    ],
    "userId": {
      "_id": "u-cle-141",
      "name": "Shahbaz Jamali",
      "email": "shahbaz.cleaner141@gharfix.com",
      "phone": "0333-7806676",
      "profileImage": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-142",
    "profession": "cleaner",
    "experience": 5,
    "description": "Skilled housekeeping team leader providing deep bathroom acid washing, grout stain removal, and pest control fumigation. Available for prompt on-site service across G-11 and greater Islamabad.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 52,
    "location": {
      "city": "Islamabad",
      "area": "G-11"
    },
    "skills": [
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control"
    ],
    "userId": {
      "_id": "u-cle-142",
      "name": "Rizwan Raza",
      "email": "rizwan.cleaner142@gharfix.com",
      "phone": "0345-7854978",
      "profileImage": "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-143",
    "profession": "cleaner",
    "experience": 14,
    "description": "Equipped with industrial extraction vacuum and steam washers for thorough move-in deep cleaning, sofa and carpet sanitization. Available for prompt on-site service across Ring Road and greater Peshawar.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 75,
    "location": {
      "city": "Peshawar",
      "area": "Ring Road"
    },
    "skills": [
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish"
    ],
    "userId": {
      "_id": "u-cle-143",
      "name": "Haris Rajput",
      "email": "haris.cleaner143@gharfix.com",
      "phone": "0313-7903280",
      "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-144",
    "profession": "cleaner",
    "experience": 7,
    "description": "Professional post-renovation cleanup expert removing paint splatters, cement debris, and deep scrubbing floor tiles. Available for prompt on-site service across Qasimabad and greater Hyderabad.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 13,
    "location": {
      "city": "Hyderabad",
      "area": "Qasimabad"
    },
    "skills": [
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish"
    ],
    "userId": {
      "_id": "u-cle-144",
      "name": "Raheel Bangash",
      "email": "raheel.cleaner144@gharfix.com",
      "phone": "0302-7951582",
      "profileImage": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-145",
    "profession": "cleaner",
    "experience": 16,
    "description": "Reliable cleaner providing crystal clear streak-free window cleaning, high-speed marble buffing, and upholstered furniture wash. Available for prompt on-site service across Tench Bhatta and greater Rawalpindi.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 36,
    "location": {
      "city": "Rawalpindi",
      "area": "Tench Bhatta"
    },
    "skills": [
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning"
    ],
    "userId": {
      "_id": "u-cle-145",
      "name": "Nadeem Masih",
      "email": "nadeem.cleaner145@gharfix.com",
      "phone": "0321-7999884",
      "profileImage": "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-146",
    "profession": "cleaner",
    "experience": 9,
    "description": "Specialist in underground and overhead drinking water tank descaling, chlorine sanitization, and heavy grease removal. Available for prompt on-site service across Peoples Colony and greater Gujranwala.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 59,
    "location": {
      "city": "Gujranwala",
      "area": "Peoples Colony"
    },
    "skills": [
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning"
    ],
    "userId": {
      "_id": "u-cle-146",
      "name": "Ahmed Jamali",
      "email": "ahmed.cleaner146@gharfix.com",
      "phone": "0331-8048186",
      "profileImage": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-147",
    "profession": "cleaner",
    "experience": 18,
    "description": "Skilled housekeeping team leader providing deep bathroom acid washing, grout stain removal, and pest control fumigation. Available for prompt on-site service across Samanabad and greater Lahore.",
    "hourlyRate": 750,
    "isAvailable": false,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 82,
    "location": {
      "city": "Lahore",
      "area": "Samanabad"
    },
    "skills": [
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning"
    ],
    "userId": {
      "_id": "u-cle-147",
      "name": "Shahbaz Raza",
      "email": "shahbaz.cleaner147@gharfix.com",
      "phone": "0335-8096488",
      "profileImage": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-148",
    "profession": "cleaner",
    "experience": 11,
    "description": "Equipped with industrial extraction vacuum and steam washers for thorough move-in deep cleaning, sofa and carpet sanitization. Available for prompt on-site service across Cantt and greater Multan.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 20,
    "location": {
      "city": "Multan",
      "area": "Cantt"
    },
    "skills": [
      "Tile Acid Wash",
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish"
    ],
    "userId": {
      "_id": "u-cle-148",
      "name": "Rizwan Rajput",
      "email": "rizwan.cleaner148@gharfix.com",
      "phone": "0312-8144790",
      "profileImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-149",
    "profession": "cleaner",
    "experience": 4,
    "description": "Professional post-renovation cleanup expert removing paint splatters, cement debris, and deep scrubbing floor tiles. Available for prompt on-site service across Model Town and greater Sialkot.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 43,
    "location": {
      "city": "Sialkot",
      "area": "Model Town"
    },
    "skills": [
      "Deep House Cleaning",
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash"
    ],
    "userId": {
      "_id": "u-cle-149",
      "name": "Haris Bangash",
      "email": "haris.cleaner149@gharfix.com",
      "phone": "0301-8193092",
      "profileImage": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80"
    }
  },
  {
    "_id": "w-cle-150",
    "profession": "cleaner",
    "experience": 13,
    "description": "Reliable cleaner providing crystal clear streak-free window cleaning, high-speed marble buffing, and upholstered furniture wash. Available for prompt on-site service across Malir and greater Karachi.",
    "hourlyRate": 750,
    "isAvailable": true,
    "verified": true,
    "averageRating": 4.4,
    "totalReviews": 66,
    "location": {
      "city": "Karachi",
      "area": "Malir"
    },
    "skills": [
      "Underground Water Tank Cleaning",
      "Fumigation & Pest Control",
      "Window Glass Streak-Free Polish",
      "Tile Acid Wash"
    ],
    "userId": {
      "_id": "u-cle-150",
      "name": "Raheel Masih",
      "email": "raheel.cleaner150@gharfix.com",
      "phone": "0306-8241394",
      "profileImage": "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&auto=format&fit=crop&q=80"
    }
  }
];

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/gharfix';
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connected');

    console.log('Clearing old collections...');
    await User.deleteMany({});
    await WorkerProfile.deleteMany({});
    await Booking.deleteMany({});
    await Review.deleteMany({});

    // 1. Create Admin
    const admin = new User(adminUser);
    await admin.save();
    console.log('👑 Created Admin:', admin.email);

    // 1b. Create Demo Sub-Admin
    const subAdmin = new User({
      name: 'Zainab Sub-Admin',
      email: 'subadmin@gharfix.com',
      password: 'password123',
      phone: '0300-9988776',
      role: 'sub_admin',
      accountStatus: 'approved',
      dashboardAccess: true,
      permissions: { canApproveUsers: true, canVerifyWorkers: true },
      createdBy: admin._id,
    });
    await subAdmin.save();
    console.log('🛡️ Created Sub-Admin:', subAdmin.email);

    // 2. Create Customers
    const createdCustomers = [];
    for (const cData of customerUsers) {
      const customer = new User(cData);
      await customer.save();
      createdCustomers.push(customer);
    }
    console.log(`👤 Created ${createdCustomers.length} Customers`);

    // 3. Create 150 Workers & Profiles
    const createdWorkers = [];
    for (const w of generatedWorkers) {
      const user = new User({
        name: w.userId.name,
        email: w.userId.email,
        password: 'password123',
        phone: w.userId.phone,
        role: 'worker',
        profileImage: w.userId.profileImage,
        address: {
          street: w.location.area,
          city: w.location.city,
          pincode: '54000'
        }
      });
      await user.save();

      const profile = new WorkerProfile({
        userId: user._id,
        profession: w.profession,
        experience: w.experience,
        description: w.description,
        hourlyRate: w.hourlyRate,
        isAvailable: w.isAvailable,
        verified: w.verified,
        averageRating: w.averageRating,
        totalReviews: w.totalReviews,
        location: w.location,
        skills: w.skills
      });
      await profile.save();
      createdWorkers.push({ user, profile });
    }
    console.log(`🔧 Created ${createdWorkers.length} Worker Users & Profiles across Pakistan`);

    // 3b. Create Quick Demo Worker Account (Muhammad Abdullah)
    const demoWorkerUser = new User({
      name: 'Muhammad Abdullah',
      email: 'abdullah@electrician.com',
      password: 'password123',
      phone: '0301-4455667',
      cnic: '35202-4455667-1',
      role: 'worker',
      address: {
        street: 'Gulberg III',
        city: 'Lahore',
        pincode: '54660',
      },
    });
    await demoWorkerUser.save();
    const demoWorkerProfile = new WorkerProfile({
      userId: demoWorkerUser._id,
      profession: 'electrician',
      experience: 6,
      hourlyRate: 1000,
      description: 'Certified residential & commercial electrician specializing in UPS, solar inverter, and complete home wiring.',
      skills: ['Home Wiring', 'UPS & Inverter Setup', 'Circuit Breaker Repair', 'LED Lighting'],
      cnic: '35202-4455667-1',
      location: { city: 'Lahore', area: 'Gulberg III' },
      verified: true,
      averageRating: 4.8,
      totalReviews: 14,
    });
    await demoWorkerProfile.save();
    console.log('👷 Created Quick Demo Worker:', demoWorkerUser.email);

    // 4. Sample Bookings
    const bookingsData = [
      {
        customerId: createdCustomers[0]._id,
        workerId: createdWorkers[0].user._id,
        workerProfileId: createdWorkers[0].profile._id,
        serviceDate: new Date(Date.now() + 86400000 * 2),
        serviceTime: '10:00 AM',
        address: createdCustomers[0].address,
        description: 'Solar inverter automatic changeover repair & battery terminal maintenance',
        status: 'confirmed',
        totalAmount: createdWorkers[0].profile.hourlyRate * 2,
        paymentMethod: 'cash'
      },
      {
        customerId: createdCustomers[1]._id,
        workerId: createdWorkers[26].user._id,
        workerProfileId: createdWorkers[26].profile._id,
        serviceDate: new Date(Date.now() + 86400000 * 3),
        serviceTime: '2:00 PM',
        address: createdCustomers[1].address,
        description: 'Instant water heater installation in master bathroom',
        status: 'pending',
        totalAmount: createdWorkers[26].profile.hourlyRate * 2,
        paymentMethod: 'cash'
      },
      {
        customerId: createdCustomers[2]._id,
        workerId: createdWorkers[51].user._id,
        workerProfileId: createdWorkers[51].profile._id,
        serviceDate: new Date(Date.now() - 86400000 * 2),
        serviceTime: '11:00 AM',
        address: createdCustomers[2].address,
        description: 'Kitchen cabinet hinges adjustment and hydraulic stay replacement',
        status: 'completed',
        totalAmount: createdWorkers[51].profile.hourlyRate * 2,
        paymentMethod: 'cash'
      }
    ];

    for (const b of bookingsData) {
      const newB = new Booking(b);
      await newB.save();
    }
    console.log('📋 Created sample Bookings');

    // 5. Sample Reviews
    const reviewsData = [
      {
        bookingId: new mongoose.Types.ObjectId(),
        customerId: createdCustomers[0]._id,
        workerId: createdWorkers[0].user._id,
        rating: 5,
        comment: 'Bohot zabardast kaam kia! Solar inverter aur UPS connection 1 ghantay me perfect kar dia. Highly recommended!',
        sentiment: 'positive',
        sentimentScore: 5
      },
      {
        bookingId: new mongoose.Types.ObjectId(),
        customerId: createdCustomers[2]._id,
        workerId: createdWorkers[51].user._id,
        rating: 5,
        comment: 'Truly a master carpenter! Kitchen cabinets look brand new. Very polite and tidy worker.',
        sentiment: 'positive',
        sentimentScore: 4
      }
    ];

    for (const r of reviewsData) {
      const newR = new Review(r);
      await newR.save();
    }
    console.log('⭐ Created sample Reviews');

    console.log('🎉 Seeding completed successfully!');
    console.log('----------------------------------------------------');
    console.log('Admin Account: admin@gharfix.com / password123');
    console.log('Worker Accounts: password123 for all workers');
    console.log('Total Workers: ' + createdWorkers.length);
    console.log('----------------------------------------------------');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
