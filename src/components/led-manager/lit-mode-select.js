/// <reference path="../lit.js.d.ts" />
import { LitElement, css, html } from "../lit.js";
/// <reference path="./types.d.ts" />

class LitModeSelect extends LitElement {
    static properties = {
        status: { type: String, reflect: true }
    };

    static styles = css`
        :host {
            display: block;
            font-family: "Trebuchet MS", "Segoe UI", sans-serif;
            color: #1f2937;
        }

        .wrapper {
            display: grid;
            gap: 8px;
            align-items: start;
            justify-items: center;
        }

        .label {
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: #6b7280;
        }

        select {
            min-width: 180px;
            padding: 10px 12px;
            border-radius: 10px;
            border: 1px solid #d1d5db;
            background: #f9fafb;
            font-size: 14px;
            color: #111827;
            font-weight: 600;
            outline: none;
        }

        select:focus {
            border-color: #059669;
            box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.2);
        }

        .hint {
            font-size: 12px;
            color: #4b5563;
        }
    `;

    constructor() {
        super();
        /** @type {LedState} */
        this.status = "OFF";
    }

    /** @param {Event} event */
    onSelectChange(event) {
        const state = /** @type {HTMLSelectElement} */(event.target)?.value;
        this.dispatchEvent(new CustomEvent("state-change", {
            detail: { state },
            bubbles: true,
            composed: true
        }));
    }

    render() {
        return html`
            <div class="wrapper">
                <div class="label">Lit Dropdown Demo</div>
                <select @change=${this.onSelectChange} .value=${this.status} id="mode-select">
                    <option value="OFF">OFF</option>
                    <option value="ON">ON</option>
                </select>
                <div class="hint">Hello from Lit: currently ${this.status}</div>
            </div>
        `;
    }
}

if (!customElements.get("lit-mode-select")) {
    customElements.define("lit-mode-select", LitModeSelect);
}
