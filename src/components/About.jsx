import React from 'react';
import ScrollReveal from './ScrollReveal';
import Icon from './Icon';
import { assetUrl } from '../utils/assetUrl';

const highlights = [
  { icon: 'wrench', label: 'Pengembangan web full stack' },
  { icon: 'network', label: 'Frontend & backend' },
  { icon: 'cpu', label: 'Basis data & SQL' },
];

export default function About() {
  return (
    <section className="section" id="tentang">
      <div className="container">
        <ScrollReveal>
          <div className="section__header">
            <h2 className="section__title">Tentang Saya</h2>
            <p className="section__subtitle">
              Pendekatan, fokus, dan nilai yang saya bawa dalam setiap proyek
            </p>
          </div>
        </ScrollReveal>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-base text-text-secondary">
                Mahasiswa S1 Teknik Informatika dan penerima Beasiswa Prestasi dengan fokus pada
                pengembangan web full stack, berlandaskan kemampuan backend dan SQL. Saya bangun
                aplikasi web dari antarmuka hingga basis data, dengan pendekatan: pahami masalah
                dulu, baru tulis kode.
              </p>
                <p className="mt-4 text-base text-text-secondary">
                  Mencari magang atau junior, hybrid di Jakarta Selatan, Depok, dan sekitarnya.
                  Saat ini saya aktif mengembangkan sistem web berbasis Laravel dan JavaScript,
                  sambil magang sebagai Full Stack Developer dan memperdalam pengujian E2E serta
                  desain skema basis data.
                </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-lg border border-border bg-surface/70 p-3 text-sm font-medium text-text"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent">
                      <Icon name={item.icon} size={18} />
                    </span>
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <figure className="relative mx-auto w-full max-w-md">
              <img
                src={assetUrl('assets/images/about-collaboration.webp')}
                alt="Daffa berkolaborasi saat mengerjakan proyek"
                width="720"
                height="540"
                loading="lazy"
                className="relative w-full rounded-lg border border-border object-cover shadow-lg"
              />
              <figcaption className="relative mt-4 flex items-center gap-2 text-xs text-text-tertiary">
                <Icon name="map-pin" size={14} className="text-accent" />
                Berbasis di Cinere, Depok — terbuka untuk kerja hybrid.
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
