/* =====================================================================
   LabGenie SOP Guidebook · microbiology.js
   Microbiology: interactive classification of microorganisms.
   ===================================================================== */
(function () {
  'use strict';
  const G = (window.SOPG = window.SOPG || {});
  ['Microbiology'].forEach(c => G.GCATS.includes(c) || G.GCATS.push(c));
  const CAT = 'Microbiology';

  G.GUIDES.push(
    {
      id: 'micro-class', n: 'Microbial Classification (Bacteria, Fungi, etc.)', ic: '🦠', cat: CAT, aka: 'microbiology bacteria virus fungi protozoa classification gram positive negative cocci rods spirochetes',
      sec: [
        { h: 'Groups', p: 'Microorganisms are grouped into Virus, Bacteria, Fungi, Protozoa, and Helminths. Click a group below for details.', st: ['Virus', 'Bacteria', 'Fungi', 'Protozoa', 'Helminths'] },
        { h: 'Bacterial classification by cell wall', tb: { hd: ['Characteristics', 'Genus', 'Representative Diseases'], r: [
          ['I. Rigid, thick-walled cells — Gram-positive cocci', 'Streptococcus, Staphylococcus', 'Pneumonia, pharyngitis, cellulitis; skin abscesses'],
          ['Gram-positive spore-forming rods (aerobic)', 'Bacillus', 'Anthrax'],
          ['Gram-positive spore-forming rods (anaerobic)', 'Clostridium', 'Tetanus, gas gangrene, botulism'],
          ['Gram-positive non-spore non-filamentous rods', 'Corynebacterium, Listeria', 'Diphtheria, meningitis'],
          ['Gram-positive filamentous rods', 'Actinomyces, Nocardia', 'Actinomycosis, nocardiosis'],
          ['Gram-negative cocci', 'Neisseria', 'Gonorrhea, meningitis'],
          ['Gram-negative rods (facultative, straight)', 'Escherichia, Klebsiella, Salmonella, Shigella, Proteus', 'UTI, diarrhea, typhoid, enterocolitis'],
          ['Gram-negative rods (curved)', 'Campylobacter, Helicobacter, Vibrio', 'Enterocolitis, gastritis/ulcer, cholera'],
          ['Gram-negative rods (aerobic)', 'Pseudomonas', 'Pneumonia, UTI'],
          ['Gram-negative rods (anaerobic)', 'Bacteroides', 'Peritonitis'],
          ['Acid-fast', 'Mycobacterium', 'Tuberculosis, leprosy'],
          ['II. Flexible thin-walled (spirochetes)', 'Treponema, Borrelia, Leptospira', 'Syphilis, Lyme disease, leptospirosis'],
          ['III. Wall-less cells', 'Mycoplasma', 'Pneumonia']
        ] } },
        { h: 'Culture media (common)', tb: { hd: ['Medium', 'Type', 'Use'], r: [
          ['Blood agar', 'Enriched', 'General growth; hemolysis patterns (α/β/γ)'],
          ['MacConkey agar', 'Selective/differential', 'Gram-negative enteric; lactose fermentation (pink colonies)'],
          ['Chocolate agar', 'Enriched', 'Fastidious organisms (Haemophilus, Neisseria)'],
          ['Mannitol salt agar', 'Selective', 'Staphylococci; mannitol fermentation (yellow)'],
          ['Thayer-Martin', 'Selective', 'Neisseria gonorrhoeae'],
          ['Sabouraud dextrose agar', 'Fungal', 'Fungi/yeasts'],
          ['Lowenstein-Jensen', 'Selective', 'Mycobacterium tuberculosis']
        ] } },
        { h: 'Biochemical tests', tb: { hd: ['Test', 'Principle/Procedure', 'Interpretation'], r: [
          ['Catalase', 'Add H2O2 to colony', 'Bubbles = positive (Staphylococcus); no bubbles = negative (Streptococcus)'],
          ['Coagulase', 'Mix with plasma', 'Clot = positive (S. aureus)'],
          ['Oxidase', 'Oxidase reagent on colony', 'Purple = positive (Pseudomonas, Neisseria)'],
          ['TSI', 'Triple sugar iron slant', 'Acid/alkaline, H2S, gas production'],
          ['Indole', 'Kovac reagent', 'Red ring = positive (E. coli)'],
          ['Urease', 'Urea medium', 'Pink = positive (Proteus, Helicobacter)']
        ] } },
        { h: 'Plate reading tips', li: ['Note colony size, color, hemolysis, and odor.', 'Use Gram stain and biochemical panel for identification.', 'Correlate with clinical presentation and specimen source.'] }
      ]
    }
  );
})();
