/* =========================================================================
   PharmaShield AI — Mock Data Layer
   In a production build this file is replaced by calls to the FastAPI
   backend (see /docs/api-contract.md in the README). Every record shape
   here mirrors the proposed MySQL schema so the swap is a drop-in.
   ========================================================================= */

const MEDICINES = [
  {
    id: "med-001",
    name: "Amoxicillin",
    brand: "Amoxil",
    generic: "Amoxicillin Trihydrate",
    manufacturer: "Cipla Ltd.",
    drugClass: "Penicillin Antibiotic",
    strength: "500 mg",
    image: "capsule",
    uses: ["Bacterial respiratory infections", "Ear infections", "Urinary tract infections", "Dental abscess"],
    mechanism: "Inhibits bacterial cell-wall synthesis by binding penicillin-binding proteins, causing cell lysis.",
    dosage: "250–500 mg every 8 hours, or as prescribed. Complete the full course even if symptoms improve.",
    warnings: ["Do not use if allergic to penicillin", "May reduce oral contraceptive effectiveness"],
    contraindications: ["Known penicillin/cephalosporin allergy", "Mononucleosis (risk of rash)"],
    sideEffects: { common: ["Nausea", "Diarrhea", "Rash"], rare: ["Severe allergic reaction", "C. difficile colitis"] },
    storage: "Store below 25°C, away from moisture. Discard suspension after 14 days.",
    pregnancyCategory: "B — generally considered safe, consult physician",
    foodInteraction: "Can be taken with or without food.",
    alcoholInteraction: "No significant interaction, but alcohol may worsen GI side effects.",
    kidneyWarning: "Dose adjustment required in severe renal impairment.",
    liverWarning: "Use with caution in hepatic impairment.",
    price: 84
  },
  {
    id: "med-002",
    name: "Warfarin",
    brand: "Coumadin",
    generic: "Warfarin Sodium",
    manufacturer: "Sun Pharma",
    drugClass: "Anticoagulant (Vitamin K antagonist)",
    strength: "5 mg",
    image: "tablet",
    uses: ["Prevention of blood clots", "Atrial fibrillation stroke prevention", "DVT/PE treatment"],
    mechanism: "Inhibits vitamin K epoxide reductase, reducing synthesis of clotting factors II, VII, IX, X.",
    dosage: "Individualized based on INR monitoring, typically 2–10 mg/day.",
    warnings: ["Narrow therapeutic index — requires regular INR monitoring", "Many drug and food interactions"],
    contraindications: ["Active bleeding", "Pregnancy (teratogenic)", "Severe liver disease"],
    sideEffects: { common: ["Bruising", "Minor bleeding"], rare: ["Major hemorrhage", "Skin necrosis"] },
    storage: "Store at room temperature, protect from light.",
    pregnancyCategory: "X — contraindicated",
    foodInteraction: "Vitamin K-rich foods (leafy greens) can reduce effectiveness — keep intake consistent.",
    alcoholInteraction: "Alcohol can significantly increase bleeding risk.",
    kidneyWarning: "Monitor closely in renal impairment.",
    liverWarning: "Contraindicated in severe hepatic disease.",
    price: 112
  },
  {
    id: "med-003",
    name: "Aspirin",
    brand: "Ecosprin",
    generic: "Acetylsalicylic Acid",
    manufacturer: "USV Pvt. Ltd.",
    drugClass: "NSAID / Antiplatelet",
    strength: "75 mg",
    image: "tablet",
    uses: ["Cardiovascular protection", "Pain relief", "Fever reduction", "Anti-inflammatory"],
    mechanism: "Irreversibly inhibits COX-1 and COX-2 enzymes, reducing thromboxane and prostaglandin synthesis.",
    dosage: "75–150 mg once daily for cardioprotection.",
    warnings: ["Increases bleeding risk", "Avoid in children with viral infections (Reye's syndrome)"],
    contraindications: ["Active peptic ulcer", "Bleeding disorders", "Aspirin allergy/asthma triad"],
    sideEffects: { common: ["Stomach upset", "Heartburn"], rare: ["GI bleeding", "Tinnitus at high doses"] },
    storage: "Store in a cool, dry place away from moisture.",
    pregnancyCategory: "D in third trimester",
    foodInteraction: "Take with food to reduce GI irritation.",
    alcoholInteraction: "Increases risk of stomach bleeding.",
    kidneyWarning: "Avoid in severe renal impairment.",
    liverWarning: "Use with caution in liver disease.",
    price: 22
  },
  {
    id: "med-004",
    name: "Metformin",
    brand: "Glucophage",
    generic: "Metformin Hydrochloride",
    manufacturer: "Abbott Healthcare",
    drugClass: "Biguanide Antidiabetic",
    strength: "500 mg",
    image: "tablet",
    uses: ["Type 2 diabetes management", "PCOS insulin resistance"],
    mechanism: "Decreases hepatic glucose production and improves peripheral insulin sensitivity.",
    dosage: "500 mg twice daily with meals, titrated up to 2000 mg/day.",
    warnings: ["Risk of lactic acidosis in renal impairment", "Hold before contrast imaging procedures"],
    contraindications: ["Severe renal impairment (eGFR < 30)", "Metabolic acidosis"],
    sideEffects: { common: ["Diarrhea", "Nausea", "Metallic taste"], rare: ["Lactic acidosis", "Vitamin B12 deficiency"] },
    storage: "Store at room temperature away from humidity.",
    pregnancyCategory: "B",
    foodInteraction: "Take with food to reduce GI upset.",
    alcoholInteraction: "Increases risk of lactic acidosis — avoid excessive alcohol.",
    kidneyWarning: "Contraindicated in severe renal impairment.",
    liverWarning: "Avoid in significant hepatic impairment.",
    price: 45
  },
  {
    id: "med-005",
    name: "Sertraline",
    brand: "Zoloft",
    generic: "Sertraline Hydrochloride",
    manufacturer: "Pfizer Ltd.",
    drugClass: "SSRI Antidepressant",
    strength: "50 mg",
    image: "capsule",
    uses: ["Major depressive disorder", "Anxiety disorders", "OCD", "PTSD"],
    mechanism: "Selectively inhibits serotonin reuptake, increasing synaptic serotonin availability.",
    dosage: "50 mg once daily, may be titrated up to 200 mg/day.",
    warnings: ["Risk of serotonin syndrome with other serotonergic drugs", "Do not stop abruptly"],
    contraindications: ["Concurrent MAOI use", "Concurrent pimozide use"],
    sideEffects: { common: ["Nausea", "Insomnia", "Sexual dysfunction"], rare: ["Serotonin syndrome", "Suicidal ideation in young adults"] },
    storage: "Store at room temperature, protect from light and moisture.",
    pregnancyCategory: "C",
    foodInteraction: "No significant food interaction.",
    alcoholInteraction: "May increase drowsiness and depressive effects.",
    kidneyWarning: "Use with caution in renal impairment.",
    liverWarning: "Dose reduction recommended in hepatic impairment.",
    price: 168
  },
  {
    id: "med-006",
    name: "Ibuprofen",
    brand: "Brufen",
    generic: "Ibuprofen",
    manufacturer: "Abbott Healthcare",
    drugClass: "NSAID",
    strength: "400 mg",
    image: "tablet",
    uses: ["Pain relief", "Fever reduction", "Inflammation"],
    mechanism: "Non-selectively inhibits COX-1 and COX-2, reducing prostaglandin synthesis.",
    dosage: "200–400 mg every 6–8 hours, max 1200 mg/day OTC.",
    warnings: ["Increases cardiovascular risk with long-term use", "GI bleeding risk"],
    contraindications: ["Active GI ulcer", "Severe heart failure", "Third trimester pregnancy"],
    sideEffects: { common: ["Stomach upset", "Dizziness"], rare: ["GI bleeding", "Kidney injury"] },
    storage: "Store below 30°C in a dry place.",
    pregnancyCategory: "C (D in third trimester)",
    foodInteraction: "Take with food to minimize GI irritation.",
    alcoholInteraction: "Increases risk of stomach bleeding.",
    kidneyWarning: "Avoid in significant renal impairment.",
    liverWarning: "Use cautiously in liver disease.",
    price: 38
  },
  {
    id: "med-007",
    name: "Atorvastatin",
    brand: "Lipitor",
    generic: "Atorvastatin Calcium",
    manufacturer: "Sun Pharma",
    drugClass: "Statin (HMG-CoA Reductase Inhibitor)",
    strength: "20 mg",
    image: "tablet",
    uses: ["High cholesterol management", "Cardiovascular risk reduction"],
    mechanism: "Inhibits HMG-CoA reductase, reducing hepatic cholesterol synthesis.",
    dosage: "10–80 mg once daily, typically at night.",
    warnings: ["Risk of muscle toxicity (myopathy)", "Avoid grapefruit juice in large quantities"],
    contraindications: ["Active liver disease", "Pregnancy"],
    sideEffects: { common: ["Muscle aches", "Headache"], rare: ["Rhabdomyolysis", "Liver enzyme elevation"] },
    storage: "Store at room temperature away from moisture.",
    pregnancyCategory: "X — contraindicated",
    foodInteraction: "Avoid large amounts of grapefruit juice.",
    alcoholInteraction: "Excess alcohol increases liver strain.",
    kidneyWarning: "Generally safe, monitor in severe impairment.",
    liverWarning: "Contraindicated in active liver disease.",
    price: 96
  },
  {
    id: "med-008",
    name: "Tramadol",
    brand: "Ultram",
    generic: "Tramadol Hydrochloride",
    manufacturer: "Cipla Ltd.",
    drugClass: "Opioid Analgesic",
    strength: "50 mg",
    image: "capsule",
    uses: ["Moderate to moderately severe pain"],
    mechanism: "Binds mu-opioid receptors and inhibits serotonin/norepinephrine reuptake.",
    dosage: "50–100 mg every 4–6 hours, max 400 mg/day.",
    warnings: ["Risk of seizures", "Risk of serotonin syndrome", "Dependence potential"],
    contraindications: ["Concurrent MAOI use", "Uncontrolled seizure disorder"],
    sideEffects: { common: ["Dizziness", "Constipation", "Drowsiness"], rare: ["Seizures", "Serotonin syndrome"] },
    storage: "Store securely away from children, room temperature.",
    pregnancyCategory: "C",
    foodInteraction: "No significant interaction.",
    alcoholInteraction: "Dangerous — increases sedation and respiratory depression risk.",
    kidneyWarning: "Reduce dose in renal impairment.",
    liverWarning: "Reduce dose in hepatic impairment.",
    price: 64
  }
];

