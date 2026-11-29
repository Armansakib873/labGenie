/* =====================================================================
   LabGenie SOP Guidebook · tests3a.js  (loaded in the background)
   Specialised / send-out tests: endocrinology, special biochemistry,
   vitamins & trace elements, autoimmune serology.
   Ranges are approximate and method-dependent — verify locally.
   ===================================================================== */
(function () {
  'use strict';
  const G = (window.SOPG = window.SOPG || {});
  const RT = 'Room temp (20–25 °C)', CD = 'Refrigerated (2–8 °C)', FZ = 'Frozen (−20 °C)', FZ7 = 'Frozen (−70 °C)';
  const SENDOUT = 'Often a send-out test — confirm the reference lab’s container, volume and transport conditions before collection.';

  G.TESTS.push(
    /* ===================== ENDOCRINOLOGY ===================== */
    {
      id: 'dht', n: '5α-Dihydrotestosterone (DHT)', aka: '5 alpha dht dihydrotestosterone androgen 5-alpha reductase hirsutism finasteride dutasteride', dept: 'Endocrinology', cat: 'Fertility', sp: 'Serum', tube: 'red', vol: '2 mL',
      time: 'Morning sample (07:00–10:00), like testosterone.', pre: ['Record 5α-reductase inhibitors (finasteride, dutasteride) and androgen therapy.'], proc: ['Separate within 2 h; freeze for transport.', SENDOUT],
      ref: { u: ['pg/mL', ''], r: [['Adult male', '250–990', ''], ['Adult female', '24–368', ''], ['Children (pre-pubertal)', '< 50', '']] },
      hi: ['Hirsutism / PCOS, androgen therapy, idiopathic hirsutism with normal testosterone.'], lo: ['5α-reductase deficiency (ambiguous genitalia; high testosterone : DHT ratio after hCG stimulation), finasteride / dutasteride therapy.'],
      corr: ['Testosterone : DHT ratio > 10–20 after hCG stimulation suggests 5α-reductase type 2 deficiency.', 'Interpret with total testosterone, SHBG and LH.'],
      hx: ['Ambiguous genitalia, hair-loss treatment, prostate medicines, androgen gels (partner exposure).'], st: [[RT, '1 day'], [CD, '1 week'], [FZ, '6 months']], rej: ['Haemolysed sample'],
      m: [['LC-MS/MS (preferred)', 'Reference lab', 'Immunoassays cross-react with testosterone.'], ['RIA / ELISA after extraction', 'Specialised', '']]
    },
    {
      id: 'andro', n: 'Androstenedione (A4)', aka: 'androstenedione a4 delta 4 androgen cah pcos hirsutism 21 hydroxylase', dept: 'Endocrinology', cat: 'Adrenal', sp: 'Serum', tube: 'red', vol: '2 mL',
      time: 'Morning (07:00–09:00); in women, early follicular phase (day 2–5).', pre: ['Record steroid therapy and oral contraceptives.'], proc: ['Separate promptly; refrigerate or freeze.', SENDOUT],
      ref: { u: ['ng/mL', 'nmol/L'], r: [['Adult female', '0.3–3.3', '1.0–11.5'], ['Adult male', '0.6–3.1', '2.1–10.8'], ['Children', 'Age-dependent — use paediatric ranges', '']] },
      hi: ['CAH (with 17-OHP), PCOS, androgen-secreting ovarian / adrenal tumours, Cushing’s.'], lo: ['Adrenal insufficiency, hypopituitarism, glucocorticoid therapy.'],
      corr: ['Used with 17-OHP to monitor CAH treatment: high A4 = under-treatment.', 'A4 high with normal DHEA-S points to an ovarian source; both high → adrenal.'],
      hx: ['Menstrual phase, hirsutism onset (rapid = tumour), steroid dose and timing in CAH.'], st: [[RT, '1 day'], [CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['LC-MS/MS', 'Reference lab', 'Best specificity.'], ['Immunoassay (CLIA / ELISA)', 'Analyser', 'Cross-reactivity with other steroids.']]
    },
    {
      id: 'shbg', n: 'SHBG, Free Testosterone & Free Androgen Index', aka: 'shbg sex hormone binding globulin free testosterone fai free androgen index bioavailable pcos hypogonadism', dept: 'Endocrinology', cat: 'Fertility', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'Morning (07:00–11:00) with total testosterone; repeat low results on another morning.', pre: ['Fasting preferred (food lowers testosterone).'], proc: ['Run SHBG and total testosterone on the same sample.'],
      ref: { u: ['nmol/L', ''], r: [['SHBG — adult male', '18–54', ''], ['SHBG — adult female', '26–110 (higher in pregnancy / OCP)', ''], ['Free testosterone (calculated) — male', '225–725 pmol/L (6.5–21 ng/dL)', ''], ['FAI (female)', '< 5 % (PCOS often > 5 %)', '']] },
      hi: ['SHBG ↑: oestrogens / OCP, pregnancy, hyperthyroidism, liver cirrhosis, ageing men, anorexia, anticonvulsants.'], lo: ['SHBG ↓: obesity, insulin resistance / type 2 diabetes, PCOS, hypothyroidism, nephrotic syndrome, androgens, glucocorticoids.'],
      corr: ['FAI = total testosterone (nmol/L) ÷ SHBG (nmol/L) × 100 — useful in women; unreliable in men.', 'Calculated free testosterone (Vermeulen) needs total T, SHBG and albumin.', 'In obese men, total T may look low while free T is normal (low SHBG).'],
      hx: ['OCP / HRT, thyroid status, weight, liver disease, anabolic steroids.'], st: [[RT, '1 day'], [CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['SHBG: immunometric assay (CLIA / ECLIA)', 'Analyser', ''], ['Free T: calculation, or equilibrium dialysis (reference)', 'Reference lab', 'Direct analogue free-T immunoassays are not recommended.']]
    },
    {
      id: 'inhibin', n: 'Inhibin B (and Inhibin A)', aka: 'inhibin b inhibin a ovarian reserve sertoli cell granulosa cell tumour spermatogenesis', dept: 'Endocrinology', cat: 'Fertility', sp: 'Serum', tube: 'red', vol: '2 mL',
      time: 'Women: early follicular phase (day 3). Men: morning.', pre: [], proc: ['Separate and freeze within 4 h.', SENDOUT],
      ref: { u: ['pg/mL', ''], r: [['Adult male', '25–325', ''], ['Female, early follicular', '45–200 (falls with age)', ''], ['Postmenopausal', '< 10', '']] },
      hi: ['Granulosa-cell tumour (marker for follow-up), PCOS (modest).'], lo: ['Reduced ovarian reserve; male: impaired spermatogenesis (non-obstructive azoospermia, Sertoli cell dysfunction).'],
      corr: ['Inhibin A is part of the quadruple test (raised in Down syndrome pregnancies).', 'For ovarian reserve AMH is now preferred.'],
      hx: ['Cycle day, fertility treatment, chemotherapy, testicular history.'], st: [[CD, '24 h'], [FZ, '6 months']], rej: ['Haemolysed sample'],
      m: [['ELISA (dimeric inhibin B)', 'Specialised', 'Results are kit-specific.']]
    },
    {
      id: 'epo', n: 'Erythropoietin (EPO), Serum', aka: 'erythropoietin epo polycythaemia vera secondary erythrocytosis anaemia ckd', dept: 'Endocrinology', cat: 'Pituitary', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'Morning (diurnal variation, lowest early morning); before transfusion or phlebotomy.', pre: ['Record recent venesection, transfusion or ESA (erythropoiesis-stimulating agent) therapy.'], proc: ['Separate within 2 h; refrigerate.'],
      ref: { u: ['mIU/mL', ''], r: [['Adult', '4–26', '']] },
      hi: ['Secondary erythrocytosis (hypoxia, high altitude, smoking, EPO-secreting renal / liver tumours), anaemia with intact kidneys (iron deficiency, aplasia).'], lo: ['Polycythaemia vera (with JAK2 mutation), chronic kidney disease (inappropriately low for the anaemia).'],
      corr: ['High Hb + low EPO → think polycythaemia vera (do JAK2 V617F).', 'High Hb + high EPO → secondary cause; check SpO₂, sleep apnoea, renal imaging.'],
      hx: ['Smoking, altitude, sleep apnoea, testosterone therapy, renal disease, ESA injections.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: ['Haemolysed sample'],
      m: [['Chemiluminescent immunoassay', 'Analyser', '']]
    },
    {
      id: 'mss', n: 'Maternal Serum Screening (Double, Triple & Quadruple Test, PAPP-A)', aka: 'maternal serum screening double test triple test quadruple quad test papp-a free beta hcg unconjugated estriol ue3 afp inhibin a down syndrome trisomy 21 18 neural tube defect first trimester combined', dept: 'Endocrinology', cat: 'Pregnancy', sp: 'Serum', tube: 'red', vol: '3 mL',
      time: 'Double test / combined: 11⁺⁰–13⁺⁶ weeks (with nuchal translucency). Triple / quad: 15⁺⁰–20⁺⁶ weeks (best 16–18).', pre: ['Gestational age by ultrasound (CRL / BPD) is essential.', 'Record maternal date of birth, weight, ethnicity, smoking, diabetes, IVF (donor egg age), twins, previous affected pregnancy.'], proc: ['Separate within 2 h (free β-hCG rises in whole blood).', 'Results are reported as MoM (multiples of the median) and a risk — never as raw values alone.'],
      ref: { u: ['MoM', 'Risk'], r: [['Screen negative', 'Risk below cut-off', 'e.g. < 1 in 250 (term) / 1 in 150 (mid-trimester)'], ['Trisomy 21 pattern — 1st trimester', 'PAPP-A ↓ (~0.4 MoM), free β-hCG ↑ (~2 MoM)', ''], ['Trisomy 21 pattern — 2nd trimester', 'AFP ↓, uE3 ↓, hCG ↑, inhibin A ↑', ''], ['Trisomy 18', 'All markers ↓', ''], ['Open neural tube defect', 'AFP ≥ 2.0–2.5 MoM', '']] },
      hi: ['AFP ↑: open neural tube defect, abdominal wall defect, wrong (under-estimated) dates, twins, fetal death.', 'hCG / inhibin A ↑: Down syndrome risk.'], lo: ['PAPP-A ↓: Down syndrome, trisomy 18, later pre-eclampsia / growth restriction.', 'uE3 very low: steroid sulfatase deficiency, Smith-Lemli-Opitz, fetal death.'],
      corr: ['A screen-positive result needs counselling and a diagnostic test (CVS / amniocentesis) or cell-free DNA (NIPT).', 'Wrong gestational age is the commonest cause of a false-positive.'],
      hx: ['Gestation by scan, maternal weight, diabetes, smoking, IVF, multiple pregnancy, previous trisomy / NTD.'], st: [[RT + ', separated', '2 days'], [CD, '1 week'], [FZ, '6 months']], rej: ['Unseparated sample > 2 h (free β-hCG)', 'Gestation outside the screening window', 'Missing dating / maternal details'],
      spc: 'Request form must carry scan date, CRL/BPD, maternal weight and DOB — risk cannot be calculated without them.',
      m: [['Immunoassays (CLIA / TR-FIA) + risk software', 'Analyser + certified software', 'Medians must be validated for the local population.']]
    },
    {
      id: 'leptin', n: 'Leptin', aka: 'leptin adipokine obesity lipodystrophy congenital leptin deficiency', dept: 'Endocrinology', cat: 'Diabetes', sp: 'Serum', tube: 'red', vol: '1 mL',
      time: 'Fasting morning sample.', pre: [], proc: ['Freeze if not analysed within 24 h.', SENDOUT],
      ref: { u: ['ng/mL', ''], r: [['Adult male (BMI 18–25)', '0.5–12.5', ''], ['Adult female (BMI 18–25)', '3.3–18.3', '']] },
      hi: ['Proportional to fat mass (obesity), leptin resistance.'], lo: ['Congenital leptin deficiency (severe early obesity), lipodystrophy, anorexia nervosa.'],
      corr: ['Always interpret against BMI and sex.'], hx: ['BMI, weight change, fasting duration.'], st: [[CD, '1 day'], [FZ, '1 year']], rej: [],
      m: [['ELISA / RIA', 'Specialised', '']]
    },

    /* ===================== SPECIAL BIOCHEMISTRY ===================== */
    {
      id: 'bnp', n: 'BNP (B-type Natriuretic Peptide)', aka: 'bnp b type natriuretic peptide heart failure nt-probnp dyspnoea', dept: 'Biochemistry', cat: 'Cardiac & lipids', sp: 'EDTA plasma', tube: 'lav', vol: '3 mL (plastic tube)',
      time: 'Any time; before diuretic loading if possible.', pre: [], proc: ['Plastic tubes only (BNP is unstable in glass).', 'Analyse within 4 h at room temperature, or separate and freeze.'],
      ref: { u: ['pg/mL', ''], r: [['Heart failure unlikely (acute)', '< 100', ''], ['Heart failure unlikely (non-acute)', '< 35', ''], ['NT-proBNP equivalent (acute)', '< 300', '']] },
      hi: ['Heart failure, acute coronary syndrome, pulmonary embolism, pulmonary hypertension, atrial fibrillation, renal failure, sepsis, older age.'], lo: ['Obesity lowers BNP (false reassurance).'],
      corr: ['Sacubitril/valsartan (neprilysin inhibitor) RAISES BNP — use NT-proBNP to monitor these patients.', 'BNP and NT-proBNP values are not interchangeable.'],
      hx: ['Dyspnoea, renal function, age, BMI, sacubitril use.'], st: [[RT + ', EDTA plastic', '4 h'], [CD, '24 h'], [FZ, '1 month']], rej: ['Glass tube', 'Serum or heparin tube (assay-dependent)', 'Sample older than 4 h unrefrigerated'],
      m: [['Immunoassay (CLIA / POCT fluorescence)', 'Analyser / POCT', '']]
    },
    {
      id: 'ace', n: 'Angiotensin-Converting Enzyme (ACE), Serum', aka: 'ace angiotensin converting enzyme sarcoidosis granuloma', dept: 'Biochemistry', cat: 'Enzymes', sp: 'Serum', tube: 'red', vol: '1 mL',
      time: 'Any time; record ACE-inhibitor use.', pre: ['ACE inhibitors (ramipril, enalapril…) markedly lower results — note on the request.'], proc: ['Use serum; EDTA chelates zinc and inhibits ACE (falsely low).'],
      ref: { u: ['U/L', ''], r: [['Adult', '8–52 (method-dependent)', ''], ['Children / adolescents', 'Higher — use age ranges', '']] },
      hi: ['Active sarcoidosis (60 %), Gaucher disease, hyperthyroidism, diabetes, silicosis, leprosy.'], lo: ['ACE-inhibitor therapy, steroid-treated sarcoidosis.'],
      corr: ['Supports — does not prove — sarcoidosis; useful for monitoring activity.', 'ACE I/D genotype affects levels.'],
      hx: ['ACE inhibitor, steroid therapy, chest X-ray / CT findings, calcium.'], st: [[RT, '1 day'], [CD, '1 week'], [FZ, '6 months']], rej: ['EDTA plasma', 'Haemolysed or lipaemic sample'],
      m: [['Kinetic spectrophotometry (FAPGG substrate)', 'Analyser', '']]
    },
    {
      id: 'aldolase', n: 'Aldolase', aka: 'aldolase muscle enzyme myositis dermatomyositis muscular dystrophy', dept: 'Biochemistry', cat: 'Enzymes', sp: 'Serum', tube: 'red', vol: '1 mL',
      time: 'Avoid strenuous exercise for 48 h and IM injections before sampling.', pre: [], proc: ['Separate promptly; haemolysis releases red-cell aldolase.'],
      ref: { u: ['U/L', ''], r: [['Adult', '< 7.6', ''], ['Children', 'Up to 2× adult', '']] },
      hi: ['Myositis (may be raised with normal CK, especially perifascicular / dermatomyositis), muscular dystrophy, rhabdomyolysis, hepatitis, haemolysis.'], lo: [],
      corr: ['Mostly replaced by CK; useful when myositis is suspected but CK is normal.'], hx: ['Exercise, IM injections, statins, liver disease.'], st: [[RT, '2 days'], [CD, '5 days'], [FZ, '1 month']], hil: { h: 'Haemolysis falsely raises aldolase.' }, rej: ['Haemolysed sample'],
      m: [['Kinetic enzymatic (NADH)', 'Analyser / send-out', '']]
    },
    {
      id: 'acp', n: 'Acid Phosphatase — Total & Prostatic (PAP)', aka: 'acid phosphatase prostatic pap acp tartrate resistant gaucher bone', dept: 'Biochemistry', cat: 'Enzymes', sp: 'Serum', tube: 'red', vol: '1 mL',
      time: 'Before rectal examination, prostate massage or catheterisation (or wait 48 h).', pre: [], proc: ['Separate within 1 h; acidify (add citrate / acetate buffer) — PAP is unstable at serum pH.', 'Freeze if not analysed the same day.'],
      ref: { u: ['U/L', ''], r: [['Total ACP', '< 6.5', ''], ['Prostatic ACP', '< 3.5', '']] },
      hi: ['Prostate cancer with bone spread (largely replaced by PSA), Gaucher disease, Paget’s, bone metastases (tartrate-resistant ACP).'], lo: [],
      corr: ['PSA is the preferred prostate marker; PAP is now rarely requested.'], hx: ['Recent DRE, prostate procedures.'], st: [[RT + ', acidified', '1 day'], [FZ, '1 month']], hil: { h: 'Red cells contain acid phosphatase — haemolysis raises total ACP.' }, rej: ['Haemolysed sample', 'Un-acidified sample delayed > 2 h'],
      m: [['Enzymatic with tartrate inhibition', 'Analyser', 'Prostatic fraction = tartrate-inhibited activity.']]
    },
    {
      id: 'a1at', n: 'Alpha-1 Antitrypsin (AAT) Quantitation & Phenotype', aka: 'alpha 1 antitrypsin aat a1at deficiency emphysema copd liver disease pi zz phenotype', dept: 'Biochemistry', cat: 'Proteins', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'When well — AAT is an acute-phase protein (rises with infection / inflammation).', pre: ['Measure CRP at the same time.'], proc: ['Low results → reflex phenotyping (isoelectric focusing) or genotyping (PiZ / PiS).'],
      ref: { u: ['g/L', ''], r: [['Adult', '0.9–2.0', ''], ['Severe deficiency (PiZZ)', '< 0.5', '']] },
      hi: ['Acute phase response, pregnancy, oestrogens.'], lo: ['Inherited AAT deficiency (early emphysema, neonatal cholestasis, cirrhosis), nephrotic syndrome, protein-losing states.'],
      corr: ['A normal level during inflammation can hide a mild deficiency — check CRP.', 'SPEP: an absent alpha-1 band is a clue.'],
      hx: ['Early-onset COPD (< 45 y), non-smoker emphysema, unexplained liver disease, family history.'], st: [[RT, '1 week'], [CD, '1 month'], [FZ, '1 year']], rej: [],
      m: [['Immunonephelometry / turbidimetry', 'Analyser', ''], ['Phenotype: isoelectric focusing; genotype: PCR', 'Reference lab', '']]
    },
    {
      id: 'apoa1', n: 'Apolipoprotein A1 & Small Dense LDL', aka: 'apolipoprotein a1 apo a1 apob apoa1 ratio small dense ldl sdldl cardiovascular risk', dept: 'Biochemistry', cat: 'Lipids', sp: 'Serum', tube: 'gold', vol: '2 mL',
      time: 'Non-fasting acceptable for Apo A1; fasting preferred for sdLDL.', pre: [], proc: ['Run with the standard lipid profile.'],
      ref: { u: ['mg/dL', ''], r: [['Apo A1 — male', '> 120', ''], ['Apo A1 — female', '> 140', ''], ['Apo B / Apo A1 ratio', '< 0.9 (M), < 0.8 (F) desirable', ''], ['Small dense LDL-C', '< 35 (higher = higher risk)', '']] },
      hi: ['Apo A1 ↑: oestrogens, exercise, moderate alcohol.'], lo: ['Apo A1 ↓: Tangier disease, familial hypoalphalipoproteinaemia, smoking, obesity, metabolic syndrome.', 'sdLDL ↑ with high TG, insulin resistance.'],
      corr: ['Apo A1 tracks HDL-C; ratio Apo B/Apo A1 is a strong risk marker.'], hx: ['Lipid-lowering therapy, diabetes, smoking.'], st: [[CD, '1 week'], [FZ, '3 months']], rej: ['Severely lipaemic sample'],
      m: [['Immunoturbidimetry (Apo A1)', 'Analyser', ''], ['Homogeneous enzymatic assay (sdLDL-C)', 'Analyser', '']]
    },
    {
      id: 'ethanol', n: 'Blood Alcohol (Ethanol), Serum / Plasma', aka: 'alcohol ethanol blood alcohol intoxication osmolal gap medicolegal', dept: 'Biochemistry', cat: 'Toxicology', sp: 'Fluoride-oxalate plasma (or serum)', tube: 'grey', vol: '2 mL, tube filled completely',
      time: 'As soon as possible; record the exact time of collection.', pre: ['Clean the skin with soap and water or povidone-iodine — NOT alcohol swabs.'], proc: ['Fill the tube fully and keep it capped (ethanol evaporates).', 'Medico-legal samples: chain-of-custody form, sealed and signed container.'],
      ref: { u: ['mg/dL', 'mmol/L'], r: [['Not detected', '< 10', '< 2.2'], ['Legal driving limit (many countries)', '50–80', '11–17'], ['Severe intoxication', '> 300', '> 65'], ['Potentially fatal', '> 400', '> 87']] },
      hi: ['Alcohol ingestion.'], lo: [],
      corr: ['Serum values are ~15 % higher than whole-blood values — state the matrix.', 'Contributes ~ethanol (mg/dL) ÷ 3.7 to the osmolal gap; a remaining gap suggests methanol / ethylene glycol.'],
      hx: ['Time of last drink, other ingestions, medico-legal request.'], crit: '> 300 mg/dL', st: [[CD + ', sealed', '2 weeks'], [FZ, '6 months']], rej: ['Alcohol swab used', 'Under-filled or uncapped tube', 'Missing chain-of-custody (legal samples)'],
      spc: 'No alcohol swabs · fill completely · cap tightly · record time · chain of custody if legal.',
      m: [['Alcohol dehydrogenase (enzymatic)', 'Analyser', ''], ['Headspace gas chromatography', 'Forensic lab', 'Reference method for legal cases.']]
    },
    {
      id: 'trace', n: 'Selenium & Trace-Element Panel (Toxic and Nutrient Elements)', aka: 'selenium trace elements panel elements 22 toxic metals arsenic mercury cadmium chromium manganese cobalt nutrient minerals icp-ms', dept: 'Biochemistry', cat: 'Trace elements', sp: 'Serum (selenium, zinc, copper) / whole blood (toxic metals)', tube: 'navy', vol: '2–3 mL',
      time: 'Fasting morning sample for zinc / selenium; no seafood for 48 h before arsenic / mercury testing.', pre: ['Trace-element-free (royal-blue / navy) tube; no gel tubes.', 'Stop supplements 1 week before if clinically allowed.'], proc: ['Separate serum within 2 h with metal-free pipettes into acid-washed tubes.', SENDOUT],
      ref: { u: ['µg/L', ''], r: [['Selenium (serum)', '70–150', ''], ['Zinc (serum)', '700–1200', ''], ['Arsenic (whole blood)', '< 12', ''], ['Mercury (whole blood)', '< 10', ''], ['Cadmium (whole blood)', '< 5', '']] },
      hi: ['Selenium ↑: supplement toxicity (hair / nail loss, garlic breath).', 'Toxic metals ↑: occupational / environmental exposure (arsenic in groundwater, mercury in fish, cadmium from smoking).'], lo: ['Selenium ↓: long-term TPN, malabsorption, Keshan cardiomyopathy.'],
      corr: ['Selenium and zinc fall in acute inflammation — check CRP.', 'Urine is preferred for chronic arsenic exposure (speciation separates harmless seafood arsenic).'],
      hx: ['Occupation, water source, supplements, seafood, TPN, dental work.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: ['Standard gel / rubber-stopper tube', 'Haemolysed sample (zinc)', 'Contaminated container'],
      spc: 'Royal-blue metal-free tube; no gel; acid-washed transfer tubes.',
      m: [['ICP-MS', 'Reference lab', 'Measures many elements in one run.'], ['Atomic absorption spectrometry', 'Specialised', '']]
    },
    {
      id: 'fatvit', n: 'Vitamins A, E & K (Fat-soluble Vitamins, PIVKA-II)', aka: 'vitamin a retinol vitamin e tocopherol vitamin k pivka ii fat soluble vitamins malabsorption cystic fibrosis', dept: 'Biochemistry', cat: 'Vitamins & metabolites', sp: 'Serum', tube: 'red', vol: '2 mL',
      time: 'Fasting 8–12 h (recent meals raise values); no supplements for 24 h.', pre: [], proc: ['PROTECT FROM LIGHT — wrap the tube in foil immediately (vitamins A and K are light-sensitive).', 'Separate within 1 h, freeze for transport.', SENDOUT],
      ref: { u: ['', ''], r: [['Vitamin A (retinol)', '30–80 µg/dL (1.05–2.8 µmol/L)', ''], ['Vitamin E (α-tocopherol)', '5.5–17 mg/L', ''], ['Vitamin K1', '0.2–3.2 nmol/L', ''], ['PIVKA-II (vitamin K status)', '< 40 mAU/mL', '']] },
      hi: ['Vitamin A ↑: supplement toxicity, renal failure.', 'PIVKA-II ↑: vitamin K deficiency, warfarin, hepatocellular carcinoma (tumour marker).'], lo: ['Malabsorption (cystic fibrosis, cholestasis, coeliac, bariatric surgery), poor diet, liver disease.'],
      corr: ['Vitamin A falls with low retinol-binding protein (acute illness, protein malnutrition).', 'Interpret vitamin E with total lipids (vitamin E : lipid ratio).', 'Vitamin K deficiency → prolonged PT that corrects with vitamin K.'],
      hx: ['Fat malabsorption, liver disease, supplements, warfarin, newborn bleeding.'], st: [[CD + ', dark', '1 day'], [FZ + ', dark', '3 months']], rej: ['Sample not protected from light', 'Haemolysed sample'],
      spc: 'Fasting · foil-wrapped tube · separate within 1 h · freeze.',
      m: [['HPLC / LC-MS/MS', 'Reference lab', ''], ['PIVKA-II: immunoassay (CLIA)', 'Analyser', '']]
    },
    {
      id: 'vitb1', n: 'Vitamin B1 (Thiamine)', aka: 'vitamin b1 thiamine thiamin wernicke beriberi tpp thiamine pyrophosphate alcohol', dept: 'Biochemistry', cat: 'Vitamins & metabolites', sp: 'EDTA whole blood', tube: 'lav', vol: '3 mL',
      time: 'BEFORE giving thiamine — but never delay treatment of suspected Wernicke’s to collect the sample.', pre: [], proc: ['Whole blood (thiamine is inside red cells) — do not centrifuge.', 'Protect from light; freeze for transport.', SENDOUT],
      ref: { u: ['nmol/L', ''], r: [['Whole-blood thiamine (TPP)', '70–180', '']] },
      hi: ['Supplementation.'], lo: ['Alcohol use disorder, malnutrition, hyperemesis gravidarum, bariatric surgery, refeeding, dialysis, high-dose diuretics → Wernicke encephalopathy, beriberi.'],
      corr: ['Lactic acidosis without another cause in a malnourished patient → think thiamine deficiency.'], hx: ['Alcohol, vomiting, weight loss, TPN, recent thiamine.'], st: [[CD + ', dark', '3 days'], [FZ + ', dark', '1 month']], rej: ['Serum / plasma instead of whole blood', 'Light-exposed sample'],
      m: [['HPLC with fluorescence (TPP)', 'Reference lab', '']]
    },
    {
      id: 'il6', n: 'Interleukin-6 (IL-6)', aka: 'il6 il-6 interleukin 6 cytokine sepsis cytokine storm covid tocilizumab inflammation', dept: 'Immunology', cat: 'Proteins', sp: 'Serum / EDTA plasma', tube: 'gold', vol: '2 mL',
      time: 'Any time; record clinical timing (IL-6 peaks early and falls within hours).', pre: ['Record tocilizumab: IL-6 rises sharply after the drug (receptor blockade) — do not use to judge response.'], proc: ['Separate within 1 h; analyse within 4 h or freeze.'],
      ref: { u: ['pg/mL', ''], r: [['Healthy adult', '< 7', '']] },
      hi: ['Sepsis, cytokine release syndrome (CAR-T, severe COVID-19), HLH, trauma, surgery, autoimmune flares, Castleman disease.'], lo: [],
      corr: ['Rises earlier than CRP and PCT; very high levels (> 1000 pg/mL) suggest poor prognosis in sepsis.'], hx: ['Tocilizumab / anti-IL-6 therapy, surgery, infection.'], st: [[CD, '24 h'], [FZ, '6 months']], rej: ['Unseparated sample > 2 h'],
      m: [['ECLIA / CLIA immunoassay', 'Analyser', '']]
    },

    /* ===================== AUTOIMMUNE SEROLOGY ===================== */
    {
      id: 'apl', n: 'Antiphospholipid Antibodies (Anticardiolipin, Anti-β2-Glycoprotein I) — APS Panel', aka: 'antiphospholipid antibody anticardiolipin acl anti beta 2 glycoprotein b2gp1 aps panel antiphospholipid syndrome recurrent miscarriage thrombosis lupus anticoagulant igg igm', dept: 'Immunology', cat: 'Autoantibodies', sp: 'Serum', tube: 'gold', vol: '3 mL',
      time: 'Any time — antibodies are not affected by anticoagulants (unlike lupus anticoagulant).', pre: [], proc: ['Request together with lupus anticoagulant (citrate tube) for the full APS panel.'],
      ref: { u: ['', ''], r: [['Anticardiolipin IgG / IgM', 'Negative < 20 GPL / MPL; medium-high titre > 40', ''], ['Anti-β2GPI IgG / IgM', '< 20 U (> 99th percentile = positive)', '']] },
      hi: ['Antiphospholipid syndrome (thrombosis, recurrent pregnancy loss, pre-eclampsia), SLE; transient low titres after infections and with some drugs.'], lo: [],
      corr: ['APS lab criteria: LA and/or aCL / anti-β2GPI (IgG or IgM, medium-high titre) positive on two occasions ≥ 12 weeks apart.', 'Triple positivity (LA + aCL + anti-β2GPI) carries the highest thrombotic risk.'],
      hx: ['Thrombosis, miscarriages, SLE, recent infection, anticoagulation.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: ['Lipaemic sample'],
      spc: 'Repeat positive results after ≥ 12 weeks before labelling APS.',
      m: [['ELISA / CLIA (solid-phase)', 'Analyser', '']]
    },
    {
      id: 'achr', n: 'Acetylcholine Receptor (AChR) & MuSK Antibodies', aka: 'acetylcholine receptor antibody achr musk muscle specific kinase myasthenia gravis thymoma lrp4', dept: 'Immunology', cat: 'Autoantibodies', sp: 'Serum', tube: 'red', vol: '2 mL',
      time: 'Before immunosuppression or plasma exchange if possible.', pre: [], proc: ['Refrigerate; ship cold.', SENDOUT],
      ref: { u: ['nmol/L', ''], r: [['AChR binding antibody', '< 0.25 (negative); 0.25–0.4 borderline', ''], ['MuSK antibody', 'Negative', '']] },
      hi: ['AChR: generalised myasthenia gravis (~85 %), thymoma; ocular MG (~50 %).', 'MuSK: ~40 % of AChR-negative generalised MG (bulbar, neck weakness).'], lo: [],
      corr: ['AChR-positive → CT chest for thymoma.', 'Seronegative MG: test MuSK, then LRP4; cell-based assays increase sensitivity.'],
      hx: ['Fatigable weakness, ptosis, diplopia, recent plasma exchange / IVIG.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: ['Haemolysed sample'],
      m: [['Radioimmunoprecipitation / ELISA', 'Reference lab', ''], ['Cell-based assay', 'Reference lab', 'Higher sensitivity.']]
    },
    {
      id: 'dnaseb', n: 'Anti-DNase B (Antideoxyribonuclease B)', aka: 'anti dnase b antideoxyribonuclease b streptococcal antibody aso post streptococcal glomerulonephritis rheumatic fever', dept: 'Serology', cat: 'Infectious screening', sp: 'Serum', tube: 'red', vol: '1 mL',
      time: 'Paired samples 2–4 weeks apart are ideal (rising titre).', pre: [], proc: [],
      ref: { u: ['U/mL', ''], r: [['Adult', '< 85', ''], ['Children 2–12 y', '< 170–240 (age-dependent)', '']] },
      hi: ['Recent group A streptococcal infection — especially skin infection (where ASO may stay normal), post-streptococcal glomerulonephritis, rheumatic fever.'], lo: [],
      corr: ['Rises later (6–8 weeks) and stays up longer than ASO; ASO + anti-DNase B together detect > 95 % of recent strep infections.'],
      hx: ['Sore throat or impetigo, haematuria, joint pain, carditis.'], st: [[CD, '1 week'], [FZ, '6 months']], rej: ['Lipaemic sample'],
      m: [['Nephelometry / enzyme inhibition', 'Analyser / send-out', '']]
    },
    {
      id: 'pla2r', n: 'Anti-PLA2R Antibody (Phospholipase A2 Receptor)', aka: 'anti pla2r phospholipase a2 receptor membranous nephropathy nephrotic syndrome thsd7a', dept: 'Immunology', cat: 'Autoantibodies', sp: 'Serum', tube: 'red', vol: '1 mL',
      time: 'At diagnosis of nephrotic syndrome; then every 3–6 months on treatment.', pre: [], proc: [],
      ref: { u: ['RU/mL', ''], r: [['Negative', '< 14', ''], ['Borderline', '14–20', ''], ['Positive', '≥ 20', '']] },
      hi: ['Primary (idiopathic) membranous nephropathy (~70–80 %).'], lo: [],
      corr: ['High specificity — a positive result in nephrotic adults with normal eGFR may avoid a biopsy (KDIGO 2021).', 'Falling titres predict remission; rising titres predict relapse.'],
      hx: ['Proteinuria, secondary causes (hepatitis B, lupus, cancer, NSAIDs).'], st: [[CD, '2 weeks'], [FZ, '1 year']], rej: [],
      m: [['ELISA (quantitative)', 'Specialised', ''], ['Indirect immunofluorescence (cell-based)', 'Specialised', '']]
    },
    {
      id: 'liverab', n: 'Autoimmune Liver Antibodies (AMA-M2, ASMA, LKM-1, SLA)', aka: 'anti mitochondrial antibody ama m2 smooth muscle antibody asma anti actin lkm liver kidney microsomal sla autoimmune hepatitis primary biliary cholangitis pbc', dept: 'Immunology', cat: 'Autoantibodies', sp: 'Serum', tube: 'red', vol: '2 mL',
      time: 'Any time.', pre: [], proc: ['IIF screening on rodent tissue (liver / kidney / stomach), confirm by ELISA / line blot.'],
      ref: { u: ['', ''], r: [['AMA (IIF)', 'Negative < 1:40', ''], ['AMA-M2 (ELISA)', '< 25 U', ''], ['ASMA (IIF)', 'Negative < 1:40 (adults ≥ 1:80 significant)', ''], ['LKM-1', 'Negative', '']] },
      hi: ['AMA-M2: primary biliary cholangitis (> 90 %).', 'ASMA (anti-actin) ± ANA: type 1 autoimmune hepatitis.', 'LKM-1: type 2 autoimmune hepatitis (children).', 'SLA/LP: severe AIH, high specificity.'], lo: [],
      corr: ['Raised IgG + autoantibodies + interface hepatitis on biopsy → AIH (simplified score).', 'AMA positive with raised ALP / GGT → PBC even without biopsy.'],
      hx: ['LFT pattern, IgG / IgM levels, drugs (nitrofurantoin, minocycline), other autoimmune disease.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['Indirect immunofluorescence (IIF)', 'Specialised', ''], ['ELISA / line immunoblot', 'Specialised', '']]
    },
    {
      id: 'gbm', n: 'Anti-Glomerular Basement Membrane (Anti-GBM) Antibody', aka: 'anti gbm glomerular basement membrane goodpasture anti gbm disease pulmonary renal syndrome rapidly progressive glomerulonephritis', dept: 'Immunology', cat: 'Autoantibodies', sp: 'Serum', tube: 'red', vol: '2 mL',
      time: 'URGENT — before plasma exchange; same-day testing if pulmonary-renal syndrome is suspected.', pre: [], proc: ['Phone the result: rapid treatment saves the kidneys.'],
      ref: { u: ['U/mL', ''], r: [['Negative', '< 7 (method-dependent)', '']] },
      hi: ['Anti-GBM (Goodpasture) disease: rapidly progressive glomerulonephritis ± lung haemorrhage.'], lo: [],
      corr: ['Test ANCA at the same time — about 30 % are double-positive (worse prognosis).'], hx: ['Haemoptysis, haematuria, rising creatinine, smoking, hydrocarbon exposure.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      spc: 'Urgent request — process the same day and notify the clinician.',
      m: [['ELISA / CLIA', 'Specialised', ''], ['IIF on kidney tissue', 'Specialised', '']]
    },
    {
      id: 'calpro', n: 'Faecal Calprotectin', aka: 'fecal calprotectin faecal calprotectin ibd crohn ulcerative colitis ibs stool inflammation', dept: 'Clinical Pathology', cat: 'Stool', sp: 'Stool (random, formed or semi-formed)', tube: 'stool', vol: 'Pea-sized (≈ 5 g)',
      time: 'Off NSAIDs for 2 weeks if possible; avoid sampling during menstruation or with visible rectal bleeding.', pre: [], proc: ['Send in a clean dry container; refrigerate; extract within 3 days.'],
      ref: { u: ['µg/g', ''], r: [['Normal', '< 50', ''], ['Borderline — repeat in 4–6 weeks', '50–200', ''], ['Raised (organic inflammation likely)', '> 200', ''], ['Children < 4 years', 'Higher normal values', '']] },
      hi: ['Inflammatory bowel disease (Crohn’s, UC), infective colitis, NSAID enteropathy, colorectal cancer, polyps, coeliac.'], lo: [],
      corr: ['Normal calprotectin makes IBD unlikely in adults with IBS-type symptoms — avoids colonoscopy.', 'Used to monitor IBD activity.'],
      hx: ['NSAIDs / aspirin, PPIs, GI infection, age.'], st: [[RT, '3 days'], [CD, '6 days'], [FZ, '1 year']], rej: ['Liquid stool (dilutes the result — note it)', 'Sample in preservative / swab'],
      m: [['ELISA', 'Specialised', ''], ['Lateral-flow quantitative / turbidimetric', 'POCT / analyser', '']]
    },
    {
      id: 'asca', n: 'ASCA (Anti-Saccharomyces cerevisiae Antibodies) IgA & IgG', aka: 'asca anti saccharomyces cerevisiae antibodies crohn disease ibd panca ulcerative colitis', dept: 'Immunology', cat: 'Autoantibodies', sp: 'Serum', tube: 'red', vol: '1 mL',
      time: 'Any time.', pre: [], proc: [],
      ref: { u: ['U/mL', ''], r: [['Negative', '< 20 (method-dependent)', '']] },
      hi: ['Crohn’s disease (50–60 %), coeliac disease, some UC.'], lo: [],
      corr: ['ASCA+ / pANCA− favours Crohn’s; ASCA− / pANCA+ favours ulcerative colitis.', 'Not a diagnostic test on its own — supports endoscopy / histology.'],
      hx: ['Diarrhoea, family history of IBD.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['ELISA', 'Specialised', '']]
    },
    {
      id: 'asab', n: 'Anti-Sperm Antibodies (ASAB)', aka: 'anti sperm antibody asab mar test immunobead infertility vasectomy reversal', dept: 'Clinical Pathology', cat: 'Special tests', sp: 'Semen (direct MAR test) or serum', tube: 'sterile', vol: 'Fresh semen / 2 mL serum',
      time: 'Semen: deliver within 30 min at body temperature, 2–7 days abstinence.', pre: [], proc: ['Direct MAR / immunobead test on fresh motile sperm — cannot be done on azoospermic samples.'],
      ref: { u: ['', ''], r: [['MAR / immunobead (WHO 2021)', '< 50 % motile sperm with bound beads', '']] },
      hi: ['Immunological infertility: vasectomy reversal, testicular trauma / torsion, infection, obstruction.'], lo: [],
      corr: ['Clinically significant when ≥ 50 % of motile sperm are antibody-bound; serum tests are less useful.'], hx: ['Vasectomy, trauma, genital infection, sperm agglutination on semen analysis.'], st: [[RT + ' (semen)', '1 h'], [FZ + ' (serum)', '1 year']], rej: ['Semen older than 1 h', 'No motile sperm'],
      m: [['Mixed antiglobulin reaction (MAR) / immunobead test', 'Andrology lab', '']]
    },
    {
      id: 'c1inh', n: 'C1 Esterase Inhibitor — Level & Function', aka: 'c1 esterase inhibitor c1 inh hereditary angioedema hae c4 functional', dept: 'Immunology', cat: 'Proteins', sp: 'Serum (level) + citrate plasma (function, frozen)', tube: 'blue', vol: '2 mL serum + 2 mL citrate',
      time: 'Ideally during or soon after an attack; record C1-INH replacement therapy.', pre: [], proc: ['Functional assay: separate citrate plasma within 1 h and freeze at −20 °C or colder; ship frozen.', SENDOUT],
      ref: { u: ['', ''], r: [['C1-INH antigen', '0.21–0.39 g/L', ''], ['C1-INH function', '> 67 % of normal', ''], ['C4 (screen)', '0.1–0.4 g/L', '']] },
      hi: ['Acute phase response.'], lo: ['Hereditary angioedema type I (low level + low function) and type II (normal / high level, low function); acquired C1-INH deficiency (lymphoma, low C1q).'],
      corr: ['Screen with C4 — low in almost all HAE patients, even between attacks.', 'Low C1q suggests acquired deficiency.', 'ACE-inhibitor angioedema has normal C1-INH.'],
      hx: ['Swelling without urticaria, abdominal attacks, family history, ACE inhibitors, oestrogens.'], st: [[FZ + ' (function)', '1 month'], [FZ7, '1 year']], rej: ['Functional sample not frozen', 'Haemolysed sample'],
      m: [['Antigen: immunonephelometry', 'Analyser', ''], ['Function: chromogenic assay', 'Reference lab', '']]
    },
    {
      id: 'igg4', n: 'IgG Subclasses (IgG1–4) & IgG4', aka: 'igg subclass igg4 igg1 igg2 igg3 igg4 related disease autoimmune pancreatitis immunodeficiency', dept: 'Immunology', cat: 'Proteins', sp: 'Serum', tube: 'red', vol: '2 mL',
      time: 'Any time; before IVIG.', pre: ['Record IVIG therapy (falsifies results for weeks).'], proc: [],
      ref: { u: ['g/L', ''], r: [['IgG1', '4.9–11.4', ''], ['IgG2', '1.5–6.4', ''], ['IgG3', '0.2–1.1', ''], ['IgG4', '0.08–1.4', '']] },
      hi: ['IgG4 > 1.35 g/L: IgG4-related disease (autoimmune pancreatitis, sclerosing cholangitis, retroperitoneal fibrosis, Mikulicz) — supportive, not diagnostic.'], lo: ['Subclass deficiency (IgG2 — recurrent sinopulmonary infections with poor polysaccharide responses).'],
      corr: ['Very high IgG4 can cause a prozone (falsely low) in nephelometry — dilute if clinical suspicion is high.', 'Biopsy with IgG4+ plasma cells confirms IgG4-RD.'],
      hx: ['Recurrent infections, pancreatitis, gland swelling, IVIG.'], st: [[CD, '1 week'], [FZ, '1 year']], rej: [],
      m: [['Immunonephelometry / turbidimetry', 'Analyser', '']]
    },
    {
      id: 'fit', n: 'Faecal Immunochemical Test (FIT)', aka: 'fit faecal immunochemical test fecal occult blood ifobt colorectal cancer screening haemoglobin stool', dept: 'Clinical Pathology', cat: 'Stool', sp: 'Stool in the FIT collection device', tube: 'stool', vol: 'Probe tip of stool (as per kit)',
      time: 'No dietary or drug restriction (specific for human haemoglobin).', pre: ['Avoid sampling during menstruation or with bleeding haemorrhoids.'], proc: ['Use only the kit device; return within the kit’s stability window (often 7–14 days, cool).'],
      ref: { u: ['µg Hb/g faeces', ''], r: [['Negative (symptomatic pathway)', '< 10', ''], ['Screening cut-off', '20–150 (programme-specific)', '']] },
      hi: ['Colorectal cancer, advanced adenoma, IBD, angiodysplasia.'], lo: [],
      corr: ['More sensitive and specific than guaiac FOBT; no diet restriction needed.', 'Positive → colonoscopy.'],
      hx: ['Age, bowel symptoms, family history, anticoagulants.'], st: [[CD, '7–14 days (kit-specific)'], [RT, 'Shorter — check kit']], rej: ['Wrong container', 'Overfilled device', 'Beyond kit stability'],
      m: [['Quantitative immunoturbidimetry', 'Analyser', ''], ['Qualitative lateral-flow', 'POCT', '']]
    }
  );
})();
