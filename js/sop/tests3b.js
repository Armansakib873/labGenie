/* =====================================================================
   LabGenie SOP Guidebook · tests3b.js  (loaded in the background)
   Specialised / send-out tests: viral serology & PCR, sexually
   transmitted and atypical infections, molecular genetics,
   histopathology markers, haemostasis extras.
   Ranges are approximate and method-dependent — verify locally.
   ===================================================================== */
(function () {
  'use strict';
  const G = (window.SOPG = window.SOPG || {});
  ['Molecular & genetics', 'Histopathology'].forEach(d => G.DEPTS.includes(d) || G.DEPTS.push(d));
  const RT = 'Room temp (20–25 °C)', CD = 'Refrigerated (2–8 °C)', FZ = 'Frozen (−20 °C)', FZ7 = 'Frozen (−70 °C)';
  const PCR = ['Use a sterile, unopened tube; change gloves between samples (contamination gives false positives).', 'Separate plasma within 6 h; freeze for transport.'];
  const SENDOUT = 'Often a send-out test — confirm the reference lab’s container, volume and transport conditions before collection.';
  const SERO = 'IgM can persist for months and cross-react; IgG shows past infection or immunity. A rising IgG titre in paired sera (2–3 weeks apart) confirms recent infection.';

  G.TESTS.push(
    /* ===================== HEPATITIS & VIRAL ===================== */
    {
      id: 'hav', n: 'Hepatitis A Antibody (Anti-HAV IgM / IgG)', aka: 'hepatitis a anti hav igm igg total hav jaundice acute hepatitis vaccine immunity', dept: 'Serology', cat: 'Hepatitis', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'At presentation with acute hepatitis.', pre: [], proc: [],
      ref: { u: ['', ''], r: [['Anti-HAV IgM', 'Non-reactive', ''], ['Anti-HAV IgG / total', 'Reactive = past infection or vaccination', '']] },
      hi: ['IgM reactive: acute hepatitis A (detectable at symptom onset, persists 3–6 months).', 'IgG reactive / IgM non-reactive: immunity (past infection or vaccine).'], lo: [],
      corr: ['Check ALT, bilirubin and INR — rising INR suggests acute liver failure.', 'Notifiable in many countries; household contacts may need vaccine.'],
      hx: ['Travel, food / water exposure, contacts, vaccination.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: ['Haemolysed sample'],
      m: [['CLIA / ELISA', 'Analyser', ''], ['Rapid ICT (IgM)', 'POCT', 'Confirm on analyser.']]
    },
    {
      id: 'hev', n: 'Hepatitis E Antibody (Anti-HEV IgM / IgG)', aka: 'hepatitis e anti hev igm igg hev rna jaundice pregnancy acute hepatitis', dept: 'Serology', cat: 'Hepatitis', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'At presentation with acute hepatitis.', pre: [], proc: ['HEV RNA PCR (serum or stool) for immunocompromised patients or doubtful serology.'],
      ref: { u: ['', ''], r: [['Anti-HEV IgM', 'Non-reactive', ''], ['Anti-HEV IgG', 'Reactive = past infection', '']] },
      hi: ['IgM reactive: acute hepatitis E — common water-borne hepatitis in South Asia.'], lo: [],
      corr: ['Pregnant women (3rd trimester) are at high risk of fulminant hepatitis — flag positive results urgently.', 'Immunocompromised patients may be antibody-negative — use HEV RNA.'],
      hx: ['Pregnancy, water source, transplant / immunosuppression.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      spc: 'Anti-HEV IgM positive in pregnancy → notify the clinician the same day.',
      m: [['ELISA / CLIA', 'Specialised', ''], ['RT-PCR (HEV RNA)', 'Molecular lab', '']]
    },
    {
      id: 'hcvrna', n: 'HCV RNA (Qualitative / Quantitative Viral Load) & HCV Genotyping', aka: 'hcv rna pcr viral load quantitative qualitative hepatitis c genotype genotyping svr12 dna', dept: 'Serology', cat: 'Hepatitis', sp: 'EDTA plasma', tube: 'lav', vol: '4 mL',
      time: 'After a reactive anti-HCV; before treatment; 12 weeks after the end of treatment (SVR12).', pre: [], proc: [...PCR, SENDOUT],
      ref: { u: ['IU/mL', ''], r: [['Not detected', '< lower limit (e.g. < 15 IU/mL)', ''], ['Genotypes', '1–6 (genotype 3 common in South Asia)', '']] },
      hi: ['Detected: active (current) HCV infection.'], lo: ['Not detected after reactive anti-HCV: cleared infection or false-positive antibody.'],
      corr: ['Anti-HCV reactive + HCV RNA detected = active infection → treat.', 'SVR12 (undetectable 12 weeks after therapy) = cure.', 'Genotyping is less needed with pan-genotypic drugs but still guides some regimens.'],
      hx: ['Prior treatment, transfusion, dialysis, injecting drug use.'], st: [[RT + ', whole blood', '6 h'], [CD + ', plasma', '3 days'], [FZ7, '1 year']], rej: ['Heparin tube (inhibits PCR)', 'Unseparated sample > 24 h', 'Haemolysed sample'],
      m: [['Real-time RT-PCR', 'Molecular lab', ''], ['Genotyping: sequencing / line probe assay', 'Reference lab', '']]
    },
    {
      id: 'hbvx', n: 'Hepatitis B Extended Markers (HBeAg, Anti-HBe, Anti-HBc IgM / Total, Anti-HBs, HBsAg Quant & Confirmation)', aka: 'hbeag anti hbe anti hbc igm total anti hbs hbsab hbsag quantitative hbsag confirmation neutralization hepatitis b serology markers', dept: 'Serology', cat: 'Hepatitis', sp: 'Serum', tube: 'gold', vol: '3 mL',
      time: 'Any time.', pre: [], proc: ['A reactive HBsAg screen is confirmed by neutralisation before reporting a new positive.'],
      ref: { u: ['', ''], r: [['Anti-HBs (immunity)', '≥ 10 mIU/mL = protected', ''], ['HBeAg / Anti-HBc IgM', 'Non-reactive', '']] },
      hi: ['HBsAg + anti-HBc IgM: acute hepatitis B.', 'HBsAg + anti-HBc total, IgM negative: chronic HBV (≥ 6 months).', 'HBeAg +: high replication / infectivity; anti-HBe + with low DNA: inactive carrier.', 'Anti-HBs + only: vaccinated; anti-HBs + anti-HBc: resolved infection.'], lo: ['Anti-HBs < 10 after a full vaccine course: non-responder — repeat course.'],
      corr: ['Isolated anti-HBc: window period, resolved infection with waning anti-HBs, or occult HBV — check HBV DNA.', 'HBsAg quantitative helps predict HBsAg loss on treatment.'],
      hx: ['Vaccination, pregnancy, chemotherapy / rituximab (reactivation risk), household contacts.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['CLIA / ECLIA', 'Analyser', ''], ['Neutralisation confirmation', 'Analyser', '']]
    },
    {
      id: 'hivconf', n: 'HIV Confirmation (HIV-1/2 Differentiation, Western Blot / Line Immunoassay)', aka: 'hiv confirmation western blot line immunoassay hiv 1 2 differentiation confirmatory test', dept: 'Serology', cat: 'HIV', sp: 'Serum / EDTA plasma', tube: 'gold', vol: '3 mL',
      time: 'After a reactive HIV screening test (national algorithm: 3 different tests).', pre: ['Pre-test counselling and consent per national policy.'], proc: ['Follow the national testing algorithm; confidential reporting only to the requesting clinician.'],
      ref: { u: ['', ''], r: [['Negative', 'No bands / non-reactive', ''], ['Positive (WHO criteria)', '≥ 2 envelope bands (gp41, gp120/160)', ''], ['Indeterminate', 'Other band patterns — repeat in 2–4 weeks + HIV RNA', '']] },
      hi: ['Confirms HIV-1 and / or HIV-2 infection.'], lo: [],
      corr: ['Indeterminate results in early infection → HIV RNA / repeat later.', 'HIV-2 needs a different viral load assay and treatment choice.'],
      hx: ['Exposure date (window period), PrEP / PEP use, pregnancy.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: ['Unlabelled or mislabelled sample (zero tolerance)'],
      spc: 'Confidential handling; never release results by phone to anyone other than the clinician.',
      m: [['Line immunoassay / Western blot', 'Reference lab', ''], ['Rapid HIV-1/2 differentiation assay', 'Reference lab', '']]
    },
    {
      id: 'ebv', n: 'EBV Serology (VCA IgM / IgG, EBNA) & Monospot', aka: 'ebv epstein barr virus vca igm igg ebna monospot paul bunnell heterophile infectious mononucleosis glandular fever', dept: 'Serology', cat: 'Viral infections', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'During symptoms (fever, sore throat, lymphadenopathy).', pre: [], proc: ['EBV DNA PCR (EDTA plasma / whole blood) for transplant patients and lymphoproliferative disease.'],
      ref: { u: ['', ''], r: [['Monospot (heterophile)', 'Negative', ''], ['VCA IgM', 'Negative', ''], ['VCA IgG + EBNA IgG', 'Positive = past infection', '']] },
      hi: ['VCA IgM + / EBNA −: acute infectious mononucleosis.', 'VCA IgG + / EBNA +: past infection.', 'Monospot +: acute IM (often negative in children < 4 years).'], lo: [],
      corr: ['Blood film: reactive (atypical) lymphocytes, mildly raised ALT.', 'CMV, toxoplasma and acute HIV cause a similar picture — test if EBV negative.'],
      hx: ['Age, antibiotics given (amoxicillin rash), transplant.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['CLIA / ELISA', 'Analyser', ''], ['Latex agglutination (Monospot)', 'Rapid', '']]
    },
    {
      id: 'vzv', n: 'Varicella Zoster Virus (VZV) IgG / IgM', aka: 'vzv varicella zoster chickenpox shingles herpes zoster igg igm immunity pregnancy', dept: 'Serology', cat: 'Viral infections', sp: 'Serum (vesicle swab for PCR)', tube: 'gold', vol: '2 mL',
      time: 'IgG: immunity check after exposure (pregnancy, immunocompromised, health workers). Active lesions: swab for PCR.', pre: [], proc: ['Vesicle fluid / base swab in viral transport medium for VZV PCR (most sensitive).'],
      ref: { u: ['', ''], r: [['VZV IgG', 'Positive = immune', ''], ['VZV IgM', 'Negative', '']] },
      hi: ['IgG positive: immunity (past infection or vaccine).', 'IgM positive: recent chickenpox / zoster (low sensitivity — PCR preferred).'], lo: ['IgG negative in an exposed pregnant woman → urgent varicella-zoster immunoglobulin (VZIG) within 10 days.'],
      corr: ['Report IgG on exposed pregnant women the same day.'], hx: ['Exposure date, pregnancy, immunosuppression, vaccination.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      spc: 'Exposed pregnant woman → urgent IgG, same-day result.',
      m: [['ELISA / CLIA', 'Analyser', ''], ['Real-time PCR (lesion swab)', 'Molecular lab', '']]
    },
    {
      id: 'mmr', n: 'Measles (Rubeola) & Mumps Antibodies IgG / IgM', aka: 'measles rubeola mumps igg igm immunity rash parotitis mmr vaccine', dept: 'Serology', cat: 'Viral infections', sp: 'Serum (+ throat swab / urine for PCR)', tube: 'gold', vol: '2 mL',
      time: 'IgM best ≥ 3 days after rash (measles) or parotid swelling (mumps); throat swab for PCR within 5 days.', pre: [], proc: ['Notify public health of suspected cases; isolate the patient.'],
      ref: { u: ['', ''], r: [['IgG', 'Positive = immune', ''], ['IgM', 'Negative', '']] },
      hi: ['IgM positive: recent infection (or recent MMR vaccine).', 'IgG positive: immunity.'], lo: ['IgG negative in health workers / pregnant women → offer vaccination (not in pregnancy).'],
      corr: ['Early IgM can be negative — repeat or use PCR.'], hx: ['Vaccination dates, rash onset, contacts, pregnancy.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['ELISA / CLIA', 'Specialised', ''], ['RT-PCR (throat swab / urine)', 'Public-health lab', '']]
    },
    {
      id: 'viralpcr', n: 'Viral PCR — CMV, HSV-1/2, HHV-6 (Qualitative / Quantitative)', aka: 'cmv pcr cytomegalovirus viral load hsv pcr herpes simplex hhv6 human herpesvirus 6 real time pcr csf encephalitis transplant', dept: 'Molecular & genetics', cat: 'Viral PCR', sp: 'EDTA plasma (blood), CSF, swab in VTM, urine (neonatal CMV)', tube: 'lav', vol: '2 mL plasma / 0.5 mL CSF',
      time: 'Encephalitis: CSF as early as possible (HSV PCR may be negative in the first 72 h — repeat). Congenital CMV: urine / saliva within 21 days of birth.', pre: [], proc: [...PCR, 'CSF: sterile tube, deliver immediately, refrigerate; do not centrifuge.'],
      ref: { u: ['copies/mL or IU/mL', ''], r: [['Not detected', 'Below assay limit', '']] },
      hi: ['HSV in CSF: herpes encephalitis (start aciclovir without waiting).', 'CMV viraemia: transplant / HIV reactivation (monitor load), congenital CMV.', 'HHV-6: roseola, transplant reactivation (beware chromosomally integrated HHV-6 → persistently high load).'], lo: [],
      corr: ['Quantitative CMV results differ between labs — monitor with the same assay (WHO IU/mL).'], hx: ['Transplant, immunosuppression, neonate age, antiviral therapy.'], st: [[CD, '3 days'], [FZ7, '1 year']], rej: ['Heparin tube', 'Leaking or unsterile container'],
      m: [['Real-time PCR', 'Molecular lab', '']]
    },
    {
      id: 'chik', n: 'Chikungunya IgM / RT-PCR', aka: 'chikungunya chik igm rt pcr arthralgia fever aedes', dept: 'Serology', cat: 'Tropical fever', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'Day 0–7 of fever: RT-PCR. From day 5–6: IgM.', pre: [], proc: ['Record the day of illness on the request.'],
      ref: { u: ['', ''], r: [['IgM', 'Negative', ''], ['RT-PCR', 'Not detected', '']] },
      hi: ['Recent chikungunya infection (fever with severe, often symmetrical polyarthralgia).'], lo: [],
      corr: ['Test dengue in parallel (same mosquito, overlapping symptoms).', 'Early IgM may be negative — repeat after day 7.'],
      hx: ['Day of illness, joint pain, travel, outbreak area.'], st: [[CD, '1 week'], [FZ7, 'Long-term (PCR)']], rej: [],
      m: [['IgM capture ELISA / ICT', 'Lab / POCT', ''], ['Real-time RT-PCR', 'Molecular lab', '']]
    },
    {
      id: 'hpv', n: 'HPV DNA Detection & Genotyping', aka: 'hpv human papilloma virus dna genotyping 16 18 high risk cervical screening pap', dept: 'Molecular & genetics', cat: 'Viral PCR', sp: 'Cervical cells in liquid-based cytology (LBC) medium', tube: 'sterile', vol: 'Brush in LBC vial',
      time: 'Not during menstruation; avoid intercourse, douching and vaginal creams for 48 h.', pre: [], proc: ['Rotate the cervical brush 5 times, rinse in the vial; close tightly; label vial (not lid).'],
      ref: { u: ['', ''], r: [['High-risk HPV', 'Not detected', ''], ['Genotypes reported', '16, 18 and pooled other high-risk types', '']] },
      hi: ['HPV 16 / 18 detected → colposcopy.', 'Other high-risk types → reflex cytology.'], lo: [],
      corr: ['Primary HPV screening (age 30–65, every 5 years) is preferred over cytology alone (WHO).'], hx: ['Previous results, vaccination, pregnancy, immunosuppression.'], st: [[RT + ', LBC vial', '4–6 weeks (kit-specific)']], rej: ['Unlabelled vial', 'Expired LBC medium', 'Heavy blood contamination'],
      m: [['Real-time PCR with genotyping', 'Molecular lab', '']]
    },

    /* ===================== STI & ATYPICAL INFECTIONS ===================== */
    {
      id: 'sti', n: 'Chlamydia trachomatis & Neisseria gonorrhoeae (NAAT / Antibody)', aka: 'chlamydia trachomatis gonorrhoea gonorrhea neisseria naat pcr sti std antibody igg igm urethritis cervicitis pid infertility', dept: 'Serology', cat: 'Sexually transmitted', sp: 'First-void urine (men), vulvovaginal / endocervical swab (women), rectal / throat swab', tube: 'sterile', vol: 'First 20–30 mL of urine / swab in the NAAT kit tube',
      time: 'Urine: first-void, at least 1 h after last urination. Not within 3 weeks of treatment (test of cure).', pre: [], proc: ['Use the manufacturer’s NAAT collection kit only.'],
      ref: { u: ['', ''], r: [['NAAT', 'Not detected', ''], ['Chlamydia antibody (IgG / IgA)', 'Negative — limited clinical use', '']] },
      hi: ['NAAT detected: current infection — treat patient and partners.', 'Chlamydia IgG: past infection (tubal-factor infertility work-up).'], lo: [],
      corr: ['NAAT is the test of choice; antibody tests do not diagnose current infection.', 'Gonorrhoea NAAT positive → culture for antibiotic susceptibility before treatment where possible.'],
      hx: ['Symptoms, partner, pregnancy, previous treatment date.'], st: [[RT + ', NAAT kit', 'Per kit (often 30 days)'], [CD + ', urine without preservative', '24 h']], rej: ['Midstream instead of first-void urine', 'Non-kit swab'],
      spc: 'Confidential result; partner notification per policy.',
      m: [['NAAT (real-time PCR / TMA)', 'Molecular lab', ''], ['ELISA (antibody)', 'Specialised', '']]
    },
    {
      id: 'syph', n: 'Syphilis Confirmatory Tests (TPHA / TPPA, Treponemal EIA, RPR Titre)', aka: 'syphilis tpha tppa treponemal rpr vdrl titre treponema pallidum confirmatory antenatal', dept: 'Serology', cat: 'Sexually transmitted', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'Any time; antenatal screening at booking.', pre: [], proc: ['Reverse algorithm: treponemal EIA screen → RPR → TPPA if discordant.'],
      ref: { u: ['', ''], r: [['TPHA / TPPA', 'Non-reactive (< 1:80)', ''], ['RPR / VDRL', 'Non-reactive; reactive results titred', '']] },
      hi: ['Treponemal + / RPR + : active or recently treated syphilis (titre for follow-up).', 'Treponemal + / RPR − : past treated syphilis or early / late disease.'], lo: [],
      corr: ['RPR titre should fall 4-fold within 6–12 months after treatment.', 'Biological false-positive RPR: pregnancy, SLE, malaria, TB, older age — treponemal test is negative.', 'Treponemal tests stay positive for life.'],
      hx: ['Pregnancy, previous treatment, HIV, symptoms.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['TPHA / TPPA (agglutination)', 'Manual', ''], ['Treponemal CLIA / EIA', 'Analyser', ''], ['RPR flocculation (titre)', 'Manual', '']]
    },
    {
      id: 'mycoplasma', n: 'Mycoplasma pneumoniae IgM / IgG', aka: 'mycoplasma pneumoniae igm igg atypical pneumonia walking pneumonia cold agglutinin', dept: 'Serology', cat: 'Respiratory infection', sp: 'Serum (throat swab for PCR)', tube: 'gold', vol: '2 mL',
      time: 'IgM after ~1 week of illness; paired sera 2–4 weeks apart.', pre: [], proc: ['PCR on throat / nasopharyngeal swab is preferred for early diagnosis.'],
      ref: { u: ['', ''], r: [['IgM', 'Negative', ''], ['IgG', 'Negative / stable titre', '']] },
      hi: ['IgM +: recent infection (children / young adults); IgM may be absent in adults with re-infection.'], lo: [],
      corr: ['Cold agglutinins and haemolysis may accompany infection.', SERO], hx: ['Cough duration, age, school outbreak.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['ELISA / CLIA', 'Specialised', ''], ['Real-time PCR', 'Molecular lab', '']]
    },
    {
      id: 'echino', n: 'Echinococcus (Hydatid) IgG', aka: 'echinococcus hydatid cyst igg cystic echinococcosis liver cyst lung cyst', dept: 'Serology', cat: 'Zoonoses', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'With imaging showing a cystic lesion.', pre: [], proc: [],
      ref: { u: ['', ''], r: [['IgG ELISA', 'Negative', '']] },
      hi: ['Cystic echinococcosis (liver ~80 % sensitive, lung less).'], lo: [],
      corr: ['Negative serology does not exclude hydatid disease (calcified / lung cysts).', 'Do NOT aspirate a suspected hydatid cyst without precautions — anaphylaxis risk.'], hx: ['Dog / sheep contact, imaging findings.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['ELISA, confirmed by immunoblot', 'Specialised', '']]
    },
    {
      id: 'cdiff', n: 'Clostridioides difficile — GDH, Toxin A/B & PCR', aka: 'c difficile clostridium clostridioides difficile toxin gdh pcr antibiotic associated diarrhoea colitis', dept: 'Clinical Pathology', cat: 'Stool', sp: 'Liquid / unformed stool (takes the shape of the container)', tube: 'stool', vol: '≥ 5 mL / 5 g',
      time: 'Only in ≥ 3 unformed stools in 24 h; not on laxatives; not as a test of cure.', pre: [], proc: ['Reject formed stool.', 'Refrigerate; test within 24 h (toxin degrades).'],
      ref: { u: ['', ''], r: [['GDH antigen', 'Not detected', ''], ['Toxin A/B', 'Not detected', ''], ['Toxin gene PCR', 'Not detected', '']] },
      hi: ['GDH + / toxin +: C. difficile infection.', 'GDH + / toxin − / PCR +: colonisation or infection — clinical decision.'], lo: [],
      corr: ['Two-step algorithm (GDH or PCR, then toxin) improves accuracy.', 'Isolate the patient (contact precautions, soap-and-water hand washing — alcohol does not kill spores).'],
      hx: ['Antibiotics in last 8 weeks, PPIs, hospital stay, laxatives.'], st: [[CD, '24–72 h'], [FZ7, 'For PCR only']], rej: ['Formed stool', 'Patient on laxatives', 'Repeat within 7 days of a negative result', 'Test-of-cure request'],
      m: [['EIA (GDH + toxin)', 'Lab', ''], ['Real-time PCR (tcdB)', 'Molecular lab', '']]
    },
    {
      id: 'tbab', n: 'Anti-TB Antibody (IgG / IgM / IgA) — Serology', aka: 'anti tb antibody tb igg igm iga tuberculosis serology elisa rapid', dept: 'Serology', cat: 'Tuberculosis', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'Not recommended for diagnosis.', pre: [], proc: ['Advise the clinician to use WHO-endorsed tests instead (Xpert MTB/RIF, culture, IGRA).'],
      ref: { u: ['', ''], r: [['Result', 'Positive / negative — poor accuracy', '']] },
      hi: ['Unreliable — false positives after BCG, past TB, other mycobacteria.'], lo: ['False negatives are common, especially in HIV and children.'],
      corr: ['WHO (2011) recommends AGAINST commercial serological tests for TB diagnosis.', 'Use Xpert MTB/RIF Ultra, culture or IGRA (latent TB) — see TB Diagnostics.'],
      hx: ['Symptoms, chest X-ray, contact history.'], st: [[CD, '1 week']], rej: [],
      m: [['ELISA / rapid ICT', 'Various', 'Not recommended by WHO.']]
    },
    {
      id: 'tbpcr', n: 'Mycobacterium tuberculosis PCR (TB PCR, Mycosure) & CSF GeneXpert', aka: 'tb pcr mycosure mycobacterium tuberculosis pcr genexpert csf extrapulmonary xpert ultra rifampicin', dept: 'Molecular & genetics', cat: 'Tuberculosis', sp: 'Sputum, CSF, pleural / ascitic fluid, pus, tissue, urine (early morning)', tube: 'sterile', vol: 'Sputum 2–5 mL; CSF ≥ 1 mL (more improves yield); fluids 10–20 mL',
      time: 'Before anti-TB treatment if possible.', pre: [], proc: ['Sterile leak-proof container; no formalin for tissue (use saline).', 'Transport refrigerated within 24 h; process in a biosafety cabinet.'],
      ref: { u: ['', ''], r: [['MTB', 'Not detected', ''], ['Rifampicin resistance', 'Not detected (Xpert)', '']] },
      hi: ['MTB detected: active TB (with rifampicin resistance status on Xpert).'], lo: ['Not detected does not exclude TB — especially CSF and pleural fluid (paucibacillary).'],
      corr: ['Xpert Ultra is the WHO-recommended initial test for TB meningitis (CSF).', 'Send culture as well for drug susceptibility.', 'Pleural / ascitic ADA supports TB when PCR is negative.'],
      hx: ['Previous TB treatment (dead bacilli can give positive PCR), HIV, contacts.'], st: [[CD, '3–7 days (sputum)'], [CD + ' (CSF)', '24 h']], rej: ['Specimen in formalin', 'Saliva instead of sputum', 'Leaking container'],
      spc: 'Sterile container · no formalin · fresh · biosafety cabinet.',
      m: [['Xpert MTB/RIF Ultra (cartridge PCR)', 'GeneXpert', ''], ['Real-time PCR', 'Molecular lab', '']]
    },

    /* ===================== MOLECULAR GENETICS ===================== */
    {
      id: 'karyo', n: 'Karyotyping (Chromosome Analysis, Blood)', aka: 'karyotype karyotyping chromosome analysis cytogenetics down syndrome turner klinefelter recurrent miscarriage infertility amenorrhoea', dept: 'Molecular & genetics', cat: 'Cytogenetics', sp: 'Sodium (lithium) heparin whole blood', tube: 'green', vol: '3–5 mL (1–2 mL in infants)',
      time: 'Monday–Thursday collection so cultures are not left over the weekend (check with the lab).', pre: ['Genetic counselling and consent.'], proc: ['DO NOT refrigerate, freeze or centrifuge — living lymphocytes are cultured.', 'Send at room temperature within 24–48 h.'],
      ref: { u: ['', ''], r: [['Normal male', '46,XY', ''], ['Normal female', '46,XX', '']] },
      hi: ['Aneuploidy (47,+21 Down; 45,X Turner; 47,XXY Klinefelter), balanced translocations (recurrent miscarriage), structural rearrangements.'], lo: [],
      corr: ['Microdeletions are below karyotype resolution — use FISH or chromosomal microarray.', 'Bone marrow karyotype (heparin) is used for leukaemia cytogenetics.'],
      hx: ['Indication (dysmorphism, infertility, miscarriages, amenorrhoea), recent transfusion (donor cells).'], st: [[RT, '48 h (do not chill)']], rej: ['EDTA tube', 'Refrigerated / frozen / clotted sample', 'Older than 72 h'],
      spc: 'Heparin tube · room temperature · never refrigerate or spin · reach the lab within 48 h.',
      m: [['Lymphocyte culture + G-banding', 'Cytogenetics lab', '']]
    },
    {
      id: 'mthfr', n: 'MTHFR Gene Mutation (C677T, A1298C)', aka: 'mthfr methylenetetrahydrofolate reductase c677t a1298c thrombophilia homocysteine pcr', dept: 'Molecular & genetics', cat: 'Genotyping', sp: 'EDTA whole blood', tube: 'lav', vol: '3 mL',
      time: 'Any time (DNA test — unaffected by treatment).', pre: [], proc: ['Do not centrifuge or freeze whole blood; ship at room temperature or refrigerated.'],
      ref: { u: ['', ''], r: [['C677T / A1298C', 'Wild type (CC / AA)', '']] },
      hi: ['Homozygous C677T (TT): mildly reduced enzyme activity; may raise homocysteine when folate is low.'], lo: [],
      corr: ['Guidelines (ACMG) advise AGAINST MTHFR testing for thrombophilia or recurrent miscarriage — measure homocysteine instead.'], hx: ['Reason for testing, homocysteine level, folate intake.'], st: [[RT, '1 week'], [CD, '2 weeks']], rej: ['Heparin tube (inhibits PCR)', 'Clotted sample'],
      m: [['Real-time PCR genotyping', 'Molecular lab', '']]
    },
    {
      id: 'tpmt', n: 'TPMT Genotyping / Enzyme Activity (Thiopurine Methyltransferase)', aka: 'tpmt thiopurine methyltransferase genotyping azathioprine mercaptopurine nudt15 pharmacogenetics', dept: 'Molecular & genetics', cat: 'Genotyping', sp: 'EDTA whole blood', tube: 'lav', vol: '3 mL',
      time: 'BEFORE starting azathioprine / 6-mercaptopurine. Enzyme activity is invalid within 3 months of a transfusion.', pre: [], proc: ['Do not freeze (enzyme test).'],
      ref: { u: ['', ''], r: [['Genotype', '*1/*1 (normal metaboliser)', ''], ['Activity', 'Normal range assay-specific', '']] },
      hi: [], lo: ['Intermediate (heterozygous, ~10 %): reduce thiopurine dose.', 'Poor (homozygous, ~0.3 %): avoid / drastically reduce — risk of life-threatening myelosuppression.'],
      corr: ['In South / East Asians, NUDT15 variants matter more than TPMT — test both if available.', 'Still monitor CBC on treatment.'],
      hx: ['Recent transfusion, planned drug and dose.'], st: [[RT, '5 days'], [CD, '1 week']], rej: ['Recent transfusion (activity assay)', 'Frozen sample (activity assay)'],
      m: [['PCR genotyping', 'Molecular lab', ''], ['Red-cell enzyme activity (HPLC)', 'Reference lab', '']]
    },
    {
      id: 'smacarrier', n: 'Spinal Muscular Atrophy (SMA) Carrier Detection — SMN1 Copy Number', aka: 'sma spinal muscular atrophy carrier smn1 copy number mlpa prenatal genetic', dept: 'Molecular & genetics', cat: 'Genotyping', sp: 'EDTA whole blood', tube: 'lav', vol: '3 mL',
      time: 'Pre-conception or early pregnancy; both partners.', pre: ['Genetic counselling and consent.'], proc: ['Room temperature or refrigerated; do not freeze.'],
      ref: { u: ['', ''], r: [['SMN1 copies', '2 (non-carrier)', ''], ['Carrier', '1 copy', '']] },
      hi: [], lo: ['1 copy: carrier (≈ 1 in 50).', '0 copies: affected.'],
      corr: ['2-copy carriers (both on one chromosome, "2+0") are missed — residual risk is reported.', 'If both partners are carriers: 25 % risk each pregnancy → prenatal testing.'], hx: ['Family history, ethnicity, partner’s result.'], st: [[RT, '1 week'], [CD, '2 weeks']], rej: ['Heparin tube'],
      m: [['MLPA / quantitative PCR', 'Molecular lab', '']]
    },
    {
      id: 'ychrom', n: 'Y-Chromosome Microdeletion (AZFa, AZFb, AZFc)', aka: 'y chromosome microdeletion azf azfa azfb azfc male infertility azoospermia oligospermia', dept: 'Molecular & genetics', cat: 'Genotyping', sp: 'EDTA whole blood', tube: 'lav', vol: '3 mL',
      time: 'In men with azoospermia or severe oligozoospermia (< 5 million/mL).', pre: ['Genetic counselling — microdeletions pass to all sons.'], proc: [],
      ref: { u: ['', ''], r: [['AZFa / AZFb / AZFc', 'No deletion detected', '']] },
      hi: [], lo: ['AZFa or AZFb complete deletion: sperm retrieval almost never successful.', 'AZFc deletion: sperm retrieval often possible (ICSI); sons will inherit the deletion.'],
      corr: ['Do karyotype as well (Klinefelter 47,XXY).'], hx: ['Semen analysis results, FSH, testis volume.'], st: [[RT, '1 week'], [CD, '2 weeks']], rej: ['Heparin tube'],
      m: [['Multiplex PCR (EAA/EMQN STS markers)', 'Molecular lab', '']]
    },

    /* ===================== HISTOPATHOLOGY MARKERS ===================== */
    {
      id: 'ihc', n: 'Immunohistochemistry (IHC): ER, PR, HER2, Ki-67, CD20, BCL-2', aka: 'immunohistochemistry ihc er pr her2 ki67 ki-67 breast cancer panel cd20 bcl2 bcl-2 lymphoma receptor status', dept: 'Histopathology', cat: 'Tumour markers', sp: 'Formalin-fixed tissue / paraffin block', tube: 'sterile', vol: 'Biopsy or resection in 10 % neutral buffered formalin (10× tissue volume)',
      time: 'Cold ischaemia (removal to formalin) < 1 hour. Fixation 6–72 h for breast tissue (ASCO/CAP).', pre: [], proc: ['Record time of removal and time into formalin on the request.', 'Send paraffin block + H&E slides for review if referred.'],
      ref: { u: ['', ''], r: [['ER / PR', 'Positive if ≥ 1 % tumour nuclei stain (1–10 % = ER-low)', ''], ['HER2 IHC', '0 / 1+ negative · 2+ equivocal (→ ISH) · 3+ positive', ''], ['Ki-67', '% of tumour nuclei (high ≥ 20–30 %)', ''], ['CD20', 'Positive in most B-cell lymphomas', ''], ['BCL-2', 'Positive in follicular lymphoma (vs reactive follicles)', '']] },
      hi: ['ER/PR+: endocrine therapy. HER2 3+ / ISH amplified: anti-HER2 therapy. HER2-low (1+, 2+/ISH−): newer antibody–drug conjugates.', 'CD20+: rituximab eligible.'], lo: ['Triple-negative breast cancer (ER−, PR−, HER2−).'],
      corr: ['Under- or over-fixation causes false-negative ER / HER2.', 'Decalcified bone samples are unreliable for ER/HER2 — use soft tissue if possible.'],
      hx: ['Previous therapy, site of biopsy, decalcification.'], st: [[RT + ', in formalin', '6–72 h fixation'], [RT + ', paraffin block', 'Years']], rej: ['Tissue not in formalin', 'Dried-out tissue', 'Unlabelled container', 'Missing fixation times (breast)'],
      spc: '10 % neutral buffered formalin, 10× volume, record removal and fixation times.',
      m: [['Automated IHC staining with scoring (ASCO/CAP)', 'Histopathology', ''], ['HER2 ISH (FISH / SISH) for 2+ cases', 'Histopathology', '']]
    },

    /* ===================== HAEMOSTASIS ===================== */
    {
      id: 'fdp', n: 'Fibrin / Fibrinogen Degradation Products (FDP)', aka: 'fdp fibrin degradation products fibrinogen degradation dic fibrinolysis d-dimer', dept: 'Coagulation', cat: 'Screening tests', sp: 'Citrated plasma (or serum in FDP tube, method-dependent)', tube: 'blue', vol: '2.7 mL (fill to the line)',
      time: 'Any time.', pre: [], proc: ['Fill citrate tube exactly (9 : 1); mix gently; analyse within 4 h.'],
      ref: { u: ['µg/mL', ''], r: [['Normal', '< 5', '']] },
      hi: ['DIC, fibrinolytic therapy, thrombosis (DVT / PE), liver disease, post-surgery, pregnancy.'], lo: [],
      corr: ['FDP includes fibrinogen breakdown (primary fibrinolysis) and fibrin breakdown; D-dimer is specific for cross-linked fibrin.', 'DIC score: platelets, PT, fibrinogen and FDP / D-dimer.'],
      hx: ['Sepsis, trauma, obstetric complication, thrombolytics.'], st: [[RT, '4 h'], [FZ, '1 month']], rej: ['Under-filled citrate tube', 'Clotted or haemolysed sample'],
      m: [['Latex agglutination / immunoturbidimetry', 'Coagulation analyser', '']]
    }
  );
})();
