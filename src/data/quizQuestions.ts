import type {
  BasicQuizQuestion,
  QuizQuestion,
  QuizStory,
  QuizTopic,
  QuizTopicId,
  QuizVerification,
  StoryChoice,
  StoryEnding,
  StoryQuestionNode,
} from '../types/quiz';

export const quizTopics: QuizTopic[] = [
  {
    id: 'phishing',
    title: 'Phishing Attacks',
    description: 'Recognise suspicious messages, links and websites.',
    icon: '🎣',
  },
  {
    id: 'digital-arrest',
    title: 'Digital Arrest Scams',
    description: 'Respond safely to threats made over calls or video chats.',
    icon: '🚨',
  },
  {
    id: 'malicious-apps',
    title: 'Malicious Applications',
    description: 'Check app sources, permissions and unexpected behaviour.',
    icon: '📱',
  },
  {
    id: 'otp-scams',
    title: 'OTP Scams',
    description: 'Protect one-time passwords and verification codes.',
    icon: '🔐',
  },
  {
    id: 'upi-payment-scams',
    title: 'UPI & Payment Scams',
    description: 'Spot fake payment requests, QR tricks and transaction fraud.',
    icon: '💳',
  },
  {
    id: 'fake-jobs',
    title: 'Fake Job Scams',
    description: 'Check suspicious offers, recruiters and fee requests.',
    icon: '💼',
  },
  {
    id: 'investment-scams',
    title: 'Investment Scams',
    description: 'Question guaranteed returns and verify investment offers.',
    icon: '📈',
  },
  {
    id: 'social-engineering',
    title: 'Social Engineering',
    description: 'Recognise manipulation, urgency and impersonation.',
    icon: '🧠',
  },
  {
    id: 'account-security',
    title: 'Account Security',
    description: 'Build safer habits for passwords and sign-in protection.',
    icon: '🛡️',
  },
];

type BasicEntry = [
  id: string,
  prompt: string,
  options: [string, string, string],
  answer: number,
  explain: string,
];

const MANUAL_ATTESTATION = {
  reviewer: 'Content owner manual attestation',
  method: 'manual-attestation',
  sources: [],
} satisfies QuizVerification;

function makeBasic(
  topicId: QuizTopicId,
  entries: BasicEntry[],
  reviewedCount = 0,
): BasicQuizQuestion[] {
  // Only the reviewed prefix is verified; appended questions stay drafts.
  return entries.map(([id, prompt, options, answer, explain], index) => {
    const content = {
      id,
      topicId,
      prompt,
      options: [...options],
      answer,
      explain,
      kind: 'basic' as const,
    };

    return index < reviewedCount
      ? { ...content, status: 'verified' as const, verification: MANUAL_ATTESTATION }
      : { ...content, status: 'draft' as const };
  });
}

const phishingCore: BasicEntry[] = [
  [
    'phish-01',
    'An unexpected email asks you to confirm an account password by following a link. What is safest?',
    [
      'Open the link',
      'Verify through the official app or typed address',
      'Reply with the password',
    ],
    1,
    'Use the service through a trusted bookmark or app instead of an emailed link.',
  ],
  [
    'phish-02',
    'A login page in an email looks slightly different from the normal one. What should you do?',
    [
      'Enter details quickly',
      'Check the address and access the site independently',
      'Save the page password',
    ],
    1,
    'A familiar appearance does not prove an address is legitimate.',
  ],
  [
    'phish-03',
    'A message says a package cannot be delivered and asks for a fee. What is cautious?',
    [
      'Pay through the attachment',
      'Verify the shipment using the carrier’s official channel',
      'Share card details',
    ],
    1,
    'Unexpected delivery demands can be used to collect payment or personal data.',
  ],
  [
    'phish-04',
    'A message requests remote access to fix a problem you did not report. What should you do?',
    [
      'Install it for convenience',
      'Decline and contact support through a trusted number',
      'Share a screen continuously',
    ],
    1,
    'Unrequested remote access can expose accounts and files.',
  ],
  [
    'phish-05',
    'An invoice arrives from a supplier with new bank details. What is the safest step?',
    [
      'Pay the new account',
      'Confirm the change through a previously known contact',
      'Forward it to everyone',
    ],
    1,
    'Payment-change requests should be independently verified.',
  ],
  [
    'phish-06',
    'A shortened link hides its destination. What is the best practice?',
    [
      'Always open it',
      'Avoid it or verify the source through an independent route',
      'Post it publicly',
    ],
    1,
    'Unknown shortened links are difficult to assess at a glance.',
  ],
  [
    'phish-07',
    'An email claims a reward was waiting but requires payment details. What is likely?',
    [
      'It is a special prize',
      'It may be a scam collecting financial information',
      'It is always legitimate',
    ],
    1,
    'Unexpected prizes rarely require sensitive payment details upfront.',
  ],
  [
    'phish-08',
    'A website asks for a one-time password as part of a normal login. What should you do?',
    [
      'Share only if the page looks secure',
      'Only enter it in a request you initiated',
      'Send it to the support chat',
    ],
    1,
    'A call or page should not request a password or code you did not expect.',
  ],
  [
    'phish-09',
    'An attachment ends in an unusual executable format. How should you respond?',
    ['Open it immediately', 'Do not open and verify it with the sender', 'Disable antivirus first'],
    1,
    'Unexpected executable attachments can install harmful software.',
  ],
  [
    'phish-10',
    'A colleague asks you to change a password over chat urgently. What is best?',
    [
      'Do it without checking',
      'Verify privately through a trusted channel',
      'Share the old and new password',
    ],
    1,
    'Urgency and private chat are useful signals to verify the identity independently.',
  ],
  [
    'phish-11',
    'A browser warning says a site certificate is invalid. What should you do?',
    ['Proceed anyway', 'Leave and use the service’s official address', 'Download the certificate'],
    1,
    'Certificate warnings can indicate a misconfigured or unsafe site.',
  ],
  [
    'phish-12',
    'A message uses your name and exact account details. What does this suggest?',
    [
      'It proves legitimacy',
      'It may be impersonation using available information',
      'It requires immediate payment',
    ],
    1,
    'Personal details can be collected publicly or through previous breaches.',
  ],
  [
    'phish-13',
    'A “refund” page asks you to enter card and PIN details. What is safest?',
    [
      'Proceed if it looks official',
      'Leave and contact the issuer through official channels',
      'Enter a fake card first',
    ],
    1,
    'A refund does not require your card PIN or unrelated account security details.',
  ],
  [
    'phish-14',
    'Which sign most often indicates a phishing attempt?',
    [
      'Only a clear message',
      'Unusual urgency, pressure or mismatched links',
      'A short subject line',
    ],
    1,
    'Pressure and mismatched destinations are common warning signs.',
  ],
  [
    'phish-15',
    'You receive a fake file-sharing invitation. What should you check?',
    ['Its sender and sharing domain', 'Whether it has a large size', 'Whether it arrived at night'],
    0,
    'Verify the sender and domain through an independent source.',
  ],
  [
    'phish-16',
    'A social media account messages you after an account compromise. What is safest?',
    [
      'Trust it because it is a friend',
      'Verify through a known phone or in-person channel',
      'Send identity documents',
    ],
    1,
    'Compromised accounts can send convincing messages.',
  ],
  [
    'phish-17',
    'A login alert tells you to disable security to “verify” the device. What do you do?',
    ['Disable it', 'Keep protection on and review security settings', 'Email the alert back'],
    1,
    'Legitimate providers do not require reducing account security.',
  ],
  [
    'phish-18',
    'An unknown sender asks for approval of an account-sign-in prompt. What should you do?',
    ['Approve it', 'Deny it and review active sessions', 'Forward it to support'],
    1,
    'Unexpected sign-in prompts may indicate that your credentials are being tried.',
  ],
  [
    'phish-19',
    'A document prompts you to enable macros. Why be cautious?',
    ['Macros can run unwanted code', 'Macros always improve fonts', 'Macros verify the author'],
    0,
    'Unexpected macro prompts can enable harmful content.',
  ],
  [
    'phish-20',
    'A support chat asks you to install a specific “viewer” app. What is safest?',
    ['Install it', 'Decline and seek support through the official site', 'Share your screen'],
    1,
    'Support should be available through official, independently verified channels.',
  ],
  [
    'phish-21',
    'A page asks for your password and a later verification code. What should you do?',
    [
      'Complete it if it is familiar',
      'Stop and review the request independently',
      'Give the password only',
    ],
    1,
    'Requests combining a password and code can allow account takeover.',
  ],
  [
    'phish-22',
    'You hover over a button and see a different destination than the label. What does this indicate?',
    ['The page is faster', 'The link may be deceptive', 'The address is more secure'],
    1,
    'The displayed destination is a key part of checking a link.',
  ],
  [
    'phish-23',
    'A message says your account will close today unless you act. What is safest?',
    [
      'Act immediately',
      'Pause and access the account through an official route',
      'Send money to reserve it',
    ],
    1,
    'Artificial deadlines are a common pressure tactic.',
  ],
  [
    'phish-24',
    'A QR code in an email asks you to log in. What should you do?',
    [
      'Scan and enter credentials',
      'Use the official app or website instead',
      'Share the QR with others',
    ],
    1,
    'QR codes can hide destinations or lead to deceptive login pages.',
  ],
  [
    'phish-25',
    'What should you do after entering details on a suspicious site?',
    [
      'Ignore it',
      'Change credentials and review account activity',
      'Use the same password elsewhere',
    ],
    1,
    'Promptly securing the account limits possible misuse.',
  ],
  [
    'phish-26',
    'A message includes a “voice note” that requires a download. What is safest?',
    [
      'Download immediately',
      'Verify through the sender on another channel',
      'Reply with personal data',
    ],
    1,
    'Unexpected downloads can contain harmful files.',
  ],
  [
    'phish-27',
    'Which email detail deserves verification?',
    ['Mismatched sender domain', 'A normal greeting', 'Long spacing'],
    0,
    'Small differences in domains can indicate impersonation.',
  ],
  [
    'phish-28',
    'A charity appeal arrives through an unfamiliar social account. What is prudent?',
    [
      'Send now',
      'Verify the charity through an established official channel',
      'Share payment credentials',
    ],
    1,
    'Impostor charities can exploit emotion and urgency.',
  ],
  [
    'phish-29',
    'A login page opens from a search advertisement. What is safest?',
    ['Use the ad', 'Visit the known address directly', 'Enter your password to test it'],
    1,
    'Ads can imitate legitimate services or lead to cloned pages.',
  ],
  [
    'phish-30',
    'A message claims your social media post was reported. What should you do?',
    [
      'Tap the appeal link',
      'Review reports through the platform’s official app',
      'Upload identity details',
    ],
    1,
    'Use the platform itself rather than an external appeal link.',
  ],
  [
    'phish-31',
    'An unknown sender asks you to confirm an address by replying. What is cautious?',
    ['Reply with full address', 'Verify by another trusted method', 'Add them to a secure list'],
    1,
    'Avoid sending personal details unless the request is independently confirmed.',
  ],
  [
    'phish-32',
    'A file appears to come from someone you know but has a new extension. What should you do?',
    ['Open it', 'Ask the person through another channel', 'Forward it to family'],
    1,
    'Unexpected file extensions or wording can mean a compromised account.',
  ],
];

const phishingFill: BasicEntry[] = [
  [
    'phish-unknown-link-existing',
    'You receive a suspicious link from an unknown number. What is safest?',
    ['Click it to check', 'Forward it to friends', 'Avoid opening it and verify the sender'],
    2,
    'Unknown links can lead to phishing websites or malicious downloads.',
  ],
  [
    'phish-fill-02',
    'A stranger sends a “safe account verification” link. What should you do?',
    ['Open it', 'Ignore and verify through the service itself', 'Send them a screenshot'],
    1,
    'Account verification should happen through trusted, direct channels.',
  ],
  [
    'phish-fill-03',
    'Which is safest for checking a message’s claimed company?',
    ['The link in the message', 'An address obtained independently', 'A reply to the message'],
    1,
    'Independent lookup avoids following a possibly deceptive destination.',
  ],
  [
    'phish-fill-04',
    'A message requests your username and security answer. What is best?',
    ['Share both', 'Do not share unless you initiated a trusted process', 'Post them privately'],
    1,
    'Security answers are sensitive and should not be disclosed through messages.',
  ],
  [
    'phish-fill-05',
    'An unexpected download begins after visiting a link. What should you do?',
    ['Install it to see why', 'Cancel and run a trusted security scan', 'Forward it'],
    1,
    'Stop unexpected downloads and check the device safely.',
  ],
  [
    'phish-fill-06',
    'A message asks you to confirm a purchase you do not recognise. What is safest?',
    [
      'Ignore it',
      'Check official transaction records and support channels',
      'Approve the cancellation',
    ],
    1,
    'Use known account records rather than links in an unexpected message.',
  ],
  [
    'phish-fill-07',
    'Which action is safest after a likely phishing click?',
    [
      'No action',
      'Disconnect if instructed, change exposed credentials and review activity',
      'Delete the message only',
    ],
    1,
    'A prompt response helps limit follow-on account or device risk.',
  ],
  [
    'phish-fill-08',
    'A suspicious email reaches your work account. How can you alert your organization safely?',
    [
      'Reply to the sender',
      'Use your organization’s known reporting process',
      'Forward the link to coworkers',
    ],
    1,
    'Use a trusted reporting route instead of replying or spreading a suspicious link.',
  ],
];

