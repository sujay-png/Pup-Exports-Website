export interface PaymentMethodOption {
  id: "razorpay" | "cod";
  title: string;
  description: string;
}

export const checkoutPaymentMethods: PaymentMethodOption[] = [
  {
    id: "razorpay",
    title: "Credit Card / Debit Card / NetBanking / UPI (Razorpay)",
    description:
      "Pay securely via Cards, UPI, or NetBanking, or confirm your trade order for proforma invoicing.",
  },
  {
    id: "cod",
    title: "Cash on Delivery / Trade Invoice",
    description:
      "Place your corporate order now and settle upon delivery or trade invoice confirmation.",
  },
];

export const checkoutCountries = [
  "India",
  "United Kingdom",
  "United Arab Emirates",
  "United States",
  "Singapore",
  "Australia",
  "Germany",
  "Other",
];

export const indianStates = [
  "Maharashtra",
  "Delhi",
  "Karnataka",
  "Tamil Nadu",
  "Gujarat",
  "Telangana",
  "West Bengal",
  "Uttar Pradesh",
  "Rajasthan",
  "Kerala",
  "Punjab",
  "Haryana",
  "Madhya Pradesh",
  "Other",
];
