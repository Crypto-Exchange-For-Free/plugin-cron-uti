import path from 'node:path';

export const CompetitionEntities = [
  path.join(__dirname, './competition_production/entities/*.{js,ts}'),
];

export const PeatioEntities = [path.join(__dirname, './peatio_production/entities/*.{js,ts}')];

export const BarongEntities = [path.join(__dirname, './barong_production/entities/*.{js,ts}')];

export const ProfitEntities = [path.join(__dirname, './profit_production/entities/*.{js,ts}')];
