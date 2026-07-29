/**
 * seedData.js - High-Quality CMS Medicare Part D Prescriber Dataset Generator
 * 
 * Generates 150 realistic physician records enforcing specific data integrity rules:
 *  - Oncology: Low Rx volume (50-100 claims), Extremely High Spend ($750k - $2.2M)
 *  - Internal Medicine: High Rx volume (3,000 - 8,500 claims), Moderate Spend ($180k - $320k)
 *  - Cardiology: Balanced volume (2,000 - 5,500 claims) and spend ($450k - $1.2M)
 *  - Psychiatry, Endocrinology, Neurology: Diverse realistic distributions
 *  - Geographies: CA, NY, TX, FL, IL
 */

const generate150SeedDoctors = () => {
  const states = ['CA', 'NY', 'TX', 'FL', 'IL'];
  
  const cityMap = {
    CA: ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento', 'San Jose'],
    NY: ['New York City', 'Buffalo', 'Albany', 'Rochester', 'Syracuse'],
    TX: ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Fort Worth'],
    FL: ['Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Fort Lauderdale'],
    IL: ['Chicago', 'Naperville', 'Springfield', 'Evanston', 'Peoria'],
  };

  const specialtiesConfig = [
    {
      name: 'Oncology',
      drugClass: 'Immuno-Oncology Biologics & Targeted Kinase Inhibitors',
      genVolume: (i) => Math.floor(50 + (i % 51)), // 50 to 100 Rx claims
      genSpend: (i, rx) => Math.floor(750000 + (i * 12450 % 1450000)), // $750,000+
    },
    {
      name: 'Internal Medicine',
      drugClass: 'Broad-Spectrum Antihypertensives & Statins',
      genVolume: (i) => Math.floor(3000 + (i * 173 % 5500)), // 3,000+ Rx claims
      genSpend: (i, rx) => Math.floor(180000 + (i * 3410 % 140000)), // Lower spend ($180k - $320k)
    },
    {
      name: 'Cardiology',
      drugClass: 'Statins & Anti-arrhythmics',
      genVolume: (i) => Math.floor(2000 + (i * 137 % 3500)), // Balanced volume (2,000 - 5,500)
      genSpend: (i, rx) => Math.floor(450000 + (i * 8920 % 750000)), // Balanced spend ($450k - $1.2M)
    },
    {
      name: 'Psychiatry',
      drugClass: 'Atypical Antipsychotics & Mood Stabilizers',
      genVolume: (i) => Math.floor(1200 + (i * 91 % 2800)),
      genSpend: (i, rx) => Math.floor(280000 + (i * 6120 % 520000)),
    },
    {
      name: 'Endocrinology',
      drugClass: 'GLP-1 Receptor Agonists & SGLT2 Inhibitors',
      genVolume: (i) => Math.floor(1800 + (i * 113 % 3200)),
      genSpend: (i, rx) => Math.floor(620000 + (i * 9450 % 880000)),
    },
    {
      name: 'Neurology',
      drugClass: 'Multiple Sclerosis Biologics & Anticonvulsants',
      genVolume: (i) => Math.floor(800 + (i * 67 % 2200)),
      genSpend: (i, rx) => Math.floor(580000 + (i * 11200 % 950000)),
    },
  ];

  const firstNames = [
    'Alexander', 'Beatrix', 'Charles', 'Diana', 'Ethan', 'Fiona', 'Gabriel', 'Hannah',
    'Isaac', 'Julia', 'Kenneth', 'Laura', 'Marcus', 'Natalie', 'Oliver', 'Penelope',
    'Quentin', 'Rachel', 'Samuel', 'Theresa', 'Ulysses', 'Victoria', 'William', 'Ximena',
    'Yusuf', 'Zoe', 'Arthur', 'Caroline', 'David', 'Elena', 'Frank', 'Grace',
    'Henry', 'Isabella', 'James', 'Katherine', 'Liam', 'Maya', 'Nicholas', 'Olivia'
  ];

  const lastNames = [
    'Sterling', 'Vance', 'Montgomery', 'Chen', 'Patel', 'Gupta', 'O\'Connor', 'Rodriguez',
    'Washington', 'Kowalski', 'Kim', 'Takahashi', 'Alvarez', 'Sinclair', 'Fletcher', 'Hawthorne',
    'Mercer', 'DuPont', 'Barrington', 'Gallagher', 'Novak', 'Srivastava', 'Fontaine', 'Blackwood',
    'Caldwell', 'Livingston', 'Sorenson', 'Zhao', 'Abebe', 'MacLeod', 'Vasquez', 'Thorne'
  ];

  const doctors = [];

  for (let i = 0; i < 150; i++) {
    // 10-digit NPI starting with 1003 to 1999
    const npi = String(1003040000 + i * 5923 + (i % 17)).slice(0, 10);

    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[(i * 3 + Math.floor(i / 4)) % lastNames.length];
    const cred = i % 8 === 0 ? 'DO' : 'MD';
    const doctor_name = `Dr. ${firstName} ${lastName}, ${cred}`;

    const specConfig = specialtiesConfig[i % specialtiesConfig.length];
    const specialty = specConfig.name;
    const primary_drug_class = specConfig.drugClass;

    const state = states[i % states.length];
    const cities = cityMap[state];
    const city = cities[i % cities.length];

    const total_prescriptions = specConfig.genVolume(i);
    const total_drug_cost = specConfig.genSpend(i, total_prescriptions);

    doctors.push({
      npi,
      doctor_name,
      specialty,
      city,
      state,
      total_prescriptions,
      total_drug_cost,
      primary_drug_class,
    });
  }

  return doctors;
};

module.exports = { generate150SeedDoctors };
