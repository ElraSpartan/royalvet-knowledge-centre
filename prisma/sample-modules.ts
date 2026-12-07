import type { Category, JobRole, Market, ModuleSection } from "../src/lib/constants";

export type SampleModule = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  durationMinutes: number;
  markets: Market[];
  roles: JobRole[];
  sections: ModuleSection[];
  videoUrl?: string;
  pdfUrl?: string;
  isSample: true;
};

function mod(input: Omit<SampleModule, "isSample">): SampleModule {
  const description = input.description.startsWith("Sample training.")
    ? input.description
    : `Sample training. ${input.description}`;
  return { ...input, description, isSample: true };
}

const sampleLink = (slug: string) => `https://example.com/royalvet-sample/${slug}`;

export const sampleModules: SampleModule[] = [
  mod({
    slug: "anesthesia-monitoring-ca",
    title: "Anesthesia monitoring on a Canadian surgery day",
    description:
      "How technicians in Canada support anesthesia while a veterinarian licensed for that province, including Quebec, directs the plan.",
    category: "CLINICAL",
    durationMinutes: 40,
    markets: ["CA"],
    roles: ["VET_TECH"],
    videoUrl: sampleLink("anesthesia-monitoring-ca"),
    sections: [
      {
        heading: "Before the patient is induced",
        body: "Confirm the veterinarian has examined the patient and chosen the plan. In a Canadian Royal Vet clinic the technician prepares the machine, checks the breathing circuit, and records the baseline heart rate, respiratory rate, and temperature. Say the patient name, procedure, and allergies out loud with the veterinarian before induction. Sample training only: follow the clinic's own anesthesia sheet, not this placeholder.",
      },
      {
        heading: "What to record during the procedure",
        body: "Chart trends, not a single number. Note jaw tone, eye position, heart rate, respiratory rate, and blood pressure on the interval your clinic uses. If a value drifts, tell the veterinarian immediately and write the time plus what you reported. Quebec clinics often work in French and English, so use the language the surgical team has agreed on for critical call-outs.",
      },
      {
        heading: "Recovery and handover",
        body: "Stay with the patient until they can swallow and hold a sternal position, unless a colleague formally takes over. Record the recovery start time and any regurgitation, excitement, or slow waking. Tell the receptionist only what the veterinarian has cleared for the client update. The full clinical picture stays in the medical record.",
      },
    ],
  }),
  mod({
    slug: "sample-collection-ca",
    title: "Sample collection and handling in Canada",
    description:
      "A Canadian clinic workflow for drawing, labeling, and sending blood and urine samples, including Quebec laboratory paperwork.",
    category: "CLINICAL",
    durationMinutes: 30,
    markets: ["CA"],
    roles: ["VET_TECH"],
    videoUrl: sampleLink("sample-collection-ca"),
    sections: [
      {
        heading: "Identify the patient twice",
        body: "Match the request to the patient chart and the cage card before you draw. In busy Canadian hospitals, similar names are common. Read the name and the client last name aloud. If the veterinarian ordered a test that needs a special tube, set that tube out before the draw so the sample is not poured into the wrong one later.",
      },
      {
        heading: "Label and timing",
        body: "Label the tube with patient name, date, and time at the side of the patient, not back at the bench from memory. Note if the animal was not fasted. For samples leaving a Quebec clinic, complete the laboratory form in the language the reference lab requires and keep a copy in the record. This sample module does not replace the lab's current collection guide.",
      },
      {
        heading: "When a sample cannot be used",
        body: "Hemolyzed, clotted, or unlabeled samples delay care. Tell the veterinarian, document why the sample was rejected, and offer to recollect if the patient can tolerate it. Never relabel a tube that was drawn from a different animal. Report the miss as a process issue so the team can fix the step that failed.",
      },
    ],
  }),
  mod({
    slug: "bilingual-discharge-ca",
    title: "Discharge instructions in English and French",
    description:
      "How Canadian teams, especially in Quebec, send clients home with instructions they can follow in English or French.",
    category: "COMMUNICATION",
    durationMinutes: 20,
    markets: ["CA"],
    roles: ["VET_TECH"],
    sections: [
      {
        heading: "Use the client's language",
        body: "Ask which language the client wants for home care. In Montreal and across Quebec, many families switch between French and English. Offer both when you can, and do not assume from the client's name. If you are not fluent enough for medical detail, bring in a colleague rather than guessing at a drug warning.",
      },
      {
        heading: "Three points, then the sheet",
        body: "Say the three things that matter most: how to give medication, what to watch for tonight, and when to call. Then walk the written sheet with a finger on each line. Invite questions. Sample training: Royal Vet will later replace this placeholder with approved bilingual scripts.",
      },
      {
        heading: "Close the loop in the record",
        body: "Note who received the instructions, which language you used, and any concern the client raised. If the client declines a recommendation, tell the veterinarian before the client leaves when the issue affects safety. A friendly goodbye is not a substitute for that handoff.",
      },
    ],
  }),
  mod({
    slug: "cdsa-quebec-standards-ca",
    title: "Controlled drugs and Quebec practice standards",
    description:
      "Sample overview of controlled-drug handling in Canada under the CDSA, plus day-to-day expectations in a Quebec veterinary clinic and the role of the OMVQ.",
    category: "SAFETY",
    durationMinutes: 35,
    markets: ["CA"],
    roles: ["VET_TECH"],
    pdfUrl: sampleLink("cdsa-quebec-standards-ca.pdf"),
    sections: [
      {
        heading: "Why the log exists",
        body: "Controlled drugs in Canada are governed by the Controlled Drugs and Substances Act and its regulations. The clinic log shows what came in, what was used for which patient, and what remains. Technicians do not decide to adjust a controlled drug on their own. The veterinarian orders it; you measure, witness when your clinic requires a second person, and write the entry at the time of use.",
      },
      {
        heading: "Quebec clinic context",
        body: "Veterinary medicine in Quebec is overseen in practice by the Ordre des médecins vétérinaires du Québec. This sample module is not an OMVQ directive. It is a reminder to follow the clinic's written protocol, store drugs in the locked location your manager assigns, and never take a vial home or 'borrow' a dose for later. Discrepancies are reported the same day.",
      },
      {
        heading: "End of shift",
        body: "Count what your role is assigned to count. Compare the balance to the log, not to your memory. If the numbers do not match, stop and tell the veterinarian in charge. Do not rewrite an earlier line to force a balance. Corrections are a new line with the date, the reason, and your name.",
      },
    ],
  }),
  mod({
    slug: "pims-treatment-records-ca",
    title: "Treatment records in the Canadian practice system",
    description:
      "How technicians in Canada enter treatments, invoices, and notes in the practice system without losing the medical record.",
    category: "SOFTWARE",
    durationMinutes: 25,
    markets: ["CA"],
    roles: ["VET_TECH"],
    sections: [
      {
        heading: "Chart as you go",
        body: "Enter the treatment when you perform it. A Canadian Royal Vet day moves quickly between wards, and end-of-day reconstruction creates errors. Use the patient account that matches the cage card. If two pets in one family are hospitalized, stop and confirm the account before you post a charge.",
      },
      {
        heading: "Notes the next shift can use",
        body: "Write what you observed and what you did, in the language your hospital uses for the medical record. In Quebec that may be French, English, or both. Avoid jokes and blame. The note may be read by a colleague, a veterinarian, or, in a dispute, someone outside the clinic.",
      },
      {
        heading: "Charges and privacy",
        body: "Link the fee the veterinarian approved. Do not leave a completed treatment uncharged and do not invent a code you are unsure of; ask. Lock the screen when you leave the station. Client details in a Canadian clinic are protected by privacy law, including Quebec's Law 25 where it applies. This sample does not describe your vendor's exact clicks.",
      },
    ],
  }),
  mod({
    slug: "iv-catheter-us",
    title: "IV catheter placement in a United States clinic",
    description:
      "Sample technique expectations for intravenous catheters in United States Royal Vet hospitals, under a veterinarian's direction.",
    category: "CLINICAL",
    durationMinutes: 40,
    markets: ["US"],
    roles: ["VET_TECH"],
    videoUrl: sampleLink("iv-catheter-us"),
    sections: [
      {
        heading: "Set up before you restrain",
        body: "Clip, prep, and tape should be within reach so the patient is not held longer than needed. Confirm the catheter size with the veterinarian. In a United States Royal Vet clinic, tell the holder what you need before the first attempt. If two attempts fail, pause and ask for help rather than continuing on a struggling patient.",
      },
      {
        heading: "Place, flush, and secure",
        body: "Watch for a flash, advance the catheter, and flush to confirm it is in the vein. Tape so the site can still be seen. Write the date and your initials on the tape if that is the clinic standard. A bandage that hides swelling is a problem, not a tidy finish.",
      },
      {
        heading: "Recheck through the stay",
        body: "Look at the leg on the schedule your hospital uses. Note swelling, wet bandage, or pain on flush, and tell the veterinarian. Remove a catheter that is no longer needed and record the removal. This placeholder is not a license to place catheters without the skill sign-off your medical director requires.",
      },
    ],
  }),
  mod({
    slug: "pain-scoring-us",
    title: "Pain scoring and analgesia notes",
    description:
      "How technicians in the United States score pain and record the veterinarian's analgesia plan so the next shift sees the trend.",
    category: "CLINICAL",
    durationMinutes: 30,
    markets: ["US"],
    roles: ["VET_TECH"],
    sections: [
      {
        heading: "Use the clinic's scale",
        body: "Royal Vet hospitals in the United States pick one pain scale and stay with it. Score posture, response to touch, and appetite the way the scale describes, not by a general feeling that the pet 'seems fine.' Record the number and a short reason.",
      },
      {
        heading: "The veterinarian prescribes",
        body: "You do not start, stop, or repeat analgesia on your own. Report a rising score and the time of the last dose. If the veterinarian changes the plan, chart the new drug, dose, route, and time exactly as ordered. This sample module intentionally omits doses.",
      },
      {
        heading: "Tell the client what they will see",
        body: "Clients notice panting, whining, or quietness and may misread it. Explain only what the veterinarian has asked you to explain, in plain words. Invite them to call if the pet will not settle. Write that you gave those home-care points.",
      },
    ],
  }),
  mod({
    slug: "treatment-plan-talk-us",
    title: "Walking a client through a treatment plan",
    description:
      "A United States communication pattern for explaining what the veterinarian recommends, what it costs, and what happens if the client waits.",
    category: "COMMUNICATION",
    durationMinutes: 20,
    markets: ["US"],
    roles: ["VET_TECH"],
    sections: [
      {
        heading: "Start from the veterinarian's words",
        body: "Read the plan before you call the client. In United States clinics the technician often delivers the estimate, but the medical recommendation belongs to the veterinarian. If you do not understand a line, ask before you dial.",
      },
      {
        heading: "Separate care from cost",
        body: "Explain the medical reason first, then the estimate. Pause for questions. Do not pressure a client who needs a moment, and do not promise a discount you cannot approve. Offer the payment options your hospital actually has.",
      },
      {
        heading: "Document the decision",
        body: "Record what the client accepted, declined, or asked to delay, and who approved any change. If the client declines a recommended step, the veterinarian decides whether that is safe. Your note is the memory of the conversation.",
      },
    ],
  }),
  mod({
    slug: "dea-osha-treatment-us",
    title: "DEA logs and OSHA hazards in the treatment area",
    description:
      "Sample expectations for DEA controlled-substance logs and OSHA hazard communication for technicians in United States clinics.",
    category: "SAFETY",
    durationMinutes: 35,
    markets: ["US"],
    roles: ["VET_TECH"],
    pdfUrl: sampleLink("dea-osha-treatment-us.pdf"),
    sections: [
      {
        heading: "Controlled-substance records",
        body: "United States clinics that stock controlled substances keep a log the DEA expects to be complete and current. Record receipts and each use with the patient, the amount, and the balance. Schedule II handling, including DEA Form 222 where it applies, stays with the people your registrant has authorized. This sample is not legal advice and not a DEA manual.",
      },
      {
        heading: "Counts and discrepancies",
        body: "Count on the schedule your registrant sets, including the biennial inventory rhythm your manager describes. Two people should watch a count when the protocol says so. A mismatch is reported at once. Do not 'fix' the balance by editing history.",
      },
      {
        heading: "OSHA in the treatment room",
        body: "OSHA hazard communication means you can find the label and the safety data sheet for chemicals you use, and you know where the eyewash is. Sharps go into the sharps container before it is overfilled. Report a needlestick the same shift. Training on the real OSHA program is the clinic's duty; this module only points at the habit.",
      },
    ],
  }),
  mod({
    slug: "pims-tech-workflow-us",
    title: "Technician workflow in the United States practice system",
    description:
      "How technicians in the United States move a patient from check-in to treatment charges in the practice information system.",
    category: "SOFTWARE",
    durationMinutes: 25,
    markets: ["US"],
    roles: ["VET_TECH"],
    sections: [
      {
        heading: "Open the right visit",
        body: "Start from today's appointment or the hospitalized patient list, not from a search result you only half read. United States Royal Vet hospitals often have several doctors on one board. Confirm the attending veterinarian on the visit before you add notes.",
      },
      {
        heading: "Treatments and inventory",
        body: "Post the treatment and the item used so inventory and the invoice stay aligned. If a product is substituted, say so in the note and use the code the veterinarian approved. Guessing a code creates a billing error the receptionist has to unwind in front of the client.",
      },
      {
        heading: "Handoff at shift change",
        body: "Leave the board accurate: who is due for medication, who is ready for discharge, and who is waiting on a lab. A verbal hallway update plus an unfinished screen is how tasks disappear. Sign out of shared stations.",
      },
    ],
  }),
  mod({
    slug: "emergency-recognition-ca",
    title: "Recognizing emergencies at a Canadian front desk",
    description:
      "How reception teams in Canada, including Quebec clinics, notice a patient who should not wait in the lobby.",
    category: "CLINICAL",
    durationMinutes: 20,
    markets: ["CA"],
    roles: ["RECEPTIONIST"],
    sections: [
      {
        heading: "What you are watching for",
        body: "You are not diagnosing. You are noticing trouble breathing, collapse, uncontrolled bleeding, a bloated or retching large dog, seizures, or a pet that cannot stand. In a Canadian Royal Vet lobby, call a technician or veterinarian immediately and do not ask the client to take a seat first.",
      },
      {
        heading: "Keep the client with you",
        body: "Speak calmly in English or French, whichever the client answers. Ask a colleague to clear a path to treatment. Take the leash or carrier only when a clinical teammate is ready. This sample list is not a complete triage protocol.",
      },
      {
        heading: "After the patient is through",
        body: "Mark the appointment status so the book stays honest. Tell the clinical team the client's name and phone number. Do not describe the case to other people in the waiting room. Privacy still applies in a Quebec clinic under Law 25 and in other Canadian clinics under PIPEDA's principles.",
      },
    ],
  }),
  mod({
    slug: "bilingual-welcome-ca",
    title: "Welcoming clients in English and French",
    description:
      "Front-desk habits for bilingual service in Canada, with extra attention to Quebec clients who expect to be served in French.",
    category: "COMMUNICATION",
    durationMinutes: 20,
    markets: ["CA"],
    roles: ["RECEPTIONIST"],
    sections: [
      {
        heading: "Open in both languages",
        body: "A simple 'Bonjour, hello' tells a Montreal client they can choose. Continue in the language they use. If the visit needs clinical detail beyond your French or English, bring in a teammate instead of improvising medical words.",
      },
      {
        heading: "Names and reasons for the visit",
        body: "Confirm the client, the patient, and the reason for the visit before you mark them arrived. Repeat phone numbers back. In Quebec, a client may give a different spoken and legal name; record what the file uses and what they ask to be called.",
      },
      {
        heading: "Waiting with respect",
        body: "If the veterinarian is running late, say so before the client has to ask. Offer water and a realistic window, not a promise you cannot keep. Apologize once, plainly, and tell the clinical team the client is waiting.",
      },
    ],
  }),
  mod({
    slug: "phone-triage-ca",
    title: "Phone triage for Canadian clinics",
    description:
      "How receptionists in Canada sort routine calls from emergencies and capture a message a Quebec or other provincial team can act on.",
    category: "COMMUNICATION",
    durationMinutes: 25,
    markets: ["CA"],
    roles: ["RECEPTIONIST"],
    sections: [
      {
        heading: "First questions",
        body: "Get the caller's name, phone number, and the patient's name before the story wanders. Ask if the pet is breathing, bleeding, or unable to stand. If yes, interrupt the script and bring a technician on the line. Sample training: your clinic's phone tree overrides this page.",
      },
      {
        heading: "Routine requests",
        body: "Refills, results, and grooming questions have different paths. Do not quote a dose or say a medication is safe. Offer the next appointment that matches the veterinarian's instructions. For French-speaking callers in Quebec, stay in French if you can, or transfer rather than switching without asking.",
      },
      {
        heading: "The message",
        body: "Write who called, why, how urgent they believe it is, and when they can be reached. Read the number back. Assign the message to a person, not to 'the clinic.' A message with no owner is a missed call.",
      },
    ],
  }),
  mod({
    slug: "law25-privacy-ca",
    title: "Client privacy and Quebec Law 25",
    description:
      "Sample privacy habits for Canadian front desks, including Quebec's Law 25 and the care of client information under PIPEDA principles.",
    category: "SAFETY",
    durationMinutes: 30,
    markets: ["CA"],
    roles: ["RECEPTIONIST"],
    pdfUrl: sampleLink("law25-privacy-ca.pdf"),
    sections: [
      {
        heading: "Who may hear the file",
        body: "Confirm you are speaking to the client on the account, or to someone they have authorized. In Canada, a spouse in the lobby is not automatically entitled to lab results. When you are unsure, take a message for the veterinarian. Quebec's Law 25 raises the bar for how private-sector organizations handle personal information. This sample is not a legal opinion.",
      },
      {
        heading: "Screens, paper, and calls",
        body: "Turn the monitor away from the counter. Do not leave estimates face-up. Use a voice that does not carry a diagnosis across the waiting room. Shred paper that shows a name and a medical detail when the clinic's retention rule says it can go.",
      },
      {
        heading: "If information is exposed",
        body: "Tell your manager the same day if a file, email, or screen was seen by the wrong person. Do not try to quietly delete the trace. Canadian clinics need a record of what happened so they can follow their privacy procedure, including any Quebec notice steps the clinic's privacy officer owns.",
      },
    ],
  }),
  mod({
    slug: "scheduling-payments-ca",
    title: "Scheduling, estimates, and payments in Canada",
    description:
      "How Canadian reception teams book care and take payment, including Quebec sales tax on the invoice and pet-insurance paperwork.",
    category: "SOFTWARE",
    durationMinutes: 25,
    markets: ["CA"],
    roles: ["RECEPTIONIST"],
    sections: [
      {
        heading: "Book the right length",
        body: "Use the appointment type the clinic defined. A new puppy visit and a suture removal are not the same slot. In Canadian hospitals that hold a surgery day, do not move a procedure onto a consulting block without a coordinator's approval. Repeat the date, time, and preparation instructions before you hang up.",
      },
      {
        heading: "Estimates before treatment",
        body: "Present the estimate the veterinarian approved, in English or French. Explain that it is a range when it is a range. If the client sets a limit, write it down and tell the clinical team before more work starts. Do not change medical recommendations to hit a number.",
      },
      {
        heading: "Payment and insurance",
        body: "Take payment through the methods your Canadian clinic accepts. Receipts should show the taxes your location charges, such as GST and QST in Quebec. Pet insurance is the client's claim unless your hospital has agreed to bill a plan directly. This sample does not list real fee codes.",
      },
    ],
  }),
  mod({
    slug: "urgent-recognition-us",
    title: "Recognizing urgent cases at a United States desk",
    description:
      "Lobby and phone cues that tell a United States receptionist to get a clinical teammate now rather than offering the next open slot.",
    category: "CLINICAL",
    durationMinutes: 20,
    markets: ["US"],
    roles: ["RECEPTIONIST"],
    sections: [
      {
        heading: "Do not leave them in the queue",
        body: "Difficulty breathing, collapse, major bleeding, a distended abdomen with retching, seizures, or toxin exposure the caller just witnessed are reasons to fetch a technician immediately. United States Royal Vet clinics still want a receptionist who can say 'I am getting a nurse now' without diagnosing.",
      },
      {
        heading: "On the phone",
        body: "Keep the caller on the line. Ask where they are and whether they can travel safely. Do not tell them to induce vomiting. That decision belongs to the veterinary team. If the pet is not breathing, follow the clinic's emergency script.",
      },
      {
        heading: "After handoff",
        body: "Update the appointment book so the slot is honest. Give the clinical team the client's callback number. Do not discuss the case with the next client in line. State privacy expectations still apply to client information even though veterinary clinics are not generally HIPAA-covered entities.",
      },
    ],
  }),
  mod({
    slug: "first-impression-us",
    title: "First impressions at the United States front desk",
    description:
      "How receptionists in the United States open a visit so the client and the patient are identified before they reach a doctor.",
    category: "COMMUNICATION",
    durationMinutes: 20,
    markets: ["US"],
    roles: ["RECEPTIONIST"],
    sections: [
      {
        heading: "Greet, then confirm",
        body: "Stand or look up when someone reaches the desk. Confirm the client name, the patient name, and the reason for the visit against today's book. United States clinics often see several families with the same pet name in one morning. Slow down at this step.",
      },
      {
        heading: "Forms and weight",
        body: "New clients complete the clinic's information form before the exam when the pet is stable. Check that a phone number and an emergency contact are present. Weigh the patient if that is your hospital's reception task, and enter the number on the right chart.",
      },
      {
        heading: "Delays",
        body: "Tell the client when the team is behind, with a realistic range. Offer an update rather than waiting to be asked. If the client is upset, listen, do not argue about the medicine, and bring in a lead receptionist or the veterinarian when the concern is about care.",
      },
    ],
  }),
  mod({
    slug: "confidentiality-osha-desk-us",
    title: "Confidentiality and OSHA awareness at the desk",
    description:
      "Sample front-desk rules for client confidentiality in the United States and for OSHA hazards a receptionist can actually see.",
    category: "SAFETY",
    durationMinutes: 30,
    markets: ["US"],
    roles: ["RECEPTIONIST"],
    pdfUrl: sampleLink("confidentiality-osha-desk-us.pdf"),
    sections: [
      {
        heading: "Client information",
        body: "Share results and balances only with the person on the account or someone that account has authorized. Do not confirm that a neighbor's pet is a patient. United States veterinary practices are usually outside HIPAA, but client records are still confidential under clinic policy and state expectations. When you are unsure, take a message.",
      },
      {
        heading: "The desk is a public room",
        body: "Lower your voice for money and medical detail. Lock the screen when you walk a client to a room. Do not leave printed estimates on the counter. Pick up lost lab reports and return them to the file the same hour.",
      },
      {
        heading: "OSHA from the lobby side",
        body: "OSHA still applies to the building you work in. Know where the safety data sheets are kept, do not move chemical bottles to the front to 'get them out of the way,' and report a spill instead of wiping an unknown liquid. Keep the path to the exit clear. This sample does not replace your clinic's OSHA training record.",
      },
    ],
  }),
  mod({
    slug: "scheduling-noshow-us",
    title: "Scheduling and no-show habits",
    description:
      "How United States reception teams protect the appointment book, confirm visits, and apply the clinic's no-show approach.",
    category: "SOFTWARE",
    durationMinutes: 20,
    markets: ["US"],
    roles: ["RECEPTIONIST"],
    sections: [
      {
        heading: "Build a day the doctors can finish",
        body: "Use the appointment types and lengths your United States hospital defined. Do not stack three complex workups in a row to be helpful. If a client needs a sooner sick visit, look at the true buffer before you overwrite a surgery admit.",
      },
      {
        heading: "Confirmations",
        body: "Send the reminder your system is set to send, and fix bounced numbers when the client is in front of you. Repeat drop-off time and fasting instructions for procedures. A confirmation is part of patient safety, not only marketing.",
      },
      {
        heading: "No-shows",
        body: "Mark the status the clinic uses and follow the fee or warning policy your manager has written. Do not invent a penalty. Note the attempt to reach the client. Offer the next appropriate slot without lecturing.",
      },
    ],
  }),
  mod({
    slug: "payments-carecredit-us",
    title: "Payments, CareCredit, and pet insurance",
    description:
      "Sample payment conversations for United States clinics, including CareCredit and pet-insurance paperwork the client usually files.",
    category: "SOFTWARE",
    durationMinutes: 25,
    markets: ["US"],
    roles: ["RECEPTIONIST"],
    sections: [
      {
        heading: "Take the estimate seriously",
        body: "Review the estimate with the client before treatment when the pet is stable. In United States Royal Vet clinics, circle what was approved and write any cap the client sets. Tell the technician before more items are added.",
      },
      {
        heading: "CareCredit and other options",
        body: "Offer only the financing your hospital is enrolled in. If that includes CareCredit, follow the clinic's script and the client's own application. Do not ask for more personal data than the payment method needs, and do not store card numbers in a note.",
      },
      {
        heading: "Insurance invoices",
        body: "Most pet insurance in the United States reimburses the client. Give an itemized invoice with the patient name, date, and clinic identity. Do not promise that a plan will pay. If your hospital direct-bills a specific plan, use that workflow only.",
      },
    ],
  }),
  mod({
    slug: "kennel-care-ca",
    title: "Kennel care and patient observation in Canada",
    description:
      "How assistant technicians in Canada watch hospitalized patients and keep a Quebec or other provincial ward safe between technician rounds.",
    category: "CLINICAL",
    durationMinutes: 30,
    markets: ["CA"],
    roles: ["ASSISTANT"],
    videoUrl: sampleLink("kennel-care-ca"),
    sections: [
      {
        heading: "Rounds with a purpose",
        body: "Walk the ward on the schedule the lead technician sets. Look at breathing, posture, cleanliness, and whether water is allowed. In a Canadian Royal Vet hospital, an assistant reports change; they do not decide that a patient is 'fine enough' to skip a treatment.",
      },
      {
        heading: "Feeding and walking",
        body: "Check the cage card before food or a walk. Some patients are fasted for surgery or are infectious. Use the leash and route your clinic specifies. In winter, Montreal clients expect pets to be dried and warmed after a short outdoor break. Note urine, stool, and appetite in the place the team reads.",
      },
      {
        heading: "Call for help early",
        body: "Vomiting, pale gums, trouble breathing, or a patient who cannot stand is a call for a technician now. Stay with the patient until someone takes over. This sample does not train you to give injections or to change a medication plan.",
      },
    ],
  }),
  mod({
    slug: "restraint-basics-ca",
    title: "Restraint basics for Canadian assistant technicians",
    description:
      "Safe, low-stress holding for assistant technicians in Canada so a veterinary technician can examine or sample a patient.",
    category: "CLINICAL",
    durationMinutes: 25,
    markets: ["CA"],
    roles: ["ASSISTANT"],
    sections: [
      {
        heading: "Agree on the plan",
        body: "Ask the technician what hold they want before you touch the patient. In Canadian clinics, cats and fearful dogs are common on a wellness day. A towel, a basket muzzle, or a pause is better than a struggle. If the animal escalates, say so and stop.",
      },
      {
        heading: "Your body",
        body: "Keep your face out of the bite path. Hold only as firmly as the procedure needs. Watch the patient for panting, still tail, or a freeze that means fear, not calm. Report bites and scratches the same shift, including in Quebec where the clinic's incident process applies.",
      },
      {
        heading: "After the procedure",
        body: "Release only when the person doing the task says they are clear. Praise quietly. Note if a patient needed a muzzle so the next person is warned. Never punish a scared animal. Tell the technician if you think the patient needs a chemical restraint plan from the veterinarian.",
      },
    ],
  }),
  mod({
    slug: "client-handoff-ca",
    title: "Supporting client handoffs",
    description:
      "How assistant technicians in Canada help a bilingual Quebec or other clinic hand a patient back without inventing medical advice.",
    category: "COMMUNICATION",
    durationMinutes: 15,
    markets: ["CA"],
    roles: ["ASSISTANT"],
    sections: [
      {
        heading: "What you may say",
        body: "You can confirm the patient's name, offer a kind update that the team has approved ('they ate this morning'), and walk the client to the room. You do not interpret lab work or change go-home instructions. If the client asks a medical question, bring the technician or veterinarian.",
      },
      {
        heading: "Language",
        body: "In Quebec, answer in the language the client is using when you can do so accurately. A wrong reassurance in French is still a wrong reassurance. It is professional to say you will get a colleague.",
      },
      {
        heading: "Belongings",
        body: "Return leashes, carriers, and medications against the checklist. A missed carrier in a Canadian winter parking lot becomes a safety problem. Match the label on any go-home item to the patient before it leaves the counter.",
      },
    ],
  }),
  mod({
    slug: "whmis-disinfection-ca",
    title: "WHMIS and disinfection in the clinic",
    description:
      "Sample workplace safety for assistant technicians in Canada: WHMIS labels, SIMDUT in Quebec, and how rooms are actually disinfected.",
    category: "SAFETY",
    durationMinutes: 30,
    markets: ["CA"],
    roles: ["ASSISTANT"],
    pdfUrl: sampleLink("whmis-disinfection-ca.pdf"),
    sections: [
      {
        heading: "Read the label",
        body: "WHMIS, called SIMDUT in French, is how Canadian workplaces tell you about hazardous products. Use the product in the dilution your clinic posts. Do not pour a stronger mix because the room 'needs it.' If a label is missing, do not guess. Take the bottle to your supervisor.",
      },
      {
        heading: "Contact time",
        body: "Disinfection fails when the surface is still dirty or the product is wiped off too soon. Clean first, then apply the disinfectant and leave it for the time on the label. Isolation kennels in a Canadian hospital follow the extra steps the lead technician posts. This sample is not the product monograph.",
      },
      {
        heading: "Protect yourself",
        body: "Wear the gloves or eye protection the label requires. Know where the eyewash is. Report a splash the same shift. Store mop buckets where clients and patients cannot drink from them. Quebec clinics follow the same duty to train workers, in the language the worker understands.",
      },
    ],
  }),
  mod({
    slug: "inventory-counts-ca",
    title: "Stock counts in the Canadian practice system",
    description:
      "How assistant technicians in Canada count supplies and flag shortages in the practice system before a Quebec or other clinic runs out.",
    category: "SOFTWARE",
    durationMinutes: 20,
    markets: ["CA"],
    roles: ["ASSISTANT"],
    sections: [
      {
        heading: "Count what you can see",
        body: "Use the count sheet or the handheld your Canadian clinic chose. Count unopened and opened stock the way the sheet defines a unit. Do not estimate a drawer. If two people count, one calls the number and the other enters it.",
      },
      {
        heading: "Enter it once",
        body: "Post the count in the practice system on the day you counted. A late entry looks like a loss. Flag items below the par level your manager set, including fluids and gloves that surgery day in Montreal will use up quickly.",
      },
      {
        heading: "Do not reorder medicine on your own",
        body: "Assistants can report a low shelf. Ordering prescription drugs and controlled substances stays with the people the veterinarian has authorized. This sample module is not purchasing authority.",
      },
    ],
  }),
  mod({
    slug: "kennel-rounds-us",
    title: "Kennel rounds in a United States hospital",
    description:
      "How assistant technicians in the United States observe hospitalized patients and record what the next technician needs to see.",
    category: "CLINICAL",
    durationMinutes: 30,
    markets: ["US"],
    roles: ["ASSISTANT"],
    videoUrl: sampleLink("kennel-rounds-us"),
    sections: [
      {
        heading: "A round is a checklist",
        body: "Walk every occupied kennel, including the quiet ones. Look at breathing, gum color if you have been shown how, cleanliness, and whether the patient is due for a walk. United States Royal Vet hospitals expect you to write the exception, not 'all good' with no name attached.",
      },
      {
        heading: "Food, water, and waste",
        body: "Read the cage card before you feed. Nothing-by-mouth means nothing. Record appetite in the words the team uses: ate, refused, or vomited. Note stool and urine so the veterinarian is not guessing at noon.",
      },
      {
        heading: "Escalate",
        body: "Trouble breathing, collapse, seizure, or a chewed-out catheter is an immediate call to a credentialed technician. Stay at the kennel. Do not move a critical patient to 'make the ward look calm' before someone assesses them.",
      },
    ],
  }),
  mod({
    slug: "restraint-fundamentals-us",
    title: "Restraint fundamentals",
    description:
      "Low-stress holding for assistant technicians in the United States so procedures stay safe for people and patients.",
    category: "CLINICAL",
    durationMinutes: 25,
    markets: ["US"],
    roles: ["ASSISTANT"],
    sections: [
      {
        heading: "Ask, then hold",
        body: "The person performing the task leads. Confirm the hold, the side, and what 'let go' means. United States clinics see a wide range of sizes in one morning. A hold that works for a beagle can injure a greyhound or a cat if you do not adjust.",
      },
      {
        heading: "Stop rules",
        body: "Stop if you are losing your grip, if the patient cannot breathe, or if you are frightened. Say it out loud. A pause is safer than a bite. Report every bite and scratch the same shift so the OSHA injury log and the rabies protocol can be followed.",
      },
      {
        heading: "Fear is information",
        body: "Tell the technician if the patient froze, lunged, or needed a muzzle. That note protects the next person. Do not scold the pet. The veterinarian decides if a different plan is kinder and safer.",
      },
    ],
  }),
  mod({
    slug: "room-turnover-us",
    title: "Room turnover and client updates",
    description:
      "How assistant technicians in the United States reset exam rooms and pass a short, accurate update without giving medical advice.",
    category: "COMMUNICATION",
    durationMinutes: 15,
    markets: ["US"],
    roles: ["ASSISTANT"],
    sections: [
      {
        heading: "Reset before the next client",
        body: "Remove hair, waste, and used material. Wipe on the clinic's contact time. Restock the items the doctor always reaches for. A United States appointment every 20 minutes fails when the room is still wet or missing a thermometer.",
      },
      {
        heading: "What you tell the client",
        body: "You may say the room is ready and offer a kind, approved status. You may not explain a diagnosis or a price that is not on an estimate you were told to share. Get the receptionist or technician for those questions.",
      },
      {
        heading: "Flag the room",
        body: "If a patient soiled the room with possible infectious material, mark it the way your hospital marks isolation and tell the lead before the next pet enters. Do not decide on your own that a quick wipe was enough.",
      },
    ],
  }),
  mod({
    slug: "osha-bloodborne-sds-us",
    title: "OSHA, bloodborne pathogens, and safety data sheets",
    description:
      "Sample safety training for assistant technicians in the United States covering OSHA bloodborne pathogen awareness and chemical safety data sheets.",
    category: "SAFETY",
    durationMinutes: 30,
    markets: ["US"],
    roles: ["ASSISTANT"],
    pdfUrl: sampleLink("osha-bloodborne-sds-us.pdf"),
    sections: [
      {
        heading: "Blood and body fluids",
        body: "Treat animal blood, urine, and feces as potentially infectious. Gloves on, wash after, and do not touch your face. OSHA's bloodborne pathogen standard is aimed at human blood, and veterinary clinics still need a written exposure plan for the risks they actually have. This sample does not replace that plan.",
      },
      {
        heading: "Sharps and bites",
        body: "Do not recap needles. Drop sharps into the container before it is full. If you are bitten or stuck, wash and report immediately so the United States clinic can follow its incident and rabies steps. Do not wait until the end of a long shift.",
      },
      {
        heading: "Chemicals and SDS",
        body: "Every hazardous product should have a safety data sheet you can open. Use the labeled dilution. If a bottle has no label, stop using it. Know the eyewash and the spill kit. OSHA hazard communication is satisfied by training and access, not by a binder nobody can find.",
      },
    ],
  }),
  mod({
    slug: "supply-counts-us",
    title: "Supply counts in the practice system",
    description:
      "How assistant technicians in the United States count back-stock and record it so buyers see a true shelf.",
    category: "SOFTWARE",
    durationMinutes: 20,
    markets: ["US"],
    roles: ["ASSISTANT"],
    sections: [
      {
        heading: "Par levels",
        body: "Your United States hospital sets a par for gloves, gauze, fluids, and cleaning stock. Count to that definition of a unit. An open box is not the same as a full case unless the sheet says to count pieces.",
      },
      {
        heading: "Enter the same day",
        body: "Put the number in the practice system before you leave. A count on paper in a pocket does not reorder anything. Flag zeros that would stop surgery tomorrow, and tell the lead in person as well as in the system.",
      },
      {
        heading: "Stay in your lane",
        body: "Reporting a low shelf is your job. Placing a drug order, especially anything controlled, is not. DEA-regulated products are received and logged by authorized staff. This sample grants no ordering rights.",
      },
    ],
  }),
];
