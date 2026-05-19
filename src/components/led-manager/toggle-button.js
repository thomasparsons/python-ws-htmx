/// <reference path="../lit.js.d.ts" />
import { LitElement, css, html } from "../lit.js";
/// <reference path="./types.d.ts" />

class ToggleButton extends LitElement {
    static properties = {
        status: { type: String, reflect: true }
    };

    static styles = css`
        button {
            padding: 12px 24px;
            font-size: 16px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            color: white;
            margin-top: 15px;
            font-weight: bold;
        }

        .btn-off {
            background-color: #ef4444;
        }

        .btn-on {
            background-color: #22c55e;
        }
    `;

    constructor() {
        super();
        /** @type {LedState} */
        this.status = "OFF";
    }

    _handleClick = () => {
        this.dispatchEvent(new CustomEvent('toggle', { bubbles: true, composed: true }));
    }

    render() {
        return html`
            <button class="${this.status === 'ON' ? 'btn-on' : 'btn-off'}" @click="${this._handleClick}">
                ${this.status === 'ON' ? 'Turn OFF' : 'Turn ON'}
            </button>
        `;
    }
}

if (!customElements.get('toggle-button')) {
    customElements.define('toggle-button', ToggleButton);
}
