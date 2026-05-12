import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="home-container">
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-content">
          <h1 class="hero-title">AI Prompts Lab</h1>
          <p class="hero-subtitle">
            Explore, experiment, and learn AI-assisted code refactoring with modern Angular
          </p>
          <div class="hero-buttons">
            <button class="btn btn-primary" routerLink="/refactoring">
              <span>Start Refactoring</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button class="btn btn-secondary">
              <span>Learn More</span>
            </button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="gradient-blob blob-1"></div>
          <div class="gradient-blob blob-2"></div>
          <div class="gradient-blob blob-3"></div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features">
        <h2>Key Features</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🚀</div>
            <h3>Fast Refactoring</h3>
            <p>Quick and efficient code improvements with AI assistance</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📚</div>
            <h3>Learn Best Practices</h3>
            <p>Understand modern Angular patterns and code quality</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3>Real Examples</h3>
            <p>Work with practical, production-ready code examples</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>Instant Feedback</h3>
            <p>Get immediate suggestions and improvements</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🛠️</div>
            <h3>Modern Stack</h3>
            <p>Angular 21 with TypeScript, Tailwind CSS, and Vitest</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🤖</div>
            <h3>AI-Powered</h3>
            <p>Leverage Claude AI for intelligent code analysis</p>
          </div>
        </div>
      </section>

      <!-- Examples Section -->
      <section class="examples">
        <h2>Available Examples</h2>
        <div class="examples-grid">
          <div class="example-card">
            <div class="example-badge">Payment Processing</div>
            <h3>Refactor Payment Logic</h3>
            <p>Learn how to refactor nested conditionals and improve code readability in payment processing components.</p>
            <div class="example-tags">
              <span class="tag">Components</span>
              <span class="tag">Logic</span>
              <span class="tag">Best Practices</span>
            </div>
            <a href="#" class="example-link">Explore Example →</a>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="stats">
        <div class="stat">
          <h3>15+</h3>
          <p>Example Components</p>
        </div>
        <div class="stat">
          <h3>100%</h3>
          <p>TypeScript Strict Mode</p>
        </div>
        <div class="stat">
          <h3>4.1 KB</h3>
          <p>Tailwind CSS v4</p>
        </div>
        <div class="stat">
          <h3>∞</h3>
          <p>Learning Potential</p>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta">
        <h2>Ready to Improve Your Code?</h2>
        <p>Start exploring AI-assisted refactoring today</p>
        <button class="btn btn-primary">Get Started Now</button>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      width: 100%;
      min-height: 100vh;
      background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
    }

    /* Hero Section */
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 2rem;
      position: relative;
      overflow: hidden;
    }

    .hero-content {
      flex: 1;
      z-index: 2;
      max-width: 600px;
    }

    .hero-title {
      font-size: 4rem;
      font-weight: 800;
      margin: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1.1;
      margin-bottom: 1rem;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: #64748b;
      margin: 0 0 2rem 0;
      line-height: 1.6;
    }

    .hero-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.875rem 1.75rem;
      border: none;
      border-radius: 0.5rem;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      font-family: inherit;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6);
    }

    .btn-secondary {
      background: white;
      color: #667eea;
      border: 2px solid #667eea;
    }

    .btn-secondary:hover {
      background: #f0f4ff;
    }

    /* Hero Visual */
    .hero-visual {
      flex: 1;
      position: relative;
      height: 500px;
      display: none;
    }

    @media (min-width: 1024px) {
      .hero-visual {
        display: block;
      }
    }

    .gradient-blob {
      position: absolute;
      border-radius: 50%;
      filter: blur(40px);
      opacity: 0.7;
    }

    .blob-1 {
      width: 300px;
      height: 300px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      top: 0;
      right: 0;
      animation: float 8s ease-in-out infinite;
    }

    .blob-2 {
      width: 250px;
      height: 250px;
      background: linear-gradient(135deg, #764ba2, #f093fb);
      bottom: 0;
      right: 100px;
      animation: float 10s ease-in-out infinite 2s;
    }

    .blob-3 {
      width: 200px;
      height: 200px;
      background: linear-gradient(135deg, #f093fb, #4facfe);
      bottom: 100px;
      right: 200px;
      animation: float 12s ease-in-out infinite 4s;
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0); }
      33% { transform: translate(30px, -30px); }
      66% { transform: translate(-20px, 20px); }
    }

    /* Features Section */
    .features {
      padding: 4rem 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .features h2,
    .examples h2,
    .cta h2 {
      font-size: 2.5rem;
      font-weight: 800;
      margin: 0 0 3rem 0;
      text-align: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .feature-card {
      background: white;
      padding: 2rem;
      border-radius: 1rem;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
      transition: all 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 30px rgba(102, 126, 234, 0.2);
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .feature-card h3 {
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0 0 0.75rem 0;
      color: #1e293b;
    }

    .feature-card p {
      color: #64748b;
      margin: 0;
      line-height: 1.6;
    }

    /* Examples Section */
    .examples {
      padding: 4rem 2rem;
      background: #f8f9ff;
      max-width: 1200px;
      margin: 0 auto;
    }

    .examples-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2rem;
    }

    .example-card {
      background: white;
      padding: 2rem;
      border-radius: 1rem;
      border: 2px solid #e2e8f0;
      transition: all 0.3s ease;
    }

    .example-card:hover {
      border-color: #667eea;
      box-shadow: 0 12px 30px rgba(102, 126, 234, 0.15);
    }

    .example-badge {
      display: inline-block;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 9999px;
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }

    .example-card h3 {
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0 0 1rem 0;
      color: #1e293b;
    }

    .example-card p {
      color: #64748b;
      margin: 0 0 1.5rem 0;
      line-height: 1.6;
    }

    .example-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .tag {
      background: #f1f5f9;
      color: #475569;
      padding: 0.375rem 0.75rem;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .example-link {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.3s ease;
    }

    .example-link:hover {
      color: #764ba2;
    }

    /* Stats Section */
    .stats {
      padding: 4rem 2rem;
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      text-align: center;
    }

    .stat h3 {
      font-size: 2.5rem;
      font-weight: 800;
      margin: 0 0 0.5rem 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat p {
      color: #64748b;
      margin: 0;
      font-size: 1.125rem;
    }

    /* CTA Section */
    .cta {
      padding: 4rem 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      text-align: center;
      color: white;
    }

    .cta h2 {
      color: white;
      -webkit-text-fill-color: white;
      margin-bottom: 1rem;
    }

    .cta p {
      font-size: 1.25rem;
      margin: 0 0 2rem 0;
      opacity: 0.9;
    }

    .cta .btn-primary {
      background: white;
      color: #667eea;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    }

    .cta .btn-primary:hover {
      background: #f8f9ff;
    }

    @media (max-width: 768px) {
      .hero {
        min-height: auto;
        padding: 3rem 1rem;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .hero-subtitle {
        font-size: 1rem;
      }

      .features h2,
      .examples h2,
      .cta h2 {
        font-size: 1.75rem;
      }

      .features,
      .examples {
        padding: 3rem 1rem;
      }
    }
  `]
})
export class HomeComponent {}
