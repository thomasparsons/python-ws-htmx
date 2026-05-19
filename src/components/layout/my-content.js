/// <reference path="../lit.js.d.ts" />
import { LitElement, css, html } from "../lit.js";

class MyContent extends LitElement {
  static styles = css`
    .card {
      background: white;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      text-align: center;
      min-width: 200px;
    }
  `;

  render() {
    return html`
      <section>
        <div class="card">
          <slot></slot>
        </div>
      </section>
    `;
  }
}

if (!customElements.get('my-content')) {
  customElements.define('my-content', MyContent);
}
