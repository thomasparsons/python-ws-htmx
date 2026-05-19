/// <reference path="../lit.js.d.ts" />
import { LitElement, css, html } from "../lit.js";

class MyFooter extends LitElement {
  static styles = css`
    footer {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background-color: #333;
      color: #fff;
      padding: 1rem;
      text-align: center;
      margin-top: auto;
      display: flex;
    }
    
    .column {
      flex: 1;
    }

  `;

  render() {
    return html`
      <footer>
        <div class="column">
          <p>© 2026 My Company</p>
        </div>
        <div class="column">
          <p>Contact:</p>
        </div>
      </footer>
    `;
  }
}

if (!customElements.get('my-footer')) {
  customElements.define('my-footer', MyFooter);
}
