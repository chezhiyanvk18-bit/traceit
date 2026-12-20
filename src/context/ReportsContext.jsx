import { createContext, useContext, useEffect, useReducer } from 'react';
import useFetch from '../hooks/useFetch.js';

const ReportsContext = createContext(null);

const API_URL = 'https://dummyjson.com/products?limit=30&select=title,description,category,thumbnail';

export const CATEGORIES = ['Electronics', 'Bags', 'Clothing', 'Accessories', 'Keys', 'Documents', 'Other'];

const CATEGORY_MAP = {
  smartphones: 'Electronics', laptops: 'Electronics', tablets: 'Electronics', 'mobile-accessories': 'Electronics',
  'womens-bags': 'Bags', 'mens-shirts': 'Clothing', 'womens-dresses': 'Clothing', tops: 'Clothing',
  'mens-watches': 'Accessories', 'womens-watches': 'Accessories', 'womens-jewellery': 'Accessories',
  sunglasses: 'Accessories',
};
const PLACES = ['Central Bus Stand', 'Railway Station', 'City Library', 'Main Market', 'Airport Arrivals', 'Food Court', 'Riverside Park', 'Metro Station'];

// the API only gives us products, so type, place and date are filled in here
function toReport(p) {
  const d = new Date();
  d.setDate(d.getDate() - ((p.id * 3) % 25 + 1));
  return {
    id: `seed-${p.id}`,
    type: p.id % 3 === 0 ? 'lost' : 'found',
    name: p.title,
    category: CATEGORY_MAP[p.category] || 'Other',
    location: PLACES[p.id % PLACES.length],
    date: d.toISOString().slice(0, 10),
    description: p.description,
    image: p.thumbnail,
    userId: 'seed',
    reporterName: 'Community member',
    status: 'open',
  };
}

const initial = { items: [], claims: [], seeded: false };

function reducer(state, action) {
  switch (action.type) {
    case 'SEED':
      return state.seeded ? state : { ...state, seeded: true, items: [...state.items, ...action.items] };
    case 'ADD_REPORT':
      return { ...state, items: [action.item, ...state.items] };
    case 'ADD_CLAIM':
      return { ...state, claims: [action.claim, ...state.claims] };
    case 'RESOLVE_CLAIM': {
      const claim = state.claims.find((c) => c.id === action.claimId);
      if (!claim) return state;
      const accepted = action.decision === 'accepted';
      return {
        ...state,
        claims: state.claims.map((c) => {
          if (c.id === claim.id) return { ...c, status: action.decision };
          // once one claim is accepted the rest on that item are closed
          if (accepted && c.itemId === claim.itemId && c.status === 'pending') return { ...c, status: 'rejected' };
          return c;
        }),
        items: accepted
          ? state.items.map((i) => (i.id === claim.itemId ? { ...i, status: 'resolved' } : i))
          : state.items,
      };
    }
    default:
      return state;
  }
}

export function ReportsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const { data, loading, error, refetch } = useFetch(API_URL);

  useEffect(() => {
    if (data?.products) dispatch({ type: 'SEED', items: data.products.map(toReport) });
  }, [data]);

  const addReport = (form, user) => {
    const item = {
      ...form,
      id: `r-${Date.now()}`,
      image: null,
      userId: user.id,
      reporterName: user.name,
      status: 'open',
    };
    dispatch({ type: 'ADD_REPORT', item });
    return item.id;
  };

  const addClaim = (itemId, message, user) =>
    dispatch({
      type: 'ADD_CLAIM',
      claim: {
        id: `c-${Date.now()}`, itemId, message, status: 'pending',
        claimantId: user.id, claimantName: user.name, claimantEmail: user.email,
        createdAt: new Date().toISOString(),
      },
    });

  const resolveClaim = (claimId, decision) => dispatch({ type: 'RESOLVE_CLAIM', claimId, decision });

  return (
    <ReportsContext.Provider
      value={{ items: state.items, claims: state.claims, loading, error, reload: refetch, addReport, addClaim, resolveClaim }}
    >
      {children}
    </ReportsContext.Provider>
  );
}

export const useReports = () => useContext(ReportsContext);
