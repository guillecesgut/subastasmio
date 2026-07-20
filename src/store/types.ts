import { GradientKey } from '../theme/colors';

export type Screen =
  | 'role'
  | 'login'
  | 'signup'
  | 'home'
  | 'room'
  | 'profile'
  | 'orders'
  | 'favorites'
  | 'faq'
  | 'info'
  | 'sellerCatalog'
  | 'sellerForm'
  | 'sellerLive'
  | 'dashboard';

export type ModalKey = 'win' | 'pay' | 'success' | 'camPermission' | 'selectProducts' | 'sellerWinner' | 'sellerNoSale';

export type DashboardSection = 'overview' | 'products' | 'orders' | 'sales' | 'customers';

export type ProductStatus = 'active' | 'draft' | 'paused' | 'sold' | 'ready';

export interface Product {
  id: string;
  name: string;
  category: string;
  start: number;
  min: number;
  status: ProductStatus;
  grad: GradientKey;
}

export interface LiveCard {
  id: string;
  seller: string;
  init: string;
  title: string;
  tag: string;
  grad: GradientKey;
  viewers: number;
  start: number;
  startLabel: string;
  rep: string;
}

export interface CategoryDef {
  id: string;
  label: string;
  c: string;
}

export interface Comment {
  u: string;
  t: string;
  seller?: boolean;
  me?: boolean;
}

export interface PendingOrder {
  id: number;
  title: string;
  buyer: string;
  priceLabel: string;
  grad: GradientKey;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface BuyerOrder {
  title: string;
  seller: string;
  price: string;
  date: string;
  status: string;
  grad: GradientKey;
  ok: boolean;
}

export interface FavSeller {
  init: string;
  seller: string;
  rep: string;
  grad: GradientKey;
  liveLabel: string;
}

export interface DashOrder {
  id: string;
  product: string;
  buyer: string;
  amount: string;
  method: string;
  status: string;
  verified: boolean;
  date: string;
  grad: GradientKey;
}

export interface SalesRow {
  user: string;
  init: string;
  date: string;
  time: string;
  product: string;
  amount: string;
  confirm: string;
  ok: boolean;
  grad: GradientKey;
}

export interface TxItem {
  product: string;
  amount: string;
  date: string;
  status: string;
  grad: GradientKey;
}

export interface MsgItem {
  me: boolean;
  t: string;
  time: string;
}

export interface Customer {
  id: string;
  name: string;
  handle: string;
  init: string;
  spend: string;
  orders: number;
  since: string;
  grad: GradientKey;
  preview: string;
  tx: TxItem[];
  msgs: MsgItem[];
}
