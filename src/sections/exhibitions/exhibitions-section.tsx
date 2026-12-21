import React, { useRef, useState } from 'react';
import { EVENTS, VENUES, VenueLocation } from '../../data/site-data';
import { ArrowUpRight, ScribbleOval } from '../../assets/icons';
import { useScrollReveal } from '../../hooks/use-scroll-reveal';
import './exhibitions-section.css';

export const ExhibitionsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scribbleDrawn = useScrollReveal(sectionRef, '.events_row');
  const [selectedRegion, setSelectedRegion] = useState<'All' | VenueLocation['region']>('All');

  const openModal = () => dialogRef.current?.showModal();
  const closeModal = () => dialogRef.current?.close();

  const filteredVenues =
    selectedRegion === 'All'
      ? VENUES
      : VENUES.filter((v) => v.region === selectedRegion);

  return (
    <section id="exhibitions" ref={sectionRef} className="events_wrap">
      <div className="container">
        <div className="events_header">
          <span className="eyebrow eyebrow--dark">EXHIBITIONS</span>
          <h2 className="heading-display events_heading">
            UPCOMING
            <br />
            <span className="scribble-word">
              EXHIBITIONS
              <ScribbleOval color="#FFFFFF" active={scribbleDrawn} />
            </span>
          </h2>
        </div>

        <div className="events_list_wrap">
          {EVENTS.map((ev) => (
            <div key={ev.id} className="events_row">
              <div className="events_row_title">{ev.title}</div>
              <div className="events_row_schedule eyebrow eyebrow--dark">{ev.schedule}</div>
              <div className="events_row_actions">
                {ev.onlineUrl && (
                  <a
                    href={ev.onlineUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-arrow"
                  >
                    WATCH STREAM <ArrowUpRight />
                  </a>
                )}
                {ev.hasVenues && (
                  <button type="button" className="link-arrow" onClick={openModal}>
                    VIEW STUDIOS <ArrowUpRight />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="modal_dialog"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        <div className="modal_inner">
          <div className="modal_top">
            <div>
              <span className="eyebrow eyebrow--yellow">STUDIO DIRECTORY</span>
              <h3 className="heading-h3 modal_title">VISIT OUR STUDIOS</h3>
            </div>
            <button
              type="button"
              className="modal_close"
              onClick={closeModal}
              aria-label="Close studio directory"
            >
              CLOSE ✕
            </button>
          </div>

          <div className="modal_filters" role="tablist" aria-label="Filter venues by region">
            {(['All', 'North America', 'Europe', 'Online'] as const).map((region) => (
              <button
                key={region}
                type="button"
                role="tab"
                aria-selected={selectedRegion === region}
                className={`modal_filter_btn ${selectedRegion === region ? 'is-active' : ''}`}
                onClick={() => setSelectedRegion(region)}
              >
                {region.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="modal_venues_grid">
            {filteredVenues.map((venue) => (
              <div key={venue.name} className="modal_venue_card">
                <span className="eyebrow eyebrow--yellow">{venue.city}</span>
                <h4 className="modal_venue_name">{venue.name}</h4>
                <p className="modal_venue_address">{venue.address}</p>
                <p className="modal_venue_times eyebrow">{venue.times}</p>
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </section>
  );
};
