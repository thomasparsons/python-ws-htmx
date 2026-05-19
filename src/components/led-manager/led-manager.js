/// <reference path="../lit.js.d.ts" />
import { LitElement, html } from "../lit.js";
/// <reference path="./types.d.ts" />

import './status-badge.js';
import './toggle-button.js';
import './lit-mode-select.js';

class LedManager extends LitElement {
    static properties = {
        status: { type: String, reflect: true },
    };

    constructor() {
        super();
        /** @type {LedState} */
        this.status = "OFF";
    }

    /** @param {LedState} nextState */
    _emitStateChange(nextState) {
        this.dispatchEvent(new CustomEvent("state-change", {
            detail: { state: nextState },
            bubbles: true,
            composed: true
        }));
    }

    _handleToggle() {
        /** @type {LedState} */
        const nextState = this.status === "ON" ? "OFF" : "ON";
        this._emitStateChange(nextState);
    }

    /** @param {CustomEvent<{ state: string }>} event */
    _handleSelectChange(event) {
        /** @type {LedState} */
        const nextState = event?.detail?.state === "ON" ? "ON" : "OFF";
        this._emitStateChange(nextState);
    }

    render() {
        return html`
            <status-badge status="${this.status}"></status-badge>
            <lit-mode-select status="${this.status}" @state-change="${this._handleSelectChange}"></lit-mode-select>
            <toggle-button status="${this.status}" @toggle="${this._handleToggle}"></toggle-button>
        `;
    }
}

if (!customElements.get('led-manager')) {
    customElements.define('led-manager', LedManager);
}
