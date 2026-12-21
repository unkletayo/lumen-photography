import React, { useState } from 'react';
import { EVENTS } from '../data/site-data';
import { ArrowUpRight, ScribbleOval } from '../assets/icons';
import './subpages.css';

interface CalendarEvent {
  day: number;
  title: string;
  time: string;
  studio: string;
}

const MONTH_DATA: Record<number, CalendarEvent[]> = {
  11: [
    { day: 2, title: 'DARKROOM OPEN LAB', time: '7:00 PM', studio: 'Austin Foundry' },
    { day: 6, title: 'GALLERY WALK & TALK', time: '11:00 AM', studio: 'All Studios' },
    { day: 9, title: 'PORTFOLIO CRITIQUE', time: '6:30 PM', studio: 'London Print House' },
    { day: 14, title: 'SOLIS MONOGRAPH LAUNCH', time: '7:30 PM', studio: 'Austin & Livestream' },
    { day: 20, title: 'ANALOGUE NIGHTS', time: '8:00 PM', studio: 'Toronto Studio' },
    { day: 27, title: 'LIGHT & GRAIN OPENING', time: '6:00 PM', studio: 'Berlin Projektraum' },
  ],
  0: [
    { day: 4, title: 'GALLERY WALK & TALK', time: '11:00 AM', studio: 'All Studios' },
    { day: 11, title: '35MM PRINT SWAP', time: '5:00 PM', studio: 'Austin Foundry' },
    { day: 18, title: 'PORTRAIT LIGHTING LAB', time: '6:30 PM', studio: 'London Print House' },
  ],
};

const MONTHS = ['JANUARY 2027', 'FEBRUARY 2027', 'MARCH 2027', 'APRIL 2027', 'MAY 2027', 'JUNE 2027', 'JULY 2027', 'AUGUST 2027', 'SEPTEMBER 2027', 'OCTOBER 2027', 'NOVEMBER 2026', 'DECEMBER 2026'];

export const ExhibitionsPage: React.FC = () => {
  const [monthIdx, setMonthIdx] = useState(11);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(MONTH_DATA[11][0]);

  const eventsForMonth = MONTH_DATA[monthIdx] || MONTH_DATA[11];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div>
      <section className="subpage-hero">
        <div className="container subpage-hero_inner">
          <span className="eyebrow eyebrow--dark">CALENDAR &amp; SHOWS</span>
          <h1 className="subpage-hero_title">EXHIBITIONS</h1>
          <p className="subpage-hero_sub">
            Gallery openings, weekly darkroom open labs, and live portfolio critiques across our
            international studios.
          </p>
        </div>
      </section>

      <section className="surface-white">
        <div className="container">
          <div className="calendar-header">
            <h2 className="heading-h3">{MONTHS[monthIdx]}</h2>
            <div className="calendar-nav">
              <button
                type="button"
                className="calendar-nav_btn"
                onClick={() => setMonthIdx((p) => (p - 1 + MONTHS.length) % MONTHS.length)}
                aria-label="Previous month"
              >
                &lt;
              </button>
              <button
                type="button"
                className="calendar-nav_btn"
                onClick={() => setMonthIdx((p) => (p + 1) % MONTHS.length)}
                aria-label="Next month"
              >
                &gt;
              </button>
            </div>
          </div>

          <div className="calendar-grid">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <div key={d} className="calendar-weekday">
                {d}
              </div>
            ))}
            {days.map((day) => {
              const ev = eventsForMonth.find((item) => item.day === day);
              return (
                <button
                  key={day}
                  type="button"
                  className={`calendar-cell ${ev ? 'has-event' : ''}`}
                  onClick={() => ev && setSelectedEvent(ev)}
                  disabled={!ev}
                >
                  <span className="calendar-day">{day}</span>
                  {ev && <span className="calendar-event-tag">{ev.title}</span>}
                </button>
              );
            })}
          </div>

          {selectedEvent && (
            <div
              style={{
                marginTop: '1.5rem',
                padding: '1.25rem 1.5rem',
                backgroundColor: '#f4f4f4',
                borderLeft: '4px solid #ffc634',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <span className="eyebrow eyebrow--yellow">SELECTED SESSION</span>
                <h3 className="editorial-card_title" style={{ marginTop: '0.25rem' }}>
                  {selectedEvent.title}
                </h3>
                <p className="editorial-card_text">
                  {selectedEvent.studio} — {selectedEvent.time}
                </p>
              </div>
              <span className="eyebrow">DAY {selectedEvent.day}</span>
            </div>
          )}
        </div>
      </section>

      <section className="surface-white" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 className="heading-h3">
              WEEKLY{' '}
              <span className="scribble-word">
                LABS
                <ScribbleOval color="#FFC634" active />
              </span>
            </h2>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border-dark)' }}>
            {EVENTS.map((ev) => (
              <div
                key={ev.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.5fr 1fr auto',
                  gap: '1.5rem',
                  alignItems: 'center',
                  padding: '1.75rem 0',
                  borderBottom: '1px solid var(--color-border-dark)',
                }}
              >
                <div className="editorial-card_title">{ev.title}</div>
                <div className="eyebrow">{ev.schedule}</div>
                <div>
                  {ev.onlineUrl ? (
                    <a
                      href={ev.onlineUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="link-arrow"
                    >
                      WATCH STREAM <ArrowUpRight />
                    </a>
                  ) : (
                    <span className="eyebrow">IN-STUDIO ONLY</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
