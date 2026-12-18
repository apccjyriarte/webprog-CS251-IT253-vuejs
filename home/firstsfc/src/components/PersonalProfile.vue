<template>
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
            <img src="https://github.com/apccjyriarte/webprog-CS251_IT253-html-lessons/blob/feature/2_CJY_customize_my_website/home/APCLOGO.jpg?raw=true" alt="Asia Pacific College logo">
          </div>
          <p class="education-info">2nd year BSCS student at <a href="https://www.apc.edu.ph/">Asia Pacific College</a></p>
          <p class="education-note">(by the time im making this)</p>
        </section>
      </div>
    </div>

    <div class="profile-pill-personal">
      <div class="profile-pill-inside">
        <section id="hobbies">
          <h2>Hobbies &amp; Interests</h2>
          <ul class="detail-list">
            <li>I like to play video games (mainly adventure or mmorpgs) and reading manga.</li>
          </ul>
          <h2>Games I've Recently Tried:</h2>
          <div class="games-gallery-grid">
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
            <div class="gallery-items">
              <figure v-for="x in PhotoGallery" :key="x.name">
                <img class="gallery-photo" :src="x.url" :alt="x.name">
              </figure>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
import { PhotoGallery } from '../js/gallery.js'
import { ManyGames } from '../js/gamegallery.js'

export default {
  data() {
    return {
      PhotoGallery,
      ManyGames
    }
  }
};
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background-color: #5e9db4;
  font-family: Arial, sans-serif;
  font-size: 16px;
}

.grid-container {
  display: grid;
}

.header {
  padding: 16px;
  background-color: #37bae5;
  color: #ffffff;
  text-align: center;
}

.header > h1 {
  font-size: clamp(44px, 6vw, 56px);
}

.pill-navbar {
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  padding: 8px 16px;
  background-color: #ffffff;
  border-radius: 20px;
}

.pill-navbar a {
  color: #17647d;
  text-decoration: none;
}

.pill-navbar a:hover {
  color: #0099cc;
  text-decoration: underline;
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.detail-list {
  padding: 0;
  list-style-position: inside;
}

.profile-pill-inside section > h2 {
  font-size: clamp(1.3rem, 3.2vw, 1.8rem);
}

.profile-grid {
  gap: 20px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  padding: 20px;
}

.profile-pill,
.profile-pill-personal {
  display: flex;
  flex-direction: column;
  padding: 20px;
  background-color: #ffffff;
  border-radius: 16px;
}
.profile-pill-inside {
  flex: 1;
  margin: 2px;
  padding: 20px;
  background-color: #caf7ff;
  border-radius: 12px;
}

.gallery-pill {
  grid-column: 1 / -1;
  min-height: 20rem;
}

.about-photo-card {
  width: 62%;
  margin: 0 auto 20px;
  padding: 8px;
  background-color: #eaf6fa;
  border-radius: 10px;
}

.about-photo-card img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
}
#education .education-info {
  font-size: 150%;
  text-align: center;
}

#education .education-note {
  font-size: 70%;
  text-align: center;
}
#experience li {
  font-size: 110%;
}

.gallery-photo {
  display: block;
  width: 100%;
  aspect-ratio: 5 / 4;
  object-fit: cover;
  border-radius: 8px;
}

.gallery-grid .gallery-items {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 16px;
}

.gallery-grid .gallery-items figure {
  margin: 0;
}

.games-gallery-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  padding: 20px;
}

.games-gallery-grid .game-card {
  min-width: 0;
  margin: 0;
  padding: 12px;
  background-color: #caf7ff;
  border-radius: 12px;
}

.games-gallery-grid .game-photo {
  display: block;
  width: 100%;
  height: clamp(240px, 30vw, 360px);
  object-fit: contain;
  border-radius: 8px;
}

.games-gallery-grid figcaption {
  margin-top: 8px;
  text-align: center;
  font-size: 1.25rem;
}

@media (max-width: 599px) {
  .profile-grid {
    grid-template-columns: 1fr;
  }
}
</style>