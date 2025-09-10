'use client';

import { useState } from 'react';

export default function EmailForm() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Here you would typically handle the email submission
    // For now, we'll just simulate a submission
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setEmail('');
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-4">
      <div className="flex flex-col gap-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@hooper.com"
          className="w-full px-4 py-3 text-black bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all"
          required
        />
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Submitting...' : 'Tap in'}
        </button>
      </div>
    </form>
  );
}
