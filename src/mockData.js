export const contractPresets = {
  nda: {
    id: "nda",
    name: "Mutual Non-Disclosure Agreement",
    summary: "Standard NDA modified during vendor negotiations. Key adjustments made to confidentiality term, jurisdiction, and definition of Confidential Information.",
    originalContractName: "NDA_Template_v1.docx",
    modifiedContractName: "NDA_Vendor_Edits_v2.docx",
    originalClauses: [
      {
        id: "nda-1",
        title: "1. Definition of Confidential Information",
        text: "Confidential Information includes all information disclosed by a party ('Disclosing Party') to the other party ('Receiving Party') that is marked as confidential or proprietary at the time of disclosure, or should reasonably be understood to be confidential given the nature of the information."
      },
      {
        id: "nda-2",
        title: "2. Standard of Care",
        text: "The Receiving Party shall use the same degree of care that it uses to protect its own confidential information of like kind, but in no event less than a reasonable degree of care, to avoid the unauthorized disclosure or use of any Confidential Information."
      },
      {
        id: "nda-3",
        title: "3. Term of Confidentiality",
        text: "The obligations of confidentiality under this Agreement shall survive for a period of three (3) years from the date of disclosure, after which the Receiving Party's obligations under this Agreement shall cease."
      },
      {
        id: "nda-4",
        title: "4. Return of Materials",
        text: "Within thirty (30) days of receiving a written request from the Disclosing Party, the Receiving Party shall return or destroy all physical and digital copies of Confidential Information in its possession."
      },
      {
        id: "nda-5",
        title: "5. Governing Law and Jurisdiction",
        text: "This Agreement shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of laws principles. The parties consent to the exclusive jurisdiction of the state and federal courts located in Wilmington, Delaware."
      }
    ],
    modifiedClauses: [
      {
        id: "nda-1",
        title: "1. Definition of Confidential Information",
        status: "modified",
        highlightedOriginal: [
          { text: "Confidential Information includes all information disclosed by a party ('Disclosing Party') to the other party ('Receiving Party') that is " },
          { text: "marked as confidential or proprietary at the time of disclosure,", type: "removed" },
          { text: " or should reasonably be understood to be confidential given the nature of the information." }
        ],
        highlightedModified: [
          { text: "Confidential Information includes all information disclosed by a party ('Disclosing Party') to the other party ('Receiving Party') " },
          { text: "whether in oral, visual, electronic, written or other tangible form, regardless of whether it is marked or designated as confidential,", type: "added" },
          { text: " or should reasonably be understood to be confidential given the nature of the information." }
        ]
      },
      {
        id: "nda-2",
        title: "2. Standard of Care",
        status: "unchanged",
        highlightedOriginal: [
          { text: "The Receiving Party shall use the same degree of care that it uses to protect its own confidential information of like kind, but in no event less than a reasonable degree of care, to avoid the unauthorized disclosure or use of any Confidential Information." }
        ],
        highlightedModified: [
          { text: "The Receiving Party shall use the same degree of care that it uses to protect its own confidential information of like kind, but in no event less than a reasonable degree of care, to avoid the unauthorized disclosure or use of any Confidential Information." }
        ]
      },
      {
        id: "nda-3",
        title: "3. Term of Confidentiality",
        status: "modified",
        highlightedOriginal: [
          { text: "The obligations of confidentiality under this Agreement shall survive " },
          { text: "for a period of three (3) years from the date of disclosure, after which the Receiving Party's obligations under this Agreement shall cease.", type: "removed" }
        ],
        highlightedModified: [
          { text: "The obligations of confidentiality under this Agreement shall survive " },
          { text: "in perpetuity from the date of disclosure, and the Receiving Party shall remain bound under this Agreement indefinitely.", type: "added" }
        ]
      },
      {
        id: "nda-4",
        title: "4. Return of Materials",
        status: "unchanged",
        highlightedOriginal: [
          { text: "Within thirty (30) days of receiving a written request from the Disclosing Party, the Receiving Party shall return or destroy all physical and digital copies of Confidential Information in its possession." }
        ],
        highlightedModified: [
          { text: "Within thirty (30) days of receiving a written request from the Disclosing Party, the Receiving Party shall return or destroy all physical and digital copies of Confidential Information in its possession." }
        ]
      },
      {
        id: "nda-x",
        title: "4b. Remedy for Breach (New)",
        status: "added",
        highlightedOriginal: [],
        highlightedModified: [
          { text: "In the event of any breach or threatened breach of this Agreement, the Disclosing Party shall be entitled to seek immediate injunctive relief, specific performance, and liquidated damages of fifty thousand dollars ($50,000) per occurrence, without the necessity of posting a bond.", type: "added" }
        ]
      },
      {
        id: "nda-5",
        title: "5. Governing Law and Jurisdiction",
        status: "modified",
        highlightedOriginal: [
          { text: "This Agreement shall be governed by and construed in accordance with the laws of the State of " },
          { text: "Delaware, without regard to its conflict of laws principles. The parties consent to the exclusive jurisdiction of the state and federal courts located in Wilmington, Delaware.", type: "removed" }
        ],
        highlightedModified: [
          { text: "This Agreement shall be governed by and construed in accordance with the laws of the State of " },
          { text: "California, without regard to its conflict of laws principles. The parties consent to the exclusive jurisdiction of the state and federal courts located in San Francisco, California.", type: "added" }
        ]
      }
    ],
    risks: [
      {
        id: "nda-risk-1",
        title: "Indefinite Confidentiality Term",
        level: "high",
        score: 92,
        clauseId: "nda-3",
        explanation: "The confidentiality term has been changed from '3 years' to 'in perpetuity'. Courts often refuse to enforce NDA clauses that bind a party indefinitely, especially regarding standard business information that is not a trade secret.",
        suggestion: "Revert to a fixed duration of 3 to 5 years, or specify that only trade secrets are protected indefinitely while standard business information expires after 3 years."
      },
      {
        id: "nda-risk-2",
        title: "Liquidated Damages Provision",
        level: "high",
        score: 85,
        clauseId: "nda-x",
        explanation: "A new clause (4b) adds a liquidated damages penalty of $50,000 per breach. In standard commercial contracts, penalties that do not reflect actual damages are legally unenforceable and place excessive liability on the receiving party.",
        suggestion: "Remove the liquidated damages figure. Standard injunctive relief and recovery of actual proven damages are sufficient protection."
      },
      {
        id: "nda-risk-3",
        title: "Broad Definition of Confidentiality",
        level: "medium",
        score: 64,
        clauseId: "nda-1",
        explanation: "The vendor removed the requirement that information must be marked as confidential. This makes verbal and visual exchanges highly risky, as you could be held liable for sharing unmarked info.",
        suggestion: "Add back the marking requirement, or include a clause stating that oral disclosures must be reduced to writing and marked confidential within 10 days of disclosure."
      },
      {
        id: "nda-risk-4",
        title: "Jurisdiction Changed to California",
        level: "low",
        score: 38,
        clauseId: "nda-5",
        explanation: "Governing law was changed from Delaware to California. Delaware is generally preferred for corporate speed and neutrality, but California courts are fair. Ensure you have local counsel in California.",
        suggestion: "If Delaware is mandatory for your corporate guidelines, insist on reverting; otherwise, California is acceptable."
      }
    ]
  },
  saas: {
    id: "saas",
    name: "SaaS Subscription Agreement",
    summary: "Enterprise software-as-a-service subscription agreement. Key changes involve system availability SLA, data ownership, and limitations of liability.",
    originalContractName: "SaaS_Enterprise_Standard.docx",
    modifiedContractName: "SaaS_Enterprise_Client_Edits.docx",
    originalClauses: [
      {
        id: "saas-1",
        title: "1. Service Availability SLA",
        text: "Provider warrants that the Services will achieve a monthly Uptime percentage of at least 99.9%, calculated monthly, excluding scheduled maintenance windows."
      },
      {
        id: "saas-2",
        title: "2. Limitation of Liability",
        text: "In no event shall either party's aggregate liability under this Agreement exceed the total fees paid by Customer to Provider in the twelve (12) months preceding the event giving rise to liability."
      },
      {
        id: "saas-3",
        title: "3. Customer Data & Intellectual Property",
        text: "Customer retains all right, title, and interest in and to all data uploaded to the Services. Provider may use anonymized usage statistics to improve and analyze the service performance."
      },
      {
        id: "saas-4",
        title: "4. Indemnification",
        text: "Provider shall indemnify, defend, and hold harmless Customer from any third-party claims alleging that the Services infringe any patent, copyright, or trade secret."
      }
    ],
    modifiedClauses: [
      {
        id: "saas-1",
        title: "1. Service Availability SLA",
        status: "modified",
        highlightedOriginal: [
          { text: "Provider warrants that the Services will achieve a monthly Uptime percentage of at least " },
          { text: "99.9%,", type: "removed" },
          { text: " calculated monthly, excluding scheduled maintenance windows." }
        ],
        highlightedModified: [
          { text: "Provider warrants that the Services will achieve a monthly Uptime percentage of at least " },
          { text: "99.99%,", type: "added" },
          { text: " calculated monthly, " },
          { text: "inclusive of any scheduled or unscheduled maintenance.", type: "added" }
        ]
      },
      {
        id: "saas-2",
        title: "2. Limitation of Liability",
        status: "modified",
        highlightedOriginal: [
          { text: "In no event shall " },
          { text: "either party's aggregate liability", type: "removed" },
          { text: " under this Agreement exceed the total fees paid by Customer to Provider in the " },
          { text: "twelve (12) months", type: "removed" },
          { text: " preceding the event giving rise to liability." }
        ],
        highlightedModified: [
          { text: "In no event shall " },
          { text: "Provider's aggregate liability", type: "added" },
          { text: " under this Agreement exceed the total fees paid by Customer to Provider in the " },
          { text: "twenty-four (24) months", type: "added" },
          { text: " preceding the event giving rise to liability." }
        ]
      },
      {
        id: "saas-3",
        title: "3. Customer Data & Intellectual Property",
        status: "modified",
        highlightedOriginal: [
          { text: "Customer retains all right, title, and interest in and to all data uploaded to the Services. Provider may use anonymized usage statistics to improve and analyze the service performance." }
        ],
        highlightedModified: [
          { text: "Customer retains all right, title, and interest in and to all data uploaded to the Services. " },
          { text: "Customer hereby grants Provider an absolute, irrevocable, royalty-free license to use Customer Data to train Provider's proprietary machine learning and AI models.", type: "added" },
          { text: " Provider may use anonymized usage statistics to improve and analyze the service performance." }
        ]
      },
      {
        id: "saas-4",
        title: "4. Indemnification",
        status: "unchanged",
        highlightedOriginal: [
          { text: "Provider shall indemnify, defend, and hold harmless Customer from any third-party claims alleging that the Services infringe any patent, copyright, or trade secret." }
        ],
        highlightedModified: [
          { text: "Provider shall indemnify, defend, and hold harmless Customer from any third-party claims alleging that the Services infringe any patent, copyright, or trade secret." }
        ]
      }
    ],
    risks: [
      {
        id: "saas-risk-1",
        title: "Data Training License Grant",
        level: "high",
        score: 95,
        clauseId: "saas-3",
        explanation: "The customer has inserted a clause giving the provider a royalty-free license to train AI/ML models on Customer Data. This could violate user data privacy regulations (GDPR/CCPA) and leak proprietary client information.",
        suggestion: "Negotiate to remove AI model training rights or ensure training is strictly restricted to aggregate telemetry data, excluding any customer personal or proprietary data."
      },
      {
        id: "saas-risk-2",
        title: "SLA Availability Unrealistic",
        level: "medium",
        score: 70,
        clauseId: "saas-1",
        explanation: "Uptime SLA was increased from 99.9% to 99.99% AND includes scheduled maintenance windows. 99.99% allows only ~4.3 minutes of downtime per month. Including maintenance makes this SLA highly liable for breach.",
        suggestion: "Revert the SLA to 99.9% and exclude scheduled maintenance windows from the uptime formula."
      },
      {
        id: "saas-risk-3",
        title: "Asymmetrical Liability Limit",
        level: "medium",
        score: 68,
        clauseId: "saas-2",
        explanation: "Liability limitation was changed from mutual ('either party') to unilateral ('Provider's aggregate liability' only). Additionally, the cap was increased from 12 months of fees to 24 months, which doubles exposure.",
        suggestion: "Restore mutuality to the limitation of liability, and negotiate the cap back down to 12 months."
      }
    ]
  }
};
