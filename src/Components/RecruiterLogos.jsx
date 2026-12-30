export function RecruiterLogoMark({ name }) {
  switch (name) {
    case 'TCS':
      return (
        <svg viewBox="0 0 140 44" className="h-9 w-auto" role="img" aria-label="TCS logo">
          <rect x="6" y="8" width="28" height="28" rx="6" fill="#1F4E9E" />
          <path d="M13 18h14M20 18v12" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
          <text x="44" y="29" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" fill="#1F4E9E" letterSpacing="1">
            tcs
          </text>
          <circle cx="88" cy="26" r="3" fill="#E31837" />
          <text x="96" y="21" fontFamily="DM Sans, sans-serif" fontSize="7" fontWeight="700" fill="#5A6275">
            TATA
          </text>
          <text x="96" y="29" fontFamily="DM Sans, sans-serif" fontSize="6.5" fontWeight="600" fill="#7A8296">
            CONSULTANCY
          </text>
        </svg>
      );

    case 'Infosys':
      return (
        <svg viewBox="0 0 140 44" className="h-9 w-auto" role="img" aria-label="Infosys logo">
          <circle cx="19" cy="22" r="11" fill="#007CC3" opacity="0.14" />
          <circle cx="19" cy="22" r="6" fill="#007CC3" />
          <path d="M19 9a13 13 0 0 1 13 13" stroke="#007CC3" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <text x="38" y="29" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="21" fontWeight="800" fill="#007CC3" letterSpacing="-0.5">
            Infosys
          </text>
        </svg>
      );

    case 'Wipro':
      return (
        <svg viewBox="0 0 140 44" className="h-9 w-auto" role="img" aria-label="Wipro logo">
          <circle cx="18" cy="22" r="11" fill="none" stroke="#3F1D72" strokeWidth="2" strokeDasharray="3 2.5" />
          <circle cx="18" cy="14" r="2.2" fill="#E42527" />
          <circle cx="25" cy="19" r="2.2" fill="#007CC3" />
          <circle cx="23" cy="28" r="2.2" fill="#86BC25" />
          <circle cx="14" cy="28" r="2.2" fill="#F59E0B" />
          <circle cx="12" cy="19" r="2.2" fill="#7500C0" />
          <text x="38" y="29" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" fill="#3F1D72" letterSpacing="-0.5">
            wipro
          </text>
        </svg>
      );

    case 'Cognizant':
      return (
        <svg viewBox="0 0 148 44" className="h-9 w-auto" role="img" aria-label="Cognizant logo">
          <polygon points="10,22 20,10 30,22 20,34" fill="#1A4CA1" />
          <polygon points="17,22 24,14 29,22 24,30" fill="#26EFE9" />
          <text x="38" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800" fill="#1A4CA1" letterSpacing="-0.3">
            cognizant
          </text>
        </svg>
      );

    case 'HCLTech':
      return (
        <svg viewBox="0 0 146 44" className="h-9 w-auto" role="img" aria-label="HCLTech logo">
          <rect x="6" y="10" width="48" height="24" rx="5" fill="#0066B3" />
          <text x="30" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800" fill="#fff" letterSpacing="0.8">
            HCL
          </text>
          <text x="61" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="19" fontWeight="700" fill="#141A33" letterSpacing="-0.3">
            Tech
          </text>
          <circle cx="112" cy="16" r="3" fill="#00B0F0" />
        </svg>
      );

    case 'Capgemini':
      return (
        <svg viewBox="0 0 150 44" className="h-9 w-auto" role="img" aria-label="Capgemini logo">
          <path d="M12 24c4-9 14-12 18-4-4 2-7 6-9 12-4-2-7-4-9-8z" fill="#0070AD" />
          <path d="M22 18c4-3 9-2 11 3-3 1-6 4-8 8" stroke="#12ABDB" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <text x="39" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="700" fill="#0070AD" letterSpacing="-0.2">
            Capgemini
          </text>
        </svg>
      );

    case 'Zoho':
      return (
        <svg viewBox="0 0 132 44" className="h-9 w-auto" role="img" aria-label="Zoho logo">
          <rect x="8" y="11" width="24" height="22" rx="4" fill="#E42527" transform="rotate(-8 20 22)" />
          <text x="20" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill="#fff">
            Z
          </text>
          <rect x="35" y="11" width="24" height="22" rx="4" fill="#00A651" transform="rotate(6 47 22)" />
          <text x="47" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill="#fff">
            O
          </text>
          <rect x="62" y="11" width="24" height="22" rx="4" fill="#0078D7" transform="rotate(-5 74 22)" />
          <text x="74" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill="#fff">
            H
          </text>
          <rect x="89" y="11" width="24" height="22" rx="4" fill="#F9B200" transform="rotate(7 101 22)" />
          <text x="101" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill="#fff">
            O
          </text>
        </svg>
      );

    case 'Accenture':
      return (
        <svg viewBox="0 0 144 44" className="h-9 w-auto" role="img" aria-label="Accenture logo">
          <path d="M58 9l10 4-10 4" stroke="#A100FF" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="72" y="31" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="20" fontWeight="800" fill="#141A33" letterSpacing="-0.5">
            accenture
          </text>
        </svg>
      );

    case 'Tech Mahindra':
      return (
        <svg viewBox="0 0 154 44" className="h-9 w-auto" role="img" aria-label="Tech Mahindra logo">
          <path d="M10 12h18v5h-6.5v16h-5V17H10v-5z" fill="#C41230" />
          <text x="34" y="21" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800" fill="#141A33">
            Tech
          </text>
          <text x="34" y="34" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="800" fill="#C41230">
            Mahindra
          </text>
        </svg>
      );

    case 'IBM':
      return (
        <svg viewBox="0 0 116 44" className="h-9 w-auto" role="img" aria-label="IBM logo">
          <text x="58" y="31" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="28" fontWeight="900" fill="#0F62FE" letterSpacing="3">
            IBM
          </text>
          <line x1="16" y1="16" x2="100" y2="16" stroke="#fff" strokeWidth="1.4" />
          <line x1="16" y1="21" x2="100" y2="21" stroke="#fff" strokeWidth="1.4" />
          <line x1="16" y1="26" x2="100" y2="26" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );

    case 'Deloitte':
      return (
        <svg viewBox="0 0 144 44" className="h-9 w-auto" role="img" aria-label="Deloitte logo">
          <text x="64" y="30" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="23" fontWeight="800" fill="#141A33" letterSpacing="-0.5">
            Deloitte
          </text>
          <circle cx="114" cy="27" r="4.2" fill="#86BC25" />
        </svg>
      );

    case 'LTIMindtree':
      return (
        <svg viewBox="0 0 156 44" className="h-9 w-auto" role="img" aria-label="LTIMindtree logo">
          <circle cx="19" cy="22" r="10" fill="none" stroke="#002F6C" strokeWidth="3.2" />
          <path d="M19 12v10h10" stroke="#F36E21" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="36" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" fill="#002F6C" letterSpacing="-0.3">
            LTIMindtree
          </text>
        </svg>
      );

    case 'HDFC Bank':
      return (
        <svg viewBox="0 0 150 44" className="h-9 w-auto" role="img" aria-label="HDFC Bank logo">
          <rect x="6" y="10" width="24" height="24" fill="#ED1C24" />
          <rect x="11" y="15" width="14" height="14" fill="#fff" />
          <rect x="14.5" y="18.5" width="7" height="7" fill="#004C8F" />
          <line x1="18" y1="10" x2="18" y2="15" stroke="#fff" strokeWidth="2.5" />
          <line x1="18" y1="29" x2="18" y2="34" stroke="#fff" strokeWidth="2.5" />
          <line x1="6" y1="22" x2="11" y2="22" stroke="#fff" strokeWidth="2.5" />
          <line x1="25" y1="22" x2="30" y2="22" stroke="#fff" strokeWidth="2.5" />
          <text x="38" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" fill="#004C8F">
            HDFC BANK
          </text>
        </svg>
      );

    case 'ICICI Bank':
      return (
        <svg viewBox="0 0 150 44" className="h-9 w-auto" role="img" aria-label="ICICI Bank logo">
          <circle cx="19" cy="22" r="11" fill="#F37021" />
          <text x="19" y="27" textAnchor="middle" fontFamily="Georgia, serif" fontSize="15" fontWeight="700" fontStyle="italic" fill="#fff">
            i
          </text>
          <text x="37" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill="#B02A30">
            ICICI Bank
          </text>
        </svg>
      );

    case 'Axis Bank':
      return (
        <svg viewBox="0 0 144 44" className="h-9 w-auto" role="img" aria-label="Axis Bank logo">
          <path d="M10 31L20 11l10 20h-6l-4-8-4 8h-6z" fill="#97144D" />
          <path d="M18 19l4 8h8L20 11z" fill="#C41664" />
          <text x="37" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="17" fontWeight="800" fill="#97144D">
            AXIS BANK
          </text>
        </svg>
      );

    case 'Kotak Mahindra':
      return (
        <svg viewBox="0 0 156 44" className="h-9 w-auto" role="img" aria-label="Kotak Mahindra logo">
          <circle cx="19" cy="22" r="11" fill="#003874" />
          <path d="M11 22c0-4 3.5-7 8-7s8 3 8 7-3.5 7-8 7" stroke="#ED1C24" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="19" cy="22" r="3" fill="#fff" />
          <text x="37" y="22" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="800" fill="#ED1C24">
            kotak
          </text>
          <text x="37" y="33" fontFamily="DM Sans, sans-serif" fontSize="9.5" fontWeight="700" fill="#003874">
            Mahindra Bank
          </text>
        </svg>
      );

    case 'Federal Bank':
      return (
        <svg viewBox="0 0 154 44" className="h-9 w-auto" role="img" aria-label="Federal Bank logo">
          <rect x="6" y="10" width="24" height="24" rx="4" fill="#004B8D" />
          <rect x="6" y="26" width="24" height="8" rx="0" fill="#FDB913" />
          <text x="18" y="23" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800" fill="#fff">
            F
          </text>
          <text x="37" y="23" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13.5" fontWeight="800" fill="#004B8D">
            FEDERAL
          </text>
          <text x="37" y="33" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill="#D49A00" letterSpacing="1.2">
            BANK
          </text>
        </svg>
      );

    case 'Sutherland':
      return (
        <svg viewBox="0 0 152 44" className="h-9 w-auto" role="img" aria-label="Sutherland logo">
          <path d="M10 15l10 14 10-14" stroke="#D81B60" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="37" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800" fill="#141A33" letterSpacing="0.4">
            SUTHERLAND
          </text>
        </svg>
      );

    case 'Amazon':
      return (
        <svg viewBox="0 0 136 44" className="h-9 w-auto" role="img" aria-label="Amazon logo">
          <text x="68" y="26" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="800" fill="#141A33" letterSpacing="-0.6">
            amazon
          </text>
          <path d="M36 31c18 8 46 8 64-1" stroke="#FF9900" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M95 29l6 1-3 5" stroke="#FF9900" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Flipkart':
      return (
        <svg viewBox="0 0 140 44" className="h-9 w-auto" role="img" aria-label="Flipkart logo">
          <rect x="8" y="10" width="24" height="24" rx="5" fill="#F8E831" />
          <path d="M16 29v-11h9M16 23h7" stroke="#2874F0" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="40" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="19" fontWeight="800" fontStyle="italic" fill="#2874F0">
            Flipkart
          </text>
        </svg>
      );

    case 'TVS Group':
      return (
        <svg viewBox="0 0 144 44" className="h-9 w-auto" role="img" aria-label="TVS Group logo">
          <rect x="6" y="11" width="52" height="22" rx="4" fill="#003B71" />
          <text x="32" y="28" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="900" fill="#fff" letterSpacing="1.5">
            TVS
          </text>
          <text x="66" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="700" fill="#E31837">
            GROUP
          </text>
        </svg>
      );

    case 'L&T':
      return (
        <svg viewBox="0 0 144 44" className="h-9 w-auto" role="img" aria-label="L&T logo">
          <circle cx="22" cy="22" r="13" fill="none" stroke="#004990" strokeWidth="3" />
          <text x="22" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="900" fill="#004990">
            L&amp;T
          </text>
          <text x="42" y="21" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800" fill="#004990">
            LARSEN &amp;
          </text>
          <text x="42" y="33" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800" fill="#141A33">
            TOUBRO
          </text>
        </svg>
      );

    case 'Bosch':
      return (
        <svg viewBox="0 0 142 44" className="h-9 w-auto" role="img" aria-label="Bosch logo">
          <circle cx="20" cy="22" r="11" fill="none" stroke="#6E7285" strokeWidth="2.5" />
          <rect x="14" y="16" width="12" height="12" rx="6" fill="none" stroke="#6E7285" strokeWidth="2" />
          <line x1="16" y1="16" x2="16" y2="28" stroke="#6E7285" strokeWidth="2" />
          <line x1="24" y1="16" x2="24" y2="28" stroke="#6E7285" strokeWidth="2" />
          <text x="38" y="29" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="22" fontWeight="900" fill="#EA0016" letterSpacing="0.6">
            BOSCH
          </text>
        </svg>
      );

    case 'Ashok Leyland':
      return (
        <svg viewBox="0 0 158 44" className="h-9 w-auto" role="img" aria-label="Ashok Leyland logo">
          <rect x="6" y="12" width="24" height="20" rx="3" fill="#005696" />
          <path d="M11 27l7-10 7 10M13.5 23.5h9" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="37" y="21" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800" fill="#005696">
            ASHOK
          </text>
          <text x="37" y="33" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800" fill="#141A33">
            LEYLAND
          </text>
        </svg>
      );

    default:
      return (
        <span className="font-display text-sm font-bold text-navy">{name}</span>
      );
  }
}