const digitalArrestQuestions: BasicEntry[] = [
  [
    'digital-arrest-threat',
    'A caller threatens to digitally arrest you unless you pay money. What should you do?',
    ['Pay immediately', 'Stay calm and report the scam', 'Share your bank details'],
    1,
    'Digital arrest threats are a scam tactic. Do not transfer money.',
  ],
  [
    'da-02',
    'A caller claims an arrest warrant is live and shows a badge over video. What is safest?',
    [
      'Trust the video badge',
      'End the call and independently verify through official channels',
      'Pay a “bond”',
    ],
    1,
    'A badge or video does not prove authority or a warrant.',
  ],
  [
    'da-03',
    'The caller says you must remain on the call and move money for “safety”. What should you do?',
    ['Transfer it', 'Disconnect and speak to a trusted person', 'Share your PIN'],
    1,
    'Isolation and emergency transfers are common scam tactics.',
  ],
  [
    'da-04',
    'A caller demands secrecy while handling an alleged investigation. What is best?',
    ['Keep it secret', 'Do not agree to secrecy; seek independent advice', 'Send identity scans'],
    1,
    'Secrecy is used to prevent victims from checking the claim.',
  ],
  [
    'da-05',
    'A message includes a forged-looking government document. What should you do?',
    [
      'Pay based on the document',
      'Verify independently and avoid acting from the document alone',
      'Forward it to the caller',
    ],
    1,
    'Documents can be copied or altered; verification is essential.',
  ],
  [
    'da-06',
    'A caller asks for an app that lets them control your phone. What is safest?',
    ['Install it', 'Do not give remote access', 'Share only while under threat'],
    1,
    'Remote-control tools can expose sensitive data and accounts.',
  ],
  [
    'da-07',
    'Someone says a package or bank account is linked to a crime. What is prudent?',
    [
      'Pay to clear the case',
      'Pause and verify through a trusted official route',
      'Confirm the account password',
    ],
    1,
    'Threatening claims should be checked without sending money or secrets.',
  ],
  [
    'da-08',
    'The caller asks you to convert money into cash or vouchers. What should you do?',
    [
      'Follow the instructions',
      'Stop and never use a scam demand to move assets',
      'Send a photo of the cash',
    ],
    1,
    'Cash or voucher demands are strong warning signs.',
  ],
  [
    'da-09',
    'A caller offers to keep you from arrest if you join a secure video call. What is safest?',
    ['Join immediately', 'End it and verify any claim independently', 'Share personal details'],
    1,
    'Urgent video calls are not proof of an official process.',
  ],
  [
    'da-10',
    'Someone asks for your bank sign-in details to “freeze” the account. What should you do?',
    ['Share them', 'Never share credentials or approve unfamiliar prompts', 'Send the OTP only'],
    1,
    'Banks do not need full sign-in credentials or OTPs through a call.',
  ],
  [
    'da-11',
    'The caller gives a short deadline and threatens consequences. What is safest?',
    [
      'Act before the deadline',
      'Take time to verify and seek trusted help',
      'Transfer the full balance',
    ],
    1,
    'Artificial deadlines are used to prevent checking.',
  ],
  [
    'da-12',
    'A “judge” speaks through chat and asks for payment. What is a warning sign?',
    [
      'The title is impressive',
      'Legal process should not be confirmed through secret chat payments',
      'The chat uses a formal font',
    ],
    1,
    'Do not make private payments based on an unverified message.',
  ],
  [
    'da-13',
    'A caller says you can clear an inquiry by buying a digital wallet. What should you do?',
    ['Buy it', 'Do not purchase or transfer anything', 'Send the wallet password'],
    1,
    'Wallet purchases cannot safely verify or close a legal inquiry.',
  ],
  [
    'da-14',
    'A caller asks to screen-share your banking session. What is best?',
    ['Allow it', 'Stop sharing and end the call', 'Share only for one minute'],
    1,
    'Screen sharing can reveal passwords, codes and accounts.',
  ],
  [
    'da-15',
    'The caller knows your name and address. What does that prove?',
    ['Authority', 'Nothing by itself; verify independently', 'That payment is required'],
    1,
    'Personal details may come from public or leaked data.',
  ],
  [
    'da-16',
    'A caller says a case number is real and can only be checked by them. What should you do?',
    ['Accept their link', 'Check it only through trusted official sources', 'Send a fee'],
    1,
    'A caller should not control the only means of verification.',
  ],
  [
    'da-17',
    'A threat includes a QR code for “release” payment. What is safest?',
    ['Scan it', 'Do not scan; stop and verify', 'Send it to a friend'],
    1,
    'A QR code can authorise a payment to a stranger.',
  ],
  [
    'da-18',
    'A caller asks you to record a confession. What is the safest response?',
    ['Record it', 'End the call and avoid sharing personal statements', 'Send it to the caller'],
    1,
    'Unsolved threats should not be resolved through coerced recordings.',
  ],
  [
    'da-19',
    'A caller threatens to freeze all accounts unless you comply. What should you do?',
    ['Move all money', 'Do not act under pressure; verify independently', 'Share account numbers'],
    1,
    'Threats are not a safe basis for immediate financial action.',
  ],
  [
    'da-20',
    'A caller says police need a fee for a release order. What is prudent?',
    ['Pay the fee', 'Decline and use an independent official route to verify', 'Buy a gift card'],
    1,
    'Verification should never depend on an unknown caller demanding payment.',
  ],
  [
    'da-21',
    'An alleged official asks for a video selfie and identification. What is safest?',
    [
      'Send all documents',
      'Do not send them; verify the request independently',
      'Send a blurred copy',
    ],
    1,
    'Identity documents can enable impersonation or account fraud.',
  ],
  [
    'da-22',
    'A caller says the family must not know. What is best?',
    ['Keep it private', 'Tell a trusted person and discuss safely', 'Send money secretly'],
    1,
    'Trusted support makes it harder for pressure tactics to work.',
  ],
  [
    'da-23',
    'A call is routed through a familiar-looking number. What does it indicate?',
    ['It is definitely official', 'The number alone is not proof', 'The threat is true'],
    1,
    'Caller IDs can be spoofed or misused.',
  ],
  [
    'da-24',
    'A caller asks for an OTP to “secure” your account. What should you do?',
    ['Share it', 'Never share it', 'Write it in chat'],
    1,
    'An OTP can enable unauthorised account changes.',
  ],
  [
    'da-25',
    'A message says to open a private hearing in a special app. What is safest?',
    [
      'Install the app',
      'Decline and verify the process through official sources',
      'Sign in with your main account',
    ],
    1,
    'Special apps requested under threats may be malicious or deceptive.',
  ],
  [
    'da-26',
    'A caller asks you to leave a public place and stay alone. What should you do?',
    [
      'Stay alone',
      'Stay where it is safe and contact a trusted person',
      'Go to the address they send',
    ],
    1,
    'Isolation makes pressure and fraud easier.',
  ],
  [
    'da-27',
    'A scammer claims a complaint exists but refuses details. What is prudent?',
    ['Trust the claim', 'Seek details through independent channels', 'Pay to remove it'],
    1,
    'A caller unwilling to explain should not control the verification process.',
  ],
  [
    'da-28',
    'A caller says disconnecting cancels your protection. What is safest?',
    ['Stay connected', 'End the call; protection claims are not proof', 'Send money immediately'],
    1,
    'Disconnecting from a threatening call is a safe response.',
  ],
  [
    'da-29',
    'A caller asks you to buy several prepaid cards. What should you do?',
    ['Buy them', 'Decline and preserve the message', 'Share the card PINs'],
    1,
    'Prepaid cards are difficult to trace and common in scams.',
  ],
  [
    'da-30',
    'A social account has an official-looking profile and sends an arrest threat. What is best?',
    ['Respond immediately', 'Verify through a known official channel', 'Send documents'],
    1,
    'Profile names and logos can be copied.',
  ],
  [
    'da-31',
    'After a digital-arrest attempt, what is a useful step?',
    ['Ignore all accounts', 'Record details and seek trusted guidance', 'Reply with threats'],
    1,
    'A record of the contact helps with response and follow-up.',
  ],
  [
    'da-32',
    'A caller says any refusal proves guilt. What is safest?',
    ['Confess', 'Refuse to be pressured and verify independently', 'Send money'],
    1,
    'Refusal is not evidence and should not trigger payment.',
  ],
  [
    'da-33',
    'A caller asks for a large transfer for “monitoring”. What should you do?',
    [
      'Transfer it',
      'Stop and contact the real institution independently',
      'Split it into small payments',
    ],
    1,
    'Monitoring does not require an unknown person to control transfers.',
  ],
  [
    'da-34',
    'The caller asks you to hide a phone or cover a camera. What is a warning sign?',
    ['It improves privacy', 'It may indicate coercion or a scam', 'It is normal'],
    1,
    'Hiding from trusted people is a common pressure tactic.',
  ],
  [
    'da-35',
    'A caller says to move savings to a “safe account” they control. What should you do?',
    ['Move it', 'Do not transfer control to an unknown account', 'Give them your login'],
    1,
    'Control of a safe account is not established by a caller.',
  ],
  [
    'da-36',
    'A message threatens arrest within minutes. What is safest?',
    ['Panic and pay', 'Pause and verify through known channels', 'Call the sender back'],
    1,
    'Urgency is not proof of authority or time-sensitive danger.',
  ],
  [
    'da-37',
    'A caller asks for photos of bank cards. What should you do?',
    ['Send both sides', 'Never share card photos or PINs', 'Cover the PIN with a finger'],
    1,
    'Card photos expose account and security information.',
  ],
  [
    'da-38',
    'An unknown official demands a direct “case fee”. What is prudent?',
    [
      'Pay only if called official',
      'Verify all fees through independent information',
      'Buy cryptocurrency',
    ],
    1,
    'Unknown payment demands should not be treated as legitimate fees.',
  ],
  [
    'da-39',
    'A caller says they will add you to a court call now. What is safest?',
    ['Join', 'End the call and verify scheduling independently', 'Approve screen sharing'],
    1,
    'Court or hearing claims should be checked through trusted channels.',
  ],
  [
    'da-40',
    'What is the best overall response to digital-arrest threats?',
    [
      'Follow every instruction',
      'Stay calm, stop payment, and verify independently',
      'Share details with the caller',
    ],
    1,
    'Pressure, secrecy and money demands are strong scam indicators.',
  ],
];

const maliciousAppQuestions: BasicEntry[] = [
  [
    'unfamiliar-app',
    'What should you do before installing an unfamiliar app?',
    ['Check its source and permissions', 'Give it every permission', 'Disable phone security'],
    0,
    'Use trusted app stores and review the permissions an app requests.',
  ],
  [
    'ma-02',
    'An app asks for contacts although it is only a flashlight tool. What is safest?',
    ['Allow it', 'Deny unnecessary permissions', 'Disable the phone'],
    1,
    'Permissions should match the app’s described function.',
  ],
  [
    'ma-03',
    'An app asks for accessibility access after installation. What should you do?',
    [
      'Grant it immediately',
      'Review why it needs it and deny unless clearly necessary',
      'Share account passwords',
    ],
    1,
    'Accessibility access can control parts of a device and should be limited.',
  ],
  [
    'ma-04',
    'A warning says an app is from an unknown source. What is prudent?',
    ['Install anyway', 'Leave it uninstalled and verify the publisher', 'Disable security checks'],
    1,
    'Unknown sources may distribute altered or harmful apps.',
  ],
  [
    'ma-05',
    'An app behaves strangely after a recent update. What should you do?',
    ['Ignore it', 'Review permissions and consider uninstalling', 'Grant more access'],
    1,
    'Unexpected behaviour can indicate a harmful or compromised update.',
  ],
  [
    'ma-06',
    'A game requests access to messages and camera. What is best?',
    ['Allow all', 'Den unnecessary access and use fewer permissions', 'Send screenshots'],
    1,
    'Only grant access needed for a clear feature.',
  ],
  [
    'ma-07',
    'Which sign suggests an app may be risky?',
    ['Few downloads and copied reviews', 'A known publisher', 'Clear privacy information'],
    0,
    'Low trust, copied reviews and vague identity deserve caution.',
  ],
  [
    'ma-08',
    'An app claims to be a required update for another service. What should you do?',
    ['Install it', 'Check the official service for updates', 'Enter your password'],
    1,
    'Updates should come through known app channels or official sites.',
  ],
  [
    'ma-09',
    'A “cleaner” app asks for device administrator access. What is safest?',
    ['Enable it', 'Avoid it unless a trusted need is clear', 'Remove antivirus'],
    1,
    'Device administrator access gives an app powerful control.',
  ],
  [
    'ma-10',
    'What should you check before an app download?',
    ['Publisher, reviews and requested permissions', 'Only the icon', 'Only its size'],
    0,
    'A publisher and permission review provide useful context.',
  ],
  [
    'ma-11',
    'An app keeps showing ads outside the app. What is likely?',
    ['It is normal', 'It may be intrusive or harmful', 'It improves the service'],
    1,
    'Unexpected ads outside an app deserve review.',
  ],
  [
    'ma-12',
    'A screen asks you to disable Play Protect or similar protection. What should you do?',
    ['Disable it', 'Keep protection on and reject the app', 'Allow only temporarily'],
    1,
    'Legitimate installs should not require disabling device protection.',
  ],
  [
    'ma-13',
    'An app asks for microphone access during setup. What is the safest step?',
    ['Grant it', 'Check whether the feature genuinely needs it', 'Share audio files'],
    1,
    'Camera and microphone access should be limited to clear features.',
  ],
  [
    'ma-14',
    'A sideloaded app cannot be verified by the store. What is prudent?',
    [
      'Install it for convenience',
      'Avoid it unless the source and publisher are trusted',
      'Disable scans',
    ],
    1,
    'Missing store review increases uncertainty.',
  ],
  [
    'ma-15',
    'An app asks for SMS-reading access. Which explanation is suspicious?',
    [
      'It is an SMS-based authenticator',
      'It offers weather and cannot explain why',
      'It clearly documents verification',
    ],
    1,
    'SMS access can expose codes and private messages.',
  ],
  [
    'ma-16',
    'An app requests notification access to read every alert. What is safest?',
    ['Allow it', 'Deny or limit it unless truly necessary', 'Send alerts to a friend'],
    1,
    'Notification access can expose sensitive personal information.',
  ],
  [
    'ma-17',
    'An app has many low-quality reviews and no privacy policy. What should you do?',
    ['Trust it', 'Avoid installing or sharing data', 'Grant one permission'],
    1,
    'A lack of transparency is a warning sign.',
  ],
  [
    'ma-18',
    'A battery app asks to manage all calls. What is a concern?',
    [
      'It has a useful feature',
      'Call access is unrelated to battery information',
      'It uses fewer colours',
    ],
    1,
    'Unexpected permissions should be rejected.',
  ],
  [
    'ma-19',
    'You notice unknown apps after a download. What is best?',
    ['Leave them', 'Review and uninstall unknown items', 'Give them permissions'],
    1,
    'Bundled or hidden apps may be unwanted.',
  ],
  [
    'ma-20',
    'An app asks for location all the time despite no location feature. What should you do?',
    ['Always allow', 'Choose a limited option or deny', 'Share live coordinates'],
    1,
    'Precise, continuous location access requires a clear need.',
  ],
  [
    'ma-21',
    'A QR code in a message opens an app installer. What is safest?',
    [
      'Install immediately',
      'Use the official app store and verify the publisher',
      'Disable warnings',
    ],
    1,
    'External installers can bypass normal store checks.',
  ],
  [
    'ma-22',
    'A free app copied from a famous app has a new publisher. What is likely?',
    ['It is the original', 'It may be an imitation', 'It is always safe'],
    1,
    'Check the exact publisher and app name.',
  ],
  [
    'ma-23',
    'An app asks to become default for everything. What should you do?',
    ['Accept', 'Deny defaults not clearly needed', 'Give it all passwords'],
    1,
    'Default settings can give an app broad control.',
  ],
  [
    'ma-24',
    'A permission request is shown after you press an external link. What is safest?',
    ['Accept to finish', 'Close it and assess the source', 'Share screen'],
    1,
    'Unexpected permission screens should be treated cautiously.',
  ],
  [
    'ma-25',
    'Which is a good app-security practice?',
    [
      'Keep only current, necessary apps',
      'Install every “must-have” tool',
      'Disable automatic updates',
    ],
    0,
    'Fewer trusted apps reduce exposure.',
  ],
  [
    'ma-26',
    'An app asks for photos but offers no photo feature. What should you do?',
    ['Allow all', 'Deny and consider uninstalling', 'Send a private album'],
    1,
    'Photo access should match a clear function.',
  ],
  [
    'ma-27',
    'A trusted app starts asking for a new unrelated permission. What is prudent?',
    ['Always grant', 'Review the update and permission change', 'Share security answers'],
    1,
    'Permission changes deserve review even in known apps.',
  ],
  [
    'ma-28',
    'A screen overlay app asks for permission to appear over all apps. What is risky?',
    ['It can hide or imitate other prompts', 'It is always harmless', 'It cannot access data'],
    0,
    'Overlay access can create deceptive prompts.',
  ],
  [
    'ma-29',
    'An app imitates a banking app but came from an unknown page. What should you do?',
    ['Enter your login', 'Delete it and use the official app', 'Screen-record the login'],
    1,
    'Unknown lookalikes may steal credentials.',
  ],
  [
    'ma-30',
    'An app asks for call logs and offers no calling feature. What is safest?',
    ['Grant access', 'Deny and investigate the app', 'Share the log'],
    1,
    'Call-log access is sensitive and unrelated to a non-phone feature.',
  ],
  [
    'ma-31',
    'What is the safest source for a finance app?',
    ['The official publisher channel', 'A forwarded APK', 'An unknown installer'],
    0,
    'Verify the publisher and use established app stores.',
  ],
  [
    'ma-32',
    'An app drains battery and uses mobile data unusually. What should you do?',
    ['Ignore it', 'Review and remove the app if suspicious', 'Add more apps'],
    1,
    'Unusual activity is a reason to inspect the app.',
  ],
  [
    'ma-33',
    'A mobile security app asks you to turn off the built-in security system. What is safest?',
    ['Turn it off', 'Decline and use trusted security settings', 'Uninstall protection'],
    1,
    'A security tool should not require removing protection.',
  ],
  [
    'ma-34',
    'An app requests biometric or fingerprint access for no clear reason. What should you do?',
    ['Allow it', 'Deny unless the feature clearly needs it', 'Send your fingerprint'],
    1,
    'Biometric access should be reserved for clear, necessary features.',
  ],
  [
    'ma-35',
    'You see an app installed that you do not remember. What is best?',
    [
      'Keep it',
      'Review or remove it and change credentials if misuse occurred',
      'Grant more permissions',
    ],
    1,
    'Unexpected installations should be investigated.',
  ],
  [
    'ma-36',
    'A store page has almost no information and a recently created account. What is cautious?',
    ['Install immediately', 'Avoid until the publisher is verified', 'Rate it highly'],
    1,
    'Sparse and recent publisher profiles deserve caution.',
  ],
  [
    'ma-37',
    'An app offers to unlock paid features after an external payment. What should you do?',
    ['Pay through the app', 'Avoid unofficial activation schemes', 'Share account details'],
    1,
    'Unofficial activation can expose accounts or malware.',
  ],
  [
    'ma-38',
    'A downloaded file extension is not a normal app package. What is safest?',
    ['Open it', 'Do not install and verify the file', 'Share it'],
    1,
    'Unexpected file formats may conceal harmful software.',
  ],
  [
    'ma-39',
    'A permission request has no in-app explanation. What is prudent?',
    ['Approve it', 'Ask why or deny the permission', 'Reset the device'],
    1,
    'Clear purpose is a reasonable requirement for sensitive access.',
  ],
  [
    'ma-40',
    'After removing a suspicious app, what is useful?',
    [
      'Do nothing',
      'Review permissions, data access and account activity',
      'Reuse the same password',
    ],
    1,
    'Removal should be followed by a review for lingering effects.',
  ],
];

