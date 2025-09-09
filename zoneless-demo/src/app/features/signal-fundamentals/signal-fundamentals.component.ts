import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SimpleSignalDemoComponent } from './components/simple-signal-demo/simple-signal-demo.component';
import { SignalVsOldComponent } from './components/signal-vs-old/signal-vs-old.component';

@Component({
  selector: 'app-signal-fundamentals',
  standalone: true,
  imports: [CommonModule, SimpleSignalDemoComponent, SignalVsOldComponent],
  template: `
    <div class="fundamentals-container">
      <header class="main-header">
        <h1>🚀 Angular Signal Fundamentals</h1>
        <p>Learn the new functional programming style in Angular</p>
        
        <div class="navigation">
          <button 
            *ngFor="let tab of tabs()" 
            (click)="setActiveTab(tab.id)"
            [class.active]="activeTab() === tab.id"
            class="tab-button"
          >
            {{ tab.name }}
          </button>
        </div>
      </header>

      <main class="main-content">
        <!-- Simple Demo Tab -->
        <div *ngIf="activeTab() === 'simple'" class="tab-content">
          <app-simple-signal-demo></app-simple-signal-demo>
        </div>

        <!-- Comparison Tab -->
        <div *ngIf="activeTab() === 'comparison'" class="tab-content">
          <app-signal-vs-old></app-signal-vs-old>
        </div>

        <!-- When to Use Tab -->
        <div *ngIf="activeTab() === 'when-to-use'" class="tab-content">
          <div class="when-to-use">
            <h2>🎯 When to Use Signals vs Observables</h2>
            
            <div class="usage-grid">
              <div class="usage-card signals">
                <h3>✅ Use Signals For:</h3>
                <ul>
                  <li><strong>Component State:</strong> Local component data</li>
                  <li><strong>UI State:</strong> Form values, loading states</li>
                  <li><strong>Simple Async:</strong> Basic data fetching</li>
                  <li><strong>Derived Values:</strong> Computed properties</li>
                  <li><strong>Effects:</strong> Side effects and logging</li>
                </ul>
              </div>

              <div class="usage-card observables">
                <h3>🔄 Use Observables For:</h3>
                <ul>
                  <li><strong>Event Streams:</strong> User interactions, HTTP calls</li>
                  <li><strong>Complex Operations:</strong> Multiple operators, transformations</li>
                  <li><strong>Multiple Subscribers:</strong> Shared data across components</li>
                  <li><strong>External APIs:</strong> Third-party services</li>
                  <li><strong>Real-time Data:</strong> WebSockets, polling</li>
                </ul>
              </div>
            </div>

            <div class="hybrid-approach">
              <h3>🔄 Hybrid Approach</h3>
              <p>Convert between signals and observables as needed:</p>
              <pre>
// Observable to Signal
const data$ = this.http.get('/api/data');
const data = toSignal(data$);

// Signal to Observable  
const count$ = toObservable(this.count);
              </pre>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .fundamentals-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    .main-header {
      text-align: center;
      margin-bottom: 40px;
      padding: 30px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

      h1 {
        margin: 0 0 10px 0;
        font-size: 2.5rem;
        font-weight: 700;
      }

      p {
        margin: 0 0 30px 0;
        font-size: 1.1rem;
        opacity: 0.9;
      }
    }

    .navigation {
      display: flex;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
    }

    .tab-button {
      background: rgba(255, 255, 255, 0.2);
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.3);
      padding: 12px 24px;
      border-radius: 25px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: all 0.3s ease;
      backdrop-filter: blur(10px);

      &:hover {
        background: rgba(255, 255, 255, 0.3);
        border-color: rgba(255, 255, 255, 0.5);
        transform: translateY(-2px);
      }

      &.active {
        background: rgba(255, 255, 255, 0.9);
        color: #667eea;
        border-color: white;
        font-weight: 600;
      }
    }

    .main-content {
      min-height: 500px;
    }

    .tab-content {
      animation: fadeIn 0.3s ease-in;
    }

    .when-to-use {
      max-width: 800px;
      margin: 0 auto;

      h2 {
        text-align: center;
        color: #333;
        margin-bottom: 30px;
      }
    }

    .usage-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 30px;
      margin-bottom: 40px;
    }

    .usage-card {
      padding: 25px;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      border: 2px solid;

      h3 {
        margin: 0 0 20px 0;
        font-size: 1.3rem;
      }

      ul {
        margin: 0;
        padding-left: 20px;

        li {
          margin: 10px 0;
          line-height: 1.5;
        }
      }

      &.signals {
        background: #e8f5e8;
        border-color: #4caf50;
        color: #2e7d32;

        h3 {
          color: #2e7d32;
        }
      }

      &.observables {
        background: #fff3e0;
        border-color: #ff9800;
        color: #e65100;

        h3 {
          color: #e65100;
        }
      }
    }

    .hybrid-approach {
      background: #f8f9fa;
      padding: 25px;
      border-radius: 12px;
      border: 1px solid #e9ecef;

      h3 {
        margin: 0 0 15px 0;
        color: #495057;
      }

      p {
        margin: 0 0 15px 0;
        color: #6c757d;
      }

      pre {
        background: #2d3748;
        color: #e2e8f0;
        padding: 20px;
        border-radius: 8px;
        overflow-x: auto;
        font-size: 14px;
        line-height: 1.5;
        margin: 0;
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 768px) {
      .fundamentals-container {
        padding: 15px;
      }

      .main-header {
        padding: 20px;

        h1 {
          font-size: 2rem;
        }
      }

      .navigation {
        flex-direction: column;
        align-items: center;
      }

      .tab-button {
        width: 100%;
        max-width: 300px;
      }

      .usage-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class SignalFundamentalsComponent {
  // Active tab state
  activeTab = signal('simple');

  // Available tabs
  tabs = signal([
    { id: 'simple', name: '🚀 Simple Demo' },
    { id: 'comparison', name: '⚖️ Old vs New' },
    { id: 'when-to-use', name: '🎯 When to Use' }
  ]);

  setActiveTab(tabId: string) {
    this.activeTab.set(tabId);
  }
} 