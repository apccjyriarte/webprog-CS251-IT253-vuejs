<template>
  <h1>{{ message }}</h1>
  <h2>Added this line via github.dev VS Code</h2>
   <h1>Food</h1>
  <food-item/>
  <food-item/>
  <food-item/>
</template>

<script>
export default {
  data() {
    return {
      message: 'This is some text, Hello to you all Philippines!' 
    };
  }
};
</script>

<style> 
#app > div {
    border: dashed black 1px;
    display: inline-block;
    margin: 10px;
    padding: 10px;
    background-color: lightgreen;
  }
  </style>