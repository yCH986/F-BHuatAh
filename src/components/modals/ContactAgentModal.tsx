import React, { useState } from 'react';
import { CommercialListing } from '../../types';

interface ContactAgentModalProps {
  listing?: CommercialListing;
  onClose: () => void;
}

export const ContactAgentModal: React.FC<ContactAgentModalProps> = ({ listing, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [conceptType, setConceptType] = useState('Cocktail Bar & Tapas');
  const [preferredDate, setPreferredDate] = useState('Tomorrow 2:00 PM');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#bfc9c3]/50 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center pb-4 border-b border-[#eceef0]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#003527] text-[24px]">support_agent</span>
            <h3 className="text-lg font-bold text-[#191c1e]">Commercial Agent Inquiry</h3>
          </div>
          <button onClick={onClose} className="p-1 text-[#707974] hover:text-[#191c1e] rounded-full">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#b0f0d6] text-[#003527] mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]">check</span>
            </div>
            <h4 className="text-lg font-bold text-[#191c1e]">Site Viewing Request Dispatched!</h4>
            <p className="text-xs text-[#404944] max-w-xs mx-auto">
              The assigned commercial leasing broker for {listing ? listing.title : 'selected properties'} has received your inquiry and will contact you via WhatsApp / email within 2 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="py-4 space-y-4 text-xs">
            {listing && (
              <div className="p-3 bg-[#f2f4f6] rounded-xl flex items-center gap-3">
                <img src={listing.imageUrl} alt={listing.title} className="w-12 h-12 rounded-lg object-cover" />
                <div>
                  <span className="font-bold text-[#191c1e] text-sm block">{listing.title}</span>
                  <span className="text-[#404944] text-[11px]">${listing.monthlyRent.toLocaleString()}/mo • {listing.sizeSqft} sqft</span>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                F&amp;B Concept Type
              </label>
              <select
                value={conceptType}
                onChange={(e) => setConceptType(e.target.value)}
                className="w-full p-2.5 rounded-lg bg-[#f7f9fb] border border-[#bfc9c3]/60 text-xs font-semibold"
              >
                <option>Cocktail Bar &amp; Tapas</option>
                <option>Specialty Coffee &amp; Artisan Bakery</option>
                <option>Fine Dining / Omakase</option>
                <option>Fast Casual &amp; Quick Service</option>
                <option>Dessert &amp; Beverage Bar</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                Preferred Viewing Schedule
              </label>
              <input
                type="text"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                placeholder="e.g. Weekdays after 3pm"
                className="w-full p-2.5 rounded-lg bg-[#f7f9fb] border border-[#bfc9c3]/60 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                Specific Provision Requirements
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Inquire if town gas can be extended or outdoor seating capacity is expandable..."
                rows={3}
                className="w-full p-2.5 rounded-lg bg-[#f7f9fb] border border-[#bfc9c3]/60 text-xs"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-[#eceef0] text-[#191c1e] font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#003527] hover:bg-[#064e3b] text-white font-bold shadow-md cursor-pointer"
              >
                Send Direct Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
