export type AuthMode = "login" | "signup" | "forgot";

export type AccountSectionKey =
  | "dashboard"
  | "orders"
  | "downloads"
  | "addresses"
  | "details";

export interface AccountNavItem {
  key: AccountSectionKey;
  label: string;
  href: string;
  description: string;
}

export const accountNavItems: AccountNavItem[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    href: "/account",
    description: "Account overview and recent trade activity",
  },
  {
    key: "orders",
    label: "Orders",
    href: "/account/orders",
    description: "Track order statuses and view receipts",
  },
  {
    key: "addresses",
    label: "Addresses",
    href: "/account/addresses",
    description: "Manage billing and shipping locations",
  },
  {
    key: "details",
    label: "Account Details",
    href: "/account/details",
    description: "Profile information and password security",
  },
];

export const accountTradePerks = [
  {
    title: "Live Order Tracking & Receipts",
    description:
      "Inspect every bulk diary order, payment status, applied coupon, and billing invoice in one place.",
  },
  {
    title: "Saved Trade Billing & Dispatch Addresses",
    description:
      "Store corporate office billing and factory/warehouse shipping locations synced directly with PUP Exports.",
  },
  {
    title: "Priority B2B & Bespoke Support",
    description:
      "Streamlined repeat orders, custom logo branding follow-ups, and proforma invoicing.",
  },
];

export const accountTradeResources = [
  {
    id: "product-catalogue",
    title: "Diaries & Notebooks Trade Collection",
    category: "Digital Browse",
    description:
      "Explore all MOQ 25+ executive diaries, recycled Kraft notebooks, and Harrogate faux-leather ranges.",
    ctaLabel: "Browse Diaries",
    href: "/diaries",
  },
  {
    id: "branding-guide",
    title: "Product Branding & Foil Embossing Guide",
    category: "Branding Specs",
    description:
      "Review blind debossing, gold/silver foil stamping, and belly-band customisation options.",
    ctaLabel: "View Branding Options",
    href: "/product-branding",
  },
  {
    id: "bespoke-brief",
    title: "Request a Bespoke Specification Sheet",
    category: "Custom Manufacturing",
    description:
      "Need custom PMS colours, ribbon markers, or retail packaging? Submit a bespoke manufacturing brief.",
    ctaLabel: "Request Bespoke Quote",
    href: "/request-a-bespoke",
  },
];

export const accountContentData = {
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "My Account" },
  ],
  login: {
    title: "Welcome Back",
    subtitle:
      "Log in with your PUP Exports username or email to access orders, saved addresses, and trade resources.",
    submitLabel: "Log In",
    forgotLabel: "Forgot Password?",
    switchPrompt: "New customer?",
    switchAction: "Create my account",
  },
  signup: {
    title: "Create Account",
    subtitle:
      "Register for an account to access bulk pricing and faster checkout.",
    submitLabel: "Create Account",
    successMessage:
      "Registration successful. Please check your email to set your password.",
    switchPrompt: "Already have an account?",
    switchAction: "LOG IN",
  },
  forgot: {
    title: "Reset Password",
    subtitle:
      "Lost your password? Enter your username or email address to receive a password reset link via email.",
    submitLabel: "Reset Password",
    backLabel: "Click here to log in",
  },
};

export default accountContentData;
