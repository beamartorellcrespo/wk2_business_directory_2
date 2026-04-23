'use client';

import { useState, useEffect } from 'react';
import { generatePerson } from './generatePerson';

interface Card {
  name: string;
  title: string;
  company: string;
  phone: string;
  email: string;
  category: string;
}

const cards: Card[] = [
  {
    name: 'Maria Garcia',
    title: 'Web Developer',
    company: 'Garcia Digital',
    phone: '(925) 555-0101',
    email: 'maria@garciadigital.com',
    category: 'Technology',
  },
  {
    name: 'James Chen',
    title: 'Licensed Acupuncturist',
    company: 'Harmony Wellness Center',
    phone: '(925) 555-0202',
    email: 'james@harmonywellness.com',
    category: 'Health',
  },
  {
    name: 'Priya Patel',
    title: 'CPA',
    company: 'Patel & Associates',
    phone: '(925) 555-0303',
    email: 'priya@patelcpa.com',
    category: 'Finance',
  },
  {
    name: 'Robert Jones',
    title: 'CFO',
    company: 'Jones & Associates',
    phone: '(925) 555-1231',
    email: 'rjones@gmail.com',
    category: 'Business',
  },
  {
    name: 'Elena Rodriguez',
    title: 'Restaurant Owner',
    company: 'Casa Del Sol',
    phone: '(925) 555-0404',
    email: 'elena@casadelsol.com',
    category: 'Restaurant',
  },
  {
    name: 'David Kim',
    title: 'Math Tutor',
    company: 'Bright Minds Academy',
    phone: '(925) 555-0505',
    email: 'david@brightminds.com',
    category: 'Education',
  },
  {
    name: 'Sophia Martinez',
    title: 'Real Estate Agent',
    company: 'Golden Key Realty',
    phone: '(925) 555-0606',
    email: 'sophia@goldenkey.com',
    category: 'Real Estate',
  },
  {
    name: 'Michael Brown',
    title: 'Plumber',
    company: 'Brown Plumbing Services',
    phone: '(925) 555-0707',
    email: 'mike@brownplumbing.com',
    category: 'Services',
  },
];

const categoryColors: Record<string, string> = {
  Technology: 'bg-blue-100 text-blue-800',
  Health: 'bg-green-100 text-green-800',
  Finance: 'bg-amber-100 text-amber-800',
  Business: 'bg-indigo-100 text-indigo-800',
  Restaurant: 'bg-orange-100 text-orange-800',
  Education: 'bg-purple-100 text-purple-800',
  'Real Estate': 'bg-teal-100 text-teal-800',
  Services: 'bg-gray-100 text-gray-800',
};

export default function Page() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">

      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">
          Business Card Directory
        </h1>
        <p className="text-gray-600 mt-2">
          Connecting {cards.length} local professionals
        </p>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {cards.map((card) => (
          <div
            key={card.email}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center text-center"
          >

            {/* Avatar */}
            <img
              src={mounted ? generatePerson(card.name, 200) : ''}
              alt={card.name}
              className="w-24 h-24 rounded-full mb-4 shadow-sm"
            />

            {/* Name */}
            <h2 className="text-xl font-bold text-gray-900">
              {card.name}
            </h2>

            {/* Title */}
            <p className="text-blue-600 font-medium">
              {card.title}
            </p>

            {/* Company */}
            <p className="text-gray-500 text-sm mb-3">
              {card.company}
            </p>

            {/* Contact */}
            <div className="text-sm text-gray-600 space-y-1">
              <p>📞 {card.phone}</p>
              <p>📧 {card.email}</p>
            </div>

            {/* Category Badge */}
            <div className="mt-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                  ${categoryColors[card.category] || 'bg-gray-200 text-gray-800'}
                `}
              >
                {card.category}
              </span>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}