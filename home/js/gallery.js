  const app = Vue.createApp({
   data() {
    return {
      PhotoGallery: [
        {name: 'Photo1', url: 'https://github.com/apccjyriarte/webprog-CS251_IT253-html-lessons/blob/feature/2_CJY_customize_my_website/home/1.JPG?raw=true'},
        {name: 'Photo2', url: 'https://github.com/apccjyriarte/webprog-CS251_IT253-html-lessons/blob/feature/2_CJY_customize_my_website/home/4.jpg?raw=true'},
        {name: 'Photo3', url: 'https://github.com/apccjyriarte/webprog-CS251_IT253-html-lessons/blob/feature/2_CJY_customize_my_website/home/3.JPG?raw=true'},
      ]
    }
   }
  })
  app.mount('#app')