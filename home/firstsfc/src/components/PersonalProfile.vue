<!DOCTYPE html>
<html lang="en">
<head>
<title>Page Title</title>
<meta name="viewport" content="width=device-width, initial-scale=1.0"> 
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="css/rwd.css">
</head>
<body>

<div class="grid-container">

<div class="header">
  <h1>Welcome to my Web Page</h1>
  <div class="container py-4">
    <nav class="pill-navbar" aria-label="Main navigation">
      <ul class="nav-links">
        <li><a href="https://github.com/apccjyriarte/webprog-CS251_IT253-html-lessons/tree/feature/2_CJY_customize_my_website">Check how the page works here</a></li>
      </ul>
    </nav>
  </div>
</div>
  
</div>
<div class="grid-container profile-grid">
  <div class="profile-pill">
    <div class="profile-pill-inside">
      <section id="about">
        <h2>About Me</h2>
        <div class="about-photo-card">
          <img src="https://github.com/apccjyriarte/webprog-CS251_IT253-html-lessons/blob/feature/2_CJY_customize_my_website/home/Image.jpg?raw=true" alt="My photo">
        </div>
        <p>My name is <strong>Cyril Johann P. Yriarte</strong>, but you can call me by my nickname, <strong>Cy</strong>.</p>
        <p>I like using my phone a lot, as well as my other devices.</p>
      </section>

      <section id="experience">
        <h2>IT Experience</h2>
        <ul class="detail-list">
        <li>Have experience with HTML</li>
        <li>Have experience with GITHUB</li>
        <li>Small experience with Python</li>
        <li>Done hands-on technical training under the program JDVP-TVL in Grade 12</li>
        <li>Have National Certification II (NC2) in Computer Systems Servicing</li>
        </ul>
      </section>

      <section id="education">
        <h2>Education / Achievements</h2>
        <div class="about-photo-card">
          <img src="https://github.com/apccjyriarte/webprog-CS251_IT253-html-lessons/blob/feature/2_CJY_customize_my_website/home/APCLOGO.jpg?raw=true" alt="My photo">
        </div>
        <p class="education-info">2nd year BSCS student at <a href="https://www.apc.edu.ph/">Asia Pacific College</a></p>
        <p class="education-note">(by the time im making this)</p>
      </section>
    </div>
  </div>

  <div class="profile-pill-personal">
        <div class="profile-pill-inside">
    <section id="hobbies">
      <h2>Hobbies & Interests</h2>
      <ul class="detail-list">
        <li>I like to play video games (mainly adventure or mmorpgs) and reading manga .</li>
      </ul>
      <h2>Games I've Recently Tried:</h2>
      <div id="app2" class="games-gallery-grid">
        <figure class="game-card" v-for="x in ManyGames" :key="x.name">
          <img class="game-photo" :src="x.url" :alt="x.name">
          <figcaption>{{ x.name }}</figcaption>
        </figure>
      </div>
    </section>

    <section id="goals">
      <h2>Goals in Life / Dreams</h2>
      <ul class="detail-list">
        <li>Graduate from College</li>
        <li>Become part of a game development team and create a game</li>
        <li>Earn enough money to live comfortably with me and my family.</li>
      </ul>
    </section>
  </div>
</div>
  <div class="profile-pill gallery-pill">
    <div class="profile-pill-inside">
    <section id="gallery">
      <h2>Picture Gallery</h2>
      <div class="gallery-grid">
        <div id="app">
          <figure v-for="x in PhotoGallery" :key="x.name">
            <img class="gallery-photo" :src="x.url" :alt="x.name">
          </figure>
        </div>
      </div>
    </section>
  </div>
  </div>
</div>
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
<script src="js/gallery.js"></script>
<script src="js/gamegallery.js"></script>
</body>
</html>