import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  connect() {
    // set correct initial height when the element mounts
    this.resize()
  }

  resize() {
    const el = this.element
    el.style.height = 'auto'
    el.style.height = el.scrollHeight + 'px'
  }
}