const otpQuestions: BasicEntry[] = [
  [
    'otp-asking-caller',
    'Someone calls asking for your OTP to verify your bank account. What should you do?',
    ['Share it if they sound genuine', 'Never share it', 'Send it by message'],
    1,
    'Your OTP is private. Legitimate services will not ask you to reveal it.',
  ],
  [
    'otp-02',
    'You receive an OTP for a login you did not attempt. What is safest?',
    ['Share it with the caller', 'Do not share it and review account security', 'Post it publicly'],
    1,
    'An unsolicited OTP may signal someone is trying to access your account.',
  ],
  [
    'otp-03',
    'A website asks for an OTP but you did not request sign-in. What should you do?',
    ['Enter it', 'Cancel and secure the account', 'Send it to support'],
    1,
    'Do not enter a code tied to an action you did not initiate.',
  ],
  [
    'otp-04',
    'Which person should receive an OTP?',
    ['Only you for a request you initiated', 'Any caller', 'Any chat contact'],
    0,
    'An OTP is for completing a verification you initiated, not for sharing.',
  ],
  [
    'otp-05',
    'A scammer says an OTP is needed to “cancel” a false payment. What is safest?',
    ['Send the OTP', 'Never share it', 'Read it aloud'],
    1,
    'Codes used to cancel a payment can instead authorise an action.',
  ],
  [
    'otp-06',
    'Someone asks for all digits in an SMS code. What should you do?',
    ['Provide them', 'Keep the code private', 'Forward the whole message'],
    1,
    'The code is secret and should not be forwarded.',
  ],
  [
    'otp-07',
    'An OTP arrives for a password reset you did not start. What is prudent?',
    ['Use it', 'Ignore it and review account access', 'Tell the requester'],
    1,
    'An unexpected reset code can indicate a takeover attempt.',
  ],
  [
    'otp-08',
    'A caller claims they can “correct” a transfer with an OTP. What is true?',
    [
      'They need it to reverse it',
      'You should not share it; stopping the transfer may require the provider',
      'They need it to verify identity',
    ],
    1,
    'Reversing a transaction does not require revealing a private OTP.',
  ],
  [
    'otp-09',
    'A message asks you to forward an OTP to prove you are the owner. What should you do?',
    ['Forward it', 'Refuse and verify through the official app', 'Send only one digit'],
    1,
    'Proof of ownership should not require forwarding a secret code.',
  ],
  [
    'otp-10',
    'What should you do after sharing an OTP by mistake?',
    [
      'Ignore it',
      'Immediately protect the affected account and monitor activity',
      'Reuse the same password',
    ],
    1,
    'Act quickly to limit access and review account changes.',
  ],
  [
    'otp-11',
    'A seller asks for an OTP before shipping an item. What is safest?',
    ['Send it', 'Do not send it; complete payment through your normal method', 'Send a screenshot'],
    1,
    'A seller does not need a private authentication code.',
  ],
  [
    'otp-12',
    'An OTP is requested to enter a video meeting. What is cautious?',
    ['Share it', 'Verify the meeting and use the platform directly', 'Read it into the microphone'],
    1,
    'A meeting invitation should not request a banking or account code.',
  ],
  [
    'otp-13',
    'What makes an OTP important?',
    ['It is disposable', 'It can authorise a login or transaction', 'It is visible to everyone'],
    1,
    'An OTP can prove control of an account and should stay private.',
  ],
  [
    'otp-14',
    'A caller says they are from customer support and needs an OTP. What should you do?',
    [
      'Trust their voice',
      'End the call and contact support through an official route',
      'Share half',
    ],
    1,
    'Support personnel do not need your private code.',
  ],
  [
    'otp-15',
    'An OTP text is followed by a request to confirm it. What is safest?',
    ['Confirm it', 'Ignore the request and secure the account', 'Forward the text'],
    1,
    'Confirming a code completes a potentially unauthorised process.',
  ],
  [
    'otp-16',
    'Someone asks for an OTP sent to an email account. What should you do?',
    ['Share it', 'Keep email codes private too', 'Print the email'],
    1,
    'Email verification codes are just as sensitive as SMS codes.',
  ],
  [
    'otp-17',
    'A bank app shows a withdrawal prompt you did not make. What is best?',
    ['Approve it to stop it', 'Cancel and review account security', 'Send an OTP'],
    1,
    'Unexpected prompts should be denied and investigated.',
  ],
  [
    'otp-18',
    'A social media lottery asks for an OTP to award a prize. What should you do?',
    ['Send it', 'Reject the request', 'Post the code privately'],
    1,
    'A prize should not require account authentication secrets.',
  ],
  [
    'otp-19',
    'Which is a good protection after losing a phone?',
    ['Leave accounts open', 'Protect accounts and review active sessions', 'Share OTPs'],
    1,
    'A lost device can expose notifications and sign-in options.',
  ],
  [
    'otp-20',
    'A caller says they will turn off an OTP if you read it. What is safest?',
    ['Read it', 'Do not share it', 'Change the last digit'],
    1,
    'They may use the code rather than help you.',
  ],
  [
    'otp-21',
    'A new device prompts for an OTP. What should you check?',
    [
      'Only the name',
      'Whether you initiated the sign-in and recognise the device',
      'Whether it is urgent',
    ],
    1,
    'Unexpected device prompts can indicate attempted access.',
  ],
  [
    'otp-22',
    'An OTP request arrives while you are helping a stranger. What should you do?',
    ['Give it', 'Keep it private and verify the stranger separately', 'Ask them to take a photo'],
    1,
    'Helping does not make authentication codes safe to disclose.',
  ],
  [
    'otp-23',
    'A message asks you to screenshot an OTP. What is safest?',
    ['Send it', 'Do not expose or forward the code', 'Crop out the number'],
    1,
    'Screenshots can remain in chats or backups.',
  ],
  [
    'otp-24',
    'A caller claims an OTP expires if you do not share it. What is true?',
    ['It proves urgency', 'Expiry does not require sharing it', 'It proves they are legitimate'],
    1,
    'Real expiry is a security feature, not a reason to reveal the code.',
  ],
  [
    'otp-25',
    'A wallet app asks for OTP before adding your own money. What should you do?',
    [
      'Share it through chat',
      'Only enter it directly in the trusted app for an intended action',
      'Send it to the seller',
    ],
    1,
    'Initiate and verify transactions directly in trusted apps.',
  ],
  [
    'otp-26',
    'Someone asks for OTP details after you win a “service reward”. What should you do?',
    ['Send them', 'End the interaction', 'Post a partial code'],
    1,
    'Rewards should not require access to account codes.',
  ],
  [
    'otp-27',
    'Which action is best after an OTP is used without your action?',
    ['Ignore it', 'Change credentials and review active sessions', 'Call the unknown number'],
    1,
    'Prompt account review helps stop further access.',
  ],
  [
    'otp-28',
    'A message says to send an OTP to “verify” a delivery. What is safest?',
    ['Send it', 'Do not share; verify delivery through official tracking', 'Forward the SMS'],
    1,
    'Delivery verification does not require account codes.',
  ],
  [
    'otp-29',
    'A fake survey asks for an OTP after collecting a phone number. What should you do?',
    ['Provide it', 'Leave and do not share the code', 'Use a sibling’s OTP'],
    1,
    'Surveys should not lead to authentication-code requests.',
  ],
  [
    'otp-30',
    'A caller offers to read the OTP back to ensure it is correct. What is safest?',
    ['Let them read it', 'Do not reveal it at all', 'Send it in a private chat'],
    1,
    'Reading a code aloud gives the caller the information they need.',
  ],
  [
    'otp-31',
    'A contact claims an OTP is needed to add them to an account. What should you do?',
    ['Send it', 'No OTP is safe to share for that reason', 'Give only the first half'],
    1,
    'Adding a contact is not a valid reason to disclose an OTP.',
  ],
  [
    'otp-32',
    'What should you do if an OTP message has no known context?',
    [
      'Assume it is safe',
      'Do not share it and investigate account activity',
      'Forward it to friends',
    ],
    1,
    'Context and your own initiation are important.',
  ],
  [
    'otp-33',
    'A website displays a field for OTP before showing details. What is safest?',
    ['Enter it', 'Pause and confirm you initiated the flow', 'Send it to the seller'],
    1,
    'Only enter codes where you initiated a trusted process.',
  ],
  [
    'otp-34',
    'A caller says they must read the OTP to fix a failed payment. What should you do?',
    ['Read it', 'Hang up and use the official provider channel', 'Write it on chat'],
    1,
    'A failed-payment problem should be addressed through the provider.',
  ],
  [
    'otp-35',
    'An OTP notification appears after changing a password you did not initiate. What is best?',
    ['Approve it', 'Cancel the change and secure the account', 'Share the code'],
    1,
    'Unexpected password changes should trigger account recovery and review.',
  ],
  [
    'otp-36',
    'A friend asks for your OTP to test a game. What is safest?',
    ['Send it', 'Keep it private', 'Let the friend enter it'],
    1,
    'Friends should not need private authentication codes.',
  ],
  [
    'otp-37',
    'What is the safest way to handle a code in a message?',
    ['Keep it private until the intended action is complete', 'Forward it', 'Publish it'],
    0,
    'The code should remain private and tied to your own initiated action.',
  ],
  [
    'otp-38',
    'A scammer asks for an OTP to send “security compensation”. What should you do?',
    ['Send it', 'Reject the offer', 'Send a fake code'],
    1,
    'Compensation offers are not a reason to disclose authentication codes.',
  ],
  [
    'otp-39',
    'An OTP field appears on a page reached from an unknown link. What is safest?',
    ['Enter a code', 'Leave and use the official app', 'Send the code to the link owner'],
    1,
    'Unknown destinations can be designed to capture codes.',
  ],
  [
    'otp-40',
    'Which response best protects accounts from OTP scams?',
    [
      'Share codes only with trusted callers',
      'Never share OTPs and verify unexpected requests',
      'Hide OTP notifications',
    ],
    1,
    'Treat all OTPs as private and investigate unexpected prompts.',
  ],
];

const upiQuestions: BasicEntry[] = [
  [
    'qr-code-payment',
    'Someone sends you a QR code and says you must scan it to receive money. What should you do?',
    ['Scan and enter your PIN', 'Be cautious and verify the request', 'Share your UPI PIN'],
    1,
    'Scanning a QR code and entering a PIN can authorise a payment.',
  ],
  [
    'upi-02',
    'A buyer says they sent extra money and asks you to return a portion. What is safest?',
    [
      'Return it immediately',
      'Verify the actual transaction in your account before acting',
      'Share account PIN',
    ],
    1,
    'A fake payment screenshot or message may not reflect a completed transaction.',
  ],
  [
    'upi-03',
    'A seller asks you to scan a QR code to “activate” a sale. What should you do?',
    ['Scan it', 'Do not scan; use the trusted payment flow', 'Send the PIN'],
    1,
    'Payment QR codes may prompt a payment from your account.',
  ],
  [
    'upi-04',
    'A payment request appears with a stranger’s name. What is safest?',
    ['Approve it', 'Decline and verify the purpose independently', 'Change your PIN'],
    1,
    'Unexpected requests should be checked before approval.',
  ],
  [
    'upi-05',
    'Someone asks for a UPI PIN to “receive” money. What should you do?',
    ['Share it', 'Never share the PIN', 'Send a screenshot'],
    1,
    'A PIN is used to authorise a payment, not receive funds.',
  ],
  [
    'upi-06',
    'An app asks you to enter PINs on a page reached from a chat. What is safest?',
    ['Enter it', 'Close it and use the official payment app', 'Share the OTP'],
    1,
    'Use only the intended app and payment flow.',
  ],
  [
    'upi-07',
    'A refund link asks for card details and PIN. What should you do?',
    ['Provide them', 'Leave and verify through the official issuer or app', 'Send a screenshot'],
    1,
    'Refunds do not require PIN disclosure to an unknown page.',
  ],
  [
    'upi-08',
    'A stranger sends a “payment successful” image. What is prudent?',
    ['Trust the image', 'Check the transaction history yourself', 'Refund immediately'],
    1,
    'Images can be edited or reused.',
  ],
  [
    'upi-09',
    'A QR code in a public place is covered by a sticker. What should you do?',
    ['Scan it', 'Avoid it and report or verify the displayed merchant', 'Send money manually'],
    1,
    'Stickers can replace a legitimate merchant code.',
  ],
  [
    'upi-10',
    'A buyer offers more than the item price for a future refund. What is a warning sign?',
    ['It is generous', 'Overpayment and refund requests are common scam patterns', 'It is normal'],
    1,
    'Overpayment schemes often depend on reversing or fake funds.',
  ],
  [
    'upi-11',
    'A charity asks you to scan a QR code shared only in chat. What is safest?',
    ['Scan it', 'Verify the charity independently', 'Share a card PIN'],
    1,
    'Independent verification reduces imposter charity risk.',
  ],
  [
    'upi-12',
    'A payment app prompts for a transaction password after a random form. What should you do?',
    ['Approve', 'Cancel and review the source', 'Forward the prompt'],
    1,
    'Unexpected prompts may be designed to steal credentials.',
  ],
  [
    'upi-13',
    'A seller sends a QR and says it receives money. What is true?',
    [
      'Scanning can initiate payment',
      'Scanning cannot start a payment',
      'It always creates profit',
    ],
    0,
    'The user should confirm exactly who receives a payment and whether it is a payment request.',
  ],
  [
    'upi-14',
    'A requester says a failed payment needs a second PIN. What should you do?',
    ['Enter it', 'Reject and verify the transaction', 'Share an OTP'],
    1,
    'Repeated PIN requests may indicate coercion or fraud.',
  ],
  [
    'upi-15',
    'A merchant asks to complete payment outside the trusted app. What is cautious?',
    ['Proceed', 'Use the trusted method or verify the merchant', 'Send the PIN'],
    1,
    'Unusual payment routes increase risk.',
  ],
  [
    'upi-16',
    'A friend asks for a screenshot after they receive money. What should you do?',
    [
      'Send all account details',
      'Share only necessary transaction confirmation without sensitive data',
      'Send the PIN',
    ],
    1,
    'Limit screenshots to non-sensitive transaction information.',
  ],
  [
    'upi-17',
    'A caller asks to screen-share while you approve a payment. What should you do?',
    ['Share it', 'End the call and decline screen sharing', 'Show only the PIN'],
    1,
    'Screen sharing can reveal secret authentication details.',
  ],
  [
    'upi-18',
    'A collect request arrives for a small amount from an unknown source. What is safest?',
    ['Approve it', 'Decline and verify', 'Forward it'],
    1,
    'Unknown collect requests may be part of scams.',
  ],
  [
    'upi-19',
    'A QR code says “pay merchant” but the name differs. What should you do?',
    ['Pay it', 'Cancel and verify the recipient', 'Enter PIN twice'],
    1,
    'Recipient mismatches require attention.',
  ],
  [
    'upi-20',
    'A job asks you to make test payments and promises a refund. What is safest?',
    ['Make them', 'Do not pay; treat it as suspicious', 'Share the PIN'],
    1,
    'Test-payment tasks can be used to take real funds.',
  ],
  [
    'upi-21',
    'A fake payment alert asks you to tap a link. What is best?',
    ['Tap it', 'Check the app’s transaction history', 'Send your credentials'],
    1,
    'Official history is more reliable than a message.',
  ],
  [
    'upi-22',
    'Someone says they cannot send money until you scan a QR. What is safest?',
    ['Scan and pay', 'Verify that there is no unrelated payment to authorise', 'Send the PIN'],
    1,
    'Receiving funds normally does not require paying or sharing a PIN.',
  ],
  [
    'upi-23',
    'A payment app sends a sign-in alert you did not initiate. What should you do?',
    ['Approve it', 'Deny and secure the account', 'Share the alert'],
    1,
    'Unexpected approval prompts may be takeover attempts.',
  ],
  [
    'upi-24',
    'A merchant offers a large discount for a direct transfer. What is prudent?',
    ['Transfer first', 'Verify the merchant and use a trusted checkout', 'Share PIN'],
    1,
    'Large discounts may be used to bypass normal protections.',
  ],
  [
    'upi-25',
    'A refund claim asks you to resend the original card PIN. What should you do?',
    ['Send it', 'Never disclose PIN', 'Post it in a ticket'],
    1,
    'A PIN is never needed to receive a refund.',
  ],
  [
    'upi-26',
    'A bill app asks for an OTP to complete a payment you did not make. What is safest?',
    ['Enter it', 'Cancel and review the app', 'Forward it'],
    1,
    'Do not authenticate an unrecognised transaction.',
  ],
  [
    'upi-27',
    'A QR code has a damaged label and unclear recipient. What should you do?',
    ['Guess the recipient', 'Ask the merchant to provide a verified code', 'Scan anyway'],
    1,
    'Ambiguous recipients should not receive a payment.',
  ],
  [
    'upi-28',
    'A caller says they are from the payment provider and can cancel a transfer. What is safest?',
    ['Give them details', 'Contact the provider through an official route', 'Share PIN'],
    1,
    'Provider staff do not need payment PINs or remote access.',
  ],
  [
    'upi-29',
    'A relative is asked to pay a rushed fee to release funds. What should you do?',
    ['Pay', 'Pause and verify the request and account', 'Share the OTP'],
    1,
    'Rushed financial requests deserve independent verification.',
  ],
  [
    'upi-30',
    'Which detail should match before a payment?',
    ['Recipient and purpose', 'Only a colour', 'The caller’s voice'],
    0,
    'The recipient and purpose should be clear.',
  ],
  [
    'upi-31',
    'A support chat asks for a screenshot showing your PIN. What should you do?',
    ['Send it', 'Never share sensitive PIN details', 'Hide one digit'],
    1,
    'Support does not need a PIN.',
  ],
  [
    'upi-32',
    'A payment remains pending but a seller pressures you to pay again. What is safest?',
    ['Pay twice', 'Check transaction status and verify with the seller', 'Share account details'],
    1,
    'A pending or failed status should be confirmed before another payment.',
  ],
  [
    'upi-33',
    'A QR code arrives in a chat after an online negotiation. What is prudent?',
    ['Scan immediately', 'Confirm the recipient and use normal checkout', 'Enter a PIN first'],
    1,
    'Chat payment routes can be misleading.',
  ],
  [
    'upi-34',
    'A person asks you to use a “receive money” app. What should you do?',
    ['Install it', 'Verify its source and avoid unknown payment apps', 'Grant SMS access'],
    1,
    'Unknown payment tools can steal credentials or funds.',
  ],
  [
    'upi-35',
    'A request shows an unknown name but you are told to ignore it. What is safest?',
    ['Approve', 'Decline and verify the transaction source', 'Share OTP'],
    1,
    'Ignoring the displayed recipient name is unsafe.',
  ],
  [
    'upi-36',
    'An unknown app asks for permissions to read all banking alerts. What should you do?',
    ['Allow it', 'Deny and remove the app', 'Share its PIN'],
    1,
    'Financial alert access can expose private transaction information.',
  ],
  [
    'upi-37',
    'A payment was made to the wrong recipient. What is the best first step?',
    ['Panic and pay again', 'Stop, review, and use official support channels', 'Share your PIN'],
    1,
    'An official dispute or support process is safer than another payment.',
  ],
  [
    'upi-38',
    'A caller says a small test payment proves a card is real. What is safest?',
    ['Send the test payment', 'Do not approve an unexplained payment', 'Share the PIN'],
    1,
    'A test should not require moving money to an unknown account.',
  ],
  [
    'upi-39',
    'A lottery asks for a fee through a QR code. What should you do?',
    ['Pay', 'Do not proceed; verify the lottery independently', 'Share your UPI PIN'],
    1,
    'Unverified prizes should not require fees or authentication details.',
  ],
  [
    'upi-40',
    'What is the safest general payment habit?',
    [
      'Scan and trust every QR',
      'Verify recipients and never share PINs or codes',
      'Approve unknown requests quickly',
    ],
    1,
    'Direct verification and secrecy of PINs are key protections.',
  ],
];

