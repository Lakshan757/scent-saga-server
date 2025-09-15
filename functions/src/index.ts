import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();

export const createOrder = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }

  const { cartItems, totalAmount, customerInfo } = data;
  const userId = context.auth.uid;

  try {
    // Create order document
    const orderRef = await admin.firestore().collection('orders').add({
      userId,
      items: cartItems,
      totalAmount,
      customerInfo,
      status: 'pending',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    // Clear user's cart
    const cartRef = admin.firestore().collection('carts').doc(userId).collection('items');
    const cartSnapshot = await cartRef.get();
    
    const batch = admin.firestore().batch();
    cartSnapshot.docs.forEach(doc => {
      batch.delete(doc.ref);
    });
    await batch.commit();

    return { orderId: orderRef.id, success: true };
  } catch (error) {
    console.error('Error creating order:', error);
    throw new functions.https.HttpsError('internal', 'Failed to create order');
  }
});