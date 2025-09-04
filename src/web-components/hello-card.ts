class HelloCard extends HTMLElement {
  static get observedAttributes() {
    return ['title', 'count']
  }

  private root: ShadowRoot
  private titleText = 'Hello'
  private countValue = 0

  constructor() {
    super()
    this.root = this.attachShadow({ mode: 'open' })
  }

  connectedCallback() {
    this.render()
    this.root.addEventListener('click', this.onClick)
  }

  disconnectedCallback() {
    this.root.removeEventListener('click', this.onClick)
  }

  attributeChangedCallback(name: string, _oldValue: string | null, newValue: string | null) {
    if (name === 'title' && newValue != null) {
      this.titleText = newValue
      this.render()
    }
    if (name === 'count') {
      const parsed = Number(newValue)
      if (!Number.isNaN(parsed)) {
        this.countValue = parsed
        this.render()
      }
    }
  }

  get title() {
    return this.titleText
  }
  set title(val: string) {
    this.titleText = val
    this.setAttribute('title', val)
    this.render()
  }

  get count() {
    return this.countValue
  }
  set count(val: number) {
    this.countValue = val
    this.setAttribute('count', String(val))
    this.render()
  }

  private onClick = (e: Event) => {
    const target = e.composedPath()[0] as HTMLElement | undefined
    if (target && target.getAttribute('data-action') === 'inc') {
      this.countValue += 1
      this.setAttribute('count', String(this.countValue))
      this.dispatchEvent(new CustomEvent('hello:increment', { detail: { count: this.countValue }, bubbles: true }))
    }
  }

  private render() {
    this.root.innerHTML = `
      <style>
        :host { display: inline-block; font-family: system-ui, sans-serif; }
        .card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; background: white; color: #213547; }
        .title { display: flex; align-items: center; justify-content: space-between; }
        button { border-radius: 8px; border: 1px solid transparent; padding: 6px 12px; cursor: pointer; }
      </style>
      <div class="card">
        <div class="title">
          <strong>${this.titleText}</strong>
          <span>Count: ${this.countValue}</span>
        </div>
        <div style="margin-top: 8px;">
          <slot>Web Component content</slot>
        </div>
        <div style="margin-top: 10px;">
          <button data-action="inc">Increment</button>
        </div>
      </div>
    `
  }
}

if (!customElements.get('hello-card')) {
  customElements.define('hello-card', HelloCard)
}

export {}
