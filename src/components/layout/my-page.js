/// <reference path="../lit.js.d.ts" />
import { LitElement, css, html } from "../lit.js";

import './my-header.js';
import './my-content.js';
import './my-footer.js';

class MyPage extends LitElement {
  static styles = css`
    main {
      padding: 2rem;
      max-width: 800px;
      margin: 0 auto;
    }
  `;

  render() {
    return html`
      <my-header></my-header>
      <main>
        <my-content>
          <slot></slot>
        </my-content>
      </main>
      <my-footer></my-footer>
    `;
  }
}

if (!customElements.get('my-page')) {
  customElements.define('my-page', MyPage);
}