/* Pairwise interaction matrix — keyed as "id1|id2" (sorted). Mirrors the
   proposed drug_interactions table (med_a, med_b, severity, mechanism,
   clinical_note, alternative). */
const INTERACTIONS = {
  "med-002|med-003": {
    severity: "high",
    reason: "Warfarin and Aspirin both impair clotting through independent pathways.",
    mechanism: "Warfarin reduces clotting factor synthesis while Aspirin inhibits platelet aggregation — the combined effect compounds bleeding risk well beyond either drug alone.",
    clinicalImportance: "Major cause of preventable GI and intracranial hemorrhage in combined-therapy patients.",
    alternative: "If antiplatelet therapy is required alongside anticoagulation, discuss a proton-pump inhibitor co-prescription and closer INR monitoring with a physician.",
    doctorRecommendation: "Consult a cardiologist before combining — dose adjustment and additional monitoring typically required."
  },
  "med-002|med-006": {
    severity: "life_threatening",
    reason: "Ibuprofen displaces Warfarin from plasma proteins and independently damages the GI lining.",
    mechanism: "NSAIDs increase free (active) Warfarin concentration while simultaneously irritating gastric mucosa, sharply raising GI bleed risk.",
    clinicalImportance: "One of the most frequently flagged dangerous combinations in hospital pharmacy systems.",
    alternative: "Consider Acetaminophen (Paracetamol) for pain relief instead of an NSAID.",
    doctorRecommendation: "Avoid combination. Seek immediate medical advice if already taken together."
  },
  "med-005|med-008": {
    severity: "high",
    reason: "Both Sertraline and Tramadol increase synaptic serotonin, raising serotonin syndrome risk.",
    mechanism: "Sertraline blocks serotonin reuptake while Tramadol both releases serotonin and blocks its reuptake — additive serotonergic activity.",
    clinicalImportance: "Serotonin syndrome can escalate quickly and requires emergency care.",
    alternative: "Consider a non-serotonergic analgesic and discuss options with a prescriber.",
    doctorRecommendation: "Use only under close specialist supervision; watch for agitation, fever, tremor."
  },
  "med-001|med-004": {
    severity: "safe",
    reason: "No clinically significant pharmacokinetic or pharmacodynamic interaction is documented.",
    mechanism: "Amoxicillin and Metformin are cleared via different pathways and do not meaningfully affect each other's metabolism.",
    clinicalImportance: "Commonly co-prescribed without additional monitoring.",
    alternative: "No change needed.",
    doctorRecommendation: "Routine use is considered safe; monitor as clinically appropriate."
  },
  "med-003|med-007": {
    severity: "low",
    reason: "Aspirin and Atorvastatin are frequently co-prescribed for cardiovascular protection.",
    mechanism: "No significant metabolic interaction; both act on independent cardiovascular risk pathways.",
    clinicalImportance: "Considered standard secondary-prevention therapy.",
    alternative: "No change needed.",
    doctorRecommendation: "Safe combination; routine cardiovascular monitoring recommended."
  },
  "med-004|med-007": {
    severity: "moderate",
    reason: "Rare reports of altered glycemic control when statins are introduced.",
    mechanism: "Atorvastatin can modestly affect insulin sensitivity in some patients, occasionally altering glucose control.",
    clinicalImportance: "Monitor blood glucose after starting or adjusting statin therapy.",
    alternative: "Continue combination with periodic glucose monitoring.",
    doctorRecommendation: "No action needed beyond routine diabetes monitoring."
  },
  "med-006|med-007": {
    severity: "moderate",
    reason: "Long-term NSAID use may modestly increase statin-associated muscle symptoms.",
    mechanism: "Both drugs are hepatically metabolized; chronic co-use has been associated with mild increases in myopathy reports.",
    clinicalImportance: "Usually manageable but worth flagging for long-term NSAID users.",
    alternative: "Use Ibuprofen at the lowest effective dose for the shortest duration.",
    doctorRecommendation: "Monitor for unexplained muscle pain or weakness."
  }
};

