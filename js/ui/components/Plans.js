import { Component } from '../Component.js';
import { html } from '../../utils/html.js';
import { icons } from '../icons.js';
import { emblem } from '../emblems.js';
import { formatPrice } from '../../utils/money.js';

// Planes interactivos: arriba se elige el plan (pestañas accesibles) y abajo se ve solo ese,
// con un selector "De contado / En cuotas" que cambia el precio y dibuja cómo se reparten los pagos.
// Al elegir solo se repinta el panel del plan, no toda la sección.

const KEY_STEPS = Object.freeze({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 });

export class Plans extends Component {
  #plans;
  #includes;
  #terms;
  #whatsApp;
  #activeId;
  #mode = 'cash';

  constructor({ plans, includes, terms, whatsApp, ...deps }) {
    super(deps);
    this.#plans = plans;
    this.#includes = includes;
    this.#terms = terms;
    this.#whatsApp = whatsApp;
    this.#activeId = (plans.find((plan) => plan.featured) ?? plans[0])?.id;
  }

  bindEvents() {
    this.root.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"][data-plan]');
      if (tab) this.#select(tab.dataset.plan);
      const mode = event.target.closest('[data-mode]');
      if (mode) this.#setMode(mode.dataset.mode);
    });

    this.root.addEventListener('keydown', (event) => {
      if (!event.target.matches('[role="tab"][data-plan]')) return;
      const ids = this.#plans.map((plan) => plan.id);
      const current = ids.indexOf(this.#activeId);
      let next = null;
      if (event.key in KEY_STEPS) next = (current + KEY_STEPS[event.key] + ids.length) % ids.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = ids.length - 1;
      if (next === null) return;
      event.preventDefault();
      this.#select(ids[next], { focus: true });
    });
  }

  #money(value) {
    return formatPrice(value, 'COP', this.i18n.locale);
  }

  get #active() {
    return this.#plans.find((plan) => plan.id === this.#activeId);
  }

  #select(id, { focus = false } = {}) {
    const changed = id !== this.#activeId;
    this.#activeId = id;
    this.root.querySelectorAll('[role="tab"][data-plan]').forEach((tab) => {
      const selected = tab.dataset.plan === id;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) tab.focus();
    });
    if (changed) this.#repaint();
  }

  #setMode(mode) {
    if (mode === this.#mode) return;
    this.#mode = mode;
    this.#repaint({ keepFocusOn: `[data-mode="${mode}"]` });
  }

  #repaint({ keepFocusOn } = {}) {
    const panel = this.root.querySelector('.plan-panel');
    if (!panel) return;
    panel.outerHTML = this.#panel(this.#active).toString();
    this.#sizeBars();
    if (keepFocusOn) this.root.querySelector(keepFocusOn)?.focus();
  }

  #tab(plan) {
    const selected = plan.id === this.#activeId;
    return html`
      <button type="button" role="tab" class="plan-tab" id="plan-tab-${plan.id}" data-plan="${plan.id}"
        aria-controls="plan-panel" aria-selected="${selected}" tabindex="${selected ? 0 : -1}">
        ${emblem(plan.icon, { size: 32 })}
        <span class="plan-tab__name">${this.pick(plan.name)}</span>
        <span class="plan-tab__text">${this.pick(plan.short)}</span>
      </button>
    `;
  }

  /** Barra con los pagos: la cuota inicial y cada cuota, cada tramo del tamaño de lo que vale. */
  #schedule(plan) {
    const each = (plan.price - plan.setup) / plan.installments;
    const parts = [
      { label: this.t('plans.start'), value: plan.setup, first: true },
      ...Array.from({ length: plan.installments }, (_, index) => ({ label: this.t('plans.monthShort', { n: index + 1 }), value: each })),
    ];
    return html`
      <ol class="pay-bar" aria-label="${this.t('plans.scheduleLabel')}">
        ${parts.map((part) => html`
          <li class="pay-bar__part ${part.first ? 'pay-bar__part--first' : ''}" data-grow="${part.value}"
            aria-label="${part.label}: ${this.#money(part.value)}">
            <span class="pay-bar__fill" aria-hidden="true"></span>
            <span class="pay-bar__label">${part.label}</span>
          </li>
        `)}
      </ol>
      <dl class="pay-split">
        <div><dt>${this.t('plans.start')}</dt><dd>${this.#money(plan.setup)}</dd></div>
        <div><dt>${this.t('plans.eachLabel', { count: plan.installments })}</dt><dd>${this.#money(each)}</dd></div>
      </dl>
    `;
  }

  #price(plan) {
    if (!plan.cash) {
      return html`
        <div class="plan-price">
          <span class="plan-price__label">${this.t('plans.priceLabelQuoted')}</span>
          <strong class="plan-price__value">${this.t('plans.quoted')}</strong>
          <p class="plan-price__note">${this.t('plans.howQuoted')}</p>
        </div>
      `;
    }
    if (this.#mode === 'cash') {
      return html`
        <div class="plan-price">
          <span class="plan-price__label">${this.t('plans.cashLabel')}</span>
          <strong class="plan-price__value">${this.#money(plan.cash)}</strong>
          <span class="plan-price__save">${this.t('plans.save', { value: this.#money(plan.price - plan.cash) })}</span>
          <p class="plan-price__note">${this.t('plans.ownCash')}</p>
        </div>
      `;
    }
    return html`
      <div class="plan-price">
        <span class="plan-price__label">${this.t('plans.installmentsLabel', { count: plan.installments })}</span>
        <strong class="plan-price__value">${this.#money(plan.price)}</strong>
        ${this.#schedule(plan)}
        <p class="plan-price__note">${this.t('plans.ownInstallments')}</p>
      </div>
    `;
  }

  #panel(plan) {
    const modeText = plan.cash ? this.t(this.#mode === 'cash' ? 'plans.modeCash' : 'plans.modeInstallments') : '';
    const href = this.#whatsApp.build(this.t('plans.message', { plan: this.pick(plan.quote), mode: modeText }));
    return html`
      <section class="plan-panel" id="plan-panel" role="tabpanel" aria-labelledby="plan-tab-${plan.id}">
        <div class="plan-panel__info">
          <h3 class="plan-panel__name">${this.pick(plan.name)}</h3>
          <p class="plan-panel__text">${this.pick(plan.text)}</p>

          ${plan.cash ? html`
            <div class="pay-mode">
              <span class="pay-mode__label" id="pay-mode-label">${this.t('plans.payLabel')}</span>
              <div class="pay-mode__options" role="group" aria-labelledby="pay-mode-label">
                <button type="button" data-mode="cash" aria-pressed="${this.#mode === 'cash'}">${this.t('plans.cash')}</button>
                <button type="button" data-mode="installments" aria-pressed="${this.#mode === 'installments'}">${this.t('plans.installments')}</button>
              </div>
            </div>
          ` : ''}

          <p class="plan-panel__support">
            ${icons.check(16)}
            <span>${this.t('plans.support', { value: this.#money(plan.monthly) })}</span>
          </p>

          <a class="button button--primary plan-panel__cta" href="${href}" target="_blank" rel="noopener noreferrer"
            aria-label="${this.t('plans.ctaLabel', { plan: this.pick(plan.name) })}">
            ${icons.chat(18)} ${this.t('plans.cta')}
          </a>
        </div>
        <div class="plan-panel__price" aria-live="polite">${this.#price(plan)}</div>
      </section>
    `;
  }

  afterRender() {
    this.#sizeBars();
  }

  /** El ancho de cada tramo sale de su valor; se pone por JavaScript porque la CSP no deja estilos en línea. */
  #sizeBars() {
    this.root.querySelectorAll('.pay-bar__part').forEach((part) => {
      part.style.flexGrow = part.dataset.grow;
    });
  }

  template() {
    return html`
      <div class="container">
        <header class="section-head section-head--split">
          <h2 class="section-title">${this.t('plans.title')}</h2>
          <p class="section-intro">${this.t('plans.intro')}</p>
        </header>

        <div class="plan-tabs" role="tablist" aria-label="${this.t('plans.choose')}">
          ${this.#plans.map((plan) => this.#tab(plan))}
        </div>

        ${this.#panel(this.#active)}

        <div class="plans-extra">
          <section class="plans-extra__block">
            <h3 class="plans-extra__title">${this.t('plans.includesTitle')}</h3>
            <ul class="plans-extra__includes">
              ${this.#includes.map((item) => html`<li>${icons.check(16)} <span>${this.pick(item)}</span></li>`)}
            </ul>
          </section>
          <section class="plans-extra__block">
            <h3 class="plans-extra__title">${this.t('plans.termsTitle')}</h3>
            <dl class="plans-extra__terms">
              ${this.#terms.map((term) => html`
                <div>
                  <dt>${this.pick(term.title)}</dt>
                  <dd>${this.pick(term.text)}</dd>
                </div>
              `)}
            </dl>
          </section>
        </div>
      </div>
    `;
  }
}
