import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentProcessingComponent } from '../../examples/components/payments/payment-processing';

@Component({
  selector: 'app-refactoring',
  standalone: true,
  imports: [CommonModule, PaymentProcessingComponent],
  template: `
    <div class="refactoring-container">
      <div class="refactoring-header">
        <h1>Code Refactoring Examples</h1>
        <p>Explore real-world code and learn how to improve it with AI assistance</p>
      </div>

      <div class="examples-section">
        <div class="example-wrapper">
          <div class="example-header">
            <h2>Payment Processing Component</h2>
            <span class="difficulty-badge difficulty-medium">Medium</span>
          </div>

          <div class="example-content">
            <div class="example-description">
              <h3>Refactoring Opportunity</h3>
              <p>
                This component demonstrates nested conditionals and hardcoded logic that can be improved
                for better readability and maintainability. The payment processing logic contains multiple
                levels of if-else statements that would benefit from refactoring.
              </p>

              <div class="issue-list">
                <h4>Issues to Address:</h4>
                <ul>
                  <li>Nested conditionals (indentation hell)</li>
                  <li>Hardcoded payment method logic</li>
                  <li>Magic numbers (1000 threshold)</li>
                  <li>Poor separation of concerns</li>
                  <li>Limited error handling</li>
                </ul>
              </div>

              <div class="improvement-tips">
                <h4>Suggested Improvements:</h4>
                <ul>
                  <li>Extract payment methods into separate strategies</li>
                  <li>Use enum for payment types</li>
                  <li>Create a configuration object for payment thresholds</li>
                  <li>Implement proper error handling</li>
                  <li>Add TypeScript strict typing</li>
                </ul>
              </div>
            </div>

            <div class="example-preview">
              <h3>Live Preview</h3>
              <app-payment-processing></app-payment-processing>
            </div>
          </div>

          <div class="code-section">
            <h3>Current Implementation</h3>
            <pre><code>{{ sourceCode }}</code></pre>
            <p class="code-hint">
              💡 Tip: Try using Claude Code to refactor this component. Focus on extracting
              the payment logic into a separate service.
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .refactoring-container {
      width: 100%;
      min-height: 100vh;
      background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
      padding: 2rem;
    }

    .refactoring-header {
      max-width: 1200px;
      margin: 0 auto 3rem;
      text-align: center;
    }

    .refactoring-header h1 {
      font-size: 2.5rem;
      font-weight: 800;
      margin: 0 0 1rem 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .refactoring-header p {
      font-size: 1.125rem;
      color: #64748b;
      margin: 0;
    }

    .examples-section {
      max-width: 1200px;
      margin: 0 auto;
    }

    .example-wrapper {
      background: white;
      border-radius: 1rem;
      overflow: hidden;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    }

    .example-header {
      padding: 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .example-header h2 {
      margin: 0;
      font-size: 1.75rem;
    }

    .difficulty-badge {
      padding: 0.5rem 1rem;
      border-radius: 9999px;
      font-size: 0.875rem;
      font-weight: 600;
      background: rgba(255, 255, 255, 0.25);
      backdrop-filter: blur(10px);
    }

    .difficulty-easy {
      background: rgba(34, 197, 94, 0.3);
    }

    .difficulty-medium {
      background: rgba(251, 146, 60, 0.3);
    }

    .difficulty-hard {
      background: rgba(239, 68, 68, 0.3);
    }

    .example-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      padding: 2rem;
    }

    @media (max-width: 1024px) {
      .example-content {
        grid-template-columns: 1fr;
      }
    }

    .example-description h3,
    .example-preview h3,
    .code-section h3 {
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0 0 1rem 0;
      color: #1e293b;
    }

    .example-description p {
      color: #64748b;
      line-height: 1.6;
      margin: 0 0 1.5rem 0;
    }

    .issue-list,
    .improvement-tips {
      background: #f8f9ff;
      padding: 1.5rem;
      border-radius: 0.75rem;
      margin-bottom: 1.5rem;
    }

    .issue-list h4,
    .improvement-tips h4 {
      margin: 0 0 1rem 0;
      font-size: 1rem;
      color: #1e293b;
    }

    .issue-list ul,
    .improvement-tips ul {
      margin: 0;
      padding-left: 1.5rem;
    }

    .issue-list li,
    .improvement-tips li {
      color: #64748b;
      margin-bottom: 0.5rem;
      line-height: 1.5;
    }

    .example-preview {
      background: #f1f5f9;
      padding: 2rem;
      border-radius: 0.75rem;
      border: 2px solid #e2e8f0;
    }

    .code-section {
      padding: 2rem;
      background: #f8f9ff;
      border-top: 1px solid #e2e8f0;
    }

    pre {
      background: #1e293b;
      color: #e2e8f0;
      padding: 1.5rem;
      border-radius: 0.75rem;
      overflow-x: auto;
      font-size: 0.875rem;
      line-height: 1.5;
      margin: 0 0 1rem 0;
    }

    code {
      font-family: 'Monaco', 'Courier New', monospace;
    }

    .code-hint {
      background: #fef3c7;
      border-left: 4px solid #f59e0b;
      padding: 1rem;
      border-radius: 0.375rem;
      color: #92400e;
      margin: 0;
      font-size: 0.95rem;
    }

    @media (max-width: 768px) {
      .refactoring-container {
        padding: 1rem;
      }

      .refactoring-header h1 {
        font-size: 1.75rem;
      }

      .example-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }

      .example-content {
        padding: 1rem;
      }

      pre {
        font-size: 0.75rem;
      }
    }
  `]
})
export class RefactoringComponent {
  sourceCode = `import { Component } from '@angular/core';

@Component({
  selector: 'app-payment-processing',
  template: \`
    <div class="payment-container">
      <h2>Process Your Payment</h2>
      <button (click)="processPayment('credit_card', 100)">Pay $100</button>
    </div>
  \`
})
export class PaymentProcessingComponent {
  processPayment(type: string, amount: number) {
    if (type !== null) {
      if (type === 'credit_card') {
        if (amount > 0) {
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

  saveToDatabase(payload: any) {
    console.log("Saving to DB:", payload);
  }
}`;
}
