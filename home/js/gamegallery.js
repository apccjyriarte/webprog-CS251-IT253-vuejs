  const app2 = Vue.createApp({
   data() {
    return {
      ManyGames: [
        {name: 'God of War (2018)', url: 'https://github.com/apccjyriarte/webprog-CS251_IT253-html-lessons/blob/main/home/GOW.jpg?raw=true'},
        {name: 'God of War Ragnarok', url: 'https://github.com/apccjyriarte/webprog-CS251_IT253-html-lessons/blob/main/home/GOWR.jpg?raw=true'},
        {name: "Marvel's Spiderman Remastered", url: 'https://github.com/apccjyriarte/webprog-CS251_IT253-html-lessons/blob/main/home/spiderman%20remastered%20image.jpg?raw=true'},
      ]
    }
   }
  })
  
  app2.mount('#app2')