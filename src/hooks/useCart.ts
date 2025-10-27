import { useState, useEffect } from 'react';
import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query,
  serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  category: string;
}

export const useCart = () => {
  const { currentUser } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!currentUser || !isFirebaseConfigured) {
      setCartItems([]);
      return;
    }

    const cartRef = collection(db, 'carts', currentUser.uid, 'items');
    const unsubscribe = onSnapshot(cartRef, (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as CartItem[];
      setCartItems(items);
    });

    return unsubscribe;
  }, [currentUser]);

  const addToCart = async (product: Omit<CartItem, 'id' | 'quantity'>) => {
    if (!currentUser) {
      toast.error('Please sign in to add items to cart');
      return;
    }

    setLoading(true);
    try {
      const existingItem = cartItems.find(item => item.name === product.name);
      
      if (existingItem) {
        await updateQuantity(existingItem.id, existingItem.quantity + 1);
      } else {
        const cartRef = collection(db, 'carts', currentUser.uid, 'items');
        await addDoc(cartRef, {
          ...product,
          quantity: 1,
          addedAt: serverTimestamp()
        });
      }
      
      toast.success('Added to cart');
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    if (!currentUser) return;

    try {
      const itemRef = doc(db, 'carts', currentUser.uid, 'items', itemId);
      
      if (newQuantity <= 0) {
        await deleteDoc(itemRef);
      } else {
        await updateDoc(itemRef, { quantity: newQuantity });
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
      toast.error('Failed to update quantity');
    }
  };

  const removeFromCart = async (itemId: string) => {
    if (!currentUser) return;

    try {
      const itemRef = doc(db, 'carts', currentUser.uid, 'items', itemId);
      await deleteDoc(itemRef);
      toast.success('Removed from cart');
    } catch (error) {
      console.error('Error removing from cart:', error);
      toast.error('Failed to remove item');
    }
  };

  const clearCart = async () => {
    if (!currentUser) return;

    try {
      const deletePromises = cartItems.map(item => 
        deleteDoc(doc(db, 'carts', currentUser.uid, 'items', item.id))
      );
      await Promise.all(deletePromises);
    } catch (error) {
      console.error('Error clearing cart:', error);
      toast.error('Failed to clear cart');
    }
  };

  const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalAmount,
    totalItems,
    loading
  };
};