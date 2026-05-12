import { Injectable } from '@angular/core';

export interface PaymentResult {
  success: boolean;
  transactionId?: string;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  capturePayment(orderId: string, amount: number): PaymentResult {
    console.log(`Processing $${amount} for Order: ${orderId}`);
    return { success: true, transactionId: 'TXN-' + Math.random().toString(36).substr(2, 9) };
  }

  refundPayment(orderId: string, amount: number): PaymentResult {
    console.log(`Refunding $${amount} for Order: ${orderId}`);
    return { success: true, transactionId: 'REF-' + Math.random().toString(36).substr(2, 9) };
  }
}