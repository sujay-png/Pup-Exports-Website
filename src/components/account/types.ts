export interface AccountAddress {
  first_name: string;
  last_name: string;
  company: string;
  address_1: string;
  address_2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email?: string;
  phone?: string;
}

export interface AccountCustomer {
  id: number;
  date_created: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  username: string;
  billing: AccountAddress;
  shipping: AccountAddress;
}

export interface AccountOrderLineItem {
  id: number;
  name: string;
  product_id: number;
  quantity: number;
  subtotal: string;
  total: string;
  price: number;
  meta_data?: Array<{
    id: number;
    key: string;
    value: unknown;
    display_key?: string;
    display_value?: unknown;
  }>;
}

export interface AccountOrder {
  id: number;
  number: string;
  status: string;
  currency: string;
  currency_symbol?: string;
  date_created: string;
  discount_total: string;
  shipping_total: string;
  total: string;
  payment_method: string;
  payment_method_title: string;
  transaction_id?: string;
  customer_note?: string;
  billing: AccountAddress;
  shipping: AccountAddress;
  line_items: AccountOrderLineItem[];
  coupon_lines?: Array<{ id: number; code: string; discount: string }>;
}

export interface AccountDownload {
  download_id: string;
  download_url: string;
  product_id: number;
  product_name: string;
  download_name: string;
  order_id: number;
  downloads_remaining: string;
  access_expires: string;
}
