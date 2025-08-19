import { PaymentMethod } from '@prisma/client'; // Import the PaymentMethod enum from Prisma
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface PaymentType {
  id: string;
  amount: number;
  currency: string;
  paymentId: string;
  paymentMethod: PaymentMethod;
  userId: string;
  orderId: string;
  offerName: string;
}

const initialState: PaymentType = {
  id: '',
  amount: 0,
  currency: '',
  paymentId: '',
  paymentMethod: PaymentMethod.CREDIT_CARD, // Default payment method
  userId: '',
  orderId: '',
  offerName: '',
};

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    setPayment: (state, action: PayloadAction<PaymentType>) => {
      // Update the entire payment state with the payload
      state.id = action.payload.id;
      state.amount = action.payload.amount;
      state.currency = action.payload.currency;
      state.paymentId = action.payload.paymentId;
      state.paymentMethod = action.payload.paymentMethod;
      state.userId = action.payload.userId;
      state.orderId = action.payload.orderId;
      state.offerName = action.payload.offerName;
    },
    updatePaymentMethod: (state, action: PayloadAction<PaymentMethod>) => {
      // Update only the paymentMethod field
      state.paymentMethod = action.payload;
    },
    resetPayment: (state) => {
      // Reset the payment state to the initial state
      state.id = '';
      state.amount = 0;
      state.currency = '';
      state.paymentId = '';
      state.paymentMethod = PaymentMethod.CREDIT_CARD;
      state.userId = '';
      state.orderId = '';
      state.offerName = '';
    },
  },
});

// Export the actions
export const { setPayment, updatePaymentMethod, resetPayment } = paymentSlice.actions;

// Export the reducer
export default paymentSlice.reducer;
