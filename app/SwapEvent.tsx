"use client";

import { useState, type FormEvent } from "react";
import { BotanicalField, Hibiscus, Leaf } from "./Botanicals";

const EVENT_DETAILS = [
  {
    icon: "📍",
    label: "Where",
    value: "Timbarra Estate Community Hall",
    sub: "Dunbogan",
  },
  {
    icon: "🕙",
    label: "Time",
    value: "10am",
    sub: "Sunday morning",
  },
  {
    icon: "🗓️",
    label: "Date",
    value: "Sunday 21st June",
    sub: "See you there",
  },
];

const BRING_ITEMS = [
  "Jams",
  "Baked goods",
  "Dried herbs",
  "Plant cuttings",
  "Seedlings",
  "Craft supplies",
  "Handmade goodies",
  "Low-tox cleaning products",
  "Essential oil mixes",
  "A dinner meal",
  "Bone broth",
  "& more…",
];

function EventDetails() {
  return (
    <dl className="details">
      {EVENT_DETAILS.map((d) => (
        <div className="detail" key={d.label}>
          <span className="detail__icon" aria-hidden="true">
            {d.icon}
          </span>
          <div>
            <dt className="detail__label">{d.label}</dt>
            <dd className="detail__value">{d.value}</dd>
            <dd className="detail__sub">{d.sub}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

function WhatToBring() {
  return (
    <section className="section reveal" style={{ ["--i" as string]: 4 }}>
      <header className="section__head">
        <h2 className="section__title">What to bring</h2>
        <p className="section__lede">
          Anything homemade, home-grown or lovingly put together. A few ideas to
          get you started —
        </p>
      </header>
      <ul className="chips">
        {BRING_ITEMS.map((item) => (
          <li className="chip" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section reveal" style={{ ["--i" as string]: 5 }}>
      <div className="callout">
        <div className="callout__badge">
          <span>Bring&nbsp;5</span>
          <span className="callout__swap" aria-hidden="true">
            ⇄
          </span>
          <span>Take&nbsp;5</span>
        </div>
        <div className="callout__body">
          <h2 className="section__title">How it works</h2>
          <p>
            Bring <strong>5 homemade items</strong>, lay them on the table,
            browse, connect, and take home <strong>5 new things</strong>.
          </p>
          <p className="callout__note">
            <Leaf className="callout__leaf" />
            Please label items and note any allergens for food.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function SwapEvent() {
  const [name, setName] = useState("");
  const [guest, setGuest] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim().replace(/\s+/g, " ");
    if (!trimmed) return;
    setGuest(trimmed);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function reset() {
    setGuest(null);
  }

  const firstName = guest ? guest.split(" ")[0] : "";

  return (
    <main className="page">
      <BotanicalField />

      <article className={`card${guest ? " card--confirmed" : ""}`}>
        <span className="card__edge" aria-hidden="true" />

        {guest ? (
          <header className="hero hero--confirmed">
            <p className="kicker reveal" style={{ ["--i" as string]: 0 }}>
              You&apos;re on the list
            </p>
            <h1 className="hero__title pop">
              See you Sunday, <span className="hero__name">{firstName}</span>! 🌺
            </h1>
            <p className="hero__tagline reveal" style={{ ["--i" as string]: 1 }}>
              No email, no fuss — just bring your 5 homemade treasures. Here&apos;s
              everything you need for the morning.
            </p>
          </header>
        ) : (
          <header className="hero">
            <p className="kicker reveal" style={{ ["--i" as string]: 0 }}>
              <Leaf className="kicker__leaf" />A Community Swap · Dunbogan
            </p>
            <h1 className="hero__title reveal" style={{ ["--i" as string]: 1 }}>
              Hibiscus Homemaker Swap 🌺
              <svg
                className="hero__swash"
                viewBox="0 0 300 18"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3,12 C 60,4 120,16 160,9 C 210,1 260,14 297,6"
                  fill="none"
                  stroke="#f4845f"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </h1>
            <p className="hero__tagline reveal" style={{ ["--i" as string]: 2 }}>
              Bring a little, take a little — a Sunday morning of homemade
              treasures, shared between neighbours.
            </p>
          </header>
        )}

        <div className="reveal" style={{ ["--i" as string]: 3 }}>
          <EventDetails />
        </div>

        <WhatToBring />
        <HowItWorks />

        {guest ? (
          <section className="section reveal" style={{ ["--i" as string]: 6 }}>
            <div className="confirmed-foot">
              <p>
                Can&apos;t wait to see what you bring along, {firstName}. 🌿
              </p>
              <button type="button" className="linklike" onClick={reset}>
                Not {firstName}? Change name
              </button>
            </div>
          </section>
        ) : (
          <section className="section reveal" style={{ ["--i" as string]: 6 }}>
            <form className="register" onSubmit={handleSubmit}>
              <label className="register__label" htmlFor="name">
                Pop your name down and you&apos;re in —
              </label>
              <div className="register__row">
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="register__input"
                  placeholder="Your name"
                  autoComplete="given-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={60}
                />
                <button
                  type="submit"
                  className="register__button"
                  disabled={!name.trim()}
                >
                  Count me in!
                </button>
              </div>
              <p className="register__fineprint">
                No email required — just a friendly heads-up so we know to expect
                you.
              </p>
            </form>
          </section>
        )}

        <footer className="card__footer" aria-hidden="true">
          <Hibiscus className="card__footer-flower" />
        </footer>
      </article>
    </main>
  );
}
