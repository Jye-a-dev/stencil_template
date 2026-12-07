import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'app-root',
  shadow: false,
})
export class AppRoot {
  render() {
    return (
      <Host class="block min-h-screen">
        <home-page />
      </Host>
    );
  }
}