function severityRank(sev) {
  return { safe: 0, low: 1, moderate: 2, high: 3, life_threatening: 4 }[sev] ?? 0;
}

function lookupInteraction(idA, idB) {
  const key = [idA, idB].sort().join("|");
  return INTERACTIONS[key] || {
    severity: "low",
    reason: "No major interaction is documented between these two medicines in our database.",
    mechanism: "Independent metabolic pathways with no known clinically significant overlap.",
    clinicalImportance: "Low priority — no specific monitoring typically required.",
    alternative: "No change needed.",
    doctorRecommendation: "Still inform your doctor or pharmacist of all medicines you are taking."
  };
}

/* Fake-medicine verification registry — mirrors fake_medicine_reports /
   batch_numbers tables. */
const VERIFICATION_RECORDS = [
  {
    batch: "AMX-2024-7731",
    medicine: "Amoxicillin 500mg",
    manufacturer: "Cipla Ltd.",
    registrationNumber: "IN-DRUG-88213",
    manufactured: "2024-03-12",
    expiry: "2027-03-11",
    status: "verified",
    riskScore: 3,
    confidence: 98
  },
  {
    batch: "WFR-2023-4410",
    medicine: "Warfarin 5mg",
    manufacturer: "Sun Pharma",
    registrationNumber: "IN-DRUG-51027",
    manufactured: "2023-11-02",
    expiry: "2026-11-01",
    status: "verified",
    riskScore: 5,
    confidence: 96
  },
  {
    batch: "ASP-2022-1190",
    medicine: "Aspirin 75mg",
    manufacturer: "USV Pvt. Ltd.",
    registrationNumber: "IN-DRUG-00019",
    manufactured: "2022-01-15",
    expiry: "2024-01-14",
    status: "suspicious",
    riskScore: 54,
    confidence: 71,
    note: "Batch has expired but is still listed for sale by the queried source — verify physical packaging before use."
  },
  {
    batch: "ZTR-9999-0000",
    medicine: "Zoloft-X 50mg",
    manufacturer: "Unregistered / Unknown",
    registrationNumber: "Not found",
    manufactured: "Unknown",
    expiry: "Unknown",
    status: "fake",
    riskScore: 96,
    confidence: 93,
    note: "No matching manufacturer registration exists. Packaging pattern matches previously reported counterfeit batches."
  }
];

