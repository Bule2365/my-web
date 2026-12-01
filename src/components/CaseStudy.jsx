import React from 'react';
import ScrollReveal from './ScrollReveal';
import Icon from './Icon';
import { caseStudies } from '../data';

const blocks = [
  {
    key: 'problem',
    label: 'Masalah',
    icon: 'shield',
  },
  {
    key: 'role',
    label: 'Peran',
    icon: 'briefcase',
  },
  {
    key: 'decision',
    label: 'Keputusan',
    icon: 'cpu',
  },
  {
    key: 'result',
    label: 'Hasil kerja',
    icon: 'database',
  },
];

export default function CaseStudy() {
  const cs = caseStudies[0];

  return (
    <section className="section section-tint" id="studi-kasus">
      <div className="container">
        <ScrollReveal>
          <div className="section__header">
            <h2 className="section__title">{cs.title}</h2>
            <p className="section__subtitle">
              Magang membangun platform turnamen tenis: 51 tabel PostgreSQL dan 40+ halaman untuk
              pemain, wasit, dan admin.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {blocks.map((block) => {
            const isList = block.key === 'decision' || block.key === 'result';
            const value = cs[block.key];
            return (
              <ScrollReveal key={block.key}>
                <div className="rounded-lg border border-accent-border bg-surface p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <Icon name={block.icon} size={18} className="text-accent" />
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-text-tertiary">
                      {block.label}
                    </h3>
                  </div>
                  {isList ? (
                    <ul className="flex flex-col gap-2 text-sm text-text-secondary">
                      {value.map((item, index) => (
                        <li key={index} className="relative pl-4 leading-relaxed">
                          <span className="absolute left-0 top-2 h-1 w-1 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-text-secondary leading-relaxed">{value}</p>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