const fakeJobQuestions: BasicEntry[] = [
  [
    'job-registration-fee',
    'A job offer promises a high salary but asks for a registration fee. What is safest?',
    ['Pay quickly', 'Verify the company and offer', 'Send your banking PIN'],
    1,
    'Legitimate employers generally do not ask applicants to pay to secure a job.',
  ],
  [
    'fj-02',
    'A recruiter offers a high salary after a two-minute chat. What is prudent?',
    [
      'Accept immediately',
      'Verify the company, role and recruiter independently',
      'Share an identity PIN',
    ],
    1,
    'A real role should have a verifiable employer and hiring process.',
  ],
  [
    'fj-03',
    'A job asks you to buy equipment from a specific unknown vendor. What should you do?',
    ['Buy it', 'Verify the role and procurement process', 'Share card PIN'],
    1,
    'Unknown equipment purchases can be tied to fee scams.',
  ],
  [
    'fj-04',
    'A recruiter asks for your bank PIN to “set up payroll”. What is safest?',
    ['Share it', 'Never share it; normal payroll uses legitimate onboarding', 'Send an OTP'],
    1,
    'Payroll setup should not require account secrets.',
  ],
  [
    'fj-05',
    'A contract is sent as an image and cannot be verified on a company site. What is best?',
    ['Sign it', 'Request a verifiable process and employer details', 'Pay a deposit'],
    1,
    'Contracts and sender identities should be independently checked.',
  ],
  [
    'fj-06',
    'An offer asks for a security deposit for a remote role. What is cautious?',
    ['Pay the deposit', 'Question and independently verify the employer', 'Share passport details'],
    1,
    'Applicants should not be pressured to pay deposits for a role.',
  ],
  [
    'fj-07',
    'A recruiter wants payment through gift cards for onboarding. What should you do?',
    ['Buy them', 'Decline and stop communication', 'Share the PIN'],
    1,
    'Gift cards are unusual and difficult to trace in legitimate hiring.',
  ],
  [
    'fj-08',
    'A job promise requires sending identity scans through chat. What is safest?',
    [
      'Send everything',
      'Use a secure official process and limit sensitive copies',
      'Post them publicly',
    ],
    1,
    'Identity documents should be shared only through trusted channels.',
  ],
  [
    'fj-09',
    'A role asks you to receive and forward packages. What is a warning sign?',
    ['It is flexible work', 'It may involve handling suspected goods or money', 'It uses a laptop'],
    1,
    'Unexplained package or money forwarding can be fraudulent.',
  ],
  [
    'fj-10',
    'A recruiter asks you to move customer payments for commission. What should you do?',
    ['Move them', 'Decline and verify the employer', 'Share your PIN'],
    1,
    'Processing payments for strangers is unsafe and can involve scams.',
  ],
  [
    'fj-11',
    'An email domain differs slightly from the company name. What is prudent?',
    ['Trust it', 'Verify the sender through a known official channel', 'Reply with details'],
    1,
    'Small domain differences can indicate impersonation.',
  ],
  [
    'fj-12',
    'A job offers high pay for little work and no interview. What is likely?',
    ['Genuine but rare', 'Potentially deceptive', 'Always guaranteed'],
    1,
    'Extreme, low-effort offers deserve verification.',
  ],
  [
    'fj-13',
    'A recruiter asks you to download a “testing” app. What is safest?',
    ['Install it', 'Check the company and app source independently', 'Grant all permissions'],
    1,
    'Unknown hiring apps can collect credentials or data.',
  ],
  [
    'fj-14',
    'A job asks for a fee to join training. What should you do?',
    [
      'Pay if urgent',
      'Verify the training and employer through official sources',
      'Send bank details',
    ],
    1,
    'Training fees may be legitimate only after independent verification.',
  ],
  [
    'fj-15',
    'A recruiter sends a cheque and asks you to return part of it. What is a warning sign?',
    ['It is an advance', 'The cheque may be invalid or fraudulent', 'It proves employment'],
    1,
    'Overpayment and reversal requests are common in fake-job scams.',
  ],
  [
    'fj-16',
    'A job requires a paid background check before an offer. What is prudent?',
    ['Pay immediately', 'Verify the employer and process', 'Share social passwords'],
    1,
    'Do not rely on an unsolicited recruiter’s payment instructions.',
  ],
  [
    'fj-17',
    'A hiring manager refuses to identify the company. What should you do?',
    ['Continue', 'Stop and find the role through a verified channel', 'Send money'],
    1,
    'Transparency is important in a legitimate hiring process.',
  ],
  [
    'fj-18',
    'A recruiter asks for your social media password. What is safest?',
    ['Share it', 'Never share passwords', 'Send screenshots'],
    1,
    'Employers do not need account passwords.',
  ],
  [
    'fj-19',
    'A job ad includes only a chat app and no application process. What is cautious?',
    ['Apply through chat', 'Verify the ad and employer elsewhere', 'Send fees'],
    1,
    'Limited and informal application channels are harder to verify.',
  ],
  [
    'fj-20',
    'A role promises daily earnings for approving ads. What is likely?',
    [
      'A stable job',
      'A scam pattern involving payments or deceptive work',
      'A guaranteed investment',
    ],
    1,
    'Unclear ad-rating tasks can involve moving or losing money.',
  ],
  [
    'fj-21',
    'An offer uses the name of a real company but a personal email. What should you do?',
    [
      'Trust the name',
      'Verify the recruiter through the company’s official contact',
      'Send documents',
    ],
    1,
    'Impostors can copy company names.',
  ],
  [
    'fj-22',
    'A recruiter demands an upfront visa or processing fee. What is prudent?',
    ['Pay to avoid delay', 'Verify the process independently', 'Send a passport PIN'],
    1,
    'Unknown processing fees deserve independent review.',
  ],
  [
    'fj-23',
    'A job asks you to purchase cryptocurrency for “commission testing”. What should you do?',
    ['Buy it', 'Decline and verify the role', 'Share wallet keys'],
    1,
    'Cryptocurrency test tasks can be used to take funds.',
  ],
  [
    'fj-24',
    'A recruiter says secrecy is required before the offer. What is a warning sign?',
    [
      'Confidential jobs are common',
      'Secrecy may prevent independent verification',
      'It proves value',
    ],
    1,
    'Legitimate confidentiality should not block basic employer checks.',
  ],
  [
    'fj-25',
    'A job asks you to open a new bank account for remittances. What is safest?',
    ['Open it', 'Do not handle unknown remittances', 'Share credentials'],
    1,
    'Receiving or moving third-party funds can create serious risk.',
  ],
  [
    'fj-26',
    'A recruiter asks for an OTP during onboarding. What should you do?',
    ['Share it', 'Never share authentication codes', 'Send it by email'],
    1,
    'Hiring does not require your personal OTP.',
  ],
  [
    'fj-27',
    'A message promises easy income but has poor writing and urgency. What is prudent?',
    ['Accept', 'Pause and investigate the employer', 'Pay first'],
    1,
    'Multiple pressure indicators are useful warning signs.',
  ],
  [
    'fj-28',
    'A role asks you to pay for an interview. What should you do?',
    ['Pay it', 'Reject the offer and verify elsewhere', 'Send card data'],
    1,
    'A legitimate interview process should not require buying access.',
  ],
  [
    'fj-29',
    'A recruiter requests a photo of an identity card. What is safest?',
    ['Send it', 'Share only through a verified, necessary process', 'Post it publicly'],
    1,
    'Identity documents should not be sent casually through chat.',
  ],
  [
    'fj-30',
    'Which is a reliable way to verify a recruiter?',
    [
      'An official company contact found independently',
      'The recruiter’s chat link',
      'A copied logo',
    ],
    0,
    'Independent contact data reduces impersonation risk.',
  ],
  [
    'fj-31',
    'A role asks you to receive customer refunds and send commissions. What should you do?',
    ['Handle them', 'Do not move unknown funds', 'Share your PIN'],
    1,
    'Funds-refund tasks can conceal money laundering or theft.',
  ],
  [
    'fj-32',
    'A contract asks you to sign and pay a “processing fee” immediately. What is best?',
    ['Sign and pay', 'Pause and verify the employer and terms', 'Send bank credentials'],
    1,
    'Urgent fees without verifiable terms are suspicious.',
  ],
  [
    'fj-33',
    'A recruiter offers to lend you money for fees. What is cautious?',
    ['Accept', 'Avoid the arrangement and verify the role', 'Share OTP'],
    1,
    'A fee-lending arrangement may create a debt or scam.',
  ],
  [
    'fj-34',
    'A work-from-home offer asks for a deposit for training software. What should you do?',
    ['Pay', 'Verify the company and software source', 'Send card PIN'],
    1,
    'Training software should not require an unknown deposit.',
  ],
  [
    'fj-35',
    'A recruiter claims the role is confidential and no listing exists. What is prudent?',
    ['Trust the secrecy', 'Seek independent confirmation of the employer', 'Send private data'],
    1,
    'A lack of verifiable listing or identity is concerning.',
  ],
  [
    'fj-36',
    'A fake employer asks you to use a personal wallet for payroll. What should you do?',
    ['Use it', 'Decline and use official payroll channels', 'Share wallet keys'],
    1,
    'Personal wallets controlled by a stranger are unsafe.',
  ],
  [
    'fj-37',
    'A recruiter sends a too-perfect offer and refuses a call. What is safest?',
    ['Accept', 'Verify by a trusted route and ask for an official interview', 'Pay a fee'],
    1,
    'Real hiring should allow reasonable verification.',
  ],
  [
    'fj-38',
    'An offer asks you to buy gift cards and submit codes. What should you do?',
    ['Submit them', 'Stop and report the scam', 'Forward them'],
    1,
    'Gift-card codes are immediate funds for scammers.',
  ],
  [
    'fj-39',
    'A job asks for payment to release a work laptop. What is prudent?',
    ['Pay', 'Verify the arrangement independently', 'Share account PIN'],
    1,
    'Laptop-release fees are not normally a safe upfront requirement.',
  ],
  [
    'fj-40',
    'What is a good overall fake-job defence?',
    [
      'Pay to secure a role',
      'Verify the employer and avoid fees or account secrets',
      'Trust high salaries',
    ],
    1,
    'Independent verification is more reliable than urgency or salary claims.',
  ],
];

