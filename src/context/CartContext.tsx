import { createContext, useContext, useEffect, useState } from 'react';

interface CartItem {
  idProduto: number;
  nome: string;
  preco: number;
  quantidade: number;
}

interface CartContextValue {
  items: CartItem[];
  add: (item: Omit<CartItem, 'quantidade'>, quantidade?: number) => void;
  remove: (id: number) => void;
  updateQty: (id: number, quantidade: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error('useCart must be used within CartProvider');
  return c;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem('cart') || '[]';
      return JSON.parse(raw);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const add = (item: Omit<CartItem, 'quantidade'>, quantidade = 1) => {
    setItems(prev => {
      const found = prev.find(p => p.idProduto === item.idProduto);
      if (found) {
        return prev.map(p => p.idProduto === item.idProduto ? { ...p, quantidade: p.quantidade + quantidade } : p);
      }
      return [...prev, { ...item, quantidade }];
    });
  };

  const remove = (id: number) => setItems(prev => prev.filter(i => i.idProduto !== id));

  const updateQty = (id: number, quantidade: number) => setItems(prev => prev.map(i => i.idProduto === id ? { ...i, quantidade } : i));

  const clear = () => setItems([]);

  return (
    <CartContext.Provider value={{ items, add, remove, updateQty, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export type { CartItem };
