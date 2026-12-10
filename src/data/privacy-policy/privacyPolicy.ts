import type { LegalDocumentData } from "@/components/ui/legal-document-section";

export const ADDRESS_TEXT =
  "PUP EXPORTS PRIVATE LIMITED, Survey No.17/1A, Plot No.467 Gaulane Shivar, PO Vilholi, Gaulane Rd, Taluka, Nashik, Maharashtra 422010.";

export const SHORT_ADDRESS_TEXT =
  "Survey No.17/1A, Plot No.467 Gaulane Shivar, PO Vilholi, Gaulane Rd, Taluka, Nashik, Maharashtra 422010.";

export const ADDRESS_URL = "https://maps.app.goo.gl/xmtNy3bdSWfsp9b56";

export const privacyPolicyData: LegalDocumentData = {
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Privacy Policy" },
  ],
  eyebrow: "Legal & Compliance",
  icon: "shield",
  title: "Privacy Policy",
  subtitle: "Last updated in May 2021",
  contact: {
    email: "info@pupexports.com",
    phone: "7410010007",
    phoneHref: "tel:+917410010007",
    addressText: ADDRESS_TEXT,
    shortAddressText: SHORT_ADDRESS_TEXT,
    addressUrl: ADDRESS_URL,
  },
  introParagraphs: [
    "PUP EXPORTS PRIVATE LIMITED are committed to the protecting of your personal data and rights of privacy. This policy explains when and why we collect personal information about you, how we use it, the conditions under which we may disclose it to others, how we keep it safe and secure and your rights and choices in relation to your information.",
    "Any questions regarding this policy and our privacy practices should be sent by email to {{EMAIL}} or by writing to {{ADDRESS}} Alternatively you can telephone {{PHONE}}.",
  ],
  sections: [
    {
      id: "who-are-we",
      title: "Who are we?",
      paragraphs: [
        "We are PUP EXPORTS PRIVATE LIMITED a manufacturer, distributor and supplier of diaries, notebooks and leather gifts.",
        "In this policy \u2018PUP EXPORTS PRIVATE LIMITED\u2019, \u2018we\u2019, \u2018us\u2019, \u2018our\u2019, or \u2018company\u2019 means:",
        "PUP EXPORTS PRIVATE LIMITED a company registered in India, {{SHORT_ADDRESS}}",
      ],
    },
    {
      id: "how-we-collect-information",
      title: "How do we collect information from you?",
      paragraphs: ["We obtain information in the following ways:"],
      subsections: [
        {
          title: "Information you give us directly",
          paragraphs: [
            "For example, we may obtain information about you when you order product, request samples or information, respond to our marketing activities, visit our web site, use our live chat facility or participate in our promotional events.",
          ],
        },
        {
          title: "Information you give us indirectly",
          paragraphs: [
            "Your information may be shared with us by third parties, which might include independent event organisers, for example exhibition companies and trade bodies, subcontractors acting on our behalf who provide us with technical, payment or delivery services, our business partners, advertising networks analytics providers and search information providers.",
            "You should check any privacy policy provided to you when you give your data to a third party.",
          ],
        },
        {
          title: "When you visit this website",
          paragraphs: [
            "We, like many companies, automatically collect the following information:",
            "Technical information, including the type of device you are using, the IP address, browser and operating system being used to connect your computer to the internet. This information may be used to improve the services we offer.",
            "Information about your visit to this website, for example we collect information about pages you visit and how you navigate the website, i.e. length of visits to certain pages, products and services you viewed and searched for, referral sources (e.g. how you arrived at our website). We collect and use your personal information by using cookies on our website \u2013 more information on cookies can be found under the \u2018Use of Cookies\u2019 section below.",
          ],
        },
        {
          title: "Social Media",
          paragraphs: [
            "When you interact with us on social media platforms such as Facebook and Twitter, we may obtain information about you (for example, when you publicly tag us in an event photo). The information we receive will depend on the privacy preferences you have set for those types of platforms.",
          ],
        },
        {
          title: "Public Information",
          paragraphs: [
            "We supplement information with information from publicly available sources such as annual reviews, corporate websites, public social media accounts, the electoral register and Companies House in order to create a fuller understanding of interest in our products and services. For more information, please see the section on \u2018Building Profiles\u2019 below.",
          ],
        },
        {
          title: "What type of information is collected from you?",
          paragraphs: [
            "The personal information we collect, store and use might include: Your name and contact details (including postal address, email address and telephone number); your date of birth, information about your activities on our website and about the device used to access it, for instance your IP address and geographical location; your bank or credit card details. If you make a purchase, your card information is not held by us, it is collected by our third party payment processors, who specialise in the secure online capture and processing of credit/debit card transactions; or any other information openly shared with us.",
            "Data protection laws recognise certain categories of personal information as sensitive and therefore requiring greater protection, for example information about your health, ethnicity and religion. We do not usually collect sensitive data about you unless there is a clear and valid reason for doing so and data protection laws allow us to. Where appropriate we will state clearly why we are collecting this type of information and what it will be used for.",
          ],
        },
      ],
    },
    {
      id: "how-and-why-used",
      title: "How and why is your information used?",
      paragraphs: [
        "We may use your information for a number of different purposes, which may include:",
      ],
      bullets: [
        "Providing you with services, products, or information you asked for.",
        "Processing orders that you have submitted.",
        "Carrying out our obligations under any contracts entered into between you and us.",
        "Keeping a record of your relationship with us.",
        "Conducting analysis and market research so we can understand how we can improve our services, products or quality of information.",
        "Checking for updated contact details against third party sources so we can stay in touch if you move.",
        "Dealing with entries into promotions and competitions.",
        "Seeking your views or comments on the services we provide.",
        "Notifying you of changes to our services.",
        "Sending you communications which you have requested and that may be of interest to you. These may include information about marketing campaigns, activities and promotions of goods and services.",
        "Processing job applications.",
      ],
    },
    {
      id: "how-long-kept",
      title: "How long is your information kept for?",
      paragraphs: [
        "We keep your information for no longer than is necessary for the purpose it was collected for. The length of time we retain your personal information for is determined by operational and legal considerations. For example, we are legally required to hold some types of information to fulfil our statutory and regulatory obligations (e.g. health/safety, warranty and tax/accounting purposes). We review our retention periods on a regular basis.",
      ],
    },
    {
      id: "who-has-access",
      title: "Who has access to your information?",
      paragraphs: [
        "We do not sell or rent your information to third parties. We do not share your information with third parties for marketing purposes. However, we may disclose your information to third parties in order to achieve the other purposes set out in this policy. These third parties may include:",
      ],
      subsections: [
        {
          title: "Third parties working on our behalf",
          paragraphs: [
            "We may pass your information to our third party service providers, suppliers, agents, subcontractors and other associated organisations for the purpose of completing tasks and providing services to you on our behalf (for example to process orders, warranty, repair and refund). However, when we use these third parties, we disclose only the personal information that is necessary to deliver the services and we have a contract in place that requires them to keep your information secure and prevents them from using it for their own direct marketing purposes. Please be reassured that we will not release your information to third parties for them to use for their own direct marketing purposes, unless you have requested us to do so, or we are required to do so by law, for example, by a court order or for the purposes of prevention of fraud or other crime.",
          ],
        },
        {
          title: "Third Party Product Providers we work with",
          paragraphs: [
            "Our trusted third-party product providers provide a range of quality and reliable products and services designed to meet the needs of our customers. When you enquire about or purchase one or more of these products, the relevant third-party product provider may use your details to carry out their obligations arising from any contracts you or we have entered into with them. They will be acting as a joint controller of your information and therefore we advise you to read their Privacy Policy.",
          ],
        },
      ],
      afterSubsectionsParagraphs: [
        "We may transfer your personal information to a third party as part of a sale of some or all of our business and assets to any third party or as part of any business restructuring or reorganisation, or if we\u2019re under a duty to disclose or share your personal data in order to comply with any legal obligation or to enforce or apply our terms of use or to protect the rights, property or safety of our staff, customers, users of the website or others. However, we will take steps with the aim of ensuring that your privacy rights continue to be protected.",
      ],
    },
    {
      id: "lawful-processing",
      title: "Lawful Processing",
      paragraphs: [
        "Data protection law requires us to rely on one or more lawful grounds to process your personal information. We consider the following grounds to be relevant:",
      ],
      subsections: [
        {
          title: "Specific Consent",
          paragraphs: [
            "Where you have provided specific consent to us using your personal information in a certain way, such as to send you email, text and/or telephone marketing.",
          ],
        },
        {
          title: "Performance of a contract",
          paragraphs: [
            "Where we are entering into a contract with you or performing our obligations under it like when you buy our products and services.",
          ],
        },
        {
          title: "Legal obligation",
          paragraphs: [
            "Where necessary so that we can comply with a legal or regulatory obligation to which we are subject, for example where we are ordered by a court or regulatory authority.",
          ],
        },
        {
          title: "Vital interests",
          paragraphs: [
            "Where it is necessary to protect life or health (for example in the case of medical emergency suffered by an individual on our premises or at one of our events) or a safeguarding issue which requires us to share your information with the emergency services.",
          ],
        },
        {
          title: "Legitimate interests",
          paragraphs: [
            "Where it is reasonably necessary to achieve our or others\u2019 legitimate interests (as long as the information is used for fair business purposes and does not unduly impact on your rights). We consider our legitimate interests to be running PUP EXPORTS PRIVATE LIMITED as a profitable, commercial trading organisation whilst in pursuit of our aims and ideals.",
            "For example:",
          ],
          bullets: [
            "Send postal communications which we think will be of interest to you.",
            "Conduct research to better understand and better target our suppliers and customers.",
            "Monitor who we deal with to protect the company against fraud, money laundering and other risks.",
            "Enhance, modify, personalise, or otherwise improve our services/communications for the benefit of our customers.",
            "Understand better how people interact with our website.",
          ],
          afterBulletsParagraphs: [
            "When we legitimately process your personal information in this way, we consider and balance any potential impact on you (both positive and negative), and your rights under data protection laws. We will not use your personal information where our interests are overridden by the impact on you, for example, where use would be excessively intrusive (unless, for instance, we are otherwise required or permitted to by law).",
            "When we use sensitive personal information, we require an additional legal basis to do so under data protection laws, so will either do so on the basis of your explicit consent or another route available to us at law (for example, if we need to process it for employment, social security or social protection purposes, your vital interests, or, in some cases, if it is in the public interest for us to do so).",
          ],
        },
      ],
    },
    {
      id: "marketing-communications",
      title: "Fundraising and Marketing Communications",
      paragraphs: [
        "We may use your contact details to provide you with information about our exhibitions and promotional events as well as the products and services you can buy, if we think it may be of interest to you.",
      ],
      subsections: [
        {
          title: "Email / Text / Phone",
          paragraphs: [
            "We will only send you marketing and fundraising communications by email, text and telephone if you have explicitly provided your prior consent. You may opt out of our marketing communications at any time by clicking the unsubscribe link at the end of our marketing emails.",
          ],
        },
        {
          title: "Post",
          paragraphs: [
            "We may send you marketing and fundraising communications by post unless you have told us that you would prefer not to hear from us.",
          ],
        },
        {
          title: "Your choices",
          paragraphs: [
            "We are committed to putting you in control of your data so you\u2019re free to change your marketing preferences (including to tell us that you don\u2019t want to be contacted for marketing purposes) at any time by contacting us by email: {{EMAIL}}, Phone: {{PHONE}}, or Post: {{ADDRESS}} Alternatively you can telephone {{PHONE}}.",
            "We will not use your personal information for marketing purposes if you have indicated that you do not wish to be contacted and will retain your details on a suppression list to help ensure that we do not continue to contact you. However, we may still need to contact you for administrative purposes.",
          ],
        },
      ],
    },
    {
      id: "building-profiles",
      title: "Building Profiles",
      paragraphs: [
        "We may analyse your personal information to create a profile of your interests and preferences so that we can tailor and target our communications in a way that is timely and relevant to you. We may make use of additional information about you when it is available from external sources to help us do this effectively. This allows us to be more focused, efficient and cost effective with our resources, also allowing us to reduce the risk of someone receiving information they may find inappropriate or is deemed to be irrelevant to their business.",
        "We are committed to putting you in control of your data so you\u2019re free to opt out of your information being used in this way at any time by contacting {{EMAIL}}. We may also use your personal information to detect and reduce fraud and credit risk.",
      ],
    },
    {
      id: "your-rights",
      title: "Your Rights",
      paragraphs: [
        "Under Indian data protection law, you have certain rights over the personal information that we hold about you. Here is a summary of the rights that we think apply:",
      ],
      subsections: [
        {
          title: "Right of access",
          paragraphs: [
            "You have a right to request access to the personal data that we hold about you. You also have the right to request a copy of the information we hold about you, and we will provide you with this unless legal exceptions apply. If you want to access your information, please send a description of the information you want to see and proof of your identity by post to the address below.",
          ],
        },
        {
          title: "Right to have your inaccurate information corrected",
          paragraphs: [
            "You have the right to have inaccurate or incomplete information we hold about you corrected. The accuracy of your information is important to us so we\u2019re working at ways to make it easier for you to review and correct the information that we hold about you. In the meantime, if you change email address, or if you believe any of the other information held is inaccurate or out of date, please contact us via email, post or telephone.",
          ],
        },
        {
          title: "Right to restrict use",
          paragraphs: [
            "You have a right to ask us to restrict the processing of some or all of your personal information, if there were a disagreement about its accuracy or we are not lawfully allowed to use it.",
          ],
        },
        {
          title: "Right of erasure",
          paragraphs: [
            "You may ask us to delete some, or all, of your personal information and in certain cases, and subject to certain exceptions, we will do so as far as we are required to. We may however, anonymise your information rather than delete it.",
          ],
        },
        {
          title: "Right for your personal information to be portable",
          paragraphs: [
            "If we are processing your personal information (1) based on your consent, or in order to enter into or carry out a contract with you, and (2) the processing is being done by automated means, you may ask us to provide it to you or another service provider in a machine-readable format.",
          ],
        },
        {
          title: "Right to object",
          paragraphs: [
            "You have the right to object to processing where we are using your personal information (1) based on legitimate interests, (2) for direct marketing or (3) for statistical/research purposes.",
          ],
        },
      ],
      afterSubsectionsParagraphs: [
        "If you want to exercise any of the above rights, please email us at {{EMAIL}}. We may be required to ask for further information and/or evidence of identity. We will endeavour to respond fully to all requests within one month of receipt of your request, however if we are unable to do so we will contact you with reasons for the delay.",
        "Please note that exceptions apply to a number of these rights, and not all rights will be applicable in all circumstances.",
      ],
    },
    {
      id: "keeping-information-safe",
      title: "Keeping your information safe",
      paragraphs: [
        "When you give us personal information, we take steps to ensure that appropriate technical and organisational controls are in place to protect it. Any sensitive information (such as credit or debit card details) is encrypted and protected with the following software \u2013 Sage Pay. When you are on a secure page, a lock icon will appear on the bottom of web browsers such as Microsoft Internet Explorer.",
        "Non-sensitive details (your email address etc.) are transmitted normally over the Internet, and this can never be guaranteed to be 100% secure. As a result, while we strive to protect your personal information, we cannot guarantee the security of any information you transmit to us, and you do so at your own risk. Once we receive your information, we make our best effort to ensure its security on our systems. Where we have given (or where you have chosen) a password which enables you to access certain parts of our website, you are responsible for keeping this password confidential. We ask you not to share your password with anyone.",
      ],
    },
    {
      id: "use-of-cookies",
      title: "Use of \u2018cookies\u2019",
      paragraphs: [
        "Like many other websites, this website uses cookies. \u2018Cookies\u2019 are small pieces of information sent by an organisation to your computer and stored on your hard drive to allow that website to recognise you when you visit. For example, we use cookies to store your country preference. This helps us to deliver a better, more personalised service when you browse our website and improve our services. It is possible to switch off cookies by setting your browser preferences. Turning cookies off may result in a loss of functionality when using our website.",
      ],
    },
    {
      id: "links-to-other-websites",
      title: "Links to other websites",
      paragraphs: [
        "Our website may contain links to other websites run by other organisations. This policy applies only to our website, so we encourage you to read the privacy statements on the other websites you visit. We cannot be responsible for the privacy policies and practices of other websites even if you access them using links from our website.",
        "In addition, if you linked to our website from a third party site, we cannot be responsible for the privacy policies and practices of the owners and operators of that third party site and recommend that you check the privacy policy of that third party site.",
      ],
    },
    {
      id: "16-or-under",
      title: "16 or Under",
      paragraphs: [
        "We are concerned to protect the privacy of children aged 16 or under. If you are aged 16 or under, please get your parent/guardian\u2019s permission beforehand whenever you provide us with personal information.",
      ],
    },
    {
      id: "vulnerable-circumstances",
      title: "Vulnerable circumstances",
      paragraphs: [
        "We are committed to protecting vulnerable persons and appreciate that additional care may be needed when we use their personal information. In recognition of this, we observe good practice guidelines in our interactions with vulnerable people.",
      ],
    },
    {
      id: "transferring-outside-india",
      title: "Transferring your information outside of India",
      paragraphs: [
        "As part of the services offered to you through this website, the information which you provide to us may be transferred to countries outside India. By way of example, this may happen if any of our servers are from time to time located in a country outside of India. You should be aware that these countries may not have similar data protection laws to India. By submitting your personal data, you are agreeing to this transfer, storing or processing. If we transfer your information outside of India in this way, we will take steps to ensure that appropriate security measures are taken with the aim of ensuring that your privacy rights continue to be protected as outlined in this policy.",
        "If you use our services while you are outside India, your information may be transferred outside India in order to provide you with those services. We undertake regular reviews of who has access to information that we hold to ensure that your info is only accessible by appropriately trained staff, and contractors.",
      ],
    },
    {
      id: "website-recording",
      title: "Website recording",
      paragraphs: [
        "Our website may also use the website recording service to record mouse clicks, mouse movements, page scrolling and any text keyed into website forms. The information collected does not include bank details or any sensitive personal data. Data collected is for our internal use only. The information collected is used to improve our website usability and is stored and used for aggregated and statistical reporting.",
      ],
    },
    {
      id: "changes-to-policy",
      title: "Changes to this policy",
      paragraphs: [
        "Any changes we may make to this policy in the future will be posted on this website so please check this page occasionally to ensure that you are happy with any changes. If we make any significant changes, we will make this clear on this website.",
      ],
    },
    {
      id: "review-of-policy",
      title: "Review of this Policy",
      paragraphs: [
        "We keep this policy under regular review. This policy was last updated in May 2021. PUP EXPORTS PRIVATE LIMITED a company registered in India under {{SHORT_ADDRESS}}",
      ],
    },
  ],
};