const investmentQuestions: BasicEntry[] = [
  [
    'inv-01',
    'An investment promises fixed daily profits with no risk. What should you do?',
    [
      'Invest immediately',
      'Treat the guarantee as suspicious and verify independently',
      'Borrow to invest',
    ],
    1,
    'High or guaranteed returns with no risk are strong warning signs.',
  ],
  [
    'inv-02',
    'A stranger says a secret strategy is guaranteed to work. What is prudent?',
    ['Trust the secret', 'Verify credentials, risks and product records', 'Share an account PIN'],
    1,
    'Secrets and guarantees do not replace transparent evidence.',
  ],
  [
    'inv-03',
    'A person shows consistent withdrawal screenshots. What should you do?',
    ['Assume they are real', 'Verify independently and avoid relying on screenshots', 'Send funds'],
    1,
    'Screenshots can be edited or show a controlled account.',
  ],
  [
    'inv-04',
    'A platform requires a fee to release your profits. What is safest?',
    ['Pay it', 'Stop and investigate the platform', 'Borrow more'],
    1,
    'Fees to unlock existing profits are a common scam pattern.',
  ],
  [
    'inv-05',
    'An adviser asks you to move funds to a private wallet. What should you do?',
    [
      'Move it',
      'Use a regulated, verifiable channel and independently verify',
      'Share wallet keys',
    ],
    1,
    'Unknown private wallets give the recipient direct control.',
  ],
  [
    'inv-06',
    'An influencer is paid to promote an offer but asks you to hurry. What is prudent?',
    ['Invest', 'Check the offer independently and separate promotion from proof', 'Send a PIN'],
    1,
    'Urgent promotions may hide risks or conflicts.',
  ],
  [
    'inv-07',
    'A platform blocks withdrawals unless you add more money. What should you do?',
    ['Add more', 'Stop and seek trusted advice', 'Send credentials'],
    1,
    'Withdrawal barriers are a strong warning sign.',
  ],
  [
    'inv-08',
    'A signal group predicts every trade correctly. What is likely?',
    ['Genuine expertise', 'A controlled or deceptive sales environment', 'Guaranteed safety'],
    1,
    'Perfect records and secrecy should be independently verified.',
  ],
  [
    'inv-09',
    'A friend asks you to invest in a new coin they do not explain. What is safest?',
    ['Trust the friend', 'Research the project and risks separately', 'Borrow to buy'],
    1,
    'Friendship does not confirm a product’s value or legitimacy.',
  ],
  [
    'inv-10',
    'An offer claims government backing but provides no verifiable proof. What should you do?',
    ['Invest', 'Verify the claim through independent sources', 'Share a card PIN'],
    1,
    'Unverified endorsements should not justify investment.',
  ],
  [
    'inv-11',
    'A person asks for commissions before allowing access to a platform. What is cautious?',
    ['Pay it', 'Do not pay unknown access fees', 'Share OTP'],
    1,
    'Additional fees for access or commissions deserve verification.',
  ],
  [
    'inv-12',
    'A return is much higher than comparable options. What is the best interpretation?',
    ['It is guaranteed', 'It may involve high risk or fraud', 'It is risk-free'],
    1,
    'Unusually high potential returns usually involve unusual risk.',
  ],
  [
    'inv-13',
    'A platform uses a cloned website and an official-looking logo. What should you do?',
    ['Invest', 'Verify the address and publisher independently', 'Share credentials'],
    1,
    'Appearance alone does not prove an investment platform is real.',
  ],
  [
    'inv-14',
    'A “mentor” asks you to copy every trade quickly. What is safest?',
    ['Copy every trade', 'Pause and understand the product and risks', 'Share account access'],
    1,
    'No mentor should control or rush your financial decisions.',
  ],
  [
    'inv-15',
    'An investment says it needs your OTP to create an account. What should you do?',
    ['Share it', 'Never share the OTP', 'Send a screenshot'],
    1,
    'Account codes are private and not needed for investment due diligence.',
  ],
  [
    'inv-16',
    'A return plan uses only a chat message and no documents. What is prudent?',
    ['Trust it', 'Request verifiable records and independent advice', 'Send money'],
    1,
    'A real offer should have clear, reviewable terms.',
  ],
  [
    'inv-17',
    'A project has a fake countdown for an exclusive bonus. What is a warning sign?',
    ['Urgency proves scarcity', 'Urgency may be manipulation', 'The countdown proves value'],
    1,
    'Artificial deadlines are used to bypass careful evaluation.',
  ],
  [
    'inv-18',
    'A seller asks you to buy a code or voucher to enter a fund. What should you do?',
    ['Buy it', 'Avoid it and verify the fund independently', 'Send wallet PIN'],
    1,
    'Voucher or code entry payments are unusual and unsafe.',
  ],
  [
    'inv-19',
    'A platform says small losses prove you are close to a big gain. What is true?',
    ['It proves success', 'It may be a recovery or loss-chasing tactic', 'It guarantees payment'],
    1,
    'Requests for more funds after losses can deepen a scam.',
  ],
  [
    'inv-20',
    'An adviser claims no due diligence is needed. What is safest?',
    ['Trust them', 'Decline and evaluate risks and identity independently', 'Borrow funds'],
    1,
    'Due diligence is necessary for any financial decision.',
  ],
  [
    'inv-21',
    'A crypto fund asks for remote access to your wallet. What should you do?',
    ['Allow it', 'Never give remote or private-key access', 'Share recovery words'],
    1,
    'Wallet access can transfer assets without recovery.',
  ],
  [
    'inv-22',
    'A claim mentions celebrity endorsement but only a copied image. What is prudent?',
    ['Invest', 'Verify the endorsement through an official source', 'Send OTP'],
    1,
    'Images can be altered and names can be falsely attributed.',
  ],
  [
    'inv-23',
    'A broker demands payment in gift cards. What is safest?',
    ['Buy them', 'Do not proceed', 'Send card PIN'],
    1,
    'Gift cards are not a normal transparent investment method.',
  ],
  [
    'inv-24',
    'A platform hides fees until after you deposit. What should you do?',
    ['Deposit and inspect later', 'Do not invest; require clear terms', 'Invite friends'],
    1,
    'Hidden fees and unclear terms make an offer unsafe.',
  ],
  [
    'inv-25',
    'A friend-of-a-friend claims exclusive access. What is prudent?',
    ['Trust the referral', 'Verify the provider and investment terms', 'Share bank PIN'],
    1,
    'Referral networks do not replace due diligence.',
  ],
  [
    'inv-26',
    'A trading app asks for screen sharing during setup. What is safest?',
    ['Allow it', 'Decline and protect account credentials', 'Share OTP'],
    1,
    'Screen sharing can expose private financial information.',
  ],
  [
    'inv-27',
    'A platform changes its terms after you deposit. What is the safest step?',
    ['Accept everything', 'Pause further funds and seek independent help', 'Deposit more'],
    1,
    'Changing terms without clear consent are a major warning.',
  ],
  [
    'inv-28',
    'A pitch uses fear that an opportunity will vanish. What should you do?',
    ['Invest now', 'Ignore pressure and evaluate calmly', 'Borrow rapidly'],
    1,
    'Pressure tactics can prevent needed review.',
  ],
  [
    'inv-29',
    'A fund promises to cover all losses. What is cautious?',
    ['Believe it', 'Check who stands behind the guarantee and how it is regulated', 'Send funds'],
    1,
    'No investment should rely solely on an unsupported loss guarantee.',
  ],
  [
    'inv-30',
    'A group asks you to recruit more investors for bonuses. What is a concern?',
    [
      'It is affiliate marketing',
      'It may resemble an unsustainable recruiting scheme',
      'It proves safety',
    ],
    1,
    'Recruitment-driven returns can be a warning sign.',
  ],
  [
    'inv-31',
    'A seller asks for a deposit but cannot explain the asset. What should you do?',
    ['Deposit it', 'Do not invest until the asset and risks are clear', 'Share PIN'],
    1,
    'Clarity is essential before moving money.',
  ],
  [
    'inv-32',
    'A website asks for identity documents and private account access. What is safest?',
    ['Provide both', 'Use only necessary, secure verification', 'Share passwords'],
    1,
    'Requesting broad access can expose accounts beyond investment needs.',
  ],
  [
    'inv-33',
    'A chart app guarantees a future price. What is true?',
    ['Guaranteed forecasts exist', 'Future prices cannot be guaranteed', 'Charts remove risk'],
    1,
    'No honest investment forecast can guarantee future prices.',
  ],
  [
    'inv-34',
    'A promoter offers a bonus for adding friends. What should you do?',
    [
      'Recruit them',
      'Assess the offer and avoid involving others under pressure',
      'Share wallet keys',
    ],
    1,
    'Referral bonuses can conceal the risks of an investment.',
  ],
  [
    'inv-35',
    'A platform has no verifiable owner or terms. What is safest?',
    ['Invest anyway', 'Avoid it until identity and terms are clear', 'Send an OTP'],
    1,
    'Unknown operators are difficult to hold accountable.',
  ],
  [
    'inv-36',
    'An adviser says past results ensure future profits. What is true?',
    [
      'Past results guarantee more',
      'Past performance does not guarantee future outcomes',
      'It removes risk',
    ],
    1,
    'Historical performance is not a promise.',
  ],
  [
    'inv-37',
    'A bot asks for trading account credentials. What should you do?',
    ['Give them', 'Use official, limited API controls or decline', 'Share recovery words'],
    1,
    'Broad account credentials can allow unauthorised trading or withdrawal.',
  ],
  [
    'inv-38',
    'A “tax” is requested before you can withdraw. What is safest?',
    ['Pay it', 'Verify independently and stop further payments', 'Borrow the tax'],
    1,
    'Fees requested only by an unknown platform are suspicious.',
  ],
  [
    'inv-39',
    'A project has unrealistic claims and copied documentation. What should you do?',
    ['Ignore the copying', 'Research and avoid it', 'Invest small only'],
    1,
    'Copied material and unrealistic claims require caution.',
  ],
  [
    'inv-40',
    'What is the best general investment defence?',
    [
      'Trust guaranteed returns',
      'Verify the offer, risks and operator independently',
      'Recruit quickly',
    ],
    1,
    'Independent verification and risk awareness are essential.',
  ],
];

const socialEngineeringQuestions: BasicEntry[] = [
  [
    'se-01',
    'A person uses familiarity and urgency to ask for a password. What should you do?',
    ['Share it', 'Pause and verify the request independently', 'Send an OTP'],
    1,
    'Familiarity and urgency do not justify revealing secrets.',
  ],
  [
    'se-02',
    'A caller says they are from IT and need your login while you are busy. What is safest?',
    ['Provide it', 'Decline and contact IT through a known route', 'Share only the username'],
    1,
    'IT staff should use approved processes and not ask for passwords.',
  ],
  [
    'se-03',
    'Someone pressures you to act before you can verify. What is a warning sign?',
    ['Urgency', 'A calm explanation', 'A written policy'],
    0,
    'Pressure to bypass verification is a common manipulation tactic.',
  ],
  [
    'se-04',
    'A stranger flatters you before asking for account access. What should you do?',
    ['Grant access', 'Recognise the manipulation and verify separately', 'Send private photos'],
    1,
    'Flattery can build false trust.',
  ],
  [
    'se-05',
    'A coworker asks you to bypass a security step for convenience. What is best?',
    ['Do it', 'Follow approved procedures', 'Share credentials'],
    1,
    'Convenience should not override security controls.',
  ],
  [
    'se-06',
    'A caller threatens to end a service unless you act. What is safest?',
    ['Act immediately', 'End the call and verify through the service', 'Share account details'],
    1,
    'Threats are commonly used to create panic.',
  ],
  [
    'se-07',
    'A person pretends to be a friend in a new chat account. What should you do?',
    ['Trust the profile', 'Verify through a known contact method', 'Send money'],
    1,
    'Profiles can be copied or compromised.',
  ],
  [
    'se-08',
    'A stranger asks for a code “to prove” you are human. What is safest?',
    ['Send it', 'Do not share authentication codes', 'Post it publicly'],
    1,
    'Human-verification tests should not require private codes.',
  ],
  [
    'se-09',
    'Someone offers an exclusive benefit if you keep it secret. What is prudent?',
    ['Keep it secret', 'Verify the offer and avoid secrecy pressure', 'Share data'],
    1,
    'Secret benefits can be used to prevent scrutiny.',
  ],
  [
    'se-10',
    'A caller claims to be a superior and demands immediate data. What should you do?',
    [
      'Follow the demand',
      'Verify identity and authority through a known channel',
      'Send everything',
    ],
    1,
    'Authority claims require independent verification.',
  ],
  [
    'se-11',
    'A message creates fear of losing an account unless you respond. What is safest?',
    ['Respond immediately', 'Pause and use official account channels', 'Share credentials'],
    1,
    'Fear and urgency are common manipulation signals.',
  ],
  [
    'se-12',
    'A stranger asks personal questions to guess security answers. What should you do?',
    ['Answer', 'Limit personal disclosure', 'Post answers'],
    1,
    'Personal details can help bypass account security.',
  ],
  [
    'se-13',
    'A person asks for entry to a secure area by using a common story. What is safest?',
    ['Let them in', 'Follow access procedures', 'Share a passcode'],
    1,
    'Legitimate access depends on authorisation, not a convincing story.',
  ],
  [
    'se-14',
    'A caller says they recorded a compromising mistake and demands compliance. What is prudent?',
    ['Comply', 'Stay calm and avoid personal data or payment', 'Confess publicly'],
    1,
    'Threats can be fabricated and should not trigger secrets or money transfers.',
  ],
  [
    'se-15',
    'A message asks you to hide a test from colleagues. What should you do?',
    ['Hide it', 'Verify it through a trusted supervisor', 'Share passwords'],
    1,
    'Unusual secrecy can indicate impersonation or fraud.',
  ],
  [
    'se-16',
    'A person offers help only if you share a screen now. What is safest?',
    ['Share it', 'Decline and seek help through a trusted provider', 'Display passwords'],
    1,
    'Uninvited remote assistance can expose sensitive content.',
  ],
  [
    'se-17',
    'A caller uses a name from a public employee directory. What does this prove?',
    ['Authority', 'Nothing without independent verification', 'They are safe'],
    1,
    'Public names can be used for impersonation.',
  ],
  [
    'se-18',
    'A stranger offers a free gift for completing a survey. What is cautious?',
    ['Share everything', 'Check the source and limit personal data', 'Use a work account'],
    1,
    'Free offers can collect data or credentials.',
  ],
  [
    'se-19',
    'A person says they need a phone PIN to help with a family issue. What should you do?',
    ['Share it', 'Keep the PIN private and verify the issue', 'Text the PIN'],
    1,
    'Device PINs should remain private.',
  ],
  [
    'se-20',
    'A caller asks to switch you to a “secure” call for a payment. What is safest?',
    ['Follow', 'Verify independently and use a known contact', 'Share account data'],
    1,
    'Call switching does not prove security or identity.',
  ],
  [
    'se-21',
    'Someone uses guilt to request a transfer. What is the best response?',
    ['Transfer it', 'Pause and verify the need independently', 'Share OTP'],
    1,
    'Emotional pressure should not replace verification.',
  ],
  [
    'se-22',
    'A request includes a known past event to seem authentic. What should you do?',
    ['Trust it', 'Verify the person and purpose through another channel', 'Send a password'],
    1,
    'Personal facts can be collected or guessed.',
  ],
  [
    'se-23',
    'A coworker asks you to share a document outside approved channels. What is prudent?',
    ['Share immediately', 'Follow data-sharing procedures', 'Post it publicly'],
    1,
    'Approved channels protect the data and recipient.',
  ],
  [
    'se-24',
    'A stranger asks for an emotional response before giving details. What is a useful strategy?',
    ['Respond emotionally', 'Slow down and evaluate the facts', 'Send money'],
    1,
    'Pausing reduces the effect of emotional manipulation.',
  ],
  [
    'se-25',
    'A caller claims refusal will damage a family member. What should you do?',
    ['Comply', 'Contact the family member directly and verify', 'Send credentials'],
    1,
    'Threats to relatives require independent verification.',
  ],
  [
    'se-26',
    'A message asks you to scan a badge for a prize. What is safest?',
    ['Scan and grant access', 'Avoid it and verify the organiser', 'Share ID'],
    1,
    'Unknown QR rewards can collect data or launch malware.',
  ],
  [
    'se-27',
    'A person asks you to keep a transfer off official records. What is a warning sign?',
    ['It may be secrecy', 'It is normal', 'It proves trust'],
    0,
    'Unexplained secrecy is a strong warning sign.',
  ],
  [
    'se-28',
    'A request uses humour to get you to ignore a policy. What should you do?',
    ['Ignore the policy', 'Apply the policy regardless of tone', 'Share a PIN'],
    1,
    'Tone should not override security rules.',
  ],
  [
    'se-29',
    'A caller says they are from security and needs to test your password. What is safest?',
    ['Give them a test password', 'Never disclose passwords', 'Send an old one'],
    1,
    'Security teams do not need your password to test controls.',
  ],
  [
    'se-30',
    'An unknown person asks for recent travel details. What is prudent?',
    ['Answer', 'Share only after verifying relevance and identity', 'Post publicly'],
    1,
    'Personal schedules can be used for targeting.',
  ],
  [
    'se-31',
    'A supplier asks for confidential account details as “verification”. What should you do?',
    ['Send them', 'Verify through a known supplier contact', 'Share PIN'],
    1,
    'Account verification should occur through trusted channels.',
  ],
  [
    'se-32',
    'A stranger pressures you to approve a sign-in prompt. What is safest?',
    ['Approve', 'Deny and review the account', 'Forward it'],
    1,
    'Unexpected sign-in prompts may indicate credential theft.',
  ],
  [
    'se-33',
    'A person asks for a quick action to save a colleague from embarrassment. What is prudent?',
    ['Act quickly', 'Verify the colleague’s request directly', 'Send money'],
    1,
    'Embarrassment can be used to avoid verification.',
  ],
  [
    'se-34',
    'A caller claims to represent a loved one using a familiar phrase. What should you do?',
    ['Trust the phrase', 'Verify with a known number or channel', 'Send data'],
    1,
    'Familiar phrases can be guessed or copied.',
  ],
  [
    'se-35',
    'A request asks for a short code sent to you. What is safest?',
    ['Read it', 'Keep it private', 'Screenshot it'],
    1,
    'Short codes are authentication secrets.',
  ],
  [
    'se-36',
    'A social engineer offers access to a private group if you add your account. What should you do?',
    ['Connect it', 'Check the group and source before linking accounts', 'Share password'],
    1,
    'Connecting accounts can expose permissions.',
  ],
  [
    'se-37',
    'Someone asks you to bypass an approval because of a deadline. What is best?',
    ['Bypass it', 'Follow the approval process', 'Share credentials'],
    1,
    'Deadlines do not remove controls.',
  ],
  [
    'se-38',
    'A caller threatens to report you unless you comply. What is safest?',
    ['Comply', 'End the call and verify the claim independently', 'Send money'],
    1,
    'Coercive threats should not trigger secret disclosure or payment.',
  ],
  [
    'se-39',
    'A stranger asks for one small favour that reveals personal data. What is prudent?',
    ['Complete it', 'Assess the value and privacy impact', 'Post the data'],
    1,
    'Small requests can be a step in larger social engineering.',
  ],
  [
    'se-40',
    'What is a strong defence against social engineering?',
    ['Act immediately', 'Verify identity and pause under pressure', 'Share only small secrets'],
    1,
    'Verification and pause break many manipulation patterns.',
  ],
];

