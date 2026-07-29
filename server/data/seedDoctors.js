/**
 * seedDoctors.js - Expanded CMS Medicare Part D Dataset Generator
 * 
 * Generates 1,000 realistic doctor prescriber records spanning all 50 US states and
 * 25 medical & surgical specialties (including Dentistry, Orthopedic Surgery, Dermatology,
 * General Surgery, Cardiology, Oncology, Psychiatry, etc.)
 */

const generateSeedDoctors = (count = 1000) => {
  const specialties = [
    { name: 'Cardiology', drugs: ['Statins', 'Anti-arrhythmics', 'ACE Inhibitors', 'Beta Blockers'] },
    { name: 'Endocrinology', drugs: ['GLP-1 Agonists', 'Insulins', 'SGLT2 Inhibitors', 'Thyroid Hormones'] },
    { name: 'Oncology', drugs: ['Immuno-Oncology Biologics', 'Targeted Kinase Inhibitors', 'Chemotherapeutics'] },
    { name: 'Psychiatry', drugs: ['Antidepressants', 'Atypical Antipsychotics', 'Mood Stabilizers', 'Anxiolytics'] },
    { name: 'Internal Medicine', drugs: ['Antihypertensives', 'Lipid-Lowering Agents', 'Proton Pump Inhibitors'] },
    { name: 'Dentistry / Oral Surgery', drugs: ['Oral Analgesics', 'Prophylactic Antibiotics', 'Antiseptic Rinses'] },
    { name: 'Orthopedic Surgery', drugs: ['Post-Op Analgesics', 'Anti-inflammatories', 'Anticoagulants'] },
    { name: 'General Surgery', drugs: ['Surgical Prophylactic Antibiotics', 'Analgesics', 'Wound Healing Agents'] },
    { name: 'Dermatology', drugs: ['Topical Corticosteroids', 'Biologic Psoriasis Agents', 'Systemic Retinoids'] },
    { name: 'Neurology', drugs: ['Multiple Sclerosis Biologics', 'Anticonvulsants', 'Dopamine Agonists'] },
    { name: 'Gastroenterology', drugs: ['JAK Inhibitors', 'Anti-TNF Biologics', 'Acid Suppressants'] },
    { name: 'Rheumatology', drugs: ['Biologic DMARDs', 'JAK Inhibitors', 'Immunosuppressants'] },
    { name: 'Pulmonology', drugs: ['Inhaled Corticosteroids', 'Triple Therapy Inhalers', 'Biologic Asthma Therapies'] },
    { name: 'Nephrology', drugs: ['Phosphate Binders', 'ESA Stimulating Agents', 'Mineralocorticoid Receptor Antagonists'] },
    { name: 'Family Medicine', drugs: ['Broad-Spectrum Antihypertensives', 'Antidiabetic Agents', 'Antibiotics'] },
    { name: 'Pediatrics', drugs: ['Pediatric Antibiotic Suspensions', 'Asthma Inhalers', 'Allergy Relief'] },
    { name: 'Ophthalmology', drugs: ['Glaucoma Eye Drops', 'Anti-VEGF Injections', 'Ophthalmic Steroids'] },
    { name: 'Urology', drugs: ['Alpha Blockers', '5-Alpha Reductase Inhibitors', 'Overactive Bladder Agents'] },
    { name: 'Otolaryngology (ENT)', drugs: ['Nasal Corticosteroid Sprays', 'Antibiotic Otic Drops', 'Antihistamines'] },
    { name: 'Pain Management', drugs: ['Non-Opioid Analgesics', 'Neuropathic Pain Modulators', 'Muscle Relaxants'] },
    { name: 'Emergency Medicine', drugs: ['Acute Analgesics', 'Broad-Spectrum IV Antibiotics', 'Anti-emetics'] },
    { name: 'Anesthesiology', drugs: ['Neuromuscular Blockers', 'Local Anesthetics', 'Sedatives'] },
    { name: 'Radiology / Interventional', drugs: ['Contrast Media Antihistamines', 'Mild Sedatives', 'Anticoagulants'] },
    { name: 'Infectious Disease', drugs: ['Broad-Spectrum Antivirals', 'Reserve Antifungals', 'Infusion Antibiotics'] },
    { name: 'Hematology', drugs: ['Novel Oral Anticoagulants', 'Factor VIII Concentrates', 'Iron Chelators'] },
  ];

  const states = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
    'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
    'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
    'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
    'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
  ];

  const cityMap = {
    CA: ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento', 'San Jose'],
    NY: ['New York City', 'Buffalo', 'Albany', 'Rochester', 'Syracuse'],
    TX: ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Fort Worth'],
    FL: ['Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Fort Lauderdale'],
    IL: ['Chicago', 'Naperville', 'Springfield', 'Evanston', 'Peoria'],
    MA: ['Boston', 'Cambridge', 'Worcester', 'Springfield', 'Lowell'],
    PA: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Scranton'],
    OH: ['Cleveland', 'Columbus', 'Cincinnati', 'Toledo', 'Akron'],
    GA: ['Atlanta', 'Savannah', 'Augusta', 'Macon', 'Athens'],
    NC: ['Charlotte', 'Raleigh', 'Durham', 'Greensboro', 'Winston-Salem'],
  };

  const firstNames = [
    'Alexander', 'Beatrix', 'Charles', 'Diana', 'Ethan', 'Fiona', 'Gabriel', 'Hannah',
    'Isaac', 'Julia', 'Kenneth', 'Laura', 'Marcus', 'Natalie', 'Oliver', 'Penelope',
    'Quentin', 'Rachel', 'Samuel', 'Theresa', 'Ulysses', 'Victoria', 'William', 'Ximena',
    'Yusuf', 'Zoe', 'Arthur', 'Caroline', 'David', 'Elena', 'Frank', 'Grace',
    'Henry', 'Isabella', 'James', 'Katherine', 'Liam', 'Maya', 'Nicholas', 'Olivia',
    'Patrick', 'Quinn', 'Robert', 'Sophia', 'Thomas', 'Uma', 'Victor', 'Wendy'
  ];

  const lastNames = [
    'Sterling', 'Vance', 'Montgomery', 'Chen', 'Patel', 'Gupta', 'O\'Connor', 'Rodriguez',
    'Washington', 'Kowalski', 'Kim', 'Takahashi', 'Alvarez', 'Sinclair', 'Fletcher', 'Hawthorne',
    'Mercer', 'DuPont', 'Barrington', 'Gallagher', 'Novak', 'Srivastava', 'Fontaine', 'Blackwood',
    'Caldwell', 'Livingston', 'Sorenson', 'Zhao', 'Abebe', 'MacLeod', 'Vasquez', 'Thorne',
    'Hoffman', 'Boucher', 'Serrano', 'Wadhwani', 'Sullenberger', 'Ayala', 'Finkielstein', 'Huang'
  ];

  const doctors = [];

  for (let i = 0; i < count; i++) {
    const npi = String(1800000000 + i * 3571 + (i % 29)).slice(0, 10);

    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[(i * 5 + Math.floor(i / 3)) % lastNames.length];
    const specObj = specialties[i % specialties.length];

    let cred = 'MD';
    if (specObj.name.includes('Dentistry')) cred = 'DDS';
    else if (i % 7 === 0) cred = 'DO';
    else if (i % 11 === 0) cred = 'MD, PhD';

    const doctor_name = `Dr. ${firstName} ${lastName}, ${cred}`;
    const specialty = specObj.name;
    const primary_drug_class = specObj.drugs[i % specObj.drugs.length];

    const state = states[i % states.length];
    const citiesForState = cityMap[state] || ['Central City', 'Metro Center', 'North Park', 'Eastside', 'Highland'];
    const city = citiesForState[i % citiesForState.length];

    const isHighVolumeOutlier = i % 17 === 0;
    const isHighCostOutlier = i % 13 === 0 && !isHighVolumeOutlier;

    let total_prescriptions;
    let total_drug_cost;

    if (isHighVolumeOutlier) {
      total_prescriptions = Math.floor(8500 + Math.sin(i) * 3500 + (i % 11) * 600);
      total_drug_cost = Math.floor(total_prescriptions * (140 + (i % 60)));
    } else if (isHighCostOutlier) {
      total_prescriptions = Math.floor(1400 + (i % 7) * 400);
      total_drug_cost = Math.floor(total_prescriptions * (1100 + (i % 19) * 220));
    } else {
      const baseRx = 800 + ((i * 193) % 5200);
      total_prescriptions = Math.floor(baseRx);
      const avgCostPerRx = 65 + ((i * 71) % 480);
      total_drug_cost = Math.floor(total_prescriptions * avgCostPerRx);
    }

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

module.exports = { generateSeedDoctors };
