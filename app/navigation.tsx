"use client";

import { useRef } from "react";

const links = [
  ["#plans", "Monthly plans"], ["#av", "On-site AV"],
  ["#testimonials", "Testimonials"], ["#faq", "FAQ"],
];

export default function Navigation() {
  const menu = useRef<HTMLDetailsElement>(null);
  const items = links.map(([href, label]) => <a key={href} href={href}>{label}</a>);
  return (
    <>
      <nav className="desktop" aria-label="Primary navigation">{items}</nav>
      <details className="mobile" ref={menu}
        onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
        }}
        onKeyDown={e => {
          if (e.key === "Escape") {
            e.currentTarget.open = false;
            e.currentTarget.querySelector("summary")?.focus();
          }
        }}>
        <summary aria-label="Menu"><span /><span /></summary>
        <nav aria-label="Mobile navigation" onClick={() => { if (menu.current) menu.current.open = false; }}>
          {items}
          <a href="#contact">Get in touch</a>
        </nav>
      </details>
    </>
  );
}
