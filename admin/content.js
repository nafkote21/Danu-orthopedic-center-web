// Danu Orthopedic Center content object
window.danuContent = (() => {
  const STORAGE_KEY = 'danu-content';

  const defaultContent = {
    brand: {
      logoMark: 'fas fa-bone',
      logoImage: '',
      name: 'Danu',
      tagline: 'Orthopedic Center'
    },
    navigation: {
      ctaLabel: 'Book Appointment',
      ctaLink: 'contact.html'
    },
    social: {
      facebook: 'https://www.facebook.com/danuorthopedic',
      telegram: 'https://t.me/danuorthopedic',
      instagram: 'https://www.instagram.com/danuorthopedic',
      youtube: 'https://www.youtube.com/@danuorthopedic'
    },
    hero: {
      tagline: 'Excellence in Bone & Joint Care',
      title: 'Restoring Movement, Rebuilding Lives.',
      description: 'Danu Orthopedic Center delivers world-class bone, joint, and spine care — combining cutting-edge technology with compassionate medicine so you can live pain-free.',
      phone: '+251 911 234 567',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1600&q=80',
      highlights: {
        patients: '5000+',
        specialists: '25+',
        rating: '4.9'
      },
      floater: {
        eyebrow: 'Emergency',
        title: '24/7 Care',
        subtitle: 'Available when you need us most'
      }
    },
    about: {
      heading: 'About Danu Orthopedic Center',
      description: 'We are dedicated to restoring movement and improving lives through advanced orthopedic care and compassionate service.',
      highlights: [
        'Advanced surgical techniques',
        'Personalized rehabilitation',
        'State-of-the-art facilities',
        'Experienced orthopedic team'
      ],
      programs: [
        'Joint Replacement Program',
        'Spine Surgery Program',
        'Sports Medicine Program',
        'Pediatric Orthopedics'
      ]
    },
    services: [
      {
        icon: 'fas fa-joint',
        title: 'Joint Replacement',
        description: 'Hip, knee, and shoulder replacement using modern implants for long-lasting mobility.'
      },
      {
        icon: 'fas fa-spine',
        title: 'Spine Surgery',
        description: 'Advanced procedures to treat herniated discs, scoliosis, and stenosis with precision.'
      },
      {
        icon: 'fas fa-running',
        title: 'Sports Medicine',
        description: 'Comprehensive care for athletes—from prevention to surgical repair to rehab.'
      },
      {
        icon: 'fas fa-person-walking',
        title: 'Physiotherapy & Rehab',
        description: 'Personalized rehabilitation plans to rebuild strength, flexibility, and confidence.'
      },
      {
        icon: 'fas fa-bone',
        title: 'Fracture & Trauma Care',
        description: 'Rapid, expert management of fractures with precise fixation techniques.'
      },
      {
        icon: 'fas fa-child',
        title: 'Pediatric Orthopedics',
        description: 'Gentle, specialized care for growing bones and joints, tailored for children.'
      }
    ],
    specialists: [
      {
        name: 'Dr. Abebe Tadesse',
        role: 'Senior Orthopedic Surgeon',
        bio: '20+ years in complex joint replacement and spine procedures with a focus on fast-track recovery.',
        photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80',
        email: 'abebe.tadesse@danuorthopedic.com',
        linkedin: 'https://www.linkedin.com/in/abebe-tadesse'
      },
      {
        name: 'Dr. Sara Mekonnen',
        role: 'Sports Medicine Specialist',
        bio: 'Expert in arthroscopy, ligament reconstruction, and performance rehab for athletes.',
        photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80',
        email: 'sara.mekonnen@danuorthopedic.com',
        linkedin: 'https://www.linkedin.com/in/sara-mekonnen'
      },
      {
        name: 'Dr. Yonas Girma',
        role: 'Pediatric Orthopedist',
        bio: 'Specialized in scoliosis, limb deformities, and growth plate injuries with family-centered care.',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80',
        email: 'yonas.girma@danuorthopedic.com',
        linkedin: 'https://www.linkedin.com/in/yonas-girma'
      },
      {
        name: 'Dr. Hana Bekele',
        role: 'Physiotherapy Director',
        bio: 'Leads post-operative and sports rehabilitation, specializing in gait training and pain management.',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80',
        email: 'hana.bekele@danuorthopedic.com',
        linkedin: 'https://www.linkedin.com/in/hana-bekele'
      },
      {
        name: 'Dr. Samuel Asfaw',
        role: 'Spine Surgeon',
        bio: 'Focus on minimally invasive spine surgery and deformity correction with advanced navigation tools.',
        photo: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?w=600&q=80',
        email: 'samuel.asfaw@danuorthopedic.com',
        linkedin: 'https://www.linkedin.com/in/samuel-asfaw'
      },
      {
        name: 'Dr. Almaz Tesfaye',
        role: 'Hand & Microsurgery',
        bio: 'Expertise in hand trauma, nerve repair, and reconstructive procedures restoring fine motor function.',
        photo: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=600&q=80',
        email: 'almaz.tesfaye@danuorthopedic.com',
        linkedin: 'https://www.linkedin.com/in/almaz-tesfaye'
      }
    ],
    facilities: [
      {
        title: 'Modern Operating Theaters',
        image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f3?w=800&q=80'
      },
      {
        title: 'Advanced Imaging Center',
        image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80'
      },
      {
        title: 'Rehabilitation Gym',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80'
      },
      {
        title: 'Private Recovery Rooms',
        image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&q=80'
      }
    ],
    testimonials: [
      {
        quote: 'The team at Danu gave me my life back. After my knee replacement, I\'m walking pain-free for the first time in years.',
        name: 'Mrs. Almaz Kebede'
      },
      {
        quote: 'Professional, compassionate, and thorough. My spine surgery was a success thanks to their expertise.',
        name: 'Mr. Haile Girma'
      },
      {
        quote: 'The sports rehab program helped me return to competitive running better than before.',
        name: 'Sara Lemma, Athlete'
      },
      {
        quote: 'They treated my child\'s scoliosis with such care. We\'re grateful for the pediatric team.',
        name: 'The Tesfaye Family'
      }
    ],
    contact: {
      title: 'Get in Touch',
      description: 'Book an appointment, request a second opinion, or ask about our orthopedic services.',
      phone: '+251 911 234 567',
      emergency: '+251 912 345 678',
      email: 'info@danuorthopedic.com',
      location: 'Bole Sub-city, Addis Ababa, Ethiopia',
      services: [
        'Joint Replacement',
        'Spine Surgery',
        'Sports Medicine',
        'Physiotherapy & Rehab',
        'Fracture & Trauma Care',
        'Pediatric Orthopedics',
        'Second Opinion Consultation'
      ]
    },
    cta: {
      title: 'Ready to Live Pain-Free?',
      subtitle: 'Schedule your consultation today and take the first step toward a healthier, more active life.',
      phoneLabel: 'Call Now',
      phone: '+251 911 234 567'
    }
  };

  function getContent() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultContent;
    } catch (e) {
      console.error('Failed to load content from localStorage:', e);
      return defaultContent;
    }
  }

  function setContent(content) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch (e) {
      console.error('Failed to save content to localStorage:', e);
    }
  }

  function reset() {
    setContent(defaultContent);
  }

  // Expose public API
  return {
    defaultContent,
    getContent,
    setContent,
    reset
  };
})();
