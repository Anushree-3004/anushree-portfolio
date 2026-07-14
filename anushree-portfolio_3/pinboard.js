// Pinboard items: mix of Anushree's own art, her photography, process fragments, and inspiration reposts
// Each caption/annotation is written to match that specific image's actual content.
const pinItems = [
  { src:'assets/art_betta_fish.jpg', h:260, cap:'the colour!!!', annot:'the colour!!!', tape:true, own:true },
  { src:'assets/insp_skyline.jpg', h:300, cap:'duotone poster study — saved for the halftone', tape:false },
  { src:'assets/art_ribbon_hand.jpg', h:280, cap:'painted this at 1am, no regrets', tape:true, own:true },
  { src:'assets/photo_sunset.jpg', h:220, cap:'my roof, 7:02pm', tape:false },
  { src:'assets/insp_cigarettes.jpg', h:260, cap:'no idea why I love this', annot:'no idea why I love this', tape:true },
  { src:'assets/art_self_portrait.jpg', h:300, cap:'self portrait, still unfinished', tape:false, own:true },
  { src:'assets/process_pinterest.jpg', h:200, cap:'the actual board this came from', tape:true },
  { src:'assets/photo_cat.jpg', h:260, cap:'made a friend by the water, 11pm', tape:false },
  { src:'assets/insp_nimboo.jpg', h:290, cap:'look at the TYPE', annot:'look at the TYPE', tape:true },
  { src:'assets/art_moon_river.jpg', h:270, cap:'this one took forever', tape:false, own:true },
  { src:'assets/process_ipad_sketch.jpg', h:230, cap:'early Caramelly thumbnails', tape:true },
  { src:'assets/photo_dinopark.jpg', h:240, cap:'this was NOT what I expected to find', tape:false },
  { src:'assets/insp_cocacola.jpg', h:280, cap:'"let it flow" — obsessed with this one', tape:false },
  { src:'assets/art_fashion_sketch.jpg', h:220, cap:'fashion sketch, maybe 10 min', tape:true, own:true },
  { src:'assets/photo_moon_clouds.jpg', h:250, cap:'sky at 11pm, no filter', tape:false },
  { src:'assets/insp_standfornothing.jpg', h:300, cap:'saved this at 2am', annot:'saved this at 2am', tape:true },
  { src:'assets/photo_elephant.jpg', h:200, cap:'roadside elephants, Thailand', tape:false },
  { src:'assets/process_figma.jpg', h:220, cap:'mid-build, Caramelly file', tape:true },
  { src:'assets/art_car_sketch.jpg', h:280, cap:'graphite study, still signing everything', tape:false, own:true },
  { src:'assets/photo_food.jpg', h:230, cap:'lunch, mostly for the colours', tape:true },
  { src:'assets/photo_boat.jpg', h:210, cap:'the sky did a lot of work here', tape:false },
  { src:'assets/childhood_photo.jpg', h:280, cap:'me, a long time before any of this', tape:true },
];

function buildPinboard(){
  const board = document.getElementById('pinboard');
  if(!board) return;
  pinItems.forEach((item, i) => {
    const col = i % 4;
    const el = document.createElement('div');
    el.className = 'pin-item' + (item.tape ? ' taped' : '');
    el.style.gridColumn = (col + 1);
    el.style.gridRowEnd = 'span ' + Math.round(item.h / 14 + 2);
    el.style.marginTop = (Math.random() * 40) + 'px';
    el.dataset.speed = (Math.random() * 0.3 - 0.15).toFixed(2);
    const ownTag = item.own ? '<span style="font-family:var(--hand);font-size:0.75rem;color:var(--strawberry);">mine</span> ' : '';
    // annotation, when present, is pinned directly to this specific image rather than floating loose on the board
    const annotHtml = item.annot
      ? `<span class="pin-annot" style="position:absolute; top:-14px; right:-10px; transform:rotate(${(Math.random()*8-4).toFixed(1)}deg);">${item.annot}</span>`
      : '';
    el.innerHTML = `${annotHtml}<img src="${item.src}" alt=""><div class="cap">${ownTag}${item.cap}</div>`;
    board.appendChild(el);
  });
}

buildPinboard();
