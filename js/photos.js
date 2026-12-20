(() => {
  "use strict";
  const app = window.MajaJara ||= {};
  const guideUrl='https://www.only-goods.de/raeucherwerk/weihrauch/raeucherkohle-anleitung';
  const guideSource='only-goods – Räucherkohle Anleitung';
  const generatedSource='Fotorealistyczna wizualizacja instruktażowa (AI)';
  const photos = [
    {id:'light', title:'Rozpal krawędź węgielka', file:'light.jpg', caption:'Szczypce trzymają tabletkę, a płomień dotyka jej krawędzi. Rozpalaj ją na zewnątrz, nad niepalnym podłożem.', alt:'Węgielek chwytany szczypcami i podpalany zapalniczką', source:guideSource, url:guideUrl},
    {id:'wait', title:'Poczekaj na szarobiały popiół', file:'wait.jpg', caption:'Tabletka jest pokryta jasnym popiołem. Dopiero wtedy można dodać żywicę.', alt:'Szarobiała tabletka węgielka w kadzielnicy wypełnionej piaskiem', source:guideSource, url:guideUrl},
    {id:'resin', title:'Dodaj jeden mały kawałek żywicy', file:'sequence.png', generated:true, position:'0% 100%', caption:'Szczypcami połóż jeden kawałeczek żywicy na rozgrzanym węgielku pokrytym popiołem.', alt:'Szczypce nakładające jeden mały bursztynowy kawałek żywicy na szary węgielek', source:generatedSource},
    {id:'second', title:'Żywica na rozgrzanym węgielku', file:'second.jpg', caption:'Żywica uwalnia aromat na rozgrzanym węgielku. Na zdjęciu widać kilka większych kawałków; w tej instrukcji zacznij od jednego małego i dokładaj po wypaleniu poprzedniego.', alt:'Kawałki żywicy na węgielku w kadzielnicy z piaskiem', source:guideSource, url:guideUrl},
    {id:'extinguish', title:'Zgaś węgielek', file:'sequence.png', generated:true, position:'100% 100%', caption:'Szczypcami ostrożnie przenieś rozgrzany węgielek do metalowego, żaroodpornego naczynia z wodą. Uważaj na gorącą parę i odpryski.', alt:'Szczypce przenoszące zużyty węgielek nad metalowym naczyniem z wodą', source:generatedSource}
  ];
  Object.assign(app, { photos });
})();