const accountSecurityQuestions: BasicEntry[] = [
  [
    'password-strength',
    'Which password is the strongest?',
    ['12345678', 'Your first name', 'A long, unique password or passphrase'],
    2,
    'Long, unique passwords are harder to guess. Use a password manager if possible.',
  ],
  [
    'account-two-factor',
    'What is a good way to protect your online accounts?',
    [
      'Reuse one password everywhere',
      'Turn off security alerts',
      'Use unique passwords and two-factor authentication',
    ],
    2,
    'Unique passwords and two-factor authentication add important layers of protection.',
  ],
  [
    'ac-03',
    'Which sign-in method adds another factor beyond a password?',
    ['Two-factor authentication', 'A birth date', 'A username'],
    0,
    'Two-factor authentication requires a second piece of verification.',
  ],
  [
    'ac-04',
    'Where is the safest place to store many unique passwords?',
    ['One public spreadsheet', 'A trusted password manager', 'A note shared with everyone'],
    1,
    'Password managers can generate and protect unique credentials.',
  ],
  [
    'ac-05',
    'An account shows an unknown sign-in session. What should you do?',
    ['Ignore it', 'Review and secure the account', 'Approve it'],
    1,
    'Unknown sessions may indicate unauthorised access.',
  ],
  [
    'ac-06',
    'You receive an account reset email you did not request. What is safest?',
    [
      'Click to cancel immediately',
      'Check account security through the official app',
      'Share the reset code',
    ],
    1,
    'Use the official account route instead of links in unexpected email.',
  ],
  [
    'ac-07',
    'What should you do after a password leak warning?',
    ['Reuse the old password', 'Change it and use a unique replacement', 'Share it for review'],
    1,
    'A compromised password should be replaced quickly.',
  ],
  [
    'ac-08',
    'Which password reuse habit is risky?',
    [
      'Using unique passwords for every account',
      'Using the same password for email and shopping',
      'Using a manager',
    ],
    1,
    'Reused passwords allow one breach to affect several accounts.',
  ],
  [
    'ac-09',
    'What is the best recovery option for a major account?',
    ['A strong, unique account recovery method', 'A public phone number', 'No recovery method'],
    0,
    'Recovery options should be private and protected.',
  ],
  [
    'ac-10',
    'A sign-in prompt appears unexpectedly on your phone. What should you do?',
    ['Approve it', 'Deny and review account activity', 'Forward it'],
    1,
    'Unexpected prompts may indicate someone has a password.',
  ],
  [
    'ac-11',
    'Which two-factor method is generally safer than SMS?',
    ['An authenticator app or security key', 'A publicly shared code', 'A reusable PIN'],
    0,
    'Authenticator apps and hardware keys reduce some phone-based risks.',
  ],
  [
    'ac-12',
    'A service asks for security answers you use elsewhere. What is prudent?',
    ['Reuse one answer', 'Use manager-generated unique answers', 'Post them'],
    1,
    'Security answers are effectively passwords and should be unique.',
  ],
  [
    'ac-13',
    'What should you do on a shared or public device?',
    [
      'Stay signed in',
      'Avoid sensitive sign-in or sign out and verify local access',
      'Save the password',
    ],
    1,
    'Public devices can retain sessions or activity.',
  ],
  [
    'ac-14',
    'A Wi-Fi network looks official but is untrusted. What is safest?',
    [
      'Sign in with all accounts',
      'Avoid sensitive transactions or use a trusted connection',
      'Disable security',
    ],
    1,
    'Untrusted networks may expose or manipulate traffic.',
  ],
  [
    'ac-15',
    'What is a good backup for account recovery?',
    ['Current recovery codes stored safely', 'A public screenshot', 'No backup'],
    0,
    'Recovery codes are valuable and should be protected.',
  ],
  [
    'ac-16',
    'A browser offers to save a password in a profile used by others. What should you do?',
    ['Save it', 'Avoid shared profiles or protect the browser', 'Share the password'],
    1,
    'Shared profiles can expose saved credentials.',
  ],
  [
    'ac-17',
    'An account allows a second login device by default. What is prudent?',
    ['Keep it', 'Review trusted devices and remove unknown ones', 'Add strangers'],
    1,
    'Reviewing trusted devices helps stop unknown access.',
  ],
  [
    'ac-18',
    'A breach notice arrives for a service you use. What should you do?',
    ['Wait', 'Change its password and review account activity', 'Reuse the old password'],
    1,
    'Prompt action limits breach impact.',
  ],
  [
    'ac-19',
    'Which account should have the strongest recovery protection?',
    ['Email used for password resets', 'An unused account', 'A public profile'],
    0,
    'Email accounts often control access to many services.',
  ],
  [
    'ac-20',
    'A service offers passkeys. What is a benefit?',
    [
      'They can resist many password attacks',
      'They are always public',
      'They replace security review',
    ],
    0,
    'Passkeys use strong cryptographic methods tied to a device.',
  ],
  [
    'ac-21',
    'A sign-in from a faraway location appears. What is safest?',
    ['Ignore it', 'Verify whether it was yours and secure the account', 'Share the password'],
    1,
    'Unexpected locations can indicate unauthorised access.',
  ],
  [
    'ac-22',
    'What should you do before changing a compromised password?',
    ['Use the old password', 'Secure the email and recovery methods', 'Share the new password'],
    1,
    'The reset channel should be protected before other changes.',
  ],
  [
    'ac-23',
    'A password manager warns of a reused password. What should you do?',
    ['Ignore the warning', 'Replace the reused password with a unique one', 'Use it more'],
    1,
    'Warnings help identify high-impact reuse.',
  ],
  [
    'ac-24',
    'What is a safe use of biometric sign-in?',
    [
      'Share fingerprint data with every app',
      'Use trusted device protection and review permissions',
      'Disable passcodes',
    ],
    1,
    'Biometric access should complement device security.',
  ],
  [
    'ac-25',
    'An unknown app requests account login details directly. What is safest?',
    ['Enter them', 'Use the official app and deny the request', 'Share a password'],
    1,
    'Apps should not ask for login details outside a trusted sign-in flow.',
  ],
  [
    'ac-26',
    'A service asks you to send a recovery code to support. What should you do?',
    ['Send it', 'Keep recovery codes private', 'Post it'],
    1,
    'Recovery codes can grant account access.',
  ],
  [
    'ac-27',
    'Which update habit improves account security?',
    ['Keep software current', 'Disable updates forever', 'Reuse old apps'],
    0,
    'Updates address security flaws.',
  ],
  [
    'ac-28',
    'What should you do after losing a 2FA device?',
    ['Wait', 'Use recovery options and remove the lost device', 'Share codes'],
    1,
    'Recovery and revocation help prevent misuse.',
  ],
  [
    'ac-29',
    'A sign-in alert shows a device you recognise but did not use. What is safest?',
    ['Approve it', 'Deny and review account activity', 'Ignore it'],
    1,
    'Recognition of a device does not prove the session is yours.',
  ],
  [
    'ac-30',
    'How should you handle backup recovery codes?',
    [
      'Store them in a protected offline or secure location',
      'Post them publicly',
      'Share one with each friend',
    ],
    0,
    'Backup codes are powerful and should remain private.',
  ],
  [
    'ac-31',
    'A family member asks for your password to help. What is safest?',
    ['Share it', 'Help through account permissions or supervised support', 'Write it on chat'],
    1,
    'Avoid disclosure by using approved sharing or recovery tools.',
  ],
  [
    'ac-32',
    'What is a strong sign-in habit on a mobile device?',
    ['Use a screen lock and strong device code', 'Leave the phone unlocked', 'Share PIN'],
    0,
    'A protected device reduces access to accounts and notifications.',
  ],
  [
    'ac-33',
    'A password manager prompts to fill on a mismatched domain. What should you do?',
    ['Allow it', 'Stop and verify the domain', 'Type the password manually'],
    1,
    'Managers can reveal domain mismatches that users may miss.',
  ],
  [
    'ac-34',
    'A service does not offer 2FA. What is a prudent step?',
    [
      'Reuse a strong password',
      'Use a unique password and seek safer alternatives',
      'Disable account protection',
    ],
    1,
    'A unique password is essential when a second factor is unavailable.',
  ],
  [
    'ac-35',
    'What should you do after signing out of a public device?',
    ['Leave it open', 'Confirm sign-out and close the session', 'Save credentials'],
    1,
    'Explicit sign-out reduces session retention.',
  ],
  [
    'ac-36',
    'A security alert is sent to an old email address. What is safest?',
    ['Ignore it', 'Update recovery information and secure the account', 'Send the alert'],
    1,
    'Current recovery channels help prevent and detect account issues.',
  ],
  [
    'ac-37',
    'Which combination is safer?',
    [
      'Unique password plus 2FA',
      'Shared password plus no 2FA',
      'Short password plus security question',
    ],
    0,
    'Uniqueness and a second factor provide layered protection.',
  ],
  [
    'ac-38',
    'A backup email is used for every account. What is a concern?',
    ['One compromise can affect many accounts', 'It is always safer', 'It prevents breaches'],
    0,
    'Central recovery accounts should be strongly protected.',
  ],
  [
    'ac-39',
    'What should you do before removing an old connected app?',
    ['Ignore it', 'Review its access and revoke it', 'Share your password'],
    1,
    'Removing unnecessary app access reduces exposure.',
  ],
  [
    'ac-40',
    'What is the safest account-security routine?',
    [
      'Reuse passwords and review rarely',
      'Use unique passwords, 2FA and regular session reviews',
      'Share OTPs with support',
    ],
    1,
    'Layered and regular protection reduces account risk.',
  ],
];

export const basicQuestions: BasicQuizQuestion[] = [
  ...makeBasic('phishing', [...phishingCore, ...phishingFill], 40),
  ...makeBasic('digital-arrest', digitalArrestQuestions, 40),
  ...makeBasic('malicious-apps', maliciousAppQuestions, 40),
  ...makeBasic('otp-scams', otpQuestions, 40),
  ...makeBasic('upi-payment-scams', upiQuestions, 40),
  ...makeBasic('fake-jobs', fakeJobQuestions, 40),
  ...makeBasic('investment-scams', investmentQuestions, 40),
  ...makeBasic('social-engineering', socialEngineeringQuestions, 40),
  ...makeBasic('account-security', accountSecurityQuestions, 40),
];

type StoryNodeSpec = [
  context: string,
  prompt: string,
  texts: [string, string, string],
  safeChoiceIndex?: 0 | 1 | 2,
];

type StoryEndingSpec = Omit<StoryEnding, 'outcome'> & {
  outcome?: StoryEnding['outcome'];
};

const storyGraph: [string, string, string][] = [
  ['n2', 'n3', 'n4'],
  ['n5', 'n6', 'n7'],
  ['n5', 'n8', 'n9'],
  ['n7', 'n10', 'n11'],
  ['n12', 'n13', 'ending-4'],
  ['n12', 'n14', 'ending-4'],
  ['n13', 'n15', 'ending-4'],
  ['n12', 'n13', 'ending-4'],
  ['n13', 'n15', 'ending-4'],
  ['n12', 'n15', 'ending-4'],
  ['n13', 'n14', 'ending-4'],
  ['ending-4', 'ending-1', 'ending-4'],
  ['ending-4', 'ending-2', 'ending-4'],
  ['ending-4', 'ending-3', 'ending-4'],
  ['ending-4', 'ending-1', 'ending-4'],
];

function makeStory(
  topicId: QuizTopicId,
  id: string,
  title: string,
  introduction: string,
  nodeSpecs: StoryNodeSpec[],
  endings: [StoryEndingSpec, StoryEndingSpec, StoryEndingSpec, StoryEndingSpec],
): QuizStory {
  const nodes: StoryQuestionNode[] = nodeSpecs.map(
    ([context, prompt, texts, safeChoiceIndex = 1], index) => {
      const nodeId = `n${index + 1}`;
      const nextIds = storyGraph[index];
      const choices: [StoryChoice, StoryChoice, StoryChoice] = [0, 1, 2].map((choiceIndex) => ({
        id: `${id}-${nodeId}-choice-${choiceIndex + 1}`,
        text: texts[choiceIndex],
        nextNodeId: nextIds[choiceIndex],
        consequence:
          choiceIndex === safeChoiceIndex
            ? `Choosing “${texts[choiceIndex]}” helps me limit exposure in this situation.`
            : `Choosing “${texts[choiceIndex]}” could expose me to further fraud or account risk.`,
        risk: choiceIndex === safeChoiceIndex ? 'safe' : 'unsafe',
        ...(choiceIndex !== safeChoiceIndex ? { saferAlternative: texts[safeChoiceIndex] } : {}),
      })) as [StoryChoice, StoryChoice, StoryChoice];
      return {
        id: nodeId,
        context,
        prompt,
        choices,
        status: 'verified',
        verification: MANUAL_ATTESTATION,
      };
    },
  );

  const completedEndings: StoryEnding[] = endings.map((ending) => ({
    ...ending,
    outcome: ending.outcome ?? 'good',
  }));

  return {
    id,
    topicId,
    title,
    introduction,
    startNodeId: 'n1',
    nodes,
    endings: completedEndings,
    status: 'verified',
    verification: MANUAL_ATTESTATION,
  };
}

