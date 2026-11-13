class WeatherCard extends HTMLElement {
  static get observedAttributes() {
    return ['temp', 'desc', 'icon', 'error']
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }

  connectedCallback() {
    this.render()
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render()
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; min-width: 0; }
        section {
          min-width: 0;
          padding: 24px;
          border: 1px solid #e1e6ef;
          border-radius: 16px;
          background: #fff;
          box-shadow: 0 8px 24px rgb(23 32 51 / 5%);
          color: #344054;
          font: inherit;
        }
        h2 { margin: 0 0 18px; color: #172033; font-size: 1.2rem; }
        p { color: #5b6475; }
        .weather-summary { display: flex; align-items: center; gap: 12px; }
        .weather-summary img { flex: none; }
        .temperature { color: #172033; font-size: 1.8rem; font-weight: 750; }
        [role="alert"] { overflow-wrap: anywhere; color: #b42318; }
        @media (max-width: 680px) { section { padding: 20px; } }
      </style>
      <section aria-labelledby="weather-heading">
        <h2 id="weather-heading">용인시 현재 날씨</h2>
        <div class="weather-content"></div>
      </section>
    `

    const content = this.shadowRoot.querySelector('.weather-content')
    if (!content) return

    const errorMessage = this.getAttribute('error')
    if (errorMessage) {
      const error = document.createElement('p')
      error.setAttribute('role', 'alert')
      error.textContent = errorMessage
      content.append(error)
      return
    }

    const icon = this.getAttribute('icon')
    if (!icon) {
      content.innerHTML = '<p role="status">Loading...</p>'
      return
    }

    const summary = document.createElement('div')
    summary.className = 'weather-summary'

    const description = this.getAttribute('desc') || ''
    const image = document.createElement('img')
    image.alt = 'Weather icon'
    image.height = 64
    image.width = 64
    image.src = `https://openweathermap.org/img/wn/${icon}@2x.png`

    const details = document.createElement('div')
    const temperatureText = document.createElement('p')
    temperatureText.className = 'temperature'
    temperatureText.textContent = `Temperature: ${this.getAttribute('temp')} °C`

    const descriptionText = document.createElement('p')
    descriptionText.textContent = `Description: ${description}`

    details.append(temperatureText, descriptionText)
    summary.append(image, details)
    content.append(summary)
  }
}

if (!customElements.get('weather-card')) {
  customElements.define('weather-card', WeatherCard)
}
