// Single source for personal facts. Every value here is confirmed by Aaron
// (Phase 1 answers, 14 Dec 2026) or taken from his résumé.
export const site = {
  name: 'Aaron Rodrigues',
  url: 'https://aaron3rodrigues.github.io',
  email: 'aaron3rodrigues@gmail.com',
  github: 'https://github.com/aaron3rodrigues',
  source: 'https://github.com/aaron3rodrigues/aaron3rodrigues.github.io',
  // Draft hero line, awaiting Aaron's sign-off.
  positioning: 'I build catastrophe models and test whether insurers survive them.',
  status: 'Exam P — Jan 2027 · Graduating May 2027',
  school: 'Fairfield University',
  degree: 'B.S. Finance, minors in Actuarial Science and Mathematics',
  description:
    'Aaron Rodrigues, actuarial candidate at Fairfield University. Catastrophe, pricing and risk models with real numbers: a Connecticut hurricane model, insurance pricing, valuation and portfolio risk.',
};

// Only skills that appear in at least one project on this site.
export const skills: { group: string; items: string[] }[] = [
  { group: 'Actuarial', items: ['Frequency–severity pricing', 'Compound Poisson', 'VaR and TVaR', 'Return periods (OEP/AEP)', 'Ruin probability'] },
  { group: 'Cat modeling', items: ['Exposure from Census ACS', 'Holland wind field', 'Damage curves', 'Stochastic event sets', 'Reinsurance layers'] },
  { group: 'Valuation', items: ['Scenario DCF', 'Trading comps', 'Monte Carlo', 'CAPM regression', 'COSO ERM'] },
  { group: 'Programming', items: ['Python', 'pandas', 'GeoPandas', 'pytest'] },
  { group: 'Tools', items: ['Excel / Google Sheets', 'Git and GitHub', 'Quarto'] },
];
