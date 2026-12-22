export type LearningTopic = {
  id: string;
  icon: string;
  title: string;
  desc: string;
  tip: string;
  lesson: {
    problem: string;
    diagram: string[];
    sections: {
      heading: string;
      points: string[];
    }[];
    scenario: {
      prompt: string;
      response: string;
    };
    source?: {
      label: string;
      url: string;
    };
    youtubeVideoUrl: string;
  };
};

export const topics: LearningTopic[] = [
  {
    id: "phishing",
    icon: "🎣",
    title: "Phishing Attacks",
    desc:
      "Recognise fake emails, messages and websites designed to steal your information.",
    tip:
      "Check the sender, inspect links carefully, and never share passwords through messages.",
    lesson: {
      problem:
        "Phishing uses convincing messages and lookalike pages to trick people into sharing credentials, payment details, or downloading harmful files.",
      diagram: [
        "Unexpected message creates urgency",
        "Link opens a lookalike page",
        "Victim enters credentials",
        "Scammer attempts account access",
      ],
      sections: [
        {
          heading: "How phishing works",
          points: [
            "A scammer impersonates a service, employer, delivery company, or person you trust.",
            "The message may lead to a convincing fake sign-in page, a harmful download, or a request to pay.",
            "A familiar logo or a secure connection does not prove that the sender or website is genuine.",
          ],
        },
        {
          heading: "Warning signs to check",
          points: [
            "Unexpected requests to confirm a password, payment details, or account access.",
            "Pressure to act immediately, threats that an account will close, or prizes you did not enter to win.",
            "A sender address or website domain that differs slightly from the organisation’s real one.",
          ],
        },
        {
          heading: "A safer response",
          points: [
            "Do not use the message link. Open the official app or type a known website address yourself.",
            "Contact the organisation using details from its official website, not the message.",
            "If you entered a password, change it through the real service, secure reused passwords, and review active sessions.",
          ],
        },
      ],
      scenario: {
        prompt:
          "A text says a parcel is held and asks you to pay a small fee through a link.",
        response:
          "Check delivery status in the courier’s official app or website. Do not enter card details on the linked page.",
      },
      youtubeVideoUrl: "https://youtu.be/XBkzBrXlle0?si=pxCPaaFASyTmhP7-",
    },
  },
  {
    id: "digital-arrest",
    icon: "🚨",
    title: "Digital Arrest Scams",
    desc:
      "Understand fake police and government calls that use fear to demand money.",
    tip:
      "No legitimate police officer can digitally arrest you or demand money over a video call.",
    lesson: {
      problem:
        "Scammers impersonate authorities, invent an urgent case, and use fear or isolation to pressure victims into transferring money or revealing private information.",
      diagram: [
        "Caller impersonates an authority",
        "Threats create fear and isolation",
        "Caller demands money or access",
        "Victim loses money or data",
      ],
      sections: [
        {
          heading: "How the scam works",
          points: [
            "A caller impersonates police, a court, or another authority and invents an urgent case against you.",
            "They may use staged video calls, fake documents, or personal details to make the story feel real.",
            "The caller tries to isolate you and keep you on the phone while demanding money or private information.",
          ],
        },
        {
          heading: "Warning signs to check",
          points: [
            "Threats of immediate arrest, secrecy, or instructions not to speak with family or a lawyer.",
            "Demands to transfer money, scan a QR code, install an app, or share an OTP to “prove” your innocence.",
            "Claims that a video call, uniform, caller ID, or document image is proof of official authority.",
          ],
        },
        {
          heading: "A safer response",
          points: [
            "End the call. Do not transfer money, share codes, install software, or follow screen-sharing instructions.",
            "Verify any claim independently using contact details from the agency’s official website.",
            "Tell someone you trust. If money was sent, contact your bank and call India’s cyber-fraud helpline 1930 promptly.",
          ],
        },
      ],
      scenario: {
        prompt:
          "A caller says you are under investigation and must stay on a video call while moving savings to a “safe account.”",
        response:
          "Treat the demand as a scam warning. End the call, contact your bank using its official number, and verify with the relevant agency independently.",
      },
      source: {
        label: "National Cyber Crime Reporting Portal",
        url: "https://cybercrime.gov.in/",
      },
      youtubeVideoUrl: "https://www.youtube.com/watch?v=mSHSFMLHpZs",
    },
  },
  {
    id: "malicious-apps",
    icon: "📱",
    title: "Malicious Applications",
    desc:
      "Learn how harmful apps can steal data or secretly access your device.",
    tip:
      "Install apps only from trusted stores and review permissions before granting access.",
    lesson: {
      problem:
        "A fake or compromised app can request unnecessary access, collect private information, or expose accounts and devices to misuse.",
      diagram: [
        "Fake app is shared or installed",
        "App requests broad permissions",
        "Private data or device access is exposed",
        "Accounts or payments may be misused",
      ],
      sections: [
        {
          heading: "How risky apps get installed",
          points: [
            "A fake or repackaged app may arrive through a link, an unofficial app store, or a sideloaded installation file.",
            "Some harmful apps imitate banking, support, or utility tools to persuade people to install them.",
            "An app-store listing is not a guarantee: check the developer, reviews, update history, and whether the app is necessary.",
          ],
        },
        {
          heading: "Permissions worth questioning",
          points: [
            "Ask whether access to contacts, SMS, microphone, location, or accessibility features is needed for the app’s purpose.",
            "Be especially cautious when an unexpected app requests accessibility access, device control, or permission to read messages.",
            "Permission names and menus vary by device; review them in your phone’s settings and revoke access you do not need.",
          ],
        },
        {
          heading: "A safer response",
          points: [
            "Install from your device’s official store and keep the operating system and apps updated.",
            "If an app behaves suspiciously, revoke its permissions and uninstall it; avoid entering credentials while it is installed.",
            "If you shared banking details or granted remote access, contact your bank through its official channel and change passwords from a trusted device.",
          ],
        },
      ],
      scenario: {
        prompt:
          "A person claiming to be support sends an app file and asks you to grant accessibility access.",
        response:
          "Do not install the file or grant access. Contact the company through its official app or website instead.",
      },
      youtubeVideoUrl: "https://www.youtube.com/watch?v=inWWhr5tnEA",
    },
  },
  {
    id: "otp-scams",
    icon: "🔐",
    title: "OTP Scams",
    desc:
      "Understand how criminals trick people into revealing one-time passwords.",
    tip: "Never share your OTP, PIN or verification code with anyone.",
    lesson: {
      problem:
        "A one-time code can authorise account access or a transaction, so scammers try to persuade people to reveal or approve it.",
      diagram: [
        "A code is sent to the victim",
        "Scammer invents a reason to ask for it",
        "Victim shares or approves the code",
        "Scammer accesses the account",
      ],
      sections: [
        {
          heading: "What an OTP can do",
          points: [
            "A one-time password or verification code can approve a sign-in, password reset, or transaction.",
            "Scammers may pretend to be bank staff, delivery agents, employers, or people you know to obtain it.",
            "A genuine-looking explanation does not change what the code authorises.",
          ],
        },
        {
          heading: "Warning signs to check",
          points: [
            "You receive a code you did not request, followed by a call asking you to read it aloud.",
            "Someone says a code is needed to cancel a transaction, receive money, verify your identity, or stop an arrest.",
            "A caller asks you to forward a message, share your screen, or approve a notification.",
          ],
        },
        {
          heading: "A safer response",
          points: [
            "Never share a code, PIN, password, or recovery code with another person, including someone claiming to be support.",
            "Do not approve an unexpected sign-in or payment prompt. Go directly to the service’s official app to check your account.",
            "If you shared a code, secure the affected account immediately and contact the provider or bank using official contact details.",
          ],
        },
      ],
      scenario: {
        prompt:
          "A caller says they need the OTP sent to your phone to cancel a payment you never made.",
        response:
          "Do not read out or forward the code. End the call and check your account directly through the official app or website.",
      },
      youtubeVideoUrl: "https://www.youtube.com/watch?v=LbY_fPQdUwk",
    },
  },
  {
    id: "upi-payment-scams",
    icon: "💳",
    title: "UPI & Payment Scams",
    desc:
      "Stay alert to fake payment requests, QR code tricks and fraudulent transactions.",
    tip: "You do not need to enter your UPI PIN to receive money.",
    lesson: {
      problem:
        "Fraudsters disguise payment requests as refunds or incoming money and rely on people approving a payment without checking its direction, recipient, or amount.",
      diagram: [
        "Scammer claims money is due",
        "Victim scans a code or accepts a request",
        "Victim enters PIN to approve payment",
        "Money is sent to the scammer",
      ],
      sections: [
        {
          heading: "Understand the payment flow",
          points: [
            "A UPI PIN is used to authorise a payment from your account; entering it is not a step for receiving money.",
            "Scanning a QR code and approving the request can initiate a payment. Read the amount and payee shown in your app.",
            "A screenshot or message claiming a payment was made is not proof that money reached your account.",
          ],
        },
        {
          heading: "Common tricks",
          points: [
            "A fraudster sends a collect request and describes it as a refund or money you need to receive.",
            "A buyer sends a fake payment screenshot or asks you to scan a code to get paid.",
            "A caller asks for your UPI PIN, OTP, screen sharing, or remote-access app to “fix” a payment.",
          ],
        },
        {
          heading: "A safer response",
          points: [
            "Check the payee name and amount on the confirmation screen before entering your PIN.",
            "Decline unexpected collect requests. Confirm incoming funds in your own bank or payment app.",
            "For an unauthorised transfer, report it to your bank immediately and call 1930 in India as soon as possible.",
          ],
        },
      ],
      scenario: {
        prompt:
          "A buyer says they sent money and asks you to scan a QR code and enter your PIN to receive it.",
        response:
          "Do not scan the code or enter your PIN. Check your balance and transaction history in your own payment app.",
      },
      source: {
        label: "National Cyber Crime Reporting Portal",
        url: "https://cybercrime.gov.in/",
      },
      youtubeVideoUrl: "https://www.youtube.com/watch?v=CBKnBZ3KSdc",
    },
  },
  {
    id: "fake-jobs",
    icon: "💼",
    title: "Fake Job Scams",
    desc:
      "Spot fraudulent job offers that ask for registration or interview fees.",
    tip: "Research the company and never pay someone to guarantee you a job.",
    lesson: {
      problem:
        "Fake recruiters exploit the search for work to collect fees, personal documents, or banking details using fabricated vacancies and offers.",
      diagram: [
        "A copied job offer attracts applicants",
        "Fake recruiter builds trust",
        "Applicant is asked for fees or documents",
        "Money or identity information is misused",
      ],
      sections: [
        {
          heading: "How fake offers work",
          points: [
            "Scammers copy real company names or create convincing recruiter profiles and job advertisements.",
            "An offer may arrive without a real interview, with unusually high pay, or with a promise of guaranteed placement.",
            "The scammer may ask for a registration, equipment, training, or background-check payment through an unusual channel.",
          ],
        },
        {
          heading: "Check before you apply",
          points: [
            "Find the vacancy on the employer’s official careers page and verify the recruiter through a company contact you locate yourself.",
            "Check the email domain and role details; a profile photo or branded document can be copied.",
            "Do not send identity documents, bank details, or account passwords until you have verified who is requesting them and why.",
          ],
        },
        {
          heading: "A safer response",
          points: [
            "Pause before paying any fee tied to an offer. Independently confirm whether the employer and process are genuine.",
            "Avoid depositing a cheque and sending part of the money elsewhere; the original payment may later be reversed.",
            "If you shared financial information or sent money, contact your bank and report the incident through official channels.",
          ],
        },
      ],
      scenario: {
        prompt:
          "A recruiter offers a remote job without an interview and asks for a refundable onboarding fee today.",
        response:
          "Do not pay under pressure. Verify the vacancy and recruiter using contact details on the employer’s official website.",
      },
      youtubeVideoUrl: "https://www.youtube.com/watch?v=jBlEFELn8YA",
    },
  },
  {
    id: "investment-scams",
    icon: "📈",
    title: "Investment Scams",
    desc:
      "Recognise unrealistic returns, fake trading platforms and fraudulent schemes.",
    tip: "Be suspicious of guaranteed profits and verify investment platforms.",
    lesson: {
      problem:
        "Scammers use false promises, fabricated returns, and pressure to persuade people to send money to an unverified person or platform.",
      diagram: [
        "A high-return promise attracts interest",
        "Fake proof creates confidence",
        "Victim deposits funds under pressure",
        "Withdrawals are blocked or funds disappear",
      ],
      sections: [
        {
          heading: "Why the pitch can be convincing",
          points: [
            "Scammers use fake dashboards, fabricated testimonials, or group chats that appear to show successful investors.",
            "A small early withdrawal may be allowed to build trust before larger deposits are requested.",
            "High returns always involve risk; claims of guaranteed or risk-free profit deserve careful scrutiny.",
          ],
        },
        {
          heading: "Warning signs to check",
          points: [
            "Pressure to invest quickly, keep the offer secret, or recruit friends to unlock returns.",
            "Requests to transfer money to a personal account, unfamiliar wallet, or changing payment destination.",
            "New “tax,” “unlocking,” or withdrawal fees demanded after you try to take your money out.",
          ],
        },
        {
          heading: "A safer response",
          points: [
            "Do not rely on screenshots, social-media endorsements, or a platform’s own claims as proof.",
            "Verify the firm and the person offering the investment through the relevant financial regulator’s official resources.",
            "Take time to understand the product and its risks; seek independent advice before sending money.",
          ],
        },
      ],
      scenario: {
        prompt:
          "An online group promises fixed daily profits if you transfer money before midnight.",
        response:
          "Do not rush or transfer funds. Verify the firm independently and treat guaranteed returns plus urgency as serious warning signs.",
      },
      youtubeVideoUrl: "https://youtu.be/k-r9fB7mt_c?si=MqnspFKQYdbJ881n",
    },
  },
  {
    id: "social-engineering",
    icon: "🧠",
    title: "Social Engineering",
    desc: "Understand how scammers manipulate trust, urgency and emotions.",
    tip:
      "Pause before acting on urgent requests, even when they appear to come from someone you know.",
    lesson: {
      problem:
        "Social engineering manipulates trust, fear, or urgency to make someone reveal information, grant access, or send money before verifying the request.",
      diagram: [
        "Scammer impersonates a trusted person",
        "Urgency or secrecy discourages checking",
        "Victim follows the request",
        "Information, access, or money is lost",
      ],
      sections: [
        {
          heading: "The psychology behind the trick",
          points: [
            "Social engineering uses persuasion rather than a technical attack to get people to reveal information or take an action.",
            "Scammers may exploit authority, fear, curiosity, sympathy, urgency, or a desire to help.",
            "They can impersonate a colleague or relative using a compromised account, copied voice, or spoofed caller ID.",
          ],
        },
        {
          heading: "Slow the conversation down",
          points: [
            "Be cautious when asked for secrecy, an immediate transfer, a password, an OTP, or access to your device.",
            "Caller ID, profile pictures, familiar writing style, and voice alone do not verify identity.",
            "A real emergency can withstand a short pause to confirm the request safely.",
          ],
        },
        {
          heading: "Verify independently",
          points: [
            "Contact the person using a saved number or another channel you already trust, not a number supplied in the request.",
            "Agree on a family or team verification phrase for urgent requests, and keep it private.",
            "If you have already acted, tell the affected person or organisation and secure the account or payment promptly.",
          ],
        },
      ],
      scenario: {
        prompt:
          "A message from your manager’s account asks you to buy gift cards and send the codes in confidence.",
        response:
          "Contact your manager using a known work number or channel. Do not buy the cards or send codes until the request is verified.",
      },
      youtubeVideoUrl: "https://www.youtube.com/watch?v=t-zBBvaMqwk",
    },
  },
];