/* Chatbot knowledge base — simple keyword-weighted responses. In production
   this is replaced by a call to the AI service (see Module 6). */
const CHATBOT_KB = [
  { keywords: ["missed", "dose", "forgot"], response: "If you missed a dose, take it as soon as you remember — unless it's almost time for your next dose, in which case skip the missed one. Never double up to make up for a missed dose. Check the specific medicine's guidance in Medicine Search for exceptions." },
  { keywords: ["storage", "store", "keep", "fridge"], response: "Most tablets and capsules should be stored below 25°C in a dry place, away from direct sunlight. Some liquids and injectables need refrigeration — check the Storage field in Medicine Search for the exact medicine." },
  { keywords: ["pregnan", "pregnant", "breastfeed"], response: "Medicine safety in pregnancy and breastfeeding varies a lot by drug and trimester. Look up the Pregnancy Category in Medicine Search, and always confirm with an obstetrician before starting or stopping anything." },
  { keywords: ["interact", "together", "combine", "mix"], response: "I can check that for you in the Interaction Checker — add the medicines you're asking about there and I'll show you the severity, the reasoning, and safer alternatives if needed." },
  { keywords: ["side effect", "reaction"], response: "Common side effects are usually mild and listed for each medicine under Medicine Search. If you're noticing something that feels serious — swelling, trouble breathing, chest pain — please treat that as an emergency and seek care immediately rather than waiting on this chat." },
  { keywords: ["fake", "counterfeit", "genuine", "real"], response: "Head to Medicine Verification and enter the batch number or scan the QR/barcode on the pack — I'll check it against manufacturer registration records and give you a counterfeit risk score." },
  { keywords: ["dosage", "how much", "how many"], response: "Dosage depends on the condition, age, weight, and kidney/liver function, so I can only share the general reference dose — look it up in Medicine Search under Dosage, and always follow what your prescriber specified." },
  { keywords: ["hello", "hi", "hey"], response: "Hi! I'm the PharmaShield assistant. I can help with medicine information, interaction questions, dosage basics, storage, and verifying whether a medicine looks genuine. What do you need?" }
];