export const quizStories: QuizStory[] = [
  makeStory(
    'phishing',
    'phishing-inbox-trap',
    'The Unexpected Delivery',
    'I receive an unexpected delivery notice while at work and a link asks me to check a parcel or verify my account.',
    [
      [
        'I am at work when I get the notice.',
        'What do I do with the unfamiliar parcel link?',
        [
          'Open it to check',
          'Verify the shipment through an official route',
          'Reply with my address',
        ],
      ],
      [
        'The link is not in my genuine account history.',
        'How do I handle the claimed delivery fee?',
        [
          'Pay the fee anyway',
          'Ignore the request and keep the message',
          'Forward it to coworkers',
        ],
      ],
      [
        'A second message pretends to come from my colleague.',
        'How do I confirm whether it is really my colleague?',
        ['Trust the sender name', 'Check through a known contact method', 'Send my login details'],
      ],
      [
        'My colleague is unavailable, and I see a login page.',
        'What do I verify before entering credentials?',
        ['The familiar colours', 'The address and whether I initiated login', 'Only the lock icon'],
      ],
      [
        'A sign-in prompt appears that I did not initiate.',
        'How do I respond?',
        ['Approve it', 'Deny it and review active sessions', 'Share the prompt'],
      ],
      [
        'I consider changing my password.',
        'Which action protects me most?',
        [
          'Reuse a password',
          'Create a unique password and secure recovery',
          'Send my old password',
        ],
      ],
      [
        'The fake page offers a verification download.',
        'What do I do?',
        ['Download it', 'Leave and run a trusted security check', 'Disable protection'],
      ],
      [
        'Someone offers cleanup help after the incident.',
        'How do I respond?',
        ['Pay for cleanup', 'Use official support', 'Grant screen access'],
      ],
      [
        'I want to preserve what happened.',
        'What is my safest next step?',
        ['Post the link publicly', 'Keep relevant messages privately', 'Delete every message'],
      ],
      [
        'I check my account for unusual activity.',
        'What do I review?',
        [
          'Only the profile picture',
          'Active sessions and recent security alerts',
          'Other users’ passwords',
        ],
      ],
      [
        'The sender asks me to share an OTP.',
        'How do I answer?',
        ['Share it', 'Keep it private and verify the request', 'Read half of it'],
      ],
      [
        'I am offered a refund page through chat.',
        'Where do I complete any refund?',
        ['The chat link', 'A trusted official account route', 'A page that asks for my PIN'],
      ],
      [
        'A new sender asks for identity documents.',
        'What do I do?',
        ['Send everything', 'Share only through a verified need', 'Post them publicly'],
      ],
      [
        'I see a browser warning on a sign-in page.',
        'How do I proceed?',
        [
          'Ignore the warning',
          'Leave the page and use an official address',
          'Download the warning',
        ],
      ],
      [
        'I finish the incident review.',
        'What habit do I keep?',
        [
          'Act on urgent links',
          'Verify independently and protect my secrets',
          'Share codes when asked',
        ],
      ],
    ],
    [
      {
        id: 'ending-1',
        title: 'Credential Protection',
        narrative: 'I stop the chain before giving away data and restore my account protections.',
        takeaway: 'Verify links and keep sign-in codes private.',
      },
      {
        id: 'ending-2',
        title: 'Careful Recovery',
        narrative: 'I secure my account, review sessions and preserve useful evidence.',
        takeaway: 'Change exposed credentials and check account activity.',
      },
      {
        id: 'ending-3',
        title: 'Support Through a Trusted Route',
        narrative: 'I obtain help only through an independently known official channel.',
        takeaway: 'Unsolved cleanup offers can be a second scam.',
      },
      {
        id: 'ending-4',
        title: 'Credential Exposure Risk',
        narrative:
          'I follow a suspicious request, giving an attacker a chance to access my account or personal information. I stop contact and secure affected accounts through official channels.',
        takeaway:
          'Change exposed credentials, review active sessions and report the incident through a trusted route.',
        outcome: 'bad',
      },
    ],
  ),
  makeStory(
    'digital-arrest',
    'digital-arrest-court-call',
    'The Case-Number Call',
    'I receive a video call from someone claiming to represent an official investigation. The caller knows my name and demands immediate action.',
    [
      [
        'I do not recognize the caller.',
        'What do I do first?',
        ['Remain in the call', 'End the call and stay calm', 'Share my address'],
      ],
      [
        'The caller sends a formal-looking document.',
        'How do I verify the claim?',
        ['Trust the document', 'Use a known official channel', 'Pay a fee'],
      ],
      [
        'The caller threatens arrest if I leave video.',
        'What is safest?',
        ['Stay visible', 'Do not accept isolation or threats', 'Turn off the camera'],
      ],
      [
        'I am asked to install a screen-sharing app.',
        'How do I respond?',
        ['Install it', 'Decline and keep my security active', 'Share bank access'],
      ],
      [
        'The caller asks for an OTP.',
        'What do I do?',
        ['Share it', 'Never share it', 'Read half of it'],
      ],
      [
        'I am told to move money to a safe account.',
        'How do I protect my funds?',
        ['Move the funds', 'Do not transfer control to a stranger', 'Give my PIN'],
      ],
      [
        'The caller demands secrecy.',
        'What is prudent?',
        ['Keep it secret', 'Tell a trusted person', 'Send identity papers'],
      ],
      [
        'A QR code is sent for a release fee.',
        'What do I do?',
        ['Scan it', 'Verify the fee independently', 'Share my PIN'],
      ],
      [
        'The caller threatens consequences for silence.',
        'What is my best response?',
        ['Stay silent and comply', 'Hang up and preserve details', 'Reply with threats'],
      ],
      [
        'I review the call later.',
        'What record do I keep?',
        ['My full bank PIN', 'The number and relevant messages', 'No details'],
      ],
      [
        'The caller offers a private court app.',
        'How do I proceed?',
        ['Install it', 'Verify the process independently', 'Grant accessibility access'],
      ],
      [
        'I am pressured to buy a digital wallet.',
        'What do I do?',
        ['Buy it', 'Decline and do not transfer assets', 'Send the wallet password'],
      ],
      [
        'A trusted person helps me assess the claim.',
        'What is the next safe step?',
        ['Act on the caller alone', 'Follow an independently verified route', 'Keep paying'],
      ],
      [
        'The caller continues with a new deadline.',
        'How do I respond?',
        ['Rush to comply', 'Pause and seek trusted guidance', 'Record a confession'],
      ],
      [
        'I conclude the incident.',
        'What is my strongest protection?',
        ['Pay to feel safe', 'Do not pay or share secrets under threat', 'Stay isolated'],
      ],
    ],
    [
      {
        id: 'ending-1',
        title: 'Threat Broken',
        narrative: 'I end the call and keep my money and credentials private.',
        takeaway: 'No legitimate threat requires secrecy or a private transfer.',
      },
      {
        id: 'ending-2',
        title: 'Claim Verified Safely',
        narrative:
          'I check the supposed investigation through known channels and find no basis for payment.',
        takeaway: 'Caller IDs and documents do not prove authority.',
      },
      {
        id: 'ending-3',
        title: 'Supported Response',
        narrative: 'I involve trusted help and preserve only the details needed for review.',
        takeaway: 'Pressure and urgency are strong scam indicators.',
      },
      {
        id: 'ending-4',
        title: 'Scam Escalates',
        narrative:
          'I comply with the caller’s demand, putting my money or personal information at risk. I end contact, tell someone I trust and check with official support.',
        takeaway:
          'Do not transfer funds or share codes; contact your bank or authorities through known channels.',
        outcome: 'bad',
      },
    ],
  ),
  makeStory(
    'malicious-apps',
    'malicious-app-installer',
    'The Required Helper App',
    'I receive a package message that requires an app to view it. The app is offered outside the normal store.',
    [
      [
        'A package link opens an external installer.',
        'What do I check first?',
        ['Only the app icon', 'Publisher and store availability', 'Download speed'],
      ],
      [
        'The installer requests contacts and SMS.',
        'How do I respond?',
        ['Allow everything', 'Deny unrelated permissions', 'Share account codes'],
      ],
      [
        'The app asks me to disable protection.',
        'What is safest?',
        ['Disable it', 'Keep protection and stop the install', 'Pause antivirus only'],
      ],
      [
        'Accessibility access is requested.',
        'What do I do?',
        ['Grant it', 'Reject it unless clearly necessary', 'Share my PIN'],
      ],
      [
        'The app overlays other apps.',
        'How do I respond?',
        ['Keep it active', 'Remove overlay access and investigate', 'Allow all alerts'],
      ],
      [
        'An unknown app remains after cancellation.',
        'What next?',
        ['Leave it', 'Uninstall and review permissions', 'Grant needed access'],
      ],
      [
        'The app asks for screen sharing.',
        'What do I do?',
        ['Share my screen', 'Decline and end the session', 'Show my password'],
      ],
      [
        'I review side effects.',
        'What is useful?',
        ['Check app permissions and accounts', 'Ignore changes', 'Reuse passwords'],
        0,
      ],
      [
        'A support account requests cleanup payment.',
        'How do I respond?',
        ['Pay it', 'Use trusted support instead', 'Share credentials'],
      ],
      [
        'A copied app page asks for notification access.',
        'What do I decide?',
        ['Allow all alerts', 'Limit notifications to needed features', 'Forward every alert'],
      ],
      [
        'The app asks for location continuously.',
        'What is safest?',
        ['Always allow', 'Deny or limit access', 'Share live coordinates'],
      ],
      [
        'A permission request has no explanation.',
        'What do I do?',
        ['Approve it', 'Ask why or deny it', 'Reset the phone'],
      ],
      [
        'I notice unexpected mobile data use.',
        'How do I proceed?',
        ['Ignore it', 'Review and remove suspicious apps', 'Install more tools'],
      ],
      [
        'The app offers a paid unlock.',
        'What is prudent?',
        ['Pay through chat', 'Use an official purchase route', 'Share wallet keys'],
      ],
      [
        'I finish the incident review.',
        'What habit protects me now?',
        [
          'Install every shared app',
          'Verify publisher and permissions',
          'Disable security for convenience',
        ],
      ],
    ],
    [
      {
        id: 'ending-1',
        title: 'No Unwanted Install',
        narrative: 'I reject the external installer and keep device protections active.',
        takeaway: 'Verify publisher and app-store availability.',
      },
      {
        id: 'ending-2',
        title: 'Access Reduced',
        narrative: 'I revoke unnecessary permissions and remove unknown components.',
        takeaway: 'Grant only permissions that match a clear feature.',
      },
      {
        id: 'ending-3',
        title: 'Device Reviewed',
        narrative: 'I check accounts and recent app activity after the attempted install.',
        takeaway: 'Unexpected behaviour deserves review.',
      },
      {
        id: 'ending-4',
        title: 'Device at Risk',
        narrative:
          'I install or grant access to an untrusted app, which could expose data or account activity. I remove suspicious access and get help through trusted support.',
        takeaway:
          'Review permissions and account activity, then use trusted security tools to check the device.',
        outcome: 'bad',
      },
    ],
  ),
  makeStory(
    'otp-scams',
    'otp-account-rescue',
    'The Wrong Bank Support Call',
    'I get a call claiming a bank transfer is pending and asking me to use an OTP to stop it, though I did not start the transfer.',
    [
      [
        'I receive the first OTP-related request.',
        'What do I do?',
        ['Share the code', 'End the call and keep it private', 'Send half of it'],
      ],
      [
        'The caller says the OTP will cancel the payment.',
        'What is true?',
        ['It will cancel it', 'It may authorise an action', 'It proves the caller'],
      ],
      [
        'I see an unexpected sign-in prompt.',
        'How do I respond?',
        ['Approve it', 'Deny it and review sessions', 'Forward it'],
      ],
      [
        'A second SMS OTP arrives.',
        'What do I do?',
        ['Share it for safety', 'Keep it private and check the official app', 'Post it'],
      ],
      [
        'The caller asks me to confirm the code verbally.',
        'What is safest?',
        ['Read it aloud', 'Do not reveal it', 'Text one digit'],
      ],
      [
        'I suspect my password was stolen.',
        'What next?',
        ['Reuse the old password', 'Change it and secure recovery', 'Ignore the reset'],
      ],
      [
        'The caller offers to read the code back.',
        'How do I respond?',
        ['Let them', 'End the call and preserve details', 'Send a screenshot'],
      ],
      [
        'I want official support.',
        'Which route do I use?',
        ['The caller’s number', 'A provider channel I know independently', 'A chat link'],
      ],
      [
        'I find an unknown device after securing the account.',
        'What do I do?',
        ['Leave it', 'Remove it and review activity', 'Approve it'],
      ],
      [
        'I receive a reset code I did not request.',
        'How do I proceed?',
        ['Share it', 'Cancel or review the reset privately', 'Post it'],
      ],
      [
        'The caller asks for an email OTP.',
        'What is safest?',
        ['Share it', 'Keep email codes private too', 'Print the email'],
      ],
      [
        'I notice a password-change prompt.',
        'What do I do?',
        ['Approve it', 'Deny and secure the account', 'Send the OTP'],
      ],
      [
        'A new device prompts for verification.',
        'How do I check it?',
        ['Trust the name', 'Confirm whether I initiated the sign-in', 'Approve quickly'],
      ],
      [
        'I finish the account review.',
        'What do I keep protected?',
        [
          'My OTPs and recovery codes',
          'Every OTP notification',
          'Passwords and codes in public chat',
        ],
      ],
      [
        'I adopt a final habit.',
        'What protects me?',
        [
          'Share codes if callers sound official',
          'Keep OTPs private and verify unexpected requests',
          'Hide account alerts',
        ],
      ],
    ],
    [
      {
        id: 'ending-1',
        title: 'Code Never Shared',
        narrative: 'I keep every OTP private and end the caller’s control.',
        takeaway: 'An OTP is for a request I initiated, not for a caller.',
      },
      {
        id: 'ending-2',
        title: 'Account Secured',
        narrative: 'I change exposed credentials and remove unknown sessions.',
        takeaway: 'Unexpected OTP or reset messages deserve immediate review.',
      },
      {
        id: 'ending-3',
        title: 'Official Support Route',
        narrative: 'I contact the provider through an independently known channel.',
        takeaway: 'Do not trust a caller’s callback number or chat link.',
      },
      {
        id: 'ending-4',
        title: 'Account Access at Risk',
        narrative:
          'I reveal a verification code, which may let someone authorize an account action. I contact the provider through an official route and review sessions.',
        takeaway:
          'Treat shared OTPs as exposed and secure the account through its official recovery process.',
        outcome: 'bad',
      },
    ],
  ),
  makeStory(
    'upi-payment-scams',
    'upi-marketplace-overpayment',
    'The Extra-Payment Buyer',
    'I sell an item online. A buyer sends a screenshot showing extra money and asks me to refund the difference immediately.',
    [
      [
        'I receive the payment screenshot.',
        'What do I trust first?',
        ['The screenshot', 'My app’s transaction history', 'The buyer’s story'],
      ],
      [
        'No extra payment appears.',
        'What do I do?',
        ['Refund it anyway', 'Do not refund; verify the claim', 'Share my PIN'],
      ],
      [
        'The buyer sends a refund QR.',
        'What is safest?',
        ['Scan it', 'Decline and use my normal checkout', 'Enter a PIN'],
      ],
      [
        'The buyer asks for an OTP.',
        'How do I respond?',
        ['Send it', 'Never share the OTP', 'Forward the SMS'],
      ],
      [
        'The buyer pressures me to act quickly.',
        'What is prudent?',
        ['Pay before checking', 'Pause and verify outside chat', 'Share bank data'],
      ],
      [
        'A collect-payment request appears.',
        'What do I do?',
        ['Approve it', 'Decline the unknown request', 'Forward it'],
      ],
      [
        'The recipient name changes after a scan.',
        'How do I proceed?',
        ['Trust the chat', 'Cancel and verify the recipient', 'Enter my PIN twice'],
      ],
      [
        'The buyer offers a fee to unlock a refund.',
        'What is safest?',
        ['Pay the fee', 'End the interaction', 'Share card details'],
      ],
      [
        'I want to preserve evidence.',
        'What do I do?',
        ['Delete the chat', 'Save relevant messages privately', 'Forward the QR'],
      ],
      [
        'The buyer asks for a card PIN.',
        'What is the correct response?',
        ['Send it', 'Never disclose it', 'Hide one digit'],
      ],
      [
        'A repeat payment request arrives.',
        'How do I respond?',
        ['Approve it', 'Check actual status and verify', 'Send an OTP'],
      ],
      [
        'The buyer claims the app is pending.',
        'What do I check?',
        ['Only the screenshot', 'Official transaction records', 'A second QR'],
      ],
      [
        'A merchant asks me to pay outside the app.',
        'What do I do?',
        ['Proceed', 'Use a trusted checkout or verify', 'Share my PIN'],
      ],
      [
        'The buyer requests a live screen share.',
        'What is safest?',
        ['Share it', 'End the call and decline sharing', 'Show only the PIN'],
      ],
      [
        'I finish the sale review.',
        'What habit do I keep?',
        [
          'Trust payment screenshots',
          'Verify settlement and protect PIN/OTP',
          'Scan every buyer QR',
        ],
      ],
    ],
    [
      {
        id: 'ending-1',
        title: 'No Unauthorised Payment',
        narrative: 'I leave the buyer’s QR and collect requests untouched.',
        takeaway: 'Receiving money normally does not require my PIN or OTP.',
      },
      {
        id: 'ending-2',
        title: 'Transaction Verified',
        narrative: 'I rely on actual app history rather than an edited screenshot.',
        takeaway: 'Check settlement independently before refunding.',
      },
      {
        id: 'ending-3',
        title: 'Evidence Preserved',
        narrative: 'I keep useful messages and avoid amplifying the scam QR.',
        takeaway: 'A private record can help later review.',
      },
      {
        id: 'ending-4',
        title: 'Payment Loss Risk',
        narrative:
          'I follow a payment or refund request without checking it, putting money or payment details at risk. I contact my bank or payment provider through an official route.',
        takeaway:
          'Check transaction status in the official app and report unauthorized payments promptly.',
        outcome: 'bad',
      },
    ],
  ),
  makeStory(
    'fake-jobs',
    'fake-job-onboarding',
    'The Instant Remote Offer',
    'I receive a high-paying remote role after a short chat interview. The recruiter then asks for an onboarding fee and a code.',
    [
      [
        'I receive the offer quickly.',
        'What is my first check?',
        ['Accept the salary', 'Verify the company and recruiter independently', 'Send a deposit'],
      ],
      [
        'The recruiter asks for a registration fee.',
        'What do I do?',
        ['Pay quickly', 'Reject it and verify the official process', 'Share my banking PIN'],
      ],
      [
        'The contract comes from a personal account.',
        'What is best?',
        ['Sign it', 'Check the company through a known contact', 'Send identity data'],
      ],
      [
        'I am told to buy an equipment bundle.',
        'How do I respond?',
        ['Buy it', 'Verify procurement with the company', 'Share my card PIN'],
      ],
      [
        'The recruiter asks for an identity scan and OTP.',
        'What is safest?',
        ['Send both', 'Use a verified process and keep the OTP private', 'Post the scan'],
      ],
      [
        'I am asked to receive refunds and forward commissions.',
        'What do I do?',
        ['Handle the payments', 'Do not move unknown funds', 'Share bank credentials'],
      ],
      [
        'The offer promises high pay for little work.',
        'What is prudent?',
        ['Accept', 'Compare with the role and verify realism', 'Borrow to join'],
      ],
      [
        'The recruiter says the offer is confidential.',
        'How do I respond?',
        ['Keep it secret', 'Seek independent confirmation', 'Pay without asking'],
      ],
      [
        'The recruiter asks for gift cards.',
        'What is safest?',
        ['Buy them', 'Stop and report the request', 'Send card PINs'],
      ],
      [
        'A paid interview is requested.',
        'What do I do?',
        ['Pay for access', 'Reject it and verify the employer', 'Send card data'],
      ],
      [
        'The recruiter sends a cheque and asks for part to be returned.',
        'What is the warning sign?',
        ['It is an advance', 'The cheque may be invalid or fraudulent', 'It proves employment'],
      ],
      [
        'The recruiter wants a social-media password.',
        'What do I do?',
        ['Share it', 'Keep passwords private', 'Send screenshots'],
      ],
      [
        'A new sender impersonates the company.',
        'How do I verify?',
        [
          'Trust the logo',
          'Use the company’s official contact independently',
          'Reply with documents',
        ],
      ],
      [
        'The recruiter asks for a work laptop deposit.',
        'What is safest?',
        ['Pay it', 'Verify the arrangement independently', 'Share account PIN'],
      ],
      [
        'I conclude the offer review.',
        'What is my strongest defence?',
        [
          'Trust urgency and salary',
          'Verify the employer and never pay for a job',
          'Share one OTP',
        ],
      ],
    ],
    [
      {
        id: 'ending-1',
        title: 'No Upfront Fee',
        narrative: 'I leave the registration and equipment requests unpaid.',
        takeaway: 'Legitimate work should not require secrecy or upfront fees.',
      },
      {
        id: 'ending-2',
        title: 'Employer Verified',
        narrative: 'I confirm the company and recruiter through an official independent route.',
        takeaway: 'A logo or copied contract is not proof of employment.',
      },
      {
        id: 'ending-3',
        title: 'Identity Protected',
        narrative: 'I keep account codes and identity documents from the recruiter.',
        takeaway: 'OTP, passwords and PINs are never hiring requirements.',
      },
      {
        id: 'ending-4',
        title: 'Job Scam Exposure',
        narrative:
          'I follow the recruiter’s unsafe request, risking my money, identity details or account access. I stop contact and alert my bank or provider if I shared anything.',
        takeaway: 'Do not pay for a job; secure exposed accounts and report suspicious activity.',
        outcome: 'bad',
      },
    ],
  ),
  makeStory(
    'investment-scams',
    'investment-guaranteed-wallet',
    'The Guaranteed Wallet',
    'I join a chat group promoting a wallet app that promises guaranteed returns and asks me to deposit a small amount.',
    [
      [
        'I see the first return promise.',
        'What do I examine?',
        [
          'The return promise',
          'Operator identity, terms and independent records',
          'A member screenshot',
        ],
      ],
      [
        'A withdrawal screenshot is shown.',
        'What is prudent?',
        ['Assume it is real', 'Look for independent records', 'Deposit more'],
      ],
      [
        'The app asks for a private-wallet transfer.',
        'What do I do?',
        ['Move the funds', 'Use a verifiable custody channel', 'Share recovery words'],
      ],
      [
        'A fee appears before withdrawal.',
        'What is safest?',
        ['Pay the fee', 'Stop and investigate withdrawal terms', 'Borrow for it'],
      ],
      [
        'The manager offers a better tier after a loss.',
        'How do I respond?',
        ['Upgrade quickly', 'Assess risk independently', 'Share my OTP'],
      ],
      [
        'A celebrity endorsement is shown.',
        'What is prudent?',
        ['Trust the image', 'Verify the endorsement independently', 'Send funds'],
      ],
      [
        'The group warns me not to discuss the opportunity.',
        'What do I do?',
        ['Keep it secret', 'Seek independent advice', 'Recruit friends'],
      ],
      [
        'The operator demands remote account access.',
        'What is safest?',
        ['Allow it', 'Never share credentials or recovery keys', 'Use a guest PIN'],
      ],
      [
        'I am offered a bonus for recruiting.',
        'How do I respond?',
        ['Recruit immediately', 'Assess the scheme before involving others', 'Share my app PIN'],
      ],
      [
        'The platform hides fees until I deposit.',
        'What do I do?',
        ['Deposit and inspect later', 'Require clear terms before investing', 'Invite friends'],
      ],
      [
        'A future price is guaranteed.',
        'What is true?',
        ['A chart guarantees profit', 'Future prices cannot be guaranteed', 'Risk disappears'],
      ],
      [
        'I am asked to send a tax before withdrawal.',
        'What is safest?',
        ['Pay it', 'Verify independently and stop further payments', 'Borrow the tax'],
      ],
      [
        'The owner and terms remain unverifiable.',
        'What do I do?',
        ['Invest anyway', 'Avoid it until identity and terms are clear', 'Send an OTP'],
      ],
      [
        'The manager calls a loss “proof” of near success.',
        'How do I respond?',
        ['Add more funds', 'Stop loss-chasing and review risk', 'Send wallet keys'],
      ],
      [
        'I conclude the offer review.',
        'What is my strongest defence?',
        ['Trust guarantees', 'Verify operator, terms and risk independently', 'Recruit quickly'],
      ],
    ],
    [
      {
        id: 'ending-1',
        title: 'Funds Preserved',
        narrative: 'I leave the guaranteed-return scheme without depositing or paying fees.',
        takeaway: 'Guaranteed profits and urgency are strong warning signs.',
      },
      {
        id: 'ending-2',
        title: 'Claim Independently Checked',
        narrative: 'I verify the operator and endorsements outside the chat group.',
        takeaway: 'Screenshots and celebrity names are not reliable proof.',
      },
      {
        id: 'ending-3',
        title: 'Account Secrets Protected',
        narrative: 'I keep wallet recovery words and account credentials private.',
        takeaway: 'No investment should require remote or recovery-key access.',
      },
      {
        id: 'ending-4',
        title: 'Investment Loss Risk',
        narrative:
          'I act on a guaranteed-return pitch, risking money or account details. I stop further transfers and contact my financial provider through an official channel.',
        takeaway:
          'Avoid adding funds to recover losses; preserve records and report suspected fraud.',
        outcome: 'bad',
      },
    ],
  ),
  makeStory(
    'social-engineering',
    'social-engineering-urgent-supervisor',
    'The Borrowed Boss Identity',
    'I receive a private message from an account that appears to be my supervisor. It asks for an urgent account transfer and secrecy.',
    [
      [
        'The request arrives privately.',
        'What do I do first?',
        ['Transfer funds', 'Verify through a known channel', 'Share my password'],
      ],
      [
        'The sender knows my project name.',
        'What does that prove?',
        ['Authority', 'Nothing without identity verification', 'That a transfer is safe'],
      ],
      [
        'The sender threatens consequences if I delay.',
        'What is safest?',
        ['Comply', 'Pause and contact a trusted person', 'Send an OTP'],
      ],
      [
        'A request for account login appears.',
        'How do I respond?',
        ['Send it', 'Never share credentials', 'Send a screenshot'],
      ],
      [
        'The sender asks me to approve a sign-in prompt.',
        'What is prudent?',
        ['Approve it', 'Deny it and review account activity', 'Forward it'],
      ],
      [
        'The message demands secrecy from the team.',
        'What is a warning sign?',
        ['It may prevent verification', 'It is normal policy', 'It proves urgency'],
      ],
      [
        'A QR is offered for quick approval.',
        'What do I do?',
        ['Scan it', 'Decline and use an official process', 'Enter my PIN'],
      ],
      [
        'I want to preserve the message.',
        'What is useful?',
        ['Delete it', 'Save relevant details privately', 'Post it publicly'],
      ],
      [
        'The sender asks for a second favour.',
        'How do I respond?',
        ['Continue complying', 'Set a boundary and verify every request', 'Share small secrets'],
      ],
      [
        'A stranger uses a known past event.',
        'What do I do?',
        ['Trust the detail', 'Verify identity on another channel', 'Send a password'],
      ],
      [
        'The sender asks for a short code.',
        'What is safest?',
        ['Read it aloud', 'Keep it private', 'Screenshot it'],
      ],
      [
        'A coworker asks me to bypass approval.',
        'How do I proceed?',
        ['Bypass it', 'Follow approved procedures', 'Share credentials'],
      ],
      [
        'The sender threatens a family member.',
        'What do I do?',
        ['Comply', 'Contact the person directly and verify', 'Send money'],
      ],
      [
        'Flattery comes before a data request.',
        'What is prudent?',
        ['Grant access', 'Recognise the manipulation and verify', 'Send private photos'],
      ],
      [
        'I conclude the interaction.',
        'What is my strongest defence?',
        [
          'Act before anyone checks',
          'Verify identity and slow down under pressure',
          'Keep communication secret',
        ],
      ],
    ],
    [
      {
        id: 'ending-1',
        title: 'No Transfer or Secret Shared',
        narrative: 'I stop the impersonation attempt before it reaches my accounts or credentials.',
        takeaway: 'Authority claims require independent identity checks.',
      },
      {
        id: 'ending-2',
        title: 'Pressure Broken',
        narrative: 'I involve a trusted person and refuse secrecy and urgency.',
        takeaway: 'A pause is a powerful defence against manipulation.',
      },
      {
        id: 'ending-3',
        title: 'Credentials Protected',
        narrative: 'I deny sign-in prompts and keep codes and passwords private.',
        takeaway: 'Never approve an unexpected prompt or disclose an OTP.',
      },
      {
        id: 'ending-4',
        title: 'Impersonation Succeeds',
        narrative:
          'I follow an unverified demand, potentially exposing money, private data or account access. I stop contact, verify independently and secure anything affected.',
        takeaway:
          'Contact affected financial providers through known channels and preserve relevant messages.',
        outcome: 'bad',
      },
    ],
  ),
  makeStory(
    'account-security',
    'account-security-recovery-night',
    'The Unexpected Account Recovery',
    'I see a sign-in alert, receive a password reset message and find a new device in my account list shortly before bed.',
    [
      [
        'I see the unknown sign-in.',
        'What do I do?',
        ['Approve it', 'Deny it and review active sessions', 'Ignore it'],
      ],
      [
        'The primary email controls many resets.',
        'Which account do I secure first?',
        ['A public profile', 'My primary email and recovery', 'Only a shopping account'],
      ],
      [
        'I receive a reset code I did not request.',
        'What is safest?',
        ['Share it', 'Keep it private and review the reset', 'Post it'],
      ],
      [
        'I change my password.',
        'What makes it strong?',
        ['A short reused phrase', 'A long, unique password in a protected manager', 'My birthday'],
      ],
      [
        'I enable a second factor.',
        'Which method is strongest here?',
        ['An authenticator or security key', 'A publicly posted code', 'No backup'],
        0,
      ],
      [
        'I see an old connected app.',
        'What do I do?',
        ['Keep every app', 'Review access and revoke unnecessary access', 'Share passwords'],
      ],
      [
        'The account offers recovery codes.',
        'What is safest?',
        ['Post them', 'Store them privately and securely', 'Send them to friends'],
      ],
      [
        'I notice an unknown browser session.',
        'What next?',
        ['Leave it', 'End it and review recent activity', 'Approve it'],
      ],
      [
        'I check reused passwords.',
        'What tool helps?',
        ['A public file', 'A password manager audit', 'Repeated password notes'],
      ],
      [
        'A recovery email is outdated.',
        'What do I do?',
        ['Ignore it', 'Update and secure the recovery method', 'Send the alert'],
      ],
      [
        'A lost 2FA device is still trusted.',
        'How do I respond?',
        ['Wait', 'Use recovery options and remove the device', 'Share backup codes'],
      ],
      [
        'A public device asks to save my password.',
        'What is safest?',
        ['Save it', 'Avoid it or protect shared-profile access', 'Leave the account signed in'],
      ],
      [
        'A connected app requests account login.',
        'What do I do?',
        ['Enter credentials', 'Use the official sign-in flow', 'Share my password'],
      ],
      [
        'My backup email is used for every account.',
        'What do I do?',
        ['Leave it alone', 'Protect it strongly and diversify recovery', 'Reuse the same password'],
      ],
      [
        'I finish the incident review.',
        'What routine do I keep?',
        [
          'Ignore alerts and reuse passwords',
          'Use unique passwords, 2FA and regular session reviews',
          'Share OTPs for support',
        ],
      ],
    ],
    [
      {
        id: 'ending-1',
        title: 'Unknown Session Removed',
        narrative: 'I deny the alert and close sessions I do not recognize.',
        takeaway: 'Review active sessions after an unexpected sign-in.',
      },
      {
        id: 'ending-2',
        title: 'Credentials Strengthened',
        narrative: 'I replace reused passwords and secure recovery methods.',
        takeaway: 'Unique passwords and 2FA add layered protection.',
      },
      {
        id: 'ending-3',
        title: 'Recovery Codes Protected',
        narrative: 'I keep recovery codes private and remove outdated trusted devices.',
        takeaway: 'Recovery methods are powerful account secrets.',
      },
      {
        id: 'ending-4',
        title: 'Account Compromise Risk',
        narrative:
          'I approve an unexpected request or leave a security gap, giving someone a chance to access my account. I deny further requests, change exposed credentials and review sessions.',
        takeaway:
          'Use official recovery options, end unknown sessions and secure recovery methods.',
        outcome: 'bad',
      },
    ],
  ),
];

