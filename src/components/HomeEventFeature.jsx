import React, { useEffect } from 'react';
import { ArrowRight, Calendar, MapPin, Ticket } from 'lucide-react';
import { UPCOMING_EVENTS } from '../data/eventsData';

export function HomeEventFeature({ eventId = 'after-dark-2026', onSelectTicket }) {
  const event = UPCOMING_EVENTS.find((item) => item.id === eventId);

  useEffect(() => {
    if (!event?.yanoCheckout || document.getElementById('yano-checkout-embed')) return;

    const script = document.createElement('script');
    script.id = 'yano-checkout-embed';
    script.src = 'https://yano.club/embed.js';
    script.async = true;
    script.onerror = () => console.error('Unable to load the Yano checkout embed.');
    document.body.appendChild(script);
  }, [event]);

  if (!event) return null;

  return (
    <section className="neckt-home-event neckt-section" aria-labelledby={`home-event-title-${event.id}`}>
      <div className="neckt-container">
        <div className="neckt-home-event__layout">
          <div className="neckt-home-event__media">
            <img src={event.image} alt={`${event.title} event`} loading="lazy" />
            <span className="neckt-home-event__edition">{event.category}</span>
          </div>

          <div className="neckt-home-event__content">
            <div className="neckt-kicker">
              <span className="neckt-kicker-line" />
              <span className="neckt-kicker-text">UP NEXT AT NECKT</span>
            </div>
            <h2 id={`home-event-title-${event.id}`}>{event.title}</h2>
            <p className="neckt-home-event__description">{event.description}</p>

            <div className="neckt-home-event__meta">
              <span><Calendar size={16} />{event.date}</span>
              <span><MapPin size={16} />{event.venue}</span>
            </div>

            <ul className="neckt-home-event__programme" aria-label="Event programme">
              {event.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>

            <div className="neckt-home-event__actions">
              {event.yanoCheckout ? (
                <button
                  type="button"
                  className="neckt-btn neckt-btn--primary"
                  data-yano-checkout={event.yanoCheckout}
                >
                  <Ticket size={16} />
                  <span>BOOK PASSES</span>
                  <ArrowRight size={14} />
                </button>
              ) : event.ticketUrl ? (
                <a
                  className="neckt-btn neckt-btn--primary"
                  href={event.ticketUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Ticket size={16} />
                  <span>GET TICKETS</span>
                  <ArrowRight size={14} />
                </a>
              ) : (
                <button
                  type="button"
                  className="neckt-btn neckt-btn--primary"
                  onClick={() => onSelectTicket(event)}
                >
                  <Ticket size={16} />
                  <span>GET TICKETS</span>
                  <ArrowRight size={14} />
                </button>
              )}
              <span className="neckt-home-event__eligibility">{event.ticketStatus}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeEventFeature;