import { create } from 'zustand';
import { GradientKey, gradientPalette, nextGradient } from '../theme/colors';
import {
  buyerOrderData,
  cardData,
  categoryData,
  dashOrderData,
  faqData,
  favSellersData,
  initialCustomers,
  initialProducts,
  salesData,
  seedComments,
  seedSellerComments,
} from './data';
import {
  Comment,
  Customer,
  DashboardSection,
  LiveCard,
  ModalKey,
  PendingOrder,
  Product,
  Screen,
} from './types';

const commentColorPalette = ['#8fd8ff', '#ffb3c9', '#b6f0c5', '#ffcf8f', '#c9b9ff'];
const commentColorPaletteL = ['#2f6bd6', '#ee6c2b', '#1f9d63', '#b08300', '#1b8a5a'];

function hashUser(u: string) {
  let h = 0;
  for (let i = 0; i < u.length; i++) h = (h * 31 + u.charCodeAt(i)) & 255;
  return h;
}

export function colorFor(u: string, seller?: boolean) {
  if (u === 'Tú') return '#c9b9ff';
  if (seller) return '#ffd27a';
  return commentColorPalette[hashUser(u) % commentColorPalette.length];
}

export function colorForL(u: string, seller?: boolean) {
  if (u === 'Tú') return '#1b8a5a';
  if (seller) return '#e08a1e';
  return commentColorPaletteL[hashUser(u) % commentColorPaletteL.length];
}

interface AppState {
  // navigation
  screen: Screen;
  variant: 'A' | 'B';
  pendingRole: 'buyer' | 'seller';
  dashboardSection: DashboardSection;

  // home
  selectedCat: string;
  favIds: Record<string, boolean>;

  // room (buyer live auction)
  favSellerRoom: boolean;
  active: LiveCard;
  lotPrice: number;
  leader: 'viewer' | 'you';
  leaderName: string;
  timer: number;
  running: boolean;
  lotNo: string;
  comments: Comment[];
  commentText: string;
  botCount: number;

  modal: ModalKey | null;
  payMethod: 'qr' | 'card' | 'tigo';
  photo: boolean;
  openFaq: number;

  // seller (mobile + shared with dashboard products)
  products: Product[];
  pending: PendingOrder[];
  gradIdx: number;
  newName: string;
  newStart: string;
  newMin: string;
  sellerLot: Product | null;
  sellerRunning: boolean;
  sellerBid: number;
  sellerTimer: number;
  sellerLeaderName: string;
  sellerCeiling: number;
  sellerViewers: number;
  sellerWinnerName: string;
  sellerWinnerPrice: number;

  // dashboard-only
  dashOrderTab: 'all' | 'pending' | 'verified';
  dashModal: boolean;
  dashEditId: string | null;
  fName: string;
  fCat: string;
  fStart: string;
  fMin: string;
  selCust: string;
  chatDraft: string;
  customers: Customer[];

  // ---- actions ----
  go: (screen: Screen) => void;
  goRole: () => void;
  chooseBuyer: () => void;
  chooseSeller: () => void;
  finishSignup: () => void;
  setVariant: (v: 'A' | 'B') => void;
  selectCategory: (id: string) => void;
  toggleFaq: (i: number) => void;
  addPhoto: () => void;

  openRoom: (card: LiveCard) => void;
  bid: () => void;
  addComment: () => void;
  setCommentText: (t: string) => void;
  toggleFavSellerRoom: () => void;

  openPay: () => void;
  pay: () => void;
  keepWatching: () => void;
  goToPurchases: () => void;
  closeModal: () => void;
  setPayMethod: (m: 'qr' | 'card' | 'tigo') => void;

  goProductForm: () => void;
  setNewName: (v: string) => void;
  setNewStart: (v: string) => void;
  setNewMin: (v: string) => void;
  saveProduct: () => void;
  startLive: () => void;
  grantCamera: () => void;
  cancelLive: () => void;
  openSelectProducts: () => void;
  pickProduct: (p: Product) => void;
  startAuction: () => void;
  nextProduct: () => void;
  endStream: () => void;
  goBroadcast: () => void;

  tick: () => void;

  // dashboard actions
  goDashboard: (section: DashboardSection) => void;
  newProductModal: () => void;
  editProductModal: (p: Product) => void;
  closeDashModal: () => void;
  setFName: (v: string) => void;
  setFCat: (v: string) => void;
  setFStart: (v: string) => void;
  setFMin: (v: string) => void;
  saveDashProduct: () => void;
  removeProduct: (id: string) => void;
  setOrderTab: (t: 'all' | 'pending' | 'verified') => void;
  selectCustomer: (id: string) => void;
  setChatDraft: (v: string) => void;
  sendChat: () => void;
}

let botTimeout: ReturnType<typeof setTimeout> | undefined;
let winTimeout: ReturnType<typeof setTimeout> | undefined;

export const useAppStore = create<AppState>((set, get) => ({
  screen: 'role',
  variant: 'A',
  pendingRole: 'buyer',
  dashboardSection: 'overview',

  selectedCat: 'explorar',
  favIds: { r1: true, r4: true },

  favSellerRoom: false,
  active: cardData[0],
  lotPrice: 70,
  leader: 'viewer',
  leaderName: 'lucho_23',
  timer: 15,
  running: false,
  lotNo: '#004',
  comments: [],
  commentText: '',
  botCount: 0,

  modal: null,
  payMethod: 'qr',
  photo: false,
  openFaq: 0,

  products: initialProducts,
  pending: [],
  gradIdx: 0,
  newName: '',
  newStart: '',
  newMin: '',
  sellerLot: null,
  sellerRunning: false,
  sellerBid: 0,
  sellerTimer: 15,
  sellerLeaderName: '—',
  sellerCeiling: 0,
  sellerViewers: 284,
  sellerWinnerName: '',
  sellerWinnerPrice: 0,

  dashOrderTab: 'all',
  dashModal: false,
  dashEditId: null,
  fName: '',
  fCat: 'Relojes',
  fStart: '',
  fMin: '',
  selCust: 'rocio',
  chatDraft: '',
  customers: initialCustomers,

  go: (screen) => set({ screen, modal: null }),
  goRole: () => set({ screen: 'role', modal: null }),
  chooseBuyer: () => set({ screen: 'signup', pendingRole: 'buyer', modal: null }),
  chooseSeller: () => set({ screen: 'signup', pendingRole: 'seller', modal: null }),
  finishSignup: () => set((s) => ({ screen: s.pendingRole === 'seller' ? 'dashboard' : 'home', modal: null })),
  setVariant: (v) => set({ variant: v }),
  selectCategory: (id) => set({ selectedCat: id }),
  toggleFaq: (i) => set((s) => ({ openFaq: s.openFaq === i ? -1 : i })),
  addPhoto: () => set((s) => ({ photo: !s.photo })),

  openRoom: (card) => {
    clearTimeout(botTimeout);
    set({
      screen: 'room',
      active: card,
      lotPrice: card.start,
      leader: 'viewer',
      leaderName: 'lucho_23',
      timer: 15,
      running: true,
      lotNo: '#004',
      comments: seedComments(),
      favSellerRoom: false,
      modal: null,
      commentText: '',
      botCount: 1,
    });
  },
  bid: () => {
    set((s) => {
      const np = s.lotPrice + 10;
      return {
        lotPrice: np,
        leader: 'you',
        timer: 8,
        running: true,
        comments: [...s.comments, { u: 'Tú', t: 'Pujó Bs ' + np, me: true }],
      };
    });
    clearTimeout(botTimeout);
    const s = get();
    if (s.botCount > 0 && Math.random() < 0.5) {
      set({ botCount: s.botCount - 1 });
      botTimeout = setTimeout(() => {
        const st = get();
        if (st.leader !== 'you' || !st.running || st.screen !== 'room') return;
        const np = st.lotPrice + 10;
        const name = ['lucho_23', 'marce_bo', 'david_lp'][Math.floor(Math.random() * 3)];
        set({
          lotPrice: np,
          leader: 'viewer',
          leaderName: name,
          timer: 8,
          comments: [...st.comments, { u: name, t: 'Pujó Bs ' + np }],
        });
      }, 3200);
    }
  },
  addComment: () => {
    const t = get().commentText.trim();
    if (!t) return;
    set((s) => ({ comments: [...s.comments, { u: 'Tú', t, me: true }], commentText: '' }));
  },
  setCommentText: (t) => set({ commentText: t }),
  toggleFavSellerRoom: () => set((s) => ({ favSellerRoom: !s.favSellerRoom })),

  openPay: () => set({ modal: 'pay' }),
  pay: () => set({ modal: 'success' }),
  keepWatching: () => set({ modal: null, running: false }),
  goToPurchases: () => set({ modal: null, screen: 'orders' }),
  closeModal: () => set({ modal: null }),
  setPayMethod: (m) => set({ payMethod: m }),

  goProductForm: () => set({ screen: 'sellerForm', modal: null, newName: '', newStart: '', newMin: '' }),
  setNewName: (v) => set({ newName: v }),
  setNewStart: (v) => set({ newStart: v.replace(/[^0-9]/g, '') }),
  setNewMin: (v) => set({ newMin: v.replace(/[^0-9]/g, '') }),
  saveProduct: () => {
    const s = get();
    const name = s.newName.trim();
    const start = parseInt(s.newStart, 10);
    const min = parseInt(s.newMin, 10);
    if (!name || !(start >= 0) || !(min >= 0)) return;
    const grad: GradientKey = nextGradient(s.gradIdx);
    const prod: Product = { id: String(Date.now()), name, start, min, grad, status: 'ready', category: 'Otros' };
    set((st) => ({
      products: [...st.products, prod],
      gradIdx: st.gradIdx + 1,
      screen: 'sellerCatalog',
      newName: '',
      newStart: '',
      newMin: '',
    }));
  },
  startLive: () => set({ screen: 'sellerLive', modal: 'camPermission', sellerLot: null, sellerRunning: false, comments: seedSellerComments() }),
  grantCamera: () => set({ modal: 'selectProducts' }),
  cancelLive: () => set({ screen: 'dashboard', modal: null, sellerRunning: false, sellerLot: null }),
  openSelectProducts: () => set({ modal: 'selectProducts' }),
  pickProduct: (p) => set({ sellerLot: p, modal: null }),
  startAuction: () => {
    const s = get();
    const p = s.sellerLot;
    if (!p) return;
    const bumps = [0, 10, 20, 30];
    const ceiling = p.min + bumps[Math.floor(Math.random() * bumps.length)];
    set({
      sellerRunning: true,
      sellerBid: p.start,
      sellerTimer: 15,
      sellerLeaderName: '—',
      sellerCeiling: Math.max(ceiling, p.start),
      comments: seedSellerComments(),
    });
  },
  nextProduct: () => {
    clearTimeout(winTimeout);
    set({ modal: 'selectProducts', sellerLot: null });
  },
  endStream: () => {
    clearTimeout(winTimeout);
    set({ screen: 'dashboard', modal: null, sellerRunning: false, sellerLot: null });
  },
  goBroadcast: () => get().startLive(),

  tick: () => {
    const s = get();
    if (s.screen === 'room') {
      if (!s.running) return;
      set((st) => {
        if (st.timer > 1) return { timer: st.timer - 1 };
        if (st.leader === 'you') return { timer: 0, running: false, modal: 'win' };
        return { timer: 0, running: false };
      });
      return;
    }
    if (s.screen === 'sellerLive' && s.sellerRunning) {
      if (s.sellerBid < s.sellerCeiling && Math.random() < 0.55) {
        const np = s.sellerBid + 10;
        const names = ['marce_bo', 'david_lp', 'ale_scz', 'rocio_t'];
        const name = names[Math.floor(Math.random() * names.length)];
        set({
          sellerBid: np,
          sellerLeaderName: name,
          sellerTimer: Math.max(s.sellerTimer, 7),
          comments: [...s.comments, { u: name, t: 'Pujó Bs ' + np }],
        });
        return;
      }
      if (s.sellerTimer > 1) {
        set({ sellerTimer: s.sellerTimer - 1 });
        return;
      }
      // finalize seller auction
      const p = s.sellerLot;
      if (!p) {
        set({ sellerRunning: false });
        return;
      }
      const won = s.sellerBid >= p.min;
      if (won) {
        const buyer = s.sellerLeaderName === '—' ? 'anon_bo' : s.sellerLeaderName;
        const entry: PendingOrder = { id: Date.now(), title: p.name, buyer, priceLabel: 'Bs ' + s.sellerBid, grad: p.grad };
        set((st) => ({
          sellerRunning: false,
          pending: [entry, ...st.pending],
          products: st.products.map((x) => (x.id === p.id ? { ...x, status: 'sold' } : x)),
          sellerWinnerName: buyer,
          sellerWinnerPrice: s.sellerBid,
          modal: 'sellerWinner',
        }));
      } else {
        set({ sellerRunning: false, modal: 'sellerNoSale' });
      }
      clearTimeout(winTimeout);
      winTimeout = setTimeout(() => {
        set((st) => (st.modal === 'sellerWinner' || st.modal === 'sellerNoSale' ? { modal: null, sellerLot: null } : {}));
      }, 5000);
    }
  },

  goDashboard: (section) => set({ dashboardSection: section }),
  newProductModal: () => set({ dashModal: true, dashEditId: null, fName: '', fCat: 'Relojes', fStart: '', fMin: '' }),
  editProductModal: (p) => set({ dashModal: true, dashEditId: p.id, fName: p.name, fCat: p.category, fStart: String(p.start), fMin: String(p.min) }),
  closeDashModal: () => set({ dashModal: false }),
  setFName: (v) => set({ fName: v }),
  setFCat: (v) => set({ fCat: v }),
  setFStart: (v) => set({ fStart: v.replace(/[^0-9]/g, '') }),
  setFMin: (v) => set({ fMin: v.replace(/[^0-9]/g, '') }),
  saveDashProduct: () => {
    const s = get();
    const name = s.fName.trim();
    if (!name) return;
    const start = parseInt(s.fStart, 10) || 0;
    const min = parseInt(s.fMin, 10) || 0;
    if (s.dashEditId) {
      set((st) => ({
        products: st.products.map((p) => (p.id === s.dashEditId ? { ...p, name, category: s.fCat, start, min } : p)),
        dashModal: false,
      }));
    } else {
      const grad = nextGradient(s.gradIdx);
      const prod: Product = { id: 'p' + Date.now(), name, category: s.fCat, start, min, status: 'active', grad };
      set((st) => ({ products: [...st.products, prod], gradIdx: st.gradIdx + 1, dashModal: false }));
    }
  },
  removeProduct: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
  setOrderTab: (t) => set({ dashOrderTab: t }),
  selectCustomer: (id) => set({ selCust: id }),
  setChatDraft: (v) => set({ chatDraft: v }),
  sendChat: () => {
    const s = get();
    const t = s.chatDraft.trim();
    if (!t) return;
    const now = new Date();
    const time = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');
    set((st) => ({
      chatDraft: '',
      customers: st.customers.map((c) => (c.id === st.selCust ? { ...c, msgs: [...c.msgs, { me: true, t, time }], preview: t } : c)),
    }));
  },
}));

export { cardData, categoryData, faqData, buyerOrderData, favSellersData, dashOrderData, salesData, gradientPalette };
