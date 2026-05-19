/// <reference path="../lit.js.d.ts" />
import { LitElement, css, html } from "../lit.js";

class MyHeader extends LitElement {
  static styles = css`
    header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      padding: 1rem;
      border-bottom: 1px solid #ccc;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: #fff;
    }
    
    .logo {
      font-size: 1.5rem;
      font-weight: bold;
    }
    
    .nav {
      display: flex;
      align-items: center;
    }
    
    .nav a {
      margin-left: 1rem;
      text-decoration: none;
      color: #333;
    }
    
    .nav a:hover {
      text-decoration: underline;
    }
  `;

  render() {
    return html`
      <header>
        <div class="logo">Logo</div>
        <div class="nav">
          <a href="#">Home</a>
        </div>
      </header>
    `;
  }
}

if (!customElements.get('my-header')) {
  customElements.define('my-header', MyHeader);
}
