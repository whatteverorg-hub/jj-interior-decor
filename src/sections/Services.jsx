import { useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import images from "../lib/images";
import Reveal from "../components/Reveal";

const services = [
  ["01", "Interior Design", "Thoughtful spaces shaped around your lifestyle and aesthetic.", images.services.interior],
  ["02", "Kitchen Design", "Functional, considered kitchens with refined detailing.", images.services.kitchen],
  ["03", "Custom Cabinetry", "Made-to-measure storage, cabinetry and millwork solutions.", images.services.cabinetry],
  ["04", "Home Decor", "Finishing touches and decorative elements that make a space yours.", images.services.decor],
];

export default function Services() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="expertise" className="section services">
      <div className="section-index">02 <span>— WHAT WE DO</span></div>
      <div className="section-heading">
        <div><p className="eyebrow">OUR EXPERTISE</p><h2>Designed around <i>you.</i></h2></div>
        <p>From considered layouts to the smallest finishing detail, explore the ways we can shape your space.</p>
      </div>

      <div className="service-grid">
        {services.map(([n, title, desc, img], i) => (
          <Reveal className="service-item" delay={i * .07} key={n}>
            <button
              type="button"
              className="service-img service-image-trigger"
              onClick={() => setSelected({ title, img })}
              aria-label={`View full image for ${title}`}
            >
              <img src={img} alt={title} loading="lazy" />
              <span>{n}</span>
              <span className="service-view-label">VIEW IMAGE ↗</span>
            </button>
            <div className="service-meta">
              <div><h3>{title}</h3><p>{desc}</p></div>
              <a href="#contact" aria-label={`Enquire about ${title}`}><ArrowUpRight /></a>
            </div>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="service-lightbox"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <button className="service-lightbox-close" type="button" aria-label="Close image" onClick={() => setSelected(null)}><X /></button>
            <motion.img
              src={selected.img} alt={selected.title}
              initial={{ scale: .97 }} animate={{ scale: 1 }}
              onClick={(event) => event.stopPropagation()}
            />
            <p>{selected.title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