function isVerifiedQuestion(question: QuizQuestion): boolean {
  if (question.status !== 'verified') return false;
  return (
    question.prompt.trim().length > 0 &&
    question.options.length >= 2 &&
    question.options.every((option) => option.trim().length > 0) &&
    Number.isInteger(question.answer) &&
    question.answer >= 0 &&
    question.answer < question.options.length &&
    question.explain.trim().length > 0 &&
    hasValidVerification(question.verification)
  );
}

function hasValidVerification(verification: QuizVerification | undefined): boolean {
  if (
    !verification ||
    typeof verification.reviewer !== 'string' ||
    !Array.isArray(verification.sources)
  ) {
    return false;
  }
  if (verification.reviewer.trim().length === 0) return false;
  if (verification.method === 'manual-attestation') return verification.sources.length === 0;
  if (verification.method !== 'source-review' || verification.sources.length === 0) return false;
  return verification.sources.every((source) => {
    if (
      !source ||
      typeof source !== 'object' ||
      typeof source.label !== 'string' ||
      typeof source.url !== 'string' ||
      source.label.trim().length === 0
    ) {
      return false;
    }
    try {
      return new URL(source.url).protocol === 'https:';
    } catch {
      return false;
    }
  });
}

export function getVerifiedQuestions(topicId: QuizTopicId): BasicQuizQuestion[] {
  return basicQuestions.filter(
    (question): question is BasicQuizQuestion =>
      question.topicId === topicId && question.kind === 'basic' && isVerifiedQuestion(question),
  );
}

export function validateStoryGraph(story: QuizStory): boolean {
  if (story.nodes.length !== 15 || story.endings.length !== 4) return false;
  if (!story.startNodeId || !story.nodes.some((node) => node.id === story.startNodeId))
    return false;

  const nodeIds = new Set(story.nodes.map((node) => node.id));
  if (nodeIds.size !== 15 || story.nodes.some((node) => node.id.trim().length === 0)) return false;
  const endingIds = new Set(story.endings.map((ending) => ending.id));
  if (
    endingIds.size !== 4 ||
    story.endings.some(
      (ending) =>
        !ending.id.trim() ||
        !ending.title.trim() ||
        !ending.narrative.trim() ||
        !ending.takeaway.trim() ||
        (ending.outcome !== 'good' && ending.outcome !== 'bad'),
    )
  ) {
    return false;
  }

  const targetIds = new Set([...nodeIds, ...endingIds]);
  for (const node of story.nodes) {
    if (node.context.trim().length === 0 || node.prompt.trim().length === 0) return false;
    if (node.choices.length !== 3) return false;
    const choiceIds = new Set(node.choices.map((choice) => choice.id));
    if (choiceIds.size !== 3) return false;
    for (const choice of node.choices) {
      if (
        !choice.id.trim() ||
        !choice.text.trim() ||
        !choice.consequence.trim() ||
        !targetIds.has(choice.nextNodeId)
      ) {
        return false;
      }
      if (choice.risk !== 'safe' && choice.risk !== 'unsafe') return false;
      if (
        choice.risk === 'unsafe' &&
        (!choice.saferAlternative ||
          !node.choices.some(
            (alternative) =>
              alternative.text === choice.saferAlternative && alternative.risk === 'safe',
          ))
      ) {
        return false;
      }
    }
  }

  const adjacency = new Map(
    story.nodes.map((node) => [
      node.id,
      node.choices.map((choice) => choice.nextNodeId).filter((id) => nodeIds.has(id)),
    ]),
  );
  const color = new Map<string, number>();
  function hasCycle(nodeId: string): boolean {
    const state = color.get(nodeId) ?? 0;
    if (state === 1) return true;
    if (state === 2) return false;
    color.set(nodeId, 1);
    for (const nextId of adjacency.get(nodeId) ?? []) {
      if (hasCycle(nextId)) return true;
    }
    color.set(nodeId, 2);
    return false;
  }
  if (hasCycle(story.startNodeId)) return false;

  const reachableNodes = new Set<string>();
  const reachableEndings = new Set<string>();
  let earlyUnsafe = false;
  const depth = new Map<string, number>([[story.startNodeId, 1]]);

  function visit(nodeId: string) {
    if (reachableNodes.has(nodeId)) return;
    reachableNodes.add(nodeId);
    const node = story.nodes.find((candidate) => candidate.id === nodeId);
    if (!node) return;
    const nodeDepth = depth.get(nodeId) ?? 1;
    for (const choice of node.choices) {
      if (endingIds.has(choice.nextNodeId)) {
        reachableEndings.add(choice.nextNodeId);
        if (nodeDepth === 3 && choice.risk === 'unsafe') earlyUnsafe = true;
      } else {
        const nextDepth = nodeDepth + 1;
        if (
          !depth.has(choice.nextNodeId) ||
          nextDepth < (depth.get(choice.nextNodeId) ?? Infinity)
        ) {
          depth.set(choice.nextNodeId, nextDepth);
        }
        visit(choice.nextNodeId);
      }
    }
  }
  visit(story.startNodeId);
  if (reachableNodes.size !== 15 || reachableEndings.size !== 4 || !earlyUnsafe) return false;

  function routeLengths(nodeId: string, visited: Set<string>): number[] {
    const node = story.nodes.find((candidate) => candidate.id === nodeId);
    if (!node) return [];
    const lengths: number[] = [];
    for (const choice of node.choices) {
      if (endingIds.has(choice.nextNodeId)) {
        lengths.push(visited.size);
      } else if (!visited.has(choice.nextNodeId)) {
        const nextVisited = new Set(visited);
        nextVisited.add(choice.nextNodeId);
        lengths.push(...routeLengths(choice.nextNodeId, nextVisited));
      }
    }
    return lengths;
  }
  const lengths = routeLengths(story.startNodeId, new Set([story.startNodeId]));
  if (lengths.length === 0 || lengths.some((length) => length < 3 || length > 10)) return false;
  return true;
}

export function getVerifiedStory(topicId: QuizTopicId): QuizStory | undefined {
  const story = quizStories.find((candidate) => candidate.topicId === topicId);
  if (!story || story.status !== 'verified' || !hasValidVerification(story.verification)) {
    return undefined;
  }
  if (story.title.trim().length === 0 || story.introduction.trim().length === 0) return undefined;
  if (
    story.nodes.length !== 15 ||
    !story.nodes.every(
      (node) => node.status === 'verified' && hasValidVerification(node.verification),
    )
  ) {
    return undefined;
  }
  if (!validateStoryGraph(story)) return undefined;
  return story;
}

export function isQuizTopicId(value: unknown): value is QuizTopicId {
  return quizTopics.some((topic) => topic.id === value);
}
