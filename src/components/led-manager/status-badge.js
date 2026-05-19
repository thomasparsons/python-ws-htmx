/// <reference path="../lit.js.d.ts" />
import { LitElement, css, html } from "../lit.js";
/// <reference path="./types.d.ts" />

class StatusBadge extends LitElement {
    static properties = {
        status: { type: String, reflect: true }
    };

    static styles = css`
        .badge {
            display: inline-block;
            padding: 6px 16px;
            font-weight: bold;
            font-size: 14px;
            border-radius: 20px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            border: 1px solid transparent;
            margin-bottom: 1rem;
        }

        .active-on {
            background-color: #dcfce7;
            color: #166534;
            border-color: #bbf7d0;
        }

        .active-off {
            background-color: #fee2e2;
            color: #991b1b;
            border-color: #fecaca;
        }
    `;

    constructor() {
        super();
        /** @type {LedState} */
        this.status = "OFF";
    }

    render() {
        return html`
            <span class="badge ${this.status === "ON" ? 'active-on' : 'active-off'}">
                ● System: ${this.status || 'OFF'}
            </span>
        `;
    }
}

if (!customElements.get('status-badge')) {
    customElements.define('status-badge', StatusBadge);
}
