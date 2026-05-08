const { createApp } = Vue

const LeftPanel = {
  template: `
    <div class="bg-dark text-white p-2 vh-100">
      <h2>DATA MANAGEMENT AREA</h2>
    </div>
  `
}

const MainPanel = {
  template: `
    <div class="p-3">
      <h2>MAIN TASK AREA</h2>
      <p>Tasks will be edited here</p>
      <slot></slot>
    </div>
  `
}

const RightPanel = {
  template: `
  <div class="bg-dark p-2 vh-100">
    <h2>HISTORY SECTION</h2>
  </div>`
}

createApp({

    components: {
        LeftPanel,
        MainPanel,
        RightPanel
    },

  data() {
    return {
      view: "home",
      showRightPanel: true
    }

  },

mounted() {
  if (window.innerWidth < 768) {
    this.showRightPanel = false
  }
},

methods: {
    //Switch views
    setViewHome() {
      this.view = 'home'
    },
    setViewMain() {
      this.view = 'main'
    },
    //History view controller
    toggleRightPanel() {
      this.showRightPanel = !this.showRightPanel
    }
  },

}).mount("#app")