function chatbotReply(message) {
  const lower = message.toLowerCase();

  // 1. Check if user is asking about a specific medicine from our database
  const foundMed = MEDICINES.find(m => 
    lower.includes(m.name.toLowerCase()) || 
    lower.includes(m.brand.toLowerCase()) || 
    lower.includes(m.generic.toLowerCase())
  );

  if (foundMed) {
    // 2. Identify secondary intent for this medicine
    if (lower.includes("side effect") || lower.includes("reaction") || lower.includes("symptom")) {
      return `Common side effects of ${foundMed.name} (${foundMed.brand}) include: ${foundMed.sideEffects.common.join(", ")}. Rare but serious side effects to look out for are: ${foundMed.sideEffects.rare.join(", ")}.`;
    }
    
    if (lower.includes("dosage") || lower.includes("dose") || lower.includes("how much") || lower.includes("take")) {
      return `The standard reference dosage for ${foundMed.name} (${foundMed.brand}) is: ${foundMed.dosage}. Note that dosages should always be customized by your physician.`;
    }

    if (lower.includes("use") || lower.includes("treat") || lower.includes("for") || lower.includes("purpose")) {
      return `${foundMed.name} (${foundMed.generic}) is used for: ${foundMed.uses.join(", ")}. Mechanism of action: ${foundMed.mechanism}`;
    }

    if (lower.includes("warning") || lower.includes("contraindication") || lower.includes("avoid") || lower.includes("danger") || lower.includes("caution")) {
      return `Precautions for ${foundMed.name} include:\n- Warnings: ${foundMed.warnings.join("; ")}\n- Contraindications: ${foundMed.contraindications.join("; ")}`;
    }

    if (lower.includes("store") || lower.includes("storage") || lower.includes("keep") || lower.includes("temperature")) {
      return `Storage instructions for ${foundMed.name}: ${foundMed.storage}`;
    }

    if (lower.includes("pregnancy") || lower.includes("pregnant") || lower.includes("breastfeed")) {
      return `Pregnancy category for ${foundMed.name}: ${foundMed.pregnancyCategory}.`;
    }

    if (lower.includes("alcohol") || lower.includes("food") || lower.includes("eat") || lower.includes("drink")) {
      return `${foundMed.name} food & dietary interactions: ${foundMed.foodInteraction} Alcohol precaution: ${foundMed.alcoholInteraction}`;
    }

    // Default medicine summary if no specific query matched
    return `${foundMed.name} (${foundMed.brand}) is a ${foundMed.drugClass}. It is commonly used for: ${foundMed.uses.join(", ")}. \n\nGeneral Dose: ${foundMed.dosage} \nStorage: ${foundMed.storage}`;
  }

  // 3. Fallback to general keyword matching KB
  let best = null;
  let bestScore = 0;
  for (const entry of CHATBOT_KB) {
    const score = entry.keywords.filter(k => lower.includes(k)).length;
    if (score > bestScore) { bestScore = score; best = entry; }
  }
  if (best && bestScore > 0) return best.response;

  return "I don't have a confident answer for that yet — could you rephrase, or try searching for a medicine (e.g. 'Metformin uses' or 'Amoxicillin side effects') for a precise answer?";
}

