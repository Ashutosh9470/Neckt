import React, { useEffect, useRef } from 'react';
import { ArrowRight, Calendar, MapPin, X } from 'lucide-react';
import { UPCOMING_EVENTS } from '../data/eventsData';

export function EventPopup({ onClose, onViewEvent }) {
  const closeButtonRef = useRef(null);
  const event = UPCOMING_EVENTS.find((item) => item.id === 'riwaayat-e-sama-2026');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (keyboardEvent) => {
      if (keyboardEvent.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!event) return null;

  return (
    <div
      className="neckt-event-popup"
      onClick={(clickEvent) => {
        if (clickEvent.target === clickEvent.currentTarget) onClose();
      }}
    >
      <section
        className="neckt-event-popup__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="neckt-event-popup-title"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="neckt-event-popup__close"
          onClick={onClose}
          aria-label="Close event announcement"
        >
          <X size={20} />
        </button>
        <img className="neckt-event-popup__image" src={event.image} alt={`${event.title} event poster`} />
        <div className="neckt-event-popup__content">
          <p className="neckt-event-popup__eyebrow">UP NEXT AT NECKT</p>
          <h2 id="neckt-event-popup-title">{event.title}</h2>
          <div className="neckt-event-popup__meta">
            <span><Calendar size={15} />{event.date}</span>
            <span><MapPin size={15} />{event.venue}</span>
          </div>
          <button type="button" className="neckt-btn neckt-btn--primary" onClick={onViewEvent}>
            <span>VIEW EVENT DETAILS</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default EventPopup;
