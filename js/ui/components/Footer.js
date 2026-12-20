import { Component } from '../Component.js';
import { html } from '../../utils/html.js';
import { safeUrl } from '../../utils/url.js';
import { brandLogo } from '../brandLogo.js';
import { icons } from '../icons.js';

export class Footer extends Component {
  #person;
  #brand;
  #contact;
  #navigation;
  #whatsApp;
  #year;
  #legal;

  constructor({ person, brand, contact, navigation, whatsApp, legal, year = new Date().getFullYear(), ...deps }) {
    super(deps);
    this.#person = person;
    this.#brand = brand;
    this.#contact = contact;
    this.#navigation = navigation;
    this.#whatsApp = whatsApp;
    this.#year = year;
    this.#legal = legal;
  }

  template() {
    const { email, github, whatsapp } = this.#contact;
    return html`
      <div class="container">
        <div class="site-footer__grid">
          <div class="site-footer__brand">
            <p class="brand" aria-label="${this.#brand.name}">${brandLogo({ height: 26 })}</p>
            <p>${this.t('footer.tagline')}</p>
          </div>
          <nav aria-label="${this.t('footer.navTitle')}">
            <h2 class="site-footer__heading">${this.t('footer.navTitle')}</h2>
            <ul>
              ${this.#navigation.map((item) => html`<li><a href="${safeUrl(item.href)}">${this.t(item.key)}</a></li>`)}
            </ul>
          </nav>
          <div>
            <h2 class="site-footer__heading">${this.t('footer.contactTitle')}</h2>
            <ul class="site-footer__social">
              <li><a class="social-link" href="${this.#whatsApp.build()}" target="_blank" rel="noopener noreferrer"
                aria-label="WhatsApp ${whatsapp}" title="WhatsApp ${whatsapp}">${icons.whatsapp(22)}</a></li>
              <li><a class="social-link" href="${safeUrl(`mailto:${email}`)}"
                aria-label="${this.t('contact.email')}: ${email}" title="${email}">${icons.mail(22)}</a></li>
              <li><a class="social-link" href="${safeUrl(this.#brand.instagram)}" target="_blank" rel="noopener noreferrer"
                aria-label="Instagram ${this.#brand.instagramHandle}" title="Instagram ${this.#brand.instagramHandle}">${icons.instagram(22)}</a></li>
              ${github ? html`<li><a class="social-link" href="${safeUrl(github)}" target="_blank" rel="noopener noreferrer"
                aria-label="GitHub" title="GitHub">${icons.github(22)}</a></li>` : ''}
            </ul>
            <p class="site-footer__phone">${whatsapp}</p>
          </div>
        </div>
        <div class="site-footer__bottom">
          <p>© ${this.#year} ${this.#brand.name}. ${this.t('footer.credit', { name: this.#person.fullName })}</p>
          <p class="site-footer__legal">
            <a href="${safeUrl(this.#legal.privacy)}">${this.t('footer.privacy')}</a>
            <a href="${safeUrl(this.#legal.terms)}">${this.t('footer.terms')}</a>
          </p>
        </div>
      </div>
    `;
  }
}
