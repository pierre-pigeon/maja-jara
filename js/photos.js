(() => {
  "use strict";
  const app = window.MajaJara ||= {};


  const photos = [
    {id:'light', title:'Rozpal krawędź węgielka', file:'light.jpg', caption:'Szczypce trzymają tabletkę, a płomień dotyka jej krawędzi. Rozpalaj ją na zewnątrz, nad niepalnym podłożem.', alt:'Węgielek chwytany szczypcami i podpalany zapalniczką'},
    {id:'wait', title:'Poczekaj na szarobiały popiół', file:'wait.jpg', caption:'Tabletka jest pokryta jasnym popiołem. Dopiero wtedy można dodać żywicę.', alt:'Szarobiała tabletka węgielka w kadzielnicy wypełnionej piaskiem'},
    {id:'resin', title:'Dodaj jeden mały kawałek żywicy', file:'sequence.png', generated:true, position:'0% 100%', caption:'Szczypcami połóż jeden kawałeczek żywicy na rozgrzanym węgielku pokrytym popiołem.', alt:'Szczypce nakładające jeden mały bursztynowy kawałek żywicy na szary węgielek'},
    {id:'second', title:'Żywica na rozgrzanym węgielku', file:'second.jpg', caption:'Żywica uwalnia aromat na rozgrzanym węgielku. Na zdjęciu widać kilka większych kawałków; w tej instrukcji zacznij od jednego małego i dokładaj po wypaleniu poprzedniego.', alt:'Kawałki żywicy na węgielku w kadzielnicy z piaskiem'},
    {id:'extinguish', title:'Zgaś węgielek', file:'sequence.png', generated:true, position:'100% 100%', caption:'Szczypcami ostrożnie przenieś rozgrzany węgielek do metalowego, żaroodpornego naczynia z wodą. Uważaj na gorącą parę i odpryski.', alt:'Szczypce przenoszące zużyty węgielek nad metalowym naczyniem z wodą'}
  ];
  Object.assign(app, { photos });
})();
