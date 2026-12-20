import {steps} from './data.js';
const previews={
  light:'<img src="assets/steps/light.jpg" alt="Rozpalanie krawędzi węgielka">',
  wait:'<img src="assets/steps/wait.jpg" loading="lazy" alt="Węgielek pokryty szarym popiołem">',
  resin:'<div class="photo-crop resin-crop" role="img" aria-label="Szczypce układają mały kawałek żywicy na węgielku"></div>'
};
export function renderGuide() {
  for (const [i,s] of steps.entries()) {
    const article=document.querySelector('#step-'+s.icon);
    article.innerHTML=`<div class="step-rail"><span class="step-number">0${i+1}</span><button type="button" class="step-icon" data-photo="${s.icon}" aria-label="Zobacz: ${s.title}"><img src="assets/${s.icon}.png" alt=""></button></div><div class="step-content"><h2>${s.title}</h2><p>${s.body}</p></div><button type="button" class="step-photo" data-photo="${s.icon}" aria-label="Powiększ zdjęcie: ${s.title}">${previews[s.icon]}<span>Zobacz, jak to zrobić</span></button>`;
  }
}
