export interface ContactContentData {
  breadcrumbs: { label: string; href?: string }[];
  banner: {
    title: string;
    paragraphs: string[];
    heroImage: string;
    heroImageAlt: string;
  };
  directDetails: {
    heading: string;
    phone: string;
    email: string;
    hours: string;
    locations: { label: string; address: string }[];
  };
}

export const contactContentData: ContactContentData = {
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Contact Us" },
  ],
  banner: {
    title: "Contact us",
    paragraphs: [
      "Feel free to contact us, We'd love to hear from you!",
      "PUP Exports Pvt Ltd : Your all time favourite partner for quality diaries, notebooks & leather gifts.",
      "If you have any questions regarding any of our products or services please feel free to contact us using the form or direct details on this page and we will get back to you as soon as possible.",
    ],
    heroImage: "/images/about/custom-diaries.jpg",
    heroImageAlt: "PUP Exports custom corporate diaries and notebooks",
  },
  directDetails: {
    heading: "Direct Details",
    phone: "+91 74100 10007",
    email: "info@pupexports.com",
    hours: "Mon to Sat: 9:00am – 5:30pm IST",
    locations: [
      {
        label: "Nasik Works",
        address:
          "Survey No. 17/1A, Plot No. 467 Gaulane Shivar, PO Vilholi, Gaulane Rd, Taluka, Nasik, Maharashtra 422010",
      },
      {
        label: "Mangaluru Office",
        address:
          "Udbhav Square 2nd Floor, Shop No. 2, 4-152/4 (20 Kottara Chowki, Derebail), Mangaluru, Karnataka 575013",
      },
    ],
  },
};

export default contactContentData;
