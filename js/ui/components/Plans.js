import { Component } from '../Component.js';
import { html } from '../../utils/html.js';
import { icons } from '../icons.js';
import { emblem } from '../emblems.js';
import { formatPrice } from '../../utils/money.js';

// Planes. Arriba, cómo se paga (3 pasos); en cada plan, el precio de la página, cómo se reparte
// en cuota inicial y cuotas, y aparte el soporte mensual; abajo, lo que incluye el soporte y las condiciones.
export class Plans extends Component {
  #plans;
  #includes;
  #steps;
  #terms;
  #whatsApp;

  constructor({ plans, includes, steps, terms, whatsApp, ...deps }) {
    super(deps);
    this.#plans = plans;
    this.#includes = includes;
    this.#steps = steps;
    this.#terms = terms;
    this.#whatsApp = whatsApp;
  }

  #money(value) {
    return formatPrice(value, 'COP', this.i18n.locale);
  }

  #plan(plan) {
    const href = this.#whatsApp.build(this.t('plans.message', { plan: this.pick(plan.quote) }));
    return html`
      <li class="plan ${plan.featured ? 'plan--featured' : ''}">
        <div class="plan__head">
          ${emblem(plan.icon, { size: 36 })}
          <h3 class="plan__name">${this.pick(plan.name)}</h3>
        </div>
        <p class="plan__text">${this.pick(plan.text)}</p>
        <div class="plan__price">
          <span class="plan__label">${this.t(plan.cash ? 'plans.priceLabel' : 'plans.priceLabelQuoted')}</span>
          <p><strong>${plan.cash ? this.#money(plan.cash) : this.t('plans.quoted')}</strong></p>
          ${plan.cash && plan.price
            ? html`<span class="plan__save">${this.t('plans.save', { value: this.#money(plan.price - plan.cash) })}</span>`
            : ''}
        </div>
        <div class="plan__setup">
          <span class="plan__label">${this.t('plans.howLabel')}</span>
          <p>${plan.price
            ? this.t('plans.how', {
                total: this.#money(plan.price),
                setup: this.#money(plan.setup),
                count: plan.installments,
                each: this.#money((plan.price - plan.setup) / plan.installments),
              })
            : this.t('plans.howQuoted')}</p>
        </div>
        <p class="plan__support">
          ${icons.check(16)}
          <span>${this.t('plans.support', { value: this.#money(plan.monthly) })}</span>
        </p>
        <a class="button ${plan.featured ? 'button--light' : 'button--soft'} plan__cta" href="${href}" target="_blank" rel="noopener noreferrer"
          aria-label="${this.t('plans.ctaLabel', { plan: this.pick(plan.name) })}">
          ${icons.chat(18)} ${this.t('plans.cta')}
        </a>
      </li>
    `;
  }

  template() {
    return html`
      <div class="container">
        <header class="section-head section-head--split">
          <h2 class="section-title">${this.t('plans.title')}</h2>
          <p class="section-intro">${this.t('plans.intro')}</p>
        </header>

        <ol class="plans-how">
          ${this.#steps.map((step) => html`
            <li class="plans-how__step">
              <h3>${this.pick(step.title)}</h3>
              <p>${this.pick(step.text)}</p>
            </li>
          `)}
        </ol>

        <ul class="plans">
          ${this.#plans.map((plan) => this.#plan(plan))}
        </ul>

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
