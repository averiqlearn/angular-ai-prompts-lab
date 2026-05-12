import { Injectable } from '@angular/core';
import { PaymentService, PaymentResult } from './payment.service';

interface Order {
  id: string;
  status: string;
  amount: number;
  transactionId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private orders: Order[] = [
    { id: '101', status: 'PAID', amount: 50 },
    { id: '102', status: 'PENDING', amount: 150 }
  ];

  constructor(private paymentService: PaymentService) {}

  processOrder(orderId: string): PaymentResult {
    const order = this.orders.find(o => o.id === orderId);
    if (order && order.status === 'PAID') {
      const result = this.paymentService.capturePayment(order.id, order.amount);
      if (result.success && result.transactionId) {
        order.transactionId = result.transactionId;
      }
      return result;
    }
    return { success: false, message: 'Order not found or unpaid' };
  }

  refundOrder(orderId: string): PaymentResult {
    const order = this.orders.find(o => o.id === orderId);
    if (!order) {
      return { success: false, message: 'Order not found' };
    }
    if (order.status !== 'PAID') {
      return { success: false, message: 'Order is not eligible for refund' };
    }
    if (!order.transactionId) {
      return { success: false, message: 'No transaction found for this order' };
    }
    const result = this.paymentService.refundPayment(order.id, order.amount);
    if (result.success) {
      order.status = 'REFUNDED';
    }
    return result;
  }
}