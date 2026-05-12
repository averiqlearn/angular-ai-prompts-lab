import { Component } from '@angular/core';

@Component({
  selector: 'app-payment-processing',
  template: `
    <div class="payment-container">
      <h2>Process Your Payment</h2>
      <button (click)="processPayment('credit_card', 100)">Pay $100</button>
    </div>
  `,
  styles: [`
    .payment-container { padding: 20px; border: 1px solid #ccc; }
  `]
})
export class PaymentProcessingComponent {

  // This is the function you will ask Claude to refactor
  processPayment(type: string, amount: number) {
    console.log("Starting payment...");
    
    if (type !== null) {
      if (type === 'credit_card') {
        if (amount > 0) {
          // Hardcoded logic and side effects
          this.saveToDatabase({amt: amount, method: 'cc'});
          console.log("Credit card processed");
        } else {
          console.error("Invalid amount");
        }
      } else if (type === 'wallet') {
        this.saveToDatabase({amt: amount, method: 'wallet'});
        console.log("Wallet processed");
      } else if (type === 'transfer') {
        if (amount > 1000) {
          this.saveToDatabase({amt: amount, method: 'wire'});
          console.log("Large transfer processed");
        } else {
          this.saveToDatabase({amt: amount, method: 'local'});
          console.log("Transfer processed");
        }
      }
    }
    
    return { status: 'success', timestamp: new Date() };
  }

  // Mock database call (Constraint: Claude should not change this)
  saveToDatabase(payload: any) {
    console.log("Saving to DB:", payload);
  }
